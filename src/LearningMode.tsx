import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import './styles/learning-mode.css'

type Lesson = { id: string; title: string; intro: string; links: { to: string; label: string }[]; question: string; options: string[]; correct: number; explanation: string }

const lessons: Lesson[] = [
  { id: 'fundamentos', title: 'Fundamentos e roteiro', intro: 'Comece pelos roteiros das instituições. Compare as modalidades, leia as restrições e consulte o material original antes de concluir o pré-enquadramento.', links: [{to:'/bancos',label:'Estudar os roteiros'},{to:'/regras',label:'Revisar regras'}], question: 'A visão estruturada do Assistente substitui a leitura da fonte original em caso de dúvida?', options: ['Sim, sempre', 'Não. Consulte a fonte e confirme a regra quando necessário', 'Somente quando a informação estiver ausente'], correct: 1, explanation: 'O documento original é a referência de rastreabilidade; divergências precisam de confirmação.' },
  { id: 'cliente', title: 'Análise de elegibilidade', intro: 'Identifique a espécie de benefício e confira as condições da instituição pretendida. Não confunda ausência de informação com uma autorização ou recusa.', links: [{to:'/especies',label:'Estudar espécies de benefício'},{to:'/checklist',label:'Conferir checklist'}], question: 'Uma espécie aparece como não informada. Qual é a conduta adequada?', options: ['Autorizar automaticamente', 'Recusar automaticamente', 'Confirmar a regra com a mesa operacional'], correct: 2, explanation: 'A ausência de informação não equivale a permissão ou recusa.' },
  { id: 'bancos', title: 'Regras dos bancos', intro: 'Estude as instituições individualmente e compare suas condições. Uma regra de um banco não deve ser aplicada automaticamente aos demais.', links: [{to:'/bancos',label:'Estudar instituições'},{to:'/comparador',label:'Comparar bancos'},{to:'/regras',label:'Consultar regras'}], question: 'Como comparar duas instituições?', options: ['Verificar as condições e restrições de cada uma', 'Aplicar sempre a regra de uma à outra', 'Escolher sem verificar a fonte'], correct: 0, explanation: 'O comparador apresenta condições lado a lado; não estabelece um ranking automático.' },
  { id: 'oportunidades', title: 'Identificação de oportunidades', intro: 'Pesquise o banco de origem e os destinos possíveis. Depois, verifique saldo, parcela e condições aplicáveis ao contrato.', links: [{to:'/quem-porta',label:'Estudar a matriz'},{to:'/minimos',label:'Estudar valores mínimos'}], question: 'Saldo mínimo e parcela mínima representam a mesma coisa?', options: ['Sim', 'Não, são critérios diferentes', 'Sempre representam o troco'], correct: 1, explanation: 'Saldo, parcela e valor financiado mínimo são critérios distintos.' },
  { id: 'simulacoes', title: 'Simulações e prática', intro: 'Experimente as calculadoras com valores fictícios. Interprete os resultados como simulações, sem prometer valores ao cliente.', links: [{to:'/calculadora-troco',label:'Praticar cálculo de troco'},{to:'/calculadora-cidadao',label:'Praticar cálculo financeiro'}], question: 'O cálculo simplificado de troco garante o valor liberado?', options: ['Sim', 'Sim, se o saldo for positivo', 'Não, é uma estimativa'], correct: 2, explanation: 'A simulação não substitui a proposta da instituição nem garante liberação.' },
  { id: 'revisao', title: 'Revisão operacional', intro: 'Revise as informações e utilize o checklist antes de encaminhar uma operação. Não insira dados pessoais de clientes nas ferramentas locais.', links: [{to:'/checklist',label:'Revisar checklist'},{to:'/regras',label:'Revisar regras dos bancos'}], question: 'É adequado armazenar CPF e número de benefício no checklist local?', options: ['Não', 'Sim, em qualquer situação', 'Sim, desde que esteja no modo aprendizado'], correct: 0, explanation: 'O checklist é de conferência operacional e não deve guardar dados pessoais.' },
]

function readProgress(): string[] {
  try { const value: unknown = JSON.parse(localStorage.getItem('apgi-learning-progress-v1') ?? '[]'); return Array.isArray(value) ? lessons.filter(l => value.includes(l.id)).map(l => l.id) : [] } catch { return [] }
}

