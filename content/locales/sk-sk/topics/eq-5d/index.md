# EQ-5D

EQ-5D je štandardizovaný dotazník skupiny EuroQol na meranie kvality života súvisiacej so zdravím. Je to nástroj, ktorý vytvára váhy úžitku vo väčšine výpočtov [QALY](../rok-života-upravený-o-kvalitu/) — referenčný prípad NICE ho označuje za preferovanú mieru pre dospelých.

## Prečo na tom záleží

Každý digitálny zdravotnícky produkt, ktorý chce tvrdiť, že prináša QALY, potrebuje úžitky z validovaného nástroja a EQ-5D je predvolená voľba v Spojenom kráľovstve a vo veľkej časti Európy. Je dosť krátky na vloženie do aplikácie (5 otázok + vizuálna škála), takže softvérové produkty môžu zbierať údaje o výsledkoch v kvalite HTA ako vedľajší efekt bežného používania — štrukturálna výhoda oproti liekom, ktoré potrebujú osobitné štúdie.

## Matematika

EQ-5D-5L kladie jednu otázku v každej z **5 dimenzií** — pohyblivosť, sebaobsluha, bežné činnosti, bolesť/nepohodlie, úzkosť/depresia —, každú s **5 úrovňami** odpovede (žiadne problémy … extrémne problémy), a vizuálnu analógovú škálu 0–100 (EQ VAS).

```
Health state = 5-digit profile, e.g. "21221"
Utility index = value_set(profile)

The value set is country-specific, derived from time-trade-off /
discrete-choice surveys of the general public. Anchors: 1 = full health,
0 = dead; states worse than death are negative (UK 3L set floor: −0.594).
```

Aritmetika QALY potom pokračuje ako `duration × utility`.

## Riešený príklad

Aplikácia na rehabilitáciu pohybového aparátu meria EQ-5D-5L pri zaradení a po 6 mesiacoch u 1 000 používateľov, ktorí program dokončili.

```
Mean utility at baseline:  0.62
Mean utility at 6 months:  0.71
Gain sustained (assume) 1 year: (0.71 − 0.62) × 1.0 = 0.09 QALYs per user
```

Oproti zmene 0,03 v kontrolnej skupine (prirodzené zotavenie) je pripísateľný zisk 0,06 QALY/používateľ. Ocenené pri 20 000–30 000 £/QALY: **1 200–1 800 £ zdravotnej hodnoty na dokončujúceho používateľa** — číslo, ktoré ukotvuje cenové rokovanie aplikácie s platiteľom. (Minimálne klinicky významné rozdiely indexu EQ-5D sa zvyčajne pohybujú v rozmedzí 0,03–0,08, takže 0,06 je prijateľné, ale musí obstáť v porovnaní s kontrolou; pozri [výsledky hlásené pacientmi](../výsledky-hlásené-pacientmi/).)

## Súvislosť so softvérovým inžinierstvom

- **Zabudujte ho.** EQ-5D pri registrácii a v intervaloch sledovania je niekoľko obrazoviek rozhrania; odmenou sú dôkazy v kvalite HTA. Licenciu získajte od EuroQol (povinná, pre niektoré použitia bezplatná).
- **Použite správnu sadu hodnôt** pre krajinu nasadenia — rovnaké odpovede sa vo Veľkej Británii, Nemecku a Japonsku skórujú inak.
- **Dizajnová lekcia**: EQ-5D ukazuje, ako malý štandardizovaný dotazník so zverejnenou bodovacou funkciou dáva porovnateľný jednotný index. To je vzor aj pre akýkoľvek dôveryhodný index skúsenosti vývojára — štandardizovaný nástroj, zverejnené váhy, nie improvizované dojmy. Pozri [SPACE a DevEx](../space-a-devex/).

## Úskalia

- **Pred/po bez komparátora** — regresia k priemeru a prirodzené zotavenie nafukujú naivné zisky.
- **Skreslenie prežívania**: meranie len používateľov, ktorí zostali aktívni (pozri [udržanie a odchod](../udržanie-a-odchod-používateľov/)).
- **Miešanie verzií 3L a 5L alebo sád hodnôt** medzi štúdiami — systematicky odlišné čísla.
- **Stropové efekty** v mierne postihnutých populáciách: mnohí majú na začiatku skóre blízko 1,0 a niet kam preukázať zisk.
- **Považovanie sady hodnôt za samozrejmú**: čísla úžitku zo sady hodnôt sa samy zisťovali od verejnosti metódou časového kompromisu (alebo príbuzných prieskumov založených na voľbe) — pozri [zisťovanie úžitku metódou časového kompromisu (TTO)](../zisťovanie-úžitku-metódou-časového-kompromisu/).

## Zdroje

- EuroQol: EQ-5D-5L. <https://euroqol.org/information-and-support/euroqol-instruments/eq-5d-5l/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
