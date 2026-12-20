---
name: Reto EXANI 2027 · Sistema Editorial BUAP
description: Sistema visual propio para Reto EXANI 2027 (Curso Intensivo Admisión BUAP 2027). Estética editorial académica sobria alineada con la cuenta de TikTok, el Kit de Supervivencia PDF y el horario suizo minimalista.
---

## Paleta (regla 90/10)

| Token | Valor | Rol |
| --- | --- | --- |
| `--paper` | `#F8F7F4` | Lienzo principal (papel cálido) |
| `--surface` | `#FFFFFF` | Superficie elevada limpia |
| `--navy` | `#071729` | Encabezado, hero y pie de página |
| `--cobalt` | `#003B5C` | Acento institucional BUAP (títulos clave, cifras, enlaces) |
| `--cobalt-wash` | `#EDF2F6` | Banda de descarga del Kit PDF (texto tintado `--cobalt-ink` / `--cobalt-muted`, nunca gris) |
| `--cta` | `#15803D` | Acción principal de conversión por WhatsApp (contraste AA+) |
| `--gold` | `#F5B82E` | Destacado mínimo sobre navy alineado al emblema Reto EXANI |
| `--ink` / `--ink-muted` | `#14191F` / `#505866` | Jerarquía tipográfica principal y secundaria |

## Tipografía

- **Display:** `Bricolage Grotesque` (600/700, tracking `-0.03em` en hero, `-0.025em` en secciones, `line-height: 1.05–1.15`).
- **Cuerpo, UI y datos:** `IBM Plex Sans` (400/500/600/700, `tabular-nums`, igual al horario oficial `horario-buap-2027.jpeg`).

## Movimiento y Mobile-Native

- Sin librerías bloqueantes en el `<head>`: primer pintado inmediato del hero (`100svh` en escritorio).
- Curvas explícitas `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` y `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Respuesta táctil inmediata en `:active` (`scale(0.97)`, `110ms`), `touch-action: manipulation`, `-webkit-tap-highlight-color: transparent`, `viewport-fit=cover`, `safe-area-inset-*`.
- Todos los `:hover` encapsulados en `@media (hover: hover) and (pointer: fine)`.
- Soporte nativo de `prefers-reduced-motion` y `prefers-reduced-transparency`.
