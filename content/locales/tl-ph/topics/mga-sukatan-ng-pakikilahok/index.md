# Mga Sukatan ng Pakikilahok

Sinusukat ng mga sukatan ng pakikilahok (engagement) kung gaano talaga ginagamit ng tao ang health app: stickiness ng DAU/MAU, dalas at tagal ng sesyon, paggamit ng feature. Sa digital health, hindi palamuti ang pakikilahok — ito ang **dosis**: ang pagkalantad na dapat daanan ng anumang klinikal na epekto.

## Bakit ito mahalaga

Walang napagagaling ang gamot na nananatili sa bote; parehong pagkabigo ang app na di-na-install o di-nabubuksan. Pinararami sa pakikilahok ang bawat pahayag ng ekonomiyang pangkalusugan para sa consumer health product — sinukat ang bisa sa pagsubok sa tiyak na antas ng paggamit, at lumalaki ang halaga sa totoong mundo ayon sa lapit ng paggamit sa antas na iyon. Karaniwang batayan: itinuturing na **malusog ang DAU/MAU na mga 20%** sa mobile app sa pangkalahatan, pambihira ang &gt;25%; madalas mas mababa ang health app.

## Ang matematika

```
Stickiness (DAU/MAU) = daily active users / monthly active users × 100
Session metrics      = sessions/user/period; avg duration = total time / sessions
Feature engagement   = users performing key action / active users

Dose-response framing (the health-economics upgrade):
  realized effect ≈ trial effect × f(actual usage / trial usage)
  where f comes from dose-response analysis — see the "effective
  engagement" concept in adherence-and-persistence.md: enough usage
  to achieve the intended outcome, which may be modest and finite
```

## Halimbawang kinuwenta

Ipinakita ng mapagpasyang pag-aaral ng app sa presyon ng dugo ang 6 mmHg na pagbaba ng systolic sa mga user na naglo-log ng ≥4 na basa/linggo. Sa deployment sa 50,000 rehistradong user:

```
MAU 20,000 (40%); of those, logging ≥4×/week: 7,000
Effective-dose users = 7,000 / 50,000 = 14% of the registered base

Population-level effect ≈ trial effect delivered to 14%, not 100%:
any economic model quoting "50,000 users × 6 mmHg" overstates ~7×.
Honest model: 7,000 × full effect + partial credit (from dose-response
data, if any) for the 13,000 sub-threshold users.
```

Ang pagpaparaming ito — sa funnel ng pakikilahok tungo sa mabisang dosis — ang pinakakaraniwang lugar kung saan lumolobo ang ekonomiya ng digital health.

## Kaugnayan sa software engineering

Pag-aari ng mga inhinyero ang funnel ng pakikilahok, kaya sila ang may-ari ng *klinikal* na variable: gumagalaw sa naihahatid na dosis ang sagabal sa onboarding, estratehiya ng notipikasyon, oras ng pag-load, at katatagan kapag offline. Dalawang implikasyon sa disenyo: instrumentuhan ang **klinikal na makahulugang aksiyon** (basang na-log, natapos na aralin), hindi ang pagbukas — panloloko sa dosis ang DAU na itinayo sa sesyong tumalbog mula notipikasyon; at tratuhin ang target ng pakikilahok bilang target ng *kasapatan*, hindi pagpapalaki — ang app na nakakamit ang kinalabasan sa 5 minuto/linggo at tumatabi ay klinikal na perpekto at "mahina" sa sukatan (tingnan ang mabisang pakikilahok sa [pagsunod at pagpapatuloy](../pagsunod-at-pagpapatuloy/)). Pahalagahan ang gawaing pakikilahok mismo sa modelo ng epekto sa populasyon sa itaas: nasusukat na linya ng QALY ang 2-puntong dagdag sa bahaging nasa mabisang dosis.

## Mga patibong

- **Pakikilahok bilang kinalabasan**: paraan ang paggamit; ang kinalabasan ay ang [PROM](../mga-kinalabasang-iniulat-ng-pasyente/) o klinikal na endpoint.
- **Average sa paggamit na dalawang rurok**: nahahati ang populasyon ng health app sa tapat na user at mga multo; walang inilalarawan ang mean — i-cohort.
- **Dosis na pinalobo ng dark pattern**: itinataas ng streak at notipikasyong pang-konsensiya ang sukatan at maaaring makapinsala sa mga balisang populasyong pinaglilingkuran; may klinikal na etika ang klinikal na produkto.
- **Pinagmulan ng batayan ng vendor**: karamihan ng nailathalang batayan ay mula sa analytics vendor, hindi peer review; i-calibrate laban sa sarili mong pagsubok.

## Mga sanggunian

- App engagement benchmarks. <https://getstream.io/blog/app-retention-guide/>
- Health app KPI guides. <https://www.darly.solutions/blog/key-metrics-for-health-apps-success-a-guide-to-kpis-and-outcomes>
- Yardley L, et al. on effective engagement. <https://pmc.ncbi.nlm.nih.gov/articles/PMC8726056/>
