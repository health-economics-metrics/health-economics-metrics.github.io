# Metricile de serviciu GDS

Manualul de servicii al UK Government Digital Service (GDS) impune patru KPI pentru fiecare serviciu digital guvernamental: **cost per tranzacție, satisfacția utilizatorilor, rata de finalizare și adoptarea digitală**. Împreună sunt economia minimă a unui serviciu public digital — și șablonul pe care îl moștenesc serviciile digitale NHS.

## De ce contează

Metricile GDS codifică argumentul schimbării de canal care a finanțat un deceniu de digitalizare guvernamentală: Digital Efficiency Report a constatat că tranzacțiile digitale sunt de ~20× mai ieftine decât telefonul și de ~50× mai ieftine decât cele față în față (cifre din administrația locală: web 0,15 £, telefon 2,83 £, față în față 8,62 £). Dar economiile se materializează doar când oamenii *finalizează* parcursul digital (rata de finalizare) *în locul* canalului scump (adoptare) — cei patru KPI sunt un singur model economic, nu patru tablouri de bord.

## Matematica

```
Cost per transaction = total service cost / completed transactions
Completion rate      = completed / started transactions × 100
Digital take-up      = digital transactions / all-channel transactions × 100
User satisfaction    = % satisfied+very satisfied (5-point, in-service survey)

Channel-shift saving = volume × take-up shift × (cost_old_channel − cost_digital)
… minus failure demand: (1 − completion rate) × fallback channel cost
```

## Exemplu lucrat

Un serviciu NHS de gestionare a programărilor: 2 milioane de tranzacții/an, în prezent 70% telefon (3,20 £/apel) / 30% digital (0,25 £). Un redesign ridică adoptarea digitală la 55% și finalizarea de la 84% la 93%:

```
Take-up shift saving = 2M × 0.25 × (3.20 − 0.25) = £1,475,000/year

Failure-demand saving: failed digital journeys fall back to phone
  before: 2M × 0.30 × 0.16 × £3.20 = £307,200
  after:  2M × 0.55 × 0.07 × £3.20 = £246,400
  net £60,800/year — completion improvements protect the take-up gains

Satisfaction is the leading indicator: dissatisfied users revert to phone,
so a satisfaction drop forecasts take-up decay before it appears.
```

## Legătura cu ingineria software

Acești patru KPI sunt un exemplu de nivel de producție al unui [tabel cost-consecințe](../analiza-cost-consecințe/): o metrică de cost, trei metrici de rezultat, niciodată comprimate într-un scor. Pentru inginerii de produs, lecțiile operaționale: **rata de finalizare este o problemă de instrumentare a pâlniei** (fiecare punct de abandon poate fi găsit și reparat); **costul per tranzacție este [economia unitară cloud](../economia-unitară-cloud/)** plus costurile canalului asistat de personal; **adoptarea este o metrică de echitate deghizată** — utilizatorii care nu pot sau nu vor să schimbe canalul sunt în mod disproporționat vârstnici, cu dizabilități și defavorizați, deci închiderea agresivă a canalelor transformă „economiile” în dauna accesului (vedeți [acoperire și echitate](../acoperire-și-echitate/)). Publicarea KPI-urilor (GOV.UK o face, per serviciu) este ea însăși un mecanism: transparența disciplinează prognozele cum o fac auditurile de [realizare a beneficiilor](../realizarea-beneficiilor/).

## Capcane

- **Adoptare prin constrângere**: închiderea liniei telefonice ridică adoptarea și aruncă cererea de eșec asupra personalului din prima linie; măsurați costul total al sistemului.
- **Finalizare măsurată de la pagina 2**: începerea pâlniei după punctul de abandon flatează rata.
- **Cost per tranzacție care ignoră sprijinul de digitalizare asistată** și gestionarea cererii de eșec.
- **Sondaje de satisfacție doar la finalizarea reușită** — nemulțumiții în general nu ajung niciodată la sondaj.

## Surse

- GOV.UK Service Manual, measuring success / mandatory KPIs. <https://www.gov.uk/service-manual/measuring-success/data-you-must-publish>
- Digital Efficiency Report. <https://www.gov.uk/government/publications/digital-efficiency-report/digital-efficiency-report>
