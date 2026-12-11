# WSJF un CD3

CD3 (kavējuma izmaksas, dalītas ar ilgumu) un WSJF (svērtais īsākais darbs vispirms) ir prioritizēšanas likumi, kas darbu plāno pēc **vērtības blīvuma**: cik daudz kavējuma izmaksu noņem uz patērētās trūcīgās jaudas vienību. Pie kopīgas, fiksētas jaudas augstākais CD3 pirmajā vietā ir matemātiski optimāla secība kopējo kavējuma izmaksu minimizēšanai.

## Kāpēc tas ir svarīgi

Katrs uzkrājums ir normēšanas problēma: daudz cienīgu vienumu, viena caurule. Veselības ekonomika to pašu problēmu veselības budžetiem atrisināja ar rentabilitātes līgas tabulām — ranžēt intervences pēc iegūtās veselības uz mārciņu un finansēt pa sarakstu uz leju, līdz budžets beidzas. CD3 ir identiska loģika piegādes jaudai: ieguvums uz *ierobežotā resursa* vienību, finansēts ranga secībā. Pareiza secība ir bezmaksas nauda — tas pats darbs, tā pati jauda, mazākas kopējās kavējuma izmaksas.

## Matemātika

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

CD3 ar īstu valūtu ([kavējuma izmaksas](../kavējuma-izmaksas/)) ir stingri spēcīgāks par WSJF bezvienības punktiem — WSJF pret CD3 ir tas pats, kas daudzkritēriju vērtēšana pret pilnu [izmaksu-lietderības analīzi](../izmaksu-lietderības-analīze/): lietojama, kad naudā izteikt ir nepraktiski, manipulējama, kad punktiem nav enkura.

## Izstrādāts piemērs

Trīs funkcijas, viena komanda:

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

CD3 secība: B, C, A. Salīdziniet kopējās kavējuma izmaksas ar "lielākās CoD vispirms" (A, B, C):

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

Tās pašas funkcijas, tā pati komanda — secība vien ietaupa £80 000. Intuīcija: mazie, steidzamie vienumi iet pirmie, jo savas kavējuma izmaksas atbrīvo lēti; lielais vienums īsi pagaidot zaudē maz.

## Saistība ar programmatūras inženieriju

Veselības programmatūras portfeļiem CoD izsakiet šī repozitorija mācītajās vienībās: QALY nedēļā × slieksnis + darbības £ nedēļā, un uzkrājums kļūst tieši samērojams ar to, kā veselības sistēma ranžē visu pārējo, ko pērk. Divas prakses piezīmes: (1) ilgums nozīmē *kalendāra laiku, kas aizņem ierobežojumu*, nevis pūles — 2 nedēļu vienums, kam vajag 2 dienas no sastrēguma komandas, ir lētāks, nekā izskatās (skatiet [lejupējo resursu optimizāciju](../lejupējo-resursu-optimizācija/)); (2) slimnīcas to pašu likumu piemēro netieši, kad operāciju sarakstus sakārto pēc steidzamības svērtas caurlaides — klīniskās prioritātes kategorijas ir pēc smaguma svērts CD3 (skatiet [QALY iztrūkumu un smaguma modifikatorus](../qaly-iztrūkums-un-smaguma-modifikatori/)).

## Biežākās kļūdas

- **WSJF punktu teātris**: bezvienības Fibonači debates saplūst uz to, kurš argumentē skaļāk; vismaz uzkrājuma augšgala vienumus enkurojiet īstā CoD.
- **Spēles ar ilgumu**: vienumu sadalīšana, lai uzpūstu CD3 rangu — labi, ja daļas dod vērtību neatkarīgi, krāpšana, ja nedod.
- **Steidzamības profilu ignorēšana**: termiņa formas CoD (regulatīvie datumi) lauž vienmērīga tempa pieņēmumu; tos plānojiet pēc datuma izpildāmības, pārējos pēc CD3.
- **Pārranžēšanas virpulis**: CD3 ir secības lēmumiem apņemšanās brīdī, nevis ikdienas darbā esošo pārkārtošanai (par WIP skatiet [plūsmas metrikas](../plūsmas-metrikas/)).

## Avoti

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