function LessonCard({ lesson, done, complete }: { lesson: Lesson; done: boolean; complete: () => void }) {
  const [answer, setAnswer] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  return <article className="card learning-lesson">
    <div className="learning-lesson-heading"><span className="eyebrow">Módulo {String(lessons.indexOf(lesson)+1).padStart(2,'0')}</span><span className="chip">{done ? 'Concluído' : 'Em estudo'}</span></div>
    <h2>{lesson.title}</h2><p>{lesson.intro}</p>
    <div className="learning-links">{lesson.links.map(link => <NavLink className="button secondary" key={link.to} to={link.to}>{link.label}</NavLink>)}</div>
    <details className="learning-quiz"><summary>Exercício de fixação</summary>
      <fieldset><legend>{lesson.question}</legend>{lesson.options.map((option,index) => <label className="learning-option" key={option}><input type="radio" name={`quiz-${lesson.id}`} checked={answer===index} onChange={()=>{setAnswer(index);setSubmitted(false)}}/>{option}</label>)}</fieldset>
      <button className="button" disabled={answer===null} onClick={()=>{setSubmitted(true); if(answer===lesson.correct) complete()}}>Conferir resposta</button>
      {submitted && <div className="notice" role="status"><strong>{answer===lesson.correct ? 'Resposta correta!' : 'Revise e tente novamente.'}</strong>{answer===lesson.correct && <p>{lesson.explanation}</p>}</div>}
    </details>
  </article>
}

export function LearningHome() {
  const [completed,setCompleted] = useState(readProgress)
  useEffect(()=>{try{localStorage.setItem('apgi-learning-progress-v1',JSON.stringify(completed))}catch{/* storage unavailable */}},[completed])
  const percent=Math.round(completed.length/lessons.length*100)
  const next=lessons.find(lesson=>!completed.includes(lesson.id))
  return <div className="page learning-home">
    <header className="page-header"><span className="eyebrow">Assistente Império · Academia operacional</span><h1>Central de aprendizado</h1><p className="lede">Estude, pratique e desenvolva seu conhecimento em portabilidade com os materiais do Assistente.</p></header>
    <section className="card learning-progress"><div className="section-head"><h2>Seu progresso</h2><strong>{percent}%</strong></div><div className="progress" role="progressbar" aria-label="Progresso dos módulos" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><div style={{width:`${percent}%`}}/></div><p>{completed.length} de {lessons.length} módulos concluídos · salvo neste navegador.</p>{next ? <a className="button" href={`#modulo-${next.id}`}>Continuar aprendendo</a> : <p>Trilha concluída. Revise os conteúdos sempre que precisar.</p>}<button className="button secondary" onClick={()=>{if(window.confirm('Reiniciar o progresso desta trilha?')) setCompleted([])}}>Reiniciar progresso</button></section>
    <section className="section"><div className="section-head"><h2>Trilha de treinamento</h2></div><div className="grid learning-grid">{lessons.map(lesson=><div id={`modulo-${lesson.id}`} key={lesson.id} className="learning-anchor"><LessonCard lesson={lesson} done={completed.includes(lesson.id)} complete={()=>setCompleted(old=>old.includes(lesson.id)?old:[...old,lesson.id])}/></div>)}</div></section>
    <div className="notice">Use dados fictícios nos exercícios. Regras bancárias e condições ausentes devem ser confirmadas na fonte operacional.</div>
  </div>
}

const guides: Record<string,{title:string;steps:string[]}> = {
  '/bancos': {title:'Como estudar os roteiros',steps:['Escolha uma instituição e leia a visão geral.','Revise as restrições e confira o documento original, quando disponível.']},
  '/quem-porta': {title:'Aprenda a interpretar a matriz',steps:['Pesquise um banco de origem fictício e compare os destinos.','Diferencie condições, recusas e informações ausentes.']},
  '/especies': {title:'Aprenda a avaliar a espécie',steps:['Localize um código de benefício e compare as instituições.','Confirme as condições e não presuma elegibilidade.']},
  '/minimos': {title:'Entenda os valores mínimos',steps:['Diferencie saldo, parcela, valor financiado e troco.','Compare as condições por instituição sem preencher lacunas.']},
  '/regras': {title:'Estude as regras operacionais',steps:['Pesquise uma modalidade e leia as condições por instituição.','Confirme eventuais divergências antes de concluir o enquadramento.']},
  '/comparador': {title:'Exercício de comparação',steps:['Selecione duas instituições e compare modalidades, prazos e restrições.','Identifique quais informações exigem confirmação.']},
  '/calculadora-troco': {title:'Prática de simulação',steps:['Use um saldo fictício e varie a quantidade de parcelas restantes.','Interprete o resultado como estimativa, não como promessa de liberação.']},
  '/calculadora-cidadao': {title:'Prática de matemática financeira',steps:['Preencha três campos fictícios e deixe o quarto vazio.','Observe como a alteração de prazo ou juros modifica o resultado.']},
  '/checklist': {title:'Revisão de atendimento',steps:['Simule a conferência das etapas com dados fictícios.','Não armazene CPF, benefício ou outros dados pessoais.']},
}
export function LearningGuide({ path }: { path: string }) {
  const guide=path.startsWith('/bancos/') ? guides['/bancos'] : guides[path]
  if(!guide) return null
  return <section className="card learning-guide" aria-label="Orientação de aprendizado"><span className="eyebrow">Modo aprendizado</span><h2>{guide.title}</h2><ol>{guide.steps.map(step=><li key={step}>{step}</li>)}</ol><NavLink to="/">Voltar à trilha de aprendizado</NavLink></section>
}
