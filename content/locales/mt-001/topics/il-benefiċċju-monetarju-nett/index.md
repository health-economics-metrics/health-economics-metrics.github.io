# Il-Benefiċċju Monetarju Nett (NMB)

L-NMB jikkonverti riżultat ta' kosteffettività f'valur wieħed fi flus: il-gwadann ta' saħħa bi prezz tal-limitu tar-rieda li tħallas, nieqes il-kost. It-tewmi tiegħu, il-Benefiċċju Nett tas-Saħħa (NHB), jesprimi l-istess regola f'unitajiet ta' saħħa.

## Għaliex huwa importanti

Il-proporzjonijiet ([ICERs](../il-proporzjon-inkrementali-tal-kosteffettività/)) huma skomdi: jisplodu qrib effett żero, ma jistgħux jittieħdu medja fuq kampjuni tal-inċertezza, u ma jistgħux jikklassifikaw tliet għażliet jew aktar b'mod nadif. L-NMB isewwi dan kollu — huwa lineari, għalhekk tista' tikklassifika għażliet, tieħu medja tal-kampjuni Monte Carlo, u tiddekomponi l-kontribuzzjonijiet. Huwa wkoll il-forma tal-matematika tal-ekonomija tas-saħħa li kull inġinier diġà jaf: *valur nieqes il-kost*.

## Il-matematika

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB &gt; 0 ⇔ ICER &lt; λ (meta ΔE &gt; 0), għalhekk iż-żewġ regoli jaqblu — l-NMB sempliċiment iġib ruħu aħjar.

## Eżempju maħdum

Tliet għażliet għal servizz tad-dijabete, għal kull 1,000 pazjent, λ = £20,000/QALY:

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

Il-kliniċi żejda jiksbu l-aktar QALYs iżda jeqirdu l-valur f'dan il-limitu (NMB &lt; 0). L-app + coaching tirbaħ. Innota li l-NMB jippermettilek *tikklassifika t-tlieta f'daqqa* — ICERs f'pari jeħtieġu l-proċedura tal-fruntiera f'[id-dominanza u l-fruntiera tal-effiċjenza](../id-dominanza-u-l-fruntiera-tal-effiċjenza/), u jaslu għall-istess tweġiba.

Il-fehma NHB tar-rebbieħ: 30 − 400,000/20,000 = 30 − 20 = **10 QALYs netti** — is-saħħa miksuba lil hinn minn dak li l-istess flus kienu jipproduċu x'imkien ieħor.

## Rabta mal-inġinerija tas-softwer

`(sigħat iffrankati × rata mgħobbija għal kull siegħa) − kost tal-għodda` — il-każ ta' negozju tal-għodod ta' kuljum — huwa litteralment kalkolu NMB b'λ = kost mgħobbi tal-inġinier. Żewġ titjib li żżid l-ekonomija tas-saħħa:

- **Agħmel λ varjabbli, mhux kostanti.** Ipplottja l-NMB kontra λ ("il-valur ta' siegħa ta' inġinier") u uri fejn id-deċiżjoni tinqaleb; partijiet interessati differenti mbagħad jistgħu japplikaw il-valutazzjoni tagħhom mingħajr ma jerġgħu jagħmlu l-matematika tiegħek.
- **Ħsieb NHB**: "din il-pjattaforma tiffranka 5,000 siegħa ta' inġinier iżda tikkonsma baġit li kien jixtri 3,000 siegħa ta' inġinier ta' kapaċità ta' kuntratturi — nett 2,000 siegħa" tisforza t-tqabbil tal-kost ta' opportunità f'unitajiet ta' kapaċità. Ara [il-kost ta' opportunità](../il-kost-ta-opportunità/).

## Nases komuni

- **Taħbi l-limitu**: NMB hija bla tifsira mingħajr ma tiddikjara λ; irrapporta l-NMB b'£20k u £30k, jew ipplottja l-kurva.
- **Tuża l-NMB biex taħsel effetti ċkejkna**: popolazzjoni enormi ma' effett negliġibbli għal kull persuna tista' tipproduċi NMB kbira — irrapporta l-effetti għal kull persuna maġenbha.
- **Tinsa li l-NMB tiret kull inċertezza** f'ΔC u ΔE — ħallatha ma' [analiżi probabilistika tas-sensittività](../l-analiżi-probabilistika-tas-sensittività/).

## Sorsi

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
