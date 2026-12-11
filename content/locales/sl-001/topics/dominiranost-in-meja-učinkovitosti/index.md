# Dominiranost in meja učinkovitosti

Možnost je **dominirana**, če neka druga možnost stane manj *in* prinese več. **Meja učinkovitosti** je tisto, kar ostane po izločitvi dominiranih možnosti: nabor izbir, pri katerih za več morate plačati več.

## Zakaj je to pomembno

Pred vsako razpravo o pragovih ali proračunih vrednotenje zdravstvenih tehnologij najprej izloči možnosti, ki jih nihče nikoli ne bi smel izbrati. Prikaz vseh možnosti v ravnini stroškov in učinkov ter vris meje je petminutna vaja, ki redno odpravi polovico ožjega izbora. Inkrementalne primerjave ([ICER](../inkrementalno-razmerje-stroškovne-učinkovitosti/)) se nato računajo le *vzdolž meje*, vsaka možnost proti naslednji cenejši nedominirani — nikoli proti „ne storiti ničesar“, kadar obstajajo boljše vmesne možnosti.

## Matematika

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

Postopek: možnosti razvrstite po učinku; odstranite strogo dominirane; izračunajte parne ICER med sosedami; odstranite vsako možnost, katere ICER presega ICER naslednje učinkovitejše možnosti (razširjena dominiranost); ponavljajte, dokler ICER ne naraščajo monotono.

## Praktični primer

Štiri možnosti za zmanjšanje zamujenih terminov (učinek = povrnjeni termini/leto):

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

Telefonski klici so **strogo dominirani** z SMS + triažo z UI (stanejo več, povrnejo manj). Meja: nič → SMS → SMS + UI.

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

Naraščajoči ICER → veljavna meja. Ob prihranku približno 160 £ na povrnjen bolnišnični termin (glejte [stopnjo neprihodov](../stopnja-neprihodov/)) se splačata oba koraka na meji; predlog telefonskega centra sploh ne bi smel priti pred odbor.

## Povezava s programskim inženirstvom

Za vsako odločitev o orodju narišite enak graf: na eni osi strošek na leto, na drugi izmerjeni izid (prihranjene ure, preprečeni incidenti, omogočene uvedbe). Točke nad mejo in levo od nje so izločene, še preden se kdo prepira o proračunu. S tem se izbira dobavitelja iz razprav o seznamih funkcij preokviri v „dominirani ste; sestanek je končan“. Razkrije tudi pogost podjetniški vzorec nakupa najdražje možnosti za obroben dobiček — to je upravičeno le, če je inkrementalna cena na inkrementalno enoto taka, ki bi jo organizacija zavestno plačala.

## Pasti

- **Primerjanje vsega z izhodiščem** namesto z naslednjo možnostjo na meji — to drage možnosti olepša, ker skrije cenejše skoraj enakovredne.
- **Enodimenzionalne ocene učinka**, ki skrijejo bistveno; če štejeta dva izida, ju zagovorljivo združite (glejte [analizo stroškov in koristnosti](../analiza-stroškov-in-koristnosti/)) ali prikažite dve meji.
- **Pozabljena negotovost**: možnosti blizu meje lahko ob [analizi občutljivosti](../analiza-občutljivosti/) zamenjajo mesta.

## Viri

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
