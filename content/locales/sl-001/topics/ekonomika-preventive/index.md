# Ekonomika preventive

Ekonomika ukrepanja, preden se bolezen pojavi ali napreduje. Glavna ugotovitev je protiintuitivna: **večina preventive ne prihrani denarja** — kupi zdravje po dobri ceni. Prelomna analiza Cohena, Neumanna in Weinsteina v NEJM je ugotovila, da manj kot 20 % preventivnih intervencij prinaša neto prihranek stroškov; preostale so v najboljšem primeru stroškovno učinkovite.

## Zakaj je to pomembno

„Preventiva prihrani denar“ je najpogosteje ponovljena napačna trditev v zdravstveni politiki in poslovne utemeljitve, zgrajene na njej, zdravstveni ekonomisti raztrgajo. Poštena zgradba: preventiva stane denar zdaj (presejanje celih populacij, zdravljenje dejavnikov tveganja pri ljudeh, ki nikoli ne bi zboleli) in zdravje vrača pozneje — običajno po *dobri* ceni na QALY, občasno s prihrankom, včasih po grozni ceni. Analiza je prav vedeti, v katerem režimu ste. Razlika je pomembna tudi komercialno: preventivni izdelek, ki se prodaja z „NHS prihrani denar“, vabi revizijo, ki je ne bo prestal; če se prodaja z „kupi QALY po 4.000 £“, lahko na istih dejstvih zmaga. Za različico znotraj poti glejte [zgodnejšo intervencijo](../zgodnejša-intervencija/). Preden ocenite stroške preventivnega programa, na vprašanje obsega najprej odgovori [populacijski pripisljivi delež](../populacijski-pripisljivi-delež/) — koliko ciljanega bremena bolezni bi dejavnik tveganja, ki ga program naslavlja, verjetno lahko odpravil.

## Matematika

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

Paradoks preventive: strošek intervencije se pomnoži čez vso populacijo; koristi pripadejo le peščici iz protidejstvenega primera.

## Praktični primer

Aplikacija za obvladovanje hipertenzije, ponujena 100.000 ogroženim odraslim, 25 £/osebo/leto. V 10 letih prepreči 400 možganskih kapi (vsaka stane 45.000 £ diskontirano in pomeni 3 izgubljene QALY).

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

Isti program, obe resnici: v gotovini izgubi 2,8 milijona £ in kupi zdravje po desetini praga NICE. Financirajte ga zaradi druge številke; prve nikoli ne obljubljajte.

## Povezava s programskim inženirstvom

Kakovost s „premikom v levo“ je ekonomika preventive, s pridržkom vred. Pregledi, testi in statična analiza naložijo strošek *vsaki* spremembi, da ujamejo težave pri tistih redkih, ki bi napredovale do produkcijskih incidentov. Krivulja stroškov napake (10–100× po fazah) ima vlogo stroškov kapi — pošten zaključek pa zrcali zdravje: premik v levo je običajno stroškovno *učinkovit*, ne samodejno stroške *varčujoč*, ker večina označenih težav nikoli ne bi postala incident (problem peščice iz protidejstvenega primera). Izračunajte: skupni strošek zapore na obdobje proti dejansko preprečenim incidentom × strošek incidenta — enaka zgradba kot v praktičnem primeru, z [NNT](../število-potrebnih-za-zdravljenje/) kot enoto na ulov.

## Pasti

- **Trditev o prihrankih, ko dokazi podpirajo stroškovno učinkovitost** — temeljna napaka zagovarjanja preventive na obeh področjih.
- **Nediskontirani prihodnji odbitki**: koristi čez 15 let v nominalni vrednosti.
- **Prezrtje stroškov prekomerne diagnostike in zdravljenja**: preventiva najde tudi navidezno bolezen — glejte [ekonomiko presejanja](../ekonomika-presejanja/).

## Viri

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
