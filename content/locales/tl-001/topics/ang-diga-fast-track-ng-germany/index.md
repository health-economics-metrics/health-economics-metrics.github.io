# Ang DiGA Fast-Track ng Germany

Ang DiGA (Digitale Gesundheitsanwendungen) ay statutory na daanan ng Germany para sa "app na may reseta" — ang unang pambansang sistema sa mundo kung saan nagrereseta ang doktor ng aprobadong health app at obligadong bayaran ng statutory insurance. Ito ang nangungunang buhay na eksperimento sa pagbabayad para sa digital therapeutic sa pambansang antas.

## Bakit ito mahalaga

Sinagot ng DiGA ang tanong ng bawat kompanya ng digital health — "sino ba talaga ang magbabayad?" — sa pamamagitan ng batas (ang DVG, 2019). Kapansin-pansin ang disenyo:

- **Mabilis na pasya**: dapat magpasya ang BfArM (regulator) sa loob ng 3 buwan.
- **Pansamantalang paglilista**: maaaring maglista ang app nang 12 buwan *habang bumubuo pa ng ebidensiya* — kumikita habang tumatakbo ang mapagpasyang pag-aaral.
- **Deadline ng ebidensiya**: patunayan ang "positibong epekto sa pangangalaga" (benepisyong medikal, o pagpapahusay sa istruktura/pamamaraan na mahalaga sa pasyente) sa paghahambing na pag-aaral — karaniwang RCT — kung hindi, aalisin sa listahan. Halos kalahati ng pansamantalang lista ang hindi nakapagpapatuloy.
- **Presyo**: malayang itinatakda ng tagagawa ang presyo sa unang taon; saka nakikipagnegosasyon sa pederasyon ng mga tagaseguro. Mga €500 ang median na panimulang presyong 3 buwan; darating mula 2026 ang mga elementong presyong batay sa pagganap.

Pagsusuri sa katotohanan ng pamilihan (pananaliksik hanggang dulo ng 2024): ~68 app ang nakalista, &gt;1M ang naipong reseta, ~81% ng reseta ang na-activate, ~€234M ang naipong gastos ng tagaseguro — tunay na pamilihan, pero katamtaman kumpara sa ingay, at nananatiling kahinaan ang pagsunod pagkatapos ng activation.

## Ang matematika

Ang komersiyal na modelong pinatatakbo ng bawat tagapagtatag ng DiGA:

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## Halimbawang kinuwenta

Pansamantalang inilista ang app sa pamamahala ng depresyon sa €450/quarter:

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

Pinopondohan ng pansamantalang taon ang pagbuo ng ebidensiya — ang pangunahing inobasyon ng daanan. Ihambing sa tradisyonal na pagkakasunod (ebidensiya muna, kita makalipas ang mga taon), na gumugutom sa mismong mga produktong gustong umiral ng DiGA.

## Kaugnayan sa software engineering

Ang huwaran ng DiGA — **pansamantalang paggamit na may sukatang itinakda nang maaga at awtomatikong pagtatapos** — ay tuwirang makokopya sa pamamahala ng tool sa inhinyeriya: ipadala ang tool sa mga user sa production nang 12 buwan, itakda nang maaga ang sukatan (nasukat na natipid na oras, nabawasang insidente), kusang mag-expire maliban kung lumabas ang ebidensiya. Nilulutas nito ang kabalintunaan ng pilot (ang tool na kailangan ng lawak para mapatunayan ang halaga ay hindi kailanman nabibigyan ng lawak) nang hindi nagbibigay ng permanenteng puwesto sa di-napatunayang teknolohiya. May aral din sa produkto ang datos na 81% activation/mababang pagsunod: nakakakuha ng install ang reseta (o utos ng pamunuan); kalidad ng produkto lang ang nagdudulot ng tuluy-tuloy na paggamit — tingnan ang [pagsunod at pagpapatuloy](../pagsunod-at-pagpapatuloy/).

## Mga patibong

- **Pagtrato sa paglilista bilang finish line** — kailangan ng reseta ang tiwala ng nagrereseta; maraming nakalistang DiGA ang halos walang dami.
- **Kulang sa lakas ang mapagpasyang pag-aaral** para makatipid sa taon ng kita — ang huwad na pagtitipid na nagpapaliwanag sa malaking bahagi ng 50% na pagkabigo.
- **Paglipat ng modelo nang walang nagbabayad**: gumagana ang DiGA dahil statutory ang reimbursement; pilot lang ang kopyang walang sapilitang bayad.

## Mga sanggunian

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
