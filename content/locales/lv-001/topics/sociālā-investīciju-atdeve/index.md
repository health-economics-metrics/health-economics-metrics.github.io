# Sociālā investīciju atdeve (SROI)

SROI paplašina [ROI](../investīciju-atdeve/) uz iznākumiem, kam tirgus nenosaka cenu — labsajūtu, sociālo saikni, ietekmi uz vidi —, izsakot tos naudā ar finanšu aizstājējiem *visām* skartajām ieinteresētajām pusēm.

## Kāpēc tas ir svarīgi

Liela daļa no tā, ko rada veselības un kopienas intervences, nekad neaizskar budžeta rindu: mazāka vientulība, aprūpētāju atslodze, nodarbinātības ieguvumi, cieņa. SROI, ko regulē Social Value International septiņi principi (iesaistiet ieinteresētās puses, vērtējiet svarīgo, nepārspīlējiet, esiet caurspīdīgi, pārbaudiet…), rada tādus apgalvojumus kā "£3,20 sociālās vērtības par katru ieguldīto £1". Apvienotās Karalistes publisko iepirkumu sociālās vērtības prasības padara SROI stila pierādījumus komerciāli nozīmīgus: publisko līgumu piedāvājumi (arī NHS) iegūst punktus par pierādītu sociālo vērtību.

## Matemātika

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

Korekcijas faktori ir metodes integritāte: bez tiem SROI ir daiļliteratūra ar valūtas zīmi.

## Izstrādāts piemērs

Draudzības lietotne, kas savieno izolētus vecākus pieaugušos ar brīvprātīgajiem; programmas izmaksas £200 000 gadā; 1 500 aktīvu pāru.

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

Ievērojiet, ka attiecība par 96% ir ar aizstājējiem novērtēta labsajūta un par 4% reāla nauda. Tas ir leģitīms SROI — bet tas jāpasniedz kā sociālā vērtība, nekad neļaujot domāt, ka £1,7 milj. var ielikt bankā.

## Saistība ar programmatūras inženieriju

SROI ir godīgs ietvars inženierijas darbam, no kura labumu gūst ārpus maksātāja komandas: atvērtā koda uzturēšana, pieejamības uzlabojumi, citu komandu patērēts platformas darbs, izstrādātāju kopienas investīcijas. Pārnesamā mehānika: identificējiet visas ieinteresētās puses, izsakiet naudā ar norādītiem aizstājējiem un piemērojiet pašsvara un attiecināšanas atlaides (vai tas OSS labojums tāpat būtu noticis? cik daudz no ieguvuma ir jūsu darbs un cik — ekosistēmas?). Disciplīna *diskontēt pašam savus ietekmes apgalvojumus* ir tas, kas SROI atšķir no mārketinga skaitļa.

## Biežākās kļūdas

- **Aizstājēju iepirkšanās**: izvēlēties devīgāko pieejamo labsajūtas vērtējumu.
- **Pašsvara/attiecināšanas izlaišana** — izplatītākā inflācija, bieži dubulto attiecību.
- **Attiecību salīdzināšana starp pētījumiem**: SROI attiecības ir jutīgas pret metodi; salīdziniet tikai vienota ietvara ietvaros.
- **Sociālās vērtības pasniegšana budžeta turētājam kā naudā izņemamu ietaupījumu**.

## Avoti

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
