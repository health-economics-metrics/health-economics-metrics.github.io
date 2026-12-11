# Is-Sena ta' Ħajja Aġġustata skont il-Kwalità (QALY)

QALY hija sena waħda ta' ħajja mgħixa f'saħħa perfetta. Tikkombina *kemm* jgħixu n-nies ma' *kemm tajjeb* jgħixu, b'mod li sena f'saħħa fqira tgħodd anqas minn QALY waħda — u hekk interventi tas-saħħa kompletament differenti jsiru komparabbli fuq skala waħda.

## Għaliex huwa importanti

Il-QALY hija l-munita komuni tal-valutazzjoni tat-teknoloġija tas-saħħa. NICE (l-Ingilterra) jivvaluta l-gwadanji tas-saħħa b'**£20,000–£30,000 għal kull QALY**: intervent li jixtri QALYs irħas minn dak il-limitu normalment jiġi rrakkomandat; wieħed li jixtrihom aktar għaljin normalment jiġi miċħud. Dan in-numru wieħed huwa kif servizz tas-saħħa nazzjonali jqabbel mediċina tal-kanċer, sostituzzjoni tal-ġenbejn, u app tat-triaġġ fuq l-istess assi. Jekk is-softwer tiegħek jista' jiddikjara QALYs b'mod kredibbli — billi jipprevjeni deterjorament, iħaffef it-trattament jew itejjeb is-sigurtà — tista' tagħti prezz lill-valur tas-saħħa tiegħu fl-istess munita bħall-mediċina nnifisha.

## Il-matematika

```
QALYs = Σ_i (duration_i × utility_i)

duration_i = years spent in health state i
utility_i  = quality weight of state i, anchored at 1 = perfect health, 0 = dead
             (negative values allowed for states worse than death)
```

Il-piżijiet tal-utilità ġejjin minn strumenti vvalidati, l-aktar komuni [EQ-5D](../eq-5d/). Il-*gwadann* ta' QALY minn intervent huwa d-differenza bejn il-flussi tal-QALY bih u mingħajru, [diskontati](../id-diskontar-u-l-preferenza-taż-żmien/) b'3.5% fis-sena fil-każ ta' referenza ta' NICE.

## Eżempju maħdum

Pazjent jistenna trattament tal-qalb fi stat b'utilità 0.6. It-trattament jerġa' jġibu għal utilità 0.85.

- **Trattat issa**: sena b'0.85 = 0.85 QALYs din is-sena.
- **Trattat wara dewmien ta' 6 xhur**: 0.5 × 0.6 + 0.5 × 0.85 = 0.725 QALYs.
- **Telf ta' QALY għal kull pazjent minħabba d-dewmien**: 0.85 − 0.725 = **0.125 QALYs**.

Imfisser fi flus bil-limitu ta' NICE: 0.125 × £20,000–£30,000 = **£2,500–£3,750 ta' valur ta' saħħa mitluf għal kull pazjent għal kull dewmien ta' 6 xhur**. Jekk softwer li jħaffef il-mogħdija jneħħi dak id-dewmien għal 400 pazjent fis-sena, il-valur tas-saħħa huwa 50 QALY ≈ **£1.0–£1.5 miljun fis-sena** — qabel ma jgħodd kwalunkwe ffrankar operazzjonali.

## Rabta mal-inġinerija tas-softwer

- **Mogħdijiet aktar mgħaġġla = QALYs aktar kmieni.** Kull ħaġa li tqassar [mir-riferiment sat-trattament](../mir-riferiment-sat-trattament/) tikkonverti d-dis-utilità tal-ħin ta' stennija f'gwadann ta' saħħa, ivvalutat bħal fuq.
- **Sigurtà = QALYs ippreservati.** Żbalji fil-mediċini evitati u dijanjożi mitlufa huma telf ta' QALY evitat.
- **Il-QALY hija wkoll mudell għad-disinn ta' metriċi**: kompost ta' kwantità × kwalità, b'piżijiet tal-kwalità miksuba minn strument standardizzat. "Sena ta' inġinier aġġustata skont il-kwalità" (ħin × piż ta' stħarriġ DevEx) hija l-istess kostruzzjoni — ara [SPACE u DevEx](../space-u-devex/).
- Biex tikkonverti QALYs fi flus għal każ ta' negozju, uża [il-benefiċċju monetarju nett](../il-benefiċċju-monetarju-nett/); biex tikkonvertihom f'deċiżjoni, uża [il-limiti tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/).

## Nases komuni

- **Tivvinta piżijiet tal-utilità.** Il-piżijiet iridu jiġu minn strumenti vvalidati (EQ-5D) u settijiet ta' valuri ppubblikati, mhux mill-intuwizzjoni.
- **Tiddikjara QALYs mingħajr mogħdija kawżali.** "L-app tagħna ttejjeb il-benessri" mhix pretensjoni ta' QALY; "tneħħi X ġimgħat ta' stennija fi stat ta' utilità 0.6" hija.
- **Għadd doppju**: li tiddikjara kemm il-gwadann ta' QALY kif ukoll l-iffrankar tal-kostijiet tal-istess deterjorament evitat jeħtieġ attenzjoni li verament ikunu separati.
- **Punti għomja tal-ekwità**: il-QALYs jivvalutaw sena ta' estensjoni tal-ħajja skont l-utilità bażi, li tista' tippreġudika lin-nies b'diżabilità — ir-raġuni li l-ICER (US) jirrapporta wkoll l-evLYG (ara [is-snin ta' ħajja miksuba](../is-snin-ta-ħajja-miksuba/)).

## Sorsi

- NICE glossary: QALY. <https://www.nice.org.uk/glossary?letter=q>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
