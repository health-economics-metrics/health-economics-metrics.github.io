# Iffrankar li Jħoll il-Flus kontra Dak li Ma Jħollhomx

L-iffrankar li jħoll il-flus inaqqas l-infiq reali — linja ta' baġit tiċkien. L-iffrankar li ma jħollx flus jeħles ħin jew kapaċità li *jerġgħu jintużaw* minflok jitfaddlu. Id-diretturi finanzjarji tas-sistemi tas-saħħa jittrattaw dawn bħala speċi differenti, u hekk għandek tagħmel int.

## Għaliex huwa importanti

Dan huwa l-aktar test iebes ta' onestà applikat għal kwalunkwe każ ta' negozju diġitali f'servizz tas-saħħa nazzjonali. L-oqfsa tal-benefiċċji tan-NHS jikkategorizzaw b'mod espliċitu kull benefiċċju ddikjarat bħala li jħoll il-flus, li ma jħollhomx, jew kwalitattiv. Il-biċċa l-kbira tal-"iffrankar" tas-saħħa diġitali — minuti tal-kliniċi ffrankati għal kull pazjent, dokumentazzjoni aktar mgħaġġla — ma jħollux flus: ta' valur, iżda ma jnaqqsux id-defiċit. CFO ta' trust li għandu nuqqas ta' finanzjament jista' jonfoq biss flus. Ara wkoll [l-iffrankar iebes li jħoll il-flus](../iffrankar-iebes-li-jinħeles-bħala-flus/).

## Il-matematika

```
Cash-releasing saving   = budget line before − budget line after
                          (must be extractable: a cancelled contract, closed ward,
                           reduced agency spend, avoided purchase)

Non-cash-releasing value = time released × unit cost of that time
                          (valued at opportunity cost; the money is NOT extractable)
```

L-istess avveniment fiżiku (siegħa ffrankata) jaqa' f'kategorija jew oħra skont x'jiġri wara:

```
hour saved → overtime/agency shift cancelled        → cash-releasing
hour saved → clinician sees one more waiting patient → non-cash-releasing (capacity)
hour saved → absorbed into slack, nothing changes    → no benefit at all
```

## Eżempju maħdum

Softwer jiffranka lil kull waħda minn 100 infermier 30 minuta kull xift. Dak huwa 100 × 0.5 × 5 xiftijiet fil-ġimgħa × 46 ġimgħa ≈ 11,500 siegħa fis-sena. B'kost tal-impjegatur ta' madwar £25 fis-siegħa għal Band 5, it-titlu attraenti huwa £287,500 fis-sena.

It-tqassim onest:

- 20% tal-ħin jaqa' fejn is-swali bħalissa jħallsu premium ta' bank jew aġenzija biex ikopru dokumentazzjoni li tieħu ħin żejjed: 2,300 siegħa × rata ta' aġenzija ta' £35 = **£80,500 li jħollu flus** (xiftijiet li verament ma jiġux ibbukkjati).
- 60% jerġa' jintuża għall-kura diretta tal-pazjenti: 6,900 siegħa × £25 = **£172,500 kapaċità li ma tħollx flus** — valur reali, irrappurtat separatament, qatt imsejjaħ "iffrankar".
- 20% jintilef f'waqfiet u interruzzjonijiet: **£0**. Li tiddikjarah ikun fantasija.

Każ ta' negozju li jippreżenta £80.5k flus + £172.5k kapaċità huwa kredibbli. Wieħed li jippreżenta £287.5k ta' "ffrankar" jiġi miċħud mill-ewwel accountant li jaqrah.

## Rabta mal-inġinerija tas-softwer

L-istess loġika tiggverna r-ROI ta' assistenti AI għall-kodifikazzjoni: "30 minuta kuljum għal kull żviluppatur" hija kapaċità li ma tħollx flus sakemm in-numru ta' persunal, l-infiq fuq kuntratturi jew il-kost tal-cloud ma jonqsux verament. Irrapporta l-kategoriji separatament:

- Li jħollu flus: impenji ta' kuntratturi kkanċellati, liċenzji ta' għodod imneħħija, infiq imnaqqas fuq il-cloud.
- Kapaċità: funzjonijiet ikkunsinnati aktar kmieni (valur permezz tal-[kost tad-dewmien](../il-kost-tad-dewmien/)), backlog imnaqqas.
- Xejn: minuti ffrankati li jitfarrku f'qbiż bejn kuntesti.

Segwi wkoll *fejn il-ħin maħlul fil-fatt mar* — ir-realizzazzjoni tal-benefiċċji ([benefits-realization.md](../ir-realizzazzjoni-tal-benefiċċji/)) teżisti għax il-kisbiet ta' kapaċità ddikjarati spiss jisparixxu meta jiġu awditjati.

## Nases komuni

- **Li timmultiplika minuti bis-salarju u ssejjaħlu ffrankar** — id-dnub kanoniku.
- **Li tivvaluta l-ħin maħlul bil-kost medju mgħobbi** meta l-użu marġinali ta' dak il-ħin ikun ta' valur baxx — ara [il-kost marġinali kontra l-medju](../il-kost-marġinali-kontra-l-kost-medju/).
- **Li tgħodd l-istess siegħa darbtejn**: bħala flus (xift evitat) u bħala kapaċità (aktar pazjenti mfittxija).

## Sorsi

- NHS Digital connectivity business case guidance, economic case (benefit categories). <https://digital.nhs.uk/services/networks-and-connectivity-transformation-frontline-capabilities/connectivity-hub/advice-and-guidance/making-the-business-case-for-connectivity-infrastructure-investment---guidance/economic-case>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
