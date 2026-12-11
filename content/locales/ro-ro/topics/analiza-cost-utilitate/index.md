# Analiza cost-utilitate (CUA)

CUA este analiza cost-eficacitate cu un **rezultat generic, ponderat după preferințe** — aproape întotdeauna [QALY](../anul-de-viață-ajustat-cu-calitatea/) (sau [DALY](../anul-de-viață-ajustat-cu-dizabilitatea/) evitat). Deoarece unitatea de rezultat este universală, CUA poate compara intervenții pentru boli complet diferite.

## De ce contează

Un serviciu național de sănătate trebuie să aleagă dintr-un singur buget între un medicament oncologic, o aplicație de sănătate mintală și un robot chirurgical. Unitățile naturale nu le pot compara; QALY pot. CUA este deci metoda din cazul de referință la NICE și la majoritatea organismelor de evaluare: rezultatul ei — cost per QALY, judecat față de un [prag](../pragurile-disponibilității-de-a-plăti/) — este cel mai apropiat lucru de un curs de schimb universal pe care îl are politica de sănătate. Dacă vreți ca software-ul vostru să fie finanțat *în locul altui lucru*, CUA este arena.

## Matematica

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

Utilități din instrumente validate ([EQ-5D](../eq-5d/)); costurile și QALY sunt ambele [actualizate](../actualizarea-și-preferința-temporală/) cu 3,5% (cazul de referință NICE); incertitudinea prin [PSA](../analiza-de-sensibilitate-probabilistică/).

## Exemplu lucrat

O aplicație CBT pentru anxietate moderată față de lista de așteptare pentru terapie față în față, per pacient:

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 și ΔE > 0: aplicația **domină** — mai bună și mai ieftină, fără nevoie de raport. Dacă ipoteza privind înlocuirea terapiei ar fi fost doar de 10%, ΔC = 250 − 170 = +80 £, iar ICUR = 80 / 0,04 = **2.000 £/QALY** — încă mult sub 20.000 £. Cazul rezistă chiar cu ipoteza cheie tăiată drastic: așa arată o CUA robustă (iar [diagrama tornado](../analiza-de-sensibilitate/) o dovedește).

## Legătura cu ingineria software

Ideea profundă a CUA — *o singură unitate compusă, ponderată după preferințe, pentru a compara lucruri diferite* — este tiparul pentru compararea investițiilor de inginerie diferite (securitate față de experiența dezvoltatorului față de fiabilitate). Opțiunile oneste sunt fie o unitate compusă justificabilă (rar), fie un [tabel explicit cost-consecințe](../analiza-cost-consecințe/) (de obicei). Ceea ce CUA ne avertizează să evităm este compusul fals: un „scor de impact” ponderat, ale cărui ponderi au fost ajustate ulterior ca opțiunea preferată să câștige. Economia sănătății a petrecut decenii standardizând elicitarea utilității tocmai pentru ca ponderile să preceadă comparația.

## Capcane

- **Câștiguri de utilitate sub sensibilitatea instrumentului** (vedeți diferența minimă importantă clinic în [rezultatele raportate de pacient](../rezultate-raportate-de-pacient/)) — un ΔE minuscul înmulțit cu populații mari este un truc clasic de spălare.
- **Omiterea înlocuirii îngrijirii comparatorului** — cel mai mare termen de cost pentru produsele digitale este adesea ceea ce înlocuiesc.
- **Transformarea scorurilor fără preferințe în utilități** cu punți de conversie nevalidate.

## Surse

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
