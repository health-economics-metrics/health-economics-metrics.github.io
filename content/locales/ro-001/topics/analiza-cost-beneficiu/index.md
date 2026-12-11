# Analiza cost-beneficiu (CBA)

CBA evaluează în bani atât costurile, *cât și* rezultatele. Este singurul tip de analiză care poate răspunde la „merită făcut acest lucru deloc?” — nu doar „care opțiune este cea mai bună?” — deoarece beneficiile monetizate pot fi comparate direct cu costurile.

## De ce contează

CBA este standardul **Green Book** al Trezoreriei Britanice pentru toate evaluările cheltuielilor publice, inclusiv sănătatea când rezultatele pot fi monetizate. Acolo unde [CEA](../analiza-cost-eficacitate/)/[CUA](../analiza-cost-utilitate/) se opresc la „cost pe unitate de sănătate”, CBA atribuie un preț sănătății însăși (QALY × valoarea pragului) și la tot restul — timp, deplasări, carbon — și raportează o singură cifră netă. Fiecare studiu de caz digital NHS complet conține un argument economic de forma CBA.

## Matematica

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

Efectele asupra sănătății pot intra monetizate ca QALY × λ (vedeți [pragurile disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/)). Green Book impune și **ajustări pentru biasul de optimism** — majorarea estimărilor de cost și diminuarea beneficiilor cu procente bazate pe dovezi, deoarece evaluările sunt sistematic trandafirii.

## Exemplu lucrat

Un sistem de trimiteri electronice, orizont de 5 ani, actualizare 3,5%:

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

Aplicați biasul de optimism din Green Book (să zicem +40% la costul de construcție, −20% la beneficii): valoarea prezentă a costurilor ≈ 3.035 mii £, a beneficiilor ≈ 4.082 mii £, NPV ≈ **+1.047 mii £** — încă pozitiv, acesta fiind rostul ajustării: argumentele ar trebui să supraviețuiască propriului optimism.

## Legătura cu ingineria software

Studiile de caz din inginerie sunt CBA-uri informale. Îmbunătățiri din Green Book care merită preluate:

- **Biasul de optimism ca majorare standard** — inginerii subestimează costul migrării la fel de sigur ca ministerele costul infrastructurii; aplicați o majorare declarată în loc să pretindeți că de data aceasta e altfel.
- **Monetizați beneficiul dominant onest sau deloc** — timpul pacienților/utilizatorilor se monetizează la rate justificabile; „valoarea mărcii” nu.
- **NPV ierarhizează, BCR nu**: un proiect mic cu BCR 5 poate conta mai puțin decât unul mare cu BCR 1,6.

## Capcane

- **Monetizarea a ceea ce nu se poate monetiza** pentru a umfla beneficiile (moral, „aliniere strategică”) — păstrați-le calitative, conform [analizei cost-consecințe](../analiza-cost-consecințe/).
- **Numărarea transferurilor ca beneficii**: banii care trec între organisme publice se anulează din [perspectivă](../perspectiva-analizei/) societală.
- **Fără scenariu contrafactual**: beneficiile se măsoară față de opțiunea de a face minimul, nu față de zero.

## Surse

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
