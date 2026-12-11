# WSJF in CD3

CD3 (stroški zamude, deljeni s trajanjem) in WSJF (uteženo „najkrajše opravilo najprej“) sta pravili za določanje prioritet, ki delo razporejata po **gostoti vrednosti**: koliko stroškov zamude se odpravi na enoto porabljene redke zmogljivosti. Pri skupni, nespremenljivi zmogljivosti je zaporedje „najvišji CD3 najprej“ matematično optimalno za zmanjšanje skupnih stroškov zamude.

## Zakaj je to pomembno

Vsak zaostanek je problem razdeljevanja: veliko vrednih postavk, en sam cevovod. Zdravstvena ekonomika je isti problem pri zdravstvenih proračunih rešila z lestvicami stroškovne učinkovitosti — intervencije razvrstite po pridobljenem zdravju na funt in financirajte navzdol po seznamu, dokler proračuna ne zmanjka. CD3 je enaka logika za zmogljivost dobave: korist na enoto *omejenega vira*, financirano po vrstnem redu. Pravo zaporedje je zastonj denar — isto delo, ista zmogljivost, manj skupnih stroškov zamude.

## Matematika

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

CD3 s pravo valuto ([stroški zamude](../stroški-zamude/)) je strogo močnejši od brezdimenzijskih točk WSJF — WSJF je za CD3 to, kar je večkriterijsko točkovanje za polno [analizo stroškov in koristnosti](../analiza-stroškov-in-koristnosti/): uporaben, ko denarno vrednotenje ni izvedljivo, in prirejljiv, ko ocene nimajo sidra.

## Praktični primer

Tri funkcije, ena ekipa:

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

Vrstni red CD3: B, C, A. Skupne stroške zamude primerjajte z zaporedjem „največji CoD najprej“ (A, B, C):

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

Iste funkcije, ista ekipa — samo zaporedje prihrani 80.000 £. Intuicija: majhne, nujne postavke gredo prve, ker svoje stroške zamude sprostijo poceni; velika postavka s kratkim čakanjem izgubi malo.

## Povezava s programskim inženirstvom

Pri portfeljih zdravstvene programske opreme CoD izrazite v enotah, ki jih uči ta repozitorij: QALY/teden × prag + operativni £/teden, in zaostanek postane neposredno primerljiv s tem, kako zdravstveni sistem razvršča vse drugo, kar kupuje. Dve opombi iz prakse: (1) trajanje pomeni *koledarski čas zasedanja omejitve*, ne vloženega dela — postavka, ki traja 2 tedna in potrebuje 2 dni ekipe ozkega grla, je cenejša, kot je videti (glejte [optimizacijo virov v nadaljevanju verige](../optimizacija-virov-v-nadaljevanju-verige/)); (2) bolnišnice isto pravilo uporabljajo implicitno, ko operacijske sezname urejajo po nujnosti uteženi prepustnosti — kategorije klinične prioritete so po resnosti uteženi CD3 (glejte [primanjkljaj QALY in modifikatorje resnosti](../primanjkljaj-qaly-in-modifikatorji-resnosti/)).

## Pasti

- **Gledališče ocen WSJF**: brezdimenzijske razprave o Fibonaccijevih številih se zlijejo k tistemu, ki je najglasnejši; vsaj vrh zaostanka zasidrajte v resničnem CoD.
- **Prirejanje trajanja**: delitev postavk za napihovanje ranga CD3 — v redu, kadar deli prinašajo vrednost neodvisno, goljufija, kadar je ne.
- **Prezrtje profilov nujnosti**: CoD v obliki roka (regulativni datumi) podre predpostavko enakomerne stopnje; te razporedite po izvedljivosti datuma, nato preostale po CD3.
- **Nenehno prerazvrščanje**: CD3 je za odločitve o zaporedju ob zavezi, ne za vsakodnevno mešanje dela v teku (o WIP glejte [metrike toka](../metrike-toka/)).

## Viri

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
