# Balik sa Puhunan sa AI

Ang ROI ng AI ay ang nasukat na balik sa P&amp;L na maiuugnay sa mga inisyatiba ng AI. Ang nakapagpapahinahong batayan: natuklasan ng pananaliksik ng MIT na "GenAI Divide" noong 2025 na sa kabila ng $30–40B na puhunan ng enterprise sa GenAI, **~95% ng pilot ang walang nasukat na balik sa P&amp;L** — at may natutukoy na mga gawi ang 5% na nagtagumpay.

## Bakit ito mahalaga

May pangalan ang sistemang pangkalusugan sa huwaran ng pilot ng AI: **pilotitis** — ang libingan ng NHS ng magagandang app na walang hanggang pina-pilot at hindi kailanman pinalalawak. Malinis na tumutugma ang natuklasan ng MIT sa alam na ng health technology assessment: kailangan ng pahayag ng halaga ang endpoint na itinakda nang maaga, ng attribution ang pinaghahambingan, at hindi linya ng benepisyo ang "pakiramdam ng lahat nakakatulong." Nakatuon ang matagumpay na minorya sa datos ng MIT sa awtomasyong back-office na may masusubaybayang baseline ng gastos, at **nagtagumpay nang ~67% ng pagkakataon ang biniling tool laban sa mga ikatlo niyon ng sariling gawa** — mga batayang nararapat sa bawat kaso ng puhunan sa AI (tingnan ang [gumawa o bumili](../gumawa-o-bumili/)).

## Ang matematika

```
AI ROI = (attributable benefit − total AI cost) / total AI cost

Total AI cost = licences/inference (see inference-unit-economics.md)
              + integration + data readiness + evaluation
              + workflow redesign + governance/assurance
              (the licence is typically the minority of the denominator)

Attributable benefit: measured against a baseline or control, classed
cash / capacity / quality per cash-releasing-vs-non-cash-releasing.md
```

## Halimbawang kinuwenta

Nag-deploy ng AI ang isang grupo ng ospital sa dalawang gamit:

```
Use case A — clinical-letter drafting (back office, trackable):
  baseline: outsourced transcription £380k/yr
  after:    transcription contract cancelled; clinician review time +£60k
  AI cost:  £120k/yr all-in
  ROI = (380k − 60k − 120k) / 120k ≈ 167% — cash-releasing, auditable ✓

Use case B — "AI copilot for clinicians" (broad, untracked):
  benefit claim: "saves time across 4,000 staff" — no baseline captured
  measured P&L effect: none demonstrable
  → the 95% bucket, regardless of whether it actually helps
```

Hindi kalidad ng AI ang pagkakaiba — kung may **baseline, may-ari, at linya ng badyet** ang benepisyo ([pagsasakatuparan ng benepisyo](../pagsasakatuparan-ng-benepisyo/)).

## Kaugnayan sa software engineering

Ang playbook na hugis-HTA para sa puhunan sa AI: **isayugto ang ebidensiya gaya ng [mga antas ng NICE ESF](../nice-evidence-standards-framework/)** — ebidensiyang antas-demo para sa mababang panganib na tool, kontroladong pilot bago gumastos sa buong organisasyon, na may mga gate ng pagpapakalat na itinakda nang maaga (ang huwarang pansamantalang-listing-na-may-deadline ng [DiGA](../ang-diga-fast-track-ng-germany/)); **bilangin ang naiwasang gastos gaya ng pagbilang ng ekonomiyang pangkalusugan sa naiwasang demand** — tunay lang kapag gumalaw ang tiyak na linya ng badyet; at **presyuhan ang mismong pilot gamit ang [EVPI](../inaasahang-halaga-ng-perpektong-impormasyon/)** — £0 ang halaga ng pilot na hindi makapagbabago sa pasya ng pagpapakalat. Para sa bahagi ng developer tool, tingnan ang [produktibidad ng developer sa AI](../produktibidad-ng-developer-sa-ai/).

## Mga patibong

- **Pagkalat ng benepisyo**: di-masusukat ayon sa pagkakabuo ang halagang nakakalat nang manipis sa libo-libong user; pumili ng gamit na may nakatuon at masusubaybayang baseline.
- **Lisensiya lang ang gastos**: karaniwang nangingibabaw sa tunay na denominator ang integrasyon, ebalwasyon, at muling disenyo ng daloy.
- **Pagnanakaw ng attribution**: inaangkin ng AI na ipinakalat kasabay ng muling disenyo ng proseso ang buong pagkakaiba.
- **Pagpapalala ng nalubog na pilot**: pagpapalawig ng bigong pilot dahil pag-amin ng pagkabigo ang paghinto — dapat pinagkasunduan nang maaga ang petsa ng pagtatapos.

## Mga sanggunian

- MIT Project NANDA "GenAI Divide" coverage. <https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/>
- MIT GenAI ROI findings summary. <https://blueflame.ai/blog/achieving-ai-roi-key-findings-from-mits-genai-report>
- MIT Technology Review, finding ROI on AI. <https://www.technologyreview.com/2025/10/28/1126693/finding-return-on-ai-investments-across-industries/>
