# Il-Kapaċità li Tiġġenera Valur (Bidla Operazzjonali)

Il-kapaċità li tiġġenera valur hija l-"benefiċċju ta' opportunità" tal-ħin maħlul: dak li l-isptar issa jista' *jilħaq* bis-sigħat li s-softwer tiegħek jeħles. Din hija l-metrika li l-aktar timporta għaċ-Chief Operating Officers u d-Diretturi Mediċi, għax titkellem fil-munita li huma mmexxija fuqha — attività, miri u ħin ta' risposta.

## Għaliex huwa importanti

In-NHS jiffaċċja backlogs enormi mir-riferiment sat-trattament, u t-trusts li jitilfu l-istandards nazzjonali ta' stennija jiffaċċjaw skrutinju regolatorju u intervent (ara [mir-riferiment sat-trattament](../mir-riferiment-sat-trattament/)). L-impjieg huwa bil-mod u limitat; il-proprjetà hija fissa. L-unika liva mgħaġġla hija li tikseb aktar attività li tiġġenera valur mill-persunal u l-ispazju eżistenti. Softwer li jirkupra ħin ta' speċjalista mhux biss "jiffranka flus" — *joħloq kapaċità*: kliniċi li ma setgħux jeżistu, valutazzjonijiet li ma setgħux jiġu skedati, mingħajr impjieg jew bini.

## Il-matematika

```
Hidden capacity created = time released → activity units enabled × scheme value

Activity units: outpatient attendances, pre-op assessments, monitoring reviews
Scheme value:   national tariff / NHS Payment Scheme prices
                (see national-tariff-and-unit-costs.md)
```

Din hija l-valutazzjoni fuq bażi ta' output tal-[ħin tal-prattikant](../il-ħin-tal-prattikant/), imkejla għal linja ta' servizz u espressa fl-unitajiet ta' attività li t-tim tal-operazzjonijiet diġà jippjana biha.

## Eżempju maħdum

Infermiera speċjalisti Band 6 imexxu kliniċi ta' valutazzjoni qabel l-operazzjoni. L-awtomatizzazzjoni tad-dokumentazzjoni tirkupra siegħa kuljum għal kull waħda minn 25 infermiera; kull siegħa tesa' 2 valutazzjonijiet.

```
Extra assessments = 25 nurses × 2/day × 250 days = 12,500/year
At ~£120 scheme value per pre-op assessment:
  12,500 × £120 = £1.5M/year of care capacity created
```

— mingħajr ma tiġi impjegata infermiera waħda jew tinbena kamra waħda. (Il-mudell ikkwotat ħafna li dan l-abbozz oriġinarjament iċċita poġġa ċ-ċifra f'£766,920 fis-sena għal koorti iżgħar; il-mudell aritmetiku huwa l-istess — in-numru jiskala ma' infermiera × sessjonijiet × tariffa.) Il-qafas operazzjonali għas-COO: il-valutazzjoni qabel l-operazzjoni tieqaf tkun il-limitazzjoni fuq il-listi tat-teatru — il-kanċellazzjonijiet fl-istess jum jinżlu, u l-użu tat-teatru jogħla, li hija fejn tibda l-linja ta' benefiċċju *li jmiss* (ara [l-ottimizzazzjoni tar-riżorsi aktar 'l isfel](../l-ottimizzazzjoni-tar-riżorsi-aktar-l-isfel/)).

## Rabta mal-inġinerija tas-softwer

L-istess qafas mill-ġdid isalva pretensjonijiet tal-produttività tal-iżviluppatur mill-matematika tal-paga: ħin tal-inġinerija maħlul, espress bħala *kapaċità kkunsinnata li l-organizzazzjoni ma setgħetx taffordja mod ieħor* — funzjonijiet, migrazzjonijiet, xogħol tal-affidabbiltà — ivvalutat b'dak li l-organizzazzjoni tħallas għal kapaċità bħal dik fil-marġni (rati ta' kuntratturi, jew ekwivalenti ta' impjiegi posposti). Il-qafas tas-COO jgħallem ukoll xi ħaġa dwar kif tippreżenta xogħol ta' pjattaforma: esprimi l-benefiċċju fl-unitajiet li l-udjenza titmexxa fuqhom. Il-mexxejja tal-operazzjonijiet jaħsbu f'attività u miri, mhux f'sigħat astratti; il-mexxejja tal-inġinerija jaħsbu f'oġġetti tal-pjan u numru ta' persunal, mhux f'minuti ffrankati.

## Nases komuni

- **Pretensjonijiet ta' kapaċità mingħajr domanda**: 12,500 slot ta' valutazzjoni żejda jimportaw biss jekk il-pipeline kirurġiku jimlihom — iċċekkja l-limitazzjoni aktar 'l isfel.
- **Valur tat-tariffa mingħajr mekkaniżmu ta' ħlas**: taħt ħlas imħallat, attività żejda tista' ma ġġibx dħul żejjed; il-valur jista' jkun tnaqqis tal-lista ta' stennija minflok (ara [l-impatt fuq il-lista ta' stennija](../l-impatt-fuq-il-lista-ta-stennija/)).
- **Tippreżenta l-kapaċità bħala flus** — dan huwa l-benefiċċju ewlieni li ma jinħelsx bħala flus; ittikkettah (ara [flus li jinħelsu kontra dawk li ma jinħelsux](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/)).

## Sorsi

- NHS England, NHS Payment Scheme. <https://www.england.nhs.uk/pay-syst/national-tariff/national-tariff-payment-system/>
- NHS England, elective care recovery plan. <https://www.england.nhs.uk/coronavirus/publication/delivery-plan-for-tackling-the-covid-19-backlog-of-elective-care/>
