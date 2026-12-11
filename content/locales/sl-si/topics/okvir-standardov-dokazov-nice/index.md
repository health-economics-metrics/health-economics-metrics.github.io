# Okvir standardov dokazov NICE (ESF)

ESF je okvir NICE, ki določa, **koliko dokazov potrebuje tehnologija digitalnega zdravja, sorazmerno s tveganjem**. Je najbližje uradnemu odgovoru na „kaj moramo dokazati, preden NHS kupi našo aplikacijo?“.

## Zakaj je to pomembno

ESF (prvič objavljen 2019, posodobljen 2022 za UI in prilagodljive algoritme) tehnologije digitalnega zdravja po klinični funkciji razvrsti v razrede s **kumulativnimi** standardi dokazov — 21 standardov v 5 skupinah (dejavniki zasnove, vrednost, zmogljivost oziroma učinkovitost, ekonomski vpliv, uvedba):

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

Za ekonomske dokaze je pri večini razredov sprejemljiva [analiza stroškov in posledic](../analiza-stroškov-in-posledic/); pri največjem tveganju se pričakuje [analiza stroškov in koristnosti](../analiza-stroškov-in-koristnosti/). ESF določa vaš **dokazni strošek vstopa na trg** — predvidite ga v proračunu kot vsak drug strošek razvoja.

## Matematika

Formul ni — gre za odločitveno tabelo. Dejanski izračun je komercialen:

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## Praktični primer

Izdelovalec aplikacije za opomnike za zdravila razmišlja o dodajanju funkcije priporočila za prilagoditev odmerka.

- Kot aplikacija za opomnike: **razred B** — zadošča kohortna študija, ki pokaže izboljšanje privrženosti.
- S priporočili za odmerek: **razred C** — dokazi o primerjalni učinkovitosti (verjetno randomizirana študija proti običajni oskrbi) in ekonomska analiza.

Če randomizirana študija stane 600 tisoč £, dodatni prihodek funkcije za odmerjanje pa je 200 tisoč £/leto, mora funkcija vrednost ohraniti 3 leta in več, preden se stroški dokazov povrnejo — produktna odločitev, ki je videti povsem drugače, ko je v njej ovrednoten razred ESF. Veliko ekip izda izdelek razreda B, trditev razreda C pa odloži do financiranja.

## Povezava s programskim inženirstvom

ESF je najbolje prenosljiv vzorec upravljanja v tem repozitoriju: **po tveganju stopnjevane zahteve po dokazih za uvajanje orodij**. Notranja različica: oblikovalnik kode potrebuje predstavitev (razred A); orodje za produktivnost, ki trdi, da prihrani ure, potrebuje izmerjen pilot (razred B); zapora z UI, ki samodejno blokira uvedbe ali samodejno piše klinično kodo, potrebuje dokaze kakovosti nadzorovane študije pred uvedbo v vsej organizaciji (razred C). Sorazmerni dokazi preprečijo obe napaki — birokracijo, ki duši nepomembna orodja, in občutke, ki uvajajo pomembna. Za dopolnitev „začasna uvedba z rokom za dokaze“ glejte tudi [hitri postopek DiGA](../nemški-hitri-postopek-diga/).

## Pasti

- **Napačna uvrstitev v razred zaradi želje** — regulatorji in kupci uvrščajo po tem, kaj izdelek *počne*, ne po tem, kar pravi trženje.
- **Dokazi, grajeni po izdelku**: naknadno dodajanje randomizirane študije izdanemu izdelku brez instrumentacije ali klinične negotovosti je počasno in pogosto nemogoče.
- **Izpolniti ESF in pozabiti na ostalo**: ESF stoji ob DTAC (klinična varnost, varstvo podatkov, interoperabilnost) in pri UI ob regulativni odobritvi — glejte [regulativno vrednotenje UI](../regulativno-vrednotenje-ui/).

## Viri

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
