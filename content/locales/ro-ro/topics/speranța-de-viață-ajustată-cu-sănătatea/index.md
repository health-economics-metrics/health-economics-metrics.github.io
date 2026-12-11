# Speranța de viață ajustată cu sănătatea (HALE)

HALE este un rezumat la nivel de populație: numărul de ani pe care o persoană se poate aștepta să îi trăiască *în sănătate deplină*, scăzând anii petrecuți în boală sau dizabilitate. HALE global la naștere era de circa 61,9 ani față de o speranță de viață de 73,3 (OMS, date din 2019) — omenirea își trăiește în medie ultimul deceniu cu o sănătate mai puțin decât deplină.

## De ce contează

HALE este metrica-far a politicii de sănătate naționale și globale — numărătorul țintelor de „îmbătrânire sănătoasă”, iar diferența pe care o scoate la iveală (speranța de viață minus HALE) este povara pe care prevenția, intervenția timpurie și managementul bolilor cronice își propun să o închidă. Strategiile de sănătate digitală la nivel de minister se justifică în termeni HALE; un portofoliu de aplicații, servicii de screening și programe de monitorizare se adună în cele din urmă aici.

## Matematica

Calculul standard este **metoda Sullivan**:

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

Intrări: un tabel de mortalitate standard plus prevalența și ponderile de dizabilitate pentru stările de sănătate (din datele Povara Globală a Bolii). HALE se leagă de [DALY](../anul-de-viață-ajustat-cu-dizabilitatea/) — povara DALY a populației și diferența HALE sunt două perspective asupra aceleiași sănătăți pierdute.

## Exemplu lucrat

Un program digital național pentru hipertensiune: 500.000 de înscriși, controlul mediu al tensiunii se îmbunătățește suficient pentru a reduce incidența accidentului vascular cerebral cu 0,2 puncte procentuale/an. Modelat pe durata de viață a cohortei, accidentele evitate economisesc 15.000 de ani ponderați cu dizabilitatea (YLD la pondere 0,32 plus YLL din accidente fatale).

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

Unsprezece zile pare puțin — dar la scară de populație așa se mișcă de fapt metricile naționale: ministerele cumpără milioane de câștiguri minuscule per persoană. Aritmetica arată și de ce **acoperirea domină**: o intervenție de două ori mai eficientă, cu o zecime din înscrieri, mișcă HALE de cinci ori mai puțin. Vedeți [acoperire și echitate](../acoperire-și-echitate/).

## Legătura cu ingineria software

HALE este un tipar de metrică pentru sănătatea flotei: **durata de viață așteptată a serviciului × proporția din ea petrecută sănătos**. O echipă de platformă poate calcula „speranța de viață sănătoasă a serviciilor” pentru tot parcul — anii de funcționare așteptați ai unui serviciu, diminuați cu timpul petrecut în stări degradate, depreciate sau de incident (ponderi din deficitul față de SLO). Aceasta reîncadrează fiabilitatea de la disponibilitate punctuală la sănătatea pe întreaga durată de viață și îndreaptă remedierea către sistemele care trag în jos HALE-ul parcului.

## Capcane

- **HALE se mișcă lent și din multe cauze** — nicio intervenție singulară nu „mișcă HALE” măsurabil; revendicați contribuția modelată, nu statistica națională.
- **Datele de prevalență întârzie** cu ani; câștigurile recente nu vor apărea în HALE oficial.
- **Compararea HALE între țări** cu măsurare diferită a stărilor de sănătate este înșelătoare; folosiți-l longitudinal în același sistem.

## Surse

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
