# Id-Dominanza u l-Fruntiera tal-Effiċjenza

Għażla hija **ddominata** jekk għażla oħra tiswa anqas *u* tagħti aktar. Il-**fruntiera tal-effiċjenza** hija dak li jibqa' wara li tneħħi l-għażliet iddominati: is-sett ta' għażliet fejn biex tikseb aktar trid tħallas aktar.

## Għaliex huwa importanti

Qabel kull dibattitu dwar limiti jew baġits, il-valutazzjoni tat-teknoloġija tas-saħħa l-ewwel telimina għażliet li ħadd qatt ma għandu jagħżel. Li tipplottja kull għażla fuq pjan ta' kost kontra effett u tiġbed il-fruntiera huwa eżerċizzju ta' ħames minuti li regolarment joqtol nofs il-lista qasira. It-tqabbil inkrementali ([ICER](../il-proporzjon-inkrementali-tal-kosteffettività/)) imbagħad jiġi kkalkulat biss *tul il-fruntiera*, kull għażla meta mqabbla mal-aktar irħisa li jmiss li mhix iddominata — qatt meta mqabbla ma' "ma nagħmlu xejn" meta jeżistu għażliet intermedji aħjar.

## Il-matematika

```
Strict dominance:   A dominates B if Cost_A ≤ Cost_B and Effect_A ≥ Effect_B
                    (with at least one strict inequality)

Extended dominance: B is ruled out if a mix of A and C achieves more effect
                    per pound — detected when ICERs decrease as you move up
                    the frontier. Valid frontier ICERs must be increasing.
```

Proċedura: issortja l-għażliet skont l-effett; neħħi dawk strettament iddominati; ikkalkula ICERs f'pari bejn il-ġirien; neħħi kwalunkwe għażla li l-ICER tagħha jaqbeż dak tal-għażla aktar effettiva li jmiss (dominanza estiża); irrepeti sakemm l-ICERs jiżdiedu b'mod monotoniku.

## Eżempju maħdum

Erba' għażliet biex jitnaqqsu l-appuntamenti mitlufa (effett = appuntamenti rkuprati fis-sena):

```
Option          Cost/yr    Recovered
Do nothing      £0         0
SMS reminders   £20,000    2,000
Phone calls     £120,000   2,200
SMS + AI triage £90,000    3,500
```

It-telefonati huma **strettament iddominati** minn SMS + triaġġ bl-AI (jiswew aktar, jirkupraw anqas). Fruntiera: xejn → SMS → SMS + AI.

```
ICER(SMS vs nothing)   = 20,000 / 2,000  = £10 per appointment recovered
ICER(SMS+AI vs SMS)    = (90,000 − 20,000) / (3,500 − 2,000) = £46.67 per appointment
```

ICERs jiżdiedu → fruntiera valida. B'madwar £160 iffrankati għal kull appuntament ta' sptar irkuprat (ara [ir-rata ta' nuqqas ta' attendenza](../ir-rata-ta-nuqqas-ta-attendenza/)), iż-żewġ passi tal-fruntiera jistħoqqilhom jittieħdu; il-proposta tal-bank tat-telefon qatt ma għandha tasal għand il-kumitat.

## Rabta mal-inġinerija tas-softwer

Ibni l-istess ċart għal kwalunkwe deċiżjoni dwar għodda: il-kost fis-sena fuq assi wieħed, ir-riżultat imkejjel (sigħat iffrankati, inċidenti evitati, deployments imkattra) fuq l-ieħor. Il-punti 'il fuq u 'l-xellug tal-fruntiera jiġu eliminati qabel ma xi ħadd jargumenta dwar il-baġit. Dan jerġa' jifframmja l-għażla tal-bejjiegħ minn dibattiti ta' listi ta' karatteristiċi għal "int iddominat; il-laqgħa spiċċat". Jikxef ukoll il-mudell komuni tal-intrapriża li tixtri l-aktar għażla għalja għal gwadann marġinali — leġittimu biss jekk il-prezz inkrementali għal kull unità inkrementali jkun wieħed li l-organizzazzjoni xjentement tħallas.

## Nases komuni

- **Tqabbel kollox mal-linja bażi** minflok mal-għażla li jmiss fuq il-fruntiera — dan ifaħħar għażliet għaljin billi jaħbi ekwivalenti kważi irħas.
- **Punteġġi ta' effett ta' dimensjoni waħda** li jaħbu dak li jimporta; jekk jgħoddu żewġ riżultati, jew ikkombinahom b'mod difensibbli (ara [l-analiżi tal-kost-utilità](../l-analiżi-tal-kost-utilità/)) jew uri żewġ fruntieri.
- **Tinsa l-inċertezza**: għażliet qrib il-fruntiera jistgħu jibdlu posthom taħt [analiżi tas-sensittività](../l-analiżi-tas-sensittività/).

## Sorsi

- York Health Economics Consortium glossary: dominance. <https://yhec.co.uk/glossary/dominance/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
