# Ohranjanje zaposlenih

Ekonomika ohranjanja zaposlenih ovrednoti, koliko zdravstveni sistem stane fluktuacija — zaposlovanje, uvajanje, pokrivanje prostih mest — in s tem, koliko je vredna programska oprema, ki zmanjšuje izgorelost zaradi administracije. Izgorelost zaradi ponavljajočih se administrativnih podatkovnih opravil je v NHS eden glavnih vzrokov fluktuacije in bolniških odsotnosti.

## Zakaj je to pomembno

Ko klinik odide, zavod plača trikrat: za zaposlitev nadomestnega (oglaševanje, agencijske provizije, razgovori), za njegovo uvajanje (meseci zmanjšane produktivnosti, mentorstvo) in za pokrivanje prostega mesta vmes — običajno z agencijskim ali nadomestnim osebjem po 2–3-kratnih postavkah Agenda for Change (glejte [preprečljive stroške zunanjega izvajanja](../preprečljivi-stroški-zunanjega-izvajanja/) in [trde prihranke, ki sproščajo denar](../trdi-prihranki-ki-sproščajo-denar/)). Ker so stroški fluktuacije prava gotovina, so izboljšave ohranjanja ena redkih kadrovskih koristi, ki jih finančni direktor lahko vknjiži. Administrativno trenje je dosledno med najpogosteje navedenimi vzroki kliničnega izgorevanja, zato je to strošek, ki ga programska oprema lahko naslovi.

## Matematika

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

Vzročna veriga ima dva ocenjena člena — programska oprema → izgorelost oziroma trenje in izgorelost → fluktuacija —, zato dokažite oba (ankete osebja prej/potem; objavljene povezave med izgorelostjo in odhodi) in uveljavljano Δ držite skromno.

## Praktični primer

Zavod zaposluje 1.200 sester; fluktuacija 11 %/leto. Strošek na odhod:

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

Programska oprema za zmanjšanje bremena dokumentacije (samodejno izpolnjene ocene, enotna prijava, narekovanje) verjetno premakne fluktuacijo za 1 odstotno točko:

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

Trditev o 1 točki, podprta z ocenami trenja iz anket osebja, je verodostojna; o 4 točkah ni. Za Δfluktuacije zaženite [tornado](../analiza-občutljivosti/): v modelu prevlada nad vsem drugim.

## Povezava s programskim inženirstvom

Matematika ohranjanja inženirjev je enaka, le slabše dokumentirana: zamenjava izkušenega inženirja stane 6–12 mesecev obremenjene plače (zaposlovanje, uvajanje, izgubljen kontekst), zato organizacija z 200 ljudmi in 15-odstotno fluktuacijo letno zapravi milijone. Naložba v izkušnjo razvijalcev ([SPACE in DevEx](../space-in-devex/)) je neposredna analogija razbremenitve sester pri dokumentaciji — in jo je treba utemeljiti enako: izmerjene ocene trenja, skromen uveljavljani učinek na odhode, strošek na odhod iz lastnih finančnih podatkov. Disciplina zdravstvene ekonomike, ki jo velja posnemati, je *pošteno ovrednotiti odhajajočega*, namesto da se prepiramo, ali ljudje „res“ odhajajo zaradi orodij.

## Pasti

- **Pripisovanje vsega gibanja fluktuacije vaši intervenciji** — trg dela fluktuacijo premika veliko bolj kot programska oprema; uporabite kontrolne skupine ali vsaj prilagoditev za trend v sektorju.
- **Dvojno štetje**: prihranki iz ohranjanja in prihranki pri agencijah se prekrivajo (pokrivanje prostih mest *je* poraba za agencije); vrstici uskladite.
- **Prezrtje zamika**: odhodi zaradi izgorelosti se na spremembe trenja odzovejo v 1–2 letih, ne v naslednjem četrtletju.

## Viri

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
