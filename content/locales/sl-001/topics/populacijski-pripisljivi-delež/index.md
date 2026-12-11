# Populacijski pripisljivi delež (PAF)

PAF je delež bremena bolezni ali izida v populaciji, ki ga je mogoče pripisati določeni izpostavljenosti dejavniku tveganja — delež, ki bi izginil, če bi izpostavljenost povsem odpravili. „Ta dejavnik tveganja podvoji vaše obete“ spremeni v populacijsko številko, s katero lahko naročnik dejansko načrtuje: za koliko primerov in koliko stroškov se določene izpostavljenosti res splača truditi.

## Zakaj je to pomembno

Levin je PAF uvedel leta 1953 za ozko, konkretno vprašanje: koliko pljučnega raka bi izginilo, če nihče ne bi kadil? Ista aritmetika danes določa obseg nacionalnega načrtovanja preventive, od strategij proti tobaku in debelosti do razvrstitev dejavnikov tveganja v študiji WHO o svetovnem bremenu bolezni, ker relativno tveganje samo po sebi ne pove nič o učinku — dejavnik tveganja lahko podvoji obete za redek dogodek in bremena bolezni v populaciji skoraj ne premakne, ali le malo zviša obete za pogost dogodek in kljub temu pojasni ogromen delež primerov. PAF je tisto, kar „dejavnik X je nevaren“ spremeni v „odprava dejavnika X bi preprečila toliko primerov na leto“, to pa je številka, ki jo poslovna utemeljitev preventivnega programa dejansko potrebuje. Koliko stane ukrepanje po tej številki, glejte v [ekonomiki preventive](../ekonomika-preventive/).

## Matematika

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

PAF raste s prevalenco izpostavljenosti in z relativnim tveganjem — zmerno povišano relativno tveganje (recimo 1,5×) pri zelo pogosti izpostavljenosti lahko da večji PAF kot dramatično relativno tveganje (recimo 5×) pri redki. Prav zato obstaja kot številka, ločena od relativnega tveganja.

## Praktični primer

Dejavnik tveganja je prisoten pri 30 % populacije (`prevalence_exposed = 0.3`) in tveganje za izid poveča za 2,5-krat (`relative_risk = 2.5`):

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

Slaba tretjina letnega bremena tega izida je pripisljiva izpostavljenosti — njena popolna odprava (teoretični strop; nobena resnična intervencija ne doseže 100-odstotne odprave izpostavljenosti) bi vsako leto preprečila približno 310 od 1.000 primerov.

## Povezava s programskim inženirstvom

PAF je epidemiološka različica vprašanja „kolikšen del naših incidentov je mogoče pripisati temu enemu temeljnemu vzroku?“ — enaka oblika vprašanja, kot si ga ekipe postavijo, ko določen razred uvedb ali odvisnosti merijo proti vsem produkcijskim incidentom, namesto da bi vsak incident obravnavale kot enako vreden popravila na enak način. Kategorija temeljnega vzroka, prisotna v velikem deležu uvedb in z le zmernim relativnim tveganjem za incident, je lahko pri odločitvi, kam najprej usmeriti inženirsko delo, pred redko kategorijo z visokim relativnim tveganjem — natanko uvid PAF, preveden.

## Pasti

- **Seštevanje PAF po dejavnikih tveganja**: PAF več dejavnikov, ki vplivajo na isti izid, se ne seštejejo v 100 % — skupaj jih lahko presežejo, ker se dejavniki medsebojno vplivajo in si delijo vzročne poti. Vsak PAF obravnavajte kot „če bi odpravili samo ta dejavnik“, nikoli kot razdelitev skupnega tveganja.
- **Presaditev relativnega tveganja med populacijami**: relativno tveganje, ocenjeno v eni populaciji (druga izhodiščna prevalenca, drugi moteči dejavniki), da zavajajoč PAF, če ga uporabite na prevalenci izpostavljenosti druge populacije.
- **Mešanje PAF s pripisljivim tveganjem pri izpostavljenih**: PAF je na ravni populacije in je odvisen od prevalence izpostavljenosti; pripisljivo tveganje pri izpostavljenih je na ravni posameznika in ni. Odgovarjata na različni vprašanji — ne navajajte enega kot odgovor na drugo.

## Viri

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
