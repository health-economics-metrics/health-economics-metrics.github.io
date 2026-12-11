# Cost-Utility Analysis (CUA)

Ang CUA ay pagsusuri ng pagiging sulit na may **panlahatang kinalabasang tinimbang ayon sa kagustuhan** — halos laging [QALY](../taon-ng-buhay-na-inayos-sa-kalidad/) (o [DALY](../taon-ng-buhay-na-inayos-sa-kapansanan/) na naiwasan). Dahil unibersal ang yunit, maikukumpara ng CUA ang mga interbensiyon sa lubos na magkakaibang sakit.

## Bakit ito mahalaga

Kailangang pumili ng pambansang serbisyong pangkalusugan sa gamot sa kanser, app sa kalusugang pangkaisipan, at robot sa operasyon mula sa iisang badyet. Hindi sila maikukumpara sa likas na yunit; kaya sa QALY. Kaya CUA ang paraan ng reference case sa NICE at karamihan ng lupon ng HTA: ang output nito — gastos bawat QALY, hinahatulan laban sa [hangganan](../mga-hangganan-ng-kahandaang-magbayad/) — ang pinakamalapit sa unibersal na palitan sa patakarang pangkalusugan. Kung gusto mong pondohan ang software mo *kapalit ng iba*, CUA ang larangan.

## Ang matematika

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

Utility mula sa napatunayang instrumento ([EQ-5D](../eq-5d/)); parehong [idinidiskuwento](../pagdidiskuwento-at-pagpili-sa-panahon/) ang gastos at QALY sa 3.5% (reference case ng NICE); kawalang-katiyakan sa pamamagitan ng [PSA](../probabilistikong-pagsusuri-ng-sensibilidad/).

## Halimbawang kinuwenta

CBT app para sa katamtamang pagkabalisa laban sa listahan ng paghihintay para sa harapang therapy, bawat pasyente:

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 at ΔE &gt; 0: **nangingibabaw** ang app — mas mahusay at mas mura, hindi na kailangan ng ratio. Kung 10% lang ang palagay na napapalitang therapy, ΔC = 250 − 170 = +£80, at ICUR = 80 / 0.04 = **£2,000/QALY** — malayong mababa pa rin sa £20,000. Nananatili ang kaso kahit binawasan nang malaki ang pangunahing palagay: ganito ang matatag na CUA (at pinatutunayan ito ng [tornado diagram](../pagsusuri-ng-sensibilidad/)).

## Kaugnayan sa software engineering

Ang malalim na ideya ng CUA — *iisang pinagsama at tinimbang ayon sa kagustuhang yunit para ihambing ang magkakaibang bagay* — ang huwaran sa paghahambing ng magkakaibang puhunan sa inhinyeriya (seguridad, karanasan ng developer, pagiging maaasahan). Ang tapat na opsiyon ay maipagtatanggol na pinagsamang yunit (bihira) o hayag na [talahanayang cost-consequence](../cost-consequence-analysis/) (karaniwan). Ang binabalaan ng CUA ay ang pekeng pinagsama: "marka ng epekto" na ang mga timbang ay inayos pagkatapos para manalo ang paboritong opsiyon. Ilang dekada ang ginugol ng ekonomiyang pangkalusugan sa pagsasapamantayan ng pagkuha ng utility mismo para mauna ang timbang sa paghahambing.

## Mga patibong

- **Dagdag na utility na mas mababa sa sensibilidad ng instrumento** (tingnan ang pinakamaliit na mahalagang pagkakaibang klinikal sa [mga kinalabasang iniulat ng pasyente](../mga-kinalabasang-iniulat-ng-pasyente/)) — klasikong paglilinis ang maliit na ΔE na pinarami sa malaking populasyon.
- **Nawawalang pagpapalit ng pangangalaga ng pinaghahambingan** — ang pinakamalaking aytem ng gastos ng digital na produkto ay madalas ang pinapalitan nito.
- **Pagmamapa ng markang walang kagustuhan tungo sa utility** gamit ang di-napatunayang crosswalk.

## Mga sanggunian

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
