# 04 · Modelo de datos (borrador)

> Borrador conceptual. El esquema definitivo vivirá en `packages/db/prisma/schema.prisma`. Todas las tablas de negocio llevan `clinic_id`, `created_at`, `updated_at`, `created_by`.

```mermaid
erDiagram
    CLINIC ||--o{ BRANCH : tiene
    CLINIC ||--o{ USER : emplea
    BRANCH ||--o{ CHAIR : tiene
    CLINIC ||--o{ PATIENT : atiende
    PATIENT ||--o{ PATIENT_INSURANCE : posee
    INSURER ||--o{ PATIENT_INSURANCE : cubre
    INSURER ||--o{ INSURER_PLAN : ofrece
    PATIENT ||--o{ APPOINTMENT : agenda
    USER ||--o{ APPOINTMENT : atiende
    CHAIR ||--o{ APPOINTMENT : usa
    PATIENT ||--o{ MEDICAL_ALERT : tiene
    PATIENT ||--o{ CLINICAL_NOTE : tiene
    PATIENT ||--o{ TOOTH_RECORD : odontograma
    PATIENT ||--o{ TREATMENT_PLAN : tiene
    TREATMENT_PLAN ||--o{ PLAN_ITEM : contiene
    PROCEDURE ||--o{ PLAN_ITEM : referencia
    PLAN_ITEM ||--o| PERFORMED_TREATMENT : se_realiza
    PERFORMED_TREATMENT }o--|| USER : realizado_por
    PATIENT ||--o{ INVOICE : factura
    INVOICE ||--o{ INVOICE_LINE : contiene
    INVOICE ||--o{ PAYMENT_ALLOCATION : pagada_con
    PAYMENT ||--o{ PAYMENT_ALLOCATION : aplica
    INVOICE ||--o| ECF_DOCUMENT : genera
    PERFORMED_TREATMENT ||--o{ INSURANCE_CLAIM_LINE : reclama
    INSURANCE_CLAIM ||--o{ INSURANCE_CLAIM_LINE : agrupa
    PATIENT ||--o{ ATTACHMENT : adjunta
    USER ||--o{ AUDIT_LOG : genera
```

## Entidades clave

| Entidad | Campos destacados |
|---|---|
| `Clinic` | nombre, RNC, razón social, logo, configuración fiscal, zona horaria `America/Santo_Domingo` |
| `User` | nombre, email, rol(es), exequátur, especialidad, color en agenda, 2FA |
| `Patient` | nombres, apellidos, tipo/num documento (cédula, pasaporte), fecha nac., sexo, teléfonos, WhatsApp, dirección (provincia, municipio), tutor_id |
| `MedicalAlert` | tipo (alergia, condición, medicamento), descripción, severidad |
| `Insurer` / `InsurerPlan` | ARS, plan, tabla de coberturas |
| `Appointment` | paciente, doctor, sillón, inicio, fin, estado, motivo, origen |
| `ToothRecord` | pieza FDI, cara(s), condición, estado (existente/planificado/realizado), fecha, nota — **solo inserción** (histórico) |
| `Procedure` | código interno, nombre, categoría, precio base, duración, código ARS, exento ITBIS |
| `TreatmentPlan` / `PlanItem` | fases, pieza, procedimiento, precio, cobertura estimada, estado |
| `PerformedTreatment` | item, doctor, fecha, nº autorización ARS, materiales usados |
| `ClinicalNote` | tipo, contenido, firmada (bool), enmiendas |
| `Invoice` / `InvoiceLine` | tipo comprobante, NCF/e-NCF, RNC cliente, subtotales, ITBIS, monto ARS, monto paciente |
| `ECFDocument` | XML firmado, trackId DGII, estado, código de seguridad, QR |
| `Payment` | método, monto, moneda, tasa, referencia |
| `InsuranceClaim` | ARS, período, estado, monto reclamado/pagado/glosado |
| `Attachment` | tipo, ruta S3, pieza, visita |
| `AuditLog` | usuario, acción, entidad, id, IP, fecha, diff |

## Catálogos semilla (seeds)

- Provincias y municipios de RD.
- ARS registradas en la SISALRIL.
- Procedimientos odontológicos comunes.
- Diagnósticos CIE-10 K00–K14.
- Tipos de comprobantes fiscales DGII.
