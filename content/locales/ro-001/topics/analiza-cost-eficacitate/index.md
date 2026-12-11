# Analiza cost-eficacitate (CEA)

CEA compară costurile unor intervenții alternative față de un singur rezultat măsurat în **unități naturale** — ani de viață, cazuri depistate, internări evitate, mmHg de tensiune arterială redusă. Rezultatul ei este un cost pe unitate de rezultat.

## De ce contează

CEA este comparația de bază când toate opțiunile vizează același rezultat. Răspunde la „care dintre aceste moduri de a obține X este cea mai bună folosire a banilor?” — dar *nu* la „merită X obținut deloc?” (pentru asta este nevoie de [analiza cost-beneficiu](../analiza-cost-beneficiu/)) și *nu* la „cum se compară X cu priorități fără legătură?” (pentru asta este nevoie de [analiza cost-utilitate](../analiza-cost-utilitate/) și de un rezultat generic precum QALY).

## Matematica

Statistica de comparație este [ICER](../raportul-incremental-cost-eficacitate/) în unități naturale:

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

Procedură: definiți unitatea de rezultat; calculați costul fiecărei opțiuni din aceeași [perspectivă](../perspectiva-analizei/), pe același [orizont de timp](../orizontul-de-timp/); eliminați opțiunile dominate ([frontiera de eficiență](../dominanța-și-frontiera-de-eficiență/)); calculați rapoartele incrementale de-a lungul frontierei.

## Exemplu lucrat

Trei moduri de a depista fibrilația atrială nediagnosticată într-o populație de 100.000:

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

Dacă 5.556 £ pentru fiecare caz suplimentar „merită” depinde de valoarea unui caz depistat (prevenirea accidentului vascular cerebral în aval) — CEA ierarhizează opțiunile, dar decizia de adoptare are nevoie de acea evaluare externă. Observați că costul *mediu* per caz al opțiunii cu dispozitiv purtabil (900.000/610 = 1.475 £) arată bine; cel *incremental* de 5.556 £ este numărul onest pentru decizia de extindere.

## Legătura cu ingineria software

CEA este șablonul potrivit ori de câte ori opțiunile au un rezultat comun: costul pe test instabil eliminat în trei abordări de remediere; costul pe incident evitat la furnizori de observabilitate; costul pe lansare reușită în diverse arhitecturi CI. Disciplina pe care o impune — o singură unitate de rezultat declarată, rapoarte incrementale (nu medii), opțiunile dominate eliminate mai întâi — omoară majoritatea comparațiilor proaste între furnizori înainte de discuția despre preț.

## Capcane

- **Compararea opțiunilor cu rezultate diferite** („cazuri depistate” față de „satisfacție”) într-o singură CEA — aceasta necesită [analiza cost-consecințe](../analiza-cost-consecințe/) sau un rezultat generic.
- **Rapoarte medii de cost-eficacitate** prezentate acolo unde sunt necesare cele incrementale (exemplul cu dispozitivul purtabil de mai sus).
- **Unități de rezultat alese pentru a flata**: „alerte generate” este un output, nu un rezultat; insistați pe unități care poartă valoare.

## Surse

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
