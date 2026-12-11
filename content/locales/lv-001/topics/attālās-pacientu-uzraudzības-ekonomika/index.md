# Attālās pacientu uzraudzības ekonomika

Pacientu uzraudzības mājās atlīdzināšanas un izmaksu kompensējumu ekonomika: ASV — noteikta CPT kodu ienākumu kaudze; nacionālos veselības dienestos — hospitalizāciju novēršanas un virtuālo palātu ekonomika līdz pilnai **slimnīcas mājās** aizstāšanai.

## Kāpēc tas ir svarīgi

RPM ir vieta, kur ierīču dati kļūst par apmaksājamu veselības aprūpi. ASV Medicare struktūra (2025. gada nacionālie vidējie) ir neparasti skaidra:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

Prasībām atbilstošs pacienta mēnesis summējas aptuveni **$90–130 PMPM**. Izmaksu kompensējumu pusē slimnīcas mājās programmas (CMS Acute Hospital Care at Home atbrīvojums: vairāk nekā 300 slimnīcas) rāda ~$1 800–$3 000 ietaupījumu uz epizodi salīdzinājumā ar stacionāru, ar mazāk atkārtotām hospitalizācijām un infekcijām — skaidrākais pierādījums, ka uzraudzība plus virtuālā aprūpe var aizstāt sistēmas dārgāko resursu, nokomplektētu gultu.

## Matemātika

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## Izstrādāts piemērs

ASV prakse reģistrē 400 hipertensijas pacientus; tipiskā mēnesī 70% sasniedz 16 dienu slieksni; pārvaldības minūtes reģistrētas 60%:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

NHS spogulis: 50 gultu virtuālā palāta ar 80% noslodzi, kas aizstāj stacionāra dienas ar £150 neto ietaupījumu dienā ≈ 50 × 0,8 × 365 × 150 ≈ **£2,19 milj. gadā** bruto — pretstatā platformai, ierīcēm un kopienas māsu komandai, kas to apkalpo.

## Saistība ar programmatūras inženieriju

RPM platformas ir rets produkts, kur **darbības laiks un sinhronizācijas uzticamība tieši pārvēršas ienākumos** (nedēļa neizdevušos sinhronizāciju salauž kohortas 16 dienu vārtus) un kur revīzijas līmeņa laika uzskaite (20 minūšu likums) ir pirmšķirīga funkcija, nevis pēcdoma. Būvējiet: pacientu līmeņa atbilstības paneļus, kas riska norēķinu mēnešus parāda, kamēr tie vēl glābjami; laika zīmogotas, pret viltošanu drošas datu pēdas (maksātāju revīzijas ir ikdiena); un brīdinājumu ekonomikas regulēšanu — katrs brīdinājums patērē uzraudzības komandas minūtes, kas ir gan norēķinu vienība, gan trūcīgais resurss (sliekšņa izvēli nosaka [skrīninga ekonomika](../skrīninga-ekonomika/)).

## Biežākās kļūdas

- **Reģistrācija ≠ ienākumi**: skaitlis ir atbilstošā daļa; modelējiet to, nevis pieņemiet.
- **ASV kodi, pārstādīti NHS pamatojumos** — nacionālie veselības dienesti pērk hospitalizāciju novēršanu, nevis CPT kaudzes; palaidiet otro modeli.
- **Kompensējumu pieprasīšana par vidējām izmaksām** hospitalizācijām, kuru fiksētās izmaksas paliek (skatiet [robežizmaksas un vidējās izmaksas](../robežizmaksas-un-vidējās-izmaksas/)).
- **Uzraudzības komandas piesātinājums**: brīdinājumu apjoms aug ar reģistrāciju; personāla rinda ir saistošais ierobežojums, ko lielākā daļa modeļu izlaiž.

## Avoti

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
