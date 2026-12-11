# Ekonomiya ng Screening

Pinamamahalaan ng ekonomiya ng screening ang halaga ng pagsusuri sa mga populasyong walang sintomas. Ang pangunahing katotohanang matematikal: **sa mababang pagkalaganap ng sakit, kahit ang napakahusay na test ay karamihan ay false positive ang nilalabas** — at maaaring lunurin ng gastos sa pagsubaybay sa mga ito ang benepisyo ng totoong natuklasan.

## Bakit ito mahalaga

Mula 1968, itinatakda ng pamantayang Wilson–Jungner ng WHO ang antas para sa screening ng populasyon: dapat mahalaga ang kondisyon, katanggap-tanggap at tumpak ang test, may mabisang gamot, at dapat balanse ang ekonomiya. Naglalapat ang UK National Screening Committee ng pormal na pagsusuri ng pagiging sulit bago aprobahan ang anumang pambansang programa — at tinatanggihan ang karamihan ng panukala. Bawat pitch na "i-screen ng AI ang lahat para sa lahat" ay tumatama sa makinaryang ito, at karaniwang natatalo sa aritmetika sa ibaba.

## Ang matematika

Bumabagsak sa mababang pagkalaganap ang positive predictive value (PPV) — probabilidad na tunay ang positibong resulta:

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

Labing-isa sa labindalawang positibo ang mali. Buong ekonomiya ng programa:

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## Halimbawang kinuwenta

AI na screening ng retina para sa bihirang kondisyon, 100,000 tao, pagkalaganap 0.5%, sens 90%, spec 95%, scan £15, pagpapatunay na pagsusuri £400:

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

Kung nakatitipid ng £20,000 + 1 QALY bawat kaso ang maagang gamutan, madaling pumasa ang programa. Itaas ang specificity sa 99% (mas kaunting maling alarma): bumababa ang gastos sa pagsusuri sa (450 + 995) × 400 = £0.58M, kabuuan £2.08M, gastos bawat kaso ≈ **£4,622** — specificity, hindi sensitivity, ang pinagpapanaluhan ng ekonomiya ng screening sa mababang pagkalaganap.

## Kaugnayan sa software engineering

Mga programang screening sa codebase at telemetry ang static analysis, security scanning, at anomaly detection, na madalas wala pang 1% ang pagkalaganap ng tunay na depekto bawat pagkakataon ng alerto. Ipinaliliwanag ng magkaparehong matematika ang alert fatigue: nilulunod ng scanner na 95% specific sa code na mababa ang pagkalaganap ang mga koponan sa false positive, at bawat isa ay kumakain ng atensiyon at sumisira ng tiwala hanggang balewalain ang tunay na alerto (*screening harm* ang klinikal na tawag; *pamamanhid sa pager* ang sa inhinyeriya). Nalilipat mula sa kalusugan ang mga lunas: itaas muna ang specificity bago sensitivity, i-screen ang mga subpopulasyong mas mataas ang pagkalaganap (risk-based targeting ↔ pag-scan lang ng binagong code), at bilangin ang gastos ng triage sa ekonomiya ng tool — tingnan ang [NNT](../bilang-na-kailangang-gamutin/) at [ebalwasyon ng klinikal na AI](../ebalwasyon-ng-klinikal-na-ai/). Para sa pagsukat ng buong programang screening sa halip na isang test, tingnan ang [bilang na kailangang i-screen](../bilang-na-kailangang-i-screen/) — ilang tao ang dapat dumaan sa buong daanang screen-at-gamot para mapigilan ang isang kinalabasan.

## Mga patibong

- **Pagbanggit ng sensitivity/specificity nang walang pagkalaganap** — marketing ang katumpakan na walang PPV.
- **Pagbalewala sa labis na pagtuklas**: ang pagkakatuklas ng matamlay na "sakit" na hindi sana nakapinsala ay nagbubunga ng tunay na gastos at pinsala sa paggamot.
- **Lead-time bias**: pinalalaki ang maliwanag na kaligtasan ng mas maagang pagtuklas na walang pagbabago sa kinalabasan — tingnan ang [mas maagang interbensiyon](../mas-maagang-interbensiyon/).

## Mga sanggunian

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
