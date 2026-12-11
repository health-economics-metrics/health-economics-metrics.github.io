# MI regulatīvā novērtēšana

Regulatīvie ietvari, kas pārvalda MI veselības aprūpē — FDA programmatūras kā medicīnas ierīces (SaMD) režīms ar **iepriekš noteiktiem izmaiņu kontroles plāniem (PCCP)** un reālās pasaules novērtēšanas programmas, piemēram, NHS AI in Health and Care Award — un tas, ko tie ekonomiski maksā un dara iespējamu.

## Kāpēc tas ir svarīgi

Regulējums nosaka gan **ieiešanas tirgū pierādījumu izmaksas**, gan **katra turpmākā modeļa atjauninājuma izmaksas** — MI produktiem otrais bieži ir svarīgāks. FDA tradicionālais režīms (modeli fiksēt; izmaiņām atkārtota apstiprināšana) nepārtrauktu uzlabošanu padarīja ekonomiski nežēlīgu. **PCCP vadlīnijas (pabeigtas 2024. gada decembrī)** mainīja ekonomiku: ražotājs var iepriekš apstiprināt *norādītus* nākotnes modeļa atjauninājumus — plānoto izmaiņu aprakstu, izmaiņu protokolu (kā katru validēs) un ietekmes novērtējumu —, un apstiprinātie uzlabojumi tiek piegādāti bez jauna pieteikuma. Vairāk nekā 1 000 MI ierīču ir FDA atļauja; FDA tagad pēta arī reālās pasaules veiktspējas uzraudzību (iepriekš noteiktas metrikas: bāzes viltus pozitīvo/negatīvo rādītāji, kalibrācijas dreifs, jomas pārbīdes rādītāji).

## Matemātika

PCCP ir [DORA izpildes laika](../dora-metrikas/) ekonomika, piemērota regulētiem modeļiem:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

NHS AI Award modelim metriku kopa ir plašāka par precizitāti: neatkarīgi reālās pasaules novērtējumi vērtē klīnisko veiktspēju, darbplūsmas un ieviešanas efektus un ekonomisko ietekmi — pilnā [efektivitāte ideālos apstākļos → efektivitāte reālos apstākļos → rentabilitāte](../mi-izstrādātāju-produktivitāte/) caurule institucionalizēta.

## Izstrādāts piemērs

Radioloģijas MI piegādātājs 3 gados plāno ceturkšņa modeļa uzlabojumus (12 atjauninājumi):

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP ir regulatora atzinums, ka **izvietošanas biežumam ir klīniska vērtība** — šī repozitorija galvenā cēloņu ķēde, ko apstiprina regulators.

## Saistība ar programmatūras inženieriju

Labi inženierēt PCCP ir programmatūras problēma: iepriekš noteikti novērtēšanas komplekti, versionētas datu kopas, automatizētas validācijas caurules, dreifa uzraudzība — nepārtrauktās izvietošanas regulētais radinieks, kur "izvietošanas vārts" ir validēts protokols, nevis koda recenzija. Komandas ar nobriedušu novērtēšanas infrastruktūru ([MI kvalitātes metrikas](../mi-kvalitātes-metrikas/)) PCCP dabū lēti; komandas bez tās atklāj, ka regulatīvais ierobežojums patiesībā ir inženierijas brieduma ierobežojums. Produktiem, kas ienāk NHS, paralēlā kaudze ir DTAC (klīniskā drošība, datu aizsardzība, sadarbspēja) plus [NICE ESF](../nice-pierādījumu-standartu-ietvars/) pierādījumu līmeņi — visus budžetējiet kā ieiešanas tirgū [TCO](../kopējās-īpašumtiesību-izmaksas/).

## Biežākās kļūdas

- **PCCP tvēruma izplešanās sapņi**: iepriekš apstiprināti tikai *norādīti* izmaiņu veidi; arhitektūras izmaiņām vai jauniem paredzētajiem lietojumiem joprojām vajag pilnu pārskatu.
- **Reālās pasaules dreifs bez uzraudzības**: atļauja pie palaišanas veiktspējas + klusa populācijas pārbīde = produkts, kas darbojas ārpus apstiprinātā diapazona; uzraudzība ir gan regulatora gaida, gan pašaizsardzība.
- **Atļaujas jaukšana ar vērtību**: FDA/UKCA atļauja ≠ kāds maksās — tas ir [HTA](../veselības-tehnoloģiju-novērtējums/) šķērslis, ko iet atsevišķi.

## Avoti

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
