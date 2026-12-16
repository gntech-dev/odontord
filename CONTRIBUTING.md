# Cómo contribuir a OdontoRD

¡Gracias por tu interés! 🦷🇩🇴 Toda ayuda cuenta: código, documentación, diseño, pruebas, conocimiento clínico o contable.

## Formas de contribuir

| Perfil | Cómo ayudar |
|---|---|
| Odontólogo/a, asistente, recepcionista | Issue con plantilla **"Necesidad de consultorio"**; probar prototipos |
| Contador/a | Validar flujos DGII, ITBIS, 606/607, ARS |
| Diseñador/a UX/UI | Wireframes, flujos, accesibilidad |
| Desarrollador/a | Issues `good first issue` / `help wanted` |
| Redactor/a | Mejorar la documentación y guías de usuario |

## Flujo de trabajo

1. Busca o crea un **issue** antes de trabajar en algo grande.
2. Haz un **fork** y crea una rama: `feat/agenda-vista-semanal`, `fix/validacion-cedula`, `docs/roadmap`.
3. Usa **Conventional Commits**: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.
4. Abre un **Pull Request** hacia `main` enlazando el issue (`Closes #123`).
5. Cambios de arquitectura → incluye un **ADR** en `docs/adr/`.

## Convenciones

- Código e identificadores en **inglés**; interfaz, documentación e issues en **español**.
- TypeScript estricto, ESLint + Prettier.
- Toda funcionalidad nueva con pruebas.
- **Nunca** subas datos reales de pacientes, certificados digitales ni secretos. Usa datos ficticios.

## Etiquetas

- Tipo: `tipo: feature`, `tipo: bug`, `tipo: docs`, `tipo: discusión`
- Módulo: `módulo: agenda`, `módulo: odontograma`, `módulo: facturación`, …
- Prioridad: `prioridad: alta|media|baja`
- `good first issue`, `help wanted`, `necesita-validación-clínica`, `necesita-validación-fiscal`

## Código de conducta

Este proyecto sigue el [Código de Conducta](CODE_OF_CONDUCT.md). Sé respetuoso/a.
