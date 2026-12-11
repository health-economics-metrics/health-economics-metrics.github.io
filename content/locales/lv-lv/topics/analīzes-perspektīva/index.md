# Analīzes perspektīva

Perspektīva nosaka, *kā* izmaksas un ieguvumus ieskaita ekonomiskajā analīzē: maksātāja, pakalpojuma sniedzēja vai visas sabiedrības. Viena un tā pati intervence no vienas perspektīvas var izskatīties spoža, bet no citas — briesmīga.

## Kāpēc tas ir svarīgi

Katram ekonomiskajam novērtējumam jāpaziņo perspektīva jau sākumā, jo perspektīva nosaka, kādas rindas vispār pastāv:

- **Maksātāja perspektīva** (piem., NHS pasūtītājs, apdrošinātājs): tikai izmaksas, ko maksātājs atlīdzina.
- **Pakalpojuma sniedzēja perspektīva** (piem., slimnīcas tresta): iekšējās sniegšanas izmaksas, personāls, ēkas.
- **Sabiedrības perspektīva**: viss — ieskaitot pacienta laiku, ceļu, ģimenes neformālo aprūpi un produktivitātes zudumus darba devējiem.

NICE atsauces gadījumā izmaksām lieto **NHS un personisko sociālo pakalpojumu (PSS)** perspektīvu. ASV Otrā rentabilitātes ekspertu padome iesaka ziņot gan veselības aprūpes sektora, gan sabiedrības analīzi ar "ietekmes inventāru", kurā uzskaitīts, kas ietverts.

## Matemātika

Formulas nav — apjoma noteikšanas likums, ko lieto pirms jebkādas matemātikas:

```
Included cost/benefit categories = f(perspective)
```

Noderīga pārbaude: izveidojiet ietekmes inventāra tabulu ar vienu rindu katrai izmaksai vai ieguvumam un vienu kolonnu katrai perspektīvai, un atzīmējiet, kuras šūnas tiek ieskaitītas.

## Izstrādāts piemērs

Simptomu pārbaudes lietotne gadā novirza 10 000 ģimenes ārsta vizīšu uz pašaprūpi.

- **Maksātājs (NHS)**: ietaupa 10 000 × £42 par ģimenes ārsta konsultāciju = **£420 000 gadā** — izteikti pozitīvi.
- **Pakalpojuma sniedzējs (ģimenes ārsta prakse)**: ja praksēm maksā par pacientu skaitu, ienākumi nemainās, bet darba slodze samazinās — mēreni pozitīvi.
- **Sabiedrība**: pieskaitiet pacientu ietaupīto ceļa un gaidīšanas laiku, teiksim, 10 000 × 2 stundas × £15 stundā = £300 000 laika vērtība; bet atņemiet kaitējumu, ja 2% tiek maldīgi nomierināti un ierodas vēlāk un slimāki, 200 × £3 000 = £600 000 papildu ārstēšanas. Sabiedrības neto: 420 000 + 300 000 − 600 000 = **£120 000 gadā** — pozitīvi, bet to nosaka drošības pieņēmums.

Viena lietotne, trīs dažādas atbildes. Perspektīvas paziņojums ir tas, kas skaitļus padara salīdzināmus un godīgus.

## Saistība ar programmatūras inženieriju

Arī rīku un platformu ROI ir perspektīvas:

- **Komandas budžets ("maksātājs")**: vai licences maksa ietilpst manā izmaksu centrā?
- **Platformas organizācija ("sniedzējs")**: kopējās izmaksas, ieskaitot integrāciju, atbalstu un uzturēšanu.
- **Uzņēmums ("sabiedrība")**: iekļaujiet ietekmi uz klientiem, drošības blakus efektus un visu skarto komandu laiku.

CI rīks, kas pircēja komandai ir lēts, bet migrācijas darbu uzliek 40 citām komandām, ir izmaksu pārbīdes programmatūras versija — redzama tikai no plašākas perspektīvas. Katrā biznesa pamatojumā norādiet perspektīvu; recenzenti nevar apstrīdēt pieņēmumus, ko neredz.

## Biežākās kļūdas

- **Klusa perspektīvas maiņa**: sabiedrības ieguvumu ieskaitīšana kopā tikai ar maksātāja izmaksām liek jebkam izskatīties rentablam.
- **Dubulta uzskaite**, apvienojot perspektīvas (piem., ietaupīta ģimenes ārsta vizīte skaitīta gan kā maksātāja ietaupījums, gan kā pacienta laika ietaupījums, kad maksātāja skaitlī jau ir personāla laiks).
- **Izmaksu pārbīdes ignorēšana**: "ietaupījumi", kas tikai pārceļ izmaksas uz pacientiem, aprūpētājiem vai citu nodaļu.

## Avoti

- Sanders GD, et al. "Recommendations for Conduct, Methodological Practices, and Reporting of Cost-effectiveness Analyses: Second Panel on Cost-Effectiveness in Health and Medicine." JAMA 2016. <https://jamanetwork.com/journals/jama/fullarticle/2552214>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
