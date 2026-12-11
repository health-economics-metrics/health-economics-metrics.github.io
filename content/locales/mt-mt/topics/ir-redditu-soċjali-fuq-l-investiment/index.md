# Ir-Redditu Soċjali fuq l-Investiment (SROI)

L-SROI jestendi [r-ROI](../ir-redditu-fuq-l-investiment/) għal riżultati li s-swieq ma jagħtux prezz — il-benessri, il-konnessjoni soċjali, l-impatt ambjentali — billi jimmonetizzahom bi proxies finanzjarji, għall-partijiet interessati *kollha* affettwati.

## Għaliex huwa importanti

Ħafna minn dak li jipproduċu l-interventi tas-saħħa u tal-komunità qatt ma jmiss linja ta' baġit: inqas solitudni, serħan għal min jieħu ħsieb, gwadanji ta' impjieg, dinjità. L-SROI, immexxi mis-seba' prinċipji ta' Social Value International (involvi lill-partijiet interessati, agħti valur lil dak li jimporta, tippretendix aktar milli suppost, kun trasparenti, ivverifika…), jipproduċi dikjarazzjonijiet bħal "£3.20 ta' valur soċjali għal kull £1 investita". Ir-rekwiżiti tal-valur soċjali fl-akkwist pubbliku tar-Renju Unit jagħmlu evidenza stil SROI kummerċjalment rilevanti: l-offerti għal kuntratti pubbliċi (inkluż tan-NHS) jiksbu punti għal valur soċjali muri.

## Il-matematika

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

Il-fatturi ta' aġġustament huma l-integrità tal-metodu: mingħajrhom, l-SROI hija fantasija b'sinjal ta' munita.

## Eżempju maħdum

App ta' ħbiberija li tgħaqqad adulti anzjani iżolati ma' voluntiera; kost tal-programm £200,000 fis-sena; 1,500 par attiv.

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

Innota li l-proporzjon huwa 96% benessri vvalutat bil-proxy u 4% flus iebsin. Dak huwa SROI leġittimu — iżda jrid jiġi ppreżentat bħala valur soċjali, qatt ma jitħalla jimplika li £1.7M jistgħu jiġu ddepożitati.

## Rabta mal-inġinerija tas-softwer

L-SROI huwa l-qafas onest għal xogħol tal-inġinerija li l-benefiċjarji tiegħu huma barra mit-tim li jħallas: manutenzjoni open-source, titjib tal-aċċessibbiltà, xogħol ta' pjattaforma kkunsmat minn timijiet oħra, investiment fil-komunità tal-iżviluppaturi. Il-mekkaniżmi trasferibbli: identifika l-partijiet interessati kollha, immonetizza bi proxies iddikjarati, u applika skontijiet ta' piż mejjet/attribuzzjoni (dik it-tiswija OSS kienet isseħħ xorta waħda? kemm mill-gwadann huwa xogħlok kontra dak tal-ekosistema?). Id-dixxiplina li *tiskonta l-pretensjonijiet ta' impatt tiegħek stess* hija dak li jisseparaw l-SROI minn numru ta' marketing.

## Nases komuni

- **Xiri tal-proxy**: li tagħżel l-aktar valutazzjoni ġeneruża tal-benessri disponibbli.
- **Taqbeż il-piż mejjet/l-attribuzzjoni** — l-inflazzjoni l-aktar komuni, spiss tirdoppja l-proporzjon.
- **Tqabbil tal-proporzjonijiet bejn studji**: il-proporzjonijiet tal-SROI huma sensittivi għall-metodu; qabbel biss fi ħdan qafas konsistenti.
- **Tippreżenta valur soċjali bħala ffrankar li jista' jiġi ffinanzjat bi flus** lil min iżomm il-baġit.

## Sorsi

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
