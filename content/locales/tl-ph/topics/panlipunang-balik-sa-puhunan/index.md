# Panlipunang Balik sa Puhunan (SROI)

Pinalalawak ng SROI ang [ROI](../balik-sa-puhunan/) sa mga kinalabasang hindi pinepresyuhan ng pamilihan — kagalingan, ugnayang panlipunan, epekto sa kapaligiran — sa pagsasapera ng mga ito gamit ang mga pampinansiyang proxy, para sa *lahat* ng apektadong stakeholder.

## Bakit ito mahalaga

Marami sa nalilikha ng mga interbensiyong pangkalusugan at pangkomunidad ang hindi kailanman tumatama sa linya ng badyet: nabawasang kalungkutan, ginhawa ng tagapag-alaga, dagdag na trabaho, dignidad. Ang SROI, na pinamamahalaan ng pitong prinsipyo ng Social Value International (isangkot ang stakeholder, pahalagahan ang mahalaga, huwag mag-angkin nang sobra, maging bukas, magpatunay…), ay naglalabas ng pahayag gaya ng "£3.20 na panlipunang halaga bawat £1 na ipinuhunan." Dahil sa mga kahingiang panlipunang halaga sa pampublikong pagbili ng UK, komersiyal na mahalaga ang ebidensiyang estilong SROI: nakakakuha ng puntos ang mga bid sa pampublikong kontrata (kasama ang NHS) sa napatunayang panlipunang halaga.

## Ang matematika

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

Ang mga salik ng pagsasaayos ang integridad ng paraan: kung wala ang mga ito, kathang-isip ang SROI na may tanda ng pera.

## Halimbawang kinuwenta

App ng pakikipagkaibigan na nag-uugnay sa mga nag-iisang nakatatanda sa mga boluntaryo; gastos ng programa £200,000/taon; 1,500 aktibong pares.

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

Pansining 96% ng ratio ay kagalingang pinahalagahan sa proxy at 4% ay tunay na pera. Lehitimong SROI iyon — pero dapat ilahad bilang panlipunang halaga, hindi kailanman pahintulutang magpahiwatig na maiipon ang £1.7M.

## Kaugnayan sa software engineering

SROI ang tapat na balangkas para sa gawaing inhinyeriya na ang nakikinabang ay nasa labas ng nagbabayad na koponan: pagpapanatili ng open source, pagpapahusay ng accessibility, gawaing platform na ginagamit ng ibang koponan, puhunan sa komunidad ng developer. Ang nalilipat na mekanika: tukuyin ang lahat ng stakeholder, isapera gamit ang isinasaad na proxy, at maglapat ng bawas sa deadweight at attribution (mangyayari ba sana ang pag-aayos na iyon sa OSS? gaano sa dagdag ang gawa mo at gaano ang sa ecosystem?). Ang disiplina ng *pagbawas sa sarili mong pahayag ng epekto* ang naghihiwalay sa SROI at sa bilang ng marketing.

## Mga patibong

- **Pamimili ng proxy**: pagpili ng pinakamapagbigay na pagpapahalaga sa kagalingan.
- **Paglaktaw sa deadweight/attribution** — ang pinakakaraniwang pagpapalobo, madalas dinodoble ang ratio.
- **Paghahambing ng ratio sa iba't ibang pag-aaral**: sensitibo sa paraan ang SROI; ihambing lang sa loob ng pare-parehong balangkas.
- **Paglalahad ng panlipunang halaga bilang maiipong tipid** sa may hawak ng badyet.

## Mga sanggunian

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
