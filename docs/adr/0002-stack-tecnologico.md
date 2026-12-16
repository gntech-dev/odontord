# ADR-0002: Stack tecnológico base

- **Estado:** Propuesto
- **Fecha:** 2026-12-16

## Contexto
Necesitamos un stack que facilite atraer contribuidores en RD/LATAM, sea sencillo de auto-hospedar y escale a SaaS.

## Opciones consideradas
| Opción | Pros | Contras |
|---|---|---|
| **TypeScript: Next.js + NestJS + PostgreSQL** | Un solo lenguaje, comunidad enorme, tipos compartidos | Más piezas que un monolito |
| Laravel + Livewire/Inertia + MySQL | Muy popular en RD, productivo | Dos lenguajes si se usa React; menos tipado compartido |
| Django + React | Admin incluido, robusto | Dos lenguajes |
| Ruby on Rails + Hotwire | Muy productivo | Comunidad pequeña en RD |

## Decisión (propuesta)
- Monorepo **pnpm + Turborepo**, **TypeScript**.
- **Next.js** + Tailwind + shadcn/ui para la web (PWA).
- **NestJS** para la API REST con OpenAPI.
- **PostgreSQL** + **Prisma**.
- **Redis + BullMQ** para tareas en segundo plano.
- **MinIO/S3** para archivos.
- **Docker Compose** como método oficial de instalación.

## Consecuencias
- Validación con **Zod** compartida entre front y back.
- Librerías reutilizables (`ecf`, `validators-rd`) publicables en npm.
- Requiere disciplina en la separación de paquetes del monorepo.

> Abierto a discusión en el issue correspondiente antes de pasar a *Aceptado*.
