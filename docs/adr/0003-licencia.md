# ADR-0003: Licencia AGPL-3.0

- **Estado:** Aceptado
- **Fecha:** 2026-12-16

## Contexto
Queremos que el software sea libre y que las mejoras regresen a la comunidad, incluso si alguien lo ofrece como servicio (SaaS) a consultorios.

## Opciones
- **MIT/Apache-2.0:** máxima libertad, pero permite forks cerrados como SaaS.
- **GPL-3.0:** copyleft, pero no cubre uso por red (SaaS).
- **AGPL-3.0:** copyleft que también aplica al uso a través de la red.

## Decisión
**AGPL-3.0** para la aplicación. Las librerías reutilizables (`validators-rd`, `ecf`) podrán licenciarse bajo **MIT** para fomentar su adopción en otros proyectos (se decidirá en ADR aparte).

## Consecuencias
- Proveedores SaaS deben publicar sus modificaciones.
- Algunas empresas podrían evitar contribuir; se acepta este costo.
