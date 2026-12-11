# Rata neprezentării (DNA)

Rata DNA este procentul programărilor la care pacientul nici nu vine, nici nu anulează. Clinicianul, cabinetul și intervalul sunt plătite; nu se întâmplă nimic. Este cea mai pură metrică de risipă din sănătate — și una dintre cele mai ușor de remediat prin software.

## De ce contează

Cifrele NHS England (2019): programările ratate la medicul de familie depășesc 15 milioane/an la ~30 £ fiecare — peste **216 mil. £/an** —, iar neprezentările ambulatorii în spital sunt ~8 milioane/an (~6,4% din programări) la o medie de ~**160 £** per interval ratat. Deoarece costul marginal al unui memento este de câțiva bănuți, iar valoarea recuperată este un interval clinic cu personal complet, reducerea DNA are una dintre cele mai bune aritmetici ROI din sănătatea digitală, motiv pentru care mementourile SMS, reprogramarea ușoară și supraprogramarea predictivă au fost printre primele succese dovedite ale sănătății digitale.

## Matematica

```
DNA rate = DNAs / booked appointments × 100

Value of reduction = appointments × ΔDNA rate × value per recovered slot

value per recovered slot: the slot is refilled (activity value / waiting-list
reduction) or it is not (staff time partially reusable) — mechanism matters,
as with bed-days-saved.md.
```

## Exemplu lucrat

Un departament ambulatoriu: 200.000 de programări/an, rată DNA 8%. Un serviciu de memento plus reprogramare (SMS cu reprogramare la o atingere, informații de transport, formate accesibile) reduce DNA la 5,5%.

```
Recovered slots = 200,000 × 0.025 = 5,000/year
Refilled from the waiting list at ~£160 average outpatient value:
  5,000 × £160 = £800,000/year of recovered activity
Service cost: 200,000 × £0.40 = £80,000/year

Return ≈ 10:1, plus 5,000 waiting-list patients seen sooner
(see waiting-list-impact.md and referral-to-treatment.md).
```

Mărimea efectului (2,5 puncte) este realistă: studiile randomizate privind mementourile arată constant o reducere relativă a DNA de 25–40%.

## Legătura cu ingineria software

- **Aceasta este o problemă de sisteme de programare**: mementouri, reprogramare prin autoservire, completarea automată a listei de așteptare din anulări și modele de predicție a neprezentării care ghidează supraprogramarea țintită. Fiecare este inginerie software obișnuită cu un argument economic neobișnuit de clar.
- **Analogul din inginerie**: neprezentări pentru capacitate rezervată — intervale CI rezervate, dar neutilizate, capacitate cloud rezervată, săli de ședință, comisii de interviu. Economia se transferă: un impuls automat ieftin (sau eliberarea automată a rezervărilor nefolosite) recuperează capacitate scumpă deja angajată.
- **Previzualizare a eticii predicției**: modelele de neprezentare antrenate pe date de prezență codifică privarea și barierele de acces; folosirea lor pentru a *deprioritiza* pe cei care probabil nu vor veni amplifică inechitatea, folosirea lor pentru a *sprijini* prezența (ajutor la transport, alternative telefonice) o reduce. Vedeți [acoperire și echitate](../acoperire-și-echitate/).

## Capcane

- **Numărarea de două ori a anulat-și-reprogramat drept valoare recuperată.**
- **Evaluarea intervalelor recuperate care nu sunt reocupate** — un interval gol pentru care s-a trimis un memento rămâne gol.
- **Urmărirea DNA spre zero**: ultimele puncte de DNA sunt pacienți cu bariere reale; abordările punitive (scoaterea după N neprezentări) taie metrica abandonând pacienții.

## Surse

- NHS England, "Missed GP appointments costing NHS millions" (2019). <https://www.england.nhs.uk/2019/01/missed-gp-appointments-costing-nhs-millions/>
- DNA cost summaries. <https://www.deep-medical.ai/cost-of-missed-nhs-appointments/>
