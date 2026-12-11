# Zgraditi ali kupiti

Zgraditi ali kupiti je strukturirana primerjava razvoja po meri s komercialnim nakupom po diskontiranem [TCO](../skupni-strošek-lastništva/), času dobave in tveganju. Empirična izhodišča so enostranska: **dejanski stroški gradnje običajno presežejo projekcije za 30–40 %**, kupljene rešitve se uvedejo 40–60 % hitreje, raziskava MIT o generativni UI iz 2025 pa je ugotovila, da so kupljena orodja UI uspela v ~67 % primerov, notranje gradnje pa približno trikrat redkeje.

## Zakaj je to pomembno

Zdravstveni sistemi se s to odločitvijo srečujejo nenehno (v jeziku NHS „izvesti ali naročiti“), inženirske organizacije pa se sistematično motijo v smeri gradnje — ker graditelji ocenijo gradnjo, ne [TCO](../skupni-strošek-lastništva/), in ker je graditi zabavneje. Ekonomski okvir vsili pošteno primerjavo: obe možnosti ovrednoteni na istem horizontu, obe prilagojeni za tveganje in *časovna razlika ovrednotena kot [stroški zamude](../stroški-zamude/)* — člen, ki najpogosteje odloči in je najpogosteje izpuščen.

## Matematika

```
Compare over the same 3–5 year horizon, discounted:

NPV_option = PV(benefits, shifted by time-to-value) − PV(TCO)

Risk adjustments (Green Book "optimism bias" pattern):
  build cost × 1.3–1.4        (overrun prior)
  build time-to-value + 40–60% (deployment delay prior)
  buy: add integration reality-check and exit costs instead

Decision drivers, in the order they usually decide:
  1. differentiation — is this capability your product, or plumbing?
  2. time-to-value × CoD
  3. risk-adjusted TCO
```

## Praktični primer

Zavod potrebuje sistem za e-privolitev. Nakup: SaaS za 150 tisoč £/leto, v rabi čez 3 mesece. Gradnja: ocenjena na 600 tisoč £ + 120 tisoč £/leto vzdrževanja, v rabi čez 12 mesecev.

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

Gradnja ostaja prava izbira, ko zmožnost razlikuje (osrednji algoritem vašega izdelka), ko noben dobavitelj ne izpolni trde omejitve (klinična varnost, lokacija podatkov) ali ko je tveganje priklenjenosti na dobavitelja resno in ovrednoteno.

## Povezava s programskim inženirstvom

Prenosljiva zdravstvenoekonomska disciplina je trojna: **prilagoditev za tveganje na podlagi izhodišč** (pribitek za 30–40-odstotno prekoračitev je programska optimistična pristranskost iz Zelene knjige — uporabljajte ga mehansko in dokazujte izjeme, ne iz izjem); **poštenost primerjalnika** (alternativa gradnji ni „nič“, temveč najboljši razpoložljivi nakup — glejte [oportunitetne stroške](../oportunitetni-stroški/)); in **preizkus enakovrednosti pred primerjavo stroškov** (če nakup in gradnja res izpolnjujeta isto specifikacijo, je to [analiza minimizacije stroškov](../analiza-minimizacije-stroškov/) in zmaga cenejša; sicer je treba razliko v izidih ovrednotiti, ne zatrjevati).

## Pasti

- **Primerjava dobaviteljeve cenikovne cene z oceno gradnje brez prilagoditve za tveganje** — dvojno laskanje gradnji.
- **Notranje delo po ceni nič** („ekipa je že tu“).
- **Neovrednotena priklenjenost v obe smeri**: stroški izstopa pri dobavitelju, pa tudi odvisnost gradnje od posameznikov in trajanje vzdrževanja.
- **Gradnje iz identitete**: „to je naše bistvo“ za vodovodno napeljavo — razlikovanje preverite s tem, ali bi ga stranke opazile.

## Viri

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
