# Vrednost statističnega življenja (VSL)

Vrednost statističnega življenja (VSL) — v britanski rabi imenovana „vrednost preprečene smrtne žrtve“ (VPF) — je znesek, ki ga je *prebivalstvo* kot celota pripravljeno plačati za zmanjšanje tveganja ene statistične smrti, izpeljan iz študij kompromisov med plačo in tveganjem (koliko dodatnega plačila delavci zahtevajo za bolj tvegana dela) ter iz anket o izraženih preferencah. Ni cena življenja nobene prepoznane osebe; je populacijski konstrukt tveganja in programski inženir, ki gradi sisteme za zmanjševanje tveganja — algoritme za triažo, dispečiranje reševalcev, varnostni nadzor —, mora vedeti, da izhaja iz drugačne teoretske tradicije kot [pragovi pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/).

## Zakaj je to pomembno

VSL/VPF je standardno orodje za denarno vrednotenje zmanjšanj tveganja smrtnosti v regulativnih analizah stroškov in koristi: prek njega potekajo utemeljitve na področjih prometne varnosti, okoljske regulacije in nekaterih javnozdravstvenih intervencij. Zelena knjiga britanskega finančnega ministrstva objavlja vrednost VPF, izpeljano iz dokazov britanskega trga dela in anket, ministrstvo za promet pa jo neposredno uporablja pri presoji prometne varnosti. To je resnično drugačna tradicija vrednotenja od metodologije QALY × prag pripravljenosti za plačilo: pristop s pragom zdravstvene pridobitve vrednoti glede na to, kar zdravstveni *proračun* na robu trenutno ustvarja, VSL/VPF pa zmanjšanje tveganja glede na to, kar ljudje na trgu dela ali v anketi razkrijejo, da bi zanj plačali. Okvira nista vedno združljiva in uporaba obeh v istem primeru brez tega priznanja je pogosta analitična napaka.

## Matematika

```
Deaths averted = population × risk_reduction_per_person
  (risk_reduction_per_person is a probability, e.g. 0.000001 = 1-in-a-million
   reduction in annual mortality risk)

Monetized mortality benefit = deaths_averted × value_of_prevented_fatality
```

## Praktični primer

Regija z 800.000 prebivalci ima korist od digitalnega sistema za dispečiranje in triažo na področju prometne varnosti, ki vsakemu človeku zmanjša letno tveganje smrti za 1 na milijon (0,000001):

```
Deaths averted = 800,000 × 0.000001 = 0.8
```

Z britansko vrednostjo preprečene smrtne žrtve 2.180.000 £ (podatek HM Treasury/DfT v cenah 2023/24 — Zelena knjiga ga letno posodablja, pred navedbo v resnični analizi ga preverite):

```
Monetized mortality benefit = 0.8 × £2,180,000 = £1,744,000/year
```

Tik pod 1,75 milijona £ denarno ovrednotene koristi zaradi manjše smrtnosti na leto, iz zmanjšanja tveganja, ki ga večina prizadetega prebivalstva posamično sploh ne bi opazila.

## Povezava s programskim inženirstvom

Ekipe za varnostno kritično programsko opremo — vdelano programje medicinskih pripomočkov, programje avtonomnih vozil, industrijski krmilni sistemi — se pri gradnji utemeljitve stroškov in koristi za naložbo v varnost srečajo natanko s tem problemom: kako ovrednotiti „preprečitev ene katastrofalne odpovedi“, ko je odpoved redka, huda in razpršena po veliki populaciji uporabnikov? VSL/VPF je desetletja star, javno dokumentiran precedens iz resničnega sveta za pripis številke redkemu, hudemu zmanjšanju tveganja na ravni populacije — ista oblika argumenta kot vrednotenje naložbe SRE proti redkemu katastrofalnemu izpadu, le z izidom smrtnosti namesto izpada.

## Pasti

- **Obravnavanje VSL kot „cene prepoznanega življenja“**: to ni. VSL/VPF je populacijski statistični konstrukt, izpeljan iz kompromisov pri zmanjševanju tveganja pri številnih ljudeh, ne vrednotenje življenja ali smrti določene osebe.
- **Dvojno štetje ob izračunu neto denarne koristi na podlagi QALY**: uporaba vrednosti VSL/VPF in ločenega izračuna QALY × prag v istem primeru brez uskladitve tiho dvakrat šteje vrednost istih preprečenih smrti. Za posamezen primer izberite en okvir.
- **Prenašanje ocene VSL med okolji brez prilagoditve**: VSL, izpeljana iz trga dela ene države ali iz podatkov o plači in tveganju delovno aktivnih, uporabljena brez prilagoditve v drugem dohodkovnem okolju ali za drugo populacijo (otroke, upokojence), je dolgotrajno in resnično sporno metodološko vprašanje — ne rešeno.

## Viri

- HM Treasury, The Green Book: Central Government Guidance on Appraisal and Evaluation — Value of a Prevented Fatality supplementary guidance (2023/24 prices; Green Book values are updated annually). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- US EPA, "Mortality Risk Valuation" (for the US VSL tradition, cited for contrast with the UK VPF figure above). <https://www.epa.gov/environmental-economics/mortality-risk-valuation>
- Viscusi WK, Aldy JE. "The Value of a Statistical Life: A Critical Review of Market Estimates Throughout the World." J Risk Uncertain. 2003;27(1):5-76.
