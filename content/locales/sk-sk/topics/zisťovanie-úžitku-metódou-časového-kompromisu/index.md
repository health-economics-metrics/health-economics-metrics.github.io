# Zisťovanie úžitku metódou časového kompromisu (TTO)

TTO je štandardná metóda, ako získať hodnotu úžitku zdravotného stavu priamo od respondenta namiesto jej vymýšľania. Je to jedna zo zisťovacích metód — popri štandardnom hazarde a experimentoch s diskrétnou voľbou —, ktoré vytvárajú sady hodnôt za nástrojmi ako [EQ-5D](../eq-5d/), a teda aj za väčšinou následných výpočtov [QALY](../rok-života-upravený-o-kvalitu/).

## Prečo na tom záleží

Každá váha úžitku vo výpočte QALY musela odniekiaľ prísť. TTO ukazuje odkiaľ: pri stave považovanom za lepší než smrť sa respondenta pýtajú, koľko rokov `X` v plnom zdraví by považoval za rovnocenné `T` rokom v zhoršenom stave (`X < T`); úžitok je `X / T`. Pri stave, ktorý niektorí respondenti považujú za horší než smrť, štandardný vzorec zlyháva (nedokáže čisto vyjadriť úžitok pod nulou), preto sa použije rozšírená TTO. Softvérový inžinier alebo analytik, ktorý berie váhu úžitku ako daný vstup bez vedomia, že na jej vytvorenie bol potrebný validovaný zisťovací protokol, je jeden krok od čísla, ktoré nedokáže obhájiť, ak ho niekto napadne.

## Matematika

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state` — roky `X` v plnom zdraví posúdené ako rovnocenné `T` rokom v zhoršenom stave. `time_traded_for_death` / `total_duration` — vo formulácii „horší než smrť“ roky `a` zo zostávajúceho života dlhého `T` rokov, ktoré by respondent vymenil za okamžitú smrť, uprednostňujúc `T − a` rokov v plnom zdraví nasledovaných smrťou pred `T` rokmi v stave horšom než smrť. Výsledok je záporný, ukotvený tak, že smrť = 0.

## Riešený príklad

**Štandard**: respondent je v zhoršenom stave 10 rokov a je mu jedno, či to, alebo 7 rokov v plnom zdraví: úžitok = 7 / 10 = **0,7**.

**Horší než smrť**: pri zostávajúcich 10 rokoch života by respondent vymenil 2 roky za okamžitú smrť — uprednostňuje 8 rokov v plnom zdraví nasledovaných smrťou pred 10 rokmi v stave horšom než smrť: úžitok = −2 / (10 − 2) = −2 / 8 = **−0,25**.

## Súvislosť so softvérovým inžinierstvom

Tá istá vec, na ktorú narazí prieskum DevEx alebo angažovanosti, keď ľudí žiada o hodnotenie na nepreskúmanej škále 0–10, tu platí opačne: TTO existuje práve preto, že „jednoducho sa ľudí spýtajte na hodnotenie“ samo osebe nie je validovaná zisťovacia metóda. Skôr než postavíte zložený index — skóre DevEx, index angažovanosti, škálu vyhorenia — na čísle z vlastného hodnotenia, spýtajte sa, čo ho vyvolalo a či bola tá metóda validovaná; rovnakú otázku kladú zdravotnícki ekonómovia o váhe úžitku skôr, než vstúpi do QALY.

## Úskalia

- **Zovšeobecňovanie individuálnych hodnôt**: hodnoty TTO sa zisťujú od *vzorky* verejnosti (alebo pacientov), nie od človeka, o ktorého starostlivosti sa rozhoduje — používať hodnotu jedného respondenta, akoby sa zovšeobecňovala, je chyba výberu.
- **Nesprávna formulácia pre stav**: štandardný vzorec TTO predpokladá, že stav je jednoznačne lepší než smrť; uplatniť ho na stav, ktorý by niektorí považovali za horší než smrť, bez prechodu na rozšírenú formuláciu, potichu vytvorí nesprávny (kladný) úžitok.
- **Neporovnateľné trvania**: hodnoty TTO zisťované s rôznymi zostávajúcimi trvaniami života `T` pre porovnanie „horší než smrť“ nie sú priamo porovnateľné bez overenia, že dizajn štúdie držal `T` konštantné.

## Zdroje

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
