export type BankId = 'finanto' | 'quali' | 'icred' | 'happy'
export type StatusKind = 'faz' | 'condicional' | 'nao-faz' | 'nao-informado'
export type Status = { kind: StatusKind; label: string }

export const banks = [
  { id: 'finanto', name: 'Finanto', document: '/documentos/finanto.pdf', legacy: '/finanto.html', overview: ['Portabilidade pura e Port+Refin', 'Novo: parcela mínima R$ 20,00', 'Port+Refin: parcela mínima R$ 50,00', '22 a 68 anos e 10 meses em 108x'], restrictions: ['Não opera analfabetos ou representante legal', 'Margem negativa somente no Port+Refin quando coberta', 'Confirmar lacunas das faixas de parcela'], source: 'Roteiro Finanto, p. 9-16' },
  { id: 'quali', name: 'Quali', document: '/documentos/quali.pdf', legacy: '/quali.html', overview: ['Port+Refin: até 108x e R$ 150 mil', 'Novo: parcela mínima R$ 20,00', '0 pagas com 30 dias para regra geral', '18 a 69 anos e 9 meses'], restrictions: ['Invalidez suspensa', 'Não opera analfabetos ou representante legal', 'Mais de uma parcela em atraso não porta'], source: 'Resumo Operacional Quali, p. 3-7' },
  { id: 'icred', name: 'iCRED', document: '/documentos/icred.pdf', legacy: '/icred.html', overview: ['Port+Refin: mínimo financiado R$ 3.000,00', 'Troco mínimo R$ 100,00', 'Novo/margem livre: mínimo financiado R$ 1.200,00', '18 a 73 anos, 11 meses e 29 dias'], restrictions: ['Não faz portabilidade pura isolada', 'Não opera analfabetos ou representante legal', 'Demais bancos dependem de iFlow/CIP'], source: 'Roteiro iCRED V21, p. 7-10' },
  { id: 'happy', name: 'Happy', document: undefined, legacy: '/happy.html', overview: ['21 a 69 anos, 11 meses e 29 dias', 'Até 108x e R$ 100 mil (referência)', 'Piso documental de troco R$ 100,00', 'Regra comercial de 1 parcela paga'], restrictions: ['Espécie 32 suspensa', 'Divergências de saldo, troco e analfabetos: confirmar', 'PDF original não estava disponível no material'], source: 'Guia textual legado e resumo operacional' },
] as const satisfies readonly { id: BankId; name: string; document?: string; legacy: string; overview: string[]; restrictions: string[]; source: string }[]

export const bankById = Object.fromEntries(banks.map((bank) => [bank.id, bank])) as Record<BankId, (typeof banks)[number]>

const blocked: Record<BankId, string[]> = {
  finanto: ['Inbursa', 'QI', 'PicPay', 'Pine', 'BNP Paribas', 'Alfa', 'Facta', 'Safra', 'Paraná', 'C6'],
  quali: ['Inbursa', 'Alfa', 'Banese', 'Bradescard', 'Topázio', 'Original', 'Master', 'ABC Brasil', 'Paraná', 'Senff', 'CCB Brasil', 'QI', 'Bari', 'AL5', 'Zema', 'Bradesco Financiamentos', 'Crediare', 'Industrial do Brasil', 'Pine', 'Digimais', 'Paulista', 'Facta', 'Nubank', 'BRB'],
  icred: ['QI', 'Pine', 'Inbursa', 'Paraná'],
  happy: ['Pine', 'Inbursa', 'QI', 'BRB'],
}

const conditions: Record<BankId, Record<string, string>> = {
  finanto: { PAN: 'Acima de 12 pagas', Santander: 'Acima de 12 pagas', Mercantil: 'Acima de 12 pagas', Agibank: 'Acima de 12 pagas', Daycoval: 'Acima de 12 pagas', 'Parati / Meu Tudo': 'Acima de 12 pagas', BRB: 'Código 925, contrato original 84x ou 96x' },
  quali: { PAN: '360 dias de contrato', Daycoval: '360 dias de contrato', C6: '360 dias de contrato' },
  icred: { PAN: '12 pagas', Facta: '12 pagas + extrato do dia', C6: '12 pagas', Bari: 'Extrato do dia', Renner: 'Extrato do dia', Nubank: 'Extrato do dia', Original: 'Extrato do dia', CSF: 'Extrato do dia', Zema: 'Extrato do dia', 'BNP Paribas': 'Extrato do dia', BRB: 'Extrato do dia' },
  happy: { PAN: 'Acima de 12 pagas', Facta: 'Acima de 12 pagas' },
}

