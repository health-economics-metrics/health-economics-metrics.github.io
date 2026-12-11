# Ugotavljanje koristnosti s časovnim kompromisom (TTO)

TTO je standardna metoda, s katero vrednost koristnosti zdravstvenega stanja pridobimo neposredno od anketiranca, namesto da bi si jo izmislili. Je ena od metod ugotavljanja — poleg standardne igre na srečo in poskusov z diskretno izbiro —, ki dajejo nabore vrednosti za instrumenti, kot je [EQ-5D](../eq-5d/), in s tem za večino nadaljnjih izračunov [QALY](../leto-življenja-prilagojeno-kakovosti/).

## Zakaj je to pomembno

Vsaka utež koristnosti v izračunu QALY je morala od nekod priti. TTO pokaže, od kod: pri stanju, ki velja za boljše od smrti, anketiranca vprašajo, koliko let `X` v popolnem zdravju bi imel za enakovredna `T` letom v okrnjenem stanju (`X < T`); koristnost je `X / T`. Pri stanju, ki ga nekateri anketiranci štejejo za slabše od smrti, standardna formula odpove (koristnosti pod nič ne more čisto izraziti), zato se uporabi razširjena TTO. Programski inženir ali analitik, ki utež koristnosti jemlje kot dan vhod, ne da bi vedel, da je za njen nastanek potreben validiran protokol ugotavljanja, je le korak od številke, ki je ob izpodbijanju ne more zagovarjati.

## Matematika

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state` — leta `X` v popolnem zdravju, ocenjena kot enakovredna `T` letom v okrnjenem stanju. `time_traded_for_death` / `total_duration` — v formulaciji „slabše od smrti“ leta `a` od preostalega življenja, dolgega `T` let, ki bi jih anketiranec zamenjal za takojšnjo smrt, saj ima `T − a` let v popolnem zdravju, ki jim sledi smrt, raje kot `T` let v stanju, slabšem od smrti. Rezultat je negativen, zasidran tako, da je smrt = 0.

## Praktični primer

**Standard**: anketiranec je 10 let v okrnjenem stanju in mu je vseeno med tem in 7 leti v popolnem zdravju: koristnost = 7 / 10 = **0,7**.

**Slabše od smrti**: pri 10 letih preostalega življenja bi anketiranec 2 leti zamenjal za takojšnjo smrt — 8 let v popolnem zdravju, ki jim sledi smrt, ima raje kot 10 let v stanju, slabšem od smrti: koristnost = −2 / (10 − 2) = −2 / 8 = **−0,25**.

## Povezava s programskim inženirstvom

Ista točka, na katero naleti anketa DevEx ali o zavzetosti, ko ljudi prosi, naj nekaj ocenijo na nepreverjeni lestvici 0–10, tu velja v obratni smeri: TTO obstaja prav zato, ker „preprosto vprašajte ljudi za oceno“ samo po sebi ni validirana metoda ugotavljanja. Preden zgradite sestavljeni indeks — oceno DevEx, indeks zavzetosti, lestvico izgorelosti — na samoocenjeni številki, vprašajte, kaj jo je izvabilo in ali je bila ta metoda validirana; enako vprašanje zdravstveni ekonomisti postavijo o uteži koristnosti, preden vstopi v QALY.

## Pasti

- **Posploševanje posameznih vrednosti**: vrednosti TTO se pridobijo od *vzorca* splošne javnosti (ali bolnikov), ne od osebe, o katere oskrbi se odloča — uporaba vrednosti enega anketiranca, kot da se posplošuje, je napaka vzorčenja.
- **Napačna formulacija za stanje**: standardna formula TTO predpostavlja, da je stanje nedvoumno boljše od smrti; če jo uporabite za stanje, ki bi ga nekateri imeli za slabše od smrti, ne da bi prešli na razširjeno formulacijo, tiho dobite napačno (pozitivno) koristnost.
- **Neprimerljiva trajanja**: vrednosti TTO, pridobljene z različnimi trajanji preostalega življenja `T` za primerjavo „slabše od smrti“, niso neposredno primerljive, če ne preverite, ali je zasnova študije `T` držala stalen.

## Viri

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
