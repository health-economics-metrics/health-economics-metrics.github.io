# Pagsusuri ng Pagiging Sulit (CEA)

Ikinukumpara ng CEA ang gastos ng mga alternatibong interbensiyon laban sa iisang kinalabasang sinusukat sa **likas na yunit** — taon ng buhay, natuklasang kaso, naiwasang pagpapaospital, mmHg ng ibinabang presyon ng dugo. Gastos bawat yunit ng kinalabasan ang output nito.

## Bakit ito mahalaga

CEA ang pangunahing paghahambing kapag iisa ang target na kinalabasan ng lahat ng opsiyon. Sinasagot nito ang "alin sa mga paraang ito para makamit ang X ang pinakamahusay na gamit ng pera?" — pero *hindi* ang "sulit bang makamit ang X?" (kailangan nito ang [cost-benefit analysis](../cost-benefit-analysis/)) at *hindi* ang "paano ikinukumpara ang X sa walang kaugnayang prayoridad?" (kailangan nito ang [cost-utility analysis](../cost-utility-analysis/) at panlahatang kinalabasan gaya ng QALY).

## Ang matematika

Ang estadistika ng paghahambing ay ang [ICER](../incremental-cost-effectiveness-ratio/) sa likas na yunit:

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

Pamamaraan: tukuyin ang yunit ng kinalabasan; gastusan ang bawat opsiyon mula sa iisang [pananaw](../pananaw-ng-pagsusuri/) sa iisang [saklaw ng panahon](../saklaw-ng-panahon/); alisin ang mga nadodomina ([hangganan ng kahusayan](../dominasyon-at-ang-hangganan-ng-kahusayan/)); kuwentahin ang incremental na ratio sa hangganan.

## Halimbawang kinuwenta

Tatlong paraan para matuklasan ang di-pa-nasusuring atrial fibrillation sa populasyong 100,000:

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

Kung "sulit" ang £5,556 bawat dagdag na kaso ay nakasalalay sa halaga ng natuklasang kaso (pag-iwas sa stroke sa kalaunan) — inirarango ng CEA ang mga opsiyon pero kailangan ng pasya ang panlabas na pagpapahalagang iyon. Pansining mukhang maayos ang *average* na gastos bawat kaso ng wearable (900k/610 = £1,475); ang *incremental* na £5,556 ang tapat na bilang para sa pasyang palawakin.

## Kaugnayan sa software engineering

CEA ang tamang template kapag iisa ang kinalabasan ng mga opsiyon: gastos bawat naalis na paiba-ibang test sa tatlong paraan ng remediation; gastos bawat naiwasang insidente sa mga vendor ng observability; gastos bawat matagumpay na deployment sa mga arkitektura ng CI. Ang disiplinang ipinatutupad nito — iisang idineklarang yunit, incremental (hindi average) na ratio, inaalis muna ang nadodomina — ay pumapatay sa karamihan ng masamang paghahambing ng vendor bago pa pag-usapan ang presyo.

## Mga patibong

- **Paghahambing ng mga opsiyong magkaiba ang kinalabasan** ("natuklasang kaso" laban sa "kasiyahan") sa iisang CEA — kailangan nito ang [cost-consequence analysis](../cost-consequence-analysis/) o panlahatang kinalabasan.
- **Average na cost-effectiveness ratio** na inilalahad kung saan incremental ang kailangan (ang halimbawa ng wearable sa itaas).
- **Yunit ng kinalabasan na pinili para magpabango**: output, hindi kinalabasan, ang "alertong nalikha"; ipilit ang mga yunit na may dalang halaga.

## Mga sanggunian

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
