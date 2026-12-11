# L-Ottimizzazzjoni tar-Riżorsi aktar 'l Isfel

Li tiffranka siegħa lil prattikant anzjan — tabib tal-familja, reġistratur anzjan, konsulent — spiss tipprevjeni dewmien ta' konġestjoni għal tim multidixxiplinari (MDT) sħiħ ta' infermiera, skrivani amministrattivi u terapisti li qed jistennew approvazzjonijiet kliniċi. Il-valur li tneħħi l-konġestjoni huwa l-fluss ta' kulħadd aktar 'l isfel minnha.

## Għaliex huwa importanti

Il-kura tas-saħħa taħdem fuq katini ta' awtorizzazzjoni: il-ħruġ jistenna l-approvazzjoni tal-konsulent, il-pjanijiet tat-trattament jistennew ir-reviżjoni tal-MDT, ir-riferimenti jistennew it-triaġġ. Meta r-rwol li jiggejtja jittardja, il-kost mhux is-siegħa ta' persuna waħda — huwa ħin waqfien jew imblukkat f'kull rwol dipendenti, flimkien mal-ħin tal-pazjent fil-limbu ([jiem-sodda](../jiem-sodda-ffrankati/) żejda, [stennija RTT](../mir-riferiment-sat-trattament/) itwal). Din hija t-teorija tal-limitazzjonijiet applikata għal mogħdijiet kliniċi: siegħa ffrankata *fil-limitazzjoni* tiswa l-fluss marġinali tas-sistema kollha; siegħa ffrankata x'imkien ieħor tiswa ferm anqas.

## Il-matematika

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

Identifika l-limitazzjoni b'mod empiriku: fejn jistenna x-xogħol fil-kju l-aktar fit-tul? Fil-kaxxa tal-posta ta' min jintraċċaw lura d-dewmiet?

## Eżempju maħdum

Il-ħruġ ta' sala jeħtieġ reviżjoni tal-konsulent kull filgħodu. Il-konsulent iqatta' 90 minuta kuljum jiġbor informazzjoni mferrxa bejn sistemi; ir-reviżjonijiet jispiċċaw sas-14:00, u 6 ħruġ kuljum jitlestew tard wisq għal dak il-jum — kull wieħed jiswa jum-sodda evitabbli.

Dashboard tas-sommarju tal-ħruġ (laboratorju, mediċini, twissijiet f'veduta waħda) jaqta' l-ġbir għal 20 minuta; ir-reviżjonijiet jispiċċaw sal-11:30:

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

Is-70 minuta tal-konsulent stess hija l-*iżgħar* parti tal-valur — il-punt ta' din il-metrika. Agħti valur lill-jiem-sodda skont il-mekkaniżmu (ara [jiem-sodda ffrankati](../jiem-sodda-ffrankati/)) u lis-sigħat tal-persunal bħala kapaċità.

## Rabta mal-inġinerija tas-softwer

Din hija r-reviżjoni tal-kodiċi, l-approvazzjoni tal-arkitettura, u l-kaxxa tal-posta tal-inġinier tal-persunal. Meta ħames inġiniera jistennew jum għall-persuna waħda li tista' tapprova disinn, il-kost huwa ħames jiem ta' inġinier flimkien ma' jum ta' [kost tad-dewmien](../il-kost-tad-dewmien/) fuq ix-xogħol innifsu — mhux siegħa ta' reviżur waħda. L-għodod li jikkompressaw il-kompitu tar-rwol li jiggejtja (kuntest aħjar tar-reviżjoni, kontrolli awtomatiċi minn qabel, dashboards li jiġbru dak li l-approvatur jeħtieġ) jixtru fluss tas-sistema, mhux konvenjenza individwali. Kejjel il-ħin ta' pickup/stennija fil-limitazzjoni (ara [il-metriċi tal-fluss](../il-metriċi-tal-fluss/)) — hija l-ekwivalenti tas-softwer tal-irdum tal-ħruġ tas-14:00.

## Nases komuni

- **Ottimizzazzjoni ta' non-limitazzjoni**: għodod sbieħ għal rwol li xejn ma jistenna warajh jipproduċu valur tas-sistema kważi żero.
- **Migrazzjoni tal-limitazzjoni**: neħħi l-imblokk tal-konsulent u l-limitazzjoni tiċċaqlaq (għall-ispiżerija, għat-trasport) — immudella l-limitazzjoni *li jmiss* qabel tiddikjara gwadanji sħaħ ta' fluss.
- **Tgħodd is-sigħat aktar 'l isfel bħala flus**: ir-rilaxx tal-ħin imblukkat huwa kapaċità, soġġett għat-[test tas-soltu tar-ridistribuzzjoni](../iffrankar-li-jħoll-il-flus-kontra-dak-li-ma-jħollhomx/).

## Sorsi

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
