# Rok života upravený o postihnutie (DALY)

DALY je jeden stratený rok zdravého života — zrkadlový obraz [QALY](../rok-života-upravený-o-kvalitu/) na strane záťaže. QALY počíta *získané* zdravie, DALY počíta zdravie *stratené* chorobou; intervencie sa oceňujú podľa **odvrátených** DALY.

## Prečo na tom záleží

DALY je štandard globálneho zdravia (WHO, štúdia Globálne zaťaženie chorobami a väčšina ministerstiev zdravotníctva krajín s nízkym a stredným príjmom plánuje v DALY). Ak váš softvér cieli na medzinárodné zdravotné systémy, darcov alebo programy zosúladené s WHO, jazykom hodnoty sú odvrátené DALY, nie získané QALY. Historická referenčná hodnota WHO-CHOICE: intervencia, ktorá odvráti DALY za menej než 1× HDP na obyvateľa, je „vysoko nákladovo efektívna“, 1–3× HDP na obyvateľa „nákladovo efektívna“ (WHO dnes od rigidného používania týchto pásiem odrádza, no v praxi sú stále všadeprítomné).

## Matematika

```
DALY = YLL + YLD

YLL (years of life lost)         = deaths × standard life expectancy at age of death
YLD (years lived with disability) = prevalence × disability weight

disability weight ∈ [0, 1], 0 = full health, 1 = equivalent to death
(weights published by the Global Burden of Disease study)
```

## Riešený príklad

Platforma pripomienok skríningu v regióne zvyšuje včasné odhalenie choroby. Ročne zabráni 10 predčasným úmrtiam (každé stojí 20 rokov oproti štandardnej očakávanej dĺžke života) a zabráni tomu, aby 200 ľudí žilo rok s ochorením s váhou postihnutia 0,2.

```
YLL averted = 10 × 20        = 200
YLD averted = 200 × 0.2      = 40
DALYs averted               = 240 per year
```

Ak platforma stojí 600 000 $/rok, náklady na odvrátený DALY sú 600 000 / 240 = **2 500 $**. V krajine s HDP na obyvateľa 8 000 $ je to výrazne pod referenčnou hodnotou 1× HDP — „vysoko nákladovo efektívne“ v pojmoch WHO-CHOICE.

## Súvislosť so softvérovým inžinierstvom

- Digitálne zdravotníctvo zamerané na globálnych financovateľov zdravia (Gavi, Global Fund, národné programy) by malo vyjadrovať dopad ako **náklady na odvrátený DALY** — to je metrika, v ktorej recenzenti grantov už uvažujú.
- DALY je tiež užitočná šablóna *účtovania záťaže* pre inžinierstvo: incidenty, nestabilné buildy a trenie so starými systémami sú „roky prežité s postihnutím“ pre kódovú základňu — inventár záťaže vážený rutinnou prácou ukáže, kde náprava nakúpi najviac „zdravých inžinierskych rokov“, tak ako tabuľky záťaže GBD usmerňujú zdravotnícke výdavky.

## Úskalia

- **Získané QALY ≠ odvrátené DALY číselne** — iné váhy, iné úmrtnostné tabuľky, iné konvencie (DALY historicky používali váženie podľa veku a diskontovanie vnútri miery). Neprevádzajte ich nenútene.
- **Používanie prahov v násobkoch HDP ako pečiatky** — sama WHO varuje, že ignorujú rozpočty a náklady príležitosti; pozri [prahy ochoty platiť](../prahy-ochoty-platiť/).
- **Nárokovanie DALY v mierke populácie z účinnosti na používateľa** bez vynásobenia mierou prijatia a adherencie — pozri [dosah a rovnosť](../dosah-a-rovnosť/).

## Zdroje

- WHO indicator registry: DALYs. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/158>
- Bertram MY, et al. "Cost-effectiveness thresholds: pros and cons." (WHO) <https://pmc.ncbi.nlm.nih.gov/articles/PMC4339959/>
- Marseille E, et al. on GDP-based thresholds, Health Policy and Planning. <https://academic.oup.com/heapol/article/32/1/141/2555408>
