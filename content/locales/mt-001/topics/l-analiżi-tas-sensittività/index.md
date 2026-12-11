# L-Analiżi tas-Sensittività

L-analiżi deterministika tas-sensittività (DSA) tvarja suppożizzjoni waħda kull darba fuq medda plawsibbli biex tara jekk il-konklużjoni tibqax tgħodd. Il-viżwalizzazzjoni standard hija dijagramma tat-tornado: parametri klassifikati skont kemm ibiddlu r-riżultat.

## Għaliex huwa importanti

Kull mudell ekonomiku huwa mibni fuq stimi — ħin iffrankat, adozzjoni, kostijiet tal-unità. Il-valutazzjoni tat-teknoloġija tas-saħħa tirrifjuta li taċċetta stima waħda ("ir-ROI huwa 340%") mingħajr evidenza li l-konklużjoni hija soda quddiem nuqqas ta' qbil raġonevoli dwar l-inputs. Dijagramma tat-tornado tgħid lil min jiddeċiedi *liema suppożizzjoni għandu jinterroga*: jekk il-każ jaħdem biss meta l-aktar parametru kontestat ikun fit-tarf ottimist, kulħadd jista' jara dan minnufih.

Din hija l-aktar drawwa trasferibbli mill-ekonomija tas-saħħa għall-każijiet ta' negozju tas-softwer.

## Il-matematika

Għal kull parametru p b'medda plawsibbli [p_low, p_high]:

```
Result_low  = model(p = p_low,  all others at base case)
Result_high = model(p = p_high, all others at base case)
Swing(p)    = |Result_high − Result_low|
```

Ikklassifika l-parametri skont il-varjazzjoni; ipplottja bars orizzontali madwar ir-riżultat tal-każ bażi. Varjanti: DSA ta' żewġ direzzjonijiet (tvarja żewġ parametri fuq grilja), analiżi tal-limitu (issib il-valur tal-parametru fejn id-deċiżjoni tinqaleb).

## Eżempju maħdum

Assistent AI għall-kodifikazzjoni għal 200 żviluppatur. Każ bażi: liċenzja ta' £39 kull żviluppatur fix-xahar; 30 minuta ffrankati kuljum kull żviluppatur; kost mgħobbi £60 fis-siegħa; 220 jum tax-xogħol.

```
Base-case annual benefit = 200 × 0.5h × 220 × £60 = £1,320,000
Annual cost              = 200 × £39 × 12         = £93,600
Base-case net            = £1,226,400
```

Tornado (parametru wieħed kull darba):

```
Time saved 0.1–1.0 h/day: net = £170,400 … £2,546,400   (swing £2.38M) ← dominates
Loaded cost £40–£80/h:    net = £786,400 … £1,666,400   (swing £0.88M)
Working days 200–240:     net = £1,106,400 … £1,346,400 (swing £0.24M)
Licence £30–£50/mo:       net = £1,248,000 … £1,200,000 (swing £48k)
```

Analiżi tal-limitu: il-benefiċċju nett jilħaq iż-żero għal madwar **2.1 minuti kuljum** iffrankati. Id-deċiżjoni mhix sensittiva għall-prezz tal-liċenzja u tiddependi kompletament mill-istima tal-ħin iffrankat — għalhekk kejjel dik, mhux il-bqija. (U ftakar li r-riżultat huwa kapaċità, mhux flus — ara [li jħoll il-flus kontra li ma jħollhomx](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/).)

## Rabta mal-inġinerija tas-softwer

L-inġiniera diġà jagħmlu dan l-istint bħala "x'jiġri jekk ninsabu żbaljati dwar X?" — id-DSA sempliċiment tagħmlu sistematiku u viżibbli. Poġġi dijagramma tat-tornado f'kull proposta ta' għodda, pjan ta' kapaċità, u analiżi "tibni jew tixtri". Tikkonverti argumenti dwar min għandu l-instint it-tajjeb fi ftehim dwar liema parametru għandu jitkejjel — spiss permezz ta' pilot, li l-valur tiegħu nnifsu jista' jingħata prezz (ara [il-valur mistenni tal-informazzjoni perfetta](../il-valur-mistenni-tal-informazzjoni-perfetta/)).

## Nases komuni

- **Meded magħżula biex ifaħħru**: ±10% madwar kull input irrispettivament mill-inċertezza reali. Stimi ta' ħin iffrankat jistħoqqilhom ±80%; prezzijiet tal-liċenzji ±10%.
- **Wieħed kull darba jitlef l-interazzjonijiet** — parametri korrelati (adozzjoni u ħin iffrankat) jeħtieġu analiżi f'żewġ direzzjonijiet jew [analiżi probabilistika tas-sensittività](../l-analiżi-probabilistika-tas-sensittività/) sħiħa.
- **Li tagħmel l-analiżi u tinjoraha**: jekk it-tornado jgħid li l-każ jiddependi minn numru artab wieħed, il-pass li jmiss huwa l-kejl, mhux l-approvazzjoni.

## Sorsi

- York Health Economics Consortium glossary: deterministic sensitivity analysis. <https://yhec.co.uk/glossary/deterministic-sensitivity-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
