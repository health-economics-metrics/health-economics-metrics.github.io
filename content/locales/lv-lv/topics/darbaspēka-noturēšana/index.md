# Darbaspēka noturēšana

Darbaspēka noturēšanas ekonomika kvantificē, cik personāla mainība maksā veselības sistēmai — pieņemšanu, ievadīšanu, vakanču segšanu —, un tātad, cik vērta ir programmatūra, kas samazina administratīvo izdegšanu. Izdegšana no atkārtotiem administratīviem datu uzdevumiem ir NHS personāla mainības un slimības prombūtnes galvenais dzinējs.

## Kāpēc tas ir svarīgi

Kad klīnicists aiziet, trests maksā trīsreiz: par aizvietotāja pieņemšanu (reklāma, aģentūru maksas, intervijas), par viņa ievadīšanu (mēnešiem samazināta produktivitāte, uzraudzība) un par vakances segšanu pa to laiku — parasti ar aģentūru vai pagaidu personālu par 2–3 reizēm augstāku likmi nekā pastāvīgā Agenda for Change (skatiet [novēršamās ārpakalpojumu izmaksas](../novēršamās-ārpakalpojumu-izmaksas/) un [stingri naudu atbrīvojošus ietaupījumus](../stingri-naudu-atbrīvojoši-ietaupījumi/)). Tā kā mainības izmaksas ir reāla nauda, noturēšanas uzlabojumi ir viens no nedaudzajiem darbaspēka ieguvumiem, ko finanšu direktors var ielikt bankā. Administratīvā berze konsekventi ir starp biežāk minētajiem klīniskās izdegšanas dzinējiem, kas to padara par programmatūrai pieejamu izmaksu.

## Matemātika

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

Cēloņsakarības ķēdei ir divi novērtēti posmi — programmatūra → izdegšana/berze un izdegšana → mainība —, tāpēc pierādiet abus (personāla aptaujas pirms/pēc; publicētas izdegšanas un aiziešanas saistības) un apgalvotā Δ turiet pieticīgu.

## Izstrādāts piemērs

Trests nodarbina 1 200 māsu; mainība 11% gadā. Izmaksas par aizgājēju:

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

Dokumentēšanas slogu mazinoša programmatūra (automātiski aizpildīti novērtējumi, vienreizēja pierakstīšanās, diktēšana) ticami maina mainību par 1 procentpunktu:

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

1 punkta apgalvojums, ko atbalsta personāla aptaujas berzes rādītāji, ir ticams; 4 punktu — nav. Palaidiet [viesuli](../jutīguma-analīze/) par Δturnover: tas dominē pār visu pārējo modelī.

## Saistība ar programmatūras inženieriju

Inženierijas noturēšanas matemātika ir identiska un sliktāk dokumentēta: pieredzējuša inženiera aizstāšana maksā 6–12 mēnešu pilnās algas (pieņemšana, ievadīšana, zaudēts konteksts), tātad 200 cilvēku organizācija ar 15% aiziešanu gadā mainībā sadedzina miljonus. Izstrādātāja pieredzes investīcija ([SPACE un DevEx](../space-un-devex/)) ir tiešs analogs māsu dokumentēšanas sloga atvieglošanai — un jāpamato tāpat: izmērīti berzes rādītāji, pieticīgs apgalvotais efekts uz aiziešanu, aizgājēja izmaksas no pašu finanšu datiem. Kopējamā veselības ekonomikas disciplīna ir *godīgi aprēķināt aizgājēja izmaksas*, nevis strīdēties, vai cilvēki "tiešām" aiziet rīku dēļ.

## Biežākās kļūdas

- **Visas mainības kustības piedēvēšana jūsu intervencei** — darba tirgi mainību kustina daudz vairāk nekā programmatūra; lietojiet kontroles grupas vai vismaz nozares tendences korekciju.
- **Dubulta uzskaite**: noturēšanas ietaupījumi un aģentūru izdevumu ietaupījumi pārklājas (vakances segšana *ir* aģentūru izdevumi); saskaņojiet rindas.
- **Nobīdes laika ignorēšana**: izdegšanas virzīta aiziešana reaģē uz berzes izmaiņām 1–2 gados, nevis nākamajā ceturksnī.

## Avoti

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
