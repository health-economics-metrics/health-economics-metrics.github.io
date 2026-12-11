# Izmaksu-lietderības analīze (CUA)

CUA ir izmaksu efektivitātes analīze ar **vispārīgu, preferencēm svērtu iznākumu** — gandrīz vienmēr [QALY](../kvalitātei-koriģēts-dzīves-gads/) (vai novērstu [DALY](../invaliditātei-koriģēts-dzīves-gads/)). Tā kā iznākuma vienība ir universāla, CUA var salīdzināt intervences pilnīgi atšķirīgās slimībās.

## Kāpēc tas ir svarīgi

Nacionālam veselības dienestam no viena budžeta jāizvēlas starp pretvēža zālēm, garīgās veselības lietotni un ķirurģisku robotu. Dabiskās vienības tos nevar salīdzināt; QALY var. Tāpēc CUA ir NICE un vairuma HTA iestāžu atsauces gadījuma metode: tās rezultāts — izmaksas par QALY, vērtētas pret [slieksni](../gatavības-maksāt-sliekšņi/) — ir tuvākais, kas veselības politikai ir universālam maiņas kursam. Ja vēlaties, lai jūsu programmatūru finansē *kaut kā cita vietā*, CUA ir arēna.

## Matemātika

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

Lietderības no validētiem instrumentiem ([EQ-5D](../eq-5d/)); izmaksas un QALY abas [diskontētas](../diskontēšana-un-laika-preference/) ar 3,5% (NICE atsauces gadījums); nenoteiktība ar [PSA](../varbūtīgā-jutīguma-analīze/).

## Izstrādāts piemērs

KBT lietotne vidēji smagai trauksmei salīdzinājumā ar gaidīšanas sarakstu uz klātienes terapiju, uz pacientu:

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 un ΔE &gt; 0: lietotne **dominē** — labāka un lētāka, attiecība nav vajadzīga. Ja terapijas aizstāšanas pieņēmums būtu tikai 10%, ΔC = 250 − 170 = +£80, un ICUR = 80 / 0,04 = **£2 000 par QALY** — joprojām krietni zem £20 000. Pamatojums izdzīvo pat tad, kad galveno pieņēmumu apgriež: tā izskatās noturīga CUA (un [viesuļa diagramma](../jutīguma-analīze/) to pierāda).

## Saistība ar programmatūras inženieriju

CUA dziļā ideja — *viena salikta, preferencēm svērta vienība nesalīdzināmu lietu salīdzināšanai* — ir modelis atšķirīgu inženierijas investīciju salīdzināšanai (drošība, izstrādātāja pieredze, uzticamība). Godīgās iespējas ir vai nu aizstāvama salikta vienība (reti), vai skaidra [izmaksu-seku tabula](../izmaksu-seku-analīze/) (parasti). Pret ko CUA brīdina, ir viltus saliktenis: svērts "ietekmes punktu skaits", kura svarus pieskaņoja pēc fakta, lai uzvarētu vēlamais variants. Veselības ekonomika gadu desmitiem standartizēja lietderības noskaidrošanu tieši tāpēc, lai svari būtu pirms salīdzinājuma.

## Biežākās kļūdas

- **Lietderības ieguvumi zem instrumenta jutības** (skatiet minimālo klīniski nozīmīgo atšķirību [pacientu ziņotos iznākumos](../pacientu-ziņotie-iznākumi/)) — niecīgs ΔE reiz lielas populācijas ir klasisks atmazgāšanas triks.
- **Trūkstoša salīdzinājuma aprūpes aizstāšana** — digitāliem produktiem lielākais izmaksu loceklis bieži ir tas, ko tie aizstāj.
- **Preferencēm nebalstītu punktu kartēšana uz lietderībām** ar nevalidētām pārejas tabulām.

## Avoti

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
