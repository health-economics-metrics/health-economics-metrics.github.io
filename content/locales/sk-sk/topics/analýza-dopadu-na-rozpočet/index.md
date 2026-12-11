# Analýza dopadu na rozpočet (BIA)

BIA odhaduje, čo prijatie intervencie spraví s **rozpočtom** konkrétneho platiteľa v nasledujúcich 1–5 rokoch. Odpovedá na *dostupnosť*; nákladová efektívnosť odpovedá na *hodnotu*. Technológia môže mať vynikajúcu hodnotu, a predsa byť nedostupná — alebo dostupná a so slabou hodnotou. Seriózne hodnotenia požadujú oboje.

## Prečo na tom záleží

Otázka finančného riaditeľa nikdy neznie „aký je ICER?“ — znie „čo to spraví s budúcoročným rozpočtom?“. Odporúčania ISPOR pre dobrú prax (štandard odboru) určujú: vlastnú perspektívu platiteľa, horizont 1–5 rokov, *nediskontované* ročné peňažné toky, realistické krivky prijatia a neistotu cez scenáre (nie pravdepodobnostnú). NICE popri nákladovej efektívnosti vyžaduje aj informáciu o dopade na rozpočet; produkt s národným dopadom nad ~20 miliónov £/rok v Anglicku spúšťa obchodné rokovanie bez ohľadu na ICER.

## Matematika

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

Kľúčové modelovacie voľby: rast oprávnenej populácie, krivka prijatia (prijatie nikdy nie je okamžité), čo nová možnosť vytláča a aký dopyt *vyvoláva* (ľahší prístup → viac používateľov).

## Riešený príklad

Platiteľ pokrývajúci 2 milióny ľudí zvažuje digitálnu terapeutiku za 300 £/pacient/rok; oprávnených je 1,5 % poistencov (30 000); prijatie 20 % → 40 % → 60 % počas 3 rokov; každý používateľ vytlačí 120 £/rok inej starostlivosti.

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

Aj keď má produkt hviezdny ICER 8 000 £/QALY, platiteľ musí do 3. roka nájsť 3,24 mil. £ *nových peňazí* — vytlačených 120 £ je rozptýlených po iných rozpočtových riadkoch a ako hotovosť sa neuvoľní (pozri [hotovosť uvoľnenú a neuvoľnenú](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/)). Preto sú hodnota na jednotku a dostupnosť dve samostatné prekážky.

## Súvislosť so softvérovým inžinierstvom

BIA je presne doplnok tvrdenia o návratnosti na licenciu, ktorý zaujíma finančného riaditeľa: „na vývojára je to nákladovo efektívne, ale dovolíme si v tomto fiškálnom roku nasadenie v celej organizácii?“. Modelujte licenčné pásma, S-krivku prijatia, vytlačené výdavky na nástroje, ktoré sa ako hotovosť uvoľnia až po skutočnom ukončení starých zmlúv, a vyvolané používanie (lacnejšie CI → viac CI). Trojročná tabuľka dopadu na rozpočet vedľa návratnosti robí z návrhu podnikového nástroja dôveryhodný finančný dokument. Rozdelenie zverejneného celkového dopadu na lokality, kohorty či finančné roky — tak, aby časti presne sedeli so zverejneným číslom — je presne [rozdeľovanie nákladov na centy](../rozdeľovanie-nákladov-na-centy/); sčítanie mnohých položiek, ktoré tvoria súčet, je [menovo bezpečné zrátavanie nákladov](../menovo-bezpečné-zrátavanie-nákladov/).

## Úskalia

- **Fantázia okamžitého prijatia**: dopad v 1. roku počítaný pri ustálenom prijatí.
- **Počítanie vytlačených nákladov ako hotovosti**, hoci ide o rozptýlenú kapacitu.
- **Ignorovanie vyvolaného dopytu** — lepší prístup zvyšuje využívanie oprávnenou populáciou.
- **Zamieňanie horizontov a diskontovania BIA a CEA**: BIA je z definície krátkodobá, nediskontovaná a špecifická pre platiteľa.

## Zdroje

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
