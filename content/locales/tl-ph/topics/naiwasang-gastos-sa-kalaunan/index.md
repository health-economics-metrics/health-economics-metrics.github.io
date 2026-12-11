# Naiwasang Gastos sa Kalaunan

Ang naiwasang gastos sa kalaunan (cost offset) ay mga gastos sa paggamot sa hinaharap na napigilan ng mas maaga o mas mahusay na aksiyon, ibinawas sa sariling gastos ng interbensiyon. Ang offset ang mekanismo kung paano nagiging *nangingibabaw* ang interbensiyon — mas mura **at** mas mahusay — at ito rin ang pinakamadalas dinodoble at inaangkin nang sobra sa ekonomiyang pangkalusugan.

## Bakit ito mahalaga

Halos bawat value proposition sa digital health ay may pahayag ng offset: "pumipigil ng pagpapaospital ang app namin," "pumipigil ng paglala ang alerto namin," "umiiwas ng dobleng test ang platform namin." Kapag totoo ang offset, binabago nito ang ekonomiya (tingnan ang halimbawa ng [ICER](../incremental-cost-effectiveness-ratio/), kung saan ang £600k na offset ang gumagawa ng kaso). Alam ito ng mga nagbabayad — kaya pinakamatinding pagsisiyasat ang inaabot ng offset sa anumang pagtatasa. Ang mga tuntunin ng kredibilidad sa ibaba ang naghihiwalay sa mapopondohang modelo at marketing.

## Ang matematika

```
Net cost = intervention cost − Σ offsets

A valid offset must be:
  Attributable — causally linked to the intervention (comparator evidence)
  Marginal     — the money actually stops being spent, at marginal not
                 average cost (see marginal-vs-average-cost.md)
  Probability- — weighted by P(the downstream event would have occurred)
  weighted
  Discounted   — future avoided costs at present value
  Unique       — counted once, in one benefit line
```

## Halimbawang kinuwenta

"Ang pahayag ng panganib na ito, ginawa nang tama": inaangkin ng app ng pagsubaybay ng sugat para sa 5,000 pasyente pagkatapos ng operasyon na nakaiiwas ito ng muling pagpapaospital dahil sa impeksiyon.

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

Ang parehong pahayag na nakatayo sa "£5,800 sa average ang muling pagpasok, marami kaming mapipigilan" ay bumabagsak sa apat na pagsubok at nararapat sa pagtanggi.

## Kaugnayan sa software engineering

Pahayag ng offset ang "iniiwasan ng migration na ito ang muling pagsulat sa hinaharap," at pinatatapat ito ng mga tuntunin ng ekonomiyang pangkalusugan:

- **Counterfactual na gastos**: magkano talaga ang muling pagsulat, at anong ebidensiya?
- **Probabilidad**: gaano kalamang ang hinaharap na iyon? (Hindi 100% — pinapatay ang produkto, nagbabago ang prayoridad.)
- **Pagdidiskuwento**: malayong mas mababa sa buong halaga ang muling pagsulat na naiwasan sa ika-4 na taon sa 3.5–10% na diskuwento.
- **Pagiging natatangi**: huwag ding angkinin ang parehong naiwasang muling pagsulat sa linya ng tech debt at linya ng pagpapanatili.

`Offset value = P(future event) × counterfactual cost × discount factor` — isulat ang linyang iyon sa panukala at mapapanood mong nagiging mapagtatalunan ang tantya, na siyang punto.

## Mga patibong

- **Dobleng pagbibilang** — parehong naiwasang pagpasok na inaangkin bilang offset, araw-kama, at QALY na may nakakabit na gastos.
- **Offset sa average cost** para sa mga pangyayaring tuloy ang takdang gastos kahit ano.
- **Tahimik na 100% probabilidad** sa mga pangyayaring posible lang.
- **Offset sa ibang badyet** na inilalahad bilang tipid sa nagbabayad na hinihingan ng pondo — tingnan ang [pananaw ng pagsusuri](../pananaw-ng-pagsusuri/).

## Mga sanggunian

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
