import { useEffect, useMemo, useState } from 'react'
import {
  BookOpen, Building2, Calculator, CheckSquare, ChevronLeft, ChevronRight,
  Clock3, Columns3, FileText, Heart, Home, Menu, Monitor, Moon, Search,
  Settings, Sun, Table2, X,
} from 'lucide-react'
import {
  BrowserRouter, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams,
} from 'react-router-dom'
import {
  bankById, banks, calculateCashback, checklistItems, minimums, normalize, origins,
  portabilityStatus, priceFactor, speciesNames, speciesStatus,
  type BankId,
} from './data/apgi'
import logoUrl from '../assets/img/logo-imperio.png'
import { StatusBadge } from './components/ui/status-badge'
import { LearningHome, LearningGuide } from './LearningMode'

type Theme = 'light' | 'dark' | 'system'
type ViewMode = 'consulta' | 'aprendizado'

const navGroups = [
  { label: 'PRINCIPAL', items: [{ to: '/', label: 'Início', icon: Home }] },
  { label: 'CONSULTAS', items: [
    { to: '/bancos', label: 'Banco / Roteiro', icon: Building2 },
    { to: '/quem-porta', label: 'Quem porta?', icon: Table2 },
    { to: '/especies', label: 'Guia por espécie', icon: BookOpen },
    { to: '/minimos', label: 'Saldo e parcela mínima', icon: FileText },
    { to: '/regras', label: 'Regras dos Bancos', icon: FileText },
    { to: '/comparador', label: 'Comparador de bancos', icon: Columns3 },
  ] },
  { label: 'FERRAMENTAS', items: [
    { to: '/calculadora-troco', label: 'Calculadora de troco', icon: Calculator },
    { to: '/calculadora-cidadao', label: 'Calculadora do cidadão', icon: Calculator },
    { to: '/checklist', label: 'Checklist', icon: CheckSquare },
  ] },
  { label: 'PERSONALIZAÇÃO', items: [
    { to: '/favoritos', label: 'Favoritos', icon: Heart },
    { to: '/historico', label: 'Histórico de consultas', icon: Clock3 },
    { to: '/configuracoes', label: 'Configurações', icon: Settings },
  ] },
]

const titles: Record<string, string> = {
  '/': 'Início', '/bancos': 'Banco / Roteiro', '/quem-porta': 'Quem porta?', '/especies': 'Guia por espécie',
  '/minimos': 'Saldo e parcela mínima', '/regras': 'Regras dos Bancos', '/comparador': 'Comparador de bancos',
  '/calculadora-troco': 'Calculadora de troco', '/calculadora-cidadao': 'Calculadora do cidadão',
  '/checklist': 'Checklist', '/favoritos': 'Favoritos', '/historico': 'Histórico', '/configuracoes': 'Configurações',
}

function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? '') as T } catch { return initial }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue] as const
}

function PageHeader({ eyebrow = 'Assistente Império', title, description }: { eyebrow?: string; title: string; description: string }) {
  return <header className="page-header"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p className="lede">{description}</p></header>
}

