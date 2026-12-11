# Evaluarea reglementară a AI

Cadrele de reglementare care guvernează AI în sănătate — regimul FDA pentru software ca dispozitiv medical (SaMD) cu **planuri predeterminate de control al schimbărilor (PCCP)** și programele de evaluare în lumea reală precum NHS AI in Health and Care Award — și ce costă și permit din punct de vedere economic.

## De ce contează

Reglementarea determină atât **costul în dovezi al intrării pe piață**, cât și **costul fiecărei actualizări ulterioare a modelului** — pentru produsele AI, al doilea contează adesea mai mult. Modul tradițional al FDA (blocați modelul; reautorizați pentru schimbări) făcea îmbunătățirea continuă brutal de scumpă. **Ghidul PCCP (finalizat în decembrie 2024)** a schimbat economia: un producător poate pre-autoriza actualizări viitoare *specificate* ale modelului — o descriere a modificărilor planificate, un protocol de modificare (cum va fi validată fiecare) și o evaluare a impactului —, astfel încât îmbunătățirile aprobate pot fi livrate fără un dosar nou. Peste 1.000 de dispozitive cu AI au autorizare FDA; FDA analizează acum și monitorizarea performanței în lumea reală (metrici prestabilite: rate de bază FP/FN, deriva calibrării, indicatori de schimbare de domeniu).

## Matematica

PCCP este economia [timpului de livrare DORA](../metricile-dora/) aplicată modelelor reglementate:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

Pentru tiparul NHS AI Award, setul de metrici este mai larg decât acuratețea: evaluări independente în lumea reală apreciază performanța clinică, efectele asupra fluxului de lucru/implementării și impactul economic — întregul parcurs [eficacitate → eficiență în practică → cost-eficacitate](../productivitatea-dezvoltatorilor-cu-ai/) instituționalizat.

## Exemplu lucrat

Un furnizor de AI pentru radiologie planifică îmbunătățiri trimestriale ale modelului pe 3 ani (12 actualizări):

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP este recunoașterea de către reglementare a faptului că **frecvența lansărilor are valoare clinică** — lanțul cauzal central al depozitului, aprobat de un reglementator.

## Legătura cu ingineria software

A construi bine PCCP este o problemă de software: suite de evaluare prestabilite, seturi de date versionate, fluxuri automate de validare, monitorizare a derivei — ruda reglementată a livrării continue, unde „poarta de lansare” este un protocol validat în locul unei revizuiri de cod. Echipele cu infrastructură matură de evaluare ([metricile de calitate AI](../metricile-de-calitate-ai/)) obțin PCCP ieftin; echipele fără ea descoperă că constrângerea de reglementare este de fapt o constrângere de maturitate inginerească. Pentru produsele care intră în NHS, stiva paralelă este DTAC (siguranță clinică, protecția datelor, interoperabilitate) plus nivelurile de dovezi [NICE ESF](../cadrul-nice-de-standarde-de-dovezi/) — bugetați-le pe toate drept [TCO](../costul-total-de-proprietate/) al intrării pe piață.

## Capcane

- **Visul extinderii domeniului PCCP**: doar tipurile de modificări *specificate* sunt pre-autorizate; schimbările de arhitectură sau noile utilizări prevăzute cer în continuare revizuire completă.
- **Derivă în lumea reală nemonitorizată**: autorizarea la performanța de la lansare + deriva tăcută a populației = un produs care performează în afara limitelor autorizate; monitorizarea este atât o așteptare de reglementare, cât și autoapărare.
- **Confundarea autorizării cu valoarea**: autorizarea FDA/UKCA ≠ că cineva va plăti — acesta este obstacolul [HTA](../evaluarea-tehnologiilor-medicale/), parcurs separat.

## Surse

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
