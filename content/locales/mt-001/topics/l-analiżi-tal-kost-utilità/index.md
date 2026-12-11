# L-Analiżi tal-Kost-Utilità (CUA)

Is-CUA hija analiżi tal-kosteffettività b'**riżultat ġeneriku peżat skont il-preferenzi** — kważi dejjem il-[QALY](../is-sena-ta-ħajja-aġġustata-skont-il-kwalità/) (jew [DALY](../is-sena-ta-ħajja-aġġustata-skont-id-diżabilità/) evitata). Peress li l-unità tar-riżultat hija universali, is-CUA tista' tqabbel interventi f'mard kompletament differenti.

## Għaliex huwa importanti

Servizz tas-saħħa nazzjonali jrid jagħżel bejn mediċina tal-kanċer, app tas-saħħa mentali u robot tal-kirurġija minn baġit wieħed. L-unitajiet naturali ma jistgħux iqabbluhom; il-QALYs jistgħu. Is-CUA għalhekk hija l-metodu tal-każ ta' referenza f'NICE u fil-biċċa l-kbira tal-korpi HTA: l-output tagħha — kost għal kull QALY, ġudikat kontra [limitu](../il-limiti-tar-rieda-li-tħallas/) — huwa l-eqreb ħaġa li l-politika tas-saħħa għandha għal rata tal-kambju universali. Jekk trid li s-softwer tiegħek jiġi ffinanzjat *minflok xi ħaġa oħra*, is-CUA hija l-arena.

## Il-matematika

```
ICUR = ΔCost / ΔQALYs      (the ICER with QALYs as the effect unit)

ΔQALYs = Σ (duration_i × utility_i)_new − Σ (duration_i × utility_i)_old
```

Utilitajiet minn strumenti vvalidati ([EQ-5D](../eq-5d/)); kostijiet u QALYs it-tnejn [diskontati](../id-diskontar-u-l-preferenza-taż-żmien/) b'3.5% (każ ta' referenza ta' NICE); inċertezza permezz ta' [PSA](../l-analiżi-probabilistika-tas-sensittività/).

## Eżempju maħdum

App tas-CBT għal ansjetà moderata kontra lista ta' stennija għal terapija wiċċ imb wiċċ, għal kull pazjent:

```
Costs:  app licence + support        £250
        therapy displaced            −£680   (40% of users no longer need it)
        ΔC = 250 − 680 = −£430 (saves money)

QALYs:  6 months at utility 0.76 instead of 0.68 while waiting
        ΔE = 0.5 × (0.76 − 0.68) = +0.04 QALYs
```

ΔC &lt; 0 u ΔE &gt; 0: l-app **tiddomina** — aħjar u irħas, m'hemmx bżonn ta' proporzjon. Li kieku s-suppożizzjoni ta' sostituzzjoni tat-terapija kienet biss 10%, ΔC = 250 − 170 = +£80, u ICUR = 80 / 0.04 = **£2,000/QALY** — xorta ferm taħt £20,000. Il-każ jibqa' sod anke meta s-suppożizzjoni ewlenija titnaqqas drastikament: hekk jidher CUA robust (u d-[dijagramma tat-tornado](../l-analiżi-tas-sensittività/) tipprova dan).

## Rabta mal-inġinerija tas-softwer

L-idea profonda tas-CUA — *unità waħda komposta, peżata skont il-preferenzi, biex tqabbel affarijiet mhux simili* — hija l-mudell biex tqabbel investimenti ta' inġinerija mhux simili (sigurtà kontra esperjenza tal-iżviluppatur kontra affidabbiltà). L-għażliet onesti huma jew unità komposta difensibbli (rari) jew [tabella tal-kost-konsegwenza](../l-analiżi-tal-kost-konsegwenza/) espliċita (is-soltu). Dak li s-CUA twissi kontrih huwa l-kompost falz: "punteġġ tal-impatt" peżat li l-piżijiet tiegħu ġew irranġati wara l-fatt biex l-għażla preferuta tirbaħ. L-ekonomija tas-saħħa qattgħet għexieren ta' snin tistandardizza l-kisba tal-utilità preċiżament sabiex il-piżijiet jiġu qabel it-tqabbil.

## Nases komuni

- **Gwadanji ta' utilità taħt is-sensittività tal-istrument** (ara d-differenza klinikament importanti minima f'[ir-riżultati rrappurtati mill-pazjent](../ir-riżultati-rrappurtati-mill-pazjent/)) — ΔE ċkejken ħafna multiplikat b'popolazzjonijiet kbar huwa trick klassiku ta' ħasil.
- **Tneħħija nieqsa tal-kura komparatriċi** — l-akbar terminu ta' kost għal prodotti diġitali spiss huwa dak li jissostitwixxu.
- **Immappjar ta' punteġġi mhux ta' preferenza għal utilitajiet** bi crosswalks mhux ivvalidati.

## Sorsi

- York Health Economics Consortium glossary: cost-utility analysis. <https://yhec.co.uk/glossary/cost-utility-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
