# 06 · Roadmap

El seguimiento vivo está en los [Milestones](https://github.com/gntech-dev/odontord/milestones) e [Issues](https://github.com/gntech-dev/odontord/issues). Este documento describe la intención de cada fase.

```mermaid
flowchart LR
    F0["Fase 0 - Diseño"] --> F1["Fase 1 - MVP clínico"]
    F1 --> F2["Fase 2 - Finanzas y ARS"]
    F2 --> F3["Fase 3 - e-CF DGII y comunicación"]
    F3 --> F4["Fase 4 - Portal y ecosistema"]
```

## Fase 0 — Diseño y fundaciones
- [x] Crear repositorio y documentación maestra
- [ ] Entrevistar a 5–10 consultorios (agenda, cobros, ARS, papel vs. digital)
- [ ] Validar alcance del MVP con odontólogos
- [ ] Wireframes / prototipo (Figma o Penpot)
- [ ] Scaffolding del monorepo (Next.js, NestJS, Prisma, Docker Compose)
- [ ] CI básico (lint, test, build)
- [ ] Librería `validators-rd` (cédula, RNC, teléfonos)

**Salida:** prototipo navegable validado + monorepo que levanta con un comando.

## Fase 1 — MVP clínico
- Autenticación, roles, 2FA, bitácora
- Configuración de clínica, sucursales, sillones, doctores
- Pacientes + alertas médicas
- Agenda
- Odontograma FDI con histórico
- Historia clínica y notas de evolución
- Catálogo de procedimientos, presupuestos y planes
- Cobros, abonos, recibos y cierre de caja
- Respaldo y exportación

**Salida:** 3 consultorios piloto usándolo a diario durante 1 mes.

## Fase 2 — Finanzas y ARS
- ARS, planes y coberturas
- Autorizaciones y reclamaciones
- Comisiones por doctor
- Inventario básico y laboratorio
- Reportes y tablero
- NCF tradicionales (B01/B02) en facturas

## Fase 3 — Facturación electrónica y comunicación
- Librería `ecf` (XML, firma, envío, QR) + certificación DGII
- Adaptador para proveedores e-CF
- Reportes 606/607/608
- Recordatorios WhatsApp / SMS / email
- Imágenes y consentimientos con firma digital
- PWA con soporte offline ampliado

**Salida:** primer e-CF aceptado por la DGII en ambiente de certificación.

## Fase 4 — Portal y ecosistema
- Portal del paciente (agendamiento online, pagos)
- API pública y webhooks
- Visor DICOM
- App móvil
- Periodontograma avanzado, ortodoncia
- Versión SaaS multi-tenant
