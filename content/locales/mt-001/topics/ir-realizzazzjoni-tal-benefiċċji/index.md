# Ir-Realizzazzjoni tal-Benefiċċji

Il-ġestjoni tar-realizzazzjoni tal-benefiċċji (BRM) hija d-dixxiplina li tidentifika, tistabbilixxi l-linja bażi, issegwi u *tipprova* li l-benefiċċji mwiegħda f'każ ta' negozju verament immaterjalizzaw wara l-kunsinna. Fl-investiment pubbliku tar-Renju Unit tgħix fi ħdan il-**Five Case Model** tal-Green Book tat-Teżor; fil-mediċina, il-kuġina tagħha hija s-sorveljanza wara t-tqegħid fis-suq.

## Għaliex huwa importanti

Il-każijiet ta' negozju huma wegħdiet; ir-realizzazzjoni tal-benefiċċji hija l-verifika. Evalwazzjonijiet ta' programmi diġitali kbar tan-NHS sabu ripetutament benefiċċji mbassra li qatt ma mmaterjalizzaw — u meta l-benefiċċji ma setgħux jinħelsu bħala flus, ma għamlu xejn għall-qiegħ tal-linja tat-trust. Ir-rispons tal-Green Book: kull każ ta' nfiq irid jgħaddi minn **ħames każijiet** (strateġiku, ekonomiku, kummerċjali, finanzjarju, tal-ġestjoni), bir-realizzazzjoni tal-benefiċċji ppjanata fil-każ tal-ġestjoni *qabel l-approvazzjoni* — sidien imsemmija, linji bażi maqbuda, dati ta' kejl stabbiliti. Mingħajr dan, "is-softwer iffranka 30 minuta għal kull infermiera" jibqa' fantasija tal-bejjiegħ għal dejjem.

## Il-matematika

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## Eżempju maħdum

Każ ta' negozju ta' rostering elettroniku wiegħed, kull sena: tnaqqis fl-infiq tal-aġenzija ta' £450k (flus), 8,000 siegħa tal-maniġer tas-sala (kapaċità), titjib fil-konformità tar-rata tal-mili (kwalitattiv). Tnax-il xahar wara l-go-live:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

Realizzazzjoni ta' 64% mhix falliment — hija *għarfien*. Każijiet mhux imkejla jiddikjaraw 100% għal dejjem.

## Rabta mal-inġinerija tas-softwer

L-organizzazzjonijiet tal-inġinerija japprovaw investimenti fil-pjattaforma fuq benefiċċji mbassra u kważi qatt ma jivverifikawhom — il-patoloġija eżatta li l-BRM issewwi. Il-port ħafif: kull proposta 'il fuq minn limitu ssemmi sidien tal-benefiċċji, metriċi bażi, u data ta' reviżjoni fix-xahar T+6; ir-rati ta' realizzazzjoni jirritornaw f'kemm l-organizzazzjoni tiskonta t-tbassir li jmiss ta' dak it-tim (jew bejjiegħ). Din hija wkoll it-tweġiba għax-xettiċiżmu dwar l-għodod tal-AI: is-[sejba tal-MIT li ~95% tal-pilots tal-GenAI ma wrew l-ebda redditu fil-P&amp;L li jista' jitkejjel](../ir-redditu-fuq-l-investiment-fl-ai/) hija riżultat tar-realizzazzjoni tal-benefiċċji — il-pilots li *irritornaw* kellhom linji ta' benefiċċju li jistgħu jiġu segwiti u b'sid. Bassar → kejjel → ikkalibra mill-ġdid huwa l-istess ċiklu bħall-pilots ipprezzati bl-[EVPI](../il-valur-mistenni-tal-informazzjoni-perfetta/), imħaddem fuq skala ta' portafoll.

## Nases komuni

- **L-ebda linja bażi qabel il-go-live** — l-omissjoni fatali u li ma tistax tissewwa.
- **Benefiċċji orfni**: l-ebda sid imsemmi jfisser li ħadd ma jiġbor id-data u kull reviżjoni tgħid "bejn wieħed u ieħor fit-triq it-tajba".
- **Benefiċċji magħduda darbtejn bejn programmi** li jiddikjaraw l-istess kapaċità maħlula — żomm reġistru tal-benefiċċji madwar il-portafoll.
- **Teatru tar-realizzazzjoni**: tkejjel ir-rebħiet kwalitattivi faċli filwaqt li l-linji tal-flus jibqgħu bil-kwiet mhux eżaminati.

## Sorsi

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
