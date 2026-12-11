# Intervent aktar Kmieni

Jekk il-kapaċità ffrankata tħalli prattikant jirrevedi backlogs dijanjostiċi aktar kmieni, il-pazjenti jgħaddu minn lista ta' stennija għal trattament attiv aktar malajr — u li tittratta aktar kmieni ġeneralment huwa irħas u aħjar milli tittratta aktar tard, għax il-kundizzjonijiet mhux trattati jipprogressaw.

## Għaliex huwa importanti

Il-progressjoni tal-mard hija l-imgħax kompost tal-kura tas-saħħa. Pazjent li jistenna b'kundizzjoni mhux trattata mhux fi stat stabbli: il-kanċers jinbidlu fl-istadju, l-insuffiċjenza tal-qalb tiddekompensa, dipressjoni ħafifa ssir severa. L-intervent aktar kmieni għalhekk jagħti dividend doppju — **riżultati aħjar** (aktar QALYs, trattati minn linja bażi aktar b'saħħitha) u spiss **kostijiet ta' trattament aktar baxxi** (it-trattament fi stadju bikri huwa anqas intensiv mis-salvataġġ fi stadju tard). Dan il-mekkaniżmu huwa dak li jgħolli "mogħdijiet aktar mgħaġġla" minn nicety operazzjonali għal imperattiv kliniku u ekonomiku — u hija r-raġuni profonda li l-[kost tad-dewmien](../il-kost-tad-dewmien/) japplika għal softwer kliniku.

## Il-matematika

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

Il-piż tal-probabbiltà huwa essenzjali: mhux kull pazjent li jistenna jipprogressa. Immudella l-probabbiltà ta' tranżizzjoni għal kull unità ta' żmien (minn data tal-istorja naturali), mhux l-agħar każ. Imbagħad iddiskonta: il-kostijiet evitati snin 'il bogħod jiswew anqas illum ([id-diskontar](../id-diskontar-u-l-preferenza-taż-żmien/)) — u innota li l-biċċa l-kbira tal-intervent bikri huwa kost*effettiv* minflok kost *iffrankat* (ara [l-ekonomija tal-prevenzjoni](../l-ekonomija-tal-prevenzjoni/)).

## Eżempju maħdum

Backlog ta' screening għar-retinopatija dijabetika: 4,000 pazjent, 6 xhur lura. Il-grading assistit mill-AI jittripla l-fluss u jneħħi l-kju fi 8 ġimgħat. Storja naturali: ~2% tal-pazjenti li jistennew fis-sena jipprogressaw għal stadji li jheddu l-vista filwaqt li ma jiġux riveduti.

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## Rabta mal-inġinerija tas-softwer

Żewġ trasferimenti. L-ewwel, dak ovvju: softwer li jħaffef il-mogħdijiet dijanjostiċi u ta' trattament (triaġġ, grading bl-AI, direzzjoni tar-riżultati) jimmonetizza permezz ta' dan il-mudell eżatt — u l-mudell jgħidlek liema mogħdija għandek tħaffef: dik bl-aktar kurva ta' progressjoni wieqfa, mhux l-itwal kju. It-tieni, il-mera tal-inġinerija: **id-difetti jipprogressaw ukoll**. Bug maqbud fid-disinn jiswa konversazzjoni; fil-produzzjoni jiswa inċident; il-kurva tal-kost "shift-left" (10–100× skont l-istadju) hija mudell ta' progressjoni, u l-verżjoni onesta ġġorr l-istess twissija — is-sejbien bikri normalment huwa kosteffettiv, mhux flus b'xejn, għax ir-reviżjonijiet u t-testijiet għandhom kostijiet reali u l-biċċa l-kbira tal-problemi maqbuda qatt ma kienu se jipprogressaw.

## Nases komuni

- **Progressjoni tal-agħar każ preżunta għal kulħadd** — il-piż tal-probabbiltà huwa d-differenza bejn analiżi u avvokazija.
- **Preġudizzju tal-lead time**: li ssib il-mard aktar kmieni mingħajr ma tbiddel ir-riżultati jidher bħal benefiċċju iżda mhux; il-pretensjoni hija *intervent effettiv* aktar kmieni, mhux sejbien aktar kmieni biss (ara [l-ekonomija tal-iscreening](../l-ekonomija-tal-iscreening/)).
- **Għadd doppju** ma' pretensjonijiet tal-lista ta' stennija u tal-RTT mibnija fuq l-istess aċċelerazzjoni — titjib ta' mogħdija waħda, sett wieħed ta' benefiċċji, allokati darba.

## Sorsi

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
