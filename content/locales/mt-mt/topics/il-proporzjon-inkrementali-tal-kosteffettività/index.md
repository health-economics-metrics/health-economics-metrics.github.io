# Il-Proporzjon Inkrementali tal-Kosteffettività (ICER)

L-ICER huwa l-kost żejjed għal kull unità żejda ta' effett fuq is-saħħa meta tagħżel għażla waħda fuq l-aħjar alternattiva li jmiss. Huwa n-numru ewlieni tal-valutazzjoni tat-teknoloġija tas-saħħa. (Meta l-unità tal-effett tkun QALYs, jissejjaħ ukoll il-proporzjon inkrementali tal-kost-utilità, ICUR.)

## Għaliex huwa importanti

Is-sistemi tas-saħħa qatt ma jevalwaw teknoloġija waħidha — dejjem b'mod *inkrementali*, kontra dak li inkella kien isir. NICE jqabbel l-ICER ta' teknoloġija mal-limitu tiegħu ta' **£20,000–£30,000 għal kull QALY**; l-istitut ICER tal-Istati Uniti jirrapporta fuq $50,000–$200,000/QALY; il-Kanada taħdem b'madwar CAD$50,000/QALY. Jekk il-prodott tiegħek "jistħoqqlu" lil servizz tas-saħħa nazzjonali huwa, formalment, jekk l-ICER tiegħu jgħaddix il-limitu lokali. Ara [il-limiti tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/).

## Il-matematika

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

Regoli ta' interpretazzjoni:

- ΔC &lt; 0, ΔE &gt; 0: l-għażla l-ġdida **tiddomina** — irħas u aħjar; m'hemmx bżonn ta' proporzjon.
- ΔC &gt; 0, ΔE &gt; 0: ikkalkula l-ICER, qabblu mal-limitu λ; adotta jekk ICER &lt; λ.
- ΔC &gt; 0, ΔE &lt; 0: l-għażla l-ġdida hija ddominata — irrifjuta.
- Il-proporzjonijiet iġibu ruħhom ħażin qrib ΔE = 0 — ippreferi [il-benefiċċju monetarju nett](../il-benefiċċju-monetarju-nett/) għall-klassifikazzjoni.

Il-komparatur irid ikun l-*aħjar għażla mhux iddominata li jmiss*, mhux "ma nagħmlu xejn" — ara [id-dominanza u l-fruntiera tal-effiċjenza](../id-dominanza-u-l-fruntiera-tal-effiċjenza/).

## Eżempju maħdum

Servizz ta' monitoraġġ mill-bogħod għal pazjenti b'insuffiċjenza tal-qalb, għal kull 1,000 pazjent fis-sena, meta mqabbel mal-kura tas-soltu:

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

£12,000/QALY huwa komdu taħt il-limitu ta' £20,000 ta' NICE — każ qawwi. Innota kif il-kost *nett* jimporta: mingħajr il-kumpens ta' £600,000 l-ICER ikun £36,000/QALY u l-każ aktarx ifalli. Il-kumpensi tal-kostijiet u l-kwalità tal-evidenza tagħhom huma fejn dawn l-analiżi jintrebħu u jintilfu (ara [il-kostijiet aktar 'il quddiem evitati](../kostijiet-aktar-il-quddiem-evitati/)).

## Rabta mal-inġinerija tas-softwer

Id-dixxiplina tal-ICER tittrasferixxi kompletament għal deċiżjonijiet tal-inġinerija:

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

— kost inkrementali għal kull deploy żejjed, għal kull siegħa ta' inġinier iffrankata, għal kull inċident evitat — dejjem kontra l-aħjar alternattiva li jmiss, mhux kontra li ma tagħmel xejn. Iż-żewġ drawwiet li jistħoqq tisraq: (1) *semmi l-komparatur b'mod espliċitu*; il-biċċa l-kbira tal-pretensjonijiet ta' ROI ta' għodod bil-moħbi jqabblu ma' raġel tat-tiben; (2) *nnetta l-kostijiet l-ewwel* — għodda li tiswa £100k iżda tneħħi £80k ta' nfiq eżistenti għandha ΔC = £20k.

## Nases komuni

- **Tqabbil ta' ICER bejn muniti mingħajr pass espliċitu ta' konverżjoni**: ICER ikkalkulat fil-munita ta' pajjiż wieħed irid jiġi kkonvertit b'metodu ddikjarat qabel tqabblu mal-limitu ta' pajjiż ieħor — ara [it-tqabbil tal-ICER bejn muniti](../it-tqabbil-tal-icer-bejn-muniti/) għaliex l-għażla tal-fattur ta' konverżjoni (il-parità tas-setgħa tal-akkwist kontra r-rata tal-kambju tas-suq) tista' hija stess taqleb id-deċiżjoni ta' adozzjoni.
- **Manipulazzjoni tal-komparatur**: tqabbil ma' linja bażi antikwata jew artifiċjalment ħażina jkabbar ΔE u jfaħħar l-ICER.
- **Medji minflok inkrementi**: il-kost għal kull QALY ta' programm sħiħ mhux l-ICER li tespandih jew tadottah.
- **Adorazzjoni tal-istima waħda**: l-ICERs huma proporzjonijiet ta' żewġ differenzi inċerti; irrapporta l-inċertezza permezz ta' [PSA u CEACs](../l-analiżi-probabilistika-tas-sensittività/).
- **ICERs negattivi huma ambigwi** (irħas-u-aħjar kontra aktar għali-u-agħar jagħtu l-istess sinjal) — qatt tirrapporta ICER negattiv mingħajr ma tgħid f'liema kwadrant jinsab.

## Sorsi

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
