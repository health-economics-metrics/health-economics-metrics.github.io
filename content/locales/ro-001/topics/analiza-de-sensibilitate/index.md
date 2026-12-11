# Analiza de sensibilitate

Analiza de sensibilitate deterministă (DSA) variază câte o ipoteză pe rând într-un interval plauzibil pentru a vedea dacă concluzia rezistă. Vizualizarea standard este diagrama tornado: parametrii ordonați după cât de mult schimbă rezultatul.

## De ce contează

Orice model economic este construit pe estimări — timp economisit, adoptare, costuri unitare. Evaluarea tehnologiilor medicale refuză să accepte o estimare punctuală („ROI este 340%”) fără dovada că rezultatul rezistă la dezacorduri rezonabile privind datele de intrare. Diagrama tornado îi spune decidentului *ce ipoteză să interogheze*: dacă argumentul funcționează doar când parametrul cel mai contestat este la capătul optimist, toată lumea vede imediat asta.

Acesta este cel mai transferabil obicei din economia sănătății către studiile de caz din software.

## Matematica

Pentru fiecare parametru p cu intervalul plauzibil [p_low, p_high]:

```
Result_low  = model(p = p_low,  all others at base case)
Result_high = model(p = p_high, all others at base case)
Swing(p)    = |Result_high − Result_low|
```

Ordonați parametrii după amplitudinea variației; reprezentați bare orizontale în jurul rezultatului din cazul de bază. Variante: DSA în două direcții (variați doi parametri pe o grilă), analiza de prag (găsiți valoarea parametrului la care decizia se inversează).

## Exemplu lucrat

Asistent de programare AI pentru 200 de dezvoltatori. Cazul de bază: licență 39 £/dezvoltator/lună; 30 min/dezvoltator/zi economisite; cost încărcat 60 £/oră; 220 de zile lucrătoare.

```
Base-case annual benefit = 200 × 0.5h × 220 × £60 = £1,320,000
Annual cost              = 200 × £39 × 12         = £93,600
Base-case net            = £1,226,400
```

Tornado (câte un parametru):

```
Time saved 0.1–1.0 h/day: net = £170,400 … £2,546,400   (swing £2.38M) ← dominates
Loaded cost £40–£80/h:    net = £786,400 … £1,666,400   (swing £0.88M)
Working days 200–240:     net = £1,106,400 … £1,346,400 (swing £0.24M)
Licence £30–£50/mo:       net = £1,248,000 … £1,200,000 (swing £48k)
```

Analiza de prag: beneficiul net ajunge la zero la circa **2,1 minute/zi** economisite. Decizia este insensibilă la prețul licenței și depinde integral de estimarea timpului economisit — deci măsurați-o pe aceea, nu restul. (Și amintiți-vă că rezultatul este capacitate, nu numerar — vedeți [numerar eliberat vs neeliberat](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/).)

## Legătura cu ingineria software

Inginerii au deja acest instinct sub forma „și dacă ne înșelăm în privința lui X?” — DSA doar îl face sistematic și vizibil. Puneți o diagramă tornado în fiecare propunere de instrumente, plan de capacitate și analiză construi-versus-cumpăra. Transformă certurile despre al cui instinct are dreptate în acorduri despre ce parametru trebuie măsurat — adesea printr-un proiect-pilot, a cărui valoare poate fi la rândul ei evaluată (vedeți [valoarea așteptată a informației perfecte](../valoarea-așteptată-a-informației-perfecte/)).

## Capcane

- **Intervale alese ca să flateze**: ±10% în jurul fiecărei intrări indiferent de incertitudinea reală. Estimările de timp economisit merită ±80%; prețurile licențelor ±10%.
- **Variația unul câte unul ratează interacțiunile** — parametrii corelați (adoptarea și timpul economisit) necesită analiză în două direcții sau [analiză de sensibilitate probabilistică](../analiza-de-sensibilitate-probabilistică/) completă.
- **Faceți analiza și o ignorați**: dacă tornado arată că argumentul depinde de un număr nesigur, pasul următor este măsurarea, nu aprobarea.

## Surse

- York Health Economics Consortium glossary: deterministic sensitivity analysis. <https://yhec.co.uk/glossary/deterministic-sensitivity-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
