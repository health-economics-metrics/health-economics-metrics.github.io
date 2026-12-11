# Kopējās īpašumtiesību izmaksas (TCO)

TCO ir sistēmas pilnās izmaksas tās mūžā: iegāde vai izveide, integrācija, darbība, uzturēšana, atbalsts, apmācība un izņemšana no ekspluatācijas. Neērtais atskaites punkts: **uzturēšana ir 50–80% no programmatūras TCO** — aptuveni trīs ceturtdaļas mūža izmaksu nāk *pēc* palaišanas.

## Kāpēc tas ir svarīgi

Veselības tehnoloģiju novērtējums sen iemācījies, ka zāļu cena nav to izmaksas — ievadīšana, uzraudzība un blakusparādību pārvaldība visas pieder modelim. Programmatūras biznesa pamatojumi, kas skaita tikai izveides vai licences izmaksas, atkārto naivās zāļu cenas kļūdu un sistemātiski par zemu novērtē katra [ICER](../inkrementālā-izmaksu-efektivitātes-attiecība/) un [budžeta ietekmes](../budžeta-ietekmes-analīze/) izmaksu pusi, ko tie baro. NHS iepirkumā TCO disciplīna ir tas, kas digitāla produkta rentabilitātes apgalvojumu padara godīgu — un tur lēti izskatīgi varianti zaudē.

## Matemātika

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## Izstrādāts piemērs

Divi varianti e-novērojumu sistēmai, 5 gadu horizonts:

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

Būvēšanas varianta inženierijas novērtējums (£900 tūkst.) bija tikai 44% no tā patiesā TCO — un paši būvēšanas novērtējumi parasti pārsniedz par 30–40% (skatiet [būvēt pret pirkt](../būvēt-pret-pirkt/)). Ja vien pašu būvētais variants nedod būtiski atšķirīgus *iznākumus*, spēkā ir [izmaksu minimizācijas](../izmaksu-minimizācijas-analīze/) loģika un SaaS uzvar par ~£940 tūkst.

## Saistība ar programmatūras inženieriju

Inženieri, aizstāvot būvēšanu, par zemu novērtē savas jomas uzturēšanas datus: likums, ka uzturēšana gadā ir 15–20% no būvēšanas izmaksām, nozīmē, ka katra £1 miljona sistēma klusi apņemas £150–200 tūkst. nākotnes jaudas gadā — saistība, kas pieder tajā pašā domu bilancē kā [tehniskais parāds](../tehniskais-parāds/). TCO ir arī katras šī repozitorija metrikas izmaksu puse: izmaksas par izvietojumu, [mākoņa vienības ekonomika](../mākoņa-vienības-ekonomika/) un saucēja disciplīna, ko HTA uzliek zāļu sponsoriem. Kad jūsu produkta cenu apstrīd, TCO salīdzinājums, kas ietver esošā risinājuma patiesās darbības izmaksas, parasti ir spēcīgākā pārformulēšana. Daudzgadu TCO skaitlis kā augstāk ir daudzu izmaksu rindu summa laikā — skatiet [valūtai drošu izmaksu apkopošanu](../valūtai-droša-izmaksu-apkopošana/), kāpēc šai summai jābūt precīzā decimāldaļā, nevis peldošā komata skaitļos, kad modelim jāsakrīt līdz santīmam, un [precīzu centu izmaksu sadali](../precīza-centu-izmaksu-sadale/) TCO kopsummas sadalīšanai pa izmaksu centriem, nezaudējot santīmus.

## Biežākās kļūdas

- **Noenkurošanās palaišanas izmaksās**: variantu salīdzināšana pēc 0. gada izmaksām, kad reitings 3. gadā apgriežas.
- **Bezmaksas iekšējā darbaspēka maldība**: iekšējā uzturēšana novērtēta nulle, jo "komanda jau apmaksāta" — skatiet [alternatīvās izmaksas](../alternatīvās-izmaksas/).
- **Izejas izmaksu ignorēšana**: datu izvešana, līguma izbeigšana un paralēlā darbība ir tur, kur "lēts" SaaS kļūst dārgs.
- **Viena horizonta pārkāpumi**: 3 gadu SaaS TCO salīdzināšana ar 10 gadu būvēšanas amortizāciju (skatiet [laika horizontu](../laika-horizonts/)).

## Avoti

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
