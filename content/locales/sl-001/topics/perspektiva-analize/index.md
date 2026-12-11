# Perspektiva analize

Perspektiva določa, *čigavi* stroški in koristi štejejo v ekonomski analizi: plačnikovi, izvajalčevi ali družbe kot celote. Ista intervencija je lahko z enega vidika videti sijajna in z drugega obupna.

## Zakaj je to pomembno

Vsako ekonomsko vrednotenje mora svojo perspektivo navesti že na začetku, ker perspektiva določa, katere postavke sploh obstajajo:

- **Perspektiva plačnika** (npr. naročnik storitev NHS, zavarovalnica): le stroški, ki jih plačnik povrne.
- **Perspektiva izvajalca** (npr. bolnišnični zavod): notranji stroški izvedbe, osebje, objekti.
- **Družbena perspektiva**: vse — vključno s časom bolnikov, potovanji, neformalno oskrbo družine in izgubami produktivnosti za delodajalce.

Referenčni primer NICE za stroške uporablja perspektivo **NHS in osebnih socialnih storitev (PSS)**. Drugi ameriški panel za stroškovno učinkovitost priporoča poročanje tako analize zdravstvenega sektorja kot družbene analize s „popisom učinkov“, ki navaja, kaj je vključeno.

## Matematika

Formule ni — gre za pravilo obsega, ki se uporabi pred vsako matematiko:

```
Included cost/benefit categories = f(perspective)
```

Koristen preizkus: sestavite tabelo popisa učinkov z eno vrstico za vsak strošek oziroma korist in enim stolpcem za vsako perspektivo ter označite, katere celice štejejo.

## Praktični primer

Aplikacija za preverjanje simptomov preusmeri 10.000 obiskov družinskega zdravnika letno v samooskrbo.

- **Plačnik (NHS)**: prihrani 10.000 × 42 £ na posvet pri družinskem zdravniku = **420.000 £/leto** — izrazito pozitivno.
- **Izvajalec (ambulanta družinske medicine)**: če so ambulante plačane na osnovi glavarine, se njihov prihodek ne spremeni, delovna obremenitev pa upade — blago pozitivno.
- **Družbeno**: prištejte bolnikom prihranjeni čas potovanja in čakanja, recimo 10.000 × 2 uri × 15 £/uro = 300.000 £ vrednosti časa; odštejte pa škodo, če je 2 % lažno pomirjenih in pozneje pridejo bolj bolni, pri 200 × 3.000 £ = 600.000 £ dodatnega zdravljenja. Družbeni neto: 420.000 + 300.000 − 600.000 = **120.000 £/leto** — pozitivno, a v celoti odvisno od predpostavke o varnosti.

Ista aplikacija, trije različni odgovori. Navedba perspektive je tisto, zaradi česar so številke primerljive in poštene.

## Povezava s programskim inženirstvom

Tudi donosnost orodij in platform ima perspektive:

- **Proračun ekipe („plačnik“)**: ali licenčnina sodi v moje stroškovno mesto?
- **Platformska organizacija („izvajalec“)**: skupni stroški, vključno z integracijo, podporo in vzdrževanjem.
- **Podjetje („družbeno“)**: vključite vpliv na stranke, varnostne eksternalije in čas vsake prizadete ekipe.

Orodje CI, ki je za kupujočo ekipo poceni, a delo z migracijo prevali na 40 drugih ekip, je programska različica prevaljevanja stroškov — vidna le s širše perspektive. V vsaki poslovni utemeljitvi navedite perspektivo; recenzenti ne morejo izpodbijati predpostavk, ki jih ne vidijo.

## Pasti

- **Tiho menjavanje perspektive**: če štejete družbene koristi, a le plačnikove stroške, je vse videti stroškovno učinkovito.
- **Dvojno štetje** pri združevanju perspektiv (npr. prihranjen obisk družinskega zdravnika šteje kot prihranek plačnika in hkrati kot prihranek bolnikovega časa, čeprav plačnikov znesek že vsebuje čas osebja).
- **Prezrtje prevaljevanja stroškov**: „prihranki“, ki strošek le premaknejo na bolnike, oskrbovalce ali drug oddelek.

## Viri

- Sanders GD, et al. "Recommendations for Conduct, Methodological Practices, and Reporting of Cost-effectiveness Analyses: Second Panel on Cost-Effectiveness in Health and Medicine." JAMA 2016. <https://jamanetwork.com/journals/jama/fullarticle/2552214>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
