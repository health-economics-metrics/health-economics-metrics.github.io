# Il-Kost Marġinali kontra l-Kost Medju

Il-kost medju huwa l-kost totali diviż bl-unitajiet prodotti. Il-kost marġinali huwa l-kost li tipproduċi unità *addizzjonali* waħda. Id-deċiżjonijiet għandhom jittieħdu fuq il-kost marġinali — iżda l-kostijiet tal-unità ppubblikati huma kważi dejjem medji.

## Għaliex huwa importanti

L-aktar żball komuni f'każijiet ta' negozju tas-saħħa diġitali huwa li riżors iffrankat jiġi vvalutat bil-kost **medju** meta l-iffrankar reali huwa l-kost **marġinali**. Jum-sodda fi sptar għandu kost medju (assorbit kollu) ta' £400+, iżda li teħles jum-sodda wieħed ma jiffrankax £400 — il-kostijiet tal-bini, it-tisħin u l-biċċa l-kbira tal-persunal ikomplu. Il-flus verament maħlula jistgħu jkunu £50–£150 sakemm ma jinħelsux biżżejjed sodod biex tingħalaq sala.

## Il-matematika

```
Average cost:  AC = TC / Q
Marginal cost: MC = dTC/dQ   (cost of one more/one fewer unit)

TC = total cost, Q = quantity
```

Il-kostijiet fissi jagħmlu MC &lt; AC għal tnaqqis fil-kapaċità, u MC jista' joqrob lejn żero meta jkun hemm kapaċità żejda. Il-pretensjonijiet ta' ffrankar għandhom jużaw:

```
True saving = ΔQ × MC          (small changes)
True saving = step change in TC (large changes that cross a capacity threshold, e.g. closing a ward)
```

## Eżempju maħdum

Is-softwer tiegħek inaqqas it-tul medju tar-residenza, u jeħles 1,000 jum-sodda fis-sena fi trust.

- **Pretensjoni naive**: 1,000 × £400 kost medju = **£400,000 iffrankati**. Żbaljat.
- **Pretensjoni marġinali**: il-kost varjabbli għal kull jum-sodda (ikel, ħasil, materjali ta' konsum, ftit flessibbiltà ta' infermiera) ≈ £120. Iffrankar = 1,000 × £120 = **£120,000**, *flimkien* mal-valur tal-kapaċità maħlula jekk is-sodod jerġgħu jimtlew b'pazjenti elettivi li qed jistennew (dħul taħt ħlas ibbażat fuq l-attività, jew tnaqqis tal-lista ta' stennija).
- **Pretensjoni ta' bidla f'passi**: jekk it-trust jeħles 7,300 jum-sodda fis-sena (sala ta' 20 sodda), jista' verament jagħlaq is-sala: persunal + tmexxija ≈ £1.5 miljun fis-sena ta' flus reali. Issa l-matematika tal-kost medju tkun eqreb lejn il-verità.

L-istess intervent, tliet numri difensibbli, skont jekk il-bidla taqsamx pass ta' kapaċità.

## Rabta mal-inġinerija tas-softwer

L-ekonomija tal-cloud hija territorju naturali tal-kost marġinali:

- Il-kost marġinali ta' eżekuzzjoni CI waħda aktar fuq kapaċità diġà riżervata huwa ≈ £0, filwaqt li l-kost medju għal kull eżekuzzjoni (l-infiq totali tal-pjattaforma ÷ l-eżekuzzjonijiet) jista' jkun liri. Sistemi ta' chargeback li jiffatturaw il-kost medju jimbuttaw it-timijiet biex jużaw anqas kapaċità kondiviża li fil-fatt hija b'xejn fil-marġni.
- Bil-maqlub, "iffrankajna 30% tal-komputazzjoni" teħles flus biss jekk l-istanzi verament jintemmu jew ir-riżervazzjonijiet jitnaqqsu — il-verżjoni tas-softwer tan-nassa tal-jum-sodda. Ara [l-iffrankar li jħoll il-flus u dak li ma jħollhomx](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/).

## Nases komuni

- **Li tivvaluta l-kapaċità bil-kost medju** u tippreżentaha bħala flus (il-klassika).
- **Li tassumi li l-kost marġinali huwa kostanti.** Jinbidel f'passi fil-limiti tal-kapaċità (għeluq ta' swali, livelli ta' liċenzji, impenji ta' istanzi riżervati).
- **Li tuża l-kost marġinali għal deċiżjonijiet ta' espansjoni iżda l-medju għal kontrazzjoni** fl-istess każ — agħżel skont id-deċiżjoni attwali.

## Sorsi

- York Health Economics Consortium glossary: marginal cost. <https://yhec.co.uk/glossary/marginal-cost/>
- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
