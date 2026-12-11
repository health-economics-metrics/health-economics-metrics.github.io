# Dominancia a hranica efektívnosti

Možnosť je **dominovaná**, ak iná možnosť stojí menej *a* dáva viac. **Hranica efektívnosti** je to, čo zostane po odstránení dominovaných možností: množina volieb, kde viac dostanete len za viac peňazí.

## Prečo na tom záleží

Skôr než sa začne akákoľvek debata o prahoch či rozpočtoch, hodnotenie zdravotníckych technológií najprv vylúči možnosti, ktoré by si nikto nikdy nemal vybrať. Zakreslenie každej možnosti do roviny náklady–účinok a nakreslenie hranice je päťminútové cvičenie, ktoré bežne zlikviduje polovicu užšieho výberu. Prírastkové porovnania ([ICER](../prírastkový-pomer-nákladov-a-účinnosti/)) sa potom počítajú len *pozdĺž hranice*, každá možnosť oproti ďalšej najlacnejšej nedominovanej — nikdy oproti „nerobiť nič“, ak existujú lepšie medziľahlé možnosti.

## Matematika

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

Postup: zoraďte možnosti podľa účinku; odstráňte striktne dominované; vypočítajte párové ICER medzi susedmi; odstráňte každú možnosť, ktorej ICER prevyšuje ICER ďalšej účinnejšej možnosti (rozšírená dominancia); opakujte, kým ICER monotónne nerastú.

## Riešený príklad

Štyri možnosti na zníženie počtu zmeškaných termínov (účinok = obnovené termíny/rok):

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

Telefonáty sú **striktne dominované** kombináciou SMS + AI triáž (stoja viac a obnovia menej). Hranica: nič → SMS → SMS + AI.

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

Rastúce ICER → platná hranica. Pri asi 160 £ ušetrených na obnovený nemocničný termín (pozri [mieru nedostavenia sa](../miera-nedostavenia-sa/)) sa oba kroky hranice oplatia; návrh telefonickej linky by sa k výboru vôbec nemal dostať.

## Súvislosť so softvérovým inžinierstvom

Ten istý graf zostavte pre akékoľvek rozhodnutie o nástrojoch: náklady za rok na jednej osi, meraný výsledok (ušetrené hodiny, odvrátené incidenty, umožnené nasadenia) na druhej. Body nad a vľavo od hranice vypadnú skôr, než sa niekto začne hádať o rozpočte. Výber dodávateľa sa tak z debát o zoznamoch funkcií zmení na „ste dominovaní; porada skončila“. Odhaľuje to aj bežný podnikový vzorec kupovať najdrahšiu možnosť pre okrajový zisk — legitímny len vtedy, ak je prírastková cena za prírastkovú jednotku taká, akú by organizácia vedome zaplatila.

## Úskalia

- **Porovnávanie všetkého so základným stavom** namiesto s ďalšou možnosťou na hranici — to lichotí drahým možnostiam tým, že skrýva lacnejšie takmer-ekvivalenty.
- **Jednorozmerné skóre účinku**, ktoré skrýva, na čom záleží; ak záleží na dvoch výsledkoch, buď ich obhájiteľne spojte (pozri [analýzu nákladov a úžitku](../analýza-nákladov-a-úžitku/)), alebo ukážte dve hranice.
- **Zabudnutie na neistotu**: možnosti blízko hranice si pri [analýze citlivosti](../analýza-citlivosti/) môžu vymeniť miesta.

## Zdroje

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
