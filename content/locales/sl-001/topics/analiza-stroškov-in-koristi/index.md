# Analiza stroškov in koristi (CBA)

CBA v denarju vrednoti stroške *in* izide. Je edina vrsta analize, ki lahko odgovori na „ali se to sploh splača narediti?“ — ne le „katera možnost je najboljša?“ —, ker je mogoče denarno izražene koristi neposredno primerjati s stroški.

## Zakaj je to pomembno

CBA je standard **Zelene knjige** britanskega finančnega ministrstva za vso presojo javne porabe, tudi v zdravstvu, kadar je izide mogoče denarno ovrednotiti. Kjer se [CEA](../analiza-stroškovne-učinkovitosti/)/[CUA](../analiza-stroškov-in-koristnosti/) ustavita pri „strošku na enoto zdravja“, CBA ovrednoti samo zdravje (QALY × vrednost praga) in vse drugo — čas, potovanja, ogljik — ter poroča eno neto številko. Vsaka popolna digitalna poslovna utemeljitev NHS vsebuje ekonomski primer v obliki CBA.

## Matematika

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

Zdravstveni učinki lahko vstopijo denarno kot QALY × λ (glejte [pragove pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/)). Zelena knjiga predpisuje tudi **prilagoditve za optimistično pristranskost** — povišanje ocen stroškov in znižanje koristi za na dokazih utemeljene odstotke, ker so presoje sistematično rožnate.

## Praktični primer

Sistem e-napotitev, 5-letni horizont, diskont 3,5 %:

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

Uporabite optimistično pristranskost po Zeleni knjigi (recimo +40 % na stroške razvoja, −20 % na koristi): sedanja vrednost stroškov ≈ 3.035 tisoč £, koristi ≈ 4.082 tisoč £, NPV ≈ **+1.047 tisoč £** — še vedno pozitivna, kar je bistvo prilagoditve: utemeljitve morajo preživeti lastni optimizem.

## Povezava s programskim inženirstvom

Inženirske poslovne utemeljitve so neformalne CBA. Nadgradnje Zelene knjige, ki jih velja prevzeti:

- **Optimistična pristranskost kot standardni dodatek** — inženirji podcenjujejo stroške migracij enako zanesljivo, kot ministrstva podcenjujejo stroške infrastrukture; uporabite naveden dodatek, namesto da se pretvarjate, da je tokrat drugače.
- **Prevladujočo korist denarno ovrednotite pošteno ali sploh ne** — čas bolnikov oziroma uporabnikov se vrednoti po zagovorljivih postavkah; „vrednost blagovne znamke“ ne.
- **NPV razvršča, BCR ne**: drobni projekt z BCR 5 je lahko manj pomemben od velikega z BCR 1,6.

## Pasti

- **Denarno vrednotenje neovrednotljivega** za napihovanje koristi (morala, „strateška usklajenost“) — to naj ostane kvalitativno, po [analizi stroškov in posledic](../analiza-stroškov-in-posledic/).
- **Štetje transferjev kot koristi**: denar, ki se seli med javnimi organi, se na družbeni [perspektivi](../perspektiva-analize/) izniči.
- **Brez protidejstvenega primera**: koristi se merijo glede na možnost najmanjšega ukrepanja, ne glede na nič.

## Viri

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
