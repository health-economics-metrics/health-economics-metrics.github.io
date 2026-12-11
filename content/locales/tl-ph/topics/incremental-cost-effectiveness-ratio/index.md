# Incremental Cost-Effectiveness Ratio (ICER)

Ang ICER ang dagdag na gastos bawat dagdag na yunit ng epekto sa kalusugan kapag pinili mo ang isang opsiyon kaysa sa sunod na pinakamahusay. Ito ang pambungad na bilang ng health technology assessment. (Kapag QALY ang yunit ng epekto, tinatawag din itong incremental cost-utility ratio, ICUR.)

## Bakit ito mahalaga

Hindi sinusuri ng sistemang pangkalusugan ang teknolohiya nang nag-iisa — laging *incremental*, laban sa gagawin sana. Ikinukumpara ng NICE ang ICER ng teknolohiya sa hangganang **£20,000–£30,000 bawat QALY**; nag-uulat ang US ICER institute sa $50,000–$200,000/QALY; mga CAD$50,000/QALY ang sa Canada. Pormal na sinasabi, kung "sulit" ang produkto mo sa pambansang serbisyong pangkalusugan ay kung pumapasa ang ICER nito sa lokal na hangganan. Tingnan ang [mga hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/).

## Ang matematika

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

Mga tuntunin sa pagbasa:

- ΔC &lt; 0, ΔE &gt; 0: **nangingibabaw** ang bagong opsiyon — mas mura at mas mahusay; hindi na kailangan ng ratio.
- ΔC &gt; 0, ΔE &gt; 0: kuwentahin ang ICER, ikumpara sa hangganang λ; gamitin kung ICER &lt; λ.
- ΔC &gt; 0, ΔE &lt; 0: nadodomina ang bagong opsiyon — tanggihan.
- Magulo ang ratio malapit sa ΔE = 0 — mas mabuti ang [netong benepisyong pera](../netong-benepisyong-pera/) sa pagraranggo.

Ang pinaghahambingan ay dapat ang *sunod na pinakamahusay na hindi nadodominang opsiyon*, hindi "walang gagawin" — tingnan ang [dominasyon at ang hangganan ng kahusayan](../dominasyon-at-ang-hangganan-ng-kahusayan/).

## Halimbawang kinuwenta

Serbisyo ng malayuang pagsubaybay sa mga pasyenteng may heart failure, bawat 1,000 pasyente/taon, laban sa karaniwang pangangalaga:

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

Komportableng mas mababa sa £20,000 na hangganan ng NICE ang £12,000/QALY — malakas na kaso. Pansinin kung gaano kahalaga ang *netong* gastos: kung wala ang £600,000 na bawas, £36,000/QALY ang ICER at malamang babagsak. Ang mga bawas sa gastos at ang kalidad ng ebidensiya nila ang pinagpapanaluhan at pinagtatalunan ng ganitong pagsusuri (tingnan ang [naiwasang gastos sa kalaunan](../naiwasang-gastos-sa-kalaunan/)).

## Kaugnayan sa software engineering

Buong-buong nalilipat ang disiplina ng ICER sa mga pasya sa inhinyeriya:

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

— incremental na gastos bawat dagdag na deploy, bawat natipid na oras ng inhinyero, bawat naiwasang insidente — laging laban sa sunod na pinakamahusay, hindi sa walang gagawin. Dalawang gawing sulit hiramin: (1) *pangalanan nang hayag ang pinaghahambingan*; karamihan ng pahayag ng ROI ng tool ay lihim na ikinukumpara sa taong-dayami; (2) *i-net muna ang gastos* — ang tool na £100k pero pumapalit sa £80k na kasalukuyang gastos ay may ΔC = £20k.

## Mga patibong

- **Paghahambing ng ICER sa magkaibang pera nang walang hayag na conversion**: ang ICER na kinuwenta sa pera ng isang bansa ay dapat i-convert sa isinasaad na paraan bago ikumpara sa hangganan ng iba — tingnan ang [paghahambing ng ICER sa magkaibang pera](../paghahambing-ng-icer-sa-magkaibang-pera/) kung bakit ang pagpili ng salik (purchasing power parity laban sa palitan sa pamilihan) ay maaaring magbaligtad ng pasya.
- **Pandaraya sa pinaghahambingan**: pinalalaki ng lipas o sadyang masamang baseline ang ΔE at pinabubango ang ICER.
- **Average sa halip na incremental**: ang gastos bawat QALY ng buong programa ay hindi ICER ng pagpapalawak o paggamit nito.
- **Pagsamba sa iisang tantya**: ratio ng dalawang di-tiyak na pagkakaiba ang ICER; iulat ang kawalang-katiyakan gamit ang [PSA at CEAC](../probabilistikong-pagsusuri-ng-sensibilidad/).
- **Malabo ang negatibong ICER** (parehong tanda ang mas-mura-at-mas-mabuti at mas-mahal-at-mas-masama) — huwag mag-ulat ng negatibong ICER nang hindi sinasabi ang kuwadrante.

## Mga sanggunian

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
