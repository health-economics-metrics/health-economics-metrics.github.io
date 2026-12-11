# Analiza občutljivosti

Deterministična analiza občutljivosti (DSA) spreminja po eno predpostavko naenkrat v verjetnem razponu, da pokaže, ali zaključek zdrži. Običajna vizualizacija je tornado diagram: parametri, razvrščeni po tem, kako močno zanihajo rezultat.

## Zakaj je to pomembno

Vsak ekonomski model je zgrajen na ocenah — prihranjeni čas, sprejetost, stroški na enoto. Vrednotenje zdravstvenih tehnologij ne sprejme točkovne ocene („ROI je 340 %“) brez dokaza, da zaključek zdrži razumna nesoglasja o vhodnih podatkih. Tornado diagram odločevalcu pove, *katero predpostavko naj zasliši*: če utemeljitev zdrži le, ko je najbolj sporni parameter na optimističnem koncu, to takoj vidijo vsi.

To je najbolje prenosljiva navada iz zdravstvene ekonomike v poslovne utemeljitve programske opreme.

## Matematika

Za vsak parameter p z verjetnim razponom [p_low, p_high]:

```
Result_low  = model(p = p_low,  all others at base case)
Result_high = model(p = p_high, all others at base case)
Swing(p)    = |Result_high − Result_low|
```

Parametre razvrstite po nihaju; narišite vodoravne stolpce okoli izhodiščnega rezultata. Različice: dvosmerna DSA (dva parametra spreminjate na mreži), analiza praga (poiščete vrednost parametra, pri kateri se odločitev obrne).

## Praktični primer

Pomočnik za kodiranje z UI za 200 razvijalcev. Izhodiščni primer: licenca 39 £/razvijalca/mesec; prihranjenih 30 min/razvijalca/dan; obremenjeni strošek 60 £/uro; 220 delovnih dni.

```
Base-case annual benefit = 200 × 0.5h × 220 × £60 = £1,320,000
Annual cost              = 200 × £39 × 12         = £93,600
Base-case net            = £1,226,400
```

Tornado (po en parameter naenkrat):

```
Time saved 0.1–1.0 h/day: net = £170,400 … £2,546,400   (swing £2.38M) ← dominates
Loaded cost £40–£80/h:    net = £786,400 … £1,666,400   (swing £0.88M)
Working days 200–240:     net = £1,106,400 … £1,346,400 (swing £0.24M)
Licence £30–£50/mo:       net = £1,248,000 … £1,200,000 (swing £48k)
```

Analiza praga: neto korist doseže nič pri približno **2,1 minute/dan** prihranka. Odločitev ni občutljiva na ceno licence in je v celoti odvisna od ocene prihranjenega časa — zato izmerite to in ne ostalega. (In ne pozabite, da je rezultat zmogljivost, ne gotovina — glejte [prihranke, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/).)

## Povezava s programskim inženirstvom

Inženirji ta nagon že imajo kot „kaj pa, če se pri X motimo?“ — DSA ga le naredi sistematičnega in vidnega. V vsak predlog orodja, načrt zmogljivosti in analizo „kupiti ali razviti“ vstavite tornado diagram. Prepire o tem, čigav občutek je pravi, spremeni v dogovor o tem, kateri parameter je treba izmeriti — pogosto s pilotom, katerega vrednost je prav tako mogoče oceniti (glejte [pričakovano vrednost popolne informacije](../pričakovana-vrednost-popolne-informacije/)).

## Pasti

- **Razponi, izbrani za laskanje**: ±10 % okoli vsakega vhoda ne glede na dejansko negotovost. Ocene prihranjenega časa si zaslužijo ±80 %, cene licenc ±10 %.
- **Spreminjanje po enega zgreši interakcije** — korelirani parametri (sprejetost in prihranjeni čas) potrebujejo dvosmerno analizo ali popolno [verjetnostno analizo občutljivosti](../verjetnostna-analiza-občutljivosti/).
- **Narediti analizo in jo prezreti**: če tornado pove, da utemeljitev visi na eni mehki številki, je naslednji korak meritev, ne podpis.

## Viri

- York Health Economics Consortium glossary: deterministic sensitivity analysis. <https://yhec.co.uk/glossary/deterministic-sensitivity-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
