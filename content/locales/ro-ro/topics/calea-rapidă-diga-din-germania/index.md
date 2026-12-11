# Calea rapidă DiGA din Germania

DiGA (Digitale Gesundheitsanwendungen) este calea statutară din Germania pentru „aplicații pe rețetă” — primul sistem național din lume în care medicii prescriu aplicații de sănătate aprobate, iar asigurarea obligatorie trebuie să le ramburseze. Este principalul experiment viu de plată pentru terapeutice digitale la scară națională.

## De ce contează

DiGA a răspuns prin lege (DVG, 2019) la întrebarea pe care o pune orice companie de sănătate digitală — „cine va plăti de fapt?”. Designul este remarcabil:

- **Decizie rapidă**: BfArM (reglementatorul) trebuie să decidă în 3 luni.
- **Listare provizorie**: aplicațiile pot fi listate timp de 12 luni *cât încă produc dovezi* — câștigând venit în timpul studiului lor pivot.
- **Termen pentru dovezi**: să dovedească un „efect pozitiv asupra îngrijirii” (beneficiu medical sau îmbunătățire structurală/procedurală relevantă pentru pacient) printr-un studiu comparativ — de obicei randomizat — sau să fie delistate. Aproximativ jumătate dintre intrările provizorii nu se convertesc.
- **Preț**: producătorul stabilește liber prețul din anul 1; apoi se negociază cu federația asigurătorilor. Prețurile inițiale medii pe 3 luni sunt în jur de 500 €; elemente de preț bazat pe performanță sosesc din 2026.

Verificarea realității pieței (cercetare până la sfârșitul lui 2024): ~68 de aplicații listate, peste 1 milion de prescripții cumulate, ~81% dintre prescripții activate, ~234 mil. € cheltuieli cumulate ale asigurătorilor — o piață reală, dar modestă față de entuziasm, iar aderența după activare rămâne punctul slab.

## Matematica

Modelul comercial pe care îl rulează orice fondator DiGA:

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## Exemplu lucrat

O aplicație de management al depresiei se listează provizoriu la 450 €/trimestru:

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

Anul provizoriu finanțează generarea dovezilor — inovația centrală a căii. Comparați cu secvența tradițională (întâi dovezi, venit ani mai târziu), care înfometează exact produsele pe care DiGA vrea să le facă posibile.

## Legătura cu ingineria software

Tiparul DiGA — **adoptare provizorie cu o metrică de succes preînregistrată și expirare automată** — poate fi copiat direct pentru guvernanța instrumentelor de inginerie: lansați instrumentul pentru utilizatorii reali timp de 12 luni, preînregistrați metrica (timp economisit măsurat, reducerea incidentelor), expirare automată dacă dovezile nu apar. Rezolvă paradoxul pilotului (instrumentele care au nevoie de scară pentru a-și dovedi valoarea nu primesc niciodată scară) fără a acorda statut permanent unei tehnologii nedovedite. Datele de 81% activare și aderență scăzută aduc și o lecție de produs: rețeta (sau mandatul conducerii) aduce instalări; doar calitatea produsului aduce utilizare susținută — vedeți [aderența și persistența](../aderență-și-persistență/).

## Capcane

- **Tratarea listării drept linie de sosire** — prescripțiile cer încrederea medicului; multe DiGA listate au volum neglijabil.
- **Studiu pivot cu putere statistică insuficientă** pentru a economisi bani în anul cu venit — economia falsă care explică mare parte din rata de eșec de 50%.
- **Transplantarea modelului fără plătitor**: DiGA funcționează pentru că rambursarea este statutară; o copie fără plată obligatorie este doar un program pilot.

## Surse

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
