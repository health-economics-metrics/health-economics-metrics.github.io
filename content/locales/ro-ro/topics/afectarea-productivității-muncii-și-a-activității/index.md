# Afectarea productivității muncii și a activității (WPAI)

WPAI este un chestionar de autoraportare validat (Reilly, Zbrozek, Dasbach, 1993) care măsoară cât de mult afectează o problemă de sănătate munca plătită și activitățile zilnice, de obicei în ultimele 7 zile. Împarte pierderea în *absenteism* — timpul de muncă efectiv ratat — și *prezenteism* — productivitatea redusă în timp ce persoana este fizic la muncă —, iar al doilea este de obicei componenta de cost mai mare și mai ascunsă.

## De ce contează

Numărarea simplă a zilelor de concediu medical vede doar absenteismul. Un clinician sau un lucrător al cunoașterii care nu își ia niciodată liber, dar lucrează la 60% din capacitate din cauza unei afecțiuni cronice, nu contribuie cu nimic la registrul de absențe, deși generează o pierdere mare și reală de productivitate — WPAI este conceput tocmai pentru a scoate la iveală acest cost invizibil. Fiind un instrument validat, nu un sondaj improvizat, scorurile lui pot fi folosite în pachete de dovezi de [rezultate raportate de pacient](../rezultate-raportate-de-pacient/) și în studii de cost al bolii fără ca evaluatorul să revalideze măsura. Ca instrument de autoraportare, este el însuși o formă de PROM, distinsă mai ales prin concentrarea pe muncă și activitate, nu pe simptome sau calitatea vieții.

## Matematica

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

Formula afectării generale nu este deliberat o simplă sumă: adunarea directă a celor două procente ar putea depăși 100%, așa că prezenteismul se aplică doar părții *rămase* (neabsente) din timpul de muncă.

## Exemplu lucrat

Un angajat cu migrenă raportează că era programat pentru o săptămână de 40 de ore, dar a lipsit 4 ore:

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

Separat, își evaluează impactul asupra productivității în timpul muncii cu 3 din 10 în chestionarul WPAI, adică `Presenteeism% = 30%` (acest pas este un răspuns brut din chestionar, nu ceva derivat din alte numere):

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

Pe o săptămână de 5 zile cu un câștig de 800 £ (160 £/zi):

```
Productivity cost = 37/100 × 800 = £296
```

Observați că o numărare naivă a zilelor de boală ar fi înregistrat doar cele 4 ore (10%) ratate — componenta de prezenteism aproape triplează afectarea reală odată numărată.

## Legătura cu ingineria software

Aceasta se suprapune direct pe metricile de sănătate ale echipelor de inginerie:

- **Absenteismul** este concediul medical și concediul de odihnă — vizibil, deja urmărit și partea ușoară.
- **Prezenteismul** este inginerul epuizat sau supraîncărcat de comutarea de context, prezent la fiecare stand-up în timp ce funcționează la capacitate redusă — de obicei costul mai mare și mai ascuns, invizibil în datele de efective sau de prezență. Apare în schimb ca debit redus în [DORA](../metricile-dora/) și [metricile de flux](../metricile-de-flux/) sau ca rezolvare mai lentă a tocmai acelei [datorii tehnice](../datoria-tehnică/) a cărei „dobândă” agravează și mai mult afectarea.
- Lecția inginerească este aceeași ca cea clinică: a măsura doar absența și a numi asta „pierdere de productivitate” subestimează sistematic costul real, deoarece îi ratează pe toți cei prezenți, dar afectați.

## Capcane

- **Bias de rememorare în autoraportare.** O fereastră de rememorare de 7 zile este supusă acelorași distorsiuni de raportare ca orice autoraportare retrospectivă.
- **Tratarea scalei de prezenteism 0–10 ca pe o măsurătoare fizică reală.** Este ordinală, obținută prin autoevaluare, nu o mărime fizică validată — a trata diferențele de pe ea ca strict liniare sau de interval este o comoditate de modelare, nu un fapt fizic validat.
- **Combinarea scorurilor din variante WPAI diferite.** WPAI are mai multe versiuni specifice — WPAI:GH (sănătate generală), WPAI:SHP (problemă de sănătate specifică) și variante specifice bolii — iar scorurile din variante diferite nu ar trebui combinate sau comparate fără a verifica mai întâi că sunt aceeași versiune a instrumentului.

## Surse

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
