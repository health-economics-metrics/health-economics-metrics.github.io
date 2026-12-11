# Hodnota štatistického života (VSL)

Hodnota štatistického života (VSL) — v britskom použití „hodnota odvráteného úmrtia“ (VPF) — je suma, ktorú je *populácia* spoločne ochotná zaplatiť za zníženie rizika jedného štatistického úmrtia, odvodená zo štúdií kompromisu medzi mzdou a rizikom (koľko si pracovníci pýtajú navyše za rizikovejšiu prácu) a z prieskumov deklarovaných preferencií. Nie je to cena života žiadneho konkrétneho človeka; je to populačný konštrukt rizika a softvérový inžinier, ktorý stavia systémy na znižovanie rizika — triážne algoritmy, dispečing záchraniek, bezpečnostný monitoring —, musí vedieť, že pochádza z inej teoretickej tradície než [prahy ochoty platiť](../prahy-ochoty-platiť/).

## Prečo na tom záleží

VSL/VPF je štandardný nástroj na speňaženie znížení rizika úmrtnosti v regulačných analýzach nákladov a prínosov: bezpečnosť dopravy, environmentálna regulácia a niektoré verejno-zdravotné intervencie cez ňu vedú svoje obchodné prípady. Green Book britského ministerstva financií zverejňuje hodnotu VPF odvodenú z údajov britského trhu práce a prieskumov a ministerstvo dopravy ju priamo používa pri hodnotení bezpečnosti ciest. Je to naozaj iná tradícia oceňovania než metodológia QALY × prah ochoty platiť: prahový prístup oceňuje zdravotné zisky oproti tomu, čo zdravotnícky *rozpočet* práve vytvára na okraji, kým VSL/VPF oceňuje zníženie rizika podľa toho, čo ľudia na trhu práce alebo v prieskume ukážu, že by zaň zaplatili. Tie dva rámce nie sú vždy zladiteľné a použiť oba v tom istom prípade bez priznania je bežná analytická chyba.

## Matematika

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## Riešený príklad

Región s 800 000 obyvateľmi profituje z digitálnej dispečerskej/triážnej intervencie pre bezpečnosť ciest, ktorá znižuje ročné riziko úmrtia každého človeka o 1 z milióna (0,000001):

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

S britskou hodnotou odvráteného úmrtia 2 180 000 £ (údaj HM Treasury/DfT v cenách 2023/24 — Green Book ju aktualizuje ročne, pred citovaním v reálnej analýze overte):

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

Tesne pod 1,75 milióna £ speňaženého prínosu z nižšej úmrtnosti ročne zo zníženia rizika, ktoré by väčšina dotknutej populácie jednotlivo nikdy nepostrehla.

## Súvislosť so softvérovým inžinierstvom

Tímy softvéru kritického pre bezpečnosť — firmvér zdravotníckych pomôcok, softvér autonómnych vozidiel, priemyselné riadiace systémy — čelia presne tomuto problému oceňovania, keď stavajú argument nákladov a prínosov bezpečnostnej investície: ako oceniť „zabránenie jednému katastrofickému zlyhaniu“, keď je zlyhanie zriedkavé, vážne a rozložené na veľkú populáciu používateľov? VSL/VPF je desaťročiami overený, verejne zdokumentovaný reálny precedens priradenia čísla zriedkavému, vážnemu zníženiu rizika na úrovni populácie — rovnaký tvar argumentu ako oceňovanie SRE investície oproti zriedkavému katastrofickému výpadku, len s výsledkom úmrtnosti namiesto výpadku.

## Úskalia

- **Považovanie VSL za „cenu identifikovaného života“**: nie je ňou. VSL/VPF je štatistický populačný konštrukt odvodený z kompromisov zníženia rizika medzi mnohými ľuďmi, nie ocenenie života či smrti konkrétneho človeka.
- **Dvojité započítanie oproti výpočtu čistého peňažného prínosu založenému na QALY**: použitie údaja VSL/VPF a samostatného výpočtu QALY × prah v tom istom prípade bez zladenia potichu dvojnásobne započíta hodnotu tých istých odvrátených úmrtí. Pre daný prípad zvoľte jeden rámec.
- **Prenášanie odhadu VSL medzi kontextmi bez úpravy**: VSL odvodená z trhu práce jednej krajiny alebo z údajov mzda–riziko v produktívnom veku, použitá bez úpravy v inom príjmovom kontexte alebo na inú populáciu (deti, dôchodcovia), je dlhodobý a naozaj sporný metodologický problém — nie vyriešený.

## Zdroje

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
