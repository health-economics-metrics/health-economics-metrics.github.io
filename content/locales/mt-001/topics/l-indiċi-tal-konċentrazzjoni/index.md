# L-Indiċi tal-Konċentrazzjoni

L-Indiċi tal-Konċentrazzjoni (Wagstaff, Paci, van Doorslaer, 1991) huwa l-miżura statistika standard tal-inugwaljanza relatata mal-istat soċjoekonomiku f'varjabbli tas-saħħa, li tvarja minn -1 sa 1. Negattiv ifisser li l-varjabbli tas-saħħa huwa kkonċentrat fost dawk soċjoekonomikament żvantaġġati, pożittiv ifisser li huwa kkonċentrat fost dawk aħjar, u żero ifisser li m'hemm l-ebda gradjent soċjoekonomiku konsistenti — jittrasforma suspett dwar distribuzzjoni mhux indaqs f'numru wieħed komparabbli.

## Għaliex huwa importanti

Programm jista' jidher effettiv bħala aggregat u xorta jagħti l-benefiċċju tiegħu kważi kollu lil nies li diġà kienu aħjar. Tħassib distribuzzjonali bħal dan huwa eżattament dak li [l-firxa u l-ekwità](../il-firxa-u-l-ekwità/) isegwu b'mod deskrittiv — firxa maqsuma skont il-quintile tal-faqar, lakuna tal-ekwità bejn il-gruppi ta' fuq u t'isfel — iżda tabella maqsuma ma tingħasarx f'linja waħda ta' xejra, u ma tistax faċilment titqabbel bejn żewġ interventi kompletament differenti mkejla fuq skali differenti. L-Indiċi tal-Konċentrazzjoni jsolvi ż-żewġ problemi: jiġi kkalkulat bl-istess mod għal kwalunkwe varjabbli tas-saħħa kontra kwalunkwe klassifikazzjoni soċjoekonomika, għalhekk servizz tas-saħħa nazzjonali jista' jsegwi jekk l-inugwaljanza ta' servizz diġitali speċifiku hijiex qed titwessa' jew tidjieq minn rilaxx għal rilaxx, u jista' jqabbel il-ġustizzja distribuzzjonali tal-implimentazzjoni ta' app ma', ngħidu aħna, programm ta' screening, fuq l-istess skala normalizzata.

## Il-matematika

```
CI = (2 / mean(health_values)) × Cov(health_values, socioeconomic_ranks)

Cov(X, Y) = mean(X × Y) − mean(X) × mean(Y)   (population covariance)

socioeconomic_ranks: each person's fractional rank in the socioeconomic
distribution, in [0, 1] (0 = most disadvantaged, 1 = most advantaged;
for grouped/banded data, conventionally the midpoint rank of each group)
```

Din hija l-"formula konvenjenti tal-kovarjanza" (O'Donnell, van Doorslaer, Wagstaff, Lindelow, Bank Dinji 2008) — il-qasira standard tal-prattikant biex jikkalkula l-Indiċi tal-Konċentrazzjoni direttament minn osservazzjonijiet f'pari, mingħajr ma l-ewwel ipinġi u jintegra taħt kurva tal-konċentrazzjoni.

## Eżempju maħdum

Punteġġ ta' saħħa tajba rrappurtata mill-persuna (1 = l-agħar, 4 = l-aħjar) osservat f'erba' kwartili soċjoekonomiċi ta' daqs indaqs, kull wieħed irrappreżentat mill-grad tan-nofs tal-kwartil tiegħu:

```
health_values        = [1.0, 2.0, 3.0, 4.0]
socioeconomic_ranks  = [0.125, 0.375, 0.625, 0.875]

mean(health_values)        = 2.5
mean(health × rank)        = mean([0.125, 0.75, 1.875, 3.5]) = 1.5625
mean(socioeconomic_ranks)  = 0.5

Cov = 1.5625 − 2.5 × 0.5 = 0.3125

CI = 2 × 0.3125 / 2.5 = 0.25
```

`0.25` pożittiv ifisser li dan il-punteġġ tas-saħħa huwa kkonċentrat fost il-grupp soċjoekonomikament vantaġġat — ir-rispondenti b'punteġġ ogħla jinklinaw lejn it-tarf aħjar tal-klassifikazzjoni.

## Rabta mal-inġinerija tas-softwer

Dan huwa l-istess kejl tal-inugwaljanza bbażat fuq il-kovarjanza użat fl-ekonomija b'mod ġenerali (il-kuġin tal-koeffiċjent Gini), u jikkorrispondi għal kejl jekk il-benefiċċji ta' prodott tas-softwer humiex ikkonċentrati fost segmenti ta' utenti diġà vantaġġati minflok mifruxa b'mod ekwu — estensjoni diretta tal-[firxa u l-ekwità](../il-firxa-u-l-ekwità/) (id-dimensjoni "firxa" ta' RE-AIM) f'miżura statistika formali minflok lakuna deskritta. Fejn il-firxa u l-ekwità jirrapportaw l-impatt għal kull saff, l-Indiċi tal-Konċentrazzjoni jagħfas id-distribuzzjoni kollha f'numru wieħed bis-sinjal, adattat bħala KPI wieħed segwit bejn ir-rilaxxi — prattiku għal dashboard, fejn analiżi maqsuma sħiħa mhix.

## Nases komuni

- **Drift tal-konvenzjoni tas-sinjal**: is-sinjal jiddependi minn kif jiġu definiti kemm il-varjabbli tas-saħħa kif ukoll il-grad — jekk tibdel xi wieħed jinqaleb is-sinjal, għalhekk il-konvenzjoni użata trid dejjem tiġi ddikjarata b'mod espliċitu flimkien ma' kull valur irrappurtat.
- **Gradi tal-konfini minflok gradi tan-nofs**: data soċjoekonomika miġbura jew f'faxex (eż. quintiles) teħtieġ li jintuża l-grad frazzjonali ta' kull grupp fin-*nofs* tiegħu, mhux fil-konfini tiegħu, inkella l-indiċi jkun preġudikat.
- **Li taqra "qrib iż-żero" bħala "l-ebda inugwaljanza"**: Indiċi tal-Konċentrazzjoni qrib iż-żero jfisser "l-ebda gradjent soċjoekonomiku konsistenti", mhux "l-ebda inugwaljanza" f'sens assolut — inugwaljanzi li jikkumpensaw lil xulxin f'direzzjonijiet differenti jistgħu jikkanċellaw.

## Sorsi

- Wagstaff A, Paci P, van Doorslaer E. "On the measurement of inequalities in health." Soc Sci Med. 1991;33(5):545-57.
- O'Donnell O, van Doorslaer E, Wagstaff A, Lindelow M. "Analyzing Health Equity Using Household Survey Data." World Bank. 2008 — the standard practitioner handbook, source of the convenient covariance formula used here. <https://openknowledge.worldbank.org/entities/publication/98380884-0d1d-53d2-b95f-ec6be2019414>
