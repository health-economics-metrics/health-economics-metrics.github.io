# Ekonomika spremljanja bolnikov na daljavo

Ekonomika povračil in stroškovnih odbitkov pri spremljanju bolnikov doma: v ZDA določen sklad prihodkov po kodah CPT; v nacionalnih zdravstvenih službah ekonomika preprečevanja sprejemov in virtualnih oddelkov vse do popolne zamenjave z **bolnišnico na domu**.

## Zakaj je to pomembno

RPM je točka, kjer podatki naprav postanejo obračunljiva zdravstvena storitev. Struktura ameriškega Medicare (nacionalna povprečja 2025) je nenavadno izrecna:

```
99453  setup & patient education     ~$19.73  one-time (after 16 days of data)
99454  device supply + transmission  ~$43.03  per 30 days — REQUIRES ≥16 days
                                              of readings in the 30
99457  first 20 min/month management ~$47.87  requires ≥20 logged minutes
99458  each additional 20 min        ~$38.49
```

Skladen bolnik-mesec se sešteje v približno **90–130 $ PMPM**. Na strani stroškovnih odbitkov programi bolnišnice na domu (izjema CMS Acute Hospital Care at Home: več kot 300 bolnišnic) kažejo ~1.800–3.000 $ prihranka na obravnavo v primerjavi z bolnišnično oskrbo, z manj ponovnimi sprejemi in okužbami — najjasnejši dokaz, da spremljanje in virtualna oskrba lahko nadomestita najdražji vir v sistemu, osebjem pokrito posteljo.

## Matematika

```
RPM revenue (US)  = enrolled × billing-compliant fraction × code stack PMPM
  — the 16-day rule makes wear-time compliance (wearable-validation.md)
    a revenue variable, and the 20-minute rule makes clinical-time
    logging an engineering requirement

NHS-style value   = admissions avoided × marginal admission cost
                  + bed days substituted × (inpatient − virtual-ward day cost)
                  − service cost (devices, platform, monitoring staff)
  (see emergency-attendance-avoidance.md and bed-days-saved.md for the
   attribution and marginal-cost rules)
```

## Praktični primer

Ameriška praksa vključi 400 bolnikov s hipertenzijo; 70 % v običajnem mesecu doseže prag 16 dni; minute upravljanja so zabeležene pri 60 %:

```
Monthly revenue ≈ 400 × [0.70 × 43.03 + 0.60 × 47.87] = 400 × 58.84 ≈ $23,500
Annual ≈ $282,000; service cost (devices $12/mo, staff 0.8 FTE) ≈ $180,000
Margin ≈ $100k/year — and note the levers are engineering levers:
raising the 16-day compliance from 70% → 85% adds ~$31k/year
(device comfort, sync reliability, reminder design).
```

Zrcalo v NHS: virtualni oddelek s 50 posteljami pri 80-odstotni zasedenosti, ki nadomešča bolniške dni pri neto prihranku 150 £/dan ≈ 50 × 0,8 × 365 × 150 ≈ **2,19 milijona £/leto** bruto — proti strošku platforme, naprav in ekipe patronažnih sester, ki ga vodi.

## Povezava s programskim inženirstvom

Platforme RPM so redek izdelek, kjer se **čas delovanja in zanesljivost sinhronizacije neposredno pretvorita v prihodek** (teden neuspelih sinhronizacij za kohorto podre prag 16 dni) in kjer je sledenje času z revizijsko sledjo (pravilo 20 minut) funkcija prvega razreda, ne dodatek. Gradite: nadzorne plošče skladnosti po bolnikih, ki ogrožene obračunske mesece pokažejo, dokler jih je še mogoče rešiti; časovno žigosane, proti spreminjanju odporne podatkovne sledi (revizije plačnikov so redne); in naravnavanje ekonomike opozoril — vsako opozorilo porabi minute spremljevalne ekipe, ki so hkrati obračunska enota in redki vir (izbiro praga ureja [ekonomika presejanja](../ekonomika-presejanja/)).

## Pasti

- **Vključitev ≠ prihodek**: šteje skladni delež; modelirajte ga, ne predpostavljajte.
- **Ameriške kode, presajene v utemeljitve NHS** — nacionalne zdravstvene službe kupujejo preprečevanje sprejemov, ne skladov CPT; poženite drugi model.
- **Trditve o odbitkih po povprečnih stroških** pri sprejemih, katerih fiksni stroški ostanejo (glejte [mejne in povprečne stroške](../mejni-in-povprečni-stroški/)).
- **Nasičenost spremljevalne ekipe**: obseg opozoril raste z vključitvami; kadrovska postavka je zavezujoča omejitev, ki jo večina modelov izpusti.

## Viri

- RPM CPT codes and 2025 rates. <https://blog.prevounce.com/quick-guide-remote-patient-monitoring-rpm-cpt-codes-to-know>
- CMS hospital-at-home outcomes reporting. <https://www.mcknightshomecare.com/news/hospital-at-home-achieved-cost-savings-among-all-top-diagnosis-groups-cms-reports/>
- Telehealth.HHS.gov, billing for RPM. <https://telehealth.hhs.gov/providers/best-practice-guides/telehealth-and-remote-patient-monitoring/billing-remote-patient>
