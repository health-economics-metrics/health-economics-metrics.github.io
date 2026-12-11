# Od odporučenia po liečbu (RTT)

Od odporučenia po liečbu je čas, ktorý uplynie od odporučenia všeobecným lekárom po začiatok liečby vedenej konziliárom. Ústava NHS určuje štandard: **92 % pacientov má začať liečbu do 18 týždňov**. RTT je politicky najviditeľnejšia prevádzková metrika anglickej NHS.

## Prečo na tom záleží

Trusty, ktoré nesplnia ciele RTT, čelia regulačnej kontrole, zásahom a poškodeniu povesti; národná čakacia listina je číslo na titulných stranách. Každý týždeň čakania pacienta je stratené zdravie (čakanie v horšom zdravotnom stave — pozri matematiku QALY nižšie) a často aj získané náklady (stavy sa zhoršujú; pozri [skoršiu intervenciu](../skoršia-intervencia/)). Softvér, ktorý šetrí čas kdekoľvek na trase od odporučenia po liečbu — triáž, rýchlosť diagnostiky, kapacita ambulancií, plánovanie —, priamo zmierňuje prevádzkové a finančné následky nesplnenia štandardu, preto je dopad na RTT v digitálnych obchodných prípadoch NHS prínosom prvej triedy.

## Matematika

```
RTT performance = patients treated within 18 weeks / total treated × 100
Waiting-time health cost per patient = wait duration × (utility_treated − utility_waiting)

Pathway view: RTT = Σ stage durations (referral triage → first appointment →
diagnostics → decision → treatment) — improve the longest queue, not the
busiest stage (see flow-metrics.md).
```

## Riešený príklad

Špecializácia ošetrí 5 000 pacientov na trasách/rok; priemerné čakanie 24 týždňov; úžitok pri čakaní 0,68 oproti 0,80 po liečbe.

Digitálna triáž plus protokoly „priamo na vyšetrenie“ odstránia 5 týždňov čistého čakania v rade:

```
QALY gain = 5,000 × (5/52) × (0.80 − 0.68) = 57.7 QALYs/year
Monetized at £20,000–£30,000/QALY (see willingness-to-pay-thresholds.md):
  ≈ £1.15M–£1.73M/year of health value
```

— a trust navyše prejde z porušovania na plnenie 18-týždňového štandardu, čo má riadiacu hodnotu, ktorú žiadna tabuľka celkom nezachytí.

## Súvislosť so softvérovým inžinierstvom

RTT je **metrika času dodania cez viacstupňový rad** — nemocničná verzia času od commitu po produkciu (pozri [metriky DORA](../metriky-dora/)). Metóda zlepšovania je rovnaká: inštrumentujte každú etapu, nájdite, kde sa hromadí kalendárny čas (takmer vždy sú to odovzdávky a rady, nie klinická práca), a odstraňujte čakacie stavy. Typické softvérové zisky: e-triáž smerujúca odporúčania za hodiny namiesto týždenných dávok, odosielanie diagnostických výsledkov namiesto kontrolných termínov a automatizované kritériá „priamo na vyšetrenie“. Zlepšenie oceňte [nákladmi oneskorenia](../náklady-oneskorenia/) vyjadrenými v QALY/týždeň.

## Úskalia

- **Zlepšovanie etapy, ktorá nie je obmedzením** — skrátenie čakania na prvý termín pri rastúcich radoch na diagnostiku len presunie nahromadenie.
- **Manipulácia**: reštarty trás a pozastavenia hodín môžu zlepšiť vykazované RTT bez toho, aby bol niekto liečený skôr; auditujte podkladové rozdelenie.
- **Pripisovanie celého zlepšenia trasy** jednému nástroju, keď naraz prišlo viac zmien — pripísanie potrebuje komparátor.

## Zdroje

- NHS England, RTT waiting times statistics. <https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
