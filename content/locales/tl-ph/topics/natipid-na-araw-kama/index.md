# Natipid na Araw-Kama

Ang araw-kama ay isang pasyenteng umuokupa ng isang kama sa ospital sa loob ng isang araw. Ang "natipid na araw-kama" — sa pamamagitan ng mas maagang paglabas, pag-iwas sa pagpasok, o virtual ward — ang pangunahing benepisyo ng mga digital na business case ng NHS, at ang pinakamadalas labis na pahalagahan.

## Bakit ito mahalaga

Kama ang nagtatakdang limitasyon ng acute na pangangalaga: kapag puno ang kama, kinakansela ang elective na operasyon, pumipila ang ambulansiya, at nag-iipon ang emergency department. Kaya may tunay na halaga ang interbensiyong naglilibre ng araw-kama — pero ang *uri* ng halaga ay nakasalalay sa kung ano ang mangyayari sa nalibreng kama. Natutunan na ng mga direktor ng pananalapi na bawasan nang malaki ang payak na pahayag ng araw-kama; pagsubok ng kredibilidad ang pagtama sa aritmetikang ito.

## Ang matematika

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

Madalas banggitin na £400+ ang average na buong inakong gastos ng acute na araw-kama (sa National Cost Collection, mga £350 noon para sa labis na araw-kama) — pero tingnan ang [marginal laban sa average cost](../marginal-laban-sa-karaniwang-gastos/): halos hindi kailanman ang average ang tipid.

## Halimbawang kinuwenta

Pinauuwi nang 2 araw na mas maaga ng malayuang pagsubaybay na "virtual ward" ang 600 pasyente/taon: 1,200 araw-kama ang natipid.

- **Payak na pahayag**: 1,200 × £400 = £480,000. Mali maliban kung may magsasarang ward.
- **Tapat na pahayag**: pinupuno ng trust ang mga kama ng elective na pasyenteng orthopaedic. 1,200 araw-kama ÷ 3-araw na average na pananatili = 400 dagdag na elective na spell sa ~£6,000 na kita bawat isa sa bayad ayon sa aktibidad = **£2.4M na dagdag na pinondohang aktibidad** (bawas ang marginal na gastos ng paggamot sa mga pasyente), *dagdag pa* ang 400 pasyenteng naalis sa listahan ng paghihintay. Ibinabawas dito ang gastos sa pagpapatakbo ng virtual ward (£350,000).

Madalas mas mahalaga ang nalibreng kapasidad na *muling ginagamit* kaysa sa payak na pahayag ng pera — pero ibang uri ito ng halaga at dapat may ganoong label ([naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/)).

## Kaugnayan sa software engineering

Ganoon din ang kilos ng "natipid na araw ng server." Naglalabas lang ng pera ang pagtigil sa laging-bukas na environment kapag tinapos ang instance o nawalan ng bisa ang reserbasyon; ang kapasidad na bumabalik sa pool ay may halaga ng marginal na gastos nito (~0 sa nakatuong gastos). Kahanay na disiplina: sa bawat inaangking tipid, pangalanan ang *mekanismo* — tinapos, pinuno ng mahalagang gawain, o sumingaw. Ang software na nagpapaikli ng pananatili sa ospital (koordinasyon ng paglabas, malayuang pagsubaybay, bilis ng diagnostic) ay dapat magmodelo ng tatlong senaryo at hayaang pumili ang trust bawat ward.

## Mga patibong

- **Pagpapahalaga sa average cost** ng marginal na kapasidad — ang pangunahing pagkakamali.
- **Dobleng pagbibilang**: natipid na araw-kama *at* naiwasang pagpasok *at* nabawasang listahan mula sa iisang nalibreng kama.
- **Pag-aakalang ang natipid na araw ang mahal na araw**: ang mga araw na natitipid sa dulo ng pananatili ang pinakamura (mababang antas ng pangangailangan).

## Mga sanggunian

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
