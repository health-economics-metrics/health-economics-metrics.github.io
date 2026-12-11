# Activare și adoptare

Rata de activare este ponderea celor înscriși care ajung la prima valoare semnificativă (acțiunea „aha” — prima citire înregistrată, prima lecție făcută). Adoptarea este versiunea la nivel de populație: ponderea din populația *eligibilă* care adoptă deloc. Împreună sunt porțile de intrare ale pâlniei de valoare: achiziție → adoptare → activare → [retenție](../retenția-și-abandonul/) → rezultat.

## De ce contează

Utilizatorii neactivați sunt cost pur: cheltuială de achiziție, provizionare, suprafață de suport — zero valoare clinică. Reperele pun activarea software-ului din sănătate *sub* media inter-industrii (≈24% față de ≈37% pentru activarea utilizatorilor noi într-un set de repere SaaS; finalizarea listei de verificare la înscriere ~20%), reflectând o înscriere mai grea (identitate, consimțământ, siguranță clinică). Adoptarea poartă miza la nivel de populație: în [încadrarea RE-AIM](../acoperire-și-echitate/), impactul asupra sănătății publice ≈ acoperire × eficacitate — o aplicație superbă adoptată de 3% din populația eligibilă mișcă acul populației cu valoarea a 3%. Pentru terapeuticele digitale prescrise, poarta adoptării se vede în datele naționale: **~81% dintre prescripțiile DiGA germane sunt activate** — unul din cinci tratamente prescrise și plătite nu începe niciodată (vedeți [calea rapidă DiGA](../calea-rapidă-diga-din-germania/)).

## Matematica

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## Exemplu lucrat

Un comisionar oferă o aplicație de prevenire a diabetului la 80.000 de rezidenți eligibili:

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## Legătura cu ingineria software

Activarea este etapa pâlniei cea mai abordabilă ingineresc: fricțiunea verificării identității, fluxurile de consimțământ, designul stării goale și timpul până la prima valoare sunt cod, nu politică (timpul median până la valoare în sănătate ≈ 1 zi și 7 ore în datele de reper — fiecare oră este expunere la abandon). Adoptarea este o problemă de sisteme de distribuție: integrarea în traseele de trimitere (momentul prescripției), invitațiile susținute de medicul de familie (încrederea se transferă) și accesibilitatea (limbă, competențe digitale — vedeți [acoperire și echitate](../acoperire-și-echitate/)). Modelul de valoare al pâlniei de mai sus este generatorul argumentului de afaceri pentru ambele: înmulțiți factorii, găsiți constrângerea, evaluați remedierea față de valoarea populațională pe care o eliberează.

## Capcane

- **Activare definită după comoditate** (e-mail verificat) în loc de sens clinic (prima acțiune terapeutică) — umflă metrica, rupe lanțul de valoare.
- **Jocuri cu numitorul adoptării**: „dintre cei care au vizitat site-ul” față de populația cu adevărat eligibilă — comisionarii se interesează de a doua.
- **Efecte de selecție**: utilizatorii ușor de activat sunt cei mai puțin bolnavi și mai puțin defavorizați; îmbunătățirile pâlniei pot lărgi decalajele de echitate în timp ce îmbunătățesc mediile.

## Surse

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
