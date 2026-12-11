# Indicele de concentrare

Indicele de concentrare (Wagstaff, Paci, van Doorslaer, 1991) este măsura statistică standard a inegalității legate de statutul socioeconomic într-o variabilă de sănătate, de la -1 la 1. Negativ înseamnă că variabila de sănătate se concentrează la cei defavorizați socioeconomic, pozitiv înseamnă că se concentrează la cei mai bine situați, iar zero înseamnă că nu există un gradient socioeconomic consecvent — transformă o bănuială despre distribuția inegală într-un singur număr comparabil.

## De ce contează

Un program poate părea eficace pe ansamblu și totuși să își aducă beneficiul aproape în întregime celor care erau deja mai bine situați. Preocupările de distribuție de acest fel sunt exact cele pe care [acoperirea și echitatea](../acoperire-și-echitate/) le urmărește descriptiv — acoperire stratificată pe chintile de privare, un decalaj de echitate între grupurile de sus și de jos —, dar un tabel stratificat nu se comprimă într-o singură linie de tendință și nu poate fi comparat ușor între două intervenții complet diferite măsurate pe scări diferite. Indicele de concentrare rezolvă ambele probleme: se calculează la fel pentru orice variabilă de sănătate față de orice ierarhie socioeconomică, deci un serviciu național de sănătate poate urmări dacă inegalitatea unui anumit serviciu digital se lărgește sau se îngustează de la o versiune la alta și poate compara echitatea distributivă a lansării unei aplicații cu, să zicem, un program de screening, pe aceeași scară normalizată.

## Matematica

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

Aceasta este „formula convenabilă a covarianței” (O'Donnell, van Doorslaer, Wagstaff, Lindelow, Banca Mondială 2008) — scurtătura standard a practicienilor pentru calcularea indicelui de concentrare direct din observații perechi, fără a trasa și integra mai întâi sub o curbă de concentrare.

## Exemplu lucrat

Un scor autoraportat de sănătate bună (1 = cel mai slab, 4 = cel mai bun) observat în patru cuartile socioeconomice de mărime egală, fiecare reprezentată prin rangul de mijloc al cuartilei:

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

Un `0.25` pozitiv înseamnă că acest scor de sănătate este concentrat în grupul avantajat socioeconomic — respondenții cu scoruri mai mari se înclină spre capătul mai bine situat al ierarhiei.

## Legătura cu ingineria software

Aceasta este aceeași măsurare a inegalității bazată pe covarianță folosită în economie în general (verișoara coeficientului Gini) și se potrivește cu măsurarea faptului dacă beneficiile unui produs software se concentrează în segmentele de utilizatori deja avantajate, în loc să se răspândească echitabil — o extensie directă a [acoperirii și echității](../acoperire-și-echitate/) (dimensiunea „reach” din RE-AIM) într-o măsură statistică formală, nu doar un decalaj descris. Acolo unde acoperire-și-echitate raportează impactul pe strat, indicele de concentrare comprimă întreaga distribuție într-un singur număr cu semn, potrivit ca KPI unic urmărit peste versiuni — practic pentru un tablou de bord, unde o defalcare completă pe straturi nu este.

## Capcane

- **Deriva convenției de semn**: semnul depinde de cum sunt definite atât variabila de sănătate, cât și rangul — inversarea oricăreia inversează semnul, deci convenția folosită trebuie declarată explicit alături de orice valoare raportată.
- **Ranguri de graniță în loc de ranguri de mijloc**: datele socioeconomice grupate sau în benzi (de ex. chintile) cer folosirea rangului fracțional al fiecărui grup la *mijloc*, nu la graniță, altfel indicele este distorsionat.
- **A citi „aproape zero” drept „fără inegalitate”**: un indice de concentrare apropiat de zero înseamnă „niciun gradient socioeconomic consecvent”, nu „nicio inegalitate” în sens absolut — inegalitățile care se compensează în direcții diferite se pot anula.

## Surse

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
