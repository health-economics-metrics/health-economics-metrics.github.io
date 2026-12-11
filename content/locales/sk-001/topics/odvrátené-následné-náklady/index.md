# Odvrátené následné náklady

Odvrátené následné náklady (kompenzácie nákladov) sú budúce liečebné výdavky, ktorým zabránilo skoršie alebo lepšie konanie, započítané oproti vlastným nákladom intervencie. Kompenzácie sú mechanizmus, ktorým sa intervencia môže stať *dominantnou* — lacnejšou **a** lepšou —, a zároveň sú najčastejšie dvojito počítaným a najviac preháňaným riadkom zdravotníckej ekonómie.

## Prečo na tom záleží

Takmer každá hodnotová ponuka digitálneho zdravotníctva obsahuje tvrdenie o kompenzácii: „naša aplikácia zabraňuje prijatiam“, „naše upozornenia zabraňujú zhoršeniu“, „naša platforma predchádza duplicitným testom“. Keď sú kompenzácie skutočné, menia ekonomiku od základu (pozri riešený príklad [ICER](../prírastkový-pomer-nákladov-a-účinnosti/), kde kompenzácia 600 tis. £ rozhoduje o prípade). Platitelia to vedia — preto tvrdenia o kompenzácii priťahujú pri každom hodnotení najprísnejšie preverenie. Pravidlá dôveryhodnosti nižšie oddeľujú financovateľný model od marketingu.

## Matematika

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

## Riešený príklad

„Takto sa robí tvrdenie o riziku migrácie správne“: aplikácia na monitorovanie rán pre 5 000 pacientov po operácii tvrdí, že predchádza opakovaným prijatiam pre infekciu.

```
Baseline readmission for infection: 4.0% ; with app (RCT): 3.1%
Attributable events avoided = 5,000 × 0.009 = 45/year
Cost per readmission spell (marginal, this trust): £3,200
Offset = 45 × 3,200 = £144,000/year
App cost = 5,000 × £20 = £100,000/year
Net cost = −£44,000 → genuinely cost-saving, with:
  attribution from an RCT ✓  marginal costing ✓  probability from trial data ✓
```

To isté tvrdenie postavené na „opakované prijatia stoja v priemere 5 800 £, zabránime ich kope“ neprejde ani jedným zo štyroch testov a zamietnutie si zaslúži.

## Súvislosť so softvérovým inžinierstvom

„Táto migrácia predíde budúcemu prepisu“ je tvrdenie o kompenzácii a pravidlá zdravotníckej ekonómie ho robia poctivým:

- **Kontrafaktuálne náklady**: koľko by prepis naozaj stál a čím je to doložené?
- **Pravdepodobnosť**: aká pravdepodobná je tá budúcnosť? (Nie 100 % — produkty sa rušia, priority sa menia.)
- **Diskontovanie**: prepis odvrátený v 4. roku pri diskonte 3,5–10 % má oveľa menšiu hodnotu než nominálnu.
- **Jedinečnosť**: nenárokujte si ten istý odvrátený prepis aj v riadku technického dlhu a v riadku udržania pracovníkov.

`Offset value = P(future event) × counterfactual cost × discount factor` — napíšte tento riadok do návrhu a sledujte, ako sa o odhade dá debatovať, a o to ide.

## Úskalia

- **Dvojité počítanie** — to isté odvrátené prijatie nárokované ako kompenzácia, lôžkodni aj QALY s priradenými nákladmi.
- **Kompenzácie v priemerných nákladoch** pri udalostiach, ktorých fixné náklady bežia ďalej tak či tak.
- **Tichá 100 % pravdepodobnosť** pri následných udalostiach, ktoré boli len možné.
- **Kompenzácie do iných rozpočtov** prezentované ako úspory platiteľovi, od ktorého sa žiada platiť — pozri [perspektívu analýzy](../perspektíva-analýzy/).

## Zdroje

- York Health Economics Consortium glossary: cost offset. <https://yhec.co.uk/glossary/cost-offset/>
- Cohen JT, Neumann PJ, Weinstein MC. NEJM 2008 (offsets rarely exceed costs). <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
