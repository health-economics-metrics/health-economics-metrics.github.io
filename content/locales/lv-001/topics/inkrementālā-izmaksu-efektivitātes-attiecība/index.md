# Inkrementālā izmaksu efektivitātes attiecība (ICER)

ICER ir papildu izmaksas par papildu veselības efekta vienību, kad vienu variantu izvēlaties nākamās labākās alternatīvas vietā. Tas ir veselības tehnoloģiju novērtējuma virsraksta skaitlis. (Kad efekta vienība ir QALY, to sauc arī par inkrementālo izmaksu-lietderības attiecību, ICUR.)

## Kāpēc tas ir svarīgi

Veselības sistēmas tehnoloģiju nekad nevērtē atsevišķi — vienmēr *inkrementāli*, pret to, kas citādi tiktu darīts. NICE salīdzina tehnoloģijas ICER ar savu slieksni **£20 000–£30 000 par QALY**; ASV ICER institūts ziņo diapazonā $50 000–$200 000 par QALY; Kanāda strādā ar aptuveni CAD$50 000 par QALY. Vai jūsu produkts nacionālajam veselības dienestam ir "tā vērts", formāli nozīmē, vai tā ICER pārsniedz vietējo slieksni. Skatiet [gatavības maksāt sliekšņus](../gatavības-maksāt-sliekšņi/).

## Matemātika

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

Interpretācijas likumi:

- ΔC &lt; 0, ΔE &gt; 0: jaunais variants **dominē** — lētāks un labāks; attiecība nav vajadzīga.
- ΔC &gt; 0, ΔE &gt; 0: aprēķiniet ICER, salīdziniet ar slieksni λ; pieņemiet, ja ICER &lt; λ.
- ΔC &gt; 0, ΔE &lt; 0: jaunais variants ir dominēts — noraidiet.
- Attiecības uzvedas slikti pie ΔE = 0 — ranžēšanai dodiet priekšroku [neto monetārajam ieguvumam](../neto-monetārais-ieguvums/).

Salīdzinājumam jābūt *nākamajam labākajam nedominētajam variantam*, nevis "nedarīt neko" — skatiet [dominanci un efektivitātes robežu](../dominance-un-efektivitātes-robeža/).

## Izstrādāts piemērs

Attālās uzraudzības pakalpojums sirds mazspējas pacientiem, uz 1 000 pacientiem gadā, salīdzinājumā ar parasto aprūpi:

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

£12 000 par QALY ir krietni zem NICE £20 000 sliekšņa — spēcīgs pamatojums. Ievērojiet, cik svarīgas ir *neto* izmaksas: bez £600 000 kompensācijas ICER būtu £36 000 par QALY, un pamatojums, visticamāk, izgāztos. Tieši izmaksu kompensācijās un to pierādījumu kvalitātē šīs analīzes uzvar vai zaudē (skatiet [novērstās turpmākās izmaksas](../novērstās-turpmākās-izmaksas/)).

## Saistība ar programmatūras inženieriju

ICER disciplīna pilnībā pārnesama uz inženierijas lēmumiem:

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

— inkrementālās izmaksas par papildu izvietojumu, par ietaupītu inženiera stundu, par novērstu incidentu — vienmēr pret nākamo labāko alternatīvu, nevis pret neko nedarīšanu. Divi paradumi, ko vērts nozagt: (1) *skaidri nosaukt salīdzinājumu*; lielākā daļa rīku ROI apgalvojumu slepeni salīdzina ar salmu vīru; (2) *vispirms izmaksas neto* — rīkam, kas maksā £100 tūkst., bet izspiež £80 tūkst. esošu izdevumu, ΔC = £20 tūkst.

## Biežākās kļūdas

- **ICER salīdzināšana starp valūtām bez skaidra konvertācijas soļa**: vienas valsts valūtā aprēķinātu ICER pirms salīdzināšanas ar citas valsts slieksni jākonvertē ar norādītu metodi — skatiet [starpvalūtu ICER salīdzinājumu](../starpvalūtu-icer-salīdzinājums/), kāpēc konvertācijas faktora izvēle (pirktspējas paritāte vai tirgus kurss) pati var apgriezt pieņemšanas lēmumu.
- **Spēles ar salīdzinājumu**: salīdzināšana ar novecojušu vai mākslīgi sliktu bāzi uzpūš ΔE un glaimo ICER.
- **Vidējie, nevis pieaugumi**: visas programmas izmaksas par QALY nav tās paplašināšanas vai ieviešanas ICER.
- **Punktveida novērtējuma pielūgšana**: ICER ir divu nenoteiktu starpību attiecība; ziņojiet nenoteiktību ar [PSA un CEAC](../varbūtīgā-jutīguma-analīze/).
- **Negatīvi ICER ir divdomīgi** (lētāks un labāks un dārgāks un sliktāks dod vienu zīmi) — nekad neziņojiet negatīvu ICER, nepasakot, kurā kvadrantā tas ir.

## Avoti

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
