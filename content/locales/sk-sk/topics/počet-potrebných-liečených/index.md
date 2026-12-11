# Počet potrebných liečených (NNT)

NNT je počet pacientov, ktorí musia dostať intervenciu, aby z nej za uvedené obdobie mal prospech **jeden** ďalší pacient. Prevádza percentuálne zníženia rizika — ktoré zavádzajú — na jednotky „úsilie na prínos“, o ktorých dokáže uvažovať každý.

## Prečo na tom záleží

„Znižuje infarkty o 25 %!“ znie rozhodne. Ak je východiskové riziko 4 % za 5 rokov, absolútne zníženie je 1 percentuálny bod, takže **100 ľudí musí liek užívať 5 rokov, aby z neho mal prospech 1** — a všetkých 100 znáša náklady a vedľajšie účinky. NNT je protijed na marketing relatívneho rizika, preto ním medicína založená na dôkazoch začína. Statíny v primárnej prevencii: NNT ≈ 50–100 za 5 rokov na jeden odvrátený infarkt. Jeho zrkadlom je **NNH** (počet potrebných na poškodenie), ktorý počíta, koľkí sú liečení na jedného poškodeného.

## Matematika

```
ARR = control event rate − treatment event rate   (absolute risk reduction)
NNT = 1 / ARR

NNH = 1 / (harm rate_treatment − harm rate_control)

Economic bridge:
cost per event prevented = NNT × cost per treatment course
```

Vždy uvádzajte časové obdobie a východiskovú populáciu — bez oboch NNT nič neznamená.

## Riešený príklad

Systém predikcie pádov v nemocnici označí vysoko rizikových pacientov na zásah (senzory na lôžku, prehodnotenie, dohľad). Štúdia: pády so zranením klesnú z 3,2 % na 2,4 % prijatí.

```
ARR = 0.8 percentage points → NNT = 1/0.008 = 125
   (125 patients must get the intervention bundle to prevent 1 injurious fall)

Intervention cost ≈ £40/patient → cost per fall prevented = 125 × 40 = £5,000
Cost of an injurious inpatient fall (extra stay, imaging, litigation) ≈ £12,000
Net: prevention pays ~2.4:1 — and the QALY gain is on top.
```

Všimnite si, ako NNT drží tvrdenie poctivé: „znižuje pády o 25 %“ a „zabráni jednému pádu na 125 liečených pacientov“ sú ten istý výsledok s inou presvedčivosťou.

## Súvislosť so softvérovým inžinierstvom

NNT je správna jednotka pre každú bránu či kontrolu, ktorá pôsobí na mnoho položiek, aby zachytila málo: **„počet PR, ktoré musia prejsť bránou AI revízie, aby sa zachytila jedna chyba smerujúca do produkcie“.** Ak brána prejde 400 PR na jeden skutočný záchyt (NNT = 400) po 4 minútach pozornosti vývojára na každý, jeden záchyt stojí ~27 vývojárskych hodín — a to porovnajte s nákladmi incidentu, ktorému zabráni. NNH zodpovedá falošným poplachom: koľko PR na jeden *falošný* príznak a koľko stojí každý na pozornosti a dôvere? Nástroje typu skríning (lintery, bezpečnostné skenery, detekcia anomálií) by sa mali dodávať s aritmetikou NNT/NNH — pozri [ekonomiku skríningu](../ekonomika-skríningu/), prečo nízka prevalencia robí tieto čísla krutými. [Počet potrebných skrínovaných](../počet-potrebných-skrínovaných/) je obdobné číslo o úroveň vyššie, pre celý program „skrínuj a potom lieč“, nie iba pre liečbu.

## Úskalia

- **Bez časového rámca**: „NNT = 50“ neznamená nič; „NNT = 50 za 5 rokov“ je tvrdenie.
- **Transplantácia východiskového rizika**: NNT vypočítaný vo vysoko rizikovej populácii štúdie sa zrúti v nízkorizikovej populácii nasadenia.
- **Ignorovanie NNH** — brána s NNT 400 a NNH 3 je generátor obťažovania, nie bezpečnostný systém.

## Zdroje

- Laupacis A, Sackett DL, Roberts RS. "An assessment of clinically useful measures of the consequences of treatment." NEJM 1988. <https://pubmed.ncbi.nlm.nih.gov/3374545/>
- TheNNT explained. <https://www.thennt.com/thennt-explained/>
