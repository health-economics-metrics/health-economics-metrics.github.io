# Skupni strošek lastništva (TCO)

TCO je celoten strošek sistema v njegovi življenjski dobi: nakup ali gradnja, integracija, delovanje, vzdrževanje, podpora, usposabljanje in razgradnja. Neprijetno izhodišče: **vzdrževanje je 50–80 % TCO programske opreme** — približno tri četrtine stroška v življenjski dobi pride *po* zagonu.

## Zakaj je to pomembno

Vrednotenje zdravstvenih tehnologij se je že davno naučilo, da cena zdravila ni njegov strošek — v model sodijo tudi dajanje, spremljanje in obvladovanje stranskih učinkov. Poslovne utemeljitve programske opreme, ki štejejo le strošek gradnje oziroma licence, ponavljajo naivno napako cene zdravila in sistematično podcenjujejo stroškovno stran vsakega [ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/) in [vpliva na proračun](../analiza-vpliva-na-proračun/), ki ju napajajo. Pri javnem naročanju NHS je disciplina TCO tisto, kar trditev digitalnega izdelka o stroškovni učinkovitosti naredi pošteno — in tu na videz poceni možnosti izgubijo.

## Matematika

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## Praktični primer

Dve možnosti za sistem elektronskih opazovanj, horizont 5 let:

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

Inženirska ocena možnosti gradnje (900 tisoč £) je bila le 44 % njenega pravega TCO — same ocene gradnje pa običajno prekoračijo za 30–40 % (glejte [zgraditi ali kupiti](../zgraditi-ali-kupiti/)). Če lastna rešitev ne prinese bistveno drugačnih *izidov*, velja logika [minimizacije stroškov](../analiza-minimizacije-stroškov/) in SaaS zmaga za ~940 tisoč £.

## Povezava s programskim inženirstvom

Inženirji pri zagovarjanju gradnje premalo upoštevajo podatke o vzdrževanju lastne stroke: pravilo letnega vzdrževanja v višini 15–20 % stroška gradnje pomeni, da vsak sistem za 1 milijon £ tiho zaveže 150–200 tisoč £/leto prihodnje zmogljivosti — obveznost, ki sodi na isto miselno bilanco kot [tehnični dolg](../tehnični-dolg/). TCO je tudi stroškovna polovica vsake metrike v tem repozitoriju: stroška na uvedbo, [ekonomike enote v oblaku](../ekonomika-enote-v-oblaku/) in discipline imenovalca, ki jo HTA vsiljuje vlagateljem zdravil. Ko je cena vašega izdelka izpodbijana, je primerjava TCO, ki vključuje resnične obratovalne stroške obstoječe rešitve, običajno najmočnejše preokvirjenje, ki je na voljo. Večletna številka TCO, kot je zgornja, je vsota številnih stroškovnih postavk skozi čas — zakaj mora biti ta vsota točna decimalna in ne v plavajoči vejici, ko se mora model ujemati do penija, glejte v [valutno varnem seštevanju stroškov](../valutno-varno-seštevanje-stroškov/), za delitev skupnega TCO po stroškovnih mestih brez izgube penijev pa [razporeditev stroškov na cent natančno](../razporeditev-stroškov-na-cent-natančno/).

## Pasti

- **Zasidranost na strošek zagona**: primerjava možnosti po stroških leta 0, ko se vrstni red do leta 3 obrne.
- **Zmota brezplačnega notranjega dela**: vzdrževanje v hiši, ovrednoteno z nič, ker je „ekipa že plačana“ — glejte [oportunitetne stroške](../oportunitetni-stroški/).
- **Prezrtje stroškov izstopa**: prenos podatkov ven, odpoved pogodbe in vzporedno delovanje so mesta, kjer „poceni“ SaaS postane drag.
- **Kršitve istega horizonta**: primerjava 3-letnega TCO SaaS z 10-letno amortizacijo gradnje (glejte [časovni horizont](../časovni-horizont/)).

## Viri

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
