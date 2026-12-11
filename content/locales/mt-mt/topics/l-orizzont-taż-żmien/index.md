# L-Orizzont taż-Żmien

L-orizzont taż-żmien huwa l-perjodu li fuqu analiżi tgħodd il-kostijiet u l-effetti. Irid ikun twil biżżejjed biex jaqbad id-differenzi sinifikanti kollha bejn l-għażliet li qed jitqabblu.

## Għaliex huwa importanti

Agħżel orizzont qasir u titlef benefiċċji tard (prevenzjoni) u kostijiet tard (manutenzjoni). Agħżel wieħed twil wisq u kollox jegħreq fl-inċertezza. Il-valutazzjoni tat-teknoloġija tas-saħħa spiss tuża orizzont **tul il-ħajja** għal trattamenti b'effetti fuq il-mortalità; [l-analiżi tal-impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) tuża deliberatament orizzont qasir ta' **1–5 snin** għax il-mistoqsija tagħha hija l-affordabbiltà, mhux il-valur. L-orizzont huwa għażla ta' mudellar iddikjarata, u orizzonti mhux imqabbla huma mod klassiku biex tiġi manipulata tqabbil.

## Il-matematika

L-orizzont huwa l-limitu ta' fuq tas-sommatorja f'kull evalwazzjoni:

```
Net present value = Σ (t = 0 … T) [ (Benefits_t − Costs_t) / (1 + r)^t ]

T = time horizon (years)
r = discount rate (see discounting-and-time-preference.md)
```

Ir-riżultati għandhom jiġu rrappurtati bl-orizzont iddikjarat, u idealment murija f'orizzonti multipli.

## Eżempju maħdum

Sistema ta' riċetti elettroniċi tiswa £2 miljuni biex tiġi implimentata u £200,000 fis-sena biex titħaddem. Tipprevjeni żbalji fil-mediċini li jiswew £600,000 fis-sena (il-kost tat-trattament tal-ħsara evitata).

Benefiċċju nett skont l-orizzont (mhux diskontat, għaċ-ċarezza):

```
Horizon 1 year:  −2,000,000 − 200,000 + 600,000  = −£1,600,000
Horizon 3 years: −2,000,000 + 3 × 400,000        = −£800,000
Horizon 5 years: −2,000,000 + 5 × 400,000        =  £0
Horizon 10 years:−2,000,000 + 10 × 400,000       = +£2,000,000
```

Is-sistema "tfalli" f'kull orizzont taħt il-5 snin u "tirnexxi" f'10. L-ebda waħda minnhom mhix it-tweġiba vera; ir-rapport onest jiddikjara l-punt fejn jinkiseb il-bilanċ u jiġġustifika l-orizzont bil-ħajja tas-sistema (kemm iddum qabel tiġi sostitwita?).

## Rabta mal-inġinerija tas-softwer

- **Evalwazzjonijiet ta' għodod imkejla fuq sprint wieħed** sistematikament jitilfu t-tnaqqis tal-kurva tat-tagħlim (kostijiet kmieni) u l-manutenzjoni fuq medda twila (kostijiet tard). Il-pilots ta' assistenti AI għall-kodifikazzjoni mkejla fit-tieni ġimgħa jaqbdu l-quċċata tan-novità, mhux l-istat stabbli.
- **It-tul tal-kuntratt ≠ l-orizzont tal-benefiċċju.** Kuntratt SaaS ta' sena xorta jista' jiġi evalwat fuq 5 snin jekk realistikament tistenna li jiġġedded — iżda għidha.
- **Il-każijiet ta' sostituzzjoni ta' sistemi qodma** għandhom jaslu sat-tmiem kredibbli tal-ħajja tas-sistema l-qadima, mhux sa numru tond arbitrarju.

## Nases komuni

- **Xiri tal-orizzont**: li tagħżel liema orizzont jagħmel lill-għażla tiegħek tirbaħ. Irreġistra minn qabel l-orizzont qabel tikkalkula r-riżultati.
- **Orizzonti differenti għal għażliet differenti** fl-istess tqabbil.
- **Orizzonti tul il-ħajja mingħajr diskontar jew analiżi tal-inċertezza** — il-benefiċċji tas-sena 30 f'valur sħiħ huma fantasija. Ħallat orizzonti twal ma' [analiżi tas-sensittività](../l-analiżi-tas-sensittività/).

## Sorsi

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- Sullivan SD, et al. "Budget Impact Analysis — Principles of Good Practice: Report of the ISPOR 2012 Budget Impact Analysis Good Practice II Task Force." Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
