# Economia monitorizării pacienților la distanță

Economia rambursării și a compensării costurilor la monitorizarea pacienților acasă: în SUA, o stivă de venit definită pe coduri CPT; în serviciile naționale de sănătate, economia evitării internărilor și a saloanelor virtuale, până la substituția completă prin **spital la domiciliu**.

## De ce contează

RPM este locul unde datele de dispozitiv devin îngrijire facturabilă. Structura Medicare din SUA (medii naționale 2025) este neobișnuit de explicită:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

O lună de pacient conformă se adună la aproximativ **90–130 $ PMPM**. Pe partea compensării costurilor, programele spital-la-domiciliu (derogarea CMS Acute Hospital Care at Home: peste 300 de spitale) arată ~1.800–3.000 $ economisiți per episod față de îngrijirea cu internare, cu mai puține reinternări și infecții — cea mai clară demonstrație că monitorizarea plus îngrijirea virtuală pot înlocui cea mai scumpă resursă din sistem, patul cu personal.

## Matematica

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## Exemplu lucrat

Un cabinet din SUA înscrie 400 de pacienți hipertensivi; 70% îndeplinesc pragul de 16 zile într-o lună tipică; minutele de management sunt înregistrate pentru 60%:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

Oglinda NHS: un salon virtual de 50 de paturi la 80% ocupare care înlocuiește zile de internare cu o economie netă de 150 £/zi ≈ 50 × 0,8 × 365 × 150 ≈ **2,19 mil. £/an** brut — față de platformă, dispozitive și echipa de asistență comunitară care îl deservește.

## Legătura cu ingineria software

Platformele RPM sunt produsul rar în care **timpul de funcționare și fiabilitatea sincronizării se transformă direct în venit** (o săptămână de sincronizări eșuate rupe pragul de 16 zile pentru o cohortă) și în care urmărirea timpului la nivel de audit (regula celor 20 de minute) este o funcție de primă mărime, nu un adaos. Construiți pentru: tablouri de bord de conformitate per pacient care scot la iveală lunile de facturare în pericol cât mai pot fi recuperate; urme de date cu marcaj de timp și rezistente la modificare (auditurile plătitorilor sunt de rutină); și reglarea economiei alertelor — fiecare alertă consumă minutele echipei de monitorizare, care sunt atât unitatea facturabilă, cât și resursa rară ([economia screeningului](../economia-screeningului/) guvernează alegerea pragului).

## Capcane

- **Înscrierea ≠ venit**: fracțiunea conformă este numărul; modelați-l, nu îl presupuneți.
- **Coduri americane transplantate în cazuri NHS** — serviciile naționale de sănătate cumpără evitarea internărilor, nu stive CPT; rulați al doilea model.
- **Afirmații de compensare la cost mediu** pentru internări ale căror costuri fixe rămân (vedeți [cost marginal față de cost mediu](../cost-marginal-față-de-cost-mediu/)).
- **Saturarea echipei de monitorizare**: volumul alertelor crește cu înscrierile; linia de personal este constrângerea pe care majoritatea modelelor o omit.

## Surse

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
