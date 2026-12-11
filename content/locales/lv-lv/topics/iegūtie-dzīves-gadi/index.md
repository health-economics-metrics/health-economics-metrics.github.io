# Iegūtie dzīves gadi (LYG)

Iegūtie dzīves gadi ir intervencei attiecināmā papildu dzīvildze bez kvalitātes korekcijas: laukums starp dzīvildzes līknēm ar to un bez tās. Vienlīdzīgas vērtības iegūtais dzīves gads (evLYG) ir mūsdienīgs variants, kas visu dzīves pagarināšanu vērtē vienādi.

## Kāpēc tas ir svarīgi

LYG ir visneapstrādātākais veselības iznākums: cik daudz ilgāk cilvēki dzīvo? Tas ir svarīgs, kad trūkst kvalitātes datu, kad salīdzina auditorijai, kas skeptiska pret QALY, un onkoloģijā, kur dzīvildzes līknes ir galvenais pētījumu rezultāts. **evLYG** (ko ASV ICER institūts lieto līdzās izmaksām par QALY) pastāv ētiska iemesla dēļ: QALY pagarinātas dzīves gadu vērtē pēc pacienta lietderības, tāpēc cilvēka ar invaliditāti dzīves pagarināšana "skaitās mazāk" — evLYG katru pagarinātu gadu vērtē ar fiksētu lietderību, noņemot šo diskrimināciju.

## Matemātika

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

Abus ekonomiskajos modeļos [diskontē](../diskontēšana-un-laika-preference/).

## Izstrādāts piemērs

Sepses agrīnās brīdināšanas algoritms slimnīcā: modelēšana rāda, ka agrākas antibiotikas gadā novērš 12 nāves; šo pacientu vidējais vecums dod katram 8 atlikušos dzīves gadus ar lietderību 0,7.

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

Pie £20 000 par QALY QALY skatījums dzīvildzi vērtē £1,34 milj. gadā; evLYG skatījums — £1,63 milj. Atstarpe ir tieši ētiskais spriedums par to, vai dzīves gads ar lietderību 0,7 ir vērts 70% no "pilna". Nopietnas lietas ziņo abus.

## Saistība ar programmatūras inženieriju

- Dzīvildzes analīze ir kopīgais rīku komplekts: Kaplana–Meiera līknes pacientiem un *pakalpojumiem* (laiks līdz atteicei, laiks līdz aiziešanai) ir tā pati matemātika. Uzticamības investīcijā "iegūtie pakalpojuma gadi" = laukums starp sistēmas dzīvildzes līknēm ar un bez tās — godīgāks skatījums nekā punktveida MTTF apgalvojumi.
- evLYG nes metrikas dizaina brīdinājumu arī inženierijai: jebkura produktivitātes metrika, kas izlaidi sver ar "komandas kvalitātes" faktoru, sistemātiski par zemu novērtēs uzlabojumus ierobežotām vai grūtībās esošām komandām — dažreiz vienlīdzīgas vērtības variantu vēlaties ar nodomu.

## Biežākās kļūdas

- **Mediānā un vidējā dzīvildze**: ekonomiskajiem modeļiem vajag vidējo (laukumu zem līknes); pētījumi bieži virsrakstā liek mediānu. Šķībos sadalījumos tās stipri atšķiras.
- **Ekstrapolācija aiz pētījuma novērošanas** dominē modelētos LYG hroniskās slimībās — norādiet ekstrapolācijas modeli un pārbaudiet to [jutīguma analīzē](../jutīguma-analīze/).
- **Novērstu nāvju pieprasīšana no novērojumu pirms/pēc datiem** bez korekcijas par gadījumu sastāvu un laika tendencēm.

## Avoti

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
