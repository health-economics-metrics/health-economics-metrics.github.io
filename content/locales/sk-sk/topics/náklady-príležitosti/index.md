# Náklady príležitosti

Náklady príležitosti sú hodnota najlepšej alternatívy, ktorej sa vzdáte, keď vyčleníte zdroj. V zdravotnom systéme s pevným rozpočtom znamená minutie 1 milióna £ na jednu vec to, že 1 milión £ zdravia sa *nevytvorí* niekde inde.

## Prečo na tom záleží

Náklady príležitosti sú najhlbšou myšlienkou zdravotníckej ekonómie a tou, ktorú softvéroví inžinieri preskakujú najčastejšie. Zdravotnícke rozpočty sú v danom roku pevné, takže nová technológia sa nikdy nefinancuje z „peňazí navyše“ — niečo vytláča. Otázka, ktorú si platiteľ naozaj kladie, neznie „je to dobré?“, ale „je to lepšie než to, čo za tie isté peniaze nakupujeme teraz?“

Preto vôbec existujú prahy nákladovej efektívnosti: prah je odhad zdravia, ktoré peniaze kúpia na okraji súčasného systému. Pozri [prahy ochoty platiť](../prahy-ochoty-platiť/).

## Matematika

Neexistuje jediný vzorec; náklady príležitosti sú disciplína porovnávania:

```
Opportunity cost of choosing A = value of best forgone alternative B
Net gain from A = value(A) − value(B)
```

Empirická referenčná hodnota: Claxton et al. (2015) odhadli, že NHS vytvorí na okraji jeden QALY za približne **13 000 £**. Takže 13 000 £ vynaložených na technológiu, ktorá vytvorí menej než jeden QALY, robí krajinu *menej* zdravou, hoci technológia „funguje“.

## Riešený príklad

Rozpočet transformácie trustu NHS môže financovať práve jednu z možností:

- **Možnosť A**: softvér na elektronické rozpisy služieb — ušetrí 400 000 £/rok na výdavkoch na agentúrnych pracovníkov.
- **Možnosť B**: softvér na koordináciu prepúšťania — ušetrí 2 000 lôžkodní/rok. Pri hraničnom náklade približne 150 £ na skutočne uvoľnený lôžkodeň je to 300 000 £/rok plus skoršia liečba čakajúcich pacientov.

Financovanie A znamená vzdať sa B. Nákladom príležitosti A je 300 000 £ z B plus prínos pre pacientov; *čistý* argument pre A je iba rozdiel, nie nadpisových 400 000 £. Každý obchodný prípad, ktorý porovnáva návrh s „nerobiť nič“ namiesto s najlepšou alternatívou, nadhodnocuje jeho hodnotu.

## Súvislosť so softvérovým inžinierstvom

Aj inžinierska kapacita je pevný rozpočet — miesta v pláne, nie libry. Platformový tím, ktorý financuje nástroj A šetriaci hodiny inžinierov po 500 £/hodinu, keď nástroj B dosiahne to isté po 200 £/hodinu, ničí kapacitu presne tak, ako zdravotný systém financujúci liek za 40 000 £/QALY vytláča starostlivosť za 13 000 £/QALY. Disciplína sa prenáša priamo:

- Vždy pomenujte komparátor („v porovnaní s čím?“).
- Oceňujte čas inžiniera podľa toho, čo by inak vytvoril, nie iba podľa platu.
- „Ešte nám zostal rozpočet“ berte ako začiatok analýzy, nie jej koniec.

## Úskalia

- **Porovnávanie s ničím.** Správny komparátor je druhé najlepšie využitie peňazí, a tým je zriedka „nerobiť nič“.
- **Predpoklad, že ušetrený čas má nulové náklady príležitosti.** Ušetrený čas je cenný len vtedy, keď sa presunie na niečo hodnotné — pozri [úspory uvoľňujúce a neuvoľňujúce hotovosť](../úspory-uvoľňujúce-a-neuvoľňujúce-hotovosť/).
- **Ignorovanie vytláčania.** „Rozpočet sa roztiahne, aby sa to zmestilo“ takmer nikdy neplatí v národnej zdravotnej službe počas roka.
- **Ignorovanie metódy, ktorá oceňuje vytlačený zdroj.** Konkrétne pre stratenú produktivitu — z choroby, zdravotného postihnutia či odchodu zamestnanca — pozri [prístup ľudského kapitálu a metódu frikčných nákladov](../prístup-ľudského-kapitálu-a-metóda-frikčných-nákladov/), teda verziu tejto myšlienky špecifickú pre náklady produktivity.

## Zdroje

- Claxton K, et al. "Methods for the estimation of the NICE cost effectiveness threshold." Health Technology Assessment 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/opportunity-cost/>
