# WSJF at CD3

Ang CD3 (Cost of Delay Divided by Duration) at WSJF (Weighted Shortest Job First) ay mga tuntunin ng pagraranggo na nag-iiskedyul ng trabaho ayon sa **densidad ng halaga**: gaanong gastos ng pagkaantala ang naaalis bawat yunit ng kakaunting kapasidad na ginagamit. Sa pinagsasaluhan at takdang kapasidad, ang pinakamataas-na-CD3-muna ang matematikal na pinakamainam na pagkakasunod para mapaliit ang kabuuang gastos ng pagkaantala.

## Bakit ito mahalaga

Problema ng pagrarasyon ang bawat backlog: maraming karapat-dapat na aytem, iisang daluyan. Nilutas ng ekonomiyang pangkalusugan ang parehong problema sa badyet sa kalusugan gamit ang league table ng pagiging sulit — iranggo ang mga interbensiyon ayon sa kalusugang nakukuha bawat libra, pondohan pababa hanggang maubos ang badyet. Magkaparehong lohika ang CD3 para sa kapasidad sa paghahatid: benepisyo bawat yunit ng *limitadong rekurso*, pinondohan ayon sa ranggo. Libreng pera ang tamang pagkakasunod — parehong trabaho, parehong kapasidad, mas mababang kabuuang gastos ng pagkaantala.

## Ang matematika

```
CD3  = Cost of Delay (£/week) / Duration (weeks)      — real units (Black Swan Farming)

WSJF = (user-business value + time criticality + risk reduction/opportunity
        enablement) / job size                         — SAFe's relative-scale proxy,
                                                        modified-Fibonacci scores
```

Mahigpit na mas malakas ang CD3 na may tunay na pera ([gastos ng pagkaantala](../gastos-ng-pagkaantala/)) kaysa sa walang-yunit na puntos ng WSJF — ang WSJF sa CD3 ay gaya ng multi-criteria na pagmamarka sa buong [cost-utility analysis](../cost-utility-analysis/): magagamit kapag di-praktikal isapera, madadaya kapag walang angkla ang mga marka.

## Halimbawang kinuwenta

Tatlong feature, isang koponan:

```
Feature   CoD (£/wk)   Duration   CD3
A         30,000       10 wks     3,000
B         12,000       2 wks      6,000
C         5,000        1 wk       5,000
```

Pagkakasunod ayon sa CD3: B, C, A. Ikumpara ang kabuuang gastos ng pagkaantala laban sa "pinakamalaking CoD muna" (A, B, C):

```
CD3 order  (B,C,A): A waits 3 wks, C waits 2 → 30k×3 + 5k×2  = £100k delay cost
CoD order  (A,B,C): B waits 10, C waits 12   → 12k×10 + 5k×12 = £180k
```

Parehong feature, parehong koponan — pagkakasunod lang ang nakatipid ng £80,000. Ang intuwisyon: nauuna ang maliliit at apurahang aytem dahil mura nilang pinakakawalan ang gastos ng pagkaantala; kaunti ang nawawala sa malaking aytem sa maikling paghihintay.

## Kaugnayan sa software engineering

Para sa portfolio ng software sa kalusugan, sukatin ang CoD sa mga yunit na itinuturo ng repo na ito: QALY/linggo × hangganan + operasyonal na £/linggo, at tuwirang maihahambing ang backlog sa paraan ng pagraranggo ng sistemang pangkalusugan sa lahat ng iba pa nitong binibili. Dalawang tala sa praktika: (1) ang tagal ay *oras sa kalendaryo na inookupa ang limitasyon*, hindi pagsisikap — mas mura kaysa sa itsura ang aytem na 2 linggo ang lumipas pero 2 araw lang ng bottleneck na koponan ang kailangan (tingnan ang [pag-optimize ng rekurso sa ibaba ng daloy](../pag-optimize-ng-rekurso-sa-ibaba-ng-daloy/)); (2) ipinatutupad ng mga ospital ang parehong tuntunin nang pahiwatig kapag inaayos ang listahan ng theatre ayon sa throughput na tinimbang sa pagkaapurahan — CD3 na tinimbang sa kalubhaan ang mga kategorya ng klinikal na prayoridad (tingnan ang [kakulangan sa QALY at severity modifier](../kakulangan-sa-qaly-at-mga-severity-modifier/)).

## Mga patibong

- **Teatro ng marka ng WSJF**: nauuwi sa pinakamaingay ang mga debate sa walang-yunit na Fibonacci; iangkla man lang sa tunay na CoD ang mga nasa tuktok ng backlog.
- **Pandaraya sa tagal**: paghahati ng aytem para pataasin ang ranggo sa CD3 — ayos kung may sariling halaga ang bawat hati, panloloko kung wala.
- **Pagbalewala sa profile ng pagkaapurahan**: sinisira ng hugis-deadline na CoD (petsa ng regulasyon) ang palagay na pare-parehong rate; iiskedyul ang mga iyon ayon sa posibilidad ng petsa, saka i-CD3 ang iba.
- **Walang tigil na muling pagraranggo**: para sa pasya ng pagkakasunod sa panahon ng pangako ang CD3, hindi para sa araw-araw na pagbabago ng ginagawa na (tingnan ang [mga sukatan ng daloy](../mga-sukatan-ng-daloy/) tungkol sa WIP).

## Mga sanggunian

- Black Swan Farming, CD3 and WSJF. <https://blackswanfarming.com/wsjf-weighted-shortest-job-first/>
- SAFe, WSJF. <https://framework.scaledagile.com/wsjf>
- Reinertsen DG, *The Principles of Product Development Flow*.
