# Produktibidad ng Developer sa AI

Mga sukatan sa talagang ginagawa ng tulong ng AI sa pag-code sa output ng inhinyeriya: rate ng pagtanggap ng mungkahi, bilis sa kontroladong pag-aaral, dami ng PR, at pananatili ng code. Talagang nagsasalungatan ang batayang ebidensiya — kaya perpektong case study ito sa pagkakaiba ng efficacy at effectiveness na itinayo ang ekonomiyang pangkalusugan para hawakan.

## Bakit ito mahalaga

Magkasalungat ang direksiyon ng dalawang pinakamadalas banggiting kontroladong pag-aaral:

- **Peng et al. 2023 (RCT ng GitHub Copilot)**: natapos ng mga developer ang bagong gawaing HTTP server nang **55.8% na mas mabilis** sa Copilot (1h11m laban sa 2h41m, n=95).
- **RCT ng METR 2025**: **19% na mas mabagal** sa AI tool ng unang bahagi ng 2025 ang mga bihasang open-source developer na nagtatrabaho sa *sarili nilang hinog na repositoryo* (16 dev, 246 gawain) — habang *naniniwalang* 20% silang mas mabilis.

Parehong mahusay ang dalawang pag-aaral. Ang salungatan ang natuklasan: hindi nalilipat sa bisa sa hinog na codebase ang bisa sa bagong gawain, at hindi mapapalitan ng *inaakalang* benepisyo ang nasukat. May pangalan ang medisina sa dalawang penomeno (explanatory laban sa pragmatic na pagsubok; problemang placebo) at makinarya sa pagharap sa mga ito.

## Ang matematika

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## Halimbawang kinuwenta

Nag-pilot ang organisasyong may 500 developer ng assistant na may tamang control (magkatugmang koponan, 3 buwan, sukatang itinakda nang maaga):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

Ang 3× na agwat ng inakala at nasukat ay ang natuklasan ng METR na gumagana sa totoong mundo; trinitriple sana ng pagbabadyet batay sa sariling ulat ang linya ng benepisyo.

## Kaugnayan sa software engineering

Mga angkat mula sa ekonomiyang pangkalusugan para sa sinumang nag-eebalweyt ng AI tool: magpatakbo ng **pragmatic na pagsubok** (iyong codebase, iyong mga inhinyero, tunay na ticket — hindi demo ng vendor); ituring ang **rate ng pagtanggap bilang proxy, hindi kinalabasan** (ito ang [PPV](../ebalwasyon-ng-klinikal-na-ai/) ng mungkahi sa pananaw ng developer — labis na pagtuklas ang mataas na pagtanggap na may mababang pananatili); ipares ang bawat dagdag na throughput sa **tsek ng katatagan** (DORA 2025: itinataas ng AI ang throughput, sinasaktan ang katatagan — kailangan ng interbensiyong may side effect ang pagsusuri ng netong benepisyo, ayon sa [mga sukatang DORA](../mga-sukatang-dora/)); at uriin nang tapat ang benepisyo bilang kapasidad ([naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/)).

## Mga patibong

- **Paglipat ng pag-aaral ng vendor**: bilang ng RCT sa bagong gawain na inilapat sa lumang codebase — ang mismong pagkakamaling inilantad ng pag-aaral ng METR.
- **Sariling ulat bilang pagsukat**: ang 20 porsiyentong puntong agwat ng pananaw ang pinakamalaking kilalang pagkiling sa panitikang ito.
- **Pagpapalobo ng aktibidad**: Activity ang mas maraming PR at code, hindi kinalabasan ([SPACE](../space-at-devex/)); ipares sa paggawa-muli at CFR.
- **Pagbalewala sa kurba ng pagkatuto**: nahuhuli ng sukat sa ikalawang linggo ang epekto ng pagkabago sa alinmang direksiyon; sumukat sa tuluy-tuloy na kalagayan ([saklaw ng panahon](../saklaw-ng-panahon/)).

## Mga sanggunian

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
