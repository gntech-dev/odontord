# 01 · Visión y alcance

## Declaración de visión

> Que cualquier consultorio dental de la República Dominicana —desde un odontólogo independiente en un pueblo hasta una clínica con varias sucursales en Santo Domingo o Santiago— pueda gestionar pacientes, clínica y finanzas con un software **moderno, gratuito, en español dominicano y que cumpla con la normativa local**.

## El problema

| Dolor | Situación actual |
|---|---|
| Agenda | Cuaderno o WhatsApp personal; citas olvidadas, dobles reservas |
| Expediente | Fichas en papel que se pierden, ilegibles, sin respaldo |
| Odontograma | Dibujado a mano; no hay histórico de evolución |
| Cobros | Pagos parciales anotados a mano; no se sabe quién debe |
| ARS | Autorizaciones por teléfono/portal, reclamaciones en Excel |
| DGII | NCF manuales; la facturación electrónica (Ley 32-23) es obligatoria de forma escalonada y muchos consultorios no están preparados |
| Software existente | Extranjero, en dólares, sin NCF/ARS, datos cerrados |

## Usuarios (personas)

| Persona | Necesidades clave |
|---|---|
| **Odontólogo/a dueño/a** | Ver agenda, registrar tratamientos rápido, saber cuánto produce y cuánto le deben |
| **Odontólogo/a asociado/especialista** | Su propia agenda, comisiones por procedimiento |
| **Asistente dental** | Preparar paciente, registrar materiales usados |
| **Recepcionista / secretaria** | Agendar, confirmar por WhatsApp, cobrar, emitir factura, gestionar ARS |
| **Administrador/contador** | Reportes fiscales (606/607), cierre de caja, inventario |
| **Paciente** | Recordatorios, ver su presupuesto, (futuro) agendar online |

## Principios del producto

1. **Local primero:** RD$, cédula/RNC, ARS, DGII, español dominicano, teléfonos 809/829/849, provincias y municipios.
2. **Simple antes que completo:** un consultorio de un sillón debe poder empezar en 10 minutos.
3. **Tus datos son tuyos:** exportación completa (CSV/JSON/PDF) en cualquier momento; auto-hospedable.
4. **Privacidad por diseño:** datos de salud cifrados, bitácora de auditoría, control de acceso por rol (Ley 172-13).
5. **Funciona con internet inestable:** PWA con tolerancia a desconexiones en agenda y consulta.
6. **Móvil y tablet:** el odontólogo debe poder registrar desde una tablet al lado del sillón.
7. **Abierto y comunitario:** decisiones documentadas en público (ADRs, issues).

## Modelos de uso

| Modalidad | Descripción |
|---|---|
| **Self-hosted** | El consultorio (o su técnico) lo instala con Docker en un servidor local o VPS. Gratis. |
| **SaaS comunitario/comercial (opcional)** | Un proveedor (incluido el propio proyecto) puede ofrecerlo hospedado y multi-tenant. La licencia AGPL obliga a publicar mejoras. |

## Qué SÍ es (alcance)

- Gestión clínica y administrativa de consultorios **odontológicos**.
- Multi-doctor, multi-sillón, multi-sucursal.
- Integración con DGII (e-CF) y flujos de ARS.

## Qué NO es (fuera de alcance, al menos inicialmente)

- Un sistema hospitalario general (HIS) ni de laboratorio.
- Contabilidad completa (se exportará a sistemas contables).
- Software de diagnóstico por IA o de diseño CAD/CAM.
- Un PACS completo (sí habrá almacenamiento y visualización básica de imágenes).

## Métricas de éxito

- 10 consultorios piloto usando el MVP en producción.
- Tiempo para agendar una cita < 30 segundos.
- Tiempo para registrar un tratamiento en el odontograma < 1 minuto.
- 0 incidentes de fuga de datos.
- Comunidad: 20+ contribuidores en el primer año.
