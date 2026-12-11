# Pagsasakatuparan ng Benepisyo

Ang benefits realization management (BRM) ay disiplina ng pagtukoy, pagtatakda ng baseline, pagsubaybay, at *pagpapatunay* na talagang naganap pagkatapos ng paghahatid ang mga benepisyong ipinangako sa business case. Sa pampublikong pamumuhunan sa UK, nakapaloob ito sa **Five Case Model** ng HM Treasury Green Book; sa medisina, pinsan nito ang post-market surveillance.

## Bakit ito mahalaga

Pangako ang business case; audit ang pagsasakatuparan ng benepisyo. Paulit-ulit na natuklasan ng mga ebalwasyon ng malalaking digital na programa ng NHS ang mga tinatayang benepisyong hindi kailanman naganap — at kapag hindi naglalabas ng pera ang benepisyo, walang nagawa sa bottom line ng trust. Tugon ng Green Book: dapat pumasa ang bawat kaso ng gastos sa **limang kaso** (estratehiko, pang-ekonomiya, komersiyal, pampinansiya, pamamahala), na pinaplano ang pagsasakatuparan sa kaso ng pamamahala *bago aprobahan* — pinangalanan ang may-ari, nakuha ang baseline, itinakda ang petsa ng pagsukat. Kung wala nito, mananatiling kathang-isip ng vendor magpakailanman ang "nakatipid ang software ng 30 minuto bawat nars."

## Ang matematika

```
Realization rate = benefits realized / benefits forecast   (per benefit, per period)

Mechanics that make it computable:
  baseline captured BEFORE go-live (else the delta is unmeasurable)
  each benefit: owner, metric, data source, measurement schedule
  forecast adjusted for optimism bias at appraisal (Green Book mandate)
  benefits classed cash / non-cash / qualitative and tracked separately
  (see cash-releasing-vs-non-cash-releasing.md)
```

## Halimbawang kinuwenta

Nangako ang business case ng e-rostering, bawat taon: £450k na pagbawas ng gastos sa ahensiya (pera), 8,000 oras ng tagapamahala ng ward (kapasidad), pinahusay na pagsunod sa fill rate (husay-uri). Labindalawang buwan matapos ilunsad:

```
Benefit           Forecast    Realized    Rate   Evidence
Agency spend      £450,000    £287,000    64%    ledger vs baseline year
Manager hours     8,000       5,100       64%    time-motion sample
Fill compliance   +10pp       +12pp       120%   rostering system data

Actions from the review (the point of BRM):
agency shortfall traced to two wards never onboarded → onboard them;
forecast model's 30%-optimism error logged → applied to the next case.
```

Hindi pagkabigo ang 64% na pagsasakatuparan — *kaalaman* ito. Magpakailanmang 100% ang inaangkin ng mga kasong di-nasukat.

## Kaugnayan sa software engineering

Inaaprobahan ng mga organisasyon ng inhinyeriya ang puhunan sa platform batay sa tinatayang benepisyo at halos hindi kailanman ina-audit — ang mismong patolohiyang inaayos ng BRM. Ang magaang na paglipat: bawat panukalang lampas sa hangganan ay nagpapangalan ng may-ari ng benepisyo, baseline na sukatan, at petsa ng pagsusuri sa T+6 buwan; ibinabalik ang rate ng pagsasakatuparan sa kung gaano diniskuwentuhan ng organisasyon ang susunod na tantya ng koponan (o vendor). Ito rin ang sagot sa pagdududa sa AI tool: resulta ng pagsasakatuparan ng benepisyo ang [natuklasan ng MIT na ~95% ng pilot ng GenAI ang walang nasukat na balik sa P&amp;L](../balik-sa-puhunan-sa-ai/) — may masusubaybayan at may-ari na linya ng benepisyo ang mga pilot na *nagbalik*. Pagtaya → pagsukat → muling pagsasaayos ang parehong siklo ng mga pilot na pinresyuhan sa [EVPI](../inaasahang-halaga-ng-perpektong-impormasyon/), pinatakbo sa antas ng portfolio.

## Mga patibong

- **Walang baseline bago ilunsad** — ang nakamamatay at di-maaayos na pagkukulang.
- **Naulilang benepisyo**: kung walang pinangalanang may-ari, walang mangongolekta ng datos at bawat pagsusuri ay magsasabing "halos nasa takbo."
- **Dobleng binilang na benepisyo sa mga programa** na umaangkin sa iisang nalibreng kapasidad — magtago ng rehistro ng benepisyo sa buong portfolio.
- **Teatro ng pagsasakatuparan**: pagsukat ng madadaling husay-uring tagumpay habang tahimik na di-sinusuri ang mga linya ng pera.

## Mga sanggunian

- HM Treasury, Green Book and Five Case Model guidance. <https://www.gov.uk/government/collections/the-green-book-and-accompanying-guidance-and-documents>
- Global Digital Exemplar programme evaluation (NHS digital benefits lessons). <https://pmc.ncbi.nlm.nih.gov/articles/PMC8685936/>