function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useStoredState('apgi-sidebar-collapsed', false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useStoredState<Theme>('apgi-theme', 'system')
  const [mode, setMode] = useStoredState<ViewMode>('apgi-view-mode', 'consulta')
  const [searchOpen, setSearchOpen] = useState(false)
  const [history, setHistory] = useStoredState<string[]>('apgi-history', [])
  const [favorites, setFavorites] = useStoredState<string[]>('apgi-favorites', [])

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => { document.documentElement.dataset.theme = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme }
    apply(); media.addEventListener('change', apply); return () => media.removeEventListener('change', apply)
  }, [theme])
  useEffect(() => {
    const handler = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true) } }
    addEventListener('keydown', handler); return () => removeEventListener('keydown', handler)
  }, [])
  useEffect(() => {
    const current = location.pathname
    if (current !== '/') setHistory(old => [current, ...old.filter(item => item !== current)].slice(0, 20))
    setMobileOpen(false)
  }, [location.pathname, setHistory])

  const pageTitle = location.pathname.startsWith('/bancos/') ? bankById[location.pathname.split('/')[2] as BankId]?.name ?? 'Banco' : titles[location.pathname] ?? 'Assistente Império'
  const cycleTheme = () => setTheme(theme === 'system' ? 'light' : theme === 'light' ? 'dark' : 'system')
  const ThemeIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  const currentFavorite = favorites.includes(location.pathname)
  const visibleNavGroups = mode === 'aprendizado' ? [
    { label: 'ACADEMIA', items: [{ to: '/', label: 'Trilha de aprendizado', icon: BookOpen }] },
    { label: 'ESTUDO GUIADO', items: navGroups[1].items },
    { label: 'PRÁTICA OPERACIONAL', items: navGroups[2].items },
    navGroups[3],
  ] : navGroups

  return <div data-view-mode={mode} className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`} style={{ '--sidebar-width': collapsed ? '72px' : '272px' } as React.CSSProperties}>
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="brand"><img src={logoUrl} alt="Logo Grupo Império"/><div><strong>Assistente Império</strong><span>Guia prático para portabilidade</span></div></div>
      <nav aria-label="Navegação principal">
        {visibleNavGroups.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item => <NavLink title={item.label} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} key={item.to} to={item.to} end={item.to === '/'}><item.icon aria-hidden="true"/><span>{item.label}</span></NavLink>)}</div>)}
      </nav>
    </aside>
    <div className="content-area">
      <header className="topbar">
        <button className="icon-button" aria-label="Recolher ou expandir menu" onClick={() => innerWidth <= 760 ? setMobileOpen(!mobileOpen) : setCollapsed(!collapsed)}>{innerWidth <= 760 ? <Menu/> : collapsed ? <ChevronRight/> : <ChevronLeft/>}</button>
        <div className="crumb">Assistente Império <span aria-hidden="true">/</span> {location.pathname === '/' && mode === 'aprendizado' ? 'Central de aprendizado' : pageTitle}</div>
        <button className="search-button" onClick={() => setSearchOpen(true)}><Search size={17}/><span>Pesquisar em tudo</span><kbd>Ctrl K</kbd></button>
        <select className="select" aria-label="Modo de conteúdo" value={mode} onChange={e => setMode(e.target.value as ViewMode)}><option value="consulta">Consulta</option><option value="aprendizado">Aprendizado</option></select>
        <button className="icon-button" aria-label={currentFavorite ? 'Remover página dos favoritos' : 'Favoritar página'} onClick={() => setFavorites(currentFavorite ? favorites.filter(item => item !== location.pathname) : [...favorites, location.pathname])}><Heart size={18} fill={currentFavorite ? 'currentColor' : 'none'}/></button>
        <button className="icon-button" aria-label={`Tema: ${theme}`} title={`Tema: ${theme}`} onClick={cycleTheme}><ThemeIcon size={18}/></button>
      </header>
      <main>{mode === 'aprendizado' && <LearningGuide path={location.pathname}/>}<Routes>
        <Route path="/" element={mode === 'aprendizado' ? <LearningHome/> : <HomePage/>}/><Route path="/bancos" element={<BanksPage/>}/><Route path="/bancos/:bankId" element={<BankPage mode={mode}/>}/>
        <Route path="/quem-porta" element={<PortabilityPage/>}/><Route path="/especies" element={<SpeciesPage/>}/><Route path="/minimos" element={<MinimumsPage/>}/>
        <Route path="/regras" element={<RulesPage/>}/><Route path="/comparador" element={<ComparePage/>}/><Route path="/calculadora-troco" element={<CashbackCalculator/>}/>
        <Route path="/calculadora-cidadao" element={<CitizenCalculator/>}/><Route path="/checklist" element={<ChecklistPage/>}/>
        <Route path="/favoritos" element={<FavoritesPage/>}/><Route path="/historico" element={<HistoryPage history={history} clear={() => setHistory([])}/>}/>
        <Route path="/configuracoes" element={<SettingsPage theme={theme} setTheme={setTheme} mode={mode} setMode={setMode}/>}/><Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes></main>
    </div>
    {searchOpen && <SearchDialog close={() => setSearchOpen(false)} navigate={path => { navigate(path); setSearchOpen(false) }}/>}
  </div>
}

function HomePage() {
  const quick = [
    { to: '/quem-porta', label: 'Quem porta?', text: 'Consulte por banco de origem', icon: Table2 },
    { to: '/especies', label: 'Guia por espécie', text: 'Pesquise código e benefício', icon: BookOpen },
    { to: '/minimos', label: 'Valores mínimos', text: 'Compare instituições', icon: FileText },
    { to: '/calculadora-troco', label: 'Calcular troco', text: 'Valide o piso simplificado', icon: Calculator },
  ]
  return <div className="page"><PageHeader eyebrow="Central de Portabilidade" title="O que você precisa consultar?" description="Encontre regras, condições e ferramentas operacionais com menos etapas e mais clareza."/>
    <section className="section"><div className="section-head"><h2>Acesso rápido</h2></div><div className="grid quick-grid">{quick.map(item => <NavLink className="card card-link quick-card" to={item.to} key={item.to}><item.icon/><div><strong>{item.label}</strong><span>{item.text}</span></div></NavLink>)}</div></section>
    <section className="section"><div className="section-head"><h2>Instituições financeiras</h2><NavLink to="/comparador">Comparar bancos</NavLink></div><div className="grid bank-grid">{banks.map(bank => <NavLink className="card card-link" to={`/bancos/${bank.id}`} key={bank.id}><span className="bank-name">{bank.name}</span></NavLink>)}</div></section>
    <div className="notice">Informações de pré-enquadramento. Regras divergentes ou não informadas permanecem sinalizadas para confirmação com a mesa operacional.</div>
  </div>
}

function BanksPage() { return <div className="page"><PageHeader title="Banco / Roteiro" description="Acesse a consulta rápida, o conteúdo aprofundado e o documento original de cada instituição."/><div className="grid bank-grid">{banks.map(bank => <NavLink className="card card-link" to={`/bancos/${bank.id}`} key={bank.id}><span className="bank-name">{bank.name}</span><p>{bank.overview[0]}</p></NavLink>)}</div></div> }

function BankPage({ mode }: { mode: ViewMode }) {
  const { bankId } = useParams(); const bank = bankById[bankId as BankId]
  const [favorites, setFavorites] = useStoredState<string[]>('apgi-favorites', [])
  if (!bank) return <Navigate to="/bancos" replace/>
  const isFavorite = favorites.includes(`/bancos/${bank.id}`)
  return <div className="page"><PageHeader eyebrow={`Instituição · ${mode === 'consulta' ? 'Modo consulta' : 'Modo aprendizado'}`} title={bank.name} description="Visão operacional estruturada a partir do conteúdo preservado no projeto."/>
    <div className="toolbar"><button className="button secondary" onClick={() => setFavorites(isFavorite ? favorites.filter(x => x !== `/bancos/${bank.id}`) : [...favorites, `/bancos/${bank.id}`])}><Heart size={17} fill={isFavorite ? 'currentColor' : 'none'}/>{isFavorite ? 'Remover dos favoritos' : 'Favoritar'}</button>{bank.document && <a className="button secondary" href={bank.document} target="_blank" rel="noreferrer"><FileText size={17}/>Abrir documento original</a>}<a className="button secondary" href={bank.legacy} target="_blank" rel="noreferrer">Consultar versão integral legada</a></div>
    <div className="split"><section className="card"><h2>Visão geral</h2><ul className="rule-list">{bank.overview.map(rule => <li key={rule}>{rule}</li>)}</ul></section><section className="card"><h2>Restrições e confirmações</h2><ul className="rule-list">{bank.restrictions.map(rule => <li key={rule}>{rule}</li>)}</ul></section></div>
    {mode === 'aprendizado' && <section className="section card"><h2>Roteiro e rastreabilidade</h2><p>O documento original permanece como fonte integral e auditável. A interface apresenta somente os pontos estruturados sem substituir o material completo.</p><p className="muted">Fonte interna: {bank.source}</p>{!bank.document && <div className="notice">O PDF original da Happy não estava presente no material recebido. O guia textual legado foi preservado sem inventar conteúdo.</div>}</section>}
  </div>
}

function PortabilityPage() {
  const [params] = useSearchParams(); const [query, setQuery] = useState(params.get('origem') ?? ''); const [destination, setDestination] = useState<BankId | 'all'>('all'); const [view, setView] = useState<'quick' | 'matrix'>('quick')
  const rows = useMemo(() => origins.filter(origin => normalize(origin).includes(normalize(query))).filter(origin => destination === 'all' || ['faz', 'condicional'].includes(portabilityStatus(origin, destination).kind)), [query, destination])
  return <div className="page"><PageHeader title="Quem porta?" description="Pesquise o banco de origem e veja quais instituições atendem, não atendem ou exigem condições específicas."/>
    <div className="toolbar"><input className="input" aria-label="Banco de origem" placeholder="Ex.: C6, Facta, PAN" value={query} onChange={e => setQuery(e.target.value)}/><select className="select" value={destination} onChange={e => setDestination(e.target.value as BankId | 'all')}><option value="all">Todos os destinos</option>{banks.map(bank => <option key={bank.id} value={bank.id}>{bank.name}</option>)}</select><select className="select" value={view} onChange={e => setView(e.target.value as 'quick' | 'matrix')}><option value="quick">Consulta rápida</option><option value="matrix">Matriz completa</option></select></div>
    <p className="muted">{rows.length} instituições encontradas</p><div className="table-wrap"><table className="data-table"><thead><tr><th>Banco de origem</th>{view === 'matrix' ? banks.map(bank => <th key={bank.id}>{bank.name}</th>) : <th>Resultado por destino</th>}</tr></thead><tbody>{rows.map(origin => <tr key={origin}><td><strong>{origin}</strong></td>{view === 'matrix' ? banks.map(bank => <td key={bank.id}><StatusBadge value={portabilityStatus(origin, bank.id)}/></td>) : <td>{banks.map(bank => <div key={bank.id} style={{ marginBottom: 8 }}><strong style={{ marginRight: 8 }}>{bank.name}</strong><StatusBadge value={portabilityStatus(origin, bank.id)}/></div>)}</td>}</tr>)}</tbody></table></div>
    <div className="notice">“Não informado” não equivale a recusa. Para iCRED, origens sem regra nominal exigem consulta ao iFlow e confirmação de participação na CIP.</div>
  </div>
}

function SpeciesPage() {
  const [params] = useSearchParams(); const [query, setQuery] = useState(params.get('especie') ?? ''); const [bank, setBank] = useState<BankId | 'all'>('all')
  const codes = useMemo(() => Array.from({ length: 99 }, (_, index) => index + 1).filter(code => !query || String(code) === query.trim() || normalize(speciesNames[code] ?? '').includes(normalize(query))).filter(code => bank === 'all' || ['faz', 'condicional'].includes(speciesStatus(code, bank).kind)), [query, bank])
  return <div className="page"><PageHeader title="Guia por espécie de benefício" description="Consulte o código, a descrição disponível e as condições por instituição sem inferir regras ausentes."/><div className="toolbar"><input className="input" placeholder="Código ou nome do benefício" value={query} onChange={e => setQuery(e.target.value)}/><select className="select" value={bank} onChange={e => setBank(e.target.value as BankId | 'all')}><option value="all">Todas as instituições</option>{banks.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select></div><p className="muted">{codes.length} espécies encontradas</p><div className="table-wrap"><table className="data-table"><thead><tr><th>Espécie</th>{banks.map(item => <th key={item.id}>{item.name}</th>)}</tr></thead><tbody>{codes.map(code => <tr key={code}><td><strong>{String(code).padStart(2, '0')}</strong><div className="muted">{speciesNames[code] || 'Descrição não disponível no material estruturado'}</div></td>{banks.map(item => <td key={item.id}><StatusBadge value={speciesStatus(code, item.id)}/></td>)}</tr>)}</tbody></table></div></div>
}

function MinimumsPage() { return <div className="page"><PageHeader title="Saldo e parcela mínima" description="Comparação objetiva de saldo, parcela, valor financiado e troco mínimo, mantendo campos não informados."/><div className="table-wrap"><table className="data-table"><thead><tr><th>Banco</th><th>Saldo mínimo para portar</th><th>Parcela mínima · Portabilidade</th><th>Novo</th><th>Troco mínimo</th></tr></thead><tbody>{minimums.map(row => <tr key={row[0]}>{row.map((cell, index) => <td key={cell}>{index === 0 ? <strong>{cell}</strong> : cell}</td>)}</tr>)}</tbody></table></div><div className="notice">Saldo mínimo, parcela mínima e valor financiado mínimo são conceitos diferentes e permanecem separados.</div></div> }

function RulesPage() {
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState<BankId | 'all'>('all')
  const filtered = banks.filter(bank => filter === 'all' || bank.id === filter).filter(bank => normalize(`${bank.name} ${bank.overview.join(' ')} ${bank.restrictions.join(' ')}`).includes(normalize(query)))
  return <div className="page"><PageHeader title="Regras dos Bancos" description="Regras organizadas por instituição, com pesquisa textual e diferenciação explícita entre restrição e ausência de informação."/><div className="toolbar"><input className="input" placeholder="Pesquisar regra ou modalidade" value={query} onChange={e => setQuery(e.target.value)}/><select className="select" value={filter} onChange={e => setFilter(e.target.value as BankId | 'all')}><option value="all">Todos os bancos</option>{banks.map(bank => <option key={bank.id} value={bank.id}>{bank.name}</option>)}</select></div><div className="grid bank-grid">{filtered.map(bank => <article className="card" key={bank.id}><h2>{bank.name}</h2><ul className="rule-list">{[...bank.overview, ...bank.restrictions].map(rule => <li key={rule}>{rule}</li>)}</ul><NavLink to={`/bancos/${bank.id}`}>Consultar roteiro</NavLink></article>)}</div></div>
}

function ComparePage() {
  const [selected, setSelected] = useState<BankId[]>(['finanto', 'quali'])
  const toggle = (id: BankId) => setSelected(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id])
  return <div className="page"><PageHeader title="Comparador de bancos" description="Selecione duas ou mais instituições para comparar condições validadas lado a lado, sem rankings automáticos."/><div className="toolbar">{banks.map(bank => <label className="chip" key={bank.id}><input type="checkbox" checked={selected.includes(bank.id)} onChange={() => toggle(bank.id)}/> {bank.name}</label>)}</div>{selected.length < 2 ? <div className="notice">Selecione pelo menos duas instituições.</div> : <div className="table-wrap"><table className="data-table"><thead><tr><th>Critério</th>{selected.map(id => <th key={id}>{bankById[id].name}</th>)}</tr></thead><tbody>{['Modalidades e mínimos', 'Idade e prazo', 'Restrições principais', 'Fonte'].map((label, index) => <tr key={label}><td><strong>{label}</strong></td>{selected.map(id => <td key={id}>{index === 0 ? bankById[id].overview.slice(0, 3).join(' · ') : index === 1 ? bankById[id].overview[3] : index === 2 ? bankById[id].restrictions.join(' · ') : bankById[id].source}</td>)}</tr>)}</tbody></table></div>}</div>
}

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
function CashbackCalculator() {
  const [balance, setBalance] = useState('8000'); const [remaining, setRemaining] = useState('65'); const [result, setResult] = useState<ReturnType<typeof calculateCashback>>(calculateCashback(8000, 65))
  const calculate = () => setResult(calculateCashback(Number(balance.replace(',', '.')), Number(remaining)))
  return <div className="page"><PageHeader title="Calculadora de troco mínimo" description="Cálculo simplificado preservado da versão original. Não representa o valor efetivamente liberado ao cliente."/><section className="card" style={{ maxWidth: 820 }}><div className="form-grid"><label className="field"><span>Saldo devedor (R$)</span><input className="input" inputMode="decimal" value={balance} onChange={e => setBalance(e.target.value)}/></label><label className="field"><span>Parcelas restantes</span><input className="input" inputMode="numeric" value={remaining} onChange={e => setRemaining(e.target.value)}/></label></div><div className="toolbar" style={{ marginTop: 16 }}><button className="button" onClick={calculate}>Calcular</button><button className="button secondary" onClick={() => { setBalance(''); setRemaining(''); setResult(null) }}>Limpar</button></div>{result ? <div className="result-grid">{Object.entries(result).map(([key, value]) => <div className="result" key={key}><span className="muted">{bankById[key as BankId].name}</span><strong>{typeof value === 'number' ? money(value) : value}</strong></div>)}</div> : <div className="notice">Informe saldo positivo e de 1 a 108 parcelas inteiras.</div>}</section></div>
}

function parseLocale(value: string) { const normalized = value.trim().replace(/\s|R\$/gi, '').replace(/\./g, '').replace(',', '.'); return /^\d+(?:\.\d+)?$/.test(normalized) ? Number(normalized) : NaN }
function CitizenCalculator() {
  const [values, setValues] = useState({ months: '24', rate: '1,99', payment: '', principal: '10000' }); const [result, setResult] = useState('Preencha três dos quatro campos.')
  const calculate = () => {
    const fields = [values.months, values.rate, values.payment, values.principal]; const empty = fields.map((value, index) => value.trim() ? -1 : index).filter(index => index >= 0)
    if (empty.length !== 1) return setResult('Preencha exatamente três campos e deixe um vazio.')
    const parsed = fields.map(value => value.trim() ? parseLocale(value) : null); if (parsed.some((value, index) => value !== null && (!Number.isFinite(value) || value < 0 || (index !== 1 && value === 0)))) return setResult('Informe valores numéricos válidos; apenas os juros podem ser zero.')
    const [months, percent, payment, principal] = parsed as (number | null)[]; if (months !== null && (!Number.isInteger(months) || months > 10000)) return setResult('Informe um número inteiro de meses entre 1 e 10.000.')
    if (empty[0] === 3) return setResult(`Valor financiado: ${money(payment! * priceFactor(percent! / 100, months!))}`)
    if (empty[0] === 2) return setResult(`Valor da prestação: ${money(principal! / priceFactor(percent! / 100, months!))}`)
    if (empty[0] === 0) { const rate = percent! / 100; if (rate && payment! <= principal! * rate) return setResult('A prestação deve ser maior que os juros mensais para quitar o financiamento.'); const calculated = rate ? -Math.log1p(-principal! * rate / payment!) / Math.log1p(rate) : principal! / payment!; return setResult(`Prazo calculado: ${calculated.toLocaleString('pt-BR', { maximumFractionDigits: 4 })} meses.`) }
    if (payment! * months! < principal!) return setResult('Os valores informados exigem taxa negativa, fora desta simulação.'); let lo = 0, hi = 1; while (payment! * priceFactor(hi, months!) > principal! && hi < 1e12) hi *= 2; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (payment! * priceFactor(mid, months!) > principal!) lo = mid; else hi = mid } setResult(`Taxa de juros mensal: ${((lo + hi) * 50).toLocaleString('pt-BR', { maximumFractionDigits: 6 })}%`)
  }
  const fields = [['months', 'Número de meses'], ['rate', 'Taxa de juros mensal (%)'], ['payment', 'Valor da prestação (R$)'], ['principal', 'Valor financiado (R$)']] as const
  return <div className="page"><PageHeader title="Calculadora do cidadão" description="Financiamento com prestações fixas: informe três campos e deixe vazio aquele que deseja calcular."/><section className="card" style={{ maxWidth: 820 }}><div className="form-grid">{fields.map(([key, label]) => <label className="field" key={key}><span>{label}</span><input className="input" inputMode="decimal" value={values[key]} onChange={e => setValues({ ...values, [key]: e.target.value })}/></label>)}</div><div className="toolbar" style={{ marginTop: 16 }}><button className="button" onClick={calculate}>Calcular</button><button className="button secondary" onClick={() => { setValues({ months: '', rate: '', payment: '', principal: '' }); setResult('Preencha três dos quatro campos.') }}>Limpar</button><button className="button secondary" onClick={() => navigator.clipboard?.writeText(result)}>Copiar resultado</button></div><div className="result" role="status"><strong>{result}</strong></div><p className="muted">A primeira prestação ocorre após um mês. Não calcula CET, tarifas ou seguro e não substitui a proposta da instituição.</p></section></div>
}

function ChecklistPage() {
  const [checked, setChecked] = useStoredState<number[]>('apgi-checklist', []); const percent = Math.round(checked.length / checklistItems.length * 100)
  return <div className="page"><PageHeader title="Checklist operacional" description="Conferência local antes da digitação. Não armazene CPF, benefício ou dados pessoais nesta ferramenta."/><section className="card" style={{ maxWidth: 820 }}><div className="section-head"><h2>{checked.length} de {checklistItems.length} concluídos</h2><span className="muted">{percent}%</span></div><div className="progress"><div style={{ width: `${percent}%` }}/></div>{checklistItems.map((item, index) => <label className="check-item" key={item}><input type="checkbox" checked={checked.includes(index)} onChange={() => setChecked(old => old.includes(index) ? old.filter(value => value !== index) : [...old, index])}/><span>{item}</span></label>)}<button className="button secondary" onClick={() => setChecked([])}>Reiniciar checklist</button></section></div>
}

function FavoritesPage() { const [favorites, setFavorites] = useStoredState<string[]>('apgi-favorites', []); return <div className="page"><PageHeader title="Favoritos" description="Atalhos salvos somente neste navegador, sem dados pessoais."/>{favorites.length ? <div className="grid bank-grid">{favorites.map(path => <div className="card" key={path}><NavLink to={path}>{titles[path] ?? bankById[path.split('/')[2] as BankId]?.name ?? path}</NavLink><button className="icon-button" style={{ float: 'right' }} onClick={() => setFavorites(favorites.filter(item => item !== path))}><X size={16}/></button></div>)}</div> : <div className="notice">Nenhum favorito salvo.</div>}</div> }
function HistoryPage({ history, clear }: { history: string[]; clear: () => void }) { return <div className="page"><PageHeader title="Histórico de consultas" description="Últimas páginas acessadas neste navegador. Nenhuma informação de cliente é registrada."/><div className="toolbar"><button className="button secondary" onClick={clear}>Limpar histórico</button></div>{history.length ? <div className="card"><ul className="rule-list">{history.map(path => <li key={path}><NavLink to={path}>{titles[path] ?? bankById[path.split('/')[2] as BankId]?.name ?? path}</NavLink></li>)}</ul></div> : <div className="notice">O histórico está vazio.</div>}</div> }
function SettingsPage({ theme, setTheme, mode, setMode }: { theme: Theme; setTheme: (value: Theme) => void; mode: ViewMode; setMode: (value: ViewMode) => void }) { return <div className="page"><PageHeader title="Configurações" description="Preferências de aparência e profundidade do conteúdo, salvas localmente."/><div className="split"><section className="card"><h2>Tema</h2><p>Escolha claro, escuro ou automático.</p><select className="select" value={theme} onChange={e => setTheme(e.target.value as Theme)}><option value="light">Claro</option><option value="dark">Escuro</option><option value="system">Automático</option></select></section><section className="card"><h2>Modo de conteúdo</h2><p>Consulta prioriza respostas rápidas; aprendizado oferece trilha, exercícios, progresso e orientações de estudo.</p><select className="select" value={mode} onChange={e => setMode(e.target.value as ViewMode)}><option value="consulta">Consulta</option><option value="aprendizado">Aprendizado</option></select></section></div></div> }

function SearchDialog({ close, navigate }: { close: () => void; navigate: (path: string) => void }) {
  const [query, setQuery] = useState('')
  const index = useMemo(() => [
    ...navGroups.flatMap(group => group.items.map(item => ({ title: item.label, category: group.label, path: item.to, context: 'Funcionalidade do Assistente Império' }))),
    ...banks.map(bank => ({ title: bank.name, category: 'INSTITUIÇÃO', path: `/bancos/${bank.id}`, context: [...bank.overview, ...bank.restrictions].join(' · ') })),
    ...origins.map(origin => ({ title: origin, category: 'BANCO DE ORIGEM', path: `/quem-porta?origem=${encodeURIComponent(origin)}`, context: 'Consultar matriz de portabilidade' })),
    ...Object.entries(speciesNames).map(([code, name]) => ({ title: `${code.padStart(2, '0')} · ${name}`, category: 'ESPÉCIE', path: `/especies?especie=${code}`, context: 'Consultar compatibilidade por instituição' })),
  ], [])
  const results = query.trim() ? index.filter(item => normalize(`${item.title} ${item.category} ${item.context}`).includes(normalize(query))).slice(0, 12) : index.slice(0, 8)
  useEffect(() => { const handler = (event: KeyboardEvent) => event.key === 'Escape' && close(); addEventListener('keydown', handler); return () => removeEventListener('keydown', handler) }, [close])
  return <div className="dialog-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && close()}><section className="dialog" role="dialog" aria-modal="true" aria-label="Pesquisa global"><input autoFocus className="input" placeholder="Buscar bancos, regras, espécies e ferramentas…" value={query} onChange={e => setQuery(e.target.value)}/><div>{results.map(result => <button className="search-result" key={`${result.category}-${result.title}`} onClick={() => navigate(result.path)}><strong>{result.title}</strong><small>{result.category} · {result.context}</small></button>)}{!results.length && <p className="muted" style={{ padding: 16 }}>Nenhum resultado encontrado.</p>}</div></section></div>
}

export function App() { return <BrowserRouter><AppLayout/></BrowserRouter> }
