# Vrednotenje realnih opcij

Vrednotenje realnih opcij prenese logiko vrednotenja finančnih opcij na resnične (nefinančne) naložbene odločitve — natančneje na *možnost širitve* projekta pozneje, če uspe, brez obveznosti, da to storite. Poenostavljen enoobdobni binomski model (Cox, Ross, Rubinstein, 1979) to prožnost ovrednoti neposredno in „začnimo majhno in bomo videli“ iz slutnje spremeni v ovrednoteno številko.

## Zakaj je to pomembno

Statični izračun NPV ovrednoti projekt kot stavo vse ali nič: financiraj ali ne, v današnjem obsegu, za vedno. Resnični projekti — zlasti postopne uvedbe digitalnega zdravja — se redko stavijo tako: zdravstveni sistem lahko financira majhen pilot, opazuje, kaj se zgodi, in dodaten denar nameni le, če deluje. Ta prožnost ima resnično vrednost in če jo prezrete, sistematično podcenite postopne naložbe v primerjavi z enkratnimi, kar je ravno narobe za postopke naročanja, ki nagrajujejo varneje videti postopen predlog. Vrednotenje realnih opcij ovrednoti prav prožnost, tako da je mogoče postopen predlog pošteno primerjati z alternativo polne zaveze, namesto da bi bil kaznovan, ker je na naivni vrstici NPV videti manjši.

## Matematika

```
Risk-neutral probability of the "up" state:
  p = ((1 + risk_free_rate) − down_factor) / (up_factor − down_factor)

Expansion payoff in each state (floored at zero — expanding is optional):
  payoff_up   = max(project_value × up_factor   − expansion_cost, 0)
  payoff_down = max(project_value × down_factor − expansion_cost, 0)

Option value (discounted expected payoff):
  option_value = (p × payoff_up + (1 − p) × payoff_down) / (1 + risk_free_rate)

Expanded NPV = static_npv + option_value
```

Vrednost projekta se do naslednje odločitvene točke zviša (`up_factor`) ali zniža (`down_factor`). Širitev se izvede le, če je v tem stanju donosna — spodnja meja izplačila pri nič je tisto, zaradi česar gre za pravo *opcijo* in ne obveznost. Za vrednotenje možnosti, da najprej zberete informacije, namesto možnosti poznejše širitve, glejte [pričakovano vrednost popolne informacije](../pričakovana-vrednost-popolne-informacije/). Za strošek čakanja na to odločitev glejte [stroške zamude](../stroški-zamude/).

## Praktični primer

Pilot digitalne storitve z `project_value = £1,000,000`, možnim dvigom na 1,5× ali padcem na 0,5× do naslednje odločitvene točke, 8-odstotno netvegano obrestno mero in stroškom širitve 600.000 £:

```
p = (1.08 − 0.5) / (1.5 − 0.5) = 0.58

payoff_up   = max(1,000,000 × 1.5 − 600,000, 0) =  900,000
payoff_down = max(1,000,000 × 0.5 − 600,000, 0) = max(−100,000, 0) = 0

The floor matters: the option would NOT be exercised if the market
disappoints — the £600,000 expansion cost exceeds the £500,000 the
project would be worth in the down state.

option_value = (0.58 × 900,000 + 0.42 × 0) / 1.08
             = 522,000 / 1.08
             ≈ £483,333.33
```

Vrednost opcije prištejemo statični NPV 200.000 £: razširjena NPV = 200.000 + 483.333,33 ≈ **683.333,33 £**. Če bi poročali le statično NPV 200.000 £ brez te vrednosti opcije, bi resnično vrednost postopnega projekta podcenili za več kot dvakrat.

## Povezava s programskim inženirstvom

To je formalna različica „zdaj izdajmo minimalno različico, možnost nadaljnjega vlaganja pa ohranimo, če se prime“ — neposredno uporabna pri postopni uvedbi izdelka digitalnega zdravja, strukturno vzporedna [stroškom zamude](../stroški-zamude/) in [WSJF/CD3](../wsjf-in-cd3/) z njunim okvirom razvrščanja v negotovosti ter dopolnilna [pričakovani vrednosti popolne informacije](../pričakovana-vrednost-popolne-informacije/) in [pričakovani vrednosti vzorčne informacije](../pričakovana-vrednost-vzorčne-informacije/) — vse tri vrednotijo prožnost ali informacijo v negotovosti, z različnih zornih kotov.

## Pasti

- **Izposoja tveganjsko nevtralnega vrednotenja brez predpostavke o trgovalnem sredstvu, na kateri temelji**: modeli realnih opcij si tveganjsko nevtralno verjetnost sposodijo iz vrednotenja finančnih opcij, ki predpostavlja, da je osnovna vrednost *trgovalna* — pri resničnem projektu, s katerim se ne trguje, je to modelska priročnost, ne dobesedno tržno dejstvo.
- **Obravnavanje `up_factor`/`down_factor` kot prostih parametrov**: binomska vhoda navzgor in navzdol sta sami predpostavki, ki ju je treba utemeljiti, ne prosta parametra, izbrana za želeni odgovor.
- **Poročanje le vrednosti opcije**: vrednost realne opcije se *prišteje* statični NPV samostojnega projekta — pogosta napaka je, da se poroča le vrednost opcije in opusti izhodišče, kar utemeljitev precenjuje, če je statična NPV negativna, in jo podcenjuje (kot v zgornjem primeru), če statično NPV povsem izpustimo.

## Viri

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
