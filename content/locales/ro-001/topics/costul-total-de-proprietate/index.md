# Costul total de proprietate (TCO)

TCO este costul complet al unui sistem pe durata lui de viață: achiziție sau construcție, integrare, operare, întreținere, asistență, instruire și scoatere din funcțiune. Realitatea incomodă: **întreținerea reprezintă 50–80% din TCO-ul software** — aproximativ trei sferturi din costul pe durata de viață sosește *după* lansare.

## De ce contează

Evaluarea tehnologiilor medicale a învățat de mult că prețul unui medicament nu este costul lui — administrarea, monitorizarea și gestionarea efectelor adverse intră toate în model. Studiile de caz software care numără doar costul de construcție/licență repetă greșeala naivă a prețului medicamentului și subestimează sistematic partea de cost a fiecărui [ICER](../raportul-incremental-cost-eficacitate/) și [impact bugetar](../analiza-impactului-bugetar/) pe care le alimentează. Pentru achizițiile NHS, disciplina TCO face onestă afirmația de cost-eficacitate a unui produs digital — și acolo pierd opțiunile care par ieftine.

## Matematica

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## Exemplu lucrat

Două opțiuni pentru un sistem de observații electronice, orizont de 5 ani:

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

Estimarea de inginerie a opțiunii de construcție (900 mii £) reprezenta doar 44% din TCO-ul ei real — iar estimările de construcție depășesc de regulă bugetul cu 30–40% (vedeți [construiește vs cumpără](../construiește-vs-cumpără/)). Dacă opțiunea internă nu aduce *rezultate* material diferite, se aplică logica de [minimizare a costurilor](../analiza-de-minimizare-a-costurilor/), iar SaaS câștigă cu ~940 mii £.

## Legătura cu ingineria software

Inginerii subponderează datele de întreținere ale propriului domeniu când pledează pentru construcție: regula întreținerii anuale de 15–20% din costul construcției înseamnă că orice sistem de 1 mil. £ angajează în tăcere 150–200 mii £/an de capacitate viitoare — o datorie care aparține aceluiași bilanț mental ca [datoria tehnică](../datoria-tehnică/). TCO este și jumătatea de cost a fiecărei metrici din acest depozit: cost per lansare, [economia unitară cloud](../economia-unitară-cloud/) și disciplina numitorului pe care HTA o impune sponsorilor de medicamente. Când prețul produsului vostru este contestat, o comparație TCO care include costurile reale de operare ale soluției existente este de obicei cea mai puternică reîncadrare disponibilă. O cifră TCO multianuală ca cea de mai sus este o sumă de multe linii de cost în timp — vedeți [agregarea de costuri sigură pentru valute](../agregarea-de-costuri-sigură-pentru-valute/) pentru motivul pentru care acea sumă ar trebui să fie zecimală exactă, nu în virgulă mobilă, odată ce un model trebuie reconciliat la bănuț, și [alocarea costurilor la cent](../alocarea-costurilor-la-cent/) pentru împărțirea unui total TCO pe centre de cost fără a pierde bănuți.

## Capcane

- **Ancorarea în costul de lansare**: compararea opțiunilor la costul din anul 0 când ierarhia se inversează până în anul 3.
- **Sofismul muncii interne gratuite**: întreținerea internă evaluată la zero pentru că „echipa este deja plătită” — vedeți [costul de oportunitate](../costul-de-oportunitate/).
- **Ignorarea costurilor de ieșire**: scoaterea datelor, încetarea contractului și rularea în paralel sunt locul unde SaaS-ul „ieftin” devine scump.
- **Încălcări ale aceluiași orizont**: compararea unui TCO SaaS pe 3 ani cu o amortizare de construcție pe 10 ani (vedeți [orizontul de timp](../orizontul-de-timp/)).

## Surse

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
