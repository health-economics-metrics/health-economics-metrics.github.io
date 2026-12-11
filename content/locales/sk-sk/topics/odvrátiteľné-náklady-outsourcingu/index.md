# Odvrátiteľné náklady outsourcingu

Keď trust nedokáže splniť ciele vlastnou kapacitou, nakupuje kapacitu za prémiové sadzby: víkendové nadčasy vlastného personálu alebo zadávanie výkonov súkromným poskytovateľom. Ekonomická hodnota softvéru uvoľňujúceho kapacitu zahŕňa **odvrátiteľné náklady tejto práce za prémiové sadzby**.

## Prečo na tom záleží

Pod tlakom obnovy plánovanej starostlivosti trusty bežne platia spotové ceny súkromného sektora (často 1,2–1,5-násobok ceny schémy NHS) alebo prémiové sadzby z iniciatív na skrátenie čakacích listín vlastným konziliárom za víkendové zoznamy. Na rozdiel od bežných tvrdení o kapacite odvrátený outsourcing **uvoľňuje hotovosť**: faktúra súkromnému poskytovateľovi naozaj nevznikne. To z neho robí jeden z najsilnejších riadkov prínosov pre softvér, ktorý zvyšuje vnútornú priepustnosť — a jeden z najľahšie doložiteľných, lebo výdavky na outsourcing už sú viditeľným rozpočtovým riadkom.

## Matematika

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

Tvrdenie vyžaduje, aby uvoľnená vnútorná kapacita činnosť naozaj pohltila: operačné sloty, lôžka aj personál musia byť dostupné (rozhoduje záväzné obmedzenie — opäť teória obmedzení).

## Riešený príklad

Trust zadáva externe 800 operácií katarakty/rok po 900 £: 720 000 £/rok externých výdavkov oproti cene schémy ~750 £.

Softvér na plánovanie operačných sál (optimalizácia zoznamov, doplňovanie medzier po zrušeniach, sledovanie časov medzi výkonmi) zvýši využitie vlastných sál natoľko, že sa vráti 500 výkonov:

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

Náklady softvéru 90 000 £/rok → čistých ≈ **+185 000 £/rok v získateľnej hotovosti** plus prínosy pre kvalitu a vzdelávanie z ponechania práce vo vlastnom dome.

## Súvislosť so softvérovým inžinierstvom

Priamou obdobou je **príplatok za dodávateľov a poradcov**: keď vnútorná inžinierska kapacita nesplní záväzky, organizácie nakupujú externú kapacitu za 1,5–3-násobok vnútorných zaťažených sadzieb. Investície do platformy a produktivity, ktoré zvyšujú vnútornú priepustnosť, by si mali nárokovať odvrátené výdavky na dodávateľov presne ako vyššie — externá denná sadzba mínus vnútorné hraničné náklady, krát vrátená práca —, lebo ide o jeden z mála riadkov, ktorý v obchodnom prípade produktivity vývojárov naozaj uvoľňuje hotovosť. Platí rovnaká výhrada: vnútorná kapacita musí skutočne existovať a byť naplánovaná na vrátenú prácu, inak je tvrdenie fikcia.

## Úskalia

- **Nárokovanie návratu bez celého kapacitného reťazca** — uvoľnení chirurgovia bez operačných slotov (alebo uvoľnení inžinieri bez kapacity produktového riadenia) nevrátia nič.
- **Porovnávanie externej ceny s vnútornými priemernými nákladmi** namiesto hraničných — úsporu to, zvláštne, podhodnotí; fixné náklady bežia tak či tak.
- **Asymetria kvality/zložitosti**: zadávané prípady sú často tie jednoduché; ich návrat mení vnútorné zloženie prípadov a jednotkové náklady.

## Zdroje

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
