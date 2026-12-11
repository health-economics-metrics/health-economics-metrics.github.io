# Ogljični odtis na QALY

Ogljik na QALY je razmerje učinkovitosti — izpusti ogljika intervencije (ali preprečeni izpusti), deljeni z QALY, ki jih prinese —, neposredna analogija stroška na QALY, s katero se ogljična učinkovitost intervencije presoja ob stroškovni. „Ogljično prilagojena neto denarna korist“ gre korak dlje: ogljični vpliv denarno ovrednoti z uradnimi vrednostmi netrgovanega ogljika iz britanske Zelene knjige in ga pobota s standardno [neto denarno koristjo](../neto-denarna-korist/).

## Zakaj je to pomembno

NICE in NHS England zdaj pričakujeta, da se ob stroških in QALY upošteva tudi okoljski vpliv. NHS ima javno zavezo k neto ničelnim izpustom: za neposredne izpuste do 2040, za celoten odtis dobavne verige do 2045. Priročnik NICE za vrednotenje zdravstvenih tehnologij (PMG36) omenja okoljsko trajnostnost kot porajajoč se vidik presoje tehnologij. Za izdelek digitalnega zdravja to pomeni, da ogljik postaja četrti steber utemeljitve vrednosti ob stroških, QALY in [dominiranosti na meji učinkovitosti](../dominiranost-in-meja-učinkovitosti/) — ne nadomestek za katerega od njih, temveč razsežnost, o kateri mora dobro zgrajena poslovna utemeljitev vse pogosteje poročati.

## Matematika

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

To zamisel meje učinkovitosti stroškov in QALY razširi z drugo osjo — ogljikom na QALY — z enako logiko „narišite vse možnosti in poglejte, kaj je dominirano“ kot pri [dominiranosti in meji učinkovitosti](../dominiranost-in-meja-učinkovitosti/), le za ogljik namesto za strošek.

## Praktični primer

Storitev telezdravja nadomesti osebne obiske in prepreči 5.000 voženj z avtom/leto po približno 8 kg CO2e — 40 ton preprečenih CO2e, prikazanih kot negativni izpusti (−40,0 tone) —, in prinaša 25 QALY/leto:

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

Z vrednostjo netrgovanega ogljika iz Zelene knjige (ilustrativno, osrednja vrednost netrgovanega ogljika 2023 ≈ 269 £/tono CO2e — Zelena knjiga vrednosti letno posodablja, pred navedbo v živi analizi znova preverite):

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

„Strošek“ −10.760 £ je korist 10.760 £. Če je samostojna neto denarna korist intervencije 500.000 £:

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

Prihranek ogljika utemeljitev krepi, ne slabi — dvojni dobiček, ki ga želi prikaz z negativnimi izpusti izpostaviti.

## Povezava s programskim inženirstvom

To je živo in aktualno stičišče z ekonomiko UI in oblaka: računski ogljični odtis učenja in poganjanja modela UI je zdaj resnična postavka v javnem naročanju NHS, saj dobaviteljske pogodbe NHS nad določenimi pragovi zahtevajo načrt zmanjševanja ogljika. [Ekonomika enote v oblaku](../ekonomika-enote-v-oblaku/) že sledi strošku na enoto računskega izhoda; ogljik na QALY je naravna predloga za prihodnjo metriko „ogljični strošek na sklep modela“, ki bi ta modul in ekonomiko enote sklepanja razširila v okoljsko razsežnost, čeprav takšne metrike še ni.

## Pasti

- **Prirejanje meja obsega**: štetje le neposrednih izpustov (obseg 1) in izključitev dobavne verige (obseg 3), ki pri izdelku digitalnega zdravja običajno predstavlja večino dejanskega odtisa.
- **Zastarela vrednost ogljika**: Zelena knjiga vrednosti netrgovanega ogljika letno posodablja, zato mora biti vsaka navedena številka £/tono datirana, ne navedena kot stalnica.
- **„Ogljično učinkovito“ kot nadomestek za „stroškovno učinkovito“**: nizkoogljična intervencija z malo vrednosti je še vedno slaba raba virov NHS. Ogljik je četrti steber ob stroških in QALY, ne nadomestek za katerega.

## Viri

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
