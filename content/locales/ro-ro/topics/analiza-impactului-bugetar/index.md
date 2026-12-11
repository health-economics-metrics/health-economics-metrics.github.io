# Analiza impactului bugetar (BIA)

BIA estimează ce face adoptarea unei intervenții cu **bugetul** unui anumit plătitor în următorii 1–5 ani. Răspunde la *accesibilitatea financiară*; cost-eficacitatea răspunde la *valoare*. O tehnologie poate avea o valoare excelentă și totuși să nu fie accesibilă — sau poate fi accesibilă și cu valoare slabă. Evaluările serioase le cer pe amândouă.

## De ce contează

Întrebarea directorului financiar nu este niciodată „care este ICER-ul?” — este „ce face aceasta cu bugetul de anul viitor?”. Ghidul de bune practici ISPOR (standardul domeniului) specifică: perspectiva proprie a plătitorului, un orizont de 1–5 ani, fluxuri de numerar anuale *neactualizate*, curbe de adoptare realiste și incertitudine prin scenarii (nu probabilistică). NICE cere informații despre impactul bugetar alături de cost-eficacitate; un produs cu un impact bugetar național de peste ~20 mil. £/an în Anglia declanșează negocierea comercială indiferent de ICER.

## Matematica

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

Alegeri de modelare cheie: creșterea populației eligibile, curba de adoptare (adoptarea nu este niciodată instantanee), ce înlocuiește noua opțiune și ce cerere *induce* (acces mai ușor → mai mulți utilizatori).

## Exemplu lucrat

Un plătitor care acoperă 2 milioane de oameni analizează o terapeutică digitală de 300 £/pacient/an; 1,5% dintre membri sunt eligibili (30.000); adoptare 20% → 40% → 60% pe 3 ani; fiecare utilizator înlocuiește 120 £/an de alte îngrijiri.

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

Chiar dacă ICER-ul produsului este un strălucit 8.000 £/QALY, plătitorul trebuie să găsească 3,24 mil. £ de *bani noi* până în anul 3 — cele 120 £ înlocuite sunt răsfirate pe alte linii bugetare și nu vor fi eliberate ca numerar (vedeți [numerar eliberat vs neeliberat](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/)). De aceea valoarea pe unitate și accesibilitatea sunt obstacole separate.

## Legătura cu ingineria software

BIA este exact completarea orientată către directorul financiar a unei afirmații de ROI per licență: „este cost-eficient per dezvoltator, dar ne permitem lansarea la nivel de organizație în acest an fiscal?”. Modelați nivelurile de licență, o curbă de adoptare în S, cheltuiala cu instrumente înlocuită care se eliberează în numerar doar când contractele vechi se încheie efectiv și utilizarea indusă (CI mai ieftin → mai mult CI). Prezentarea unui tabel de impact bugetar pe 3 ani alături de ROI face o propunere de instrumente de întreprindere credibilă pentru finanțe. Împărțirea unui total publicat de impact bugetar pe locații, cohorte sau ani financiari — cu părțile reconciliate exact la cifra publicată — este tocmai [alocarea costurilor la cent](../alocarea-costurilor-la-cent/); însumarea numeroaselor linii care alimentează totalul este [agregarea de costuri sigură pentru valute](../agregarea-de-costuri-sigură-pentru-valute/).

## Capcane

- **Fantezia adoptării instantanee**: impactul din anul 1 calculat la adoptarea de regim stabil.
- **Numărarea costului înlocuit drept numerar** când este capacitate difuză.
- **Ignorarea cererii induse** — îmbunătățirile accesului cresc utilizarea din populația eligibilă.
- **Confundarea orizonturilor/actualizării BIA și CEA**: BIA are prin design orizont scurt, neactualizat, specific plătitorului.

## Surse

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
