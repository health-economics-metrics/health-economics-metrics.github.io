# Mga Digital na Endpoint at Biomarker

Ang digital biomarker ay obhetibong pisyolohikal o asal na sukat na kinokolekta ng sensor (bilis ng lakad mula sa telepono, tulog mula sa wearable, panginginig mula sa accelerometry). Ang digital endpoint ay ganoong sukat na iniangat bilang **kinalabasan ng pagsubok** — ginagamit para ipakita ang epekto ng gamutan. Dumaraan sa tinukoy na hagdan ng beripikasyon ang pag-angat mula "datos na inilalabas ng aparato" tungo "ebidensiyang tinatanggap ng regulator."

## Bakit ito mahalaga

Pana-panahon (pagbisita sa klinika bawat 3 buwan) at mahal ang tradisyonal na endpoint; tuluy-tuloy, ekolohikal (totoong buhay, hindi pagganap sa klinika), at mura bawat obserbasyon ang digital na endpoint — mapaliliit ang pagsubok, mas maagang matutukoy ang epekto, at mapapahintulutan ang desentralisadong pag-aaral. Nasa beripikasyon ang hadlang: hinihingi ng tinatanggap na balangkas (nakahanay sa FDA, tatlong haligi) ang **verification/analytical validation** (tumpak na sinusukat ng sensor ang pisikal na dami), **clinical validation** (ipinakikita ng sukat ang klinikal na kalagayang inaangkin), at naipakitang **makahulugang aspekto ng kalusugan** (mahalaga sa pasyente ang kinukuha). Telemetry, hindi ebidensiya, ang endpoint na walang tatlo.

## Ang matematika

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## Halimbawang kinuwenta

Isinasaalang-alang ng pagsubok sa Parkinson ang bilis ng lakad mula sa sensor sa pulso laban sa quarterly na markang itinakda sa klinika:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## Kaugnayan sa software engineering

Disiplina ng data engineering na nakadamit-klinikal ang digital endpoint: **pinagmulan at bersiyon** (banta sa paghahambing ang pag-update ng algoritmo sa gitna ng pag-aaral — problemang [PCCP](../regulatoryong-ebalwasyon-ng-ai/) sa anyong pagsubok; i-version-lock at patunayan ang tulay); **disenyo ng nawawalang datos** (may sinasabi ang mga puwang sa oras ng pagsusuot, hindi random — tingnan ang [pagpapatunay ng wearable](../pagpapatunay-ng-wearable/); siyentipikong pahayag ang pili ng imputation); at mga **pasya sa edge/cloud** na nagbabago kung anong hilaw na signal ang mababawi pa kalaunan. Murang binibili ng mga koponang tinatrato ang daluyan ng pagsukat bilang reguladong software mula unang araw — nasubok, may bersiyon, dokumentado — ang kredibilidad ng endpoint; dito namamatay ang mga programang digital endpoint: ang pagdidikit ng beripikasyon sa daluyang minadali.

## Mga patibong

- **Ugnayan-sa-klinika bilang buong beripikasyon**: pagmamana, hindi katotohanan, ang pinatutunayan ng pagtugma sa may-depektong sukat ng klinika; patunayan laban sa makahulugang aspekto ng kalusugan.
- **Panganib sa regulasyon ng bagong endpoint**: maaaring mas mahusay sa agham ang walang-kapantay na endpoint at lumubog pa rin ang pagsusumite — makipag-ugnayan nang maaga sa regulator (may mga programa ng kuwalipikasyon).
- **Di-pagtutugma ng sensor at populasyon**: pinatunayan sa malulusog na batang pulso, ginamit sa matatandang may panginginig at pagkakaiba ng pigmentation na hindi nakita ng PPG.
- **Pag-anod ng feature**: tahimik na binabago ng muling pagsasanay ng algoritmo ng lakad sa bagong datos ang endpoint sa gitna ng pag-aaral.

## Mga sanggunian

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
