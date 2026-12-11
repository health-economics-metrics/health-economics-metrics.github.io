# Pagdidiskuwento at Pagpili sa Panahon

Ginagawang kasalukuyang halaga ng pagdidiskuwento ang mga gastos at benepisyo sa hinaharap, dahil mas mahalaga ang benepisyo ngayon kaysa sa parehong benepisyo makalipas ang limang taon.

## Bakit ito mahalaga

Bawat pagtatasa sa ekonomiyang pangkalusugan at bawat seryosong business case sa pampublikong sektor ay nagdidiskuwento ng mga daloy na maraming taon. Iniuutos ng HM Treasury Green Book ng UK ang 3.5% na taunang social time preference rate; ang reference case ng NICE ay nagdidiskuwento ng gastos at epekto sa kalusugan sa 3.5% bawat taon (may 1.5% na rate sa labas ng reference case para sa mga terapiyang halos nakagagaling na may benepisyong higit sa 30 taon). Kung sinasabi ng iyong business case ng software na "£5 milyong tipid sa loob ng 10 taon," agad itatanong ng tagasuri sa pananalapi ang nadiskuwentong halaga.

## Ang matematika

Kasalukuyang halaga ng halagang matatanggap sa hinaharap:

```
PV = FV / (1 + r)^t

PV = present value
FV = future value in year t
r  = discount rate (NICE/Green Book: 0.035)
t  = years from now
```

Para sa pare-parehong taunang benepisyong B sa loob ng n taon (annuity):

```
PV = B × [1 − (1 + r)^(−n)] / r
```

## Halimbawang kinuwenta

Nakatitipid ang software mo sa isang NHS trust ng £100,000 bawat taon sa loob ng 5 taon, simula isang taon matapos ilunsad.

Kabuuang walang diskuwento: £500,000.

Nadiskuwento sa 3.5%:

```
Year 1: 100,000 / 1.035^1 = £96,618
Year 2: 100,000 / 1.035^2 = £93,351
Year 3: 100,000 / 1.035^3 = £90,194
Year 4: 100,000 / 1.035^4 = £87,144
Year 5: 100,000 / 1.035^5 = £84,197

Total PV ≈ £451,505
```

Ang tapat na pambungad na bilang ay mga £451,000, humigit-kumulang 10% na mas mababa sa payak na suma. Ngayon, ipagpalagay na nahuli ng isang taon ang paghahatid: umuurong ng isang taon ang bawat termino, at bumababa ang PV sa mga £436,000 — ang pananaw ng pagdidiskuwento sa [gastos ng pagkaantala](../gastos-ng-pagkaantala/).

## Kaugnayan sa software engineering

- Ang **pagbabayad ng tech debt at paglipat ng platform** ay nangangako ng benepisyong maraming taon pa; diskuwentuhan muna bago ikumpara sa trabahong nagbabalik ngayong quarter.
- **Gastos sa unahan, benepisyo sa huli** ang karaniwang hugis ng isang migration. Pinarurusahan ng pagdidiskuwento ang hugis na iyon, at tama: pinepresyuhan nito ang risk-free na halaga ng panahon ng paglalaan ng kapasidad ngayon para sa halaga sa hinaharap.
- Ang mga pahayag na **"tipid sa ika-5 taon"** ay dapat pagdudahan nang dalawang beses — malaki ang diskuwento at napakawalang-katiyakan (tingnan ang [pagsusuri ng sensibilidad](../pagsusuri-ng-sensibilidad/)).

## Mga patibong

- **Pagdidiskuwento ng gastos pero hindi ng benepisyo** (o kabaligtaran) — parehong dinidiskuwentuhan ng reference case sa parehong rate.
- **Paggamit ng komersiyal na rate (8–12%) sa kasong pampubliko**, o 3.5% sa kasong pinondohan ng venture capital. Itugma ang rate sa nagpapasya.
- **Pagkalito sa diskuwento at implasyon.** Ang diskuwento ay para sa *tunay* (inaayos sa implasyon) na halaga; huwag gawin ang dalawa nang pahiwatig.

## Mga sanggunian

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- HM Treasury Green Book, discounting supplementary guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
