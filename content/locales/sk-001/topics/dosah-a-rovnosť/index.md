# Dosah a rovnosť

RE-AIM — dosah, účinnosť, osvojenie, zavádzanie, udržiavanie — je štandardný rámec na posudzovanie *populačného* dopadu intervencie. Jeho ústredná aritmetika: **dopad na verejné zdravie ≈ dosah × účinnosť**. Digitálne nástroje pridávajú rozmer rovnosti: digitálna priepasť znamená, že dosah je systematicky nerovnomerný a digitálne prednostné poskytovanie môže rozšíriť zdravotné medzery, ktoré chce uzavrieť.

## Prečo na tom záleží

Systematické prehľady uplatňujúce RE-AIM na mHealth nachádzajú konzistentný podpis: silný dosah a osvojenie, **slabá účinnosť a udržiavanie** — aplikácie sa šíria ľahko a vytrácajú rýchlo. Pre národnú zdravotnú službu to znamená, že pôsobivý produkt na používateľa môže byť zlou populačnou investíciou a naopak: mierne účinný nástroj, ktorý zasiahne milióny, môže prekonať brilantný, ktorý zasiahne tisíce (pozri aritmetiku [HALE](../zdravím-upravená-očakávaná-dĺžka-života/)). Rovnosť nie je vedľajšie obmedzenie, ale zdroj hodnoty: digitálne vylúčenie kopíruje vek, depriváciu, zdravotné postihnutie a jazyk — presne populácie s najväčšou liečiteľnou záťažou —, takže hraničný vylúčený používateľ má často *nadpriemerný* potenciálny prínos. Formálnu štatistickú mieru zdravotnej nerovnosti súvisiacej so socioekonomickým postavením pozri v [indexe koncentrácie](../index-koncentrácie/).

## Matematika

```
Population impact ≈ reach × effectiveness
  reach         = participants / eligible population (see activation-and-uptake.md)
  effectiveness = real-world effect among participants (retention-weighted —
                  see retention-and-churn.md)

Equity-stratified version:
  impact_group_g = reach_g × effectiveness_g, reported per deprivation
  quintile / age band / language group
  equity gap = impact_top quintile − impact_bottom quintile

Distributional cost-effectiveness: apply equity weights to QALYs by
recipient group — a QALY to the worst-off counts more (an increasingly
mainstream HTA extension).
```

## Riešený príklad

Digitálny program prevencie cukrovky vykázaný dvoma spôsobmi:

```
Aggregate: reach 12%, effect 0.02 QALYs/participant → 0.0024 QALYs/eligible person

Stratified (deprivation quintiles):
  Q1 (least deprived): reach 22%, effect 0.02 → 0.0044
  Q5 (most deprived):  reach 4%,  effect 0.025 → 0.0010

The programme delivers 4.4× more health to the least deprived —
while Q5's per-participant effect is HIGHER (more headroom). An
assisted-digital arm (phone coaching + community access) costing 20%
more per Q5 participant that lifts Q5 reach to 12% triples Q5 impact
and improves the aggregate — the equity investment IS the efficiency
investment here.
```

## Súvislosť so softvérovým inžinierstvom

Dosah je v podstatnej miere inžiniersky artefakt: minimálne požiadavky na zariadenie a operačný systém, predpoklady o šírke pásma, jazyková podpora, zhoda s prístupnosťou (WCAG), prekážky pri overovaní identity a distribúcia len cez obchod s aplikáciami — to všetko vyrezáva populácie z menovateľa, zvyčajne neviditeľne, lebo vylúčení používatelia sa v analytike nikdy neobjavia. Inžinierske postupy, ktoré hýbu rovnosťou: merajte *menovateľ* (inštrumentujte oprávnenú populáciu, nie iba používateľov); vyhraďte rozpočet výkonu pre staré zariadenia a zlé pripojenie; dodávajte asistované digitálne cesty (telefón, SMS, kiosk) ako toky prvej triedy, nie ako kanály hanby; a každú metriku na paneli rozvrstvite podľa rozmerov rovnosti — nerozvrstvený priemer je miesto, kde sa nerovnosť skrýva (rovnaké varovanie nesie [využívanie GDS](../metriky-služieb-gds/)).

## Úskalia

- **Účinnosť vykázaná na tých, čo dokončili, dopad tvrdený na populácie** — členy dosahu potichu vypustené.
- **Rovnosť ako dodatočný audit** namiesto vstupu do dizajnu; dorábať dosah je oveľa drahšie než ho navrhnúť.
- **Amnézia udržiavania**: najslabší rozmer RE-AIM pri mHealth — tvrdenia o dopade nad časový horizont dôkazov.
- **Úspory z čisto digitálneho kanála**, ktoré presúvajú náklady na vylúčených používateľov a personál v prvej línii (pozri [metriky služieb GDS](../metriky-služieb-gds/)).

## Zdroje

- RE-AIM framework. <https://re-aim.org/>
- RE-AIM systematic reviews of mHealth. <https://pmc.ncbi.nlm.nih.gov/articles/PMC12358350/>
- CDC, PRISM/RE-AIM for equity planning. <https://www.cdc.gov/pcd/issues/2018/17_0271.htm>
