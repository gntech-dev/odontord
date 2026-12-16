import { describe, it, expect } from 'vitest';
import {
  isValidCedula, formatCedula, isValidRnc, formatRnc,
  isValidPhoneRD, normalizePhoneRD, parseNcf, isValidNcf, buildNcf,
} from './index';

// Genera el dígito verificador para construir cédulas de prueba ficticias.
function cedulaCheck(ten: string): string {
  let s = 0;
  for (let i = 0; i < 10; i++) { let p = Number(ten[i]) * (i % 2 ? 2 : 1); if (p > 9) p -= 9; s += p; }
  return ten + ((10 - (s % 10)) % 10);
}

describe('cédula', () => {
  const valid = cedulaCheck('0010000001');
  it('acepta cédula válida con y sin guiones', () => {
    expect(isValidCedula(valid)).toBe(true);
    expect(isValidCedula(formatCedula(valid))).toBe(true);
  });
  it('rechaza dígito verificador incorrecto', () => {
    const bad = valid.slice(0, 10) + ((Number(valid[10]) + 1) % 10);
    expect(isValidCedula(bad)).toBe(false);
  });
  it('rechaza longitudes incorrectas y ceros', () => {
    expect(isValidCedula('123')).toBe(false);
    expect(isValidCedula('00000000000')).toBe(false);
  });
  it('formatea', () => expect(formatCedula('00100000013')).toBe('001-0000001-3'));
});

describe('RNC', () => {
  it('acepta RNC válido de la DGII (101-01063-2 Banco Popular → 101010632)', () => {
    expect(isValidRnc('101010632')).toBe(true);
    expect(isValidRnc('1-01-01063-2')).toBe(true);
  });
  it('rechaza RNC inválido', () => expect(isValidRnc('101010633')).toBe(false));
  it('formatea', () => expect(formatRnc('101010632')).toBe('1-01-01063-2'));
});

describe('teléfonos', () => {
  it('valida códigos de área RD', () => {
    expect(isValidPhoneRD('809-555-1234')).toBe(true);
    expect(isValidPhoneRD('+1 (829) 555-1234')).toBe(true);
    expect(isValidPhoneRD('849 555 1234')).toBe(true);
    expect(isValidPhoneRD('305-555-1234')).toBe(false);
  });
  it('normaliza a E.164', () => expect(normalizePhoneRD('(809) 555-1234')).toBe('+18095551234'));
});

describe('NCF', () => {
  it('analiza NCF tradicional', () => {
    expect(parseNcf('B0100000001')).toMatchObject({ serie: 'B', type: '01', sequence: 1 });
  });
  it('analiza e-NCF', () => {
    expect(parseNcf('E320000000123')).toMatchObject({ serie: 'E', type: '32', sequence: 123 });
  });
  it('rechaza combinaciones inválidas', () => {
    expect(isValidNcf('B3100000001')).toBe(false);
    expect(isValidNcf('E010000000001')).toBe(false);
    expect(isValidNcf('B01123')).toBe(false);
  });
  it('construye', () => {
    expect(buildNcf('B', '02', 45)).toBe('B0200000045');
    expect(buildNcf('E', '31', 7)).toBe('E310000000007');
  });
});
