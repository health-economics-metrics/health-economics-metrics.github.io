# Diskontovanie a časová preferencia

Diskontovanie prevádza budúce náklady a prínosy na súčasné hodnoty, pretože prínos dnes má väčšiu cenu než ten istý prínos o päť rokov.

## Prečo na tom záleží

Každé zdravotnícko-ekonomické hodnotenie a každý seriózny obchodný prípad vo verejnom sektore diskontuje viacročné toky. Green Book britského ministerstva financií (HM Treasury) predpisuje ročnú spoločenskú mieru časovej preferencie 3,5 %; referenčný prípad NICE diskontuje náklady aj zdravotné účinky sadzbou 3,5 % ročne (so sadzbou 1,5 % mimo referenčného prípadu pre takmer liečebné terapie s prínosmi presahujúcimi 30 rokov). Ak váš softvérový obchodný prípad tvrdí „úspora 5 miliónov £ za 10 rokov“, finančný recenzent sa okamžite spýta na diskontovanú hodnotu.

## Matematika

Súčasná hodnota budúcej sumy:

```
PV = FV / (1 + r)^t

PV = present value
FV = future value in year t
r  = discount rate (NICE/Green Book: 0.035)
t  = years from now
```

Pre konštantný ročný prínos B počas n rokov (anuita):

```
PV = B × [1 − (1 + r)^(−n)] / r
```

## Riešený príklad

Váš softvér ušetrí trustu NHS 100 000 £ ročne počas 5 rokov so začiatkom rok po spustení.

Nediskontovaný súčet: 500 000 £.

Diskontovaný sadzbou 3,5 %:

```
Year 1: 100,000 / 1.035^1 = £96,618
Year 2: 100,000 / 1.035^2 = £93,351
Year 3: 100,000 / 1.035^3 = £90,194
Year 4: 100,000 / 1.035^4 = £87,144
Year 5: 100,000 / 1.035^5 = £84,197

Total PV ≈ £451,505
```

Poctivý nadpisový údaj je približne 451 000 £, asi o 10 % menej než naivný súčet. Teraz predpokladajme, že dodanie sa omešká o rok: každý člen sa posunie o rok neskôr a súčasná hodnota klesne na približne 436 000 £ — pohľad diskontovania na [náklady oneskorenia](../náklady-oneskorenia/).

## Súvislosť so softvérovým inžinierstvom

- **Splácanie technického dlhu a migrácie platforiem** sľubujú toky prínosov o roky neskôr; pred porovnaním s prácou, ktorá sa vráti ešte tento štvrťrok, ich diskontujte.
- **Náklady na začiatku, prínosy na konci** je štandardný tvar migrácie. Diskontovanie tento tvar trestá, a právom: oceňuje bezrizikovú časovú hodnotu viazania kapacity teraz pre hodnotu neskôr.
- **Tvrdenia typu „úspory v 5. roku“** si zaslúžia skepsu dvojnásobne — sú silno diskontované a veľmi neisté (pozri [analýzu citlivosti](../analýza-citlivosti/)).

## Úskalia

- **Diskontovanie nákladov, ale nie prínosov** (alebo naopak) — referenčný prípad diskontuje oboje tou istou sadzbou.
- **Použitie komerčnej sadzby (8–12 %) vo verejnom sektore** alebo 3,5 % pri projekte financovanom rizikovým kapitálom. Sadzbu zlaďte s tým, kto rozhoduje.
- **Zamieňanie diskontovania s infláciou.** Diskontovanie sa týka *reálnych* (o infláciu očistených) hodnôt; nerobte oboje implicitne.

## Zdroje

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- HM Treasury Green Book, discounting supplementary guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
