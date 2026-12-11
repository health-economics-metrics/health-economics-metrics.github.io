# Kabuuang Gastos ng Pagmamay-ari (TCO)

Ang TCO ay buong gastos ng isang sistema sa buong buhay nito: pagbili o pagbuo, integrasyon, operasyon, pagpapanatili, suporta, pagsasanay, at pagreretiro. Ang di-komportableng batayan: **50–80% ng TCO ng software ang pagpapanatili** — mga tatlong-kapat ng panghabambuhay na gastos ay dumarating *pagkatapos* ng paglulunsad.

## Bakit ito mahalaga

Matagal nang natutunan ng health technology assessment na hindi gastos ang presyo ng gamot — kabilang sa modelo ang pagbibigay, pagsubaybay, at pamamahala ng side effect. Inuulit ng mga business case ng software na gastos lang sa pagbuo/lisensiya ang binibilang ang pagkakamali ng payak na presyo ng gamot, at sistematikong minamaliit ang panig ng gastos ng bawat [ICER](../incremental-cost-effectiveness-ratio/) at [epekto sa badyet](../pagsusuri-ng-epekto-sa-badyet/) na pinakakain nila. Sa pagbili ng NHS, ang disiplina ng TCO ang nagpapatapat sa pahayag ng pagiging sulit ng digital na produkto — at dito natatalo ang mga mukhang mura.

## Ang matematika

```
TCO = initial cost (build/licence + integration + data migration + training)
    + Σ_t [operations + maintenance + support + infrastructure + upgrades
           + compliance/assurance]_t / (1 + r)^t
    + decommissioning cost (exit, data extraction, parallel running)

Horizon: 3–5 years commercial, system-lifetime for clinical infrastructure
r: 3.5% public sector (Green Book), 8–12% commercial
Benchmarks: annual maintenance ≈ 15–20% of build cost; ~78% of lifetime
TCO post-launch; ignore decommissioning and vendor lock-in prices itself.
```

## Halimbawang kinuwenta

Dalawang opsiyon para sa sistema ng e-observations, 5-taong saklaw:

```
                        Vendor SaaS     In-house build
Year 0 (licence/build)  £250,000        £900,000
Integration + training  £180,000        £150,000
Annual run (yrs 1–5)    £120,000/yr     £190,000/yr  (hosting + 1.5 FTE maint.)
Exit/decommission       £60,000         £30,000

Undiscounted TCO        £1,090,000      £2,030,000
```

44% lang ng tunay na TCO ang tantya ng inhinyeriya para sa opsiyong buuin (£900k) — at karaniwang lumalampas nang 30–40% ang mismong tantya ng pagbuo (tingnan ang [gumawa o bumili](../gumawa-o-bumili/)). Maliban kung malaki ang pagkakaiba ng *kinalabasan* ng panloob na opsiyon, lumalapat ang lohika ng [pagpapaliit ng gastos](../pagsusuri-ng-pagpapaliit-ng-gastos/) at panalo ang SaaS nang ~£940k.

## Kaugnayan sa software engineering

Binabalewala ng mga inhinyero ang sariling datos ng pagpapanatili ng larangan kapag itinataguyod ang pagbuo: ang tuntuning 15–20% ng gastos ng pagbuo bawat taon sa pagpapanatili ay nangangahulugang tahimik na itinatali ng bawat £1M na sistema ang £150–200k/taon ng kapasidad sa hinaharap — pananagutang kabilang sa parehong balanse sa isip ng [utang na teknikal](../utang-na-teknikal/). TCO rin ang panig ng gastos ng bawat sukatan sa repo na ito: gastos bawat deployment, [ekonomiya ng yunit sa cloud](../ekonomiya-ng-yunit-sa-cloud/), at ang disiplina sa denominator na ipinipilit ng HTA sa mga sponsor ng gamot. Kapag hinamon ang presyo ng produkto mo, ang paghahambing ng TCO na kasama ang tunay na gastos sa pagpapatakbo ng kasalukuyang gamit ang karaniwang pinakamalakas na muling pagbabalangkas. Ang maraming-taong bilang ng TCO sa itaas ay suma ng maraming linya ng gastos sa paglipas ng panahon — tingnan ang [pag-roll up ng gastos na ligtas sa pera](../pag-roll-up-ng-gastos-na-ligtas-sa-pera/) kung bakit dapat eksaktong decimal at hindi floating point ang sumang iyon kapag kailangang magtugma hanggang sentimo, at ang [eksaktong paglalaan ng gastos hanggang sentimo](../eksaktong-paglalaan-ng-gastos-hanggang-sentimo/) para sa paghahati ng kabuuang TCO sa mga cost centre nang walang nawawalang barya.

## Mga patibong

- **Pag-angkla sa gastos ng paglulunsad**: paghahambing sa gastos ng taon 0 gayong bumabaligtad ang ranggo pagsapit ng ikatlong taon.
- **Palasiya ng libreng panloob na paggawa**: sero ang gastos ng panloob na pagpapanatili dahil "bayad na ang koponan" — tingnan ang [gastos sa pagkakataong nawala](../gastos-sa-pagkakataong-nawala/).
- **Pagbalewala sa gastos ng pag-alis**: paglabas ng datos, pagtatapos ng kontrata, at magkasabay na pagpapatakbo ang nagpapamahal sa "murang" SaaS.
- **Paglabag sa iisang saklaw**: paghahambing ng 3-taong TCO ng SaaS sa 10-taong amortisasyon ng pagbuo (tingnan ang [saklaw ng panahon](../saklaw-ng-panahon/)).

## Mga sanggunian

- IBM, total cost of ownership. <https://www.ibm.com/think/topics/total-cost-of-ownership>
- Software maintenance cost benchmarks. <https://pegotec.net/software-maintenance-cost-percentage-2026-industry-benchmarks/>
