# Agrāka iejaukšanās

Ja ietaupītā jauda ļauj speciālistam ātrāk izskatīt diagnostikas uzkrājumu, pacienti no gaidīšanas saraksta ātrāk pāriet aktīvā ārstēšanā — un agrāka ārstēšana parasti ir lētāka un labāka par vēlāku, jo neārstēti stāvokļi progresē.

## Kāpēc tas ir svarīgi

Slimības progresēšana ir veselības aprūpes saliktie procenti. Pacients, kas gaida ar neārstētu stāvokli, nav stabilā stāvoklī: vēzis pāriet augstākā stadijā, sirds mazspēja dekompensējas, viegla depresija kļūst smaga. Tāpēc agrāka iejaukšanās dod dubultu dividendi — **labākus iznākumus** (vairāk QALY, ārstējot no veselīgāka sākumpunkta) un bieži **zemākas ārstēšanas izmaksas** (agrīnas stadijas ārstēšana ir mazāk intensīva nekā vēlīna glābšana). Šis mehānisms "ātrākus ceļus" no darbības ērtības paceļ par klīnisku un ekonomisku nepieciešamību — un tas ir dziļais iemesls, kāpēc [kavējuma izmaksas](../kavējuma-izmaksas/) attiecas uz klīnisko programmatūru.

## Matemātika

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

Varbūtības svēršana ir būtiska: ne katrs gaidošais pacients progresē. Modelējiet pārejas varbūtību laika vienībā (no dabiskās norises datiem), nevis sliktāko gadījumu. Tad diskontējiet: pēc gadiem novērstas izmaksas šodien ir mazāk vērtas ([diskontēšana](../diskontēšana-un-laika-preference/)) — un ņemiet vērā, ka lielākā daļa agrīnās iejaukšanās ir *rentabla*, nevis *izmaksas ietaupoša* (skatiet [profilakses ekonomiku](../profilakses-ekonomika/)).

## Izstrādāts piemērs

Diabētiskās retinopātijas skrīninga uzkrājums: 4 000 pacientu, 6 mēnešu nobīde. MI atbalstīta vērtēšana caurlaidi trīskāršo un rindu iztīra 8 nedēļās. Dabiskā norise: ~2% gaidošo pacientu gadā, kamēr nav izskatīti, progresē līdz redzi apdraudošām stadijām.

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## Saistība ar programmatūras inženieriju

Divi pārnesumi. Pirmais, acīmredzamais: programmatūra, kas paātrina diagnostikas un ārstēšanas ceļus (šķirošana, MI vērtēšana, rezultātu maršrutēšana), naudā izsakāma tieši ar šo modeli — un modelis pasaka, kuru ceļu paātrināt: to, kuram ir stāvākā progresēšanas līkne, nevis garākā rinda. Otrais, inženierijas spogulis: **arī defekti progresē**. Dizainā noķerta kļūda maksā sarunu; produkcijā tā maksā incidentu; "pārbīdes pa kreisi" izmaksu līkne (10–100 reizes pa posmiem) ir progresēšanas modelis, un godīgā versija nes to pašu atrunu — agrīna atklāšana parasti ir rentabla, nevis bezmaksas nauda, jo recenzijām un testiem ir reālas izmaksas un lielākā daļa noķerto problēmu nekad nebūtu progresējušas.

## Biežākās kļūdas

- **Sliktākās progresēšanas pieņemšana visiem** — varbūtības svēršana ir atšķirība starp analīzi un aģitāciju.
- **Apsteigšanas laika nobīde**: agrāka slimības atrašana bez iznākumu maiņas izskatās pēc ieguvuma, bet nav; apgalvojums ir agrāka *efektīva iejaukšanās*, nevis agrāka atklāšana vien (skatiet [skrīninga ekonomiku](../skrīninga-ekonomika/)).
- **Dubulta uzskaite** ar gaidīšanas saraksta un RTT apgalvojumiem, kas balstās vienā paātrinājumā — viens ceļa uzlabojums, viens ieguvumu kopums, piešķirts vienreiz.

## Avoti

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
