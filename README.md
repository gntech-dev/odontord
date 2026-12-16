<div align="center">

# 🦷 OdontoRD

**Sistema open source de gestión para consultorios dentales, hecho en y para la República Dominicana.**

Agenda · Expediente clínico · Odontograma · Planes de tratamiento · ARS · Facturación electrónica (e-CF DGII) · Recordatorios por WhatsApp

[![Licencia: AGPL v3](https://img.shields.io/badge/Licencia-AGPL%20v3-blue.svg)](LICENSE)
![Estado](https://img.shields.io/badge/estado-dise%C3%B1o%20%2F%20pre--alpha-orange)
![PRs bienvenidos](https://img.shields.io/badge/PRs-bienvenidos-brightgreen.svg)
![Hecho en RD](https://img.shields.io/badge/hecho%20en-RD%20%F0%9F%87%A9%F0%9F%87%B4-red)

</div>

---

## 📌 ¿Por qué OdontoRD?

En República Dominicana la mayoría de los consultorios dentales trabajan con **papel, Excel, cuadernos o WhatsApp**, o pagan licencias de software extranjero que **no entiende la realidad local**:

- ❌ No manejan **NCF / e-CF** de la DGII (Ley 32-23 de Facturación Electrónica).
- ❌ No contemplan **ARS** (SENASA, ARS Humano, Universal, Mapfre Salud, Palic, etc.), autorizaciones ni coberturas.
- ❌ No validan **cédula / RNC**, ni usan formatos locales (RD$, provincias, teléfonos 809/829/849).
- ❌ Son caros, cerrados y los datos clínicos quedan "secuestrados" en el proveedor.

**OdontoRD** busca ser una alternativa **gratuita, auditable, auto-hospedable y adaptada a RD**, que cualquier odontólogo pueda usar desde un consultorio de un solo sillón hasta una clínica con varias sucursales.

> **Este repositorio es la documentación maestra del proyecto.** Toda decisión, requisito y avance se registra aquí (docs, ADRs, issues, milestones y Projects).

## 🧭 Documentación

| Documento | Contenido |
|---|---|
| [01 · Visión y alcance](docs/01-vision.md) | Problema, usuarios, principios, qué es y qué no es |
| [02 · Módulos y funcionalidades](docs/02-modulos.md) | Detalle de cada módulo y su prioridad (MVP / v1 / futuro) |
| [03 · Arquitectura y stack](docs/03-arquitectura.md) | Tecnologías, diagrama, despliegue, seguridad |
| [04 · Modelo de datos](docs/04-modelo-datos.md) | Entidades principales y relaciones |
| [05 · Cumplimiento en RD](docs/05-cumplimiento-rd.md) | DGII/e-CF, ARS, Ley 172-13, Ley 42-01, expediente clínico |
| [06 · Roadmap](docs/06-roadmap.md) | Fases, milestones y criterios de salida |
| [07 · Glosario](docs/07-glosario.md) | Términos clínicos, fiscales y técnicos |
| [ADRs](docs/adr/) | Registro de decisiones de arquitectura |
| [Contribuir](CONTRIBUTING.md) | Cómo participar en el proyecto |

## 🧩 Módulos principales (resumen)

| Módulo | MVP | Descripción |
|---|:-:|---|
| 👤 Pacientes | ✅ | Ficha, cédula/pasaporte, menores con tutor, ARS, alertas médicas |
| 📅 Agenda | ✅ | Citas por doctor/sillón, estados, lista de espera |
| 🦷 Odontograma | ✅ | Notación FDI, estados por pieza/cara, histórico |
| 📋 Historia clínica | ✅ | Anamnesis, evolución, notas SOAP, consentimientos firmados |
| 💰 Presupuestos y planes | ✅ | Plan de tratamiento por fases, aprobación del paciente |
| 💵 Caja y cobros | ✅ | Pagos parciales, abonos, cuentas por cobrar, cierre de caja |
| 🧾 Facturación e-CF | v1 | Comprobantes fiscales electrónicos DGII (B01, B02, E31, E32...) |
| 🏥 ARS / Seguros | v1 | Catálogo de coberturas, autorizaciones, reclamaciones |
| 💬 Recordatorios | v1 | WhatsApp / SMS / email, confirmación de citas |
| 🖼️ Imágenes | v1 | Radiografías, fotos intraorales, visor DICOM (futuro) |
| 📦 Inventario | v1 | Materiales, lotes, vencimientos, alertas de stock |
| 📊 Reportes | v1 | Producción por doctor, ingresos, morosidad, 606/607 |
| 🌐 Portal del paciente | Futuro | Agendar online, ver presupuestos, pagar |

Ver el detalle completo en [docs/02-modulos.md](docs/02-modulos.md).

## 🛠️ Stack propuesto

| Capa | Tecnología |
|---|---|
| Lenguaje | **TypeScript** de punta a punta |
| Frontend | **Next.js** (React) + **Tailwind CSS** + **shadcn/ui**, PWA |
| Backend / API | **NestJS** (REST + OpenAPI) |
| Base de datos | **PostgreSQL 16** + **Prisma ORM** |
| Colas / tareas | **Redis** + **BullMQ** (recordatorios, envío e-CF) |
| Archivos | **S3 compatible** (MinIO en self-hosted) |
| Autenticación | Sesiones seguras + 2FA (TOTP), RBAC por rol |
| Infra | **Docker Compose** (self-hosted) · Kubernetes opcional (SaaS) |
| Monorepo | **pnpm workspaces** + **Turborepo** |
| Calidad | Vitest, Playwright, ESLint, Prettier, GitHub Actions |

Justificación completa en [docs/03-arquitectura.md](docs/03-arquitectura.md) y [ADR-0002](docs/adr/0002-stack-tecnologico.md).

## 🗺️ Estado del proyecto

🚧 **Fase 0 — Diseño y documentación.** Aún no hay código ejecutable. Ver el [Roadmap](docs/06-roadmap.md) y los [milestones](https://github.com/gntech-dev/odontord/milestones).

## 🤝 ¿Cómo ayudar?

- 🦷 **Odontólogos/as y asistentes:** cuéntanos cómo trabajas en tu consultorio — abre un issue con la plantilla *"Necesidad de consultorio"*.
- 💻 **Desarrolladores/as:** revisa los issues con etiqueta [`good first issue`](https://github.com/gntech-dev/odontord/labels/good%20first%20issue).
- 🧾 **Contadores/as:** ayúdanos a validar los flujos de DGII y ARS.

Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de empezar.

## 📄 Licencia

[GNU AGPL v3](LICENSE) — puedes usarlo, modificarlo y hospedarlo libremente; si ofreces una versión modificada como servicio, debes publicar tus cambios. Ver [ADR-0003](docs/adr/0003-licencia.md).

> ⚠️ **Aviso:** OdontoRD es un software de gestión. No sustituye el criterio clínico profesional ni la asesoría legal o contable. Cada consultorio es responsable de su cumplimiento regulatorio.
