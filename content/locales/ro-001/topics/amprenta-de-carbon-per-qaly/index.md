# Amprenta de carbon per QALY

Carbonul per QALY este un raport de eficiență — emisiile de carbon ale unei intervenții (sau emisiile evitate) împărțite la QALY pe care le oferă —, direct analog costului per QALY, permițând evaluarea eficienței de carbon a unei intervenții alături de eficiența ei de cost. Un „beneficiu monetar net ajustat cu carbonul” merge un pas mai departe, monetizând impactul de carbon folosind valorile oficiale ale carbonului netranzacționat din Green Book și scăzându-l din [beneficiul monetar net](../beneficiul-monetar-net/) standard.

## De ce contează

NICE și NHS England se așteaptă acum ca impactul asupra mediului să fie luat în considerare alături de cost și QALY. NHS are un angajament public de emisii zero nete: zero net pentru emisiile sale directe până în 2040 și pentru întreaga amprentă din lanțul de aprovizionare până în 2045. Manualul NICE pentru evaluarea tehnologiilor medicale (PMG36) menționează sustenabilitatea mediului ca o considerație emergentă în evaluare. Pentru un produs de sănătate digitală, aceasta înseamnă că carbonul devine un al patrulea pilon al argumentului de valoare, alături de cost, QALY și [dominanța pe frontiera de eficiență](../dominanța-și-frontiera-de-eficiență/) — nu un înlocuitor al vreunuia, ci o dimensiune pe care un studiu de caz bine construit trebuie din ce în ce mai mult să o raporteze.

## Matematica

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

Aceasta extinde ideea frontierei de eficiență cost/QALY cu a doua axă — carbon per QALY —, aceeași logică „reprezentați fiecare opțiune și vedeți ce este dominat” ca în [dominanța și frontiera de eficiență](../dominanța-și-frontiera-de-eficiență/), aplicată carbonului în locul costului.

## Exemplu lucrat

Un serviciu de telesănătate înlocuiește vizitele în persoană, evitând 5.000 de drumuri cu mașina pe an, la circa 8 kg CO2e fiecare — 40 de tone de CO2e evitate, reprezentate ca o cifră de emisii negativă (−40,0 tone) — și oferă 25 QALY/an:

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

Folosind valoarea carbonului netranzacționat din Green Book (cifră ilustrativă, valoarea centrală netranzacționată din 2023 ≈ 269 £/tonă CO2e — Green Book actualizează anual valorile carbonului, reverificați înainte de a cita într-o analiză reală):

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

Un „cost” de −10.760 £ este un beneficiu de 10.760 £. Dacă beneficiul monetar net independent al intervenției este 500.000 £:

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

Economia de carbon se adaugă la caz, în loc să scadă din el — dublul câștig pe care încadrarea prin emisii negative îl pune în evidență.

## Legătura cu ingineria software

Aceasta este o intersecție vie și actuală cu economia AI/cloud: amprenta de carbon a calculului pentru antrenarea și rularea unui model AI este acum o linie reală în achizițiile NHS, deoarece contractele cu furnizorii NHS peste anumite praguri cer un plan de reducere a carbonului. [Economia unitară cloud](../economia-unitară-cloud/) urmărește deja costul pe unitatea de output de calcul; carbonul per QALY este șablonul natural pentru o viitoare metrică „cost de carbon per inferență” care extinde acel modul și economia unitară a inferenței la dimensiunea de mediu, deși acea metrică nu există încă.

## Capcane

- **Manipularea limitelor domeniului**: numărarea doar a emisiilor directe (Scope 1) și excluderea emisiilor din lanțul de aprovizionare (Scope 3), care sunt de obicei majoritatea amprentei reale a unui produs de sănătate digitală.
- **Folosirea unei valori vechi a carbonului**: Green Book actualizează anual valorile carbonului netranzacționat, deci orice cifră £/tonă citată trebuie datată, nu citată ca o constantă fixă.
- **Tratarea „eficient în carbon” drept substitut pentru „cost-eficient”**: o intervenție cu emisii mici și valoare mică este tot o folosire slabă a resurselor NHS. Carbonul este un al patrulea pilon alături de cost și QALY, nu un înlocuitor pentru niciunul.

## Surse

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
