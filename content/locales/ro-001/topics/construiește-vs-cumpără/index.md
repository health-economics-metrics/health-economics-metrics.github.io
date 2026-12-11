# Construiește vs cumpără

Construiește-vs-cumpără este o comparație structurată între dezvoltarea la comandă și achiziția comercială, pe [TCO](../costul-total-de-proprietate/) actualizat, timp de livrare și risc. Informațiile empirice anterioare sunt unilaterale: **costurile reale de construcție depășesc de obicei proiecțiile cu 30–40%**, soluțiile cumpărate se implementează cu 40–60% mai repede, iar cercetarea MIT privind GenAI din 2025 a constatat că instrumentele AI achiziționate reușesc în ~67% din cazuri, în timp ce construcțiile interne reușesc aproximativ o treime la fel de des.

## De ce contează

Sistemele de sănătate se confruntă constant cu această decizie („facem sau comandăm” în limbajul NHS), iar organizațiile de inginerie o greșesc sistematic în direcția construcției — pentru că cei care construiesc estimează construcția, nu [TCO](../costul-total-de-proprietate/), și pentru că a construi este mai distractiv. Încadrarea economică impune comparația onestă: ambele opțiuni evaluate pe același orizont, ambele ajustate pentru risc și *diferența de timp evaluată ca [cost al întârzierii](../costul-întârzierii/)* — termenul care decide cel mai adesea răspunsul și care este cel mai adesea omis.

## Matematica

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

## Exemplu lucrat

Un trust are nevoie de un sistem de consimțământ electronic. Cumpărare: SaaS 150 mii £/an, operațional în 3 luni. Construcție: estimat 600 mii £ + 120 mii £/an întreținere, operațional în 12 luni.

```
Risk-adjusted build: 600k × 1.35 = £810k; time-to-value ≈ 18 months
5-yr TCO:  buy = 150k × 5 = £750k
           build = 810k + 120k × 5 = £1,410k
Delay term: consent digitization saves £25k/month; build arrives 15 months
            later → CoD = 15 × 25k = £375k

Effective comparison: £750k vs £1,785k — buy wins by ~£1M, and the largest
single term after the build itself is the delay cost nobody had priced.
```

Construcția rămâne corectă când capabilitatea te diferențiază (algoritmul central al produsului), când niciun furnizor nu îndeplinește o constrângere fermă (siguranță clinică, rezidența datelor) sau când riscul de dependență de furnizor este sever și evaluat în preț.

## Legătura cu ingineria software

Disciplina transferabilă din economia sănătății este triplă: **ajustarea riscului pe baza informațiilor anterioare** (majorarea de 30–40% pentru depășire este biasul de optimism din Green Book pentru software — aplicați-o mecanic și argumentați excepțiile, nu porniți de la ele); **onestitatea comparatorului** (alternativa la construcție nu este „nimic”, ci cea mai bună cumpărare disponibilă — vedeți [costul de oportunitate](../costul-de-oportunitate/)); și **testarea echivalenței înaintea comparației de cost** (dacă cumpărarea și construcția îndeplinesc cu adevărat aceeași specificație, aceasta este [analiza de minimizare a costurilor](../analiza-de-minimizare-a-costurilor/) și câștigă cea ieftină; dacă nu, diferența de rezultate trebuie evaluată, nu afirmată).

## Capcane

- **Compararea prețului de listă al furnizorului cu estimări de construcție neajustate pentru risc** — dublă flatare în favoarea construcției.
- **Muncă internă la preț zero** („echipa e deja aici”).
- **Dependență neevaluată în ambele direcții**: costurile de ieșire de la furnizor, dar și factorul autobuz și durata întreținerii construcției.
- **Construcții determinate de identitate**: „asta este esențial pentru noi” revendicat pentru instalații — testați diferențierea prin întrebarea dacă vreun client ar observa.

## Surse

- Build-vs-buy TCO analyses. <https://neontri.com/blog/build-vs-buy-software/>
- MIT GenAI divide findings (buy-vs-build success rates). <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- HM Treasury Green Book (optimism bias). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
