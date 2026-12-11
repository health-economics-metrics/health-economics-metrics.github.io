# Stingri naudu atbrīvojoši ietaupījumi (deficīta aizsardzība)

Stingri naudu atbrīvojoši ietaupījumi ir rindas, ko slimnīca, pateicoties jūsu programmatūrai, var aktīvi **izdzēst no nākamā mēneša budžeta**. Stingram grāmatvedim — un trestam ar deficītu — tā ir vienīgā ieguvumu klase, kas pilnībā skaitās.

## Kāpēc tas ir svarīgi

Daudzi NHS tresti darbojas ar deficīta atgūšanas plāniem un katras izdevumu rindas stingru pārbaudi. Šādā vidē jaudas ieguvumi un kvalitātes uzlabojumi — lai cik reāli — atstarpi neaizver; to dara tikai nauda. Programmatūras produkts, kas var pierādīt, ka dzēš budžeta rindas, *no finanšu direktora skatpunkta finansē pats sevi*, un tas pārveido iepirkumu: saruna pārstāj būt "vai varam to atļauties?" un kļūst par "vai varam atļauties to nedarīt?". Šī tēma ir [naudu atbrīvojošu un neatbrīvojošu ietaupījumu](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/) deficīta pusē vērstais asais gals.

## Matemātika

NHS visuzticamākais stingrās naudas mērķis ir **paaugstinātas likmes pagaidu personāls**. Tresti caurumus aizpilda ar iekšējo "bankas" personālu (aptuveni standarta likmes) un ārējo "aģentūru" personālu (bieži 2–3 reizes virs Agenda for Change likmēm, ar ierobežojumu, ko trūcīgām lomām bieži pārkāpj).

```
Hard saving = premium shifts avoided × (premium rate − substantive rate)
            + overtime hours avoided × overtime premium
            + external contracts cancelled × contract value

Mechanism requirement: name the specific budget line and the manager who
will confirm its reduction. If no one can point to the line, it isn't hard cash.
```

## Izstrādāts piemērs

6. algu grupas māsa maiņā zaudē ~1 stundu administratīvajām izmaksām; dokumentēšana regulāri pārsniedz maiņas beigas virsstundās, un nodaļas dokumentēšanas panākšanai rezervē papildu bankas segumu.

Programmatūra šo stundu atdod ieplānotajai maiņai 300 māsām:

```
Overtime avoided:   300 nurses × 2.5 paid overtime hrs/week × £8 premium × 46 wks
                    ≈ £276,000/year
Bank/agency shifts: 15 catch-up shifts/week × £180 premium × 52
                    ≈ £140,400/year
Hard cash total     ≈ £416,000/year against a licence cost of ~£150,000
```

Katra mārciņa ir auditējama pret e-maiņu plānošanas un algu sistēmām — tieši tā ieguvums jāpierāda, katru mēnesi, ar [ieguvumu realizāciju](../ieguvumu-realizācija/). (Publicēti NHS darbaspēka modeļi apgalvojuši pat £11 un vairāk ietaupījumu uz katru iztērēto £1 šajā mehānismā; katru šādu attiecību uztveriet kā hipotēzi par *jūsu* tresta maiņu datiem, nevis pārnesamu faktu.)

## Saistība ar programmatūras inženieriju

Aģentūru piemaksas inženierijas ekvivalenti ir pašas organizācijas ārkārtas pirkumi: līgumdarbinieku dienas likmes piegādes caurumu segšanai, incidentu virzītas virsstundas, paātrinātā atbalsta līgumi un mākoņa momentcenu panika. Produktivitātes programmatūrai, kas apgalvo stingru naudu, šīs rindas jāmērķē ar to pašu disciplīnu — nosauciet budžeta rindu, atbildīgo un mēnesi, kad tā sarūk. Viss pārējais, ko tā dod, ir jauda ([vērtību radoša jauda](../vērtību-radoša-jauda/)) vai kvalitāte: reāli, vērtīgi un citi.

## Biežākās kļūdas

- **Jaudas saukšana par "ietaupījumu"** — tūlītējs uzticības zudums finanšu acīs; skatiet taksonomiju [naudu atbrīvojošos un neatbrīvojošos](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/).
- **Piegādātāja modeļa attiecības pasniegtas kā vietējs fakts** (problēma ar £11:£1) — pārbūvējiet modeli uz paša tresta maiņu datiem.
- **Vienreizējā un periodiskā jaukšana**: atcelts līgums ietaupa savu vērtību reizi gadā, nevis vienreiz; likvidēta štata vieta ietaupa algu tikai tik ilgi, kamēr paliek likvidēta.

## Avoti

- NHS England, reducing agency spend in the NHS. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Digital business case guidance, economic case. <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
