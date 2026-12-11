# Evaluarea tehnologiilor medicale (HTA)

HTA este procesul formal, instituționalizat, prin care sistemele de sănătate decid dacă o tehnologie — medicament, dispozitiv sau software — merită plătită. Combină dovezile de eficacitate clinică cu evaluarea economică, după o metodologie publicată și obligatorie.

## De ce contează

Dacă vindeți unui serviciu național de sănătate, un organism HTA vă poate decide literalmente accesul pe piață. A cunoaște procesul local înseamnă a vă cunoaște adevăratul reglementator al valorii:

- **NICE (Anglia)**: evaluări statutare conform unui *caz de referință* definit — QALY din [EQ-5D](../eq-5d/), [perspectiva](../perspectiva-analizei/) NHS+PSS, [actualizare](../actualizarea-și-preferința-temporală/) 3,5%, [PSA](../analiza-de-sensibilitate-probabilistică/) obligatorie — judecate față de 20–30 mii £/QALY cu [modificatori de severitate](../deficitul-de-qaly-și-modificatorii-de-severitate/); tehnologii ultraspecializate până la peste 100 mii £ cu ponderare.
- **ICER (SUA, neguvernamental)**: rapoarte de dovezi cu un *reper de preț pentru beneficiul de sănătate* — prețul la care un produs ar fi cost-eficient la 100–150 mii $ per QALY/evLYG — folosit ca pârghie de negociere; plus „alerte de accesibilitate” privind impactul bugetar.
- **Canada (CADTH → CDA-AMC)**: revizuiri de rambursare la ≈50 mii CAD$/QALY; istoric a cerut reduceri de preț în ~95% din dosare.

## Matematica

Puterea HTA nu este o formulă, ci o **metodă impusă**: fiecare dosar calculează același [ICER](../raportul-incremental-cost-eficacitate/) conform acelorași reguli ale cazului de referință, astfel că rezultatele sunt comparabile între produse și ani. Cazul de referință specifică măsura rezultatului, instrumentul de utilitate, perspectiva, alegerea comparatorului, rata de actualizare, orizontul de timp și analiza de incertitudine — eliminând orice grad de libertate pe care un sponsor l-ar putea manipula.

## Exemplu lucrat

O terapeutică digitală se depune pentru o evaluare în stil NICE:

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

Analiza preferată de sponsor arăta 9.000 £/QALY; cazul de referință a împins-o la 15.000 £ impunând comparatorul onest. Acea diferență este *motivul* pentru care există cazurile de referință.

## Legătura cu ingineria software

Artefactul transferabil este **cazul de referință intern**: o singură metodă impusă pentru toate studiile de caz pentru instrumente/platforme — comparator declarat, costuri unitare standard (vedeți [tariful național și costurile unitare](../tariful-național-și-costurile-unitare/) pentru tipar), rată de actualizare fixă, analiză de sensibilitate obligatorie, șablon standard. Un „dosar AMCP pentru instrumente” depus la un consiliu de platformă face propunerile comparabile și manipularea vizibilă, exact cum face HTA pentru medicamente. Începeți mai mic decât NICE: un șablon de două pagini plus o carte de prețuri publicată bate lipsa totală a unui standard.

Pentru modul în care un model HTA pe mai multe cicluri este efectiv simulat cohortă cu cohortă, vedeți [simularea cohortei Markov](../simularea-cohortei-markov/).

## Capcane

- **Tratarea HTA ca formalitate după autorizarea de reglementare** — autorizarea CE/UKCA/FDA spune că un produs este sigur; HTA decide dacă *merită cumpărat*. Alt obstacol, alte dovezi.
- **Construirea modelului economic după studiu** — generarea dovezilor trebuie proiectată pornind invers de la cerințele cazului de referință.
- **Ignorarea diferențelor de jurisdicție**: un ICER finanțabil în SUA la 120 mii $/QALY pică la NICE la 30 mii £; planificați dovezile și prețul pe fiecare piață.

## Surse

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
