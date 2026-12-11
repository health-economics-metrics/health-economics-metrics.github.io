# Získané roky života (LYG)

Získané roky života sú dodatočné prežitie pripísateľné intervencii bez úpravy o kvalitu: plocha medzi krivkami prežitia s ňou a bez nej. Rovnocenne ocenený získaný rok života (evLYG) je moderný variant, ktorý pripisuje rovnaký kredit každému predĺženiu života.

## Prečo na tom záleží

LYG je najsurovejší zdravotný výsledok: o koľko dlhšie ľudia žijú? Záleží na ňom, keď chýbajú údaje o kvalite, pri porovnávaní pred publikom skeptickým k QALY a v onkológii, kde sú krivky prežitia hlavným výstupom štúdií. **evLYG** (americký inštitút ICER ho používa popri nákladoch/QALY) existuje z etického dôvodu: QALY oceňuje rok predĺženého života podľa úžitku pacienta, takže predĺženie života niekoho so zdravotným postihnutím „sa počíta menej“ — evLYG oceňuje každý pridaný rok pevným úžitkom a tým túto diskrimináciu odstraňuje.

## Matematika

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

Oba sa v ekonomických modeloch [diskontujú](../diskontovanie-a-časová-preferencia/).

## Riešený príklad

Algoritmus včasného varovania pred sepsou v nemocnici: modelovanie ukazuje, že skoršie antibiotiká zabránia 12 úmrtiam/rok; priemerný vek týchto pacientov dáva každému 8 zostávajúcich rokov života pri úžitku 0,7.

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

Pri 20 000 £ za QALY oceňuje rámovanie QALY prežitie na 1,34 mil. £/rok; rámovanie evLYG na 1,63 mil. £. Rozdiel je presne etický úsudok o tom, či rok života s úžitkom 0,7 má hodnotu 70 % „plného“. Seriózne dokumentácie vykazujú oboje.

## Súvislosť so softvérovým inžinierstvom

- Analýza prežitia je spoločná výbava: Kaplanove–Meierove krivky pre pacientov a pre *služby* (čas do zlyhania, čas do odchodu zákazníka) sú tá istá matematika. „Získané roky služby“ z investície do spoľahlivosti = plocha medzi krivkami prežitia systému s ňou a bez nej — poctivejšie rámovanie než bodové tvrdenia o MTTF.
- evLYG nesie aj varovanie pre návrh metrík v inžinierstve: každá metrika produktivity, ktorá váži výstup faktorom „kvality tímu“, bude systematicky podhodnocovať zlepšenia pre obmedzené alebo zápasiace tímy — niekedy chcete zámerne rovnocenný variant.

## Úskalia

- **Medián oproti priemeru prežitia**: ekonomické modely potrebujú priemer (plochu pod krivkou); štúdie často uvádzajú v nadpise medián. Pri asymetrických rozdeleniach sa veľmi líšia.
- **Extrapolácia za dobu sledovania v štúdii** dominuje modelovanému LYG pri chronických chorobách — uveďte extrapolačný model a otestujte ho v [analýze citlivosti](../analýza-citlivosti/).
- **Tvrdenie o zabránených úmrtiach z pozorovacích údajov pred/po** bez úpravy o zloženie prípadov a dlhodobé trendy.

## Zdroje

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
