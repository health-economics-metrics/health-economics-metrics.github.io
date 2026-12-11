# Pagpapatunay ng Wearable

Sinusukat ng mga sukatan ng beripikasyon kung gaano kahusay tumutugma ang mga sukat ng wearable sa klinikal na gold standard (ECG para sa tibok ng puso, polysomnography para sa tulog): **MAPE**, concordance correlation, pagkakasundong Bland–Altman — dagdag ang mga operasyonal na sukatang tarangkahan ng kalidad ng datos sa totoong mundo: **pagsunod sa oras ng pagsusuot** at **pagkakumpleto ng datos**.

## Bakit ito mahalaga

Paunang kondisyon ng lahat ng kasunod ang beripikasyon: ang aparatong hindi makapagpatunay ng pagkakasundo sa reperensiyang sukat ay hindi makasasandigan ng [digital na endpoint](../mga-digital-na-endpoint-at-biomarker/), ng [singil sa RPM](../ekonomiya-ng-malayuang-pagsubaybay-sa-pasyente/), o makapagdadala ng klinikal na pahayag. Tinatanggap na hangganan sa tibok ng puso: **MAPE ≤5%** (mahigpit) o **≤10%** (maluwag) laban sa ECG. Mga sanggunian sa panitikan: resting HR MAPE ng Oura Gen 3 na 1.67% (CCC 0.97); MAPE ng Fitbit Charge 6 na ~5.5% — sumasaklaw na ngayon sa hangganan ng antas-klinikal ang mga consumer device, kaya mahalaga ang pagsukat bawat aparato at bawat kondisyon.

## Ang matematika

```
MAPE = (1/n) Σ |measured_i − reference_i| / reference_i × 100

CCC (concordance correlation) = agreement including both correlation
      and systematic bias (Pearson r penalized by location/scale shift)

Bland–Altman: mean bias ± 1.96 SD limits of agreement — shows whether
      error depends on the value's magnitude

Operational gates:
Wear-time compliance = time worn / protocol time × 100
Data completeness    = observed data points / expected × 100
```

Dapat iulat ang beripikasyon **bawat kondisyon ng aktibidad** (pahinga, galaw, tulog) at bawat populasyon — humihina ang PPG optical sensing sa motion artifact, mahinang dikit, at mas maitim na balat, isang dokumentadong paraan ng pagkabigo na may kaugnayan sa pagkakapantay.

## Halimbawang kinuwenta

Pumipili ang programa ng virtual ward ng wearable sa pagsubaybay. Kandidato A: MAPE sa pahinga 2.1%, sa ehersisyo 11.4%. Kandidato B: pahinga 3.8%, ehersisyo 6.9%.

```
Use case: deteriorating-patient detection at home — alerts trigger on
sustained elevated HR, often during activity.
Candidate A's headline (2.1%) wins the brochure; candidate B wins the
use case: at the alert-relevant condition (motion), A's 11.4% error
at HR 100 = ±11 bpm — spanning the entire alert threshold band,
generating false escalations (each a nurse callout, ~£40) or misses.

False-alert economics: 500 patients × 2 extra false alerts/week × £40
= £2.08M/year of error cost from choosing the wrong validation number.
```

## Kaugnayan sa software engineering

Kumokonsumo ng datos ng beripikasyon ang inhinyero sa pagpili ng sensor at *lumilikha* nito sa paggawa ng feature sa pagsukat — parehong disiplina ang kailangan: subukin sa kondisyon ng deployment, hindi sa kondisyon ng demo (kahanay sa software: pag-benchmark sa iyong production workload, hindi sa vendor). Kinalabasan ng product engineering ang oras ng pagsusuot at pagkakumpleto — tinutukoy ng ginhawa, tagal ng baterya, disenyo ng ritwal ng pag-charge, at pagiging maaasahan ng sync kung natutugunan ang tarangkahang 16-sa-30 araw ng singil sa RPM ([ekonomiya ng malayuang pagsubaybay](../ekonomiya-ng-malayuang-pagsubaybay-sa-pasyente/)) at kung masusuri ang dataset ng pagsubok. Tratuhin ang pagkawala bilang dinisenyong signal: paghiwalayin sa schema mula unang araw ang "hindi isinuot," "isinuot pero walang signal," at "bigong sync" — kapag pinagsama sa null, nilalason ang bawat pagsusuri pagkatapos.

## Mga patibong

- **Pinagsamang MAPE na nagtatago ng pagkabigo sa tiyak na kondisyon** — ang patibong ng halimbawa.
- **Populasyon ng beripikasyon ≠ populasyon ng deployment**: gumagalaw sa pagkakamali ng optical sensor ang edad, kulay ng balat, panginginig, at labis na timbang; suriin ang demograpiko ng pag-aaral.
- **Korelasyong iniuulat kung saan pagkakasundo ang kailangan**: nagkakamali pa rin sa ganap na hangganan ang mataas na Pearson r na may sistematikong pagkiling — ipilit ang CCC/Bland–Altman.
- **Pagkakumpletong pinalobo ng imputation**: pinunang puwang na iniuulat bilang naobserbahang datos.

## Mga sanggunian

- Consumer wearable HR validation (Oura Gen 3/4). <https://pmc.ncbi.nlm.nih.gov/articles/PMC12367097/>
- Wearable validity thresholds (MAPE standards). <https://formative.jmir.org/2025/1/e70835>
- Multi-device validation studies. <https://pmc.ncbi.nlm.nih.gov/articles/PMC6431828/>
