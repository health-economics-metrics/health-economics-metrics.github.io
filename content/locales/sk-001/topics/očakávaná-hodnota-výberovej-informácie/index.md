# Očakávaná hodnota výberovej informácie (EVSI)

EVSI je hodnota *konkrétnej navrhovanej štúdie* — daného dizajnu a danej veľkosti vzorky — ešte predtým, než sa uskutoční, na rozdiel od [EVPI](../očakávaná-hodnota-dokonalej-informácie/), ktorá oceňuje úplné odstránenie neistoty. EVSI odpovedá na otázku, pred ktorou naozaj stojí financovateľ výskumu: „oplatí sa *táto* štúdia v *tejto* veľkosti za svoje náklady?“

## Prečo na tom záleží

EVPI vám povie strop hodnoty akéhokoľvek výskumu, ale nikdy vám nepovie, či štúdia pred vami túto latku prekoná. Národný financovateľ, ktorý si vyberá medzi pilotom s 50 pacientmi a definitívnou štúdiou s 500 pacientmi, potrebuje vedieť, akú hodnotu má *každý konkrétny dizajn*, nielen hodnotu vševedúcnosti. EVSI toto číslo dodá, a keďže rastie s veľkosťou vzorky, umožní nájsť takú veľkosť, ktorá maximalizuje očakávaný čistý prínos, namiesto hádania.

Preto je EVSI vždy menšia alebo rovná EVPI: konečná vzorka dokáže neistotu vyriešiť len čiastočne a štúdia, ktorá sa zdá cennejšia než dokonalá informácia, svedčí o chybnom výpočte, nie o skutočnom výsledku.

## Matematika

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

Všeobecná forma je vnorená stredná hodnota, pretože budúci výsledok štúdie je sám neistý: musíte spriemerovať cez každý možný súbor dát, ktorý by štúdia mohla priniesť, a pre každý nanovo vypočítať najlepšie rozhodnutie vzhľadom na aktualizovanú (aposteriórnu) predstavu. Uzavretá normálna aproximácia vymieňa tento výpočtový náklad za jediný pomer, platný, keď sú neistý parameter a dáta (približne) normálne rozdelené a konjugované — pohodlnosť, nie univerzálny zákon. Úplné vnorené Monte Carlo je všeobecná metóda, keď tento predpoklad neplatí. Pre ťahy PSA, z ktorých sa EVSI obvykle odhaduje, pozri [pravdepodobnostnú analýzu citlivosti](../pravdepodobnostná-analýza-citlivosti/).

## Riešený príklad

Nadviažeme na príklad [EVPI](../očakávaná-hodnota-dokonalej-informácie/) — nasadenie AI asistenta dokumentácie pre 5 000 klinikov, kde vyšla EVPI 1,2 mil. £ — a vyjadríme tú istú EVPI v celých librách: **EVPI = 1 200 000 £**.

Na stole je pilotná štúdia s 50 klinikmi. Z pomeru rozptylu apriórnej predstavy a presnosti merania pilotu vychádza apriórne ekvivalentná veľkosť vzorky `n0 = 75`:

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

Pilot stojí 120 000 £:

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

Jasne kladné ENBS: pilot financujte. Ak sa to isté rozhodnutie o obstarávaní opakuje v 3 podobných regionálnych trustoch, hodnota pilotu sa znásobí:

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## Súvislosť so softvérovým inžinierstvom

EVSI je ekonomika voľby, *aký veľký* má byť pilot alebo A/B test, nielen či ho vôbec spustiť:

- **Veľkosť vzorky ako investičné rozhodnutie.** Beta s 50 používateľmi a postupné nasadenie na 5 000 sú rôzne „štúdie“ s rôznou EVSI a rôznymi nákladmi — EVSI ich umožní porovnať na rovnakom základe, namiesto zvyku „viac dát je vždy lepšie“.
- **Komisiónový test je ENBS, nie samotná EVSI.** Štúdia s vysokou EVSI, ktorej náklady ju väčšinou pohltia, je slabý návrh; rozhodovacím pravidlom je očakávaný čistý prínos vzorkovania, presne ako obchodný prípad odpočíta náklady od prínosov namiesto vykázania samotného prínosu.
- **Klesajúce výnosy sú zjavné.** Keďže EVSI(n) rastie s `n/(n+n0)`, zdvojnásobenie veľkosti pilotu nikdy nezdvojnásobí jeho hodnotu — formálna verzia inžinierskeho inštinktu, že väčší experiment má klesajúcu hraničnú hodnotu informácie.

## Úskalia

- **Použitie normálnej aproximácie mimo jej predpokladov.** Platí len pre približne konjugovanú neistotu jedného parametra; skutočne nelineárny alebo viacparametrový rozhodovací model potrebuje úplné vnorené Monte Carlo, nie túto skratku.
- **Porovnávanie EVSI len s peňažnými nákladmi.** EVSI treba vážiť oproti *plným* nákladom štúdie vrátane vlastných nákladov oddialenia rozhodnutia — pozri [náklady oneskorenia](../náklady-oneskorenia/) — nielen faktúry za štúdiu.
- **Považovanie EVSI &gt; EVPI za reálne zistenie.** EVSI z konštrukcie nikdy nemôže prekročiť EVPI; výpočet, ktorý to dá, je chyba modelu, nie objav.

## Zdroje

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
