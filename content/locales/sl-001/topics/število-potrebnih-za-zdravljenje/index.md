# Število potrebnih za zdravljenje (NNT)

NNT je število bolnikov, ki morajo dobiti intervencijo, da ima v navedenem časovnem okviru korist **en** dodatni bolnik. Odstotna zmanjšanja tveganja — ki zavajajo — pretvori v enote napora na korist, o katerih lahko razmišlja vsakdo.

## Zakaj je to pomembno

„Zmanjša srčne napade za 25 %!“ zveni odločilno. Če je izhodiščno tveganje 4 % v 5 letih, je absolutno zmanjšanje 1 odstotna točka, torej **mora zdravilo 5 let jemati 100 ljudi, da ima korist 1** — vseh 100 pa nosi stroške in stranske učinke. NNT je protistrup trženju z relativnim tveganjem, zato ga medicina, utemeljena na dokazih, postavlja na prvo mesto. Statini za primarno preventivo: NNT ≈ 50–100 v 5 letih na en preprečeni srčni napad. Njegovo zrcalo, **NNH** (število potrebnih za škodo), šteje, koliko zdravljenih pride na enega oškodovanega.

## Matematika

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

Vedno navedite časovni okvir in izhodiščno populacijo — brez obojega NNT nima pomena.

## Praktični primer

Sistem za napovedovanje padcev v bolnišnici označi visoko tvegane bolnike za ukrepanje (posteljni senzorji, pregled, nadzor). Študija: padci s poškodbo upadejo s 3,2 % na 2,4 % sprejemov.

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

Opazite, kako NNT ohranja trditev pošteno: „zmanjša padce za 25 %“ in „prepreči en padec na 125 obravnavanih bolnikov“ sta isti rezultat z različno prepričljivostjo.

## Povezava s programskim inženirstvom

NNT je prava enota za vsako zaporo ali kontrolo, ki deluje na veliko elementov, da ujame malo: **„število PR, ki morajo skozi pregledovalno zaporo z UI, da se ujame ena napaka, namenjena v produkcijo“.** Če zapora na vsak pravi ulov pregleda 400 PR (NNT = 400) s po 4 minutami pozornosti razvijalca, en ulov stane ~27 razvijalskih ur — to primerjajte s stroškom incidenta, ki ga prepreči. NNH ustreza lažnim pozitivom: koliko PR pride na eno *lažno* opozorilo in koliko vsako stane pozornosti in zaupanja? Orodja v slogu presejanja (linterji, varnostni pregledovalniki, zaznavanje anomalij) naj prihajajo z aritmetiko NNT/NNH — zakaj nizka prevalenca te številke naredi neusmiljene, glejte v [ekonomiki presejanja](../ekonomika-presejanja/). [Število potrebnih za presejanje](../število-potrebnih-za-presejanje/) je analogna številka raven višje, za celoten program „presej in zdravi“, ne le za zdravljenje.

## Pasti

- **Brez časovnega okvira**: „NNT = 50“ ne pove nič; „NNT = 50 v 5 letih“ je trditev.
- **Presaditev izhodiščnega tveganja**: NNT, izračunan v visoko tvegani študijski populaciji, se v nizko tvegani populaciji ob uvedbi sesuje.
- **Prezrtje NNH** — zapora z NNT 400 in NNH 3 je generator nadloge, ne varnostni sistem.

## Viri

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
