# Trdi prihranki, ki sproščajo denar (obramba pred primanjkljajem)

Trdi prihranki, ki sproščajo denar, so postavke, ki jih bolnišnica zaradi vaše programske opreme lahko dejavno **izbriše iz proračuna za naslednji mesec**. Za strogega finančnika — in za zavod s primanjkljajem — je to edini razred koristi, ki šteje v celoti.

## Zakaj je to pomembno

Veliko zavodov NHS deluje po načrtih sanacije primanjkljaja z natančnim nadzorom vsake postavke porabe. V takem okolju koristi zmogljivosti in izboljšave kakovosti — naj bodo še tako resnične — vrzeli ne zaprejo; zapre jo le gotovina. Programski izdelek, ki lahko dokaže, da briše proračunske postavke, se *z vidika finančnega direktorja financira sam*, kar preobrazi javno naročanje: pogovor ni več „ali si to lahko privoščimo?“, temveč „ali si lahko privoščimo, da tega ne storimo?“. Ta zapis je ostra konica, obrnjena k primanjkljaju, teme [prihranki, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/).

## Matematika

Najzanesljivejša tarča trde gotovine v NHS je **dražje začasno osebje**. Zavodi vrzeli pokrivajo z notranjim osebjem iz „banke“ (plačanim po približno standardnih postavkah) in zunanjim „agencijskim“ osebjem (pogosto po 2–3-kratniku postavk Agenda for Change, z zgornjo mejo, ki se pri redkih vlogah pogosto prekorači).

```
Hard saving = premium shifts avoided × (premium rate − substantive rate)
            + overtime hours avoided × overtime premium
            + external contracts cancelled × contract value

Mechanism requirement: name the specific budget line and the manager who
will confirm its reduction. If no one can point to the line, it isn't hard cash.
```

## Praktični primer

Sestra razreda Band 6 zaradi administrativne režije izgubi ~1 uro/izmeno; dokumentacija redno sega čez konec izmene v nadure, oddelki pa za dohitevanje dokumentacije naročajo dodatno bančno pokritje.

Programska oprema to uro vrne v razporejeno izmeno pri 300 sestrah:

```
Overtime avoided:   300 nurses × 2.5 paid overtime hrs/week × £8 premium × 46 wks
                    ≈ £276,000/year
Bank/agency shifts: 15 catch-up shifts/week × £180 premium × 52
                    ≈ £140,400/year
Hard cash total     ≈ £416,000/year against a licence cost of ~£150,000
```

Vsak funt je mogoče preveriti v sistemih elektronskih urnikov in plač — in prav tako je treba korist mesečno dokazovati z [uresničevanjem koristi](../uresničevanje-koristi/). (Objavljeni modeli kadrov NHS so za ta mehanizem trdili razmerja do 11 £ in več prihranka na porabljeni 1 £; vsako tako razmerje obravnavajte kot hipotezo za podatke o urnikih *vašega* zavoda, ne kot prenosljivo dejstvo.)

## Povezava s programskim inženirstvom

Inženirske ustreznice agencijskega pribitka so lastni nakupi v sili: dnevne postavke pogodbenikov za pokrivanje vrzeli v dobavi, nadure zaradi incidentov, pogodbe za pospešeno podporo in panika zaradi promptnih cen oblaka. Programska oprema za produktivnost, ki uveljavlja trdo gotovino, naj meri na te postavke z enako disciplino — poimenujte proračunsko postavko, lastnika in mesec, v katerem se skrči. Vse drugo, kar prinese, je zmogljivost ([zmogljivost, ki ustvarja vrednost](../zmogljivost-ki-ustvarja-vrednost/)) ali kakovost: resnična, dragocena in drugačna.

## Pasti

- **Imenovanje zmogljivosti „prihranek“** — takojšen konec verodostojnosti pri financah; glejte razvrstitev v [prihrankih, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/).
- **Razmerja iz modela dobavitelja, predstavljena kot lokalno dejstvo** (problem 11 £ : 1 £) — model znova zgradite na podatkih o urnikih lastnega zavoda.
- **Mešanje enkratnega in ponavljajočega se**: preklicana pogodba svojo vrednost prihrani enkrat na leto, ne enkrat za vselej; ukinjeno delovno mesto prihrani plačo le, dokler ostane ukinjeno.

## Viri

- NHS England, reducing agency spend in the NHS. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Digital business case guidance, economic case. <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
