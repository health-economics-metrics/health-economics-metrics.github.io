# L-Ekonomija tal-Iscreening

L-ekonomija tal-iscreening tiggverna l-valur li tittestja popolazzjonijiet mingħajr sintomi. Il-fatt matematiku ewlieni: **b'prevalenza baxxa tal-marda, anke testijiet eċċellenti jiġġeneraw l-aktar pożittivi foloz** — u l-kost aktar 'l isfel li tiġri warajhom jista' jegħleb il-benefiċċju tas-sejbiet veri.

## Għaliex huwa importanti

Mill-1968, il-kriterji ta' Wilson–Jungner tad-WHO stabbilixxew il-livell għall-iscreening tal-popolazzjoni: il-kundizzjoni trid tkun importanti, it-test aċċettabbli u preċiż, irid jeżisti trattament effettiv, u l-ekonomija trid taħdem. Il-UK National Screening Committee japplika analiżi formali tal-kosteffettività qabel japprova kwalunkwe programm nazzjonali — u jirrifjuta l-biċċa l-kbira tal-proposti. Kull preżentazzjoni "l-AI se tiskrinja lil kulħadd għal kollox" tiltaqa' ma' dan il-makkinarju, u normalment titlef quddiem l-aritmetika hawn taħt.

## Il-matematika

Il-valur predittiv pożittiv (PPV) — il-probabbiltà li riżultat pożittiv huwa reali — jikkrolla bi prevalenza baxxa:

```
PPV = (sens × prev) / [sens × prev + (1 − spec) × (1 − prev)]

Example: sensitivity 90%, specificity 95%, prevalence 0.5%:
PPV = (0.9 × 0.005) / (0.9 × 0.005 + 0.05 × 0.995)
    = 0.0045 / (0.0045 + 0.04975) ≈ 8.3%
```

Ħdax minn tnax-il pożittiv huma foloz. L-ekonomija sħiħa tal-programm:

```
Cost per true case found = (screening cost + workup cost × all positives) / true positives
Then: is finding a case worth that? (earlier-intervention value per case,
      minus overdiagnosis harm — cases found that would never have mattered)
```

## Eżempju maħdum

Screening tar-retina bl-AI għal kundizzjoni rari, 100,000 persuna, prevalenza 0.5%, sens 90%, spec 95%, scan £15, investigazzjoni ta' konferma £400:

```
True positives:  100,000 × 0.005 × 0.90 = 450
False positives: 100,000 × 0.995 × 0.05 = 4,975
Cost = 100,000 × 15 + (450 + 4,975) × 400 = 1.5M + 2.17M = £3.67M
Cost per true case ≈ £8,156
```

Jekk it-trattament bikri jiffranka £20,000 + 1 QALY għal kull każ, il-programm jgħaddi faċilment. Għolli l-ispeċifiċità għal 99% (inqas allarmi foloz): il-kost tal-investigazzjoni jinżel għal (450 + 995) × 400 = £0.58M, total £2.08M, kost għal kull każ ≈ **£4,622** — l-ispeċifiċità, mhux is-sensittività, hija fejn tintrebaħ l-ekonomija tal-iscreening bi prevalenza baxxa.

## Rabta mal-inġinerija tas-softwer

L-analiżi statika, l-iscanning tas-sigurtà u s-sejbien ta' anomaliji huma programmi ta' screening fuq bażijiet ta' kodiċi u telemetrija, bi prevalenza ta' difett veru spiss ferm taħt 1% għal kull opportunità ta' allarm. L-istess matematika tispjega l-għejja tal-allarmi: scanner speċifiku b'95% fuq kodiċi bi prevalenza baxxa jegħreq lit-timijiet f'pożittivi foloz, u kull pożittiv falz jiswa attenzjoni u jnawwar il-fiduċja sakemm allarmi reali jiġu injorati (it-terminu kliniku huwa *ħsara tal-iscreening*; it-terminu tal-inġinerija huwa *tnemnim tal-pager*). Ir-rimedji jitrasferixxu mis-saħħa: għolli l-ispeċifiċità qabel is-sensittività, skrinja subpopolazzjonijiet bi prevalenza ogħla (immirar ibbażat fuq ir-riskju ↔ scanning tal-kodiċi mibdul biss), u għodd il-kost tat-triaġġ fl-ekonomija tal-għodda — ara [NNT](../in-numru-meħtieġ-biex-jiġu-ttrattati/) u [l-evalwazzjoni tal-AI klinika](../l-evalwazzjoni-tal-ai-klinika/). Biex tkejjel programm sħiħ ta' screening minflok test wieħed, ara [in-numru meħtieġ biex jiġu skrinjati](../in-numru-meħtieġ-biex-jiġu-skrinjati/) — kemm persuni jridu jgħaddu mill-mogħdija sħiħa ta' screening u trattament biex tipprevjeni riżultat wieħed.

## Nases komuni

- **Tikkwota sensittività/speċifiċità mingħajr prevalenza** — preċiżjoni mingħajr PPV hija marketing.
- **Tinjora d-dijanjosi żejda**: li ssib "marda" indolenti li qatt ma kienet se tagħmel ħsara tqajjem kostijiet u ħsara reali ta' trattament.
- **Preġudizzju tal-lead time**: sejbien aktar bikri mingħajr riżultati mibdula jonfoħ is-sopravivenza apparenti — ara [intervent aktar kmieni](../intervent-aktar-kmieni/).

## Sorsi

- Wilson JMG, Jungner G. "Principles and practice of screening for disease." WHO 1968. <https://apps.who.int/iris/handle/10665/37650>
- UK National Screening Committee. <https://www.gov.uk/government/groups/uk-national-screening-committee-uk-nsc>
