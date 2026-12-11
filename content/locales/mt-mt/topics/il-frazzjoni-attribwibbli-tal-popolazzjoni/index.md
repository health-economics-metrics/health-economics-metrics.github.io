# Il-Frazzjoni Attribwibbli tal-Popolazzjoni (PAF)

Il-PAF hija l-proporzjon tal-piż ta' marda jew riżultat f'popolazzjoni li huwa attribwibbli għal espożizzjoni speċifika għal fattur ta' riskju — is-sehem li kien jisparixxi li kieku l-espożizzjoni titneħħa kompletament. Tikkonverti "dan il-fattur ta' riskju jirdoppja ċ-ċansijiet tiegħek" f'numru fil-livell tal-popolazzjoni li kummissjonarju jista' verament jippjana madwaru: kemm każijiet, u kemm kost, espożizzjoni partikolari verament tistħoqqilha tiġri warajha.

## Għaliex huwa importanti

Levin introduċa l-PAF fl-1953 biex iwieġeb mistoqsija dejqa u konkreta: kieku ħadd ma jpejjep, kemm mill-kanċer tal-pulmun kien jisparixxi? L-istess aritmetika issa tkejjel l-ippjanar nazzjonali tal-prevenzjoni kullimkien minn strateġiji tat-tabakk u tal-obeżità sal-klassifiki tal-fatturi ta' riskju tal-istudju Global Burden of Disease tad-WHO, għax riskju relattiv waħdu ma jgħid xejn dwar l-impatt — fattur ta' riskju jista' jirdoppja ċ-ċansijiet ta' avveniment rari u bilkemm iċaqlaq il-piż tal-marda tal-popolazzjoni, jew jgħolli ftit biss iċ-ċansijiet ta' avveniment komuni u xorta jammonta għal sehem enormi tal-każijiet. Il-PAF hija dik li tittrasforma "il-fattur ta' riskju X huwa perikoluż" f'"li tneħħi l-fattur ta' riskju X kien jipprevjeni dan in-numru ta' każijiet fis-sena", li huwa n-numru li l-każ ta' negozju ta' programm ta' prevenzjoni verament jeħtieġ. Ara [l-ekonomija tal-prevenzjoni](../l-ekonomija-tal-prevenzjoni/) għal kemm jiswa li taġixxi fuq dak in-numru ladarba jkollok.

## Il-matematika

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

Il-PAF jiżdied kemm mal-prevalenza tal-espożizzjoni kif ukoll mar-riskju relattiv — riskju relattiv elevat modestament (ngħidu 1.5×) imwaħħal ma' espożizzjoni komuni ħafna jista' jipproduċi PAF akbar minn riskju relattiv drammatiku (ngħidu 5×) imwaħħal ma' waħda rari. Dik hija r-raġuni kollha li jeżisti bħala numru distint mir-riskju relattiv.

## Eżempju maħdum

Fattur ta' riskju huwa preżenti fi 30% ta' popolazzjoni (`prevalence_exposed = 0.3`) u jgħolli r-riskju tar-riżultat b'2.5 darbiet (`relative_risk = 2.5`):

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

Ftit anqas minn terz tal-piż annwali ta' dan ir-riżultat huwa attribwibbli għall-espożizzjoni — li telimina kompletament (il-limitu teoretiku; l-ebda intervent reali ma jikseb tneħħija ta' 100% tal-espożizzjoni) kien jipprevjeni madwar 310 mill-1,000 każ kull sena.

## Rabta mal-inġinerija tas-softwer

Il-PAF hija l-verżjoni epidemjoloġika ta' "kemm mill-volum tal-inċidenti tagħna huwa attribwibbli għal din il-kawża għerq waħda?" — l-istess forma ta' mistoqsija li t-timijiet jistaqsu meta jkejlu klassi speċifika ta' deploy jew dipendenza kontra l-inċidenti totali fil-produzzjoni, minflok jittrattaw kull inċident bħala li jistħoqqlu jissewwa bl-istess mod. Kategorija ta' kawża għerq preżenti f'sehem kbir ta' deploys b'riskju relattiv modest biss li tikkawża inċident tista' tegħleb kategorija rari b'riskju relattiv għoli għal fejn tonfoq l-isforz tal-inġinerija l-ewwel — eżattament id-dehra tal-PAF, tradotta.

## Nases komuni

- **Għadd ta' PAFs bejn fatturi ta' riskju**: il-PAFs għal bosta fatturi li jaffettwaw l-istess riżultat ma jingħaddux għal 100% — jistgħu jaqbżuh fit-total, għax il-fatturi jinteraġixxu u jaqsmu mogħdijiet kawżali. Ittratta kull PAF bħala "kieku dan il-fattur waħdu jitneħħa", qatt bħala tqassim tar-riskju totali.
- **Trapjant ta' riskju relattiv bejn popolazzjonijiet**: riskju relattiv stmat f'popolazzjoni waħda (prevalenza bażi differenti tal-espożizzjoni, fatturi ta' konfużjoni differenti) jikkalkula PAF qarrieqi meta jiġi applikat għall-prevalenza tal-espożizzjoni ta' popolazzjoni differenti.
- **Tħawwad il-PAF mar-riskju attribwibbli fl-esposti**: il-PAF huwa fil-livell tal-popolazzjoni u jiddependi mill-prevalenza tal-espożizzjoni; ir-riskju attribwibbli fl-esposti huwa fil-livell individwali u le. Iwieġbu mistoqsijiet differenti — tikkwotax wieħed biex twieġeb l-ieħor.

## Sorsi

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
