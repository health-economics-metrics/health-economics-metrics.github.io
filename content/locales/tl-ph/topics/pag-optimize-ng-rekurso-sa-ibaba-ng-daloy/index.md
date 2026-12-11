# Pag-optimize ng Rekurso sa Ibaba ng Daloy

Ang pagtitipid ng isang oras para sa senior na practitioner — GP, senior registrar, consultant — ay madalas pumipigil ng pagkaantala sa buong multidisciplinary team (MDT) ng mga nars, klerk, at therapist na naghihintay ng klinikal na pirma. Ang halaga ng pag-alis ng bara sa bottleneck ay ang output ng lahat ng nasa ibaba nito.

## Bakit ito mahalaga

Tumatakbo ang pangangalagang pangkalusugan sa tanikala ng awtorisasyon: naghihintay ng pirma ng consultant ang paglabas, ng review ng MDT ang plano ng gamutan, ng triage ang referral. Kapag naantala ang papel na tagaharang, hindi oras ng isang tao ang gastos — kundi nakatigil o naharang na oras sa bawat umaasang papel, dagdag pa ang oras ng pasyenteng nakabitin (dagdag na [araw-kama](../natipid-na-araw-kama/), mas mahabang [paghihintay sa RTT](../mula-pagsangguni-hanggang-gamutan/)). Ito ang teorya ng limitasyon sa mga klinikal na daanan: ang oras na natipid *sa limitasyon* ay halaga ng marginal na output ng buong sistema; ang oras na natipid sa iba ay malayong mas mababa.

## Ang matematika

```
Value of unblocking = Σ over downstream roles (blocked hours released × unit cost)
                    + pathway throughput gain × value per pathway completion

Contrast: value of the same hour saved at a non-gating role ≈ that role's
capacity value alone (see practitioner-time.md).
```

Tukuyin ang limitasyon sa pamamagitan ng ebidensiya: saan pinakamatagal pumipila ang gawain? Kaninong inbox natutunton ang mga pagkaantala?

## Halimbawang kinuwenta

Kailangan ng review ng consultant tuwing umaga ang mga paglabas sa isang ward. Gumugugol ang consultant ng 90 min/araw sa pagtitipon ng impormasyong nakakalat sa mga sistema; natatapos ang review nang 14:00, at 6 na paglabas/araw ang huli na para sa araw na iyon — bawat isa ay naiiwasan sanang araw-kama.

Binabawasan ng dashboard ng buod sa paglabas (lab, gamot, babala sa iisang tanaw) ang pagtitipon tungo 20 minuto; natatapos ang review nang 11:30:

```
Bed days avoided     = 4 of the 6 late discharges × 365 ≈ 1,460 bed days/year
Downstream unblocking: 2 discharge coordinators + pharmacy + transport
                       previously idle-then-crunched each afternoon —
                       ~3 staff-hours/day of blocked time released ≈ 1,100 hrs/yr
```

Ang sariling 70 minuto ng consultant ang *pinakamaliit* na bahagi ng halaga — iyon ang punto ng sukatang ito. Pahalagahan ang araw-kama ayon sa mekanismo (tingnan ang [natipid na araw-kama](../natipid-na-araw-kama/)) at ang oras ng tauhan bilang kapasidad.

## Kaugnayan sa software engineering

Ito ang code review, pag-apruba ng arkitektura, at inbox ng staff engineer. Kapag limang inhinyero ang naghihintay ng isang araw sa iisang taong makapag-aapruba ng disenyo, limang araw ng inhinyero ang gastos dagdag ang isang araw ng [gastos ng pagkaantala](../gastos-ng-pagkaantala/) sa mismong trabaho — hindi isang oras ng tagasuri. Ang tool na nagpapaikli sa gawain ng tagaharang (mas mahusay na konteksto ng review, awtomatikong paunang tsek, dashboard na tumitipon ng kailangan ng tagaapruba) ay bumibili ng output ng sistema, hindi kaginhawahan ng indibiduwal. Sukatin ang oras ng pagkuha/paghihintay sa limitasyon (tingnan ang [mga sukatan ng daloy](../mga-sukatan-ng-daloy/)) — katumbas ito sa software ng bangin ng paglabas sa 14:00.

## Mga patibong

- **Pag-optimize ng hindi limitasyon**: halos serong halaga sa sistema ang magandang tool para sa papel na walang pumipila sa likod.
- **Paglipat ng limitasyon**: kapag inalis ang bara sa consultant, lumilipat ito (sa botika, sa sasakyan) — imodelo ang *susunod* na limitasyon bago angkinin ang buong dagdag.
- **Pagbibilang ng oras sa ibaba bilang pera**: kapasidad ang pagpapakawala ng naharang na oras, sakop ng karaniwang [pagsubok sa muling pagtatalaga](../pagtitipid-na-naglalabas-ng-pera-at-hindi/).

## Mga sanggunian

- Goldratt EM, *The Goal* (theory of constraints).
- NHS England, NHS productivity. <https://www.england.nhs.uk/long-read/nhs-productivity/>
