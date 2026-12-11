# Diskontēšana un laika preference

Diskontēšana pārvērš nākotnes izmaksas un ieguvumus pašreizējā vērtībā, jo ieguvums šodien ir vērtīgāks nekā tas pats ieguvums pēc pieciem gadiem.

## Kāpēc tas ir svarīgi

Katrā veselības ekonomikas novērtējumā un katrā nopietnā publiskā sektora biznesa pamatojumā daudzgadu plūsmas diskontē. Apvienotās Karalistes HM Treasury Green Book nosaka 3,5% gada sociālās laika preferences likmi; NICE atsauces gadījumā izmaksas un veselības efektus diskontē ar 3,5% gadā (ar 1,5% likmi ārpus atsauces gadījuma gandrīz izārstējošām terapijām ar ieguvumiem ilgāk par 30 gadiem). Ja jūsu programmatūras biznesa pamatojumā apgalvots "£5 miljonu ietaupījums 10 gados", finanšu recenzents uzreiz prasīs diskontēto skaitli.

## Matemātika

Nākotnes summas pašreizējā vērtība:

```
PV = FV / (1 + r)^t

PV = present value
FV = future value in year t
r  = discount rate (NICE/Green Book: 0.035)
t  = years from now
```

Pastāvīgam gada ieguvumam B n gadu garumā (anuitāte):

```
PV = B × [1 − (1 + r)^(−n)] / r
```

## Izstrādāts piemērs

Jūsu programmatūra ietaupa NHS trestam £100 000 gadā 5 gadus, sākot gadu pēc ieviešanas.

Nediskontēta kopsumma: £500 000.

Diskontēta ar 3,5%:

```
Year 1: 100,000 / 1.035^1 = £96,618
Year 2: 100,000 / 1.035^2 = £93,351
Year 3: 100,000 / 1.035^3 = £90,194
Year 4: 100,000 / 1.035^4 = £87,144
Year 5: 100,000 / 1.035^5 = £84,197

Total PV ≈ £451,505
```

Godīgais virsraksta skaitlis ir aptuveni £451 000, apmēram par 10% mazāk nekā naivā summa. Tagad pieņemiet, ka piegāde aizkavējas par gadu: katrs loceklis pārbīdās par gadu vēlāk, un PV samazinās līdz aptuveni £436 000 — [kavējuma izmaksu](../kavējuma-izmaksas/) skatījums no diskontēšanas puses.

## Saistība ar programmatūras inženieriju

- **Tehniskā parāda atmaksa un platformu migrācijas** sola ieguvumu plūsmas pēc daudziem gadiem; diskontējiet tās, pirms salīdzināt ar darbu, kas atmaksājas šajā ceturksnī.
- **Priekšā ielādētas izmaksas un atliktie ieguvumi** ir migrācijas standarta forma. Diskontēšana šo formu soda pareizi: tā novērtē bezriska laika vērtību, kas rodas, piešķirot jaudu tagad vērtībai vēlāk.
- Apgalvojumi par **"ietaupījumu 5. gadā"** pelna skepsi divkārši — tie ir gan stipri diskontēti, gan ļoti nenoteikti (skatiet [jutīguma analīzi](../jutīguma-analīze/)).

## Biežākās kļūdas

- **Izmaksu diskontēšana, bet ne ieguvumu** (vai otrādi) — atsauces gadījumā diskontē abus ar vienu likmi.
- **Komerciālas likmes (8–12%) lietošana publiskā sektora pamatojumā** vai 3,5% riska kapitāla finansētā. Pielāgojiet likmi lēmuma pieņēmējam.
- **Diskontēšanas jaukšana ar inflāciju.** Diskontē *reālās* (inflācijai koriģētas) vērtības; nedariet abas netieši.

## Avoti

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- HM Treasury Green Book, discounting supplementary guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
