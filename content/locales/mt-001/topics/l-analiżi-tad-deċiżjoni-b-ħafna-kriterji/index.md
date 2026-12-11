# L-Analiżi tad-Deċiżjoni b'Ħafna Kriterji (MCDA)

L-analiżi tad-deċiżjoni b'ħafna kriterji (MCDA) hija mudell ta' punteġġ ta' somma peżata użat fil-valutazzjoni tat-teknoloġija tas-saħħa meta limitu wieħed ta' ICER/rieda li tħallas ma jaqbadx dak kollu li jimporta lil min jiddeċiedi: l-ekwità, il-bżonn mhux sodisfatt, l-innovazzjoni, l-impatt fuq il-baġit, is-severità tal-marda. Kull kriterju jingħata piż li jirrifletti l-importanza tiegħu (miksub mill-partijiet interessati, il-piżijiet jingħaddu għal 1), kull għażla tingħata punteġġ normalizzat għal kull kriterju (tipikament 0–1), u l-punteġġ ġenerali huwa s-somma peżata — l-istess forma matematika bħal skorkard tal-għażla ta' bejjiegħ ta' softwer.

## Għaliex huwa importanti

L-MCDA tintuża f'oqfsa bħal EVIDEM, u minn xi korpi HTA għal valutazzjonijiet ta' mard orfni/rari fejn approċċ strett ta' limitu tal-kost-għal-kull-QALY jitqies dejjaq wisq biex jaqbad dak kollu li jimporta f'deċiżjoni. L-ISPOR MCDA Emerging Good Practices Task Force ifformalizzat gwida ta' prattika tajba għall-kisba ta' piżijiet u punteġġi b'mod difensibbli, preċiżament għax deċiżjoni peżata informalment hija faċli tinbena u faċli tiġi manipulata. Meta teknoloġija tas-saħħa ġenwinament għandha dimensjonijiet ta' valur li [limitu tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/) wieħed ma jistax jirrappreżenta — severità, innovazzjoni, ekwità — l-MCDA tagħti lil min jiddeċiedi struttura espliċita u awditjabbli biex jgħaqqadhom, minflok ġudizzju mhux iddikjarat.

## Il-matematika

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## Eżempju maħdum

Kumitat HTA jagħti punteġġ lil terapewtika diġitali fuq erba' kriterji:

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

Il-piżijiet jingħaddu għal 1.0 (0.4 + 0.3 + 0.2 + 0.1), u l-punteġġ MCDA huwa 0.71 (0.32 + 0.15 + 0.18 + 0.06). Il-kumitat iqabbel 0.71 ma' limitu miftiehem minn qabel, jew jikklassifikah kontra teknoloġiji li jikkompetu li ngħataw punteġġ bl-istess mod.

## Rabta mal-inġinerija tas-softwer

Din hija eżattament l-istess matematika bħal skorkard peżat għall-għażla ta' bejjiegħ, matriċi ta' evalwazzjoni ta' RFP, jew mudell ta' punteġġ għall-prijoritizzazzjoni tal-funzjonijiet — ara [tibni jew tixtri](../tibni-jew-tixtri/), każ ta' użu klassiku ta' skorkard peżat fl-akkwist tas-softwer. Jistħoqq ukoll li titqabbel ma' [WSJF u CD3](../wsjf-u-cd3/): WSJF/CD3 huwa metodu ta' prijoritizzazzjoni bbażat fuq *proporzjon* (il-kost tad-dewmien diviż bid-daqs jew bit-tul tax-xogħol), filwaqt li l-MCDA hija *somma* peżata. L-MCDA u WSJF/CD3 huma żewġ tweġibiet strutturalment differenti għal "kif nikklassifikaw għażliet li jikkompetu", u li tkun taf liema deċiżjoni partikolari verament titlob — valur addizzjonali bejn kriterji indipendenti, kontra densità ta' valur għal kull unità ta' kapaċità skarsa — jimporta aktar milli liema formula tidher aktar rigoruża.

## Nases komuni

- **Preġudizzju fil-kisba tal-piżijiet**: min jistabbilixxi l-piżijiet effettivament jippreddetermina l-klassifikazzjoni, għalhekk "formula" tista' taħsel deċiżjoni politika jew kummerċjali bħala kalkolu oġġettiv. Iddokumenta min stabbilixxa l-piżijiet u kif.
- **Għadd doppju ta' kriterju diġà maqbud x'imkien ieħor**: li tagħti punteġġ lill-"kosteffettività" bħala kriterju wieħed filwaqt li tagħti *wkoll* punteġġ separat lill-"impatt fuq il-kost" tpeża żżejjed il-flus meta mqabbla mal-kriterji l-oħra mingħajr ma ħadd ikun intenzjona dan.
- **Preċiżjoni falza**: punteġġ peżat b'żewġ deċimali (0.71) jimplika rigorożità akbar milli l-klassifikazzjonijiet sottostanti 0–10 tal-partijiet interessati verament jappoġġjaw, u l-varjabbiltà bejn il-klassifikaturi f'dawk il-klassifikazzjonijiet spiss ma tiġi rrappurtata xejn.

## Sorsi

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
