# Gastos ng Pagkaantala (CoD)

Ang Cost of Delay ay pang-ekonomiyang halagang nawawala bawat yunit ng panahon na ang isang feature, produkto, o serbisyo ay *hindi* naihahatid. Ito ang pinakamatibay na tulay sa pagitan ng mga sukatan ng paghahatid ng software at ekonomiyang pangkalusugan: ginagawa nitong pera — o QALY — ang "nahuli kami ng pagpapadala."

## Bakit ito mahalaga

Tuntunin ni Reinertsen: "Kung iisa lang ang susukatin mo, sukatin ang Cost of Delay." Alam ng karamihan ng organisasyon ang gastos ng proyekto pero hindi ang gastos ng isang buwang pagkaantala, kaya ino-optimize ang badyet habang tumatagas ang halaga ng panahon. Literal ang nakataya sa software ng kalusugan: bawat linggong naaantala ang pagpapahusay ng daanan, mas matagal naghihintay ang pasyente sa mas masamang kalagayan. CoD ang pinakamatibay na balangkas matematikal na ihaharap sa mga stakeholder ng NHS dahil pinepresyuhan nito ang *kawalan* ng software mo.

## Ang matematika

```
CoD = benefit per unit time forgone while undelivered   (£/week or QALYs/week)

Total delay loss = CoD × delay duration

For prioritization, see wsjf-and-cd3.md: CD3 = CoD / duration.
```

Sa klinikal na software, sukatin sa kalusugan at sa pera:

```
CoD_health = patients affected per week × QALY gain per patient
CoD_money  = CoD_health × λ (willingness-to-pay threshold, £20k–30k/QALY)
             + operational savings per week forgone
```

## Halimbawang kinuwenta

**Operasyonal**: nakatitipid ang software ng £200 bawat pasyente sa daanan; 50 ganoong pasyente/linggo ang pinoproseso ng trust.

```
CoD = 200 × 50 = £10,000/week
A 10-week procurement delay costs 200 × 50 × 10 = £100,000 in avoidable waste.
```

**Klinikal**: inaalis ng pagpapahusay sa triage ang 5 linggong paghihintay (mas maagang utility 0.68 → 0.80) para sa 100 pasyente/linggo:

```
QALY gain per patient = (5/52) × 0.12 ≈ 0.0115
CoD_health = 100 × 0.0115 = 1.15 QALYs/week
CoD_money  = 1.15 × £20,000 ≈ £23,000/week of health value
```

"Nagkakahalaga" ng ~30 QALY ang 6 na buwang pagkaantala ng deployment — ang argumentong nagbabago sa pagkaantala ng IT go-live tungo sa klinikal na pangyayari. (Batayan sa laki: natuklasan ng tanyag na pagsusuri ng Black Swan Farming sa Maersk ang mga iisang feature na may CoD ≈ $200k/linggo na naghintay nang 38 linggo.)

## Kaugnayan sa software engineering

CoD ang sukatang nagpapabasa sa pananalapi ng [DORA lead time](../mga-sukatang-dora/) at [kahusayan ng daloy](../mga-sukatan-ng-daloy/): lead time × CoD = pera (o kalusugan) na nasusunog sa pila. Mga gamit:

- **Pagraranggo**: iranggo ang trabaho sa CoD/tagal ([WSJF/CD3](../wsjf-at-cd3/)) sa halip na pinakamaingay na stakeholder.
- **Ekonomiya ng proseso**: ang cadence ng release na 2 linggo ay may inaasahang gastos ng pagkaantala na ~1 linggo × CoD bawat feature kumpara sa continuous delivery — presyuhan ang batch.
- **Pagbili**: may CoD ang 6–18 buwang siklo ng pagbili ng NHS; binabago ng pagpapakita nito ang usapan ng pagkaapurahan (tingnan ang [pagsusuri ng epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/) para sa katapat na kakayahang bayaran).

## Mga patibong

- **Pag-aakalang linear ang CoD**: may trabahong hugis-deadline ang halaga (petsa ng regulasyon — walang hanggang CoD pagkatapos, sero bago) o nabubulok (palugit ng unang kumilos). Uriin ang profile ng pagkaapurahan bago magparami.
- **CoD sa output na walang may gusto**: may gastos lang ang pagkaantala kung may halaga ang bagay; libre ang naantalang basura.
- **Dobleng pagbibilang ng pagkaantala at diskuwento**: pinepresyuhan na ng [pagdidiskuwento](../pagdidiskuwento-at-pagpili-sa-panahon/) ang panahon sa maraming-taong saklaw; CoD ang operasyonal na bersiyon sa loob ng saklaw. CoD sa linggo/buwan, paglipat ng NPV sa taon.

## Mga sanggunian

- Reinertsen DG, *The Principles of Product Development Flow*.
- Black Swan Farming, Cost of Delay. <https://blackswanfarming.com/cost-of-delay/>
- Cost of delay overview. <https://en.wikipedia.org/wiki/Cost_of_delay>
