# Aderență și persistență

Aderența este cât de aproape este utilizarea reală de cea prescrisă (intensitate); persistența este cât durează utilizarea înainte de întrerupere (durată). Farmacia are măsuri standardizate — **MPR** și **PDC**, cu ≥80% pragul convențional de „aderent” —, iar terapeuticele digitale moștenesc atât conceptele, cât și problema: aderența este multiplicatorul dintre eficacitate și valoarea realizată.

## De ce contează

Plătitorii funcționează deja pe aceste cifre: PDC ≥80% alimentează Star Ratings din Medicare (SUA), care mișcă venitul real al plătitorilor — aderența este o infrastructură cu greutate financiară, nu o metrică moale. Pentru terapeuticele digitale tiparul se repetă: datele DiGA arată volume mari de prescripții cu aderență susținută slabă, iar prețul DTx bazat pe rezultate (sosind în Germania din 2026) va plăti pe rezultate condiționate de aderență. Îmbunătățirea conceptuală din cercetarea sănătății digitale: **implicarea eficace** — implicare *suficientă* pentru a obține rezultatul urmărit — și corolarul ei, **doza minimă eficace**, stabilită empiric pentru fiecare intervenție, nu presupusă a fi „mai mult”.

## Matematica

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## Exemplu lucrat

Un produs digital de CBT pentru insomnie, prescris ca 6 module pe 6 săptămâni; eficacitate în studiu 0,025 QALY la cei care finalizează ≥4 module (doza minimă eficace stabilită empiric):

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

La un preț bazat pe performanță în stil 2026, aceeași deplasare mișcă direct *venitul* — ingineria aderenței devine foaia de parcurs comercială.

## Legătura cu ingineria software

Două vocabulare converg spre un singur concept: analytics-ul software ([activare](../activare-și-adoptare/), [stickiness](../metricile-de-implicare/), [retenție](../retenția-și-abandonul/)) și farmacia clinică (MPR, PDC, persistență) măsoară amândouă expunerea la o intervenție — mapați evenimentele produsului pe vocabularul clinic, iar plătitorii vă pot citi tablourile de bord. Ingineria deține pârghiile aderenței: logica mementourilor (notificările zilnice oarbe antrenează închiderea; sincronizarea adaptivă nu), costul sesiunii (un modul de 20 de minute se finalizează mai puțin decât 3×7 minute) și telemetria de fricțiune care localizează *unde* în protocol cad utilizatorii. Instrumentați relația doză-răspuns din prima zi — analiza dozei minime eficace care condiționează întregul model economic are nevoie de date de utilizare legate de rezultate pe care doar produsul le poate colecta.

## Capcane

- **Confuzia MPR/PDC**: MPR umflă; precizați ce estimator folosiți și folosiți PDC pentru orice merge spre plătitor.
- **Aderență la metrică, nu la terapie**: deschideri numărate drept doze (vedeți [metricile de implicare](../metricile-de-implicare/)).
- **Ținte de implicare „mai mult e mai bine”** unde intervenția are o doză finită — absolvirea este succes, utilizarea perpetuă nu.
- **Afirmații de eficacitate bazate pe supraviețuitori**: rezultatele celor aderenți includ efecte de selecție (oamenii aderenți diferă); estimarea cauzală onestă cere randomizare sau ajustare atentă.

## Surse

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
