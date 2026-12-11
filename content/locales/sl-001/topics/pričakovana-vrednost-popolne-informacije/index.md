# Pričakovana vrednost popolne informacije (EVPI)

EVPI je največji znesek, ki bi ga odločevalec smel plačati, da pred odločitvijo odpravi negotovost — formalna cena predloga „naredimo najprej študijo“.

## Zakaj je to pomembno

Zdravstveni sistemi se nenehno znajdejo pred izbiro: uvesti zdaj na podlagi nepopolnih dokazov ali najprej financirati dodatne raziskave. EVPI drugo možnost ovrednoti s številko. Če je EVPI 50.000 £, predlagana študija pa stane 2 milijona £, uvedite zdaj. Če je EVPI 20 milijonov £, je študija ugoden nakup. Isto vprašanje — „ali naj to pred uvedbo pilotno preizkusimo?“ — se pojavi pri vsaki odločitvi o orodju v podjetju in skoraj nihče ga ne ovrednoti. Za vrednotenje možnosti poznejše širitve projekta, ne pa možnosti, da najprej zberemo informacije, glejte [vrednotenje realnih opcij](../vrednotenje-realnih-opcij/).

## Matematika

EVPI je razlika med odločanjem s popolnim predvidevanjem in odločanjem zdaj na podlagi pričakovanj:

```
EVPI = E_θ[ max_j NMB(j, θ) ]  −  max_j E_θ[ NMB(j, θ) ]

θ        = uncertain parameters (with their joint distribution)
NMB(j,θ) = net monetary benefit of option j given θ
```

Prvi člen: povprečje izplačila najboljše izbire po vseh možnih svetovih (vedno izberete pravilno). Drugi člen: izplačilo ene same možnosti, ki je v povprečju najboljša (zavezati se morate zdaj). Vedno velja EVPI ≥ 0. Populacijska EVPI se pomnoži s številom prizadetih odločitev. Izračuna se neposredno iz vzorcev [PSA](../verjetnostna-analiza-občutljivosti/).

## Praktični primer

Uvesti pomočnika za dokumentacijo z UI za 5.000 klinikov ali ne. Dva svetova:

```
World A (p = 0.6): assistant saves 20 min/day → NMB of rollout = +£8M
World B (p = 0.4): assistant saves ~0 (workflow friction) → NMB of rollout = −£3M
NMB of "don't roll out" = £0 in both worlds.
```

Odločitev zdaj: E[NMB uvedbe] = 0,6 × 8 − 0,4 × 3 = **+3,6 milijona £** → uvesti.

S popolno informacijo: v svetu A izberete uvedbo (+8 milijonov £), v svetu B ne storite nič (0 £). Pričakovana vrednost = 0,6 × 8 + 0,4 × 0 = **4,8 milijona £**.

```
EVPI = 4.8M − 3.6M = £1.2M
```

Temeljit trimesečni pilot za 150.000 £, ki večinoma razreši, v katerem svetu ste, se izrazito splača — vsak pilot, dražji od 1,2 milijona £, pa ne, naj bo še tako temeljit.

## Povezava s programskim inženirstvom

EVPI je ekonomika raziskovalnega sprinta, pilota, testa A/B in dokaza koncepta. Da dve praktični pravili:

- **Pilot se splača financirati le, če se odločitev lahko dejansko spremeni.** Če bi uvedli ne glede na rezultat pilota, je EVPI = 0 in pilot je predstava.
- **Porabo za pilot omejite z EVPI.** Vrednost informacije je omejena z vrednostjo odločitve, ki ji služi.

Delna EVPI (EVPPI) to razširi na posamezne parametre: „koliko je vredno natančno določiti ravno številko o prihranjenem času?“ — kar vam pove, kaj naj pilot meri. Za vrednotenje *določene* predlagane študije namesto odprave vse negotovosti glejte [EVSI](../pričakovana-vrednost-vzorčne-informacije/).

## Pasti

- **Piloti brez pripetega odločitvenega pravila** — informacija, ki ne more spremeniti izbire, je po definiciji brez vrednosti.
- **Prezrtje stroška zamude pri zbiranju informacij**: šestmesečni pilot zamakne 6 mesecev koristi ([stroški zamude](../stroški-zamude/)); neto vrednost pilota = razrešena EVPI − strošek zamude − strošek pilota.
- **Obravnavanje EVPI kot napovedi.** Je zgornja meja vrednosti informacije, ne ocena tega, kaj bo dala določena študija.

## Viri

- Claxton K. "Exploring uncertainty in cost-effectiveness analysis." PharmacoEconomics 2008. <https://pubmed.ncbi.nlm.nih.gov/18279550/>
- York Health Economics Consortium glossary: EVPI. <https://yhec.co.uk/glossary/expected-value-of-perfect-information-evpi/>
