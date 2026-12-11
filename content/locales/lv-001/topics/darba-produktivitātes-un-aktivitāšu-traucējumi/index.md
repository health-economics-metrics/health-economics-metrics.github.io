# Darba produktivitātes un aktivitāšu traucējumi (WPAI)

WPAI ir validēta pašnovērtējuma anketa (Reilly, Zbrozek, Dasbach, 1993), kas mēra, cik lielā mērā veselības problēma ietekmē algotu darbu un ikdienas aktivitātes, parasti pēdējo 7 dienu laikā. Tā zaudējumu sadala *absentismā* — burtiski nokavētā darba laikā — un *prezentismā* — samazinātā produktivitātē, fiziski esot darbā —, un otrais parasti ir lielāka, slēptāka izmaksu daļa.

## Kāpēc tas ir svarīgi

Vienkārša slimības dienu skaitīšana redz tikai absentismu. Klīnicists vai zināšanu darbinieks, kurš nekad neņem brīvu dienu, bet hroniskas slimības dēļ strādā ar 60% jaudu, kavējumu reģistrā dod nulli, tomēr rada lielu, reālu produktivitātes zudumu — WPAI ir veidota tieši šīs neredzamās izmaksas atklāšanai. Tā kā tas ir validēts instruments, nevis paštaisīta aptauja, tā rezultātus var lietot [pacientu ziņoto iznākumu](../pacientu-ziņotie-iznākumi/) pierādījumu pakotnēs un slimības izmaksu pētījumos, recenzentam mēru no jauna nevalidējot. Kā pašnovērtējuma instruments tā pati ir PROM forma, ko galvenokārt atšķir uzsvars uz darbu un aktivitāti, nevis simptomiem vai dzīves kvalitāti.

## Matemātika

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

Kopējo traucējumu formula apzināti nav vienkārša summa: abu procentu tieša saskaitīšana varētu pārsniegt 100%, tāpēc prezentismu piemēro tikai *atlikušajai* (nekavētajai) darba laika daļai.

## Izstrādāts piemērs

Darbinieks ar migrēnu norāda, ka viņam paredzēta 40 stundu nedēļa, bet viņš nokavē 4 stundas:

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

Atsevišķi viņš savu produktivitātes ietekmi darba laikā WPAI anketā novērtē ar 3 no 10, t. i., `Presenteeism% = 30%` (šis solis ir tieša anketas atbilde, nevis atvasināta no citiem skaitļiem):

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

5 dienu nedēļā ar izpeļņu £800 (£160 dienā):

```
Productivity cost = 37/100 × 800 = £296
```

Ievērojiet, ka naiva slimības dienu skaitīšana reģistrētu tikai 4 nokavētās stundas (10%) — prezentisma komponente, kad to ieskaita, patiesos traucējumus gandrīz trīskāršo.

## Saistība ar programmatūras inženieriju

Tas tieši atbilst inženierijas komandas veselības metrikām:

- **Absentisms** ir slimības lapas un apmaksātie atvaļinājumi — redzami, jau uzskaitīti un vieglā daļa.
- **Prezentisms** ir izdedzis vai ar kontekstu pārslēgšanos pārslogots inženieris, kas piedalās katrā stand-up sapulcē, strādājot ar samazinātu jaudu — parasti lielāka un slēptāka izmaksa, neredzama štata vietu vai apmeklējuma datos. Tā parādās kā mazāka caurlaide [DORA](../dora-metrikas/) un [plūsmas metrikās](../plūsmas-metrikas/) vai kā lēnāka tieši tā [tehniskā parāda](../tehniskais-parāds/) atrisināšana, kura "procenti" traucējumus vēl vairāk uzkrāj.
- Inženierijas mācība ir tā pati, kas klīniskā: mērot tikai prombūtni un saucot to par "produktivitātes zudumu", reālās izmaksas sistemātiski novērtē par zemu, jo tiek palaisti garām visi, kas ir klāt, bet traucēti.

## Biežākās kļūdas

- **Pašziņojuma atmiņas nobīde.** 7 dienu atsaukšanas logam ir tie paši ziņošanas kropļojumi, kas jebkuram retrospektīvam pašziņojumam.
- **0–10 prezentisma skalas uztveršana par īstu fizisku mērījumu.** Tā ir ordināla, iegūta pašnovērtējumā, nevis validēts fizisks lielums — atšķirību uztveršana tajā kā stingri lineāru vai intervālu ir modelēšanas ērtība, nevis validēts fizisks fakts.
- **Punktu apvienošana starp WPAI variantiem.** WPAI ir vairākas stāvoklim specifiskas versijas — WPAI:GH (vispārējā veselība), WPAI:SHP (konkrēta veselības problēma) un slimībai specifiskas — un dažādu variantu punktus nedrīkst apvienot vai salīdzināt, nepārbaudot, ka tā ir viena instrumenta versija.

## Avoti

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
