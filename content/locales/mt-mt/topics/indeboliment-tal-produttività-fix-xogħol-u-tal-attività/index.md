# Indeboliment tal-Produttività fix-Xogħol u tal-Attività (WPAI)

Il-WPAI huwa kwestjonarju vvalidat ta' rapportar mill-persuna nnifisha (Reilly, Zbrozek, Dasbach, 1993) li jkejjel kemm problema ta' saħħa taffettwa x-xogħol imħallas u l-attivitajiet ta' kuljum, normalment fl-aħħar 7 ijiem. Jaqsam it-telf f'*assenteiżmu* — ħin tax-xogħol litteralment mitluf — u *preżenteiżmu* — produttività mnaqqsa waqt li l-persuna tkun fiżikament fuq ix-xogħol — u t-tieni huwa normalment il-komponent ta' kost akbar u aktar moħbi.

## Għaliex huwa importanti

Għadd sempliċi ta' jiem ta' mard jara biss l-assenteiżmu. Kliniku jew ħaddiem tal-għarfien li qatt ma jieħu jum liv iżda jaħdem b'60% tal-kapaċità minħabba kundizzjoni kronika ma jikkontribwixxi xejn għar-reġistru tal-assenzi filwaqt li xorta jiġġenera telf kbir u reali ta' produttività — il-WPAI huwa ddisinjat speċifikament biex jikxef dak il-kost inviżibbli. Peress li huwa strument vvalidat minflok stħarriġ magħmul apposta, il-punteġġi tiegħu jistgħu jintużaw f'pakketti ta' evidenza ta' [riżultati rrappurtati mill-pazjent](../ir-riżultati-rrappurtati-mill-pazjent/) u fi studji tal-kost tal-mard mingħajr ma r-reviżur ikollu jerġa' jivvalida l-miżura. Bħala strument ta' rapportar proprju, huwa stess forma ta' PROM, distint prinċipalment bl-enfasi tiegħu fuq ix-xogħol u l-attività minflok fuq is-sintomi jew il-kwalità tal-ħajja.

## Il-matematika

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

Il-formula tal-indeboliment ġenerali deliberatament mhix somma sempliċi: li żżid iż-żewġ perċentwali direttament tista' taqbeż il-100%, għalhekk il-preżenteiżmu japplika biss għas-sehem li *fadal* (mhux assenti) tal-ħin tax-xogħol.

## Eżempju maħdum

Impjegat bl-emigranja jirrapporta li kien skedat għal ġimgħa ta' 40 siegħa iżda tilef 4 sigħat minnha:

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

Separatament jikklassifika huwa stess l-impatt fuq il-produttività waqt ix-xogħol bħala 3 minn 10 fil-kwestjonarju WPAI, jiġifieri `Presenteeism% = 30%` (dan il-pass huwa tweġiba mhux ipproċessata tal-kwestjonarju, mhux xi ħaġa miksuba minn numri oħra):

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

Fuq ġimgħa ta' 5 ijiem b'qligħ ta' £800 (£160 kuljum):

```
Productivity cost = 37/100 × 800 = £296
```

Innota li għadd naive ta' jiem ta' mard kien jirreġistra biss l-4 sigħat (10%) mitlufa — il-komponent tal-preżenteiżmu kważi jittripla l-indeboliment veru ladarba jingħadd.

## Rabta mal-inġinerija tas-softwer

Dan jikkorrispondi direttament għall-metriċi tas-saħħa tat-timijiet tal-inġinerija:

- **L-assenteiżmu** huwa l-liv tal-mard u l-liv annwali — viżibbli, diġà segwit, u l-parti faċli.
- **Il-preżenteiżmu** huwa l-inġinier eżawrit jew mgħobbi żżejjed bil-qbiż bejn kuntesti li jkun preżenti f'kull stand-up waqt li jaħdem b'kapaċità mnaqqsa — normalment il-kost akbar u aktar moħbi, u inviżibbli għad-data tan-numru ta' persunal jew tal-attendenza. Minflok jidher bħala fluss imnaqqas fil-[metriċi DORA](../il-metriċi-dora/) u [tal-fluss](../il-metriċi-tal-fluss/), jew bħala riżoluzzjoni aktar bil-mod tad-[dejn tekniku](../id-dejn-tekniku/) li l-"imgħax" tiegħu stess jaggrava aktar l-indeboliment.
- Il-lezzjoni tal-inġinerija hija l-istess bħal dik klinika: li tkejjel biss l-assenza u ssejjaħha "telf ta' produttività" sistematikament tissottovaluta l-kost reali, għax titlef lil kulħadd li hu preżenti iżda indebolit.

## Nases komuni

- **Preġudizzju tal-memorja fir-rapportar proprju.** Tieqa ta' memorja ta' 7 ijiem hija soġġetta għall-istess distorsjonijiet ta' rapportar bħal kwalunkwe rapport proprju retrospettiv.
- **Tittratta l-iskala tal-preżenteiżmu 0–10 bħala kejl fiżiku veru.** Hija ordinali, miksuba mill-klassifikazzjoni personali, mhux kwantità fiżika vvalidata — li tittratta d-differenzi fuqha bħala strettament lineari jew ta' intervall hija konvenjenza ta' mudellar, mhux fatt fiżiku vvalidat.
- **Tgħaqqad punteġġi bejn il-varjanti tal-WPAI.** Il-WPAI għandu diversi verżjonijiet speċifiċi għall-kundizzjoni — WPAI:GH (saħħa ġenerali), WPAI:SHP (problema ta' saħħa speċifika), u varjanti speċifiċi għall-mard — u punteġġi minn varjanti differenti m'għandhomx jingħaqdu jew jitqabblu mingħajr ma l-ewwel jiġi vverifikat li huma l-istess verżjoni tal-istrument.

## Sorsi

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
