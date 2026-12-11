# Perspectiva analizei

Perspectiva definește ale cui costuri și beneficii *contează* într-o analiză economică: ale plătitorului, ale furnizorului sau ale societății în ansamblu. Aceeași intervenție poate arăta strălucit dintr-o perspectivă și dezastruos din alta.

## De ce contează

Orice evaluare economică trebuie să își declare perspectiva de la început, deoarece perspectiva determină ce rânduri de cheltuieli există:

- **Perspectiva plătitorului** (de ex. comisionar NHS, asigurător): doar costurile rambursate de plătitor.
- **Perspectiva furnizorului** (de ex. un trust spitalicesc): costuri interne de livrare, personal, clădiri.
- **Perspectiva societală**: totul — inclusiv timpul pacientului, deplasările, îngrijirea informală oferită de familie și pierderile de productivitate ale angajatorilor.

Cazul de referință NICE folosește pentru costuri perspectiva **NHS și a serviciilor sociale personale (PSS)**. Al doilea Panel american pentru cost-eficacitate recomandă raportarea atât a unei analize din sectorul sănătății, cât și a uneia societale, cu un „inventar de impact” care enumeră ce este inclus.

## Matematica

Nu există formulă — o regulă de delimitare aplicată înaintea oricărei matematici:

```
Included cost/benefit categories = f(perspective)
```

O verificare utilă: construiți un tabel de inventar al impactului cu un rând pentru fiecare cost/beneficiu și o coloană pentru fiecare perspectivă și marcați ce celule contează.

## Exemplu lucrat

O aplicație de verificare a simptomelor redirecționează 10.000 de vizite anuale la medicul de familie către autoîngrijire.

- **Plătitorul (NHS)**: economisește 10.000 × 42 £ per consultație = **420.000 £/an** — puternic pozitiv.
- **Furnizorul (cabinetul de medicină de familie)**: dacă cabinetele sunt plătite prin capitație, venitul lor este neschimbat, dar volumul de muncă scade — ușor pozitiv.
- **Societal**: adăugați timpul de deplasare și așteptare economisit de pacienți, să zicem 10.000 × 2 ore × 15 £/oră = 300.000 £ valoare a timpului; dar scădeți dauna dacă 2% sunt liniștiți în mod fals și se prezintă mai târziu, mai bolnavi, la 200 × 3.000 £ = 600.000 £ de tratament suplimentar. Net societal: 420.000 + 300.000 − 600.000 = **120.000 £/an** — pozitiv, dar dominat de ipoteza privind siguranța.

Aceeași aplicație, trei răspunsuri diferite. Declararea perspectivei este ceea ce face cifrele comparabile și oneste.

## Legătura cu ingineria software

Și rentabilitatea instrumentelor și platformelor are perspective:

- **Bugetul echipei („plătitor”)**: încape taxa de licență în centrul meu de cost?
- **Organizația de platformă („furnizor”)**: costul total, inclusiv integrarea, asistența și întreținerea.
- **Compania („societal”)**: includeți impactul asupra clienților, externalitățile de securitate și timpul fiecărei echipe afectate.

Un instrument CI ieftin pentru echipa care îl cumpără, dar care împinge munca de migrare asupra altor 40 de echipe este versiunea software a transferului de costuri — vizibil doar din perspectiva mai largă. Declarați perspectiva în fiecare studiu de caz; evaluatorii nu pot contesta ipoteze pe care nu le văd.

## Capcane

- **Schimbarea tacită a perspectivei**: dacă numărați beneficiile societale, dar numai costurile plătitorului, orice pare cost-eficient.
- **Dubla numărare** când perspectivele sunt combinate (de ex. o consultație economisită numărată și ca economie a plătitorului, și ca timp economisit al pacientului, deși cifra plătitorului include deja timpul personalului).
- **Ignorarea transferului de costuri**: „economii” care doar mută costul către pacienți, îngrijitori sau alt departament.

## Surse

- Sanders GD, et al. "Recommendations for Conduct, Methodological Practices, and Reporting of Cost-effectiveness Analyses: Second Panel on Cost-Effectiveness in Health and Medicine." JAMA 2016. <https://jamanetwork.com/journals/jama/fullarticle/2552214>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
