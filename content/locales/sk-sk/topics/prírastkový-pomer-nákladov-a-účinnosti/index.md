# Prírastkový pomer nákladov a účinnosti (ICER)

ICER sú dodatočné náklady na jednotku dodatočného zdravotného účinku, keď si zvolíte jednu možnosť pred druhou najlepšou alternatívou. Je to nadpisové číslo hodnotenia zdravotníckych technológií. (Keď je jednotkou účinku QALY, nazýva sa aj prírastkový pomer nákladov a úžitku, ICUR.)

## Prečo na tom záleží

Zdravotné systémy nikdy nehodnotia technológiu izolovane — vždy *prírastkovo*, oproti tomu, čo by sa inak robilo. NICE porovnáva ICER technológie so svojím prahom **20 000–30 000 £ za QALY**; americký inštitút ICER vykazuje v pásme 50 000 – 200 000 $/QALY; Kanada pracuje zhruba s 50 000 CAD$/QALY. Či sa váš produkt národnej zdravotnej službe „oplatí“, formálne znamená, či jeho ICER prejde miestnym prahom. Pozri [prahy ochoty platiť](../prahy-ochoty-platiť/).

## Matematika

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

Pravidlá výkladu:

- ΔC &lt; 0, ΔE > 0: nová možnosť **dominuje** — lacnejšia a lepšia; pomer netreba.
- ΔC > 0, ΔE > 0: vypočítajte ICER, porovnajte s prahom λ; prijmite, ak ICER &lt; λ.
- ΔC > 0, ΔE &lt; 0: nová možnosť je dominovaná — zamietnite.
- Pomery sa pri ΔE blízkom nule správajú zle — na zoraďovanie uprednostnite [čistý peňažný prínos](../čistý-peňažný-prínos/).

Komparátorom musí byť *druhá najlepšia nedominovaná možnosť*, nie „nerobiť nič“ — pozri [dominanciu a hranicu efektívnosti](../dominancia-a-hranica-efektívnosti/).

## Riešený príklad

Služba diaľkového monitorovania pacientov so srdcovým zlyhávaním, na 1 000 pacientov/rok, oproti obvyklej starostlivosti:

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

12 000 £/QALY je pohodlne pod prahom NICE 20 000 £ — silný prípad. Všimnite si, ako záleží na *čistých* nákladoch: bez kompenzácie 600 000 £ by bol ICER 36 000 £/QALY a prípad by pravdepodobne neprešiel. Práve na kompenzáciách nákladov a kvalite ich dôkazov sa tieto analýzy vyhrávajú a prehrávajú (pozri [odvrátené následné náklady](../odvrátené-následné-náklady/)).

## Súvislosť so softvérovým inžinierstvom

Disciplína ICER sa celá prenáša na inžinierske rozhodnutia:

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

— prírastkové náklady na ďalšie nasadenie, na ušetrenú hodinu inžiniera, na odvrátený incident — vždy oproti druhej najlepšej alternatíve, nie oproti nečinnosti. Dva zvyky, ktoré sa oplatí prevziať: (1) *komparátor výslovne pomenujte*; väčšina tvrdení o návratnosti nástrojov potajomky porovnáva so slameným panákom; (2) *najprv náklady vyčistite* — nástroj, ktorý stojí 100 tis. £, ale vytláča 80 tis. £ existujúcich výdavkov, má ΔC = 20 tis. £.

## Úskalia

- **Porovnávanie ICER medzi menami bez výslovného kroku prevodu**: ICER vypočítaný v mene jednej krajiny treba pred porovnaním s prahom inej krajiny previesť uvedenou metódou — pozri [porovnanie ICER medzi menami](../porovnanie-icer-medzi-menami/), prečo samotná voľba prevodného koeficientu (parita kúpnej sily či trhový kurz) môže obrátiť rozhodnutie o prijatí.
- **Manipulácia komparátora**: porovnanie so zastaraným alebo umelo zlým základom nafukuje ΔE a lichotí ICER.
- **Priemery namiesto prírastkov**: náklady na QALY celého programu nie sú ICER jeho rozšírenia či prijatia.
- **Uctievanie bodového odhadu**: ICER sú pomery dvoch neistých rozdielov; neistotu vykazujte cez [PSA a CEAC](../pravdepodobnostná-analýza-citlivosti/).
- **Záporné ICER sú nejednoznačné** (lacnejšie a lepšie aj drahšie a horšie dávajú rovnaké znamienko) — záporný ICER nikdy nevykazujte bez uvedenia kvadrantu.

## Zdroje

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
