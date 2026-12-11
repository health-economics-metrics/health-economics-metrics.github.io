# Prihranjeni bolniški dnevi

Bolniški dan je en bolnik, ki en dan zaseda eno bolnišnično posteljo. „Prihranjeni bolniški dnevi“ — z zgodnejšim odpustom, preprečenim sprejemom ali virtualnimi oddelki — so delovni konj koristi digitalnih poslovnih utemeljitev NHS in najpogosteje precenjena korist.

## Zakaj je to pomembno

Postelje so zavezujoča omejitev akutne oskrbe: ko se napolnijo, se elektivne operacije odpovejo, reševalna vozila čakajo v vrsti in urgentni oddelek zastaja. Intervencije, ki sprostijo bolniške dni, imajo zato resnično vrednost — a *vrsta* vrednosti je povsem odvisna od tega, kaj se zgodi s sproščeno posteljo. Finančni direktorji so se naučili naivne trditve o bolniških dneh močno diskontirati; pravilna aritmetika je preizkus verodostojnosti.

## Matematika

```
Bed days saved = patients affected × Δ length of stay (or admissions avoided × avg LOS)

Value depends on the use of the freed capacity:
  refilled with elective activity → value = activity income or waiting-list benefit
  ward closed / flexed down      → value = staffing + running cost released (cash)
  absorbed as slack              → value ≈ marginal (hotel) cost only, £50–£150/day
```

Povprečni v celoti obremenjeni strošek akutnega bolniškega dne se pogosto navaja kot 400 £ in več (National Cost Collection zgodovinsko ~350 £ za presežne bolniške dni) — glejte pa [mejne in povprečne stroške](../mejni-in-povprečni-stroški/): povprečje skoraj nikoli ni prihranek.

## Praktični primer

„Virtualni oddelek“ s spremljanjem na daljavo omogoči, da gre 600 bolnikov/leto domov 2 dni prej: prihranjenih 1.200 bolniških dni.

- **Naivna trditev**: 1.200 × 400 £ = 480.000 £. Napačno, razen če se zapre oddelek.
- **Poštena trditev**: zavod postelje znova napolni z elektivnimi ortopedskimi bolniki. 1.200 bolniških dni ÷ 3-dnevna povprečna ležalna doba = 400 dodatnih elektivnih obravnav s po ~6.000 £ prihodka ob plačilu po dejavnosti = **2,4 milijona £ dodatne financirane dejavnosti** (minus mejni strošek njihovega zdravljenja), *poleg tega* pa 400 bolnikov manj na čakalnem seznamu. Od tega se odšteje strošek delovanja virtualnega oddelka (350.000 £).

Sproščena zmogljivost, ki se *ponovno porabi*, je pogosto vredna več kot naivna gotovinska trditev — a je druga vrsta vrednosti in mora biti tako označena ([prihranki, ki sproščajo in ki ne sproščajo denarja](../prihranki-ki-sproščajo-in-ki-ne-sproščajo-denarja/)).

## Povezava s programskim inženirstvom

„Prihranjeni strežniški dnevi“ se obnašajo enako. Ukinitev stalno delujočih okolij sprosti gotovino le, ko se instance ugasnejo ali rezervacije potečejo; zmogljivost, vrnjena v bazen, je vredna svojega mejnega stroška (~0 pri zavezani porabi). Vzporedna disciplina: za vsak uveljavljani prihranek poimenujte *mehanizem* — ugasnjeno, znova napolnjeno z vrednim delom ali izpuhtelo. Programska oprema, ki skrajša ležalno dobo (usklajevanje odpustov, spremljanje na daljavo, hitrejša diagnostika), naj modelira vse tri scenarije in pusti zavodu izbiro po oddelkih.

## Pasti

- **Vrednotenje mejne zmogljivosti po povprečnih stroških** — kanonična napaka.
- **Dvojno štetje**: prihranjeni bolniški dnevi *in* preprečeni sprejemi *in* krajša čakalna vrsta iz iste sproščene postelje.
- **Predpostavka, da so prihranjeni dnevi dragi dnevi**: dnevi, prihranjeni na koncu bivanja, so najcenejši (nizka akutnost).

## Viri

- NHS England, National Cost Collection. <https://www.england.nhs.uk/costing-in-the-nhs/national-cost-collection/>
- Economics by Design, NHS cost calculator. <https://economicsbydesign.com/tools/nhs-cost-calculator/>
