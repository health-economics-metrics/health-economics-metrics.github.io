# Analiza de sensibilitate probabilistică (PSA)

PSA atribuie o distribuție de probabilitate fiecărui parametru incert, îi eșantionează pe toți simultan de mii de ori (Monte Carlo) și raportează *probabilitatea* ca o opțiune să fie cea mai bună alegere — în locul unei singure estimări punctuale.

## De ce contează

Cazul de referință NICE *impune* PSA. Analiza deterministă răspunde la „dar dacă o intrare este greșită?”; PSA răspunde la „având în vedere tot ce nu știm deodată, cât de probabil este să luăm decizia corectă?” Rezultatul său caracteristic, **curba de acceptabilitate a cost-eficacității (CEAC)**, reprezintă probabilitatea ca o opțiune să fie cost-eficientă în funcție de pragul disponibilității de a plăti — transformând „ICER este 24.000 £/QALY” în „există 78% șanse ca aceasta să fie alegerea corectă la 30.000 £/QALY”.

## Matematica

```
For each of N draws (N ≈ 10,000):
  sample every parameter θ from its distribution
    (costs ~ Gamma, probabilities ~ Beta, utilities ~ Beta, effects ~ Normal/logNormal)
  compute NMB_j(θ) = λ × Effect_j(θ) − Cost_j(θ) for each option j

CEAC_j(λ) = fraction of draws in which option j has the highest NMB at threshold λ
```

Vedeți [beneficiul monetar net](../beneficiul-monetar-net/) pentru NMB și [pragurile disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/) pentru λ.

## Exemplu lucrat

Studiu de caz pentru migrarea unei platforme. Trei intrări incerte:

```
Migration cost      ~ Gamma,  mean £800k, sd £200k
Annual benefit      ~ Normal, mean £350k, sd £150k
Benefit duration    ~ Uniform, 3–6 years
```

Pentru fiecare din 10.000 de extrageri se calculează beneficiul net = durată × anual − cost (actualizarea este omisă pentru claritate). Rezultate ilustrative:

```
Mean net benefit:      £775k
Probability net > 0:   0.86
5th–95th percentile:  −£180k … +£1.9M
```

Estimarea punctuală spunea „evident da”. PSA spune „86% da, cu o coadă reală în care pierdem peste 180 mii £” — exact ceea ce are nevoie un proprietar de portofoliu, și atribuie un preț argumentului pentru a face mai întâi o investigație exploratorie (vedeți [EVPI](../valoarea-așteptată-a-informației-perfecte/)).

## Legătura cu ingineria software

Inginerii au deja încredere în Monte Carlo pentru prognoza livrării (eșantionarea debitului bate estimările punctuale). Extindeți același mecanism la bani: distribuții pentru adoptare, timp economisit și salariu, apoi raportați „probabilitatea ca această investiție în platformă să fie net pozitivă” în locul unui ROI de o falsă precizie. O curbă de tip CEAC — probabilitatea de a fi cea mai bună opțiune în funcție de cum evaluează organizația o oră de inginer — este un artefact cu adevărat mai bun pentru un comitet de finanțare decât orice număr izolat.

## Capcane

- **Distribuții-gunoi**: PSA cu abateri standard inventate este analiză deterministă îmbrăcată în halat de laborator. Bazați dispersiile pe date sau pe elicitare structurată de la experți.
- **Ignorarea corelației** dintre parametri (adoptarea mare se corelează de obicei cu timp economisit mare); eșantionarea independentă subestimează riscul de coadă.
- **Raportarea doar a mediei** simulării — tot rostul stă în distribuție și în probabilitatea deciziei.

## Surse

- Fenwick E, Claxton K, Sculpher M. "Representing uncertainty: the role of cost-effectiveness acceptability curves." Health Economics 2001. <https://pubmed.ncbi.nlm.nih.gov/11316594/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
