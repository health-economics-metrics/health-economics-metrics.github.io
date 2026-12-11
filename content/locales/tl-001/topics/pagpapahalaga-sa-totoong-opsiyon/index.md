# Pagpapahalaga sa Totoong Opsiyon

Inilalapat ng real options valuation ang lohika ng pagpepresyo ng opsiyong pinansiyal sa mga totoong (di-pamilihang-pinansiyal) pasya sa pamumuhunan — partikular, ang *opsiyong palawakin* ang proyekto sa kalaunan kung magtagumpay, nang hindi obligado. Tuwirang pinahahalagahan ng pinasimpleng binomial model na iisang panahon (Cox, Ross, Rubinstein, 1979) ang kakayahang umangkop na ito, ginagawang may presyong bilang ang kutob na "magsimula nang maliit at tingnan."

## Bakit ito mahalaga

Pinepresyuhan ng static na NPV ang proyekto bilang lahat-o-wala: pondohan o hindi, sa kasalukuyang laki, magpakailanman. Bihirang ganoon ang tunay na proyekto — lalo na ang mga yugtong digital health: maaaring pondohan ng sistemang pangkalusugan ang maliit na pilot, masdan ang mangyayari, at maglaan lang ng dagdag kung gumagana. May tunay na halaga ang kakayahang iyon, at ang pagbalewala rito ay sistematikong nagpapababa sa halaga ng yugtong puhunan kumpara sa minsanang puhunan, na baligtad para sa mga proseso ng pagbili na gumagantimpala sa mukhang mas ligtas na panukalang yugto. Pinepresyuhan ng real options valuation ang mismong kakayahang umangkop, para maihambing nang patas ang panukalang yugto sa buong pangakong alternatibo sa halip na parusahan dahil mukhang mas maliit sa payak na NPV.

## Ang matematika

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

Tumataas (`up_factor`) o bumababa (`down_factor`) ang halaga ng proyekto sa susunod na punto ng pasya. Ginagamit lang ang pagpapalawak kung kumikita sa kalagayang iyon — ang sahig na sero ang dahilan kung bakit tunay na *opsiyon* ito at hindi obligasyon. Para sa pagpepresyo ng opsiyong mangalap muna ng impormasyon sa halip na magpalawak sa kalaunan, tingnan ang [inaasahang halaga ng perpektong impormasyon](../inaasahang-halaga-ng-perpektong-impormasyon/). Para sa gastos ng paghihintay sa pasya, tingnan ang [gastos ng pagkaantala](../gastos-ng-pagkaantala/).

## Halimbawang kinuwenta

Pilot ng digital na serbisyo na may `project_value = £1,000,000`, posibleng pagtaas sa 1.5× o pagbaba sa 0.5× sa susunod na punto ng pasya, 8% risk-free rate, at £600,000 na gastos sa pagpapalawak:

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

Idagdag ang halaga ng opsiyon sa baseline na static NPV na £200,000: pinalawak na NPV = 200,000 + 483,333.33 ≈ **£683,333.33**. Kung £200,000 na static NPV lang ang iuulat, mamaliitin nang higit sa kalahati ang tunay na halaga ng yugtong proyekto.

## Kaugnayan sa software engineering

Ito ang pormal na bersiyon ng "ipadala ang pinakamaliit na bersiyon ngayon, panatilihin ang opsiyong mamuhunan pa kung sumikat" — tuwirang kaugnay ng yugtong pagpapakalat ng digital health na produkto, kahanay ng [gastos ng pagkaantala](../gastos-ng-pagkaantala/) at ng pagkakasunod-sunod sa ilalim ng kawalang-katiyakan ng [WSJF/CD3](../wsjf-at-cd3/), at kapupunan ng [inaasahang halaga ng perpektong impormasyon](../inaasahang-halaga-ng-perpektong-impormasyon/) at [inaasahang halaga ng impormasyon mula sa sample](../inaasahang-halaga-ng-impormasyon-mula-sa-sample/) — tatlo silang nagpepresyo ng kakayahang umangkop o impormasyon sa ilalim ng kawalang-katiyakan, mula sa magkakaibang anggulo.

## Mga patibong

- **Paghiram ng risk-neutral na pagpepresyo nang wala ang palagay na naikakalakal na asset**: humihiram ang mga modelong ito ng risk-neutral na probabilidad mula sa pagpepresyo ng opsiyong pinansiyal, na ipinagpapalagay na *naikakalakal* ang pinagbabatayang halaga — sa tunay na di-naikakalakal na proyekto, kaginhawahan lang ito sa pagmomodelo, hindi literal na katotohanan ng pamilihan.
- **Pagtrato sa `up_factor`/`down_factor` bilang malayang parametro**: ang mga input ng pagtaas at pagbaba ay mga palagay na kailangang bigyang-katwiran, hindi malayang piliin para lumabas ang gustong sagot.
- **Halaga ng opsiyon lang ang iniuulat**: *idinaragdag* ang halaga ng opsiyon sa static NPV ng proyekto — karaniwang mali ang iulat lang ang opsiyon at alisin ang base case, na nagpapalaki sa kaso kung negatibo ang static NPV at nagpapaliit dito (gaya sa halimbawa) kapag tuluyang iniwan ang static NPV.

## Mga sanggunian

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
