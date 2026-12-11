# Metrike storitev GDS

Priročnik za storitve britanske vladne digitalne službe (GDS) za vsako vladno digitalno storitev predpisuje štiri kazalnike: **strošek na transakcijo, zadovoljstvo uporabnikov, stopnjo dokončanja in delež digitalne rabe**. Skupaj so minimalna ekonomika javne digitalne storitve — in predloga, ki jo podedujejo digitalne storitve NHS.

## Zakaj je to pomembno

Metrike GDS zapisujejo poslovno utemeljitev preusmeritve kanalov, ki je financirala desetletje digitalizacije državne uprave: poročilo o digitalni učinkovitosti je ugotovilo, da so digitalne transakcije ~20× cenejše od telefonskih in ~50× od osebnih (številke lokalne uprave: splet 0,15 £, telefon 2,83 £, osebno 8,62 £). Prihranki pa se uresničijo le, ko ljudje digitalno pot *dokončajo* (stopnja dokončanja) *namesto* dražjega kanala (delež rabe) — štirje kazalniki so en ekonomski model, ne štiri nadzorne plošče.

## Matematika

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## Praktični primer

Storitev za upravljanje terminov NHS: 2 milijona transakcij/leto, zdaj 70 % po telefonu (3,20 £/klic) in 30 % digitalno (0,25 £). Prenova dvigne digitalni delež na 55 % in dokončanje s 84 % na 93 %:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## Povezava s programskim inženirstvom

Ti štirje kazalniki so produkcijski primer [tabele stroškov in posledic](../analiza-stroškov-in-posledic/): ena stroškovna metrika, tri metrike izidov, nikoli strnjene v eno oceno. Za produktne inženirje so operativni nauki: **stopnja dokončanja je problem instrumentacije lijaka** (vsako točko opustitve je mogoče najti in popraviti); **strošek na transakcijo je [ekonomika enote v oblaku](../ekonomika-enote-v-oblaku/)** in stroški kanalov s pomočjo osebja; **delež rabe je preoblečena metrika enakosti** — uporabniki, ki kanala ne morejo ali nočejo zamenjati, so nesorazmerno starejši, invalidi in prikrajšani, zato agresivno ukinjanje kanalov „prihranke“ spremeni v škodo pri dostopu (glejte [doseg in enakost](../doseg-in-enakost/)). Objavljanje kazalnikov (GOV.UK to počne po storitvah) je samo po sebi mehanizem: preglednost napovedi disciplinira tako kot revizije [uresničevanja koristi](../uresničevanje-koristi/).

## Pasti

- **Delež rabe s prisilo**: ukinitev telefonske linije delež dvigne in povpraševanje zaradi napak zvali na osebje v prvi liniji; merite strošek celotnega sistema.
- **Dokončanje, merjeno od 2. strani**: začetek lijaka za točko osipa stopnji laska.
- **Strošek na transakcijo brez podpore pri digitalni rabi** in obravnave povpraševanja zaradi napak.
- **Ankete o zadovoljstvu le ob uspešnem dokončanju** — nezadovoljni ankete večinoma nikoli ne dosežejo.

## Viri

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
