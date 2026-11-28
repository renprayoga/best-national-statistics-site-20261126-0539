# Japan in Numbers — National Statistics of Japan

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/renprayoga/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/renprayoga/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An independent, non-official statistics explorer for Japan: 124.1 million
people, $4.03 trillion GDP, all 47 prefectures — from public sources,
running entirely from its own static files with no network request.

## What it is

A working national statistics site in six sections, each reached by a link:

- **Overview** — eight headline indicators (population, GDP, GDP per person,
  unemployment, CPI, life expectancy, HDI, median age), GDP and population
  charts 2015–2024, the five largest prefectures, and the latest releases.
- **Population** — a population pyramid for 2024, age structure, and the
  metropolitan areas where most Japanese people live.
- **Economy** — GDP by sector (donut), unemployment 2015–2024, top trading
  partners.
- **Regions** — all 47 prefectures in one explorer: live search, filter by
  region, sort by population / density / area / name, and a detail panel
  for the prefecture you click.
- **Prices & labour** — CPI and fertility-rate series 2015–2024, plus what
  everyday things cost.
- **About & methods** — sources, rounding rules, and the facts at a glance.

Every chart is hand-drawn on canvas (no library, no network) and paired
with a table of the same numbers, so the site is usable with charts off
and the numbers can be checked. Density is always computed from
population and area, never typed in by hand.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Hand it in (writes `/output/dossier.json` with the vendored make.fun
library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Statistics Bureau of Japan · Cabinet Office · Ministry of Finance · IMF
World Economic Outlook · UNDP Human Development Report · Geospatial
Information Authority of Japan. Figures are 2024 unless a year is stated
and rounded for display — see the About & methods page in the site.
