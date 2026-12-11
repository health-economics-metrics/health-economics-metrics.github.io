# Rentabilitatea investiției (ROI)

ROI este raportul dintre câștigul net și banii investiți. Este metrica pe care ingineria și finanțele o împart deja — economia sănătății adaugă disciplina care face o afirmație de ROI să reziste la examinare: perspectivă, comparator, orizont și categorii de beneficii declarate.

## De ce contează

ROI este lingua franca a deținătorilor de bugete, iar sănătatea publică o folosește și ea: cunoscuta sinteză a lui Masters et al. a găsit un **ROI median de 14,3:1** pentru intervențiile de sănătate publică (fiecare 1 £ returnează ~14 £ economiei și sistemului de sănătate în ansamblu) — un număr folosit pe scară largă în favoarea cheltuielilor pentru prevenție. Dar acel 14:1 este o cifră *societală, pe orizont lung*; ROI-ul directorului financiar al unui spital este din perspectiva plătitorului și pe 1–3 ani. Majoritatea certurilor despre ROI sunt de fapt certuri despre perspective nedeclarate.

## Matematica

```
ROI = (Benefits − Costs) / Costs      (often × 100%)

Payback period = Costs / annual net benefit
```

O afirmație ROI este incomplet specificată fără patru declarații:

1. **Perspectiva** — ale cui beneficii contează? (vedeți [perspectiva analizei](../perspectiva-analizei/))
2. **Comparatorul** — față de ce alternativă? (vedeți [costul de oportunitate](../costul-de-oportunitate/))
3. **Orizontul** — pe cât timp și [actualizat](../actualizarea-și-preferința-temporală/)?
4. **Clasa de beneficiu** — eliberare de numerar, capacitate sau calitativ? (vedeți [numerar eliberat vs neeliberat](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/))

## Exemplu lucrat

Sistem de planificare electronică a turelor, cost 500.000 £ pe 3 ani.

```
Cash-releasing:  agency shift reduction        £450,000
Capacity:        ward-manager admin time freed £600,000 (valued, not banked)
Qualitative:     staff satisfaction, safety    not monetized

Strict financial ROI  = (450,000 − 500,000)/500,000 = −10%
Economic ROI          = (1,050,000 − 500,000)/500,000 = +110%
```

Ambele numere sunt adevărate. Un furnizor care îi citează unui director financiar „ROI +110%”, când acesta poate încasa doar 450 mii £, își va pierde credibilitatea; prezentarea ambelor, etichetate, o câștigă. Aceeași separare îl protejează pe susținătorul intern când finanțele auditează beneficiile doi ani mai târziu.

## Legătura cu ingineria software

Orice propunere de instrumente are un diapozitiv de ROI; aproape niciuna nu declară cei patru parametri. Cea mai frecventă eșuare este amestecarea categoriilor: câștiguri de capacitate (minute de dezvoltator) prezentate ca rentabilitate financiară. Structurați ROI-ul pentru AI/platformă ca în exemplul de mai sus — linie de numerar, linie de capacitate, linie calitativă — și adăugați [analiză de sensibilitate](../analiza-de-sensibilitate/) pe numerele nesigure. Pentru verificarea realității P&amp;L privind ROI-ul AI în mod specific, vedeți [rentabilitatea investiției în AI](../rentabilitatea-investiției-în-ai/).

## Capcane

- **Spălarea perspectivei**: beneficii societale pe un deceniu citate unui deținător de buget cu un orizont de 12 luni.
- **Brut în loc de net**: „returnează 3 mil. £” la o cheltuială de 2 mil. £ înseamnă ROI 50%, nu 300%.
- **Maximizarea raportului**: numitorii minusculi produc ROI spectaculoase pentru investiții neînsemnate; ierarhizați portofoliile după NPV sau [beneficiul monetar net](../beneficiul-monetar-net/), folosiți ROI doar ca filtru.
- **Fără audit al beneficiilor**: un ROI prognozat fără urmărirea [realizării beneficiilor](../realizarea-beneficiilor/) este o promisiune, nu un rezultat.

## Surse

- Masters R, et al. "Return on investment of public health interventions: a systematic review." J Epidemiol Community Health 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
- HM Treasury Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
