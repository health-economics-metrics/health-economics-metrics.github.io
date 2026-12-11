# Il-Marka tal-Karbonju għal kull QALY

Il-karbonju għal kull QALY huwa proporzjon tal-effiċjenza — l-emissjonijiet tal-karbonju ta' intervent (jew l-emissjonijiet evitati) diviżi bil-QALYs li jagħti — analogu direttament għall-kost għal kull QALY, li jippermetti li l-effiċjenza tal-karbonju ta' intervent tiġi vvalutata flimkien mal-effiċjenza tal-kost tiegħu. "Benefiċċju monetarju nett aġġustat għall-karbonju" jmur pass 'il quddiem, billi jimmonetizza l-impatt tal-karbonju bl-użu tal-valuri uffiċjali tal-karbonju mhux innegozjati tal-Green Book tar-Renju Unit u jinnettjah kontra l-[benefiċċju monetarju nett](../il-benefiċċju-monetarju-nett/) standard.

## Għaliex huwa importanti

NICE u NHS England issa jistennew li l-impatt ambjentali jiġi kkunsidrat flimkien mal-kost u l-QALYs. In-NHS għandu impenn pubbliku ta' net-zero: net zero għall-emissjonijiet diretti tiegħu sal-2040, u net zero għall-marka sħiħa tal-katina tal-provvista sal-2045. Il-manwal tal-evalwazzjonijiet tat-teknoloġija tas-saħħa ta' NICE (PMG36) jirreferi għas-sostenibbiltà ambjentali bħala konsiderazzjoni emerġenti fil-valutazzjoni tat-teknoloġija. Għal prodott tas-saħħa diġitali, dan ifisser li l-karbonju qed isir ir-raba' pilastru tal-każ tal-valur, flimkien mal-kost, il-QALYs, u [d-dominanza fuq il-fruntiera tal-effiċjenza](../id-dominanza-u-l-fruntiera-tal-effiċjenza/) — mhux sostituzzjoni għal xi wieħed minnhom, iżda dimensjoni li każ ta' negozju mibni sew dejjem aktar jeħtieġ jirrapporta.

## Il-matematika

```
Carbon per QALY = total_emissions_tonnes_co2e / total_qalys
  (a negative value means net emissions AVOIDED per QALY gained — a
  double win: better health and lower carbon)

Monetized carbon impact = emissions_tonnes_co2e × carbon_value_per_tonne
  (negative emissions × positive value = a negative cost, i.e. a benefit)

Carbon-adjusted NMB = net_monetary_benefit − monetized_carbon_impact
```

Dan jestendi l-idea tal-fruntiera tal-effiċjenza kost/QALY b'assi ieħor — il-karbonju għal kull QALY — l-istess loġika ta' "ipplottja kull għażla u ara x'hija ddominata" bħal fid-[dominanza u l-fruntiera tal-effiċjenza](../id-dominanza-u-l-fruntiera-tal-effiċjenza/), applikata għall-karbonju minflok għall-kost.

## Eżempju maħdum

Servizz tat-telesaħħa jissostitwixxi żjarat wiċċ imb wiċċ, billi jevita 5,000 vjaġġ bil-karozza fis-sena b'madwar 8kg CO2e kull wieħed — 40 tunnellata CO2e evitati, rappreżentati bħala ċifra negattiva ta' emissjonijiet (−40.0 tunnellati), u jagħti 25 QALY fis-sena:

```
Carbon per QALY = −40.0 / 25.0 = −1.6 tonnes CO2e avoided per QALY gained
```

Bl-użu tal-valur tal-karbonju mhux innegozjat tal-Green Book (ċifra illustrattiva, il-valur ċentrali mhux innegozjat tal-2023 ≈ £269/tunnellata CO2e — il-Green Book jaġġorna l-valuri tal-karbonju kull sena, erġa' vverifika qabel tikkwota f'analiżi attiva):

```
Monetized carbon impact = −40.0 × £269 = −£10,760
```

"Kost" ta' −£10,760 huwa benefiċċju ta' £10,760. Jekk il-benefiċċju monetarju nett waħdu tal-intervent huwa £500,000:

```
Carbon-adjusted NMB = £500,000 − (−£10,760) = £510,760
```

L-iffrankar tal-karbonju jżid mal-każ minflok jnaqqas minnu — ir-rebħa doppja li l-qafas tal-emissjonijiet negattivi huwa maħsub biex jikxef.

## Rabta mal-inġinerija tas-softwer

Din hija intersezzjoni ħajja u attwali mal-ekonomija tal-AI/cloud: il-marka tal-karbonju tal-komputazzjoni tat-taħriġ u t-tħaddim ta' mudell AI issa hija linja reali fl-akkwist tan-NHS, peress li l-kuntratti tal-fornituri tan-NHS 'il fuq minn ċerti limiti jeħtieġu Pjan ta' Tnaqqis tal-Karbonju. [L-ekonomija unitarja tal-cloud](../l-ekonomija-unitarja-tal-cloud/) diġà ssegwi l-kost għal kull unità ta' output tal-komputazzjoni; il-karbonju għal kull QALY huwa l-mudell naturali għal metrika futura ta' "kost tal-karbonju għal kull inferenza" li testendi dak il-modulu u l-ekonomija unitarja tal-inferenza għad-dimensjoni ambjentali, għalkemm dik il-metrika għad ma teżistix.

## Nases komuni

- **Manipulazzjoni tal-limiti tal-ambitu**: li tgħodd biss l-emissjonijiet diretti (Scope 1) u teskludi l-emissjonijiet tal-katina tal-provvista (Scope 3), li normalment huma l-maġġoranza tal-marka reali ta' prodott tas-saħħa diġitali.
- **Tuża valur tal-karbonju skadut**: il-Green Book jaġġorna l-valuri tal-karbonju mhux innegozjati tiegħu kull sena, għalhekk kwalunkwe ċifra £/tunnellata ċċitata trid ikollha data, mhux tiġi kkwotata bħala kostanti fissa.
- **Tittratta "effiċjenti fil-karbonju" bħala sostitut għal "kosteffettiv"**: intervent b'karbonju baxx u valur baxx xorta huwa użu fqir tar-riżorsi tan-NHS. Il-karbonju huwa r-raba' pilastru flimkien mal-kost u l-QALYs, mhux sostituzzjoni għal xi wieħed minnhom.

## Sorsi

- NHS England, "Delivering a Net Zero National Health Service" (2020, updated 2022). <https://www.england.nhs.uk/greenernhs/publication/delivering-a-net-zero-national-health-service/>
- HM Treasury, The Green Book: Carbon Values supplementary guidance (updated annually; non-traded central value ≈ £269/tCO2e, 2023 — date any citation). <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
