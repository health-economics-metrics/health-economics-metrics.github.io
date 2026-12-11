# Ekonomika enote v oblaku (FinOps)

Ekonomika enote v oblaku surovo porabo za oblak pretvori v **strošek na enoto izhoda** — na stranko, transakcijo, rešen primer, žeton. To je zmožnost FinOps, ki „naš račun za AWS je 400 tisoč £/mesec“ spremeni v „oskrba enega bolnika stane 0,83 £“.

## Zakaj je to pomembno

Številke o skupni porabi na pomembna vprašanja ne odgovorijo: ali izdelek postaja bolj ali manj učinkovit? Ali rast izboljšuje ali uničuje maržo? Koliko naj zaračunamo? Stroški na enoto odgovorijo na vsa tri. Posebej pri digitalnem zdravju je „strošek na rešen primer“ *strošek na enoto zdravstvene storitve* — neposredno primerljiv s številkami [National Cost Collection](../nacionalna-tarifa-in-stroški-na-enoto/), ki jih naročnik uporablja za vse druge storitve, zato je naravni jezik za določanje cen digitalnih poti proti tradicionalnim.

## Matematika

```
Unit cost = total allocated cost (incl. shared/platform costs) / units delivered

Two families:
  resource-efficiency units: cost/GB stored, cost/vCPU-hour, cost/token,
                             cost/build-minute
  business units:            cost/customer, cost/transaction, cost/consultation,
                             cost/case-resolved

Marginal vs average discipline applies (marginal-vs-average-cost.md):
committed/reserved spend makes marginal unit cost ≈ 0 until the next
commitment step — price expansion decisions at marginal, efficiency
trends at average.
```

## Praktični primer

Storitev digitalne triaže: poraba za oblak 62.000 £/mesec (računanje 30 tisoč £, podatki 18 tisoč £, pripisani delež skupne platforme 14 tisoč £), 380.000 triažnih epizod/mesec:

```
Average cost per episode = 62,000 / 380,000 ≈ £0.163

Commissioner comparison: telephone triage ≈ £8–12/call, GP consultation ≈ £42
→ digital episode runs at ~2% of the cheapest human alternative — the
channel-shift economics of gds-service-metrics.md, from the cost side.

Trend check: last year £0.21/episode at 240k episodes → improving scale
economics (fixed platform costs amortizing), worth a headline in the QBR.
```

## Povezava s programskim inženirstvom

Ekonomika enote je mesto, kjer inženirske odločitve postanejo finančno berljive: arhitektura, ki razpolovi strošek na epizodo, je cenovna prednost; tista, ki se širi nadlinearno, je tempirana bomba, vidna le v tej metriki. Prakse, ki se prenesejo iz zdravstvenega obračunavanja stroškov: **objavite pravila pripisovanja** (skupni stroški so izkrivljali številke na enoto, dokler PLICS ni standardiziral stroškovnega obračuna na ravni bolnika — vaše pripisovanje stroškov platforme potrebuje enako strogost); **izberite enote, v katerih razmišlja kupec** (naročniki kupujejo epizode, ne vCPU); in stroške na enoto kot merodajni stroškovni imenovalec vnašajte v vsak model [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/) in [vpliva na proračun](../analiza-vpliva-na-proračun/). Pri funkcijah UI je enota žeton — glejte [ekonomiko enote sklepanja](../ekonomika-enote-sklepanja/).

## Pasti

- **Prezrtje skupnih stroškov**: stroški na enoto brez pripisanih deležev platforme, varnosti in dežurstev podcenijo za 30–50 % in se ob reviziji sesujejo.
- **Imenovalci za videz**: „strošek na klic API“ laska; „strošek na dokončano epizodo bolnika“ obvešča.
- **Določanje cen mejnih odločitev po povprečnem strošku**: zaračunavanje povprečnega stroška na enoto ekipam za rabo, ki je mejno zastonj, poganja gledališče izogibanja potratnosti (za različico te napake spodbud v NHS glejte [nacionalno tarifo](../nacionalna-tarifa-in-stroški-na-enoto/)).

## Viri

- FinOps Foundation, unit economics. <https://www.finops.org/framework/capabilities/unit-economics/>
- FinOps Foundation, introduction to cloud unit economics. <https://www.finops.org/wg/introduction-cloud-unit-economics/>
