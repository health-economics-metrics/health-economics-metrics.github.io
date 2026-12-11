# Il-Valutazzjoni tal-Għażliet Reali

Il-valutazzjoni tal-għażliet reali tapplika l-loġika finanzjarja tal-prezz tal-għażliet għal deċiżjonijiet ta' investiment reali (mhux tas-suq finanzjarju) — speċifikament, l-*għażla li tespandi* proġett aktar tard jekk jirnexxi, mingħajr obbligu li tagħmel dan. Mudell binomjali simplifikat ta' perjodu wieħed (Cox, Ross, Rubinstein, 1979) jivvaluta din il-flessibbiltà direttament, u jittrasforma "ejja nibdew żgħar u naraw" minn intuwizzjoni f'numru bi prezz.

## Għaliex huwa importanti

Kalkolu statiku tal-NPV jagħti prezz lil proġett bħala mħatra kollox jew xejn: iffinanzjah jew le, bl-iskala tal-lum, għal dejjem. Proġetti reali — u speċjalment implimentazzjonijiet tas-saħħa diġitali fi stadji — rarament jitħatru b'dan il-mod: sistema tas-saħħa tista' tiffinanzja pilot żgħir, tara x'jiġri, u timpenja aktar flus biss jekk jaħdem. Dik il-flessibbiltà għandha valur reali, u li tinjorah sistematikament jissottovaluta investimenti fi stadji meta mqabbla ma' dawk ta' darba, li huwa eżattament bil-maqlub għal proċessi ta' akkwist li jippremjaw il-proposta fi stadji li tidher aktar sigura. Il-valutazzjoni tal-għażliet reali tagħti prezz lill-flessibbiltà nnifisha, biex proposta fi stadji tkun tista' titqabbel b'mod ġust ma' alternattiva ta' impenn sħiħ minflok tiġi ppenalizzata għax tidher iżgħar fuq linja naive ta' NPV.

## Il-matematika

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

Il-valur tal-proġett jew jogħla (`up_factor`) jew jinżel (`down_factor`) sal-punt ta' deċiżjoni li jmiss. L-espansjoni tiġi eżerċitata biss jekk tkun profittabbli f'dak l-istat — l-art tal-ħlas f'żero hija dak li jagħmel din *għażla* ġenwina minflok obbligu. Biex tagħti prezz lill-għażla li tiġbor informazzjoni l-ewwel, minflok lill-għażla li tespandi aktar tard, ara [il-valur mistenni tal-informazzjoni perfetta](../il-valur-mistenni-tal-informazzjoni-perfetta/). Għall-kost li tistenna biex tieħu dik id-deċiżjoni, ara [il-kost tad-dewmien](../il-kost-tad-dewmien/).

## Eżempju maħdum

Pilot ta' servizz diġitali b'`project_value = £1,000,000`, żieda possibbli għal 1.5× jew tnaqqis għal 0.5× sal-punt ta' deċiżjoni li jmiss, rata mingħajr riskju ta' 8%, u kost ta' espansjoni ta' £600,000:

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

Meta żżid il-valur tal-għażla ma' linja bażi ta' NPV statiku ta' £200,000: NPV estiż = 200,000 + 483,333.33 ≈ **£683,333.33**. Li tirrapporta biss l-NPV statiku ta' £200,000, mingħajr dan il-valur tal-għażla, ikun jissottovaluta l-valur veru tal-proġett fi stadji b'aktar mid-doppju.

## Rabta mal-inġinerija tas-softwer

Din hija l-verżjoni formali ta' "ikkunsinna verżjoni minima issa, żomm l-għażla li tinvesti aktar jekk jaqbad" — rilevanti direttament għal implimentazzjoni fi stadji ta' prodott tas-saħħa diġitali, parallela fl-istruttura mal-qafas ta' sekwenzar taħt inċertezza tal-[kost tad-dewmien](../il-kost-tad-dewmien/) u [WSJF/CD3](../wsjf-u-cd3/), u komplementari għall-[valur mistenni tal-informazzjoni perfetta](../il-valur-mistenni-tal-informazzjoni-perfetta/) u [l-valur mistenni tal-informazzjoni tal-kampjun](../il-valur-mistenni-tal-informazzjoni-tal-kampjun/) — it-tlieta jagħtu prezz lill-flessibbiltà jew lill-informazzjoni taħt inċertezza, minn angoli differenti.

## Nases komuni

- **Tissellef il-prezzar newtrali għar-riskju mingħajr is-suppożizzjoni tal-assi nnegozjati li jiddependi minnha**: il-mudelli tal-għażliet reali jissellfu l-probabbiltà newtrali għar-riskju mill-prezzar ta' għażliet finanzjarji, li jassumi li l-valur sottostanti huwa assi *nnegozjat* — għal proġett reali verament mhux innegozjat din hija konvenjenza ta' mudellar, mhux fatt litterali tas-suq.
- **Tittratta `up_factor`/`down_factor` bħala parametri ħielsa**: l-inputs binomjali 'il fuq u 'l isfel huma nfushom suppożizzjonijiet li jeħtieġu ġustifikazzjoni, mhux parametri ħielsa magħżula biex jagħtu t-tweġiba mixtieqa.
- **Tirrapporta l-valur tal-għażla waħdu**: il-valur tal-għażliet reali huwa *addizzjonali* għall-NPV statiku ta' proġett waħdu — żball komuni huwa li jiġi rrappurtat biss il-valur tal-għażla u jitħalla l-każ bażi, li jesaġera l-każ jekk l-NPV statiku jkun negattiv u jissottovalutah (bħal fl-eżempju maħdum hawn fuq) meta l-NPV statiku jitħalla barra għal kollox.

## Sorsi

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
