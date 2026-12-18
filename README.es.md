<p align="center"><img src="assets/demo.gif" alt="ARA 1905 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1905 logo" width="120"></p>

# ARA 1905 — Cuaderno de Técnica de Cuchillo

**Cortes, agarre y práctica de afilado — un plan semanal en una sola tabla, sin conexión.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1905/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1905 convierte la práctica con cuchillo en un plan: catálogo de cortes clásicos con dimensiones exactas, sesiones semanales alternando los cortes en foco con ejercicios de agarre y metas de repetición, progresión de tolerancia en 4 semanas y guía de afilado por tipo de acero — ángulo por lado y progresión de granos de la piedra según el estado de la hoja.

- Héroe tabla de cortar con cuchillo balanceándose y píldoras de ángulo (12°/15°/20°)
- 10 cortes clásicos con dimensiones en mm y usos
- Sesiones semanales: ejercicio, repeticiones y gramos por corte
- Ángulo de afilado + progresión de granos por acero y condición
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG del propio código

## Interfaz

![ARA 1905](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1905 demo
./bin/ara1905 plan exemplo/pratica.json
./bin/ara1905 grafico assets/grafico.svg
./bin/ara1905 serve   # http://127.0.0.1:19050
make check
```

## Demo determinista

```text
ARA 1905 — Knife Skills Notebook (demo, 2026-12-18)
intermediate · 3 sessions/week x 25 min = 75 min/week · steel japanese at 12 deg/side
sharpening (dull): grits 400 -> 1000 -> 3000 · ~36 strokes/side total
julienne        3x3x50 mm · stick · stir-fries, salads
brunoise        3x3x3 mm · cube · consomme garnish, fine dice
chiffonade      2x2x60 mm · ribbon · basil, leafy greens
day 1: julienne target 3 mm · pinch grip + claw guide · 25 min · ~33 reps (~198 g produce)
day 2: brunoise target 3 mm · push cut, knuckle guide · 25 min · ~33 reps (~198 g produce)
day 3: chiffonade target 2 mm · honing / stropping routine · 25 min · ~50 reps (~200 g produce)
week 1: tolerance +/-1.6 mm · even thickness, slow
week 2: tolerance +/-0.8 mm · same thickness, steady rhythm
week 3: tolerance +/-0.5 mm · speed without losing the claw
week 4: tolerance +/-0.4 mm · test: 100 g uniform cut, timed
```

## Entrada de ejemplo

[`exemplo/pratica.json`](exemplo/pratica.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1905","porta":19050}`
- `GET /api/demo` → demo result as JSON
- `POST /api/plan` → same JSON shape as the example file, result as JSON

## Pruebas

Las pruebas cubren el núcleo, la API HTTP y la interfaz trilingüe (mismas claves i18n en EN/PT/ES, selector de idioma, tres README enlazados). `make check` también compara el gráfico byte a byte.

## Privacidad

Local-first: el servidor escucha solo en 127.0.0.1, sin red externa, sin CDN, sin telemetría, sin cuentas. Tus datos nunca salen de esta máquina.

## Límites honestos

Ángulos y granos son puntos de partida comunes, no sustituyen la guía del fabricante de tu cuchillo ni un afilador profesional. Practica despacio, con garra en los dedos y manos secas; este cuaderno no evalúa tu técnica ni el filo real.

## Licencia

MIT © 2026 allyxzs
