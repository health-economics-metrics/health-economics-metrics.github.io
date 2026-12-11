# Leto življenja, prilagojeno kakovosti (QALY)

QALY je eno leto življenja v popolnem zdravju. Združuje, *kako dolgo* ljudje živijo, s tem, *kako dobro* živijo, tako da leto v slabem zdravju šteje za manj kot en QALY — s čimer popolnoma različne zdravstvene intervencije postanejo primerljive na eni sami lestvici.

## Zakaj je to pomembno

QALY je skupna valuta vrednotenja zdravstvenih tehnologij. NICE (Anglija) zdravstvene pridobitve vrednoti pri **20.000–30.000 £ na QALY**: intervencija, ki QALY kupi ceneje od tega praga, je običajno priporočena; tista, ki jih kupi dražje, običajno zavrnjena. S to eno številko nacionalna zdravstvena služba na isti osi primerja zdravilo proti raku, zamenjavo kolka in aplikacijo za triažo. Če vaša programska oprema lahko verodostojno uveljavlja QALY — s preprečevanjem poslabšanja, pospeševanjem zdravljenja ali izboljšanjem varnosti —, lahko njeno zdravstveno vrednost ocenite v isti valuti kot medicino samo.

## Matematika

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

Uteži koristnosti izhajajo iz validiranih instrumentov, najpogosteje [EQ-5D](../eq-5d/). *Pridobitev* QALY zaradi intervencije je razlika med tokovoma QALY z njo in brez nje, [diskontirana](../diskontiranje-in-časovna-preferenca/) po 3,5 % na leto v referenčnem primeru NICE.

## Praktični primer

Bolnik čaka na kardiološko zdravljenje v stanju s koristnostjo 0,6. Zdravljenje ga vrne na koristnost 0,85.

- **Zdravljen zdaj**: 1 leto pri 0,85 = 0,85 QALY v tem letu.
- **Zdravljen po 6-mesečni zamudi**: 0,5 × 0,6 + 0,5 × 0,85 = 0,725 QALY.
- **Izguba QALY na bolnika zaradi zamude**: 0,85 − 0,725 = **0,125 QALY**.

Preračunano v denar po pragu NICE: 0,125 × 20.000–30.000 £ = **2.500–3.750 £ izgubljene zdravstvene vrednosti na bolnika na vsako 6-mesečno zamudo**. Če programska oprema, ki pospeši pot, to zamudo odpravi za 400 bolnikov/leto, je zdravstvena vrednost 50 QALY ≈ **1,0–1,5 milijona £/leto** — še pred štetjem kakršnih koli operativnih prihrankov.

## Povezava s programskim inženirstvom

- **Hitrejše poti = zgodnejši QALY.** Vse, kar skrajša čas [od napotitve do zdravljenja](../od-napotitve-do-zdravljenja/), zmanjšano koristnost med čakanjem spremeni v pridobitev zdravja, vrednoteno kot zgoraj.
- **Varnost = ohranjeni QALY.** Preprečene napake pri zdravilih in spregledane diagnoze so preprečene izgube QALY.
- **QALY je tudi predloga za zasnovo metrike**: sestavljenka količine × kakovosti, pri čemer so uteži kakovosti pridobljene s standardiziranim instrumentom. „Kakovosti prilagojeno inženirsko leto“ (čas × utež iz ankete DevEx) je enaka konstrukcija — glejte [SPACE in DevEx](../space-in-devex/).
- Za pretvorbo QALY v denar za poslovno utemeljitev uporabite [neto denarno korist](../neto-denarna-korist/); za pretvorbo v odločitev pa [pragove pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/).

## Pasti

- **Izmišljanje uteži koristnosti.** Uteži morajo izhajati iz validiranih instrumentov (EQ-5D) in objavljenih naborov vrednosti, ne iz intuicije.
- **Uveljavljanje QALY brez vzročne poti.** „Naša aplikacija izboljša dobro počutje“ ni trditev o QALY; „odpravi X tednov čakanja v stanju s koristnostjo 0,6“ pa je.
- **Dvojno štetje**: uveljavljanje pridobitve QALY in prihrankov stroškov iz istega preprečenega poslabšanja zahteva skrbnost, da sta res ločena.
- **Slepe pege glede enakosti**: QALY leto podaljšanja življenja vrednoti po izhodiščni koristnosti, kar lahko prikrajša ljudi z invalidnostjo — zato ICER (ZDA) poroča tudi evLYG (glejte [pridobljena leta življenja](../pridobljena-leta-življenja/)).

## Viri

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
