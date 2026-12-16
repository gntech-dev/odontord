# 05 · Cumplimiento regulatorio en República Dominicana

> ⚠️ Este documento es una guía de trabajo para el equipo, **no asesoría legal**. Toda afirmación debe ser validada con la normativa vigente y con profesionales (abogados, contadores). Contribuciones con fuentes oficiales son bienvenidas.

## 1. Facturación — DGII

### Comprobantes Fiscales (NCF)
- Norma General 06-2018 sobre comprobantes fiscales.
- Tipos más usados en un consultorio:
  - **B01 / E31** — Crédito Fiscal (empresas que deducen gastos).
  - **B02 / E32** — Consumo (paciente final).
  - **B04 / E34** — Nota de Crédito.
  - **B14 / E44** — Regímenes especiales, **B15 / E45** — Gubernamental (cuando aplique).

### Facturación electrónica (e-CF)
- **Ley 32-23** de Facturación Electrónica: obligatoriedad escalonada para los contribuyentes según su tamaño.
- Requisitos técnicos a implementar en `packages/ecf`:
  - Generar XML según los esquemas XSD publicados por la DGII.
  - Firma digital **XMLDSig** con certificado emitido por una entidad autorizada (persona física o jurídica).
  - Autenticación con la DGII (semilla → token).
  - Envío, consulta de **TrackId** y estado (aceptado, rechazado, aceptado condicional).
  - **Resumen de Factura de Consumo** (RFCE) para E32 menores al umbral establecido.
  - Representación impresa con **código QR** y código de seguridad.
  - Aprobación comercial / acuse de recibo cuando aplique.
  - Proceso de **certificación** como emisor ante la DGII (ambientes de pruebas `TesteCF` y `CerteCF`).
- Alternativa: integrar con **proveedores de servicios de facturación electrónica** autorizados mediante un adaptador (interfaz `EcfProvider`).

### ITBIS
- Los servicios de salud están generalmente **exentos** de ITBIS (Ley 253-12 / Código Tributario). La venta de productos (cepillos, blanqueamiento cosmético, etc.) puede estar gravada. → Configurable por procedimiento/producto. **Validar con contador.**

### Reportes
- **606** (compras), **607** (ventas), **608** (comprobantes anulados) exportables en el formato de la DGII.
- Validación de RNC/cédula contra el padrón de contribuyentes.

## 2. Seguros de salud — ARS / SISALRIL

- **Ley 87-01** del Sistema Dominicano de Seguridad Social; supervisión de la **SISALRIL**.
- El Plan Básico de Salud (PDSS) incluye ciertas coberturas odontológicas; muchos planes complementarios amplían cobertura.
- Flujos a soportar:
  - Verificación de afiliación (portal/llamada → registro manual del resultado; API si la ARS la ofrece).
  - **Número de autorización** por procedimiento.
  - Cálculo de cobertura, copago y diferencia.
  - Reclamaciones periódicas, glosas y conciliación de pagos.
- Cada ARS tiene formatos propios → plantillas de exportación configurables.

## 3. Protección de datos personales

- **Constitución, art. 44** (derecho a la intimidad y autodeterminación informativa).
- **Ley 172-13** sobre protección integral de datos personales.
- Los datos de salud son **datos sensibles**. Implicaciones para el software:
  - Consentimiento informado del paciente para tratamiento de datos.
  - Derechos de acceso, rectificación y cancelación → exportación y anonimización.
  - Control de acceso por rol y bitácora de auditoría.
  - Medidas de seguridad técnicas (cifrado, respaldos, 2FA).
  - Contratos de encargo de tratamiento si se ofrece como SaaS.

## 4. Salud y expediente clínico

- **Ley General de Salud 42-01** y reglamentos del **Ministerio de Salud Pública (MISPAS)**.
- **Colegio Dominicano de Odontólogos (CDO)** — ejercicio profesional; los doctores deben registrar **exequátur**.
- El expediente clínico debe ser **íntegro, inalterable y conservado** por el tiempo que establezca la normativa → notas firmadas inmutables, enmiendas trazables, respaldos.
- Consentimiento informado para procedimientos.
- Recetas con datos del profesional (nombre, exequátur, firma).

## 5. Firma electrónica

- **Ley 126-02** de Comercio Electrónico, Documentos y Firmas Digitales → validez de consentimientos y documentos firmados electrónicamente.

## Checklist de cumplimiento (para el MVP y v1)

- [ ] Validación de cédula y RNC
- [ ] Secuencias NCF configurables con fecha de vencimiento
- [ ] Generación y firma de e-CF (XSD DGII)
- [ ] Certificación DGII en ambiente de pruebas
- [ ] Reportes 606/607/608
- [ ] Configuración de ITBIS por ítem
- [ ] Registro de autorizaciones ARS
- [ ] Consentimiento de tratamiento de datos
- [ ] Bitácora de auditoría
- [ ] Notas clínicas inmutables
- [ ] Exportación completa de datos del paciente
