# Bahaging Maiuugnay sa Populasyon (PAF)

Ang PAF ay proporsiyon ng pasanin ng sakit o kinalabasan sa populasyon na maiuugnay sa tiyak na pagkalantad sa salik ng panganib — ang bahaging mawawala kung tuluyang aalisin ang pagkalantad. Ginagawa nitong bilang sa antas ng populasyon ang "dinodoble ng salik na ito ang tsansa mo" na mapagpaplanuhan ng commissioner: ilang kaso, at magkano, ang talagang sulit habulin sa isang pagkalantad.

## Bakit ito mahalaga

Ipinakilala ni Levin ang PAF noong 1953 para sagutin ang makitid at kongkretong tanong: kung walang naninigarilyo, gaanong kanser sa baga ang mawawala? Ang parehong aritmetika ang sumusukat ngayon sa pambansang pagpaplano ng pag-iwas mula sa mga estratehiya sa tabako at labis na timbang hanggang sa ranggo ng salik ng panganib ng WHO Global Burden of Disease, dahil walang sinasabi ang relatibong panganib nang mag-isa tungkol sa epekto — maaaring doblehin ng salik ang tsansa ng bihirang pangyayari at halos walang galawin sa pasanin ng populasyon, o bahagyang itaas ang karaniwang pangyayari at maging sanhi pa rin ng malaking bahagi ng kaso. PAF ang nagpapabago sa "mapanganib ang salik X" tungo sa "pipigil ng ganitong karaming kaso bawat taon ang pag-alis ng salik X," na siyang bilang na talagang kailangan ng business case ng programa sa pag-iwas. Tingnan ang [ekonomiya ng pag-iwas](../ekonomiya-ng-pag-iwas/) para sa gastos ng pagkilos sa bilang na iyon.

## Ang matematika

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

Tumataas ang PAF kasabay ng pagkalaganap ng pagkalantad at relatibong panganib — ang katamtamang taas na relatibong panganib (hal. 1.5×) sa napakakaraniwang pagkalantad ay maaaring magbunga ng mas malaking PAF kaysa dramatikong relatibong panganib (hal. 5×) sa bihira. Iyon ang buong dahilan kung bakit hiwalay na bilang ito sa relatibong panganib.

## Halimbawang kinuwenta

Nasa 30% ng populasyon ang salik ng panganib (`prevalence_exposed = 0.3`) at pinatataas nang 2.5 beses ang panganib ng kinalabasan (`relative_risk = 2.5`):

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

Halos isang-katlo ng taunang pasanin ng kinalabasang ito ang maiuugnay sa pagkalantad — ang tuluyang pag-alis nito (teoretikal na kisame; walang tunay na interbensiyong nakakaalis ng 100%) ay pipigil ng mga 310 sa 1,000 kaso bawat taon.

## Kaugnayan sa software engineering

PAF ang bersiyong epidemiyolohikal ng "gaano sa dami ng insidente natin ang maiuugnay sa iisang ugat na sanhi?" — parehong hugis ng tanong ng mga koponan kapag sinusukat ang tiyak na uri ng deploy o dependency laban sa kabuuang insidente sa production, sa halip na ituring na pantay na sulit ayusin ang lahat sa parehong paraan. Ang kategorya ng ugat na sanhi na nasa malaking bahagi ng deploy at katamtaman lang ang relatibong panganib ay maaaring mas unahin kaysa bihira pero mataas-na-panganib na kategorya sa pagtatalaga ng pagsisikap — mismong kabatiran ng PAF, isinalin.

## Mga patibong

- **Pagsuma ng PAF ng mga salik**: hindi sumusuma sa 100% ang PAF ng maraming salik ng iisang kinalabasan — maaaring lumampas, dahil nag-iinteraksiyon at naghahati ng daang sanhi ang mga salik. Ituring ang bawat PAF bilang "kung ito lang ang aalisin," hindi paghahati ng kabuuang panganib.
- **Paglipat ng relatibong panganib sa ibang populasyon**: nakalilinlang ang PAF mula sa relatibong panganib ng isang populasyon (iba ang baseline at confounder) kapag inilapat sa pagkalaganap ng iba.
- **Pagkalito sa PAF at attributable risk sa nalantad**: pampopulasyon at nakasalalay sa pagkalaganap ang PAF; pang-indibiduwal at hindi nakasalalay ang attributable risk sa nalantad. Magkaibang tanong ang sinasagot — huwag banggitin ang isa para sagutin ang isa.

## Mga sanggunian

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
