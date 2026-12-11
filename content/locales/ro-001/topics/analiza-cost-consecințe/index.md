# Analiza cost-consecințe (CCA)

CCA prezintă costurile alături de un **tabel dezagregat al tuturor rezultatelor** — clinice, operaționale, de experiență — fără a le comprima într-un singur raport sau scor. Decidentul cântărește explicit compromisurile.

## De ce contează

CCA este **formatul economic preferat** de NICE pentru majoritatea tehnologiilor de sănătate digitală în Cadrul de Standarde de Dovezi. Produsele digitale produc efecte eterogene (timp economisit, satisfacție, reducerea neprezentărilor, mici câștiguri clinice) care rezistă agregării oneste într-un singur număr QALY. În loc să forțeze un compus fragil, CCA arată întregul registru. Pentru majoritatea studiilor de caz din software, este atât formatul cel mai onest, cât și cel mai convingător, pentru că fiecare parte interesată își găsește rândul relevant pentru decizie.

## Matematica

Intenționat, nu există formulă de agregare. Rezultatul este un tabel:

```
                          Intervention   Comparator   Difference
Costs (annual)            £X             £Y           ΔC
Outcome 1 (natural units) …              …            Δ1
Outcome 2                 …              …            Δ2
Qualitative outcomes      described, not scored
```

Fiecare rând își păstrează propriile unități. Reguli: fiecare consecință stabilită în prealabil (fără selecție convenabilă după rezultate); aceeași [perspectivă](../perspectiva-analizei/) și același [orizont](../orizontul-de-timp/) peste tot; incertitudine pe fiecare rând.

## Exemplu lucrat

Platformă digitală de evaluare preoperatorie față de procesul pe telefon, pe an, un trust:

```
                              Digital      Phone       Difference
Running cost                  £180,000     £95,000     +£85,000
Nurse hours on assessments    6,200        11,800      −5,600 hrs
On-day surgery cancellations  92           174         −82
Patient satisfaction (CSAT)   4.5/5        3.9/5       +0.6
Assessments lost/incomplete   1.2%         4.8%        −3.6 pp
```

Fără un scor unic — dar decizia se raționează ușor: 85.000 £ cumpără 5.600 de ore de asistent medical (≈ 15 £/oră, mult sub orice cost de personal), 82 de anulări evitate (fiecare irosind un interval de bloc operator în valoare de ~1.200 £) și o experiență mai bună. Un comitet poate vedea și exact ce *nu* primește: niciun efect revendicat asupra QALY sau mortalității.

## Legătura cu ingineria software

CCA este versiunea formală a fișei de scor echilibrate pe care o propunere bună de platformă o folosește deja: costul lângă metricile DORA, scorurile DevEx, numărul de incidente — neagregate. Disciplina din economia sănătății de adăugat: **stabiliți rândurile în prealabil** (decideți ce contează înainte de pilot, ca să nu puteți renunța în liniște la metrica înrăutățită) și **arătați rândurile nefavorabile** — o CCA doar cu vești bune este marketing. Folosiți CCA când nu există un compus justificabil, ceea ce pentru instrumentele de dezvoltare este aproape mereu.

## Capcane

- **Consecințe alese convenabil** — integritatea formatului depinde de stabilirea prealabilă.
- **Agregare strecurată**: codurile de culori sau „scorurile generale” reintroduc ponderile arbitrare pe care CCA există ca să le evite.
- **Paralizie decizională**: CCA are nevoie de un decident dispus să cântărească compromisuri; asociați-o cu o recomandare și raționamentul.

## Surse

- NICE Evidence Standards Framework for digital health technologies (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
