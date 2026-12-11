# Cost-Consequence Analysis (CCA)

Inilalahad ng CCA ang gastos kasama ng **hiwa-hiwalay na talahanayan ng lahat ng kinalabasan** — klinikal, operasyonal, karanasan — nang hindi pinagsasama sa iisang ratio o marka. Hayagang tinitimbang ng nagpapasya ang mga palitan.

## Bakit ito mahalaga

CCA ang **pinipiling pormat pang-ekonomiya ng NICE para sa karamihan ng digital health technology** sa ilalim ng Evidence Standards Framework. Nagbubunga ang digital na produkto ng magkakaibang epekto (natipid na oras, kasiyahan, pagbaba ng DNA, maliliit na klinikal na dagdag) na ayaw tapat na pagsamahin sa iisang bilang ng QALY. Sa halip na pilitin ang marupok na pinagsama, ipinakikita ng CCA ang buong ledger. Para sa karamihan ng business case ng software, ito ang pinakatapat at pinakanakahihikayat na pormat, dahil nahahanap ng bawat stakeholder ang sariling hanay na mahalaga sa kanilang pasya.

## Ang matematika

Sadyang walang pormula ng pagsasama. Talahanayan ang output:

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

Nananatili sa sariling yunit ang bawat hanay. Mga tuntunin: itinatakda nang maaga ang bawat bunga (walang pamimili pagkatapos ng resulta); iisang [pananaw](../pananaw-ng-pagsusuri/) at [saklaw](../saklaw-ng-panahon/); kawalang-katiyakan bawat hanay.

## Halimbawang kinuwenta

Digital na platform ng pagtatasa bago operasyon laban sa prosesong batay sa telepono, bawat taon, isang trust:

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

Walang iisang marka — pero madaling pag-isipan ang pasya: bumibili ang £85,000 ng 5,600 oras ng nars (≈ £15/oras, malayong mababa sa anumang gastos ng tauhan), 82 naiwasang kanselasyon (bawat isa ay nag-aaksaya ng puwang sa operating theatre na ~£1,200), at mas mahusay na karanasan. Nakikita rin ng komite kung ano ang *hindi* nakukuha: walang inaangking epekto sa QALY o pagkamatay.

## Kaugnayan sa software engineering

CCA ang pormal na bersiyon ng balanced scorecard na ginagamit na ng mahusay na panukala ng platform: gastos katabi ng mga sukatang DORA, marka ng DevEx, bilang ng insidente — hindi pinagsama. Ang disiplinang dagdag ng ekonomiyang pangkalusugan: **itakda nang maaga ang mga hanay** (magpasya kung ano ang bibilangin bago ang pilot, para hindi tahimik na maalis ang sukatang lumala), at **ipakita ang di-kanais-nais na hanay** — marketing ang CCA na puro magandang balita. Gamitin ang CCA kapag walang maipagtatanggol na pinagsama, na sa mga developer tool ay halos palagi.

## Mga patibong

- **Piniling mga bunga** — nakasalalay ang integridad ng pormat sa maagang pagtatakda.
- **Ipinuslit na pagsasama**: ibinabalik ng color-coding o "kabuuang marka" ang mga di-makatwirang timbang na iniiwasan ng CCA.
- **Pagkaparalisa sa pasya**: kailangan ng CCA ng nagpapasyang handang tumimbang ng mga palitan; ipares sa rekomendasyon at katwiran.

## Mga sanggunian

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
