# Il-Kost Totali tas-Sjieda (TCO)

It-TCO huwa l-kost sħiħ ta' sistema tul il-ħajja tagħha: akkwist jew bini, integrazzjoni, tħaddim, manutenzjoni, appoġġ, taħriġ u dekummissjonar. Il-linja bażi skomda: **il-manutenzjoni hija 50–80% tat-TCO tas-softwer** — bejn wieħed u ieħor tliet kwarti tal-kost tul il-ħajja jasal *wara* t-tnedija.

## Għaliex huwa importanti

Il-valutazzjoni tat-teknoloġija tas-saħħa tgħallmet żmien ilu li l-prezz ta' mediċina mhux il-kost tagħha — l-għoti, il-monitoraġġ u l-ġestjoni tal-effetti sekondarji jappartjenu kollha fil-mudell. Il-każijiet ta' negozju tas-softwer li jgħoddu biss il-kost tal-bini/liċenzja jirrepetu l-iżball tal-prezz naive tal-mediċina u sistematikament jissottovalutaw in-naħa tal-kost ta' kull [ICER](../il-proporzjon-inkrementali-tal-kosteffettività/) u [impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) li jitimgħu. Għall-akkwist tan-NHS, id-dixxiplina tat-TCO hija dak li jagħmel il-pretensjoni ta' kosteffettività ta' prodott diġitali onesta — u hija fejn l-għażliet li jidhru rħas jitilfu.

## Il-matematika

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

## Eżempju maħdum

Żewġ għażliet għal sistema ta' osservazzjonijiet elettroniċi, orizzont ta' 5 snin:

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

L-istima tal-inġinerija tal-għażla tal-bini (£900k) kienet biss 44% tat-TCO veru tagħha — u l-istimi tal-bini nfushom tipikament jaqbżu l-baġit b'30–40% (ara [tibni jew tixtri](../tibni-jew-tixtri/)). Sakemm l-għażla in-house ma tagħtix *riżultati* materjalment differenti, tapplika l-loġika tal-[minimizzazzjoni tal-kost](../l-analiżi-tal-minimizzazzjoni-tal-kost/) u s-SaaS tirbaħ b'~£940k.

## Rabta mal-inġinerija tas-softwer

L-inġiniera jissottovalutaw id-data tal-manutenzjoni tal-qasam tagħhom stess meta jappoġġjaw il-bini: ir-regola ta' manutenzjoni annwali ta' 15–20% tal-kost tal-bini tfisser li kull sistema ta' £1M bil-kwiet timpenja £150–200k fis-sena ta' kapaċità futura — responsabbiltà li tappartjeni fuq l-istess karta tal-bilanċ mentali bħad-[dejn tekniku](../id-dejn-tekniku/). It-TCO huwa wkoll in-nofs tal-kost ta' kull metrika f'dan ir-repożitorju: kost għal kull deployment, [l-ekonomija unitarja tal-cloud](../l-ekonomija-unitarja-tal-cloud/), u d-dixxiplina tad-denominatur li l-HTA timponi fuq l-isponsors tal-mediċini. Meta l-prezz tal-prodott tiegħek jiġi kkontestat, tqabbil tat-TCO inklużi l-kostijiet veri tat-tħaddim tal-inkombent huwa normalment l-aktar qafas mill-ġdid b'saħħtu disponibbli. Ċifra tat-TCO ta' bosta snin bħal dik hawn fuq hija somma ta' ħafna linji ta' kost maż-żmien — ara [l-għadd sikur tal-munita tal-kostijiet](../l-għadd-sikur-tal-munita-tal-kostijiet/) għaliex dik is-somma għandha tkun deċimali eżatta minflok punt li jvarja ladarba mudell irid jaqbel sa ċenteżmu, u [it-tqassim tal-kost bil-ċenteżmi eżatti](../it-tqassim-tal-kost-bil-ċenteżmi-eżatti/) għat-tqassim ta' total tat-TCO bejn ċentri tal-kost mingħajr ma jintilfu ċenteżmi.

## Nases komuni

- **Ankraġġ fil-kost tat-tnedija**: tqabbil tal-għażliet fil-kost tas-sena 0 meta l-klassifikazzjoni tinqaleb sas-sena 3.
- **Il-fallaċja tax-xogħol intern b'xejn**: il-manutenzjoni in-house magħduda żero għax "it-tim diġà mħallas" — ara [il-kost ta' opportunità](../il-kost-ta-opportunità/).
- **Tinjora l-kostijiet tal-ħruġ**: ħruġ tad-data, terminazzjoni tal-kuntratt u tħaddim parallel huma fejn SaaS "irħis" jiswa ħafna.
- **Ksur tal-istess orizzont**: tqabbil ta' TCO SaaS ta' 3 snin ma' amortizzazzjoni tal-bini ta' 10 snin (ara [l-orizzont taż-żmien](../l-orizzont-taż-żmien/)).

## Sorsi

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
