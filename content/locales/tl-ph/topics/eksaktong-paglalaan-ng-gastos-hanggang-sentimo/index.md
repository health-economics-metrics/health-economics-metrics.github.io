# Eksaktong Paglalaan ng Gastos Hanggang Sentimo

Ang paghahati ng kabuuang halaga ng pera — pinagsasaluhang grant, bayarin sa imprastruktura, bilang ng epekto sa badyet — sa ilang tatanggap gamit ang payak na porsiyento ay karaniwang naglalabas ng mga bahaging hindi sumusuma pabalik sa kabuuan. Ang eksaktong paglalaan ang lunas: paraang integer/decimal, gumagana sa maliliit na yunit ng pera (sentimo), na ginagarantiyang *eksaktong* sumusuma sa kabuuan ang mga bahagi, gaano man di-pantay ang hati. Kailangan ng huwarang ito, hindi ng floating-point na porsiyento, ng sinumang software engineer na dapat magpatugma ng hinating kabuuan hanggang sentimo — payroll, pamamahagi ng grant, chargeback ng pinagsasaluhang serbisyo.

## Bakit ito mahalaga

May pangalan at pundamental na huwaran ito sa enterprise software engineering: idinodokumento ng *Patterns of Enterprise Application Architecture* ni Martin Fowler (2002) ang `Money` at `Allocate` mismo dahil ang "hatiin ang $100 sa tatlo" ay problemang palaging mali ang payak na code, at tahimik na mali — lumilitaw lang ang pagkakamali kapag pinagtugma ang libro at nakitang kulang (o sobra) ng isang sentimo ang mga bahagi. Hindi ito akademiko sa ekonomiyang pangkalusugan at pananalapi ng NHS: hinahati ang kabuuang epekto sa badyet sa mga site, taon, o direktorado; hinahati ang pinagsasaluhang gastos sa imprastruktura at lisensiya sa mga departamento ayon sa bilang ng tauhan o bahagi ng aktibidad. Bawat hating iyon ay dapat magtugma nang eksakto, dahil ang direktor ng pananalapi na bibigyan ng mga bahaging hindi sumusuma sa kabuuan ay titigil magtiwala sa buong modelo.

## Ang matematika

```
Naive (broken) method:
  part_i = round(total × share_i / Σ shares)     — rounds each part independently

Exact method (largest remainder / "largest remainder allocation"):
  1. base_i = floor(total_minor_units × share_i / Σ shares)   — whole minor units (cents) only
  2. remainder = total_minor_units − Σ base_i                  — leftover cents, always < number of recipients
  3. distribute 1 extra minor unit each to the `remainder` recipients with the
     largest fractional remainder from step 1, until the leftover is exhausted

Result: Σ part_i == total, always, by construction.
```

Hindi kailanman nagra-round nang hiwalay ng bahagi ang eksaktong paraan — nira-round nito ang *buong paglalaan* bilang iisang operasyon, na siyang nagpapanatili sa invariant ng suma.

## Halimbawang kinuwenta

Hatiin ang $100.00 sa tatlong pantay (`shares = [1, 1, 1]`).

Payak na paraan: $100.00 ÷ 3 = $33.333…, na hiwalay na ni-round sa pinakamalapit na sentimo ay $33.33 bawat isa. Suma: $33.33 × 3 = $99.99 — may nawalang isang sentimo, at walang iisang linyang "sapat na mali" para makita sa pagtingin.

Eksaktong paraan: `base` = $33.33 sa tatlo (9,999 na maliit na yunit mula sa `floor(10,000 / 3) = 3,333` sentimo bawat isa), na may natirang 1 sentimo (10,000 − 9,999). Napupunta ang natirang sentimo sa tatanggap na may pinakamalaking praksiyonal na natira sa paghahati — panloob na detalye ng pagbasag ng tabla kung sino, hindi dapat asahan ng tumatawag. Dalawa ang makakakuha ng $33.33 at isa $33.34, at eksaktong $100.00 ang suma.

Ito mismo ang aritmetikang kailangan ng [pagsusuri ng epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/) kapag hinahati ang kabuuang bilang sa mga site, cohort, o taon ng pananalapi at pinagtutugma pabalik sa nailathalang kabuuan — tingnan ang [pag-roll up ng gastos na ligtas sa pera](../pag-roll-up-ng-gastos-na-ligtas-sa-pera/) para sa kapares na problema ng pagsuma ng maraming ganoong linya nang walang paglihis.

## Kaugnayan sa software engineering

Literal na ito ang "Money pattern" mula sa arkitektura ng enterprise software — pundamental at may pangalang huwaran para sa mismong uri ng bug na ito, hindi minsanang pandaraya. May mga tunay na pagkabigo sa pagtutugma ng pananalapi na naipadala dahil sa ganitong bug: hating porsiyentong kinuwenta sa `f64`, ni-round bawat tatanggap, at hindi sinuri laban sa kabuuan. Tuwirang kaugnay ito ng modyul na [kabuuang gastos ng pagmamay-ari](../kabuuang-gastos-ng-pagmamay-ari/) ng repo na ito, na kasalukuyang nagsusuma ng payak na floating-point na gastos sa mga taon at opsiyon — lumalapat ang parehong disiplina ng pagiging eksakto tuwing ilalaan, hindi lang isusuma, ang kabuuang TCO o epekto sa badyet.

## Mga patibong

- **Porsiyento-saka-round sa halip na largest-remainder**: paglalaan gamit ang floating-point na porsiyento at hiwalay na pag-round, na nagpaparami ng pagkakamali sa round at bihirang sumuma sa kabuuan, lalo sa maraming tatanggap.
- **Pagbalewala sa exponent ng maliit na yunit ng pera**: pag-aakalang 2 decimal place ang bawat pera — 0 ang Japanese Yen, 3 ang ilang pera — karaniwang naka-hardcode sa 2 ang sariling-gawang hating porsiyento at tahimik na nasisira sa ibang pera; binabasa ng eksaktong routine ang exponent mula sa mismong pera (ISO 4217).
- **Muling paglalaan ng nalaan nang natira**: pagpapatakbo muli ng routine sa natira mula sa naunang paglalaan nang walang tsek ng idempotency, na maaaring magbigay ng parehong sentimo nang dalawang beses sa iisang tatanggap.

## Mga sanggunian

- Fowler M. "Patterns of Enterprise Application Architecture." Addison-Wesley, 2002 — the `Money` and `Allocate` patterns.
- ISO 4217 — currency and funds code standard, which defines each currency's minor-unit exponent.
