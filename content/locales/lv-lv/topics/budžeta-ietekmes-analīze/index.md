# Budžeta ietekmes analīze (BIA)

BIA novērtē, ko intervences ieviešana nodara konkrēta maksātāja **budžetam** nākamo 1–5 gadu laikā. Tā atbild par *pieejamību budžetam*; rentabilitāte atbild par *vērtību*. Tehnoloģija var būt izcila vērtība un tomēr nepieejama — vai pieejama un slikta vērtība. Nopietnos novērtējumos vajag abus.

## Kāpēc tas ir svarīgi

Finanšu direktora jautājums nekad nav "kāds ir ICER?" — tas ir "ko tas dara nākamā gada budžetam?" ISPOR labās prakses vadlīnijas (nozares standarts) nosaka: paša maksātāja perspektīva, 1–5 gadu horizonts, *nediskontētas* gada naudas plūsmas, reālistiskas ieviešanas līknes un scenāriju (nevis varbūtīgā) nenoteiktība. NICE prasa budžeta ietekmes informāciju līdzās rentabilitātei; produkts ar nacionālo budžeta ietekmi virs aptuveni £20 milj. gadā Anglijā izraisa komerciālas sarunas neatkarīgi no tā ICER.

## Matemātika

```
BI_year_t = Cost_scenario_with_new(t) − Cost_scenario_current(t)

Cost_scenario(t) = Σ over patient groups:
   eligible population(t) × uptake(t) × net cost per patient(t)

net cost per patient = intervention cost − displaced care cost + induced care cost
```

Galvenās modelēšanas izvēles: atbilstošās populācijas pieaugums, ieviešanas līkne (pieņemšana nekad nav tūlītēja), ko jaunais variants izspiež, un kādu pieprasījumu tas *rada* (vieglāka piekļuve → vairāk lietotāju).

## Izstrādāts piemērs

Maksātājs, kas sedz 2 milj. cilvēku, apsver digitālo terapiju par £300 pacientam gadā; atbilstoši 1,5% dalībnieku (30 000); ieviešana 20% → 40% → 60% 3 gados; katrs lietotājs izspiež £120 gadā citas aprūpes.

```
Net cost per user = 300 − 120 = £180

Year 1: 30,000 × 0.20 × 180 = £1.08M
Year 2: 30,000 × 0.40 × 180 = £2.16M
Year 3: 30,000 × 0.60 × 180 = £3.24M
```

Pat ja produkta ICER ir spožs £8 000 par QALY, maksātājam līdz 3. gadam jāatrod £3,24 milj. *jaunas naudas* — izspiestie £120 ir plāni izkliedēti pa citām budžeta rindām un netiks atbrīvoti kā nauda (skatiet [naudu atbrīvojošus un neatbrīvojošus](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/)). Tāpēc vērtība uz vienību un pieejamība budžetam ir atsevišķi šķēršļi.

## Saistība ar programmatūras inženieriju

BIA ir tieši finanšu direktoram paredzēts papildinājums ROI uz vietu: "tas ir rentabli uz izstrādātāju, bet vai šajā finanšu gadā varam atļauties izvērst visā organizācijā?" Modelējiet licenču līmeņus, ieviešanas S-līkni, izspiestos rīku izdevumus, kas naudā atbrīvojas tikai tad, kad vecie līgumi patiešām beidzas, un radīto lietošanu (lētāks CI → vairāk CI). 3 gadu budžeta ietekmes tabula līdzās ROI ir tas, kas uzņēmuma rīku priekšlikumu padara finanšu daļai ticamu. Publicētā budžeta ietekmes kopsummas sadalīšana pa vietnēm, kohortām vai finanšu gadiem — un daļu precīza saskaņošana ar publicēto skaitli — ir tieši [precīza centu izmaksu sadale](../precīza-centu-izmaksu-sadale/); daudzo rindu, kas veido kopsummu, saskaitīšana ir [valūtai droša izmaksu apkopošana](../valūtai-droša-izmaksu-apkopošana/).

## Biežākās kļūdas

- **Tūlītējas ieviešanas fantāzija**: 1. gada ietekme aprēķināta ar stabila stāvokļa pieņemšanu.
- **Izspiesto izmaksu skaitīšana kā naudu**, kad tā ir izkliedēta jauda.
- **Radītā pieprasījuma ignorēšana** — piekļuves uzlabojumi palielina atbilstošās populācijas lietojumu.
- **BIA un CEA horizontu/diskontēšanas jaukšana**: BIA pēc dizaina ir īsa horizonta, nediskontēta un maksātājam specifiska.

## Avoti

- Sullivan SD, et al. ISPOR BIA Good Practice II Task Force. Value in Health 2014;17(1):5–14. <https://pubmed.ncbi.nlm.nih.gov/24438712/>
- ISPOR good practices: budget impact analysis. <https://www.ispor.org/heor-resources/good-practices/article/principles-of-good-practice-for-budget-impact-analysis-ii>
