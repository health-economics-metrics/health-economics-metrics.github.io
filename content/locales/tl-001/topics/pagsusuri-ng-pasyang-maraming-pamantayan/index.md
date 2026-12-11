# Pagsusuri ng Pasyang Maraming Pamantayan (MCDA)

Ang multi-criteria decision analysis (MCDA) ay modelo ng pagmamarka na may timbang na suma, ginagamit sa health technology assessment kapag hindi nahuhuli ng iisang hangganan ng ICER/kahandaang magbayad ang lahat ng mahalaga sa nagpapasya: pagkakapantay, di-natutugunang pangangailangan, inobasyon, epekto sa badyet, kalubhaan ng sakit. Bawat pamantayan ay may timbang ayon sa kahalagahan (kinuha sa mga stakeholder, suma ay 1), bawat opsiyon ay may normalisadong marka bawat pamantayan (karaniwang 0–1), at ang kabuuang marka ay ang timbang na suma — parehong hugis ng matematika ng scorecard sa pagpili ng vendor ng software.

## Bakit ito mahalaga

Ginagamit ang MCDA sa mga balangkas gaya ng EVIDEM, at ng ilang lupon ng HTA sa pagtatasa ng bihirang sakit kung saan itinuturing na masyadong makitid ang mahigpit na hangganang gastos-bawat-QALY para saklawin ang lahat ng mahalaga. Pinormalisa ng ISPOR MCDA Emerging Good Practices Task Force ang gabay para maipagtanggol ang pagkuha ng timbang at marka, mismo dahil madaling buuin at dayain ang di-pormal na tinimbang na pasya. Kapag talagang may dimensiyon ng halaga ang teknolohiya na hindi maipakita ng iisang [hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/) — kalubhaan, inobasyon, pagkakapantay — nagbibigay ang MCDA ng hayag at masusuring istruktura sa pagsasama nito, sa halip na di-sinasabing paghuhusga.

## Ang matematika

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## Halimbawang kinuwenta

Minamarkahan ng komite ng HTA ang isang digital therapeutic sa apat na pamantayan:

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

Sumusuma sa 1.0 ang timbang (0.4 + 0.3 + 0.2 + 0.1), at 0.71 ang marka ng MCDA (0.32 + 0.15 + 0.18 + 0.06). Ikinukumpara ng komite ang 0.71 sa pinagkasunduang hangganan, o inirarango laban sa mga kakumpitensiyang teknolohiyang minarkahan sa parehong paraan.

## Kaugnayan sa software engineering

Eksaktong matematika ito ng timbang na scorecard sa pagpili ng vendor, matrix ng ebalwasyon ng RFP, o modelo ng pagraranggo ng feature — tingnan ang [gumawa o bumili](../gumawa-o-bumili/), klasikong gamit ng timbang na scorecard sa pagbili ng software. Sulit ding ihambing sa [WSJF at CD3](../wsjf-at-cd3/): paraang batay sa *ratio* ang WSJF/CD3 (gastos ng pagkaantala na hinati sa laki o tagal ng trabaho), samantalang timbang na *suma* ang MCDA. Dalawang magkaiba sa istrukturang sagot ang mga ito sa "paano irarango ang mga naglalabang opsiyon," at mas mahalagang malaman kung alin talaga ang hinihingi ng pasya — nadaragdag na halaga sa magkakahiwalay na pamantayan, o densidad ng halaga bawat yunit ng kakaunting kapasidad — kaysa kung aling pormula ang mukhang mas mahigpit.

## Mga patibong

- **Pagkiling sa pagkuha ng timbang**: ang nagtatakda ng timbang ang halos nagtatakda ng ranggo, kaya maaaring linisin ng "pormula" ang pasyang politikal o komersiyal bilang obhetibong kuwenta. Idokumento kung sino at paano nagtakda ng timbang.
- **Dobleng pagbibilang ng pamantayang nasaklaw na**: ang pagmamarka ng "pagiging sulit" bilang isang pamantayan habang minamarkahan *din* nang hiwalay ang "epekto sa gastos" ay sobrang nagpapabigat sa pera nang hindi sinasadya.
- **Huwad na katumpakan**: nagpapahiwatig ng higit na higpit ang timbang na markang may dalawang decimal (0.71) kaysa sinusuportahan ng pinagbabatayang 0–10 na marka ng stakeholder, at madalas hindi iniuulat ang pagkakaiba ng mga tagamarka.

## Mga sanggunian

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
