# Uhlíková stopa na QALY

Uhlík na QALY je pomer efektivity — uhlíkové emisie intervencie (alebo odvrátené emisie) delené počtom QALY, ktoré prináša —, priama obdoba nákladov na QALY, ktorá umožňuje posudzovať uhlíkovú efektivitu intervencie popri nákladovej. „Uhlíkovo upravený čistý peňažný prínos“ ide o krok ďalej: uhlíkový dopad speňaží pomocou oficiálnych neobchodovaných hodnôt uhlíka z britskej Green Book a započíta ho oproti štandardnému [čistému peňažnému prínosu](../čistý-peňažný-prínos/).

## Prečo na tom záleží

NICE a NHS England dnes očakávajú, že sa popri nákladoch a QALY bude zvažovať aj environmentálny dopad. NHS má verejný záväzok čistej nuly: pre priame emisie do roku 2040 a pre celú stopu dodávateľského reťazca do roku 2045. Manuál NICE pre hodnotenie zdravotníckych technológií (PMG36) uvádza environmentálnu udržateľnosť ako vznikajúce hľadisko pri hodnotení technológií. Pre digitálny zdravotnícky produkt to znamená, že uhlík sa stáva štvrtým pilierom hodnotového argumentu popri nákladoch, QALY a [dominancii na hranici efektívnosti](../dominancia-a-hranica-efektívnosti/) — nenahrádza žiadny z nich, ale je to rozmer, ktorý dobre postavený obchodný prípad čoraz viac musí vykazovať.

## Matematika

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

Tým sa myšlienka hranice efektívnosti nákladov a QALY rozširuje o druhú os — uhlík na QALY —, s rovnakou logikou „vykresli všetky možnosti a pozri, čo je dominované“ ako v [dominancii a hranici efektívnosti](../dominancia-a-hranica-efektívnosti/), len uplatnenou na uhlík namiesto nákladov.

## Riešený príklad

Služba telehealth nahrádza osobné návštevy a zabráni 5 000 cestám autom/rok po zhruba 8 kg CO2e — 40 ton odvráteného CO2e, vyjadrených ako záporný údaj emisií (−40,0 tony) —, a prináša 25 QALY/rok:

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

Pri neobchodovanej hodnote uhlíka z Green Book (ilustratívny údaj, centrálna neobchodovaná hodnota 2023 ≈ 269 £/tona CO2e — Green Book aktualizuje hodnoty uhlíka ročne, pred citovaním v reálnej analýze overte):

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

„Náklad“ −10 760 £ je prínos 10 760 £. Ak je samostatný čistý peňažný prínos intervencie 500 000 £:

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

Úspora uhlíka prípad posilňuje, nie oslabuje — dvojitá výhra, ktorú má rámovanie cez záporné emisie zviditeľniť.

## Súvislosť so softvérovým inžinierstvom

Toto je živý, aktuálny prienik s ekonomikou AI a cloudu: uhlíková stopa výpočtov pri trénovaní a prevádzke modelu AI je dnes skutočnou položkou v obstarávaní NHS, keďže dodávateľské zmluvy NHS nad určité prahy vyžadujú plán znižovania uhlíka. [Jednotková ekonomika cloudu](../jednotková-ekonomika-cloudu/) už sleduje náklady na jednotku výpočtového výstupu; uhlík na QALY je prirodzenou šablónou pre budúcu metriku „uhlíkové náklady na inferenciu“, ktorá by tento modul a jednotkovú ekonomiku inferencie rozšírila o environmentálny rozmer, hoci takáto metrika zatiaľ neexistuje.

## Úskalia

- **Hra s hranicami rozsahu**: započítanie len priamych emisií (Scope 1) a vylúčenie emisií dodávateľského reťazca (Scope 3), ktoré zvyčajne tvoria väčšinu skutočnej stopy digitálneho zdravotníckeho produktu.
- **Zastaraná hodnota uhlíka**: Green Book aktualizuje neobchodované hodnoty uhlíka ročne, takže každý citovaný údaj £/tona musí byť datovaný, nie uvádzaný ako pevná konštanta.
- **Považovanie „uhlíkovej efektívnosti“ za náhradu „nákladovej efektívnosti“**: nízkouhlíková intervencia s nízkou hodnotou je stále zlé využitie zdrojov NHS. Uhlík je štvrtý pilier popri nákladoch a QALY, nie náhrada ani jedného.

## Zdroje

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
