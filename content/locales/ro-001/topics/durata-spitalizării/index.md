# Durata spitalizării (LOS)

Durata spitalizării este numărul de zile de la internare la externare — metrica de bază a eficienței fluxului în îngrijirea cu internare. Mediile acute din Marea Britanie sunt de circa 4–5 zile; fiecare zi în plus consumă un pat rar și expune pacientul la riscuri dobândite în spital.

## De ce contează

LOS determină aproape totul în economia spitalelor acute: capacitatea de paturi, debitul electiv, fluxul de urgență, personalul. Reducerea LOS mediu chiar cu fracțiuni de zi la scară eliberează o capacitate enormă (vedeți [zilele-pat economisite](../zile-pat-economisite/)). LOS este și un semnal de calitate în ambele sensuri — prea lung sugerează eșec de proces (diagnostice întârziate, documente de externare, așteptări pentru îngrijire socială); prea scurt poate însemna externare prematură, care apare mai târziu ca [reinternări](../rata-reinternărilor/).

## Matematica

```
LOS (per spell)  = discharge date − admission date
Average LOS      = occupied bed days / discharges (report mean AND median;
                   LOS is heavily right-skewed by long-stay outliers)

Comparisons require case-mix adjustment (age, diagnosis, acuity),
or you are measuring who the hospital admits, not how it performs.
```

Legea lui Little leagă variabilele de flux: `beds occupied = admission rate × average LOS` — aceeași lege care guvernează cozile din software (vedeți [metricile de flux](../metricile-de-flux/)).

## Exemplu lucrat

Un trust internează 40 de pacienți medicali de urgență/zi cu LOS mediu de 6,0 zile: 240 de paturi ocupate permanent (40 × 6). Software-ul de coordonare a externărilor (urmărirea sarcinilor, automatizarea medicamentelor de externare din farmacie, rezervarea transportului) taie în medie 0,4 zile din coada non-clinică a șederilor.

```
Beds needed = 40 × 5.6 = 224 → 16 beds freed continuously
            = 16 × 365 = 5,840 bed days/year
```

Evaluați cele 5.840 de zile-pat după mecanism (reocupare/închidere/rezervă) conform [zilelor-pat economisite](../zile-pat-economisite/). Observați ce s-a mișcat: nu medicina, ci *așteptarea* — pacientul era apt medical; sistemul încă făcea hârtii. Aceasta este o problemă de cozi, iar software-ul se pricepe la probleme de cozi.

## Legătura cu ingineria software

LOS este timpul de ciclu al spitalului, iar manualul de îmbunătățire este identic cu cel pentru fluxul de livrare: instrumentați etapele (internare → tratament → apt medical → efectiv externat), găsiți unde se adună timpul (la predări), eliminați stările de așteptare în loc să adăugați capacitate. Grupul „apt medical pentru externare, dar încă ocupă un pat” este versiunea spitalicească a unui PR aprobat, dar neîmbinat. Oportunități software directe: orchestrarea sarcinilor de externare, timpul de răspuns al diagnosticelor, prescrierea electronică a medicamentelor de externare, integrarea trimiterilor către îngrijirea socială.

## Capcane

- **Raportare doar a mediei** — valorile extreme domină; o medie în scădere poate ascunde o coadă de șederi lungi în creștere.
- **Fără ajustare pentru structura cazurilor** în afirmațiile înainte/după: pragurile de internare se schimbă sezonier și pe termen lung.
- **Reducere de LOS care reapare ca reinternare** — asociați întotdeauna afirmațiile LOS cu date de reinternare la 30 de zile.

## Surse

- OECD, length of hospital stay indicator. <https://www.oecd.org/en/data/indicators/length-of-hospital-stay.html>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
