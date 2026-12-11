# Ekonomika skríningu

Ekonomika skríningu rozhoduje o hodnote testovania bezpríznakových populácií. Základný matematický fakt: **pri nízkej prevalencii choroby aj vynikajúce testy produkujú väčšinou falošné pozitivity** — a následné náklady na ich preverovanie môžu pohltiť prínos skutočných nálezov.

## Prečo na tom záleží

Od roku 1968 určujú latku pre populačný skríning Wilsonove–Jungnerove kritériá WHO: ochorenie musí byť závažné, test prijateľný a presný, musí existovať účinná liečba a ekonomika musí vychádzať. Národný skríningový výbor Spojeného kráľovstva pred schválením akéhokoľvek národného programu uplatňuje formálnu analýzu nákladovej efektívnosti — a väčšinu návrhov zamietne. Každá prezentácia typu „AI preskrínuje všetkých na všetko“ narazí na tento mechanizmus a zvyčajne prehrá s aritmetikou nižšie.

## Matematika

Pozitívna prediktívna hodnota (PPV) — pravdepodobnosť, že pozitívny výsledok je skutočný — sa pri nízkej prevalencii zrúti:

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

Jedenásť z dvanástich pozitivít je falošných. Ekonomika celého programu:

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## Riešený príklad

AI skríning sietnice na zriedkavé ochorenie, 100 000 ľudí, prevalencia 0,5 %, senzitivita 90 %, špecificita 95 %, snímka 15 £, potvrdzujúce vyšetrenie 400 £:

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

Ak včasná liečba ušetrí 20 000 £ + 1 QALY na prípad, program prejde s prehľadom. Zvýšte špecificitu na 99 % (menej falošných poplachov): náklady na vyšetrenia klesnú na (450 + 995) × 400 = 0,58 mil. £, spolu 2,08 mil. £, náklady na prípad ≈ **4 622 £** — pri nízkej prevalencii sa ekonomika skríningu vyhráva špecificitou, nie senzitivitou.

## Súvislosť so softvérovým inžinierstvom

Statická analýza, bezpečnostné skenovanie a detekcia anomálií sú skríningové programy nad kódovými základňami a telemetriou, kde je prevalencia skutočných chýb často hlboko pod 1 % na každú príležitosť na upozornenie. Rovnaká matematika vysvetľuje únavu z upozornení: skener s 95 % špecificitou na kóde s nízkou prevalenciou zavalí tímy falošnými pozitivitami a každá z nich stojí pozornosť a narúša dôveru, až sa ignorujú aj skutočné upozornenia (klinický termín je *ujma zo skríningu*, inžiniersky *otupenosť voči pageru*). Nápravy sa prenášajú zo zdravotníctva: zvyšujte špecificitu skôr než senzitivitu, skrínujte podskupiny s vyššou prevalenciou (zacielenie podľa rizika ↔ skenovanie len zmeneného kódu) a do ekonomiky nástroja započítajte náklady triáže — pozri [NNT](../počet-potrebných-liečených/) a [klinické hodnotenie AI](../klinické-hodnotenie-ai/). Na dimenzovanie celého skríningového programu, nie jedného testu, pozri [počet potrebných skrínovaných](../počet-potrebných-skrínovaných/) — koľko ľudí musí prejsť celou cestou „skrínuj a lieč“, aby sa zabránilo jednému výsledku.

## Úskalia

- **Uvádzanie senzitivity a špecificity bez prevalencie** — presnosť bez PPV je marketing.
- **Ignorovanie naddiagnostiky**: nájdenie nečinnej „choroby“, ktorá by nikdy neublížila, spúšťa skutočné liečebné náklady a ujmy.
- **Skreslenie predstihom**: skoršie zistenie bez zmeny výsledkov nafukuje zdanlivé prežitie — pozri [skoršiu intervenciu](../skoršia-intervencia/).

## Zdroje

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
