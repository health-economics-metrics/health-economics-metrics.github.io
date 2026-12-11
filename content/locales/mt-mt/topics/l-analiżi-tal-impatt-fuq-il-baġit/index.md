# L-Analiżi tal-Impatt fuq il-Baġit (BIA)

Il-BIA tistma x'jagħmel l-adozzjoni ta' intervent lill-**baġit** ta' min iħallas speċifiku fuq is-1–5 snin li jmiss. Twieġeb l-*affordabbiltà*; il-kosteffettività twieġeb il-*valur*. Teknoloġija tista' tkun ta' valur eċċellenti u xorta mhux affordabbli — jew affordabbli u ta' valur fqir. Evalwazzjonijiet serji jeħtieġu t-tnejn.

## Għaliex huwa importanti

Il-mistoqsija tad-direttur finanzjarju qatt mhi "x'inhu l-ICER?" — hija "x'jagħmel dan lill-baġit tas-sena d-dieħla?" Il-gwida ta' prattika tajba tal-ISPOR (l-istandard tal-qasam) tispeċifika: il-perspettiva ta' min iħallas stess, orizzont ta' 1–5 snin, flussi ta' flus annwali *mhux diskontati*, kurvi realistiċi ta' adozzjoni, u inċertezza permezz ta' xenarji (mhux probabilistika). NICE jeħtieġ informazzjoni dwar l-impatt fuq il-baġit flimkien mal-kosteffettività; prodott b'impatt nazzjonali fuq il-baġit 'il fuq minn ~£20M fis-sena fl-Ingilterra jqajjem negozjati kummerċjali irrispettivament mill-ICER tiegħu.

## Il-matematika

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

Għażliet ewlenin ta' mudellar: it-tkabbir tal-popolazzjoni eliġibbli, il-kurva ta' adozzjoni (l-adozzjoni qatt mhi immedjata), dak li l-għażla l-ġdida tissostitwixxi, u kwalunkwe domanda li *tinduċi* (aċċess aktar faċli → aktar utenti).

## Eżempju maħdum

Min iħallas li jkopri 2M persuna jikkunsidra terapewtika diġitali bi £300 għal kull pazjent fis-sena; 1.5% tal-membri eliġibbli (30,000); adozzjoni 20% → 40% → 60% fuq 3 snin; kull utent jissostitwixxi £120 fis-sena ta' kura oħra.

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

Anke jekk l-ICER tal-prodott huwa eċċellenti ta' £8,000/QALY, min iħallas irid isib £3.24M ta' *flus ġodda* sas-sena 3 — il-£120 sostitwiti huma mifruxin irqaq fuq linji oħra tal-baġit u mhux se jinħelsu bħala flus (ara [flus li jinħelsu kontra dawk li ma jinħelsux](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/)). Din hija r-raġuni għaliex il-valur għal kull unità u l-affordabbiltà huma ostakli separati.

## Rabta mal-inġinerija tas-softwer

Il-BIA hija eżattament il-kumpliment li jħares lejn is-CFO għal pretensjoni ta' ROI għal kull post: "hija kosteffettiva għal kull żviluppatur, iżda nistgħu naffordjaw implimentazzjoni fl-organizzazzjoni kollha din is-sena fiskali?" Immudella s-saffi tal-liċenzji, kurva S ta' adozzjoni, nefqa sostitwita fuq għodod li tinħeles bħala flus biss meta l-kuntratti qodma verament jispiċċaw, u użu indott (CI irħas → aktar CI). Li tippreżenta tabella tal-impatt fuq il-baġit ta' 3 snin maġenb ir-ROI huwa dak li jagħmel proposta ta' għodod tal-intrapriża kredibbli finanzjarjament. Il-qsim ta' total ippubblikat tal-impatt fuq il-baġit bejn siti, koorti jew snin finanzjarji — b'mod li l-partijiet jaqblu eżattament maċ-ċifra ppubblikata — huwa preċiżament [it-tqassim tal-kost bil-ċenteżmi eżatti](../it-tqassim-tal-kost-bil-ċenteżmi-eżatti/); it-tqassim tal-ħafna linji li jitimgħu t-total fl-ewwel lok huwa [l-għadd sikur tal-munita tal-kostijiet](../l-għadd-sikur-tal-munita-tal-kostijiet/).

## Nases komuni

- **Fantasija ta' adozzjoni immedjata**: l-impatt tas-sena 1 ikkalkulat f'adozzjoni fi stat stabbli.
- **Tgħodd kost sostitwit bħala flus** meta huwa kapaċità mifruxa.
- **Tinjora d-domanda indotta** — it-titjib fl-aċċess ikabbar l-użu tal-popolazzjoni eliġibbli.
- **Tħawwad l-orizzonti u d-diskontar tal-BIA u tas-CEA**: il-BIA hija ta' orizzont qasir, mhux diskontata, speċifika għal min iħallas — mid-disinn.

## Sorsi

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
