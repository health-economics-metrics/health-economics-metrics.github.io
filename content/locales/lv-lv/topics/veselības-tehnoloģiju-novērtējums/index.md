# Veselības tehnoloģiju novērtējums (HTA)

HTA ir formāls, institucionalizēts process, ar ko veselības sistēmas lemj, vai par tehnoloģiju — zālēm, ierīci vai programmatūru — ir vērts maksāt. Tas apvieno klīniskās efektivitātes pierādījumus ar ekonomisko novērtējumu pēc publicētas, obligātas metodoloģijas.

## Kāpēc tas ir svarīgi

Ja pārdodat nacionālā veselības dienestā, HTA iestāde var burtiski izlemt jūsu piekļuvi tirgum. Zināt vietējo procesu nozīmē zināt savu patieso vērtības regulatoru:

- **NICE (Anglija)**: likumā noteikti novērtējumi pēc definēta *atsauces gadījuma* — QALY no [EQ-5D](../eq-5d/), NHS+PSS [perspektīva](../analīzes-perspektīva/), 3,5% [diskontēšana](../diskontēšana-un-laika-preference/), obligāta [PSA](../varbūtīgā-jutīguma-analīze/) —, vērtēti pret £20 tūkst.–£30 tūkst. par QALY ar [smaguma modifikatoriem](../qaly-iztrūkums-un-smaguma-modifikatori/); augsti specializētām tehnoloģijām ar svēršanu līdz £100 tūkst. un vairāk.
- **ICER (ASV, nevalstisks)**: pierādījumu ziņojumi ar *veselības ieguvuma cenas atskaites punktu* — cenu, pie kuras produkts būtu rentabls pie $100 tūkst.–$150 tūkst. par QALY/evLYG —, ko lieto kā sarunu sviru; plus budžeta ietekmes "pieejamības brīdinājumi".
- **Kanāda (CADTH → CDA-AMC)**: atlīdzināšanas pārskati pie ≈CAD$50 tūkst. par QALY; vēsturiski ~95% pieteikumu prasīta cenas samazināšana.

## Matemātika

HTA spēks nav formula, bet **obligāta metode**: katrs pieteikums rēķina to pašu [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) pēc tiem pašiem atsauces gadījuma likumiem, tāpēc rezultāti ir salīdzināmi starp produktiem un gadiem. Atsauces gadījums nosaka iznākuma mēru, lietderības instrumentu, perspektīvu, salīdzinājuma izvēli, diskonta likmi, laika horizontu un nenoteiktības analīzi — atņemot katru brīvības pakāpi, ar ko sponsors varētu spēlēties.

## Izstrādāts piemērs

Digitāla terapija iesniedz NICE stila novērtējumam:

```
Model: ΔC = +£450/patient, ΔE = +0.03 QALYs → ICER = £15,000/QALY ✓ under £20k
Reference-case checks:
  utilities from EQ-5D-5L with UK value set              ✓
  comparator = current care pathway (not "no treatment") ✓
  PSA: 71% probability cost-effective at £20k            ✓ (reported)
  severity modifier: shortfall below ×1.2 bounds         — none claimed
Recommendation: routine commissioning, with real-world data collection.
```

Paša sponsora vēlamā analīze rādīja £9 000 par QALY; atsauces gadījums to pacēla līdz £15 000, piespiežot godīgu salīdzinājumu. Šī atstarpe ir *iemesls*, kāpēc atsauces gadījumi pastāv.

## Saistība ar programmatūras inženieriju

Pārnesamais artefakts ir **iekšējais atsauces gadījums**: viena obligāta metode visiem rīku un platformu biznesa pamatojumiem — paziņots salīdzinājums, standarta vienības izmaksas (modeli skatiet [nacionālajā tarifā un vienības izmaksās](../nacionālais-tarifs-un-vienības-izmaksas/)), fiksēta diskonta likme, obligāta jutīguma analīze, standarta veidne. "AMCP stila dosjē rīkiem", ko iesniedz platformas padomei, padara priekšlikumus salīdzināmus un spēles redzamas, tieši kā HTA medicīnā. Sāciet pieticīgāk nekā NICE: divu lappušu veidne plus publicēts cenrādis ir labāk nekā nekāds standarts.

Par to, kā daudzciklu HTA modeli faktiski simulē kohortu pa cikliem, skatiet [Markova kohortas simulāciju](../markova-kohortas-simulācija/).

## Biežākās kļūdas

- **HTA uztveršana par formalitāti pēc regulatora apstiprinājuma** — CE/UKCA/FDA apstiprinājums saka, ka produkts ir drošs; HTA izlemj, vai to *ir vērts pirkt*. Cits šķērslis, citi pierādījumi.
- **Ekonomiskā modeļa būvēšana pēc pētījuma** — pierādījumu radīšanu jāprojektē atpakaļ no atsauces gadījuma prasībām.
- **Jurisdikciju atšķirību ignorēšana**: ASV pie $120 tūkst. par QALY finansējams ICER pie NICE £30 tūkst. izgāžas; plānojiet pierādījumus un cenas pa tirgiem.

## Avoti

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- ICER 2023 Value Assessment Framework. <https://icer.org/our-approach/methods-process/value-assessment-framework/>
- Canada's Drug Agency (CDA-AMC). <https://www.cda-amc.ca/>
