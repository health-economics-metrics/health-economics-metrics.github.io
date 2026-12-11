# Rate ng Hindi Pagsipot (DNA)

Ang DNA rate ay porsiyento ng naka-book na appointment kung saan hindi dumating ni nagkansela ang pasyente. Bayad na ang klinisyan, silid, at puwang; walang nangyari. Ito ang pinakadalisay na sukatan ng aksaya sa pangangalagang pangkalusugan — at isa sa pinakamadaling ayusin ng software.

## Bakit ito mahalaga

Ayon sa NHS England (2019): lampas 15 milyon/taon ang napalampas na appointment sa GP sa ~£30 bawat isa — mahigit **£216M/taon** — at ~8M/taon (~6.4% ng appointment) ang DNA sa outpatient ng ospital sa average na ~**£160** bawat napalampas na puwang. Dahil barya lang ang marginal na gastos ng paalala at ang nababawi ay puwang na may buong tauhan, isa ang pagbawas ng DNA sa pinakamahusay na aritmetika ng ROI sa digital health, kaya ang mga paalala sa SMS, madaling pag-rebook, at predictive overbooking ang ilan sa mga unang napatunayang tagumpay ng digital health.

## Ang matematika

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## Halimbawang kinuwenta

Outpatient na departamento: 200,000 appointment/taon, DNA rate 8%. Binabawasan ng serbisyong paalala-at-rebook (SMS na may isang-tap na rebook, impormasyon sa sasakyan, naa-access na pormat) ang DNA tungo sa 5.5%.

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

Makatotohanan ang laki ng epekto (2.5 puntos): palaging nagpapakita ang mga RCT ng paalala ng 25–40% na relatibong pagbawas ng DNA.

## Kaugnayan sa software engineering

- **Problema ito sa sistema ng pag-iiskedyul**: mga paalala, sariling pag-rebook, kusang pagpuno ng listahan mula sa kanselasyon, at mga modelong humuhula ng di-pagsipot na nagtutulak ng naka-target na dobleng pag-book. Karaniwang software engineering ang bawat isa na may di-pangkaraniwang linaw ng kasong pang-ekonomiya.
- **Ang kahanay sa inhinyeriya**: hindi pagsipot sa nakareserbang kapasidad — naka-book pero bakanteng puwang sa CI, nakareserbang cloud capacity, silid-pulungan, panel ng panayam. Nalilipat ang ekonomiya: nababawi ng murang awtomatikong paalala (o kusang pagpapakawala ng di-ginamit na reserbasyon) ang mahal na nakatuong kapasidad.
- **Paunang babala sa etika ng hula**: ang mga modelong sinanay sa datos ng pagdalo ay nag-iimbak ng kahirapan at hadlang sa akses; ang paggamit nito para *ibaba ang prayoridad* ng malamang hindi dumating ay nagpapalala sa di-pagkakapantay, samantalang binabawasan ito ng paggamit para *suportahan* ang pagdalo (tulong sa sasakyan, alternatibo sa telepono). Tingnan ang [abot at pagkakapantay](../abot-at-pagkakapantay/).

## Mga patibong

- **Dalawang beses na pagbibilang sa nakansela-at-na-rebook bilang nabawing halaga.**
- **Pagpapahalaga sa nabawing puwang na hindi napupunan** — bakante pa rin ang bakanteng puwang na pinadalhan ng paalala.
- **Paghabol sa DNA tungo sa sero**: ang huling mga punto ay mga pasyenteng may tunay na hadlang; binabawasan ng mapagparusang paraan (pag-discharge matapos ang N na DNA) ang sukatan sa pag-abandona sa pasyente.

## Mga sanggunian

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
