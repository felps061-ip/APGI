import { describe, expect, it } from 'vitest'
import { calculateCashback, portabilityStatus, priceFactor, speciesStatus } from '../src/data/apgi'

describe('matriz de portabilidade preservada', () => {
  it('mantém regras críticas de C6, Facta e Pine', () => {
    expect(portabilityStatus('C6', 'finanto').kind).toBe('nao-faz')
    expect(portabilityStatus('C6', 'quali').label).toBe('360 dias de contrato')
    expect(portabilityStatus('Facta', 'icred').label).toBe('12 pagas + extrato do dia')
    expect(['finanto', 'quali', 'icred', 'happy'].every(bank => portabilityStatus('Pine', bank as never).kind === 'nao-faz')).toBe(true)
  })
})

describe('calculadora de troco', () => {
  it('reproduz os resultados de referência', () => {
    expect(calculateCashback(10000, 65)).toEqual({ finanto: 300, quali: 300, icred: 100, happy: 500 })
    expect(calculateCashback(10000, 56)).toMatchObject({ finanto: 300, quali: 500 })
    expect(calculateCashback(10000, 72)).toMatchObject({ finanto: 'Consultar', quali: 200 })
    expect(calculateCashback(2800, 65)).toMatchObject({ icred: 200, happy: 'Saldo abaixo do mínimo comercial' })
  })

  it('rejeita entradas inválidas', () => {
    expect(calculateCashback(0, 65)).toBeNull()
    expect(calculateCashback(10000, 56.5)).toBeNull()
    expect(calculateCashback(10000, 109)).toBeNull()
  })
})

describe('espécies e Price', () => {
  it('mantém estados críticos de espécies', () => {
    expect(speciesStatus(32, 'finanto').kind).toBe('nao-informado')
    expect(speciesStatus(32, 'quali').label).toBe('Invalidez suspensa')
    expect(speciesStatus(32, 'icred').kind).toBe('condicional')
    expect(speciesStatus(54, 'happy').kind).toBe('nao-informado')
  })

  it('calcula o fator de prestações fixas', () => {
    expect(priceFactor(0, 24)).toBe(24)
    expect(priceFactor(0.0199, 24)).toBeCloseTo(18.935369, 5)
  })
})
