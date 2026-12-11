# Il-Valur ta' Ħajja Statistika (VSL)

Il-valur ta' ħajja statistika (VSL) — imsejjaħ il-"valur ta' fatalità evitata" (VPF) fl-użu tar-Renju Unit — huwa l-ammont li *popolazzjoni* kollettivament lesta tħallas biex tnaqqas ir-riskju ta' mewt statistika waħda, miksub minn studji tal-iskambju bejn il-paga u r-riskju (kemm paga żejda l-ħaddiema jitolbu għal impjiegi aktar riskjużi) u stħarriġ ta' preferenza ddikjarata. Mhux il-prezz tal-ħajja ta' individwu identifikat; huwa kostruzzjoni ta' riskju tal-popolazzjoni, u inġinier tas-softwer li jibni sistemi li jnaqqsu r-riskju — algoritmi ta' triaġġ, dispaċċ tal-ambulanzi, monitoraġġ tas-sigurtà — jeħtieġ ikun jaf li ġej minn tradizzjoni teoretika differenti mill-[limiti tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/).

## Għaliex huwa importanti

Il-VSL/VPF huwa l-għodda standard biex timmonetizza tnaqqis fir-riskju ta' mortalità f'analiżi regolatorja tal-kost-benefiċċju: is-sigurtà tat-trasport, ir-regolament ambjentali, u xi interventi tas-saħħa pubblika kollha jmexxu l-każijiet ta' negozju tagħhom permezz tiegħu. Il-Green Book tat-Teżor tar-Renju Unit jippubblika ċifra ta' VPF miksuba mill-evidenza tas-suq tax-xogħol u tal-istħarriġ tar-Renju Unit, u d-Dipartiment tat-Trasport jużaha direttament fil-valutazzjoni tas-sigurtà fit-triq. Din hija tradizzjoni ta' valutazzjoni ġenwinament differenti mill-metodoloġija tal-QALY × limitu tar-rieda li tħallas: l-approċċ tal-limitu jivvaluta gwadanji ta' saħħa kontra dak li *baġit* tas-saħħa bħalissa jipproduċi fil-marġni, filwaqt li l-VSL/VPF jivvaluta t-tnaqqis tar-riskju kontra dak li n-nies f'suq tax-xogħol jew fi stħarriġ juru li jħallsu għalih. Iż-żewġ oqfsa mhux dejjem jistgħu jiġu rikonċiljati, u li tuża t-tnejn fl-istess każ mingħajr ma tirrikonoxxi dan huwa żball analitiku komuni.

## Il-matematika

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## Eżempju maħdum

Reġjun ta' 800,000 persuna jibbenefika minn intervent diġitali ta' dispaċċ/triaġġ għas-sigurtà fit-triq li jnaqqas ir-riskju annwali ta' mewt ta' kull persuna b'1 f'miljun (0.000001):

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

Bl-użu tal-Valur ta' Fatalità Evitata tar-Renju Unit, £2,180,000 (ċifra tat-Teżor/DfT, prezzijiet 2023/24 — il-Green Book jaġġornaha kull sena, erġa' vverifika qabel ma ssemmiha f'analiżi attiva):

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

Ftit anqas minn £1.75 miljun fis-sena ta' benefiċċju ta' mortalità monetizzat, minn tnaqqis tar-riskju li l-biċċa l-kbira tal-popolazzjoni affettwata qatt ma tinnota individwalment.

## Rabta mal-inġinerija tas-softwer

It-timijiet tas-softwer kritiku għas-sigurtà — firmware ta' apparat mediku, softwer ta' vetturi awtonomi, sistemi ta' kontroll industrijali — jiffaċċjaw eżattament din il-problema ta' prezzar meta jibnu l-każ tal-kost-benefiċċju għal investiment fis-sigurtà: kif tagħti prezz lil "evita falliment katastrofiku wieħed" meta l-falliment huwa rari, serju, u mifrux fuq popolazzjoni kbira ta' utenti? Il-VSL/VPF huwa preċedent reali, dokumentat pubblikament għal għexieren ta' snin, biex tpoġġi numru fuq tnaqqis tar-riskju rari, serju u f'livell ta' popolazzjoni — l-istess forma ta' argument bħal li tagħti prezz lil investiment SRE kontra qtugħ katastrofiku rari, biss b'riżultat ta' mortalità minflok ta' ħin waqfien.

## Nases komuni

- **Tittratta l-VSL bħala "il-prezz ta' ħajja identifikata"**: mhuwiex. Il-VSL/VPF hija kostruzzjoni statistika tal-popolazzjoni miksuba minn skambji ta' tnaqqis tar-riskju fuq ħafna nies, mhux valutazzjoni tal-ħajja jew il-mewt ta' persuna speċifika.
- **Għadd doppju ma' kalkolu ta' benefiċċju monetarju nett ibbażat fuq il-QALY**: li tuża ċifra ta' VSL/VPF u kalkolu separat ta' QALY × limitu fl-istess każ, mingħajr ma tirrikonċiljahom, bla ħoss jgħodd darbtejn il-valur tal-istess imwiet evitati. Agħżel qafas wieħed għal każ partikolari.
- **Trapjant ta' stima ta' VSL bejn kuntesti mingħajr aġġustament**: VSL miksuba mis-suq tax-xogħol ta' pajjiż wieħed, jew mid-data tal-paga u r-riskju ta' età tax-xogħol, applikata mingħajr aġġustament għal kuntest ta' dħul differenti jew popolazzjoni differenti (tfal, pensjonanti) hija kwistjoni metodoloġika li ilha ġenwinament kontestata — mhux waħda solvuta.

## Sorsi

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
