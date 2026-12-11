# Costurile de externalizare evitabile

Când un trust nu își poate îndeplini țintele cu capacitatea internă, cumpără capacitate la tarife premium: ore suplimentare în weekend pentru propriul personal sau externalizarea procedurilor către furnizori privați. Valoarea economică a software-ului care eliberează capacitate include **costul evitabil al acelei munci la tarif premium**.

## De ce contează

Sub presiunea recuperării elective, trusturile plătesc în mod curent prețurile spot din sectorul privat (adesea de 1,2–1,5× prețul din schema NHS) sau tarife premium din inițiativele pentru lista de așteptare propriilor consultanți pentru liste de weekend. Spre deosebire de afirmațiile obișnuite de capacitate, externalizarea evitată **eliberează numerar**: factura către furnizorul privat chiar nu mai este emisă. Asta o face una dintre cele mai puternice linii de beneficiu disponibile software-ului care crește debitul intern — și una dintre cele mai ușor de dovedit, pentru că cheltuiala de externalizare este deja o linie de buget vizibilă.

## Matematica

```
Avoidable outsourcing cost = activity moved in-house × (outsourced unit price
                             − internal marginal cost per case)

Internal marginal cost: consumables + variable staffing for the extra activity
— the fixed estate is already paid for (see marginal-vs-average-cost.md).
```

Afirmația cere ca capacitatea internă eliberată să absoarbă efectiv activitatea: sesiunile din blocul operator, paturile și personalul trebuie să fie toate disponibile (constrângerea care leagă guvernează — din nou teoria constrângerilor).

## Exemplu lucrat

Un trust externalizează 800 de operații de cataractă/an la 900 £ fiecare: 720.000 £/an de cheltuială externă, față de un preț în schemă de ~750 £.

Software-ul de programare a blocului operator (optimizarea listelor, completarea golurilor din anulări, urmărirea timpilor de tranziție) crește utilizarea blocurilor interne suficient pentru a repatria 500 de proceduri:

```
Internal marginal cost per case ≈ £350 (consumables + sessional staffing)
Saving = 500 × (900 − 350) = £275,000/year — cash-releasing
Remaining outsourcing: 300 × £900 = £270,000 (was £720,000)
```

Costul software-ului 90.000 £/an → net ≈ **+185.000 £/an în numerar încasabil**, plus beneficiile de calitate internă și formare din păstrarea muncii în interior.

## Legătura cu ingineria software

Analogul direct este **prima pentru contractori și consultanță**: când capacitatea internă de inginerie nu își poate îndeplini angajamentele, organizațiile cumpără capacitate externă la de 1,5–3× tarifele interne încărcate. Investițiile în platformă și productivitate care cresc debitul intern ar trebui să revendice cheltuiala evitată cu contractorii exact ca mai sus — tarif zilnic extern minus costul marginal intern, înmulțit cu munca repatriată —, deoarece este una dintre puținele linii cu adevărat eliberatoare de numerar într-un studiu de caz de productivitate a dezvoltatorilor. Se aplică aceeași rezervă: capacitatea internă trebuie să existe efectiv și să fie programată pentru munca repatriată, altfel afirmația este ficțiune.

## Capcane

- **Revendicarea repatrierii fără întregul lanț de capacitate** — chirurgi eliberați, dar fără intervale în blocul operator (sau ingineri eliberați, dar fără capacitate de management de produs) nu repatriază nimic.
- **Compararea prețului externalizat cu costul mediu intern** în loc de cel marginal — subestimează economia, destul de ciudat; costurile fixe curg oricum.
- **Asimetrie de calitate/complexitate**: cazurile externalizate sunt adesea cele simple; repatrierea lor schimbă structura cazurilor interne și costurile unitare.

## Surse

- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
