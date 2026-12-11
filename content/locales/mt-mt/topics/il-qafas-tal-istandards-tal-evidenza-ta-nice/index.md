# Il-Qafas tal-Istandards tal-Evidenza ta' NICE (ESF)

L-ESF huwa l-qafas ta' NICE li jispeċifika **kemm evidenza teħtieġ teknoloġija tas-saħħa diġitali, proporzjonalment mar-riskju tagħha**. Huwa l-eqreb ħaġa għal tweġiba uffiċjali għal "x'irridu nippruvaw qabel in-NHS jixtri l-app tagħna?"

## Għaliex huwa importanti

L-ESF (ippubblikat l-ewwel fl-2019, aġġornat fl-2022 biex ikopri l-AI u algoritmi adattivi) jikklassifika t-teknoloġiji tas-saħħa diġitali f'livelli skont il-funzjoni klinika, bi standards ta' evidenza **kumulattivi** — 21 standard f'5 gruppi (fatturi ta' disinn, valur, prestazzjoni/effettività, impatt ekonomiku, implimentazzjoni):

```
Tier A — system services, no direct patient outcome (e.g., e-rostering)
         → basic standards: credibility, data protection, technical assurance
Tier B — inform, simple monitoring, communication (e.g., symptom diary)
         → + evidence of user benefit, appropriate reliability
Tier C — treat, diagnose, or actively guide clinical management
         → + high-quality comparative effectiveness evidence (ideally RCT)
           and economic analysis
```

Għall-evidenza ekonomika, [l-analiżi tal-kost-konsegwenza](../l-analiżi-tal-kost-konsegwenza/) hija aċċettabbli għall-biċċa l-kbira tal-livelli; [l-analiżi tal-kost-utilità](../l-analiżi-tal-kost-utilità/) hija mistennija fl-ogħla riskju. L-ESF jiddefinixxi l-**kost tal-evidenza tad-dħul fis-suq** tiegħek — ibbaġitjah bħal kwalunkwe kost ieħor ta' bini.

## Il-matematika

L-ebda formula — tabella ta' deċiżjoni. Il-kalkolu operattiv huwa kummerċjali:

```
Evidence investment required = f(tier)
  Tier A: documentation + assurance ≈ £10k–50k
  Tier B: observational/comparative user-benefit study ≈ £50k–250k
  Tier C: RCT-grade comparative study + economic model ≈ £250k–£2M+

Position your product's claims deliberately: claiming "supports clinical
decisions" instead of "informs patients" moves you a tier and can 10× the bill.
```

## Eżempju maħdum

Manifattur ta' app tat-tfakkiriet tal-mediċini jikkunsidra li jżid funzjoni ta' rakkomandazzjoni ta' aġġustament tad-doża.

- Bħala app ta' tfakkiriet: **Livell B** — studju ta' koorti li juri titjib fl-aderenza huwa biżżejjed.
- B'rakkomandazzjonijiet tad-doża: **Livell C** — evidenza ta' effettività komparattiva (aktarx RCT kontra l-kura tas-soltu) flimkien ma' analiżi ekonomika.

Jekk l-RCT jiswa £600k u d-dħul inkrementali tal-funzjoni tad-doża huwa £200k fis-sena, il-funzjoni trid iżżomm il-valur għal 3+ snin qabel il-kostijiet tal-evidenza jiġu rkuprati — deċiżjoni ta' prodott li tidher kompletament differenti ladarba l-livell tal-ESF jingħata prezz. Ħafna timijiet jibagħtu l-prodott tal-Livell B u jqiegħdu l-pretensjoni tal-Livell C wara finanzjament.

## Rabta mal-inġinerija tas-softwer

L-ESF huwa l-aktar mudell ta' governanza trasferibbli f'dan ir-repożitorju: **rekwiżiti tal-evidenza skont ir-riskju għall-adozzjoni tal-għodod**. Verżjoni interna: formatter tal-kodiċi jeħtieġ demo (Livell A); għodda tal-produttività li tiddikjara sigħat iffrankati teħtieġ pilot imkejjel (Livell B); gate tal-AI li jimblokka deployments awtomatikament jew jikteb kodiċi kliniku awtomatikament jeħtieġ evidenza ta' kwalità ta' prova kkontrollata qabel implimentazzjoni fl-organizzazzjoni kollha (Livell C). Evidenza proporzjonata twaqqaf iż-żewġ modi ta' falliment — il-burokrazija li toħnoq għodod trivjali, u l-vibes li jibagħtu dawk konsegwenzjali. Ara wkoll [il-fast-track DiGA](../il-fast-track-diga-tal-ġermanja/) għall-kumpliment ta' "adozzjoni provviżorja b'limitu ta' żmien għall-evidenza".

## Nases komuni

- **Klassifikazzjoni ħażina tal-livell bil-ħsieb tax-xewqa** — ir-regolaturi u x-xerrejja jikklassifikaw skont x'*jagħmel* il-prodott, mhux x'jgħid il-marketing.
- **Evidenza mibnija wara l-prodott**: li tibni RCT lura fuq prodott mibgħut mingħajr instrumentazzjoni jew ekwipożizzjoni huwa bil-mod u spiss impossibbli.
- **Tissodisfa l-ESF u tinsa l-bqija**: l-ESF joqgħod maġenb DTAC (sigurtà klinika, protezzjoni tad-data, interoperabbiltà) u, għall-AI, approvazzjoni regolatorja — ara [il-valutazzjoni regolatorja tal-AI](../il-valutazzjoni-regolatorja-tal-ai/).

## Sorsi

- NICE Evidence Standards Framework (ECD7). <https://www.nice.org.uk/corporate/ecd7>
- ESF evidence standards tables. <https://www.nice.org.uk/corporate/ecd7/chapter/section-c-evidence-standards-tables>
