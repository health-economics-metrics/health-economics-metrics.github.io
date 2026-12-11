# Neto monetārais ieguvums (NMB)

NMB rentabilitātes rezultātu pārvērš vienā naudas vērtībā: veselības ieguvums, novērtēts pēc gatavības maksāt sliekšņa, mīnus izmaksas. Tā dvīnis, neto veselības ieguvums (NHB), to pašu likumu izsaka veselības vienībās.

## Kāpēc tas ir svarīgi

Attiecības ([ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/)) ir neērtas: tās uzsprāgst pie gandrīz nulles efekta, tās nevar vidējot pa nenoteiktības izlozēm un nevar tīri ranžēt trīs vai vairāk variantus. NMB to visu atrisina — tas ir lineārs, tāpēc var ranžēt variantus, vidējot Montekarlo izlozes un sadalīt ieguldījumus. Tā ir arī veselības ekonomikas matemātikas forma, ko katrs inženieris jau pazīst: *vērtība mīnus izmaksas*.

## Matemātika

```
NMB = (ΔE × λ) − ΔC
NHB = ΔE − (ΔC / λ)

ΔE = incremental effect (e.g., QALYs)
ΔC = incremental cost
λ  = willingness-to-pay threshold (see willingness-to-pay-thresholds.md)

Decision rule: adopt if NMB > 0 (equivalently NHB > 0).
Among alternatives: choose the highest NMB.
```

NMB &gt; 0 ⇔ ICER &lt; λ (kad ΔE &gt; 0), tāpēc abi likumi sakrīt — NMB vienkārši uzvedas labāk.

## Izstrādāts piemērs

Trīs varianti diabēta pakalpojumam, uz 1 000 pacientiem, λ = £20 000 par QALY:

```
Option           ΔC          ΔE (QALYs)   NMB = 20,000×ΔE − ΔC
App + coaching   £400,000    30           600,000 − 400,000 = £200,000
App only         £150,000    12           240,000 − 150,000 = £90,000
Extra clinics    £700,000    32           640,000 − 700,000 = −£60,000
```

Papildu klīnikas iegūst visvairāk QALY, bet pie šī sliekšņa iznīcina vērtību (NMB &lt; 0). Uzvar lietotne + apmācība. Ievērojiet, ka NMB ļauj *ranžēt visus trīs uzreiz* — pāru ICER prasītu robežas procedūru no [dominances un efektivitātes robežas](../dominance-un-efektivitātes-robeža/) un nonāktu pie tās pašas atbildes.

Uzvarētāja NHB skatījums: 30 − 400 000/20 000 = 30 − 20 = **10 neto QALY** — veselība, kas iegūta virs tā, ko tā pati nauda citur būtu saražojusi.

## Saistība ar programmatūras inženieriju

`(ietaupītās stundas × pilnā stundas likme) − rīka izmaksas` — ikdienas rīku biznesa pamatojums — burtiski ir NMB aprēķins ar λ = inženiera pilnās izmaksas. Divi uzlabojumi, ko dod veselības ekonomika:

- **Padariet λ par mainīgo, nevis konstanti.** Attēlojiet NMB atkarībā no λ ("inženiera stundas vērtība") un parādiet, kur lēmums mainās; dažādas ieinteresētās puses tad var piemērot savu vērtējumu, nepārrēķinot jūsu matemātiku.
- **NHB domāšana**: "šī platforma ietaupa 5 000 inženiera stundas, bet patērē budžetu, kas būtu nopircis 3 000 līgumdarbinieku jaudas stundas — neto 2 000 stundas" piespiež salīdzināt alternatīvās izmaksas jaudas vienībās. Skatiet [alternatīvās izmaksas](../alternatīvās-izmaksas/).

## Biežākās kļūdas

- **Sliekšņa slēpšana**: NMB bez norādīta λ ir bezjēdzīgs; ziņojiet NMB pie £20 tūkst. un £30 tūkst. vai uzzīmējiet līkni.
- **NMB lietošana sīku efektu atmazgāšanai**: milzīga populācija reiz niecīgs efekts uz cilvēku var dot lielu NMB — līdzās ziņojiet efektus uz cilvēku.
- **Aizmiršana, ka NMB manto katru nenoteiktību** ΔC un ΔE — apvienojiet ar [varbūtīgo jutīguma analīzi](../varbūtīgā-jutīguma-analīze/).

## Avoti

- York Health Economics Consortium glossary: net monetary benefit. <https://yhec.co.uk/glossary/net-monetary-benefit/>
- Stinnett AA, Mullahy J. "Net health benefits: a new framework for the analysis of uncertainty in cost-effectiveness analysis." <https://pmc.ncbi.nlm.nih.gov/articles/PMC2528971/>
