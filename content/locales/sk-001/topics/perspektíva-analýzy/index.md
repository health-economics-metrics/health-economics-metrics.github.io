# Perspektíva analýzy

Perspektíva určuje, *čie* náklady a prínosy sa v ekonomickej analýze počítajú: platiteľa, poskytovateľa alebo spoločnosti ako celku. Tá istá intervencia môže z jednej perspektívy vyzerať skvelo a z druhej hrozne.

## Prečo na tom záleží

Každé ekonomické hodnotenie musí svoju perspektívu uviesť vopred, pretože od nej závisí, ktoré položky existujú:

- **Perspektíva platiteľa** (napr. objednávateľ NHS, poisťovňa): iba náklady, ktoré platiteľ prepláca.
- **Perspektíva poskytovateľa** (napr. nemocničný trust): vnútorné náklady poskytovania, personál, budovy.
- **Spoločenská perspektíva**: všetko — vrátane času pacienta, cestovania, neformálnej starostlivosti rodiny a strát produktivity zamestnávateľov.

Referenčný prípad NICE používa pre náklady perspektívu **NHS a osobných sociálnych služieb (PSS)**. Druhý americký panel pre nákladovú efektívnosť odporúča vykazovať analýzu zdravotníckeho sektora aj spoločenskú analýzu s „inventárom dopadov“, ktorý vymenúva, čo je zahrnuté.

## Matematika

Žiadny vzorec — pravidlo vymedzenia rozsahu, ktoré sa uplatňuje pred akoukoľvek matematikou:

```
Included cost/benefit categories = f(perspective)
```

Užitočná kontrola: zostavte tabuľku inventára dopadov s jedným riadkom na náklad/prínos a jedným stĺpcom na perspektívu a označte, ktoré bunky sa počítajú.

## Riešený príklad

Aplikácia na kontrolu príznakov odkloní 10 000 návštev všeobecného lekára ročne k samoliečbe.

- **Platiteľ (NHS)**: ušetrí 10 000 × 42 £ za konzultáciu = **420 000 £/rok** — silno pozitívne.
- **Poskytovateľ (ambulancia VL)**: ak sa ambulancie platia kapitáciou, ich príjem sa nemení, ale pracovné zaťaženie klesne — mierne pozitívne.
- **Spoločenská**: pripočítajte ušetrené cestovanie a čakanie pacientov, povedzme 10 000 × 2 hodiny × 15 £/hodinu = 300 000 £ hodnoty času; no odpočítajte ujmu, ak sú 2 % falošne upokojení a prídu neskôr chorejší, pri 200 × 3 000 £ = 600 000 £ dodatočnej liečby. Spoločenský čistý výsledok: 420 000 + 300 000 − 600 000 = **120 000 £/rok** — pozitívny, ale ovládaný predpokladom o bezpečnosti.

Tá istá aplikácia, tri rôzne odpovede. Práve uvedenie perspektívy robí čísla porovnateľnými a poctivými.

## Súvislosť so softvérovým inžinierstvom

Aj návratnosť nástrojov a platforiem má perspektívy:

- **Rozpočet tímu („platiteľ“)**: zmestí sa licenčný poplatok do môjho nákladového strediska?
- **Platformová organizácia („poskytovateľ“)**: celkové náklady vrátane integrácie, podpory a údržby.
- **Spoločnosť („spoločenská“)**: zahrňte dopad na zákazníkov, bezpečnostné externality a čas každého dotknutého tímu.

Nástroj CI, ktorý je pre kupujúci tím lacný, ale prenáša migračnú prácu na 40 ďalších tímov, je softvérová verzia presúvania nákladov — viditeľná len zo širšej perspektívy. Perspektívu uvádzajte v každom obchodnom prípade; recenzenti nemôžu napádať predpoklady, ktoré nevidia.

## Úskalia

- **Tichá výmena perspektívy**: ak počítate spoločenské prínosy, ale len náklady platiteľa, čokoľvek vyzerá nákladovo efektívne.
- **Dvojité započítanie** pri zlučovaní perspektív (napr. ušetrená návšteva u VL započítaná ako úspora platiteľa aj ako ušetrený čas pacienta, hoci údaj platiteľa už zahŕňa čas personálu).
- **Ignorovanie presúvania nákladov**: „úspory“, ktoré len presúvajú náklad na pacientov, opatrovateľov alebo iné oddelenie.

## Zdroje

- Sanders GD, et al. "Recommendations for Conduct, Methodological Practices, and Reporting of Cost-effectiveness Analyses: Second Panel on Cost-Effectiveness in Health and Medicine." JAMA 2016. <https://jamanetwork.com/journals/jama/fullarticle/2552214>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
