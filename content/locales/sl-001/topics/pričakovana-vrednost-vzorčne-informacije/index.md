# Pričakovana vrednost vzorčne informacije (EVSI)

EVSI je vrednost *določene predlagane študije* — z dano zasnovo in dano velikostjo vzorca — še preden se izvede, v nasprotju z [EVPI](../pričakovana-vrednost-popolne-informacije/), ki ovrednoti popolno odpravo vse negotovosti. EVSI odgovarja na vprašanje, ki ga financer raziskav dejansko ima: „ali je *ta* študija, v *tej* velikosti, vredna svojega stroška?“

## Zakaj je to pomembno

EVPI pove zgornjo mejo tega, koliko bi lahko bila vredna katera koli raziskava; nikoli pa ne pove, ali študija pred vami to mejo preseže. Nacionalni financer raziskav, ki izbira med pilotom s 50 bolniki in odločilno študijo s 500 bolniki, mora vedeti, koliko je vredna *vsaka konkretna zasnova*, ne le vrednost vsevednosti. EVSI da to številko in ker raste z velikostjo vzorca, financerju omogoča, da najde velikost vzorca z največjo pričakovano neto koristjo, namesto da bi ugibal.

Zato je EVSI tudi vedno manjša ali enaka EVPI: končen vzorec lahko negotovost razreši le delno, študija, ki se zdi vrednejša od popolne informacije, pa je znak napačnega izračuna, ne resničen rezultat.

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

Splošna oblika je gnezdeno pričakovanje, ker je tudi prihodnji rezultat študije negotov: povprečiti morate po vseh možnih naborih podatkov, ki bi jih študija lahko dala, in za vsakega znova izračunati najboljšo odločitev glede na posodobljeno (posteriorno) prepričanje. Normalni približek v zaključeni obliki ta računski strošek zamenja za eno samo razmerje in velja, kadar so negotovi parameter in podatki (približno) normalno porazdeljeni in konjugirani — to je priročnost, ne univerzalni zakon. Kadar ta predpostavka ne drži, je splošna metoda polni gnezdeni Monte Carlo. Vzorce PSA, iz katerih se EVSI običajno ocenjuje, glejte v [verjetnostni analizi občutljivosti](../verjetnostna-analiza-občutljivosti/).

## Praktični primer

Nadgradimo praktični primer [EVPI](../pričakovana-vrednost-popolne-informacije/) — uvedbo pomočnika za dokumentacijo z UI za 5.000 klinikov, kjer je bila EVPI 1,2 milijona £ — in isto EVPI tu izrazimo v celih funtih: **EVPI = 1.200.000 £**.

Na mizi je predlagana pilotna študija s 50 kliniki. Iz razmerja med varianco predhodnega prepričanja in natančnostjo meritev pilota sledi predhodno ekvivalentna velikost vzorca `n0 = 75`:

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

Pilot stane 120.000 £:

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

Jasno pozitivna ENBS: pilot financirajte. Če se ista nabavna odločitev ponovi v 3 podobnih regionalnih zavodih, se vrednost pilota pomnoži:

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## Povezava s programskim inženirstvom

EVSI je ekonomika odločitve, *kako velik* naj bo pilot ali test A/B, ne le ali ga sploh izvesti:

- **Velikost vzorca kot naložbena odločitev.** Beta s 50 uporabniki in postopna uvedba za 5.000 uporabnikov sta različni „študiji“ z različnima EVSI in stroškoma — EVSI omogoča, da ju primerjate na isti osnovi, namesto da bi privzeli, da je „več podatkov vedno boljše“.
- **Preizkus za naročilo je ENBS, ne sama EVSI.** Študija z visoko EVSI, a s stroškom, ki jo večinoma pobere, je šibek predlog; odločitveno pravilo je pričakovana neto korist vzorčenja, natanko tako kot poslovna utemeljitev koristi odšteje stroške, namesto da bi poročala le koristi.
- **Padajoči donosi so izrecni.** Ker EVSI(n) raste z `n/(n+n0)`, podvojitev velikosti pilota nikoli ne podvoji njegove vrednosti — formalna različica inženirskega občutka, da ima večji poskus padajočo mejno informacijsko vrednost.

## Pasti

- **Uporaba normalnega približka zunaj njegovih predpostavk.** Velja le za približno konjugirano negotovost enega parametra; resnično nelinearen ali večparametrski odločitveni model potrebuje polni gnezdeni Monte Carlo, ne te bližnjice.
- **Primerjava EVSI le z denarnim stroškom.** EVSI je treba tehtati proti *celotnemu* strošku študije, vključno s stroškom zamude pri odločitvi — glejte [stroške zamude](../stroški-zamude/) — ne le proti računu za študijo.
- **Obravnavanje EVSI &gt; EVPI kot resnične ugotovitve.** EVSI po konstrukciji nikoli ne more preseči EVPI; izračun, ki to da, je napaka v modelu, ne odkritje.

## Viri

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
