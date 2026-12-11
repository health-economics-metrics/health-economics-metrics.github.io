# Kostijiet aktar 'il Quddiem Evitati

Il-kostijiet aktar 'il quddiem evitati (kumpensi tal-kost) huma spejjeż ta' trattament futur evitati b'azzjoni aktar bikrija jew aħjar, nettjati kontra l-kost tal-intervent stess. Il-kumpensi huma l-mekkaniżmu li bih intervent jista' jsir *dominanti* — irħas **u** aħjar — u huma wkoll il-linja l-aktar magħduda darbtejn u ddikjarata żżejjed fl-ekonomija tas-saħħa.

## Għaliex huwa importanti

Kważi kull proposta ta' valur tas-saħħa diġitali fiha pretensjoni ta' kumpens: "l-app tagħna tipprevjeni rikoveri", "l-allarmi tagħna jipprevjenu deterjorament", "il-pjattaforma tagħna tevita testijiet duplikati". Meta l-kumpensi huma reali, jittrasformaw l-ekonomija (ara l-eżempju maħdum tal-[ICER](../il-proporzjon-inkrementali-tal-kosteffettività/), fejn kumpens ta' £600k jagħmel il-każ). Min iħallas jaf dan — għalhekk il-pretensjonijiet ta' kumpens jattiraw l-aktar skrutinju iebes f'kull evalwazzjoni. Ir-regoli ta' kredibbiltà hawn taħt huma dak li jisseparaw mudell li jista' jiġi ffinanzjat mill-marketing.

## Il-matematika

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

## Eżempju maħdum

"Din il-pretensjoni dwar ir-riskju tal-migrazzjoni, magħmula sew": app ta' monitoraġġ tal-ferita għal 5,000 pazjent wara l-operazzjoni tiddikjara li tevita rikoveri ripetuti relatati ma' infezzjoni.

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

L-istess pretensjoni mibnija fuq "ir-rikoveri ripetuti jiswew £5,800 bħala medja, se nevitaw ħafna" tfalli l-erba' testijiet kollha u jistħoqqilha r-rifjut li tirċievi.

## Rabta mal-inġinerija tas-softwer

"Din il-migrazzjoni tevita r-rikostruzzjoni futura" hija pretensjoni ta' kumpens, u r-regoli tal-ekonomija tas-saħħa jagħmluha onesta:

- **Kost kontrofattwali**: kemm verament tiswa r-rikostruzzjoni, u kif ippruvata?
- **Probabbiltà**: kemm huwa probabbli dak il-futur? (Mhux 100% — il-prodotti jiġu maqtula, il-prijoritajiet jinbidlu.)
- **Diskontar**: rikostruzzjoni evitata fis-sena 4 b'diskont ta' 3.5–10% tiswa ferm anqas mill-valur nominali.
- **Uniċità**: tiddikjarax ukoll l-istess rikostruzzjoni evitata fil-linja tad-dejn tekniku u fil-linja taż-żamma.

`Offset value = P(future event) × counterfactual cost × discount factor` — ikteb dik il-linja fil-proposta u ara l-istima ssir dibattibbli, li huwa l-punt.

## Nases komuni

- **Għadd doppju** — l-istess rikoveru evitat iddikjarat bħala kumpens, jiem-sodda, u QALYs bil-kost mehmuż.
- **Kumpensi b'kost medju** għal avvenimenti li l-kostijiet fissi tagħhom ikomplu f'kull każ.
- **Probabbiltà siekta ta' 100%** fuq avvenimenti aktar 'il quddiem li kienu sempliċiment possibbli.
- **Kumpensi lil baġits oħra** ppreżentati bħala ffrankar lil min iħallas li qed jintalab iħallas — ara [il-perspettiva tal-analiżi](../il-perspettiva-tal-analiżi/).

## Sorsi

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
