# Jutīguma analīze

Deterministiskā jutīguma analīze (DSA) maina vienu pieņēmumu pēc otra ticamā diapazonā, lai redzētu, vai secinājums izdzīvo. Standarta vizualizācija ir viesuļa diagramma: parametri sakārtoti pēc tā, cik stipri tie šūpo rezultātu.

## Kāpēc tas ir svarīgi

Katrs ekonomiskais modelis balstās uz novērtējumiem — ietaupīts laiks, lietojuma apjoms, vienības izmaksas. Veselības tehnoloģiju novērtējums nepieņem punktveida novērtējumu ("ROI ir 340%") bez pierādījumiem, ka secinājums ir noturīgs pret saprātīgām domstarpībām par ieejas datiem. Viesuļa diagramma lēmuma pieņēmējam parāda, *kuru pieņēmumu iztaujāt*: ja pamatojums darbojas tikai tad, kad visstrīdīgākais parametrs ir optimistiskajā galā, visi to redz uzreiz.

Šis ir visvieglāk pārnesamais ieradums no veselības ekonomikas uz programmatūras biznesa pamatojumiem.

## Matemātika

Katram parametram p ar ticamo diapazonu [p_low, p_high]:

```
Result_low  = model(p = p_low,  all others at base case)
Result_high = model(p = p_high, all others at base case)
Swing(p)    = |Result_high − Result_low|
```

Sakārtojiet parametrus pēc šūpošanās; uzzīmējiet horizontālus stabiņus ap bāzes gadījuma rezultātu. Varianti: divvirzienu DSA (maina divus parametrus režģī), sliekšņa analīze (atrod parametra vērtību, pie kuras lēmums mainās).

## Izstrādāts piemērs

MI kodēšanas asistents 200 izstrādātājiem. Bāzes gadījums: £39 licence izstrādātājam mēnesī; ietaupītas 30 minūtes izstrādātājam dienā; pilnās izmaksas £60 stundā; 220 darba dienas.

```
Base-case annual benefit = 200 × 0.5h × 220 × £60 = £1,320,000
Annual cost              = 200 × £39 × 12         = £93,600
Base-case net            = £1,226,400
```

Viesulis (pa vienam parametram):

```
Time saved 0.1–1.0 h/day: net = £170,400 … £2,546,400   (swing £2.38M) ← dominates
Loaded cost £40–£80/h:    net = £786,400 … £1,666,400   (swing £0.88M)
Working days 200–240:     net = £1,106,400 … £1,346,400 (swing £0.24M)
Licence £30–£50/mo:       net = £1,248,000 … £1,200,000 (swing £48k)
```

Sliekšņa analīze: neto ieguvums sasniedz nulli pie aptuveni **2,1 minūtes dienā** ietaupījuma. Lēmums nav jutīgs pret licences cenu un pilnībā atkarīgs no ietaupītā laika novērtējuma — tātad mēriet to, nevis pārējo. (Un atcerieties, ka rezultāts ir jauda, nevis nauda — skatiet [naudu atbrīvojošus un neatbrīvojošus](../naudu-atbrīvojoši-un-naudu-neatbrīvojoši-ietaupījumi/).)

## Saistība ar programmatūras inženieriju

Inženieri šo instinktu jau lieto kā "ja mēs kļūdāmies par X?" — DSA to tikai padara sistemātisku un redzamu. Iekļaujiet viesuļa diagrammu katrā rīka priekšlikumā, jaudas plānā un būvēt pret pirkt analīzē. Tā pārvērš strīdus par to, kura iekšējā sajūta ir pareiza, vienošanās par to, kuru parametru iet mērīt — bieži ar pilotprojektu, kura vērtību pašu var novērtēt (skatiet [pilnīgas informācijas sagaidāmo vērtību](../pilnīgas-informācijas-sagaidāmā-vērtība/)).

## Biežākās kļūdas

- **Diapazoni, kas izvēlēti, lai glaimotu**: ±10% ap katru ieeju neatkarīgi no faktiskās nenoteiktības. Ietaupītā laika novērtējumi pelna ±80%; licenču cenas ±10%.
- **Pa vienam palaiž garām mijiedarbības** — korelētiem parametriem (lietojuma apjoms un ietaupītais laiks) vajag divvirzienu analīzi vai pilnu [varbūtīgo jutīguma analīzi](../varbūtīgā-jutīguma-analīze/).
- **Analīzes veikšana un ignorēšana**: ja viesulis saka, ka pamatojums balstās uz vienu mīkstu skaitli, nākamais solis ir mērīšana, nevis paraksts.

## Avoti

- York Health Economics Consortium glossary: deterministic sensitivity analysis. <https://yhec.co.uk/glossary/deterministic-sensitivity-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
