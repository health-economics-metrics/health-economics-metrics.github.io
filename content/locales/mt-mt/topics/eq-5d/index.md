# EQ-5D

EQ-5D huwa l-kwestjonarju standardizzat tal-grupp EuroQol biex jitkejjel il-kwalità tal-ħajja relatata mas-saħħa. Huwa l-istrument li jipproduċi l-piżijiet tal-utilità fi ħdan il-biċċa l-kbira tal-kalkoli tal-[QALY](../is-sena-ta-ħajja-aġġustata-skont-il-kwalità/) — il-każ ta' referenza ta' NICE jsemmih bħala l-miżura preferuta għall-adulti.

## Għaliex huwa importanti

Kull prodott tas-saħħa diġitali li jrid jiddikjara QALYs jeħtieġ utilitajiet minn strument ivvalidat, u EQ-5D huwa l-awtomatiku fir-Renju Unit u f'ħafna mill-Ewropa. Huwa qasir biżżejjed biex jiġi inkorporat f'app (5 mistoqsijiet + skala viżiva), li jfisser li prodotti tas-softwer jistgħu jiġbru data ta' riżultati ta' kwalità HTA bħala effett sekondarju tal-użu normali — vantaġġ strutturali fuq il-mediċini, li jeħtieġu studji ddedikati.

## Il-matematika

L-EQ-5D-5L jistaqsi mistoqsija waħda f'kull waħda minn **5 dimensjonijiet** — mobilità, kura personali, attivitajiet tas-soltu, uġigħ/skumdità, ansjetà/dipressjoni — kull waħda mwieġba f'**5 livelli** (l-ebda problema … problemi estremi), flimkien ma' skala analoga viżiva ta' 0–100 (EQ VAS).

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

L-aritmetika tal-QALY imbagħad tkompli bħala `duration × utility`.

## Eżempju maħdum

App ta' riabilitazzjoni muskoloskeletali tkejjel l-EQ-5D-5L fil-bidu u wara 6 xhur għal 1,000 utent li lestew.

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

Meta mqabbel ma' bidla ta' grupp ta' kontroll ta' 0.03 (irkupru naturali), il-gwadann attribwibbli huwa 0.06 QALYs għal kull utent. Imfisser fi flus b'£20,000–£30,000/QALY: **£1,200–£1,800 ta' valur ta' saħħa għal kull utent li lesta** — in-numru li jankra n-negozjati tal-prezz tal-app ma' min iħallas. (Id-differenzi klinikament importanti minimi għall-indiċi EQ-5D ġeneralment ikunu fil-medda 0.03–0.08, għalhekk 0.06 hija plawsibbli iżda trid tgħaddi t-tqabbil mal-kontroll; ara [ir-riżultati rrappurtati mill-pazjent](../ir-riżultati-rrappurtati-mill-pazjent/).)

## Rabta mal-inġinerija tas-softwer

- **Instrumentah.** EQ-5D fir-reġistrazzjoni u f'intervalli ta' segwitu huwa ftit skrins ta' UI; il-ħlas huwa evidenza ta' kwalità HTA. Ikseb liċenzja minn EuroQol (meħtieġa, b'xejn għal xi użi).
- **Uża s-sett ta' valuri t-tajjeb** għall-pajjiż tal-implimentazzjoni — l-istess tweġibiet jingħataw punteġġ differenti fir-Renju Unit meta mqabbel mal-Ġermanja jew il-Ġappun.
- **Lezzjoni tad-disinn**: EQ-5D juri kif stħarriġ standardizzat ċkejken flimkien ma' funzjoni ta' punteġġ ippubblikata jagħti indiċi wieħed komparabbli. Dak huwa l-mudell għal kwalunkwe indiċi kredibbli tal-esperjenza tal-iżviluppatur ukoll — strument standardizzat, piżijiet ippubblikati, mhux impressjonijiet ad hoc. Ara [SPACE u DevEx](../space-u-devex/).

## Nases komuni

- **Qabel/wara mingħajr komparatur** — ir-regressjoni lejn il-medja u l-irkupru naturali jkabbru gwadanji naive.
- **Preġudizzju tas-superstiti**: li tkejjel biss l-utenti li baqgħu involuti (ara [iż-żamma u t-tluq](../iż-żamma-u-t-tluq/)).
- **Tħallat verżjonijiet 3L u 5L jew settijiet ta' valuri** bejn studji — numri sistematikament differenti.
- **Effetti ta' saqaf** f'popolazzjonijiet milquta ftit: ħafna utenti jieħdu punteġġ qrib 1.0 fil-bidu, u ma jħallux spazju biex jintwera gwadann.
- **Tittratta sett ta' valuri bħala li jiġġustifika lilu nnifsu**: in-numri tal-utilità li sett ta' valuri jagħti kienu nfushom miksuba mill-pubbliku permezz ta' stħarriġ ta' skambju taż-żmien (jew ieħor ibbażat fuq għażla) — ara [Il-Kisba tal-Utilità bl-Iskambju taż-Żmien (TTO)](../il-kisba-tal-utilità-bl-iskambju-taż-żmien/) għal kif.

## Sorsi

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
