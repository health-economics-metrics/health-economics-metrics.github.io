# Starpvalūtu ICER salīdzinājums

Lai salīdzinātu vienas valsts valūtā aprēķinātu [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) ar citas valsts [gatavības maksāt slieksni](../gatavības-maksāt-sliekšņi/) — vai apvienotu daudznacionālā pētījumā vāktus izmaksu datus —, vajag skaidru, auditējamu valūtas konvertācijas soli. Kļūdieties konvertācijas metodē, un viens un tas pats pamatā esošais pierādījums var apgriezt pieņemšanas lēmumu, lai gan klīniskajos vai izmaksu datos nekas nav mainījies.

## Kāpēc tas ir svarīgi

ISPOR metožu vadlīnijas daudznacionāliem klīniskajiem pētījumiem (Willke et al., *Health Economics*, 1998) iesaka resursu izmaksas konvertēt ar **pirktspējas paritāti (PPP)** — nevis tirgus valūtas kursu —, salīdzinot resursu reālo ekonomisko vērtību starp valstīm, un tirgus valūtas kursus atstāt tam, kam tie īstenībā paredzēti: reālu pārrobežu naudas plūsmu modelēšanai. Abu jaukšana ir viena no izplatītākajām daudznacionālo HTA metodoloģijas kļūdām, tieši tāpēc, ka abi tam, kas vadlīnijas nav lasījis, izskatās kā "valūtas kurss", un izklājlapa neliedz to izdarīt nepareizi.

## Matemātika

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

Pats lēmuma likums ir parastais [ICER sliekšņa likums](../gatavības-maksāt-sliekšņi/) — `adopt if ICER &lt; λ` —, un metodoloģiskais jautājums, ko šī tēma aplūko, ir pilnībā par to, *kurš konvertācijas faktors* rada skaitli `icer_in_local_currency`, kuram likumu piemēro.

## Izstrādāts piemērs

Zāļu ICER no ASV pētījuma ir $45 000 par QALY. Hipotētiska importētājvalsts nosaka savu ilustratīvo slieksni £34 000 par QALY (hipotētisks, valstij specifisks skaitlis tikai šim piemēram — reālie sliekšņi atšķiras pa valstīm un laikā mainās, un tiem vienmēr jānorāda avots un datums).

**Lietojot PPP konvertācijas faktoru 0,72** (ilustratīvs, tikai šim piemēram): $45 000 × 0,72 = £32 400 par QALY. £32 400 &lt; £34 000 → **pieņemt**.

**Lietojot tirgus valūtas kursu 0,79** (ilustratīvs): $45 000 × 0,79 = £35 550 par QALY. £35 550 &gt; £34 000 → **noraidīt**.

Viens un tas pats $45 000 par QALY ICER ar PPP konvertāciju dod pieņemšanas lēmumu, bet ar tirgus valūtas kursa konvertāciju — noraidīšanu. Tas konkrēti parāda, kāpēc ISPOR vadlīnijas konvertācijas faktora izvēli uzskata par metodoloģiski būtisku — nevis noapaļošanas sīkumu un nevis kaut ko, ko atstāt netiešu izklājlapas formulā, ko neviens nepārbauda.

## Saistība ar programmatūras inženieriju

Tas ir veselības ekonomikas spogulis labi zināmai inženierijas jomai: i18n/l10n daudzvalūtu cenu pareizība komerciālā programmatūrā, kur SaaS cenu lapa nekad nedrīkst klusi salīdzināt `$` summu ar `£` cenu. Tipa līmeņa garantija, ko dod labi veidots `Money` tips — salīdzināšanas metodes, kas atsakās salīdzināt nesakrītošas valūtas un piespiež vispirms skaidri konvertēt —, ir tieša programmatūras inženierijas paralēle šim metodoloģiskajam punktam: nesalīdziniet nekonvertētus skaitļus starp valūtām un neļaujiet konvertācijas solim būt netiešam vai nedokumentētam.

## Biežākās kļūdas

- **Klusa atšķirīgu valūtu summu salīdzināšana**: ad hoc izklājlapu HTA darbs, kas atņem vai salīdzina dolāra un mārciņas skaitli bez konvertācijas soļa — kļūdu klase, ko īsts valūtu apzinošs `Money` tips noķer pēc konstrukcijas, nevis atstāj par klusu kļūdu.
- **Tirgus kursa jaukšana ar PPP**: visizplatītākā daudznacionālo HTA metožu kļūda saskaņā ar ISPOR — abi skaitļi var būtiski atšķirties un atbild uz dažādiem jautājumiem (reālā ekonomiskā vērtība pret faktisko naudas plūsmu).
- **Lietotā valūtas kursa vai PPP indeksa nedatēšana**: abi laikā mainās, tāpēc katrs citētais konvertācijas faktors jādatē tāpat, kā šis repozitorijs datē pārējos atskaites skaitļus (Green Book oglekļa vērtības, novērsta nāves gadījuma vērtība un tā tālāk).

## Avoti

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
