# Zdravím upravená očakávaná dĺžka života (HALE)

HALE je súhrn na úrovni populácie: počet rokov, ktoré môže človek očakávať, že prežije *v plnom zdraví*, s odpočtom rokov strávených v chorobe či postihnutí. Globálna HALE pri narodení bola okolo 61,9 roka oproti očakávanej dĺžke života 73,3 (WHO, údaje 2019) — ľudstvo prežíva posledné desaťročie života v priemere s menej než plným zdravím.

## Prečo na tom záleží

HALE je severka národnej a globálnej zdravotnej politiky — čitateľ cieľov „zdravého starnutia“, a medzera, ktorú odhaľuje (očakávaná dĺžka života mínus HALE), je záťaž, ktorú sa snažia uzavrieť prevencia, včasná intervencia a manažment chronických ochorení. Stratégie digitálneho zdravotníctva na úrovni ministerstiev sa zdôvodňujú v pojmoch HALE; portfólio aplikácií, skríningových služieb a monitorovacích programov sa napokon zbieha tu.

## Matematika

Štandardný výpočet je **Sullivanova metóda**:

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

Vstupy: štandardná úmrtnostná tabuľka plus prevalencia a váhy postihnutia zdravotných stavov (z údajov Globálneho zaťaženia chorobami). HALE súvisí s [DALY](../rok-života-upravený-o-postihnutie/) — záťaž DALY populácie a medzera HALE sú dva pohľady na to isté stratené zdravie.

## Riešený príklad

Národný digitálny program hypertenzie: 500 000 zapojených, priemerná kontrola krvného tlaku sa zlepší natoľko, že sa incidencia cievnej mozgovej príhody zníži o 0,2 percentuálneho bodu/rok. Pri modelovaní na celý život kohorty ušetria odvrátené príhody 15 000 rokov vážených postihnutím (YLD pri váhe 0,32 plus YLL zo smrteľných príhod).

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

Jedenásť dní znie málo — ale v mierke populácie sa národné metriky hýbu práve takto: ministerstvá nakupujú milióny drobných ziskov na osobu. Táto aritmetika tiež ukazuje, prečo **dominuje dosah**: intervencia dvakrát účinnejšia s desatinovým zápisom pohne HALE päťkrát menej. Pozri [dosah a rovnosť](../dosah-a-rovnosť/).

## Súvislosť so softvérovým inžinierstvom

HALE je vzor metriky zdravia flotily: **očakávaná životnosť služby × podiel tohto života strávený zdravo**. Platformový tím môže vypočítať „očakávanú zdravú životnosť služieb“ pre celý park — roky, ktoré má služba bežať, znížené o čas strávený v zhoršených, zastaraných alebo incidentových stavoch (váhy z deficitu voči SLO). Prerámuje spoľahlivosť z bodovej dostupnosti na celoživotné zdravie a smeruje nápravu na systémy, ktoré HALE parku sťahujú dolu.

## Úskalia

- **HALE sa hýbe pomaly a z mnohých príčin** — žiadna jednotlivá intervencia ňou merateľne „nepohne“; nárokujte si modelovaný príspevok, nie národnú štatistiku.
- **Údaje o prevalencii meškajú** roky; nedávne zisky sa v oficiálnej HALE neprejavia.
- **Porovnávanie HALE medzi krajinami** s rozdielnym meraním zdravotných stavov je zradné; používajte ju dlhodobo v rámci jedného systému.

## Zdroje

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
