<p align="center"><img src="assets/demo.gif" alt="ARA 1905 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1905 logo" width="120"></p>

# ARA 1905 — Caderno de Técnica de Faca

**Cortes, pegada e prática de afiação — um plano semanal numa tábua só, offline.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1905/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1905 transforma a prática de faca em plano: catálogo de cortes clássicos com dimensões exatas, sessões semanais alternando os cortes em foco com exercícios de pegada e metas de repetição, progressão de tolerância em 4 semanas e orientação de afiação por tipo de aço — ângulo por lado e progressão de grãos da pedra conforme a condição da lâmina.

- Herói tábua de corte com faca balançando e pílulas de ângulo (12°/15°/20°)
- 10 cortes clássicos com dimensões em mm e usos
- Sessões semanais: exercício, repetições e gramas por corte
- Ângulo de afiação + progressão de grãos por aço e condição
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1905](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1905 demo
./bin/ara1905 plan exemplo/pratica.json
./bin/ara1905 grafico assets/grafico.svg
./bin/ara1905 serve   # http://127.0.0.1:19050
make check
```

## Demo determinística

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

## Entrada de exemplo

[`exemplo/pratica.json`](exemplo/pratica.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1905","porta":19050}`
- `GET /api/demo` → demo result as JSON
- `POST /api/plan` → same JSON shape as the example file, result as JSON

## Testes

Os testes cobrem o núcleo, a API HTTP e a interface trilíngue (mesmas chaves i18n em EN/PT/ES, seletor de idioma, três READMEs linkados). O `make check` também confere o gráfico byte a byte.

## Privacidade

Local-first: o servidor escuta só em 127.0.0.1, sem rede externa, sem CDN, sem telemetria, sem contas. Seus dados nunca saem desta máquina.

## Limites honestos

Ângulos e grãos são pontos de partida comuns, não substituem a orientação do fabricante da sua faca nem um afiador profissional. Pratique devagar, com garra nos dedos e mãos secas; este caderno não avalia sua técnica nem o fio real.

## Licença

MIT © 2026 allyxzs
