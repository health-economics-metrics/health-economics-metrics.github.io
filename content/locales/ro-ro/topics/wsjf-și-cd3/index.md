# WSJF și CD3

CD3 (costul întârzierii împărțit la durată) și WSJF (cea mai scurtă lucrare ponderată întâi) sunt reguli de prioritizare care programează munca după **densitatea de valoare**: cât cost al întârzierii este eliminat pe unitatea de capacitate rară consumată. Sub o capacitate comună și fixă, ordinea CD3 descrescător este secvența matematic optimă pentru minimizarea costului total al întârzierii.

## De ce contează

Orice backlog este o problemă de raționalizare: multe elemente valoroase, o singură conductă. Economia sănătății a rezolvat aceeași problemă pentru bugetele de sănătate cu clasamente de cost-eficacitate — ordonați intervențiile după sănătatea câștigată per liră și finanțați în josul listei până la epuizarea bugetului. CD3 este logica identică pentru capacitatea de livrare: beneficiu pe unitatea de *resursă constrânsă*, finanțat în ordinea clasamentului. A nimeri ordinea înseamnă bani gratis — aceeași muncă, aceeași capacitate, cost total al întârzierii mai mic.

## Matematica

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

CD3 cu bani reali ([costul întârzierii](../costul-întârzierii/)) este strict mai puternic decât punctele fără unitate ale WSJF — WSJF este pentru CD3 ce este scorarea multicriterială pentru [analiza cost-utilitate](../analiza-cost-utilitate/) completă: utilizabilă când monetizarea este impracticabilă, manipulabilă când scorurile nu au ancoră.

## Exemplu lucrat

Trei funcționalități, o echipă:

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

Ordinea CD3: B, C, A. Comparați costul total al întârzierii cu „cel mai mare CoD întâi” (A, B, C):

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

Aceleași funcționalități, aceeași echipă — doar secvențierea economisește 80.000 £. Intuiția: elementele mici și urgente merg primele pentru că își eliberează ieftin costul întârzierii; elementul mare pierde puțin așteptând scurt.

## Legătura cu ingineria software

Pentru portofoliile de software din sănătate, exprimați CoD în unitățile pe care le predă acest depozit: QALY/săptămână × prag + £ operațional/săptămână, iar backlogul devine direct comensurabil cu modul în care sistemul de sănătate ierarhizează tot ce mai cumpără. Două note practice: (1) durata înseamnă *timp calendaristic în care se ocupă constrângerea*, nu efort — un element de 2 săptămâni calendaristice care cere 2 zile din echipa-blocaj este mai ieftin decât pare (vedeți [optimizarea resurselor din aval](../optimizarea-resurselor-din-aval/)); (2) spitalele aplică implicit aceeași regulă când ordonează listele de operații după debit ponderat cu urgența — categoriile de prioritate clinică sunt CD3 ponderat cu severitatea (vedeți [deficitul de QALY și modificatorii de severitate](../deficitul-de-qaly-și-modificatorii-de-severitate/)).

## Capcane

- **Teatrul scorurilor WSJF**: dezbaterile Fibonacci fără unitate converg spre cine argumentează cel mai tare; ancorați cel puțin elementele din vârful backlogului în CoD real.
- **Manipularea duratei**: spargerea elementelor pentru a umfla rangul CD3 — în regulă când bucățile livrează valoare independent, fraudă când nu.
- **Ignorarea profilurilor de urgență**: CoD cu formă de termen limită (date de reglementare) rupe ipoteza de rată constantă; programați-le după fezabilitatea datei, apoi aplicați CD3 restului.
- **Reordonare continuă**: CD3 este pentru decizii de secvențiere la momentul angajării, nu pentru reamestecarea zilnică a muncii în curs (vedeți [metricile de flux](../metricile-de-flux/) despre WIP).

## Surse

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
