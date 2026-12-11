# L-Analiżi tal-Kost-Benefiċċju (CBA)

Is-CBA tivvaluta kemm il-kostijiet *kif ukoll* ir-riżultati fi flus. Hija t-tip waħdieni ta' analiżi li tista' twieġeb "jistħoqq li jsir dan?" — mhux biss "liema għażla hija l-aħjar?" — għax il-benefiċċji monetizzati jistgħu jitqabblu direttament mal-kostijiet.

## Għaliex huwa importanti

Is-CBA hija l-istandard tal-**Green Book** tat-Teżor tar-Renju Unit għall-evalwazzjoni tan-nefqa pubblika kollha, inkluża s-saħħa meta r-riżultati jistgħu jiġu monetizzati. Fejn [is-CEA](../l-analiżi-tal-kosteffettività/)/[CUA](../l-analiżi-tal-kost-utilità/) jieqfu f'"kost għal kull unità ta' saħħa", is-CBA tagħti prezz lis-saħħa nnifisha (QALY × valur tal-limitu) u lil kull ħaġa oħra — ħin, ivvjaġġar, karbonju — u tirrapporta ċifra netta waħda. Kull każ sħiħ ta' negozju diġitali tan-NHS fih każ ekonomiku f'forma ta' CBA.

## Il-matematika

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

L-effetti tas-saħħa jistgħu jidħlu monetizzati bħala QALYs × λ (ara [il-limiti tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/)). Il-Green Book jimponi wkoll **aġġustamenti għall-preġudizzju tal-ottimiżmu** — iżid l-istimi tal-kost u jnaqqas il-benefiċċji b'perċentwali bbażati fuq l-evidenza, għax l-evalwazzjonijiet huma sistematikament roża.

## Eżempju maħdum

Sistema ta' riferiment elettroniku, orizzont ta' 5 snin, diskont ta' 3.5%:

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

Applika l-preġudizzju tal-ottimiżmu tal-Green Book (ngħidu +40% fuq il-kost tal-bini, −20% fuq il-benefiċċji): kostijiet PV ≈ £3,035k, benefiċċji PV ≈ £4,082k, NPV ≈ **+£1,047k** — xorta pożittiv, li huwa l-għan tal-aġġustament: il-każijiet għandhom jibqgħu ħajjin wara l-ottimiżmu tagħhom stess.

## Rabta mal-inġinerija tas-softwer

Il-każijiet ta' negozju tal-inġinerija huma CBAs informali. It-titjib tal-Green Book li jistħoqq jisraq:

- **Il-preġudizzju tal-ottimiżmu bħala żieda standard** — l-inġiniera jissottovalutaw il-kost tal-migrazzjoni b'mod affidabbli daqs kemm il-ministeri jissottovalutaw il-kost tal-infrastruttura; applika żieda ddikjarata minflok tippretendi li din id-darba hija differenti.
- **Monetizza l-benefiċċju dominanti b'onestà jew xejn** — il-ħin tal-pazjent/utent jiġi monetizzat b'rati difensibbli; il-"valur tal-marka" le.
- **L-NPV jikklassifika, il-BCR le**: proġett ċkejken b'BCR 5 jista' jimporta anqas minn wieħed kbir b'BCR 1.6.

## Nases komuni

- **Monetizzazzjoni ta' dak li ma jistax jiġi monetizzat** biex jitkabbru l-benefiċċji (morali, "allinjament strateġiku") — żomm dawk kwalitattivi, skont [l-analiżi tal-kost-konsegwenza](../l-analiżi-tal-kost-konsegwenza/).
- **Tgħodd trasferimenti bħala benefiċċji**: flus li jiċċaqalqu bejn korpi pubbliċi jaslu għal żero fil-[perspettiva](../il-perspettiva-tal-analiżi/) soċjali.
- **L-ebda kontrofattwali**: il-benefiċċji jitkejlu kontra l-għażla tal-minimu li jsir, mhux kontra żero.

## Sorsi

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
