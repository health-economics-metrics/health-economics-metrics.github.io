# Il-Ħin tal-Prattikant

Il-ħin tal-prattikant huwa l-aktar riżors skars fil-biċċa l-kbira tas-sistemi tas-saħħa. Li tkejjel il-valur li tiffranka minuti kuljum lil kliniku jeħtieġ li tinbidel minn matematika sempliċi tal-paga għal **kost ta' opportunità u kapaċità tas-sistema**: fi ħdan servizz tas-saħħa nazzjonali, il-ħin ta' prattikant huwa konġestjoni operazzjonali riġida, mhux linja ta' kost li tiflessa.

## Għaliex huwa importanti

Ma tistax tagħmel aktar tobba tal-familja, konsulenti jew infermiera speċjalisti malajr — il-pipelines tat-taħriġ idumu 5–15-il sena, u l-postijiet vojta huma kroniċi. Għalhekk siegħa ta' ħin ta' prattikant iffrankata mhix "pagi evitati" (il-prattikant xorta jitħallas); hija *kapaċità tal-konġestjoni maħlula*, u l-kapaċità tal-konġestjoni tiswa dak li tipproduċi l-konġestjoni. Din hija r-raġuni li pretensjonijiet "jiffranka 10 minuti għal kull konsultazzjoni" huma kemm l-aktar komuni u l-aktar ipprezzati ħażin fis-saħħa diġitali.

## Il-matematika

Tliet livelli ta' valutazzjoni, b'onestà dejjem tikber:

```
1. Wage basis:        hours × loaded salary rate (PSSRU unit costs)
                      — what the time costs, not what it produces
2. Output basis:      hours → appointments/procedures enabled × scheme value
                      (see national-tariff-and-unit-costs.md)
3. Bottleneck basis:  if this role gates a whole pathway, hours × value of
                      pathway throughput released (theory of constraints)
```

Skont tal-frammentazzjoni: ħin iffrankat f'biċċiet taħt kwantum li jista' jintuża (eż. 3 minuti mferrxa fuq klinika) jerġa' jintuża ħażin; applika fattur ta' użu ddikjarat.

## Eżempju maħdum

Il-kitba ambjentali ta' noti tiffranka lit-tabib tal-familja 2 minuti għal kull konsultazzjoni, 30 konsultazzjoni kuljum: 60 minuta kuljum, jew **220 siegħa fis-sena għal kull tabib** fuq 220 jum tax-xogħol.

```
Wage basis:   220 × £80 (loaded GP hour, PSSRU-region) ≈ £17,600/GP/year
Output basis: 60 min/day = 5 extra 12-min consultations/day
              = 1,100 extra appointments/GP/year × £42 ≈ £46,200/GP/year
              — or the same appointments absorbed as reduced overtime and
              safer, unhurried consultations (qualitative line)
```

Fuq federazzjoni ta' 50 tabib il-kapaċità fuq bażi ta' output tiswa ~£2.3M fis-sena — sakemm il-minuti jkunu reali (imkejla, mhux iddikjarati mill-bejjiegħ), ikkonsolidati (konsultazzjonijiet sħaħ, mhux frammenti), u jerġgħu jintużaw (ara [flus li jinħelsu kontra dawk li ma jinħelsux](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/)).

## Rabta mal-inġinerija tas-softwer

Il-ħin tal-inġinier anzjan iġib ruħu bl-istess mod: huwa l-konġestjoni li minnha jgħaddu d-disinni, ir-reviżjonijiet u l-inċidenti, għalhekk ivvalutah b'dak li l-konġestjoni tiggejt, mhux bis-salarju. L-istess valutazzjoni ta' tliet livelli tapplika għal kwalunkwe pretensjoni "l-AI tiffranka lil kull żviluppatur X minuti" — il-matematika tal-paga tfaħħar numri żgħar; il-mistoqsijiet onesti huma jekk il-minuti jingħaqdux fi blokki li jistgħu jintużaw u x'fil-fatt tipproduċi l-kapaċità maħlula. Ara [l-ottimizzazzjoni tar-riżorsi aktar 'l isfel](../l-ottimizzazzjoni-tar-riżorsi-aktar-l-isfel/) għall-multiplikatur meta s-siegħa ffrankata tappartjeni lill-persuna li kulħadd l-ieħor jistenna.

## Nases komuni

- **Minuti × salarju = ffrankar** — l-inflazzjoni kanonika; hija kapaċità, u biss bl-użu ddikjarat.
- **Tinjora l-problema tal-kwantum**: 12 × iffrankar ta' 5 minuti ≠ siegħa waħda ħielsa.
- **Tivvaluta r-rwoli kollha bl-istess mod**: siegħa tal-konġestjoni tal-mogħdija tiswa ħafna drabi siegħa ta' rwol li ma jiggejtjax.

## Sorsi

- PSSRU, Unit Costs of Health and Social Care. <https://www.pssru.ac.uk/unitcostsreport/>
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
