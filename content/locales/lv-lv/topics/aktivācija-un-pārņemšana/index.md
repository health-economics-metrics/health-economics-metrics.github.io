# Aktivācija un pārņemšana

Aktivācijas rādītājs ir to reģistrējušos daļa, kas sasniedz pirmo nozīmīgo vērtību ("aha" darbību — reģistrēts pirmais mērījums, pabeigta pirmā nodarbība). Pārņemšana ir populācijas versija: *atbilstošās* populācijas daļa, kas vispār pievienojas. Kopā tie ir vērtības piltuves priekšējie vārti: piesaiste → pārņemšana → aktivācija → [noturēšana](../noturēšana-un-aiziešana/) → iznākums.

## Kāpēc tas ir svarīgi

Neaktivizēti lietotāji ir tīras izmaksas: piesaistes izdevumi, nodrošināšana, atbalsta virsma — nulles klīniskā vērtība. Atskaites punkti veselības programmatūras aktivāciju liek *zem* starpnozaru vidējā (≈24% pret ≈37% jaunu lietotāju aktivācija vienā SaaS atskaites punktu kopā; ievadīšanas kontrolsaraksta pabeigšana ~20%), atspoguļojot smagāku ievadīšanu (identitāte, piekrišana, klīniskā drošība). Pārņemšanā ir populācijas likme: [RE-AIM ietvarā](../sasniedzamība-un-vienlīdzība/) sabiedrības veselības ietekme ≈ sasniedzamība × efektivitāte — lieliska lietotne, ko pieņem 3% atbilstošās populācijas, populācijas rādītāju pakustina par 3% vērtību. Izrakstītām digitālajām terapijām pārņemšanas vārts redzams nacionālajos datos: **~81% Vācijas DiGA recepšu aktivē** — viena no piecām izrakstītām un apmaksātām terapijām nemaz nesākas (skatiet [DiGA ātro ceļu](../vācijas-diga-ātrais-ceļš/)).

## Matemātika

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## Izstrādāts piemērs

Pasūtītājs 80 000 atbilstošiem iedzīvotājiem piedāvā diabēta profilakses lietotni:

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## Saistība ar programmatūras inženieriju

Aktivācija ir piltuves inženierijai pieejamākais posms: identitātes pārbaudes berze, piekrišanas plūsmas, tukša stāvokļa dizains un laiks līdz pirmajai vērtībai ir kods, nevis politika (veselības aprūpē mediānais laiks līdz vērtībai ≈ 1 diena un 7 stundas atskaites datos — katra stunda no tā ir aiziešanas risks). Pārņemšana ir izplatīšanas sistēmu problēma: integrācija nosūtījumu ceļos (receptes brīdis), ģimenes ārsta apstiprināti ielūgumi (uzticības pārnese) un pieejamība (valoda, digitālās prasmes — skatiet [sasniedzamību un vienlīdzību](../sasniedzamība-un-vienlīdzība/)). Iepriekšējais piltuves vērtības modelis ģenerē biznesa pamatojumu abiem: sareiziniet faktorus, atrodiet ierobežojumu, labojuma cenu salīdziniet ar atbrīvoto populācijas vērtību.

## Biežākās kļūdas

- **Aktivācija, kas definēta pēc ērtības** (apstiprināts e-pasts), nevis klīniskas nozīmes (pirmā terapeitiskā darbība) — uzpūš metriku, saplēš vērtības ķēdi.
- **Pārņemšanas saucēja spēles**: "no tiem, kas apmeklēja vietni" pret patiesi atbilstošo populāciju — pasūtītājiem rūp otrais.
- **Atlases efekti**: viegli aktivizējamie lietotāji ir vismazāk slimie un vismazāk trūkumcietēji; piltuves uzlabojumi var paplašināt vienlīdzības plaisas, kamēr vidējie uzlabojas.

## Avoti

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
