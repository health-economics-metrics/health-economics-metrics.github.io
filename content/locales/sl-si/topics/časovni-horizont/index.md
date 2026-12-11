# Časovni horizont

Časovni horizont je obdobje, v katerem analiza šteje stroške in učinke. Biti mora dovolj dolg, da zajame vse pomembne razlike med primerjanimi možnostmi.

## Zakaj je to pomembno

Če izberete kratek horizont, zgrešite pozne koristi (preventiva) in pozne stroške (vzdrževanje). Če izberete predolgega, se vse utopi v negotovosti. Vrednotenje zdravstvenih tehnologij za zdravljenja z učinkom na umrljivost pogosto uporablja **doživljenjski** horizont; [analiza vpliva na proračun](../analiza-vpliva-na-proračun/) pa namenoma uporablja kratek horizont **1–5 let**, ker sprašuje po cenovni dostopnosti, ne po vrednosti. Horizont je navedena modelska izbira in neusklajeni horizonti so klasičen način prirejanja primerjave.

## Matematika

Horizont je zgornja meja seštevanja pri vsakem vrednotenju:

```
Net present value = Σ (t = 0 … T) [ (Benefits_t − Costs_t) / (1 + r)^t ]

T = time horizon (years)
r = discount rate (see discounting-and-time-preference.md)
```

Rezultate je treba poročati z navedenim horizontom in jih po možnosti prikazati pri več horizontih.

## Praktični primer

Sistem elektronskega predpisovanja zdravil stane 2 milijona £ za uvedbo in 200.000 £/leto za delovanje. Preprečuje napake pri zdravilih v vrednosti 600.000 £/leto (stroški zdravljenja preprečene škode).

Neto korist po horizontih (zaradi jasnosti brez diskontiranja):

```
Horizon 1 year:  −2,000,000 − 200,000 + 600,000  = −£1,600,000
Horizon 3 years: −2,000,000 + 3 × 400,000        = −£800,000
Horizon 5 years: −2,000,000 + 5 × 400,000        =  £0
Horizon 10 years:−2,000,000 + 10 × 400,000       = +£2,000,000
```

Pri vsakem horizontu pod 5 let sistem „spodleti“, pri 10 letih „uspe“. Noben od obeh odgovorov ni edini pravi; pošteno poročilo navede točko preloma in utemelji horizont z življenjsko dobo sistema (po kolikem času bo zamenjan?).

## Povezava s programskim inženirstvom

- **Vrednotenja orodij, merjena v enem sprintu**, sistematično zgrešijo padec zaradi učne krivulje (stroški spredaj) in dolgoročno vzdrževanje (stroški zadaj). Piloti pomočnikov za kodiranje z UI, merjeni v 2. tednu, ujamejo vrh novosti, ne ustaljenega stanja.
- **Trajanje pogodbe ≠ horizont koristi.** Enoletno pogodbo SaaS lahko še vedno presojate za 5 let, če realno pričakujete podaljšanje — a to povejte.
- **Primeri zamenjave starih sistemov** naj segajo do verodostojnega konca življenjske dobe starega sistema, ne do poljubne okrogle številke.

## Pasti

- **Nakupovanje horizontov**: izbira tistega horizonta, pri katerem vaša možnost zmaga. Horizont vnaprej zabeležite, preden izračunate rezultate.
- **Različni horizonti za različne možnosti** v isti primerjavi.
- **Doživljenjski horizonti brez diskontiranja ali analize negotovosti** — koristi v 30. letu v nominalni vrednosti so izmišljotina. Dolge horizonte združite z [analizo občutljivosti](../analiza-občutljivosti/).

## Viri

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Sullivan SD, et al. "Budget Impact Analysis — Principles of Good Practice: Report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force." Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
