# Obiective și biomarkeri digitali

Un biomarker digital este o măsură obiectivă fiziologică sau comportamentală colectată prin senzori (viteza mersului de pe telefon, somnul de pe un dispozitiv purtabil, tremorul din accelerometrie). Un obiectiv (endpoint) digital este o astfel de măsură ridicată la rang de **rezultat de studiu** — folosită pentru a demonstra efectul tratamentului. Promovarea de la „date pe care le emite dispozitivul” la „dovadă pe care o acceptă un reglementator” trece printr-o scară de validare definită.

## De ce contează

Obiectivele tradiționale ale studiilor sunt episodice (vizite la clinică la 3 luni) și scumpe; obiectivele digitale sunt continue, ecologice (viața reală, nu performanța în clinică) și ieftine per observație — pot micșora studiile, detecta efecte mai devreme și permite studii descentralizate. Capcana este validarea: cadrul acceptat (aliniat FDA, trei piloni) cere **verificare/validare analitică** (senzorul măsoară corect mărimea fizică), **validare clinică** (măsura reflectă starea clinică pe care o pretinde) și un **aspect semnificativ al sănătății** demonstrat (pacienților le pasă de ce surprinde). Un obiectiv fără toate trei este telemetrie, nu dovadă.

## Matematica

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## Exemplu lucrat

Un studiu pentru boala Parkinson analizează viteza mersului măsurată de un senzor de încheietură față de scorurile trimestriale evaluate în clinică:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## Legătura cu ingineria software

Obiectivele digitale sunt o disciplină de ingineria datelor îmbrăcată în haine clinice: **proveniență și versionare** (actualizările de algoritm în mijlocul studiului amenință comparabilitatea — problema [PCCP](../evaluarea-reglementară-a-ai/) sub formă de studiu; blocați versiunea și validați punțile); **proiectarea datelor lipsă** (golurile de purtare sunt informative, nu aleatorii — vedeți [validarea dispozitivelor purtabile](../validarea-dispozitivelor-purtabile/); alegerile de imputare sunt afirmații științifice); și **deciziile de împărțire edge/cloud** care schimbă ce semnal brut mai poate fi recuperat ulterior. Echipele care tratează lanțul de măsurare ca software reglementat din prima zi — testat, versionat, documentat — își cumpără ieftin credibilitatea obiectivelor; adăugarea ulterioară a validării la un lanț construit în grabă este locul unde mor programele de obiective digitale.

## Capcane

- **Corelația cu clinica drept validare completă**: potrivirea cu o măsură clinică defectuoasă dovedește moștenirea, nu adevărul; validați față de aspectul semnificativ al sănătății.
- **Risc de reglementare al obiectivelor noi**: un obiectiv fără precedent poate fi științific superior și totuși să scufunde un dosar — implicați reglementatorii devreme (există programe de calificare).
- **Nepotrivire senzor-populație**: validare pe încheieturi tinere și sănătoase, implementare la pacienți vârstnici cu tremor și diferențe de pigmentare pe care PPG nu le-a văzut niciodată.
- **Derivă a caracteristicilor**: reantrenarea algoritmului de mers pe date noi redefinește în tăcere obiectivul în mijlocul studiului.

## Surse

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
