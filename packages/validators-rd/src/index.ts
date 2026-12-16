/**
 * Validadores para datos de República Dominicana.
 * Licencia MIT — reutilizable en cualquier proyecto.
 */

const onlyDigits = (v: string): string => (v ?? '').replace(/\D/g, '');

/** Valida una cédula dominicana (11 dígitos, algoritmo de Luhn modificado de la JCE). */
export function isValidCedula(value: string): boolean {
  const d = onlyDigits(value);
  if (d.length !== 11 || /^0{11}$/.test(d)) return false;
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    let p = Number(d[i]) * (i % 2 === 0 ? 1 : 2);
    if (p > 9) p -= 9;
    sum += p;
  }
  const check = (10 - (sum % 10)) % 10;
  return check === Number(d[10]);
}

/** Formatea una cédula como 000-0000000-0. */
export function formatCedula(value: string): string {
  const d = onlyDigits(value);
  if (d.length !== 11) return value;
  return `${d.slice(0, 3)}-${d.slice(3, 10)}-${d.slice(10)}`;
}

/** Valida un RNC de 9 dígitos (personas jurídicas) según el algoritmo de la DGII. */
export function isValidRnc(value: string): boolean {
  const d = onlyDigits(value);
  if (d.length === 11) return isValidCedula(d); // personas físicas usan su cédula
  if (d.length !== 9) return false;
  const weights = [7, 9, 8, 6, 5, 4, 3, 2];
  const sum = weights.reduce((acc, w, i) => acc + w * Number(d[i]), 0);
  const r = sum % 11;
  const check = r === 0 ? 2 : r === 1 ? 1 : 11 - r;
  return check === Number(d[8]);
}

/** Formatea un RNC de 9 dígitos como 0-00-00000-0. */
export function formatRnc(value: string): string {
  const d = onlyDigits(value);
  if (d.length === 11) return formatCedula(d);
  if (d.length !== 9) return value;
  return `${d[0]}-${d.slice(1, 3)}-${d.slice(3, 8)}-${d[8]}`;
}

const RD_AREA_CODES = ['809', '829', '849'];

/** Valida un teléfono dominicano (809/829/849), con o sin +1. */
export function isValidPhoneRD(value: string): boolean {
  let d = onlyDigits(value);
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  return d.length === 10 && RD_AREA_CODES.includes(d.slice(0, 3));
}

/** Normaliza un teléfono a formato E.164 (+18095551234) o devuelve null si es inválido. */
export function normalizePhoneRD(value: string): string | null {
  if (!isValidPhoneRD(value)) return null;
  const d = onlyDigits(value);
  return `+1${d.slice(-10)}`;
}

/** Tipos de comprobante fiscal conocidos (serie B tradicional y E electrónica). */
export const NCF_TYPES: Record<string, string> = {
  '01': 'Crédito Fiscal',
  '02': 'Consumo',
  '03': 'Nota de Débito',
  '04': 'Nota de Crédito',
  '11': 'Comprobante de Compras',
  '12': 'Registro Único de Ingresos',
  '13': 'Gastos Menores',
  '14': 'Regímenes Especiales',
  '15': 'Gubernamental',
  '16': 'Exportaciones',
  '17': 'Pagos al Exterior',
  '31': 'Factura de Crédito Fiscal Electrónica',
  '32': 'Factura de Consumo Electrónica',
  '33': 'Nota de Débito Electrónica',
  '34': 'Nota de Crédito Electrónica',
  '41': 'Compras Electrónico',
  '43': 'Gastos Menores Electrónico',
  '44': 'Regímenes Especiales Electrónico',
  '45': 'Gubernamental Electrónico',
  '46': 'Exportaciones Electrónico',
  '47': 'Pagos al Exterior Electrónico',
};

export interface ParsedNcf {
  serie: 'B' | 'E';
  type: string;
  typeName: string;
  sequence: number;
}

/** Analiza un NCF (B + 2 + 8 dígitos) o e-NCF (E + 2 + 10 dígitos). */
export function parseNcf(value: string): ParsedNcf | null {
  const v = (value ?? '').trim().toUpperCase();
  const m = /^(B)(\d{2})(\d{8})$/.exec(v) ?? /^(E)(\d{2})(\d{10})$/.exec(v);
  if (!m) return null;
  const [, serie, type, seq] = m;
  const typeName = NCF_TYPES[type];
  if (!typeName) return null;
  const electronic = Number(type) >= 31;
  if ((serie === 'E') !== electronic) return null;
  return { serie: serie as 'B' | 'E', type, typeName, sequence: Number(seq) };
}

export const isValidNcf = (value: string): boolean => parseNcf(value) !== null;

/** Construye un NCF/e-NCF a partir de serie, tipo y secuencia. */
export function buildNcf(serie: 'B' | 'E', type: string, sequence: number): string {
  const len = serie === 'B' ? 8 : 10;
  return `${serie}${type.padStart(2, '0')}${String(sequence).padStart(len, '0')}`;
}
