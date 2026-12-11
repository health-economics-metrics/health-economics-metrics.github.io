# Halaga ng Istatistikal na Buhay (VSL)

Ang halaga ng istatistikal na buhay (value of a statistical life, VSL) — tinatawag na "value of a prevented fatality" (VPF) sa gamit ng UK — ay ang halagang sama-samang handang bayaran ng isang *populasyon* para mabawasan ang panganib ng isang istatistikal na kamatayan, hinango sa mga pag-aaral ng palitan ng sahod at panganib (gaano kalaking dagdag-sahod ang hinihingi sa mas mapanganib na trabaho) at sa mga survey ng ipinahayag na kagustuhan. Hindi ito presyo ng buhay ng sinumang tukoy na tao; konstruksiyon ito ng panganib sa populasyon, at ang software engineer na gumagawa ng mga sistemang nagbabawas ng panganib — algoritmo ng triage, pagpapadala ng ambulansiya, pagsubaybay sa kaligtasan — ay dapat makaalam na iba ang tradisyong teoretikal nito sa [mga hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/).

## Bakit ito mahalaga

VSL/VPF ang pamantayang kasangkapan sa pagsasapera ng pagbawas ng panganib ng pagkamatay sa cost-benefit analysis ng regulasyon: dumaraan dito ang business case ng kaligtasan sa transportasyon, regulasyong pangkapaligiran, at ilang interbensiyong pampublikong kalusugan. Naglalathala ang HM Treasury Green Book ng VPF na hango sa ebidensiya ng pamilihan ng paggawa at survey sa UK, at tuwirang ginagamit ito ng Department for Transport sa pagtatasa ng kaligtasan sa kalsada. Tunay na ibang tradisyon ito sa metodolohiyang QALY × hangganan: pinahahalagahan ng hangganan ang dagdag-kalusugan laban sa kasalukuyang nalilikha ng *badyet* sa kalusugan sa gilid, samantalang pinahahalagahan ng VSL/VPF ang pagbawas ng panganib laban sa ipinakikita ng mga tao sa pamilihan ng paggawa o survey na babayaran nila. Hindi laging napagkakasundo ang dalawang balangkas, at karaniwang pagkakamali sa pagsusuri ang paggamit ng dalawa sa iisang kaso nang hindi inaamin iyon.

## Ang matematika

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## Halimbawang kinuwenta

Nakikinabang ang rehiyong may 800,000 tao sa digital na interbensiyon ng dispatch/triage sa kaligtasan sa kalsada na nagbabawas ng taunang panganib ng pagkamatay ng bawat tao nang 1 sa isang milyon (0.000001):

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

Gamit ang Value of a Prevented Fatality ng UK, £2,180,000 (bilang ng HM Treasury/DfT, presyong 2023/24 — taun-taong ina-update ng Green Book, patunayang muli bago banggitin sa aktuwal na pagsusuri):

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

Halos £1.75 milyon bawat taon na isinaperang benepisyo sa pagkamatay, mula sa pagbawas ng panganib na hindi mapapansin ng karamihan ng apektadong populasyon bilang indibiduwal.

## Kaugnayan sa software engineering

Ang mga koponan ng software na kritikal sa kaligtasan — firmware ng medikal na aparato, software ng sasakyang kusang nagmamaneho, mga sistema ng kontrol sa industriya — ay humaharap sa eksaktong problemang ito sa cost-benefit ng puhunan sa kaligtasan: paano presyuhan ang "pagpigil ng isang malaking sakuna" kung bihira, malubha, at nakakalat sa malaking populasyon ng user ang pagkabigo? Ang VSL/VPF ay ilang dekada nang pampublikong dokumentadong huwaran sa totoong mundo ng pagbibigay ng bilang sa bihira, malubhang pagbawas ng panganib sa antas ng populasyon — kapareho ng hugis ng argumento sa pagpepresyo ng puhunang SRE laban sa bihirang malaking outage, kamatayan lang ang kinalabasan sa halip na downtime.

## Mga patibong

- **Pagtrato sa VSL bilang "presyo ng tukoy na buhay"**: hindi ganoon. Istatistikal na konstruksiyong pampopulasyon ang VSL/VPF na hango sa palitan sa pagbawas ng panganib ng maraming tao, hindi pagpapahalaga sa buhay o kamatayan ng tiyak na tao.
- **Dobleng pagbibilang laban sa netong benepisyong batay sa QALY**: ang paggamit ng VSL/VPF at hiwalay na QALY × hangganan sa iisang kaso nang hindi pinagkakasundo ay tahimik na dinodoble ang halaga ng parehong naiwasang pagkamatay. Pumili ng iisang balangkas sa bawat kaso.
- **Paglilipat ng tantya ng VSL sa ibang konteksto nang walang pag-aayos**: ang VSL mula sa pamilihan ng paggawa ng isang bansa, o sa datos ng sahod at panganib ng mga nasa edad-paggawa, na inilapat nang walang pagbabago sa ibang antas ng kita o ibang populasyon (bata, retirado) ay matagal at tunay na pinagtatalunang usapin sa metodolohiya — hindi pa nalulutas.

## Mga sanggunian

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
