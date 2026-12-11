# Id-Diskontar u l-Preferenza taż-Żmien

Id-diskontar jikkonverti l-kostijiet u l-benefiċċji futuri f'valuri preżenti, għax benefiċċju llum jiswa aktar mill-istess benefiċċju fi żmien ħames snin.

## Għaliex huwa importanti

Kull evalwazzjoni tal-ekonomija tas-saħħa u kull każ ta' negozju serju tas-settur pubbliku jiddiskontaw flussi li jdumu bosta snin. Il-Green Book tat-Teżor tar-Renju Unit jimponi rata annwali ta' preferenza soċjali taż-żmien ta' 3.5%; il-każ ta' referenza ta' NICE jiddiskonta kemm il-kostijiet kif ukoll l-effetti fuq is-saħħa b'3.5% fis-sena (b'rata ta' 1.5% barra mill-każ ta' referenza għal terapiji kważi kurattivi b'benefiċċji fuq 30 sena jew aktar). Jekk il-każ ta' negozju tas-softwer tiegħek jgħid "£5 miljun iffrankati fuq 10 snin", reviżur finanzjarju se jitlob minnufih iċ-ċifra diskontata.

## Il-matematika

Il-valur preżenti ta' ammont futur:

```
PV = FV / (1 + r)^t

PV = present value
FV = future value in year t
r  = discount rate (NICE/Green Book: 0.035)
t  = years from now
```

Għal benefiċċju annwali kostanti B fuq n snin (annwalità):

```
PV = B × [1 − (1 + r)^(−n)] / r
```

## Eżempju maħdum

Is-softwer tiegħek jiffranka lil trust tan-NHS £100,000 fis-sena għal 5 snin, li jibdew sena wara li jidħol fis-servizz.

Total mhux diskontat: £500,000.

Diskontat b'3.5%:

```
Year 1: 100,000 / 1.035^1 = £96,618
Year 2: 100,000 / 1.035^2 = £93,351
Year 3: 100,000 / 1.035^3 = £90,194
Year 4: 100,000 / 1.035^4 = £87,144
Year 5: 100,000 / 1.035^5 = £84,197

Total PV ≈ £451,505
```

It-titlu onest huwa madwar £451,000, bejn wieħed u ieħor 10% anqas mis-somma sempliċi. Issa assumi li l-kunsinna tittardja b'sena: kull terminu jiċċaqlaq sena 'l quddiem, u l-PV jinżel għal madwar £436,000 — il-fehma tad-diskontar dwar [il-kost tad-dewmien](../il-kost-tad-dewmien/).

## Rabta mal-inġinerija tas-softwer

- **Il-ħlas tad-dejn tekniku u l-migrazzjonijiet ta' pjattaforma** jwiegħdu flussi ta' benefiċċji snin 'il bogħod; iddiskontahom qabel tqabbel ma' xogħol li jħallas lura f'dan il-kwart.
- **Kostijiet kmieni, benefiċċji tard** hija l-forma standard ta' migrazzjoni. Id-diskontar jippenalizza din il-forma, u bir-raġun: jagħti prezz lill-valur taż-żmien mingħajr riskju li timpenja kapaċità llum għal valur aktar tard.
- **Il-pretensjonijiet ta' "iffrankar fis-sena 5"** jistħoqqilhom xettiċiżmu darbtejn — huma diskontati bil-qawwi u inċerti ħafna (ara [l-analiżi tas-sensittività](../l-analiżi-tas-sensittività/)).

## Nases komuni

- **Tiddiskonta l-kostijiet iżda mhux il-benefiċċji** (jew bil-maqlub) — il-każ ta' referenza jiddiskonta t-tnejn, bl-istess rata.
- **Tuża rata kummerċjali (8–12%) f'każ tas-settur pubbliku**, jew 3.5% f'wieħed iffinanzjat b'kapital ta' riskju. Qabbel ir-rata ma' min jieħu d-deċiżjoni.
- **Tħawwad id-diskontar mal-inflazzjoni.** Id-diskontar japplika għal valuri *reali* (aġġustati għall-inflazzjoni); tagħmilx it-tnejn b'mod impliċitu.

## Sorsi

- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
- HM Treasury Green Book, discounting supplementary guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
