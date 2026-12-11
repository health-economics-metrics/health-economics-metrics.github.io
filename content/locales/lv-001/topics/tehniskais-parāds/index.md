# Tehniskais parāds

Tehniskais parāds ir kodu bāzē pieņemtu ātro pagātnes lēmumu netiešās nākotnes izmaksas: veicamais labošanas darbs (**pamatsumma**) un pastāvīgā bremze, ko tas uzliek piegādei (**procenti**). Kvantificēšanas metodes, piemēram, SQALE, to no metaforas pārvērš par aprēķinātu saistību.

## Kāpēc tas ir svarīgi

Nekvantificēts tehniskais parāds ir čīkstēšana; kvantificēts — biznesa pamatojums. Nozares atskaites punkti (CAST Appmarq, 1 400 lietotnes / 550 milj. LOC): vēsturiski ≈ **$3,61 tehniskā parāda pamatsummas uz koda rindu**, tipiskām kodu bāzēm parāda attiecība 15–20% no pārbūves izmaksām, pretstatā bieži lietotai veselības latiņai ≤5% (SonarQube "A" vērtējums). Veselības ekonomikas ietvars der precīzi: parāds ir *hronisks stāvoklis* — neārstēts, tas progresē, tā "procenti" uzkrājas kā lēnāka piegāde un augstāks defektu līmenis, un labošana sacenšas par jaudu ar funkciju darbu tieši tā, kā profilakse sacenšas ar ārstēšanu.

## Matemātika

```
SQALE principal   = Σ over violations (remediation time) × developer cost rate
Technical debt ratio (TDR) = remediation cost / redevelopment cost × 100
                    (SonarQube grades: A ≤ 5%, B ≤ 10%, C ≤ 20%, D ≤ 50%)

Interest (the number that justifies paydown):
  interest/year = Δ delivery velocity × value per unit velocity
                + Δ defect rate × cost per defect
Paydown case  = PV(interest avoided over horizon) − remediation cost
                (discounted — see discounting-and-time-preference.md)
```

Pamatsumma norāda saistību; **procenti** veido investīciju pamatojumu. Maksāt £500 tūkst. pamatsummas, lai izvairītos no £40 tūkst. procentu gadā, ir slikts darījums; lai izvairītos no £400 tūkst. gadā — izcils.

## Izstrādāts piemērs

400 tūkst. LOC klīnisko ierakstu integrācijas slānis: SQALE pamatsumma 3 800 stundas × £75 = **£285 tūkst.**; TDR ≈ 12% (C vērtējums). Izmērīti procenti: komandām, kas skar šo slāni, cikla laiks par 40% ilgāks un izmaiņu neveiksmes rādītājs 2 reizes augstāks nekā īpašuma bāzē. Slānis gadā uzsūc 6 000 izstrādātāja stundu:

```
Interest ≈ 6,000 × 0.40 × £75      = £180,000/year (velocity drag)
         + 12 extra failures × £8,000 = £96,000/year (rework/incidents)
         ≈ £276,000/year

Remediate the worst 30% of principal (£85k) targeting hotspots → modelled
interest reduction 60%: saves ~£166k/year. Payback ≈ 6 months.
```

Karsto punktu mērķēšana ir svarīga: parāda procenti koncentrējas tur, kur izmaiņu biežums × parāda blīvums sasniedz maksimumu — reti skarta parāda labošana neko nenopērk, tāpat kā stāvokļa ārstēšana, kas nekad neprogresētu ([profilakses ekonomika](../profilakses-ekonomika/)).

## Saistība ar programmatūras inženieriju

Veselības ekonomikas ievedumi, kas uzlabo tehniskā parāda argumentus: izsakiet īpašumu kā **sloga uzskaitījumu** ([DALY](../invaliditātei-koriģēts-dzīves-gads/) stilā — kur ir zaudētie veselīgie inženierijas gadi?); atmaksāšanu pamatojiet ar progresēšanas matemātiku, godīgi (parasti rentabla, nevis izmaksas ietaupoša); sliktāko sistēmu labošanu sveriet ar [smaguma iztrūkumu](../qaly-iztrūkums-un-smaguma-modifikatori/); un lielus labošanas priekšlikumus iesniedziet ar kompensējumu analīzi, kas iztur [novērsto turpmāko izmaksu](../novērstās-turpmākās-izmaksas/) likumus — varbūtības svērta, diskontēta, skaitīta vienreiz.

## Biežākās kļūdas

- **Tikai pamatsummas ziņošana**: liels biedējošs skaitlis bez procentu novērtējuma neko nepamato.
- **Rīku ģenerētu parāda skaitļu uztveršana burtiski**: SQALE skaita likumu pārkāpumus; tas palaiž garām arhitektūras parādu (dārgo veidu) un skaita sīkumus.
- **Nulles parāda utopisms**: optimālais parāda līmenis nav nulle — parāds ir svira; jautājums ir procentu likme.
- **"Pārrakstīšana visu novērsīs"**: pārrakstīšanas priekšlikumiem jāiztur tie paši kompensējumu likumi — pretfakta izmaksas, varbūtība, diskontēšana.

## Avoti

- CAST, technical debt estimation. <https://www.castsoftware.com/glossary/technical-debt-estimation>
- Letouzey J-L, "The SQALE method for evaluating Technical Debt." <https://www.researchgate.net/publication/239763591_The_SQALE_method_for_evaluating_Technical_Debt>
