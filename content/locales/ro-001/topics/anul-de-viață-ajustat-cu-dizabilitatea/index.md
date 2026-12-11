# Anul de viață ajustat cu dizabilitatea (DALY)

Un DALY este un an pierdut de viață sănătoasă — oglinda, de partea poverii, a [QALY](../anul-de-viață-ajustat-cu-calitatea/). Unde QALY numără sănătatea *câștigată*, DALY numără sănătatea *pierdută* din cauza bolii; intervențiile sunt evaluate prin DALY **evitați**.

## De ce contează

DALY este standardul sănătății globale (OMS, studiul Povara Globală a Bolii și majoritatea ministerelor sănătății din țările cu venituri mici și medii planifică în DALY). Dacă software-ul vostru vizează sisteme de sănătate internaționale, donatori sau programe aliniate OMS, limbajul valorii este DALY evitați, nu QALY câștigați. Reperul istoric WHO-CHOICE: o intervenție care evită un DALY pentru mai puțin de 1× PIB pe cap de locuitor este „foarte cost-eficientă”, 1–3× PIB pe cap de locuitor „cost-eficientă” (OMS descurajează acum folosirea rigidă a acestor intervale, dar ele rămân omniprezente în practică).

## Matematica

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## Exemplu lucrat

O platformă de memento-uri de screening dintr-o regiune crește depistarea timpurie a unei boli. Anual previne 10 decese premature (fiecare pierzând 20 de ani față de speranța de viață standard) și previne ca 200 de persoane să trăiască un an cu o afecțiune a cărei pondere de dizabilitate este 0,2.

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

Dacă platforma costă 600.000 $/an, costul per DALY evitat este 600.000 / 240 = **2.500 $**. Într-o țară cu PIB pe cap de locuitor de 8.000 $, aceasta este mult sub reperul de 1× PIB — „foarte cost-eficientă” în termeni WHO-CHOICE.

## Legătura cu ingineria software

- Sănătatea digitală destinată finanțatorilor globali (Gavi, Fondul Global, programe naționale) ar trebui să exprime impactul ca **cost per DALY evitat** — este metrica în care gândesc deja evaluatorii de granturi.
- DALY este și un șablon util de *contabilitate a poverii* pentru inginerie: incidentele, build-urile instabile și fricțiunea din sistemele vechi sunt „ani trăiți cu dizabilitate” pentru o bază de cod — un inventar al poverii ponderat cu munca repetitivă arată unde remedierea cumpără cei mai mulți „ani de inginerie sănătoasă”, la fel cum tabelele de povară GBD orientează cheltuielile de sănătate.

## Capcane

- **QALY câștigați ≠ DALY evitați numeric** — ponderi diferite, tabele de mortalitate diferite, convenții diferite (DALY au folosit istoric ponderarea pe vârstă și actualizarea în interiorul măsurii). Nu convertiți cu ușurință.
- **Folosirea pragurilor multiplu de PIB ca ștampilă** — OMS însăși avertizează că ignoră bugetele și costul de oportunitate; vedeți [pragurile disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/).
- **Revendicarea de DALY la scara populației din eficacitatea per utilizator** fără a înmulți prin adoptare și aderență — vedeți [acoperire și echitate](../acoperire-și-echitate/).

## Surse

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
