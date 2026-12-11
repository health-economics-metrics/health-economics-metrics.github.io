# Rok života upravený o kvalitu (QALY)

QALY je jeden rok života prežitý v dokonalom zdraví. Spája to, *ako dlho* ľudia žijú, s tým, *ako dobre* žijú, takže rok v zlom zdraví sa počíta ako menej než jeden QALY — vďaka čomu sa úplne odlišné zdravotné intervencie dajú porovnávať na jednej stupnici.

## Prečo na tom záleží

QALY je spoločná mena hodnotenia zdravotníckych technológií. NICE (Anglicko) oceňuje zdravotné prínosy na **20 000–30 000 £ za QALY**: intervencia, ktorá QALY nakupuje lacnejšie než tento prah, sa zvyčajne odporúča; ktorá drahšie, sa zvyčajne zamietne. Týmto jediným číslom národná zdravotná služba porovnáva na tej istej osi onkologický liek, náhradu bedrového kĺbu a aplikáciu na triáž. Ak váš softvér môže dôveryhodne tvrdiť, že prináša QALY — prevenciou zhoršenia, urýchlením liečby alebo zlepšením bezpečnosti —, môžete jeho zdravotnú hodnotu oceniť v tej istej mene ako medicínu samotnú.

## Matematika

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

Váhy úžitku pochádzajú z validovaných nástrojov, najčastejšie [EQ-5D](../eq-5d/). *Zisk* QALY z intervencie je rozdiel medzi tokmi QALY s ňou a bez nej, [diskontovaný](../diskontovanie-a-časová-preferencia/) sadzbou 3,5 % ročne v referenčnom prípade NICE.

## Riešený príklad

Pacient čaká na kardiologickú liečbu v stave s úžitkom 0,6. Liečba ho vráti na úžitok 0,85.

- **Liečený teraz**: 1 rok pri 0,85 = 0,85 QALY tento rok.
- **Liečený po 6-mesačnom odklade**: 0,5 × 0,6 + 0,5 × 0,85 = 0,725 QALY.
- **Strata QALY na pacienta z odkladu**: 0,85 − 0,725 = **0,125 QALY**.

Ocenené na prahu NICE: 0,125 × 20 000–30 000 £ = **2 500–3 750 £ stratenej zdravotnej hodnoty na pacienta za 6-mesačný odklad**. Ak softvér urýchľujúci trasu odstráni tento odklad pre 400 pacientov/rok, zdravotná hodnota je 50 QALY ≈ **1,0–1,5 milióna £/rok** — ešte pred započítaním akýchkoľvek prevádzkových úspor.

## Súvislosť so softvérovým inžinierstvom

- **Rýchlejšie trasy = skoršie QALY.** Všetko, čo skracuje [čas od odporučenia po liečbu](../od-odporučenia-po-liečbu/), mení disutilitu z čakania na zdravotný zisk ocenený ako vyššie.
- **Bezpečnosť = zachované QALY.** Odvrátené liekové chyby a prehliadnuté diagnózy sú odvrátené straty QALY.
- **QALY je zároveň šablónou na návrh metrík**: zloženina množstvo × kvalita, s váhami kvality získanými štandardizovaným nástrojom. „Rok inžiniera upravený o kvalitu“ (čas × váha z prieskumu DevEx) je tá istá konštrukcia — pozri [SPACE a DevEx](../space-a-devex/).
- Na premenu QALY na peniaze pre obchodný prípad použite [čistý peňažný prínos](../čistý-peňažný-prínos/); na premenu na rozhodnutie použite [prahy ochoty platiť](../prahy-ochoty-platiť/).

## Úskalia

- **Vymýšľanie váh úžitku.** Váhy musia pochádzať z validovaných nástrojov (EQ-5D) a zverejnených sád hodnôt, nie z intuície.
- **Nárokovanie QALY bez kauzálnej cesty.** „Naša aplikácia zlepšuje pohodu“ nie je tvrdenie o QALY; „odstraňuje X týždňov čakania v stave s úžitkom 0,6“ ním je.
- **Dvojité započítanie**: nárokovanie zisku QALY aj úspory nákladov z toho istého odvráteného zhoršenia vyžaduje pozornosť, aby boli naozaj oddelené.
- **Slepé miesta rovnosti**: QALY oceňuje rok predĺženia života podľa východiskového úžitku, čo môže znevýhodniť ľudí so zdravotným postihnutím — preto ICER (USA) vykazuje aj evLYG (pozri [získané roky života](../získané-roky-života/)).

## Zdroje

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
