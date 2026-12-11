# Pagsunod at Pagpapatuloy

Ang adherence ay kung gaano kalapit ang aktuwal na paggamit sa iniresetang paggamit (intensidad); ang persistence ay kung gaano katagal bago itigil (tagal). May pamantayang sukat ang parmasya — **MPR** at **PDC**, na ≥80% ang karaniwang antas ng "sumusunod" — at minamana ng digital therapeutics ang konsepto at ang problema: adherence ang multiplier sa pagitan ng bisa at natupad na halaga.

## Bakit ito mahalaga

Tumatakbo na sa mga bilang na ito ang mga nagbabayad: pumapasok ang PDC ≥80% sa US Medicare Star Ratings, na gumagalaw sa tunay na kita — imprastrukturang may bigat sa pananalapi ang adherence, hindi malambot na sukatan. Umuulit ang huwaran sa digital therapeutics: ipinakikita ng datos ng DiGA ang malakas na dami ng reseta na may mahinang tuluy-tuloy na pagsunod, at magbabayad ang presyong DTx na batay sa kinalabasan (darating sa Germany mula 2026) ayon sa resultang may tarangkahan ng adherence. Ang pag-angat ng konsepto mula sa pananaliksik sa digital health: **mabisang pakikilahok** — *sapat* na pakikilahok para makamit ang nilalayong kinalabasan — at ang bunga nito, ang **pinakamaliit na mabisang dosis**, na itinatatag sa ebidensiya bawat interbensiyon sa halip na ipagpalagay na "mas marami."

## Ang matematika

```
MPR = Σ days' supply dispensed / days in period × 100   (can exceed 100%;
      overestimates via early refills)
PDC = days covered by supply / days in period × 100     (capped at 100%;
      the conservative, CMS-preferred estimator)
Digital adherence = actual usage events / prescribed usage events × 100
Persistence       = days from initiation to discontinuation
                    (report % persistent at N months; survival methods)

Value gating: realized outcome ≈ efficacy × g(adherence)
  where g is the dose-response function; below the minimum effective
  dose, g ≈ 0 — cost incurred, benefit forfeited
```

## Halimbawang kinuwenta

Digital CBT para sa insomnia, inireseta bilang 6 na modyul sa 6 na linggo; bisa sa pagsubok na 0.025 QALY sa mga nakatapos ng ≥4 na modyul (ang napatunayang pinakamaliit na mabisang dosis):

```
1,000 prescriptions at £250 → £250,000 payer spend
Module completion: ≥4 modules 38%; 1–3 modules 34%; zero modules 28%

QALYs realized = 1,000 × 0.38 × 0.025 = 9.5
Cost per QALY  = 250,000 / 9.5 ≈ £26,300 — marginal at NICE thresholds

Adherence engineering (reminders redesign, session shortening) lifts
≥4-module completion to 50%: 12.5 QALYs → £20,000/QALY. The product
crossed the funding threshold without touching the therapy content.
```

Sa estilong presyong batay sa pagganap ng 2026, tuwirang gumagalaw ang *kita* sa parehong paglipat — nagiging komersiyal na roadmap ang pag-inhinyero ng adherence.

## Kaugnayan sa software engineering

Dalawang bokabularyo ang nagtatagpo sa iisang konsepto: sinusukat ng software analytics ([activation](../activation-at-uptake/), [stickiness](../mga-sukatan-ng-pakikilahok/), [retention](../pagpapanatili-at-pag-alis/)) at klinikal na parmasya (MPR, PDC, persistence) ang pagkalantad sa interbensiyon — imapa ang mga event ng produkto sa klinikal na bokabularyo at mababasa ng nagbabayad ang dashboard mo. Pag-aari ng inhinyeriya ang mga pingga ng adherence: lohika ng paalala (nagsasanay ng pagbalewala ang bobong arawang ping; hindi ang adaptive na tiyempo), gastos ng sesyon (mas madalang matapos ang 20-minutong modyul kaysa 3×7-minuto), at telemetry ng sagabal na tumutukoy *kung saan* sa protokol tumitigil ang user. Instrumentuhan ang dose-response mula unang araw — kailangan ng pagsusuri ng pinakamaliit na mabisang dosis, na tarangkahan ng buong modelong pang-ekonomiya, ang datos na nag-uugnay ng paggamit sa kinalabasan na produkto lang ang makakokolekta.

## Mga patibong

- **Pagkalito sa MPR/PDC**: lumolobo ang MPR; sabihin kung aling pantantya at gamitin ang PDC sa anumang nakaharap sa nagbabayad.
- **Pagsunod sa sukatan, hindi sa terapiya**: pagbukas na binibilang na dosis (tingnan ang [mga sukatan ng pakikilahok](../mga-sukatan-ng-pakikilahok/)).
- **Target na "mas marami, mas mabuti"** kung saan may hangganan ang dosis ng interbensiyon — tagumpay ang pagtatapos, hindi ang walang hanggang paggamit.
- **Pahayag ng bisa batay sa nakaligtas**: may epekto ng pagpili ang kinalabasan ng mga sumusunod (magkaiba ang mga sumusunod); kailangan ng randomisasyon o maingat na pagsasaayos ang tapat na tantyang sanhi.

## Mga sanggunian

- MPR vs PDC. <https://phslrx.com/medication-adherence-metrics/>
- Yardley L, et al., effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
- DiGA adherence findings, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
