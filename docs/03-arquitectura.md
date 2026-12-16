# 03 · Arquitectura y stack tecnológico

## Criterios de selección

1. **Comunidad grande en RD y LATAM** → más fácil conseguir contribuidores (JavaScript/TypeScript es el ecosistema más común).
2. **Un solo lenguaje** en frontend y backend → menor curva de entrada.
3. **Fácil de auto-hospedar** con un solo `docker compose up`.
4. **Maduro y aburrido** donde importa (base de datos, autenticación).
5. Preparado para **multi-tenant** (SaaS) sin complicar el self-hosted.

## Stack

| Capa | Tecnología | Por qué |
|---|---|---|
| Lenguaje | TypeScript | Tipado compartido entre front y back |
| Monorepo | pnpm workspaces + Turborepo | Paquetes compartidos (tipos, validaciones) |
| Frontend web | Next.js (App Router) + React | Ecosistema enorme, SSR, PWA |
| UI | Tailwind CSS + shadcn/ui (Radix) | Accesible, personalizable, sin lock-in |
| Formularios / validación | React Hook Form + **Zod** | Esquemas Zod compartidos con el backend |
| Estado servidor | TanStack Query | Caché, reintentos, modo offline |
| Calendario | FullCalendar o similar | Agenda por recurso (doctor/sillón) |
| Odontograma | Componente SVG propio | Control total sobre FDI y caras |
| Backend | NestJS | Modular, inyección de dependencias, OpenAPI automático |
| ORM | Prisma | Migraciones, tipado, buena DX |
| Base de datos | PostgreSQL 16 | Robusto, JSONB, Row-Level Security para multi-tenant |
| Colas | Redis + BullMQ | Recordatorios, envío e-CF, reintentos |
| Archivos | S3 compatible (MinIO) | Radiografías y PDFs |
| PDF | Plantillas HTML → PDF (Playwright/Chromium) | Facturas, recetas, presupuestos |
| Firma e-CF | Módulo XMLDSig (node + certificado .p12) | Requisito DGII |
| Auth | Sesiones en BD + cookies httpOnly, Argon2, TOTP | Simple y seguro; OIDC opcional |
| Observabilidad | Logs estructurados (pino), OpenTelemetry opcional | Diagnóstico |
| Pruebas | Vitest (unit), Supertest (API), Playwright (E2E) | |
| CI/CD | GitHub Actions | Lint, test, build, imágenes Docker en GHCR |
| Infra | Docker Compose · Helm chart (futuro) | |

## Estructura del monorepo (propuesta)

```
odontord/
├── apps/
│   ├── web/            # Next.js – interfaz del consultorio (PWA)
│   ├── api/            # NestJS – API REST
│   ├── worker/         # BullMQ – tareas en segundo plano
│   └── portal/         # (futuro) portal del paciente
├── packages/
│   ├── db/             # Esquema Prisma, migraciones, seeds (ARS, provincias, procedimientos)
│   ├── shared/         # Tipos y esquemas Zod compartidos
│   ├── ui/             # Componentes UI (incl. odontograma)
│   ├── ecf/            # Librería e-CF DGII (XML, firma, envío, QR)
│   └── validators-rd/  # Cédula, RNC, teléfonos, NCF
├── infra/
│   ├── docker/         # Dockerfiles y docker-compose.yml
│   └── helm/           # (futuro)
├── docs/               # Documentación maestra
└── .github/            # CI, plantillas de issues/PR
```

> 💡 `packages/ecf` y `packages/validators-rd` se publicarán como librerías npm independientes: útiles para cualquier proyecto dominicano, no solo dentales.

## Diagrama de alto nivel

```mermaid
flowchart LR
    subgraph Clientes
        A["Navegador / Tablet (PWA)"]
        P["Portal paciente (futuro)"]
    end
    subgraph Servidor
        W["apps/web - Next.js"]
        API["apps/api - NestJS"]
        WK["apps/worker - BullMQ"]
        DB[("PostgreSQL")]
        R[("Redis")]
        S3[("MinIO / S3")]
    end
    subgraph Externos
        DGII["DGII - e-CF"]
        WA["WhatsApp Cloud API"]
        MAIL["Email / SMS"]
    end
    A --> W --> API
    P --> API
    API --> DB
    API --> S3
    API --> R
    R --> WK
    WK --> DGII
    WK --> WA
    WK --> MAIL
    WK --> DB
```

## Multi-tenancy

- Cada tabla de negocio incluye `clinic_id` (tenant).
- **Row-Level Security** de PostgreSQL como segunda barrera además del filtro en la aplicación.
- En self-hosted simplemente existe un único tenant.

## Seguridad y privacidad

- TLS obligatorio; HSTS.
- Contraseñas con **Argon2id**; 2FA TOTP; bloqueo tras intentos fallidos.
- Cifrado en reposo del volumen + cifrado a nivel de campo para datos sensibles (alertas médicas, notas) — evaluar en ADR.
- **Bitácora de auditoría** append-only de accesos y cambios a expedientes.
- RBAC con permisos granulares; principio de mínimo privilegio.
- Respaldos cifrados automáticos (pg_dump + archivos) con prueba de restauración.
- Dependabot, CodeQL y escaneo de secretos en GitHub.
- Certificado digital de e-CF almacenado cifrado, nunca en el repositorio.

## Offline / conectividad

- Fase 1: PWA instalable con caché de lectura (agenda del día, fichas recientes).
- Fase 3+: cola local de cambios (IndexedDB) con sincronización y resolución de conflictos para agenda y notas.

## Despliegue

| Escenario | Cómo |
|---|---|
| Desarrollo | `pnpm dev` + `docker compose -f infra/docker/dev.yml up` (Postgres, Redis, MinIO, Mailpit) |
| Consultorio pequeño | Mini PC / VPS con `docker compose up -d` + script de respaldo |
| SaaS | Contenedores en Kubernetes o similar, Postgres gestionado, S3 |

Requisitos mínimos estimados para self-hosted: 2 vCPU, 4 GB RAM, 40 GB disco.
