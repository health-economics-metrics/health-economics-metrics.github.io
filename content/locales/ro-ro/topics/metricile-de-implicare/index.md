# Metricile de implicare

Metricile de implicare măsoară cât folosesc de fapt utilizatorii o aplicație de sănătate: stickiness DAU/MAU, frecvența și durata sesiunilor, utilizarea funcțiilor. În sănătatea digitală, implicarea nu este vanitate — este **doza**: expunerea prin care trebuie să treacă orice efect clinic.

## De ce contează

Un medicament care rămâne în flacon nu vindecă pe nimeni; o aplicație neinstalată sau nedeschisă este același mod de eșec. Orice afirmație de economie a sănătății pentru un produs de sănătate pentru consumatori se înmulțește prin implicare — eficacitatea arătată în studii a fost măsurată la un anumit nivel de utilizare, iar valoarea în lumea reală crește pe măsură ce utilizarea din implementare se apropie de acel nivel. Repere standard pentru produse: DAU/MAU de circa **20% este considerat sănătos** pentru aplicațiile mobile în general, peste 25% excepțional; aplicațiile de sănătate sunt adesea mai jos.

## Matematica

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## Exemplu lucrat

Studiul pivot al unei aplicații pentru tensiune a arătat o reducere sistolică de 6 mmHg la utilizatorii care înregistrează ≥4 citiri/săptămână. În implementare, la 50.000 de utilizatori înregistrați:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

Această înmulțire — prin pâlnia de implicare până la doza efectivă — este cel mai frecvent loc în care se umflă economia sănătății digitale.

## Legătura cu ingineria software

Inginerii dețin pâlnia de implicare, ceea ce îi face proprietarii unei variabile *clinice*: fricțiunea la înscriere, strategia de notificări, timpul de încărcare și reziliența offline mișcă toate doza livrată. Două implicații de design: instrumentați **acțiunea semnificativă clinic** (citiri înregistrate, lecții parcurse), nu deschiderile — un DAU construit pe sesiuni de la o notificare închisă este fraudă de doză; și tratați țintele de implicare drept ținte de *suficiență*, nu de maximizare — o aplicație care își atinge rezultatul în 5 minute/săptămână și nu stă în cale este ideală clinic și „slabă” ca metrică (vedeți implicarea eficace în [aderență și persistență](../aderență-și-persistență/)). Evaluați însăși munca de implicare prin modelul efectului asupra populației de mai sus: un câștig de 2 puncte în ponderea celor cu doza efectivă este o linie QALY cuantificabilă.

## Capcane

- **Implicarea ca rezultat**: utilizarea este un mijloc; rezultatul este [PROM](../rezultate-raportate-de-pacient/) sau obiectivul clinic.
- **Medii peste utilizare bimodală**: populațiile aplicațiilor de sănătate se împart în utilizatori devotați și fantome; mediile nu descriu pe nimeni — analizați pe cohorte.
- **Umflarea dozei prin modele întunecate**: seriile neîntrerupte și notificările care induc vinovăție ridică metricile și pot dăuna populațiilor anxioase pe care le servesc aplicațiile de sănătate; produsele clinice au o etică clinică.
- **Proveniența reperelor furnizorilor**: majoritatea reperelor de implicare publicate vin de la furnizori de analytics, nu din recenzie academică; calibrați față de propriile studii.

## Surse

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