export const origins = [...new Set(['C6', 'PAN', 'Facta', 'Daycoval', 'BRB', 'Nubank', ...Object.values(blocked).flat(), ...Object.values(conditions).flatMap(Object.keys)])].sort((a, b) => a.localeCompare(b, 'pt-BR'))
export const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function portabilityStatus(origin: string, bank: BankId): Status {
  if (blocked[bank].includes(origin)) return { kind: 'nao-faz', label: 'Não faz' }
  if (conditions[bank][origin]) return { kind: 'condicional', label: conditions[bank][origin] }
  if (bank === 'finanto') return { kind: 'faz', label: '30 dias no retorno do saldo' }
  if (bank === 'quali') return { kind: 'faz', label: '30 dias de contrato' }
  if (bank === 'happy') return { kind: 'faz', label: 'A partir de 1 paga' }
  return { kind: 'nao-informado', label: 'Consultar iFlow e participação na CIP' }
}

export const speciesNames: Record<number, string> = { 1: 'Pensão por morte rural', 2: 'Pensão por morte por acidente rural', 3: 'Pensão por morte empregador rural', 4: 'Invalidez trabalhador rural', 5: 'Invalidez por acidente rural', 6: 'Invalidez empregador rural', 7: 'Aposentadoria por idade rural', 8: 'Aposentadoria por idade empregador rural', 19: 'Pensão de estudante', 20: 'Pensão de ex-diplomata', 21: 'Pensão por morte previdenciária', 22: 'Pensão por morte estatutária', 23: 'Pensão por morte ex-combatente', 24: 'Pensão especial', 26: 'Pensão especial', 27: 'Pensão por morte servidor público', 28: 'Pensão por morte RGPS', 29: 'Pensão por morte ex-combatente marítimo', 31: 'Auxílio-doença', 32: 'Aposentadoria por invalidez previdenciária', 33: 'Invalidez aeronauta', 34: 'Invalidez ex-combatente marítimo', 37: 'Aposentadoria extranumerário', 38: 'Aposentadoria extranumerário', 41: 'Aposentadoria por idade', 42: 'Aposentadoria por tempo de contribuição', 43: 'Aposentadoria ex-combatente', 44: 'Aposentadoria aeronauta', 45: 'Aposentadoria jornalista', 46: 'Aposentadoria especial', 49: 'Aposentadoria ordinária', 51: 'Invalidez extinto plano básico', 52: 'Aposentadoria por idade extinto plano básico', 54: 'Pensão especial vitalícia', 55: 'Pensão por morte extinto plano básico', 56: 'Pensão vitalícia talidomida', 57: 'Aposentadoria professor', 58: 'Aposentadoria anistiados', 59: 'Pensão por morte anistiados', 60: 'Pensão especial portador de SIDA', 72: 'Aposentadoria tempo de serviço lei de guerra', 78: 'Aposentadoria idade lei de guerra', 81: 'Aposentadoria compulsória Ex-SASSE', 82: 'Aposentadoria tempo de serviço Ex-SASSE', 83: 'Invalidez Ex-SASSE', 84: 'Pensão por morte Ex-SASSE', 87: 'BPC/LOAS pessoa com deficiência', 88: 'BPC/LOAS idoso', 89: 'Pensão vítimas hemodiálise', 92: 'Invalidez acidente de trabalho', 93: 'Pensão por morte acidente de trabalho', 96: 'Pensão especial hanseníase' }

const finantoFaz = [7, 8, 37, 38, 41, 42, 43, 44, 45, 49, 52, 57, 58, 72, 78, 81, 82]
const finanto45 = [1, 2, 3, 21, 28, 29, 93]
const invalidity = [4, 5, 6, 32, 33, 34, 51, 83, 92]
const qualiFaz = [7, 8, 37, 38, 41, 42, 43, 44, 45, 46, 49, 52, 57, 58, 72, 78, 82]
const quali45 = [1, 2, 3, 19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 54, 55, 56, 59, 89, 93]
const happyFaz = [1, 3, 7, 8, 19, 20, 22, 24, 26, 27, 28, 37, 38, 41, 42, 43, 44, 45, 46, 49, 52, 55, 56, 57, 58, 59, 60, 72, 78, 81, 82, 89, 96]
const happyPension = [2, 21, 23, 29, 84, 93]
const happyNo = [9, 10, 11, 12, 13, 15, 18, 25, 30, 31, 35, 36, 39, 40, 47, 48, 50, 53, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 73, 74, 75, 76, 77, 79, 80, 85, 86, 87, 88, 94, 95, 97, 98, 99]

