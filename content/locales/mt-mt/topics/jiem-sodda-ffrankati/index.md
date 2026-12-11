# Jiem-Sodda Ffrankati

Jum-sodda huwa pazjent wieħed li jokkupa sodda waħda fl-isptar għal jum wieħed. "Jiem-sodda ffrankati" — permezz ta' ħruġ aktar kmieni, evitar tar-rikoveri jew swali virtwali — huwa l-benefiċċju ewlieni tal-każijiet ta' negozju diġitali tan-NHS, u l-aktar spiss ivvalutat żżejjed.

## Għaliex huwa importanti

Is-sodod huma l-limitazzjoni vinkolanti tal-kura akuta: meta s-sodod jimtlew, il-kirurġija elettiva tiġi kkanċellata, l-ambulanzi jistennew fil-kju, u d-dipartiment tal-emerġenza jakkumula. Interventi li jeħilsu jiem-sodda għalhekk għandhom valur reali — iżda t-*tip* ta' valur jiddependi kompletament minn x'jiġri mis-sodda maħlula. Id-diretturi finanzjarji tgħallmu jiskontaw bil-qawwi pretensjonijiet naive ta' jiem-sodda; li tikseb din l-aritmetika tajba huwa test ta' kredibbiltà.

## Il-matematika

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

Il-kost medju assorbit kollu ta' jum-sodda akut spiss jiġi kkwotat £400+ (in-National Cost Collection storikament ~£350 għal jiem-sodda żejda) — iżda ara [il-kost marġinali kontra l-medju](../il-kost-marġinali-kontra-l-kost-medju/): il-medju kważi qatt mhu l-iffrankar.

## Eżempju maħdum

"Sala virtwali" ta' monitoraġġ mill-bogħod tħalli 600 pazjent fis-sena jmorru d-dar jumejn qabel: 1,200 jum-sodda ffrankati.

- **Pretensjoni naive**: 1,200 × £400 = £480,000. Żbaljata sakemm ma tingħalaqx sala.
- **Pretensjoni onesta**: it-trust jimla s-sodod b'pazjenti ortopediċi elettivi. 1,200 jum-sodda ÷ medja ta' 3 ijiem = 400 kura elettiva addizzjonali b'~£6,000 dħul kull waħda taħt ħlas ibbażat fuq l-attività = **£2.4M ta' attività ffinanzjata addizzjonali** (nieqes il-kost marġinali tat-trattament ta' dawk il-pazjenti), *flimkien ma'* 400 pazjent barra mil-lista ta' stennija. Il-kost tat-tħaddim tas-sala virtwali (£350,000) jitnaqqas minn dan.

Il-kapaċità maħlula li *terġa' tintuża* spiss tiswa aktar mill-pretensjoni naive ta' flus — iżda hija tip differenti ta' valur u trid tiġi ttikkettata hekk ([flus li jinħelsu kontra dawk li ma jinħelsux](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/)).

## Rabta mal-inġinerija tas-softwer

"Jiem-server iffrankati" jġibu ruħhom bl-istess mod. It-tneħħija ta' ambjenti li dejjem mixgħula teħles flus biss meta l-istanzi jiġu mitmuma jew ir-riżervazzjonijiet jiskadu; il-kapaċità assorbita lura fil-pool tiswa l-kost marġinali tagħha (~0 fuq nefqa impenjata). Id-dixxiplina parallela: għal kull ffrankar ddikjarat, semmi l-*mekkaniżmu* — mitmum, mimli b'xogħol ta' valur, jew evaporat. Softwer li jnaqqas it-tul tar-residenza fl-isptar (koordinazzjoni tal-ħruġ, monitoraġġ mill-bogħod, dijanjostika aktar mgħaġġla) għandu jimmudella t-tliet xenarji u jħalli lit-trust jagħżel għal kull sala.

## Nases komuni

- **Valutazzjoni b'kost medju** ta' kapaċità marġinali — l-iżball kanoniku.
- **Għadd doppju**: jiem-sodda ffrankati *u* rikoveri evitati *u* tnaqqis tal-lista ta' stennija mill-istess sodda maħlula.
- **Tassumi li l-jiem iffrankati huma l-jiem għaljin**: il-jiem iffrankati fl-aħħar tar-residenza huma l-irħas (jiem ta' akutezza baxxa).

## Sorsi

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