export function speciesStatus(code: number, bank: BankId): Status {
  if (bank === 'icred') {
    if (invalidity.includes(code)) return { kind: 'condicional', label: '55–59: mais de 15 anos de benefício; 60+: sem exigência de tempo' }
    if ([1, 2, 3, 21, 22, 23, 27, 28, 29, 55, 59, 84, 93].includes(code)) return { kind: 'condicional', label: 'Conferir duração da pensão' }
    if ([7, 8, 26, 37, 38, 41, 42, 43, 44, 45, 46, 49, 52, 56, 57, 58, 72, 78, 81, 82, 96].includes(code)) return { kind: 'faz', label: 'Faz' }
    if (happyNo.includes(code)) return { kind: 'nao-faz', label: 'Não faz' }
    return { kind: 'nao-informado', label: 'Não informado' }
  }
  if (bank === 'finanto') { if (finantoFaz.includes(code)) return { kind: 'faz', label: 'Faz' }; if (finanto45.includes(code)) return { kind: 'condicional', label: 'Acima de 45 anos' }; if (invalidity.includes(code) && code !== 32) return { kind: 'condicional', label: 'Acima de 60 anos' }; if (code === 87) return { kind: 'nao-faz', label: 'Não opera' }; if (code === 88) return { kind: 'nao-faz', label: 'Suspenso' }; return { kind: 'nao-informado', label: 'Não informado' } }
  if (bank === 'quali') { if (qualiFaz.includes(code)) return { kind: 'faz', label: 'Faz' }; if (quali45.includes(code)) return { kind: 'condicional', label: 'Acima de 45 anos' }; if (invalidity.includes(code)) return { kind: 'nao-faz', label: 'Invalidez suspensa' }; return { kind: 'nao-informado', label: 'Não informado' } }
  if (code === 32) return { kind: 'nao-faz', label: 'Suspenso' }; if (code === 54) return { kind: 'nao-informado', label: 'Divergência — confirmar' }; if (invalidity.includes(code)) return { kind: 'condicional', label: '55–59: benefício há 15 anos; 60+: regra geral' }; if (happyPension.includes(code)) return { kind: 'condicional', label: 'Conferir expiração da pensão' }; if (happyFaz.includes(code)) return { kind: 'faz', label: 'Faz' }; if (happyNo.includes(code)) return { kind: 'nao-faz', label: 'Não atendida' }; return { kind: 'nao-informado', label: 'Não informado' }
}

export const minimums = [
  ['iCRED', 'Sem saldo fixo. Financiamento mínimo de R$ 3.000,00', 'Não informada', 'Financiamento mínimo R$ 1.200,00 (não é parcela)', 'Troco mínimo R$ 100,00'],
  ['Finanto', 'Não informado', 'R$ 50,00', 'R$ 20,00', 'Maior entre R$ 100,00 e percentual aplicável'],
  ['Quali', 'Não informado na regra atual', 'Não informada', 'R$ 20,00', 'Maior entre R$ 100,00 e percentual aplicável'],
  ['Happy', 'Não informado no roteiro; comunicado comercial: R$ 3.000,00. Confirmar', 'Não informada', 'Não informada', 'R$ 100,00 no roteiro; 5% comercial. Confirmar aplicação'],
]

export const checklistItems = ['Banco de origem e número do contrato', 'Idade e espécie do benefício', 'Representante legal', 'Parcelas pagas e restantes', 'Saldo devedor e margem', 'Restrições do destino', 'Troco mínimo', 'Documentos e dados bancários', 'Extrato atualizado quando exigido', 'Condições explicadas ao cliente', 'Autorização pelos meios exigidos']

export function calculateCashback(balance: number, remaining: number) {
  if (!Number.isFinite(balance) || balance <= 0 || !Number.isInteger(remaining) || remaining < 1 || remaining > 108) return null
  const floor = (rate: number) => Math.max(100, balance * rate)
  return { finanto: remaining === 72 ? 'Consultar' : floor(remaining > 72 ? .02 : remaining >= 56 ? .03 : .05), quali: floor(remaining >= 72 ? .02 : remaining >= 57 ? .03 : .05), icred: Math.max(100, 3000 - balance), happy: balance < 3000 ? 'Saldo abaixo do mínimo comercial' : floor(.05) }
}

export function priceFactor(rate: number, months: number) { return rate === 0 ? months : -Math.expm1(-months * Math.log1p(rate)) / rate }
