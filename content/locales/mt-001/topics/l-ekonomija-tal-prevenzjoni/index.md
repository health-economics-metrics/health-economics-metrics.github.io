# L-Ekonomija tal-Prevenzjoni

L-ekonomija tal-intervent qabel il-marda sseħħ jew tipprogressa. Is-sejba ewlenija hija kontrointuwittiva: **il-biċċa l-kbira tal-prevenzjoni ma tiffrankax flus** — tixtri saħħa bi prezz tajjeb. L-analiżi importanti ta' Cohen, Neumann u Weinstein fin-NEJM sabet li anqas minn 20% tal-interventi preventivi huma netti ffrankar ta' kostijiet; il-bqija huma fl-aħjar każ kosteffettivi.

## Għaliex huwa importanti

"Il-prevenzjoni tiffranka l-flus" hija l-aktar pretensjoni falza ripetuta fil-politika tas-saħħa, u l-każijiet ta' negozju mibnija fuqha jiġu mfarrka mill-ekonomisti tas-saħħa. L-istruttura onesta: il-prevenzjoni tiswa flus issa (screening ta' popolazzjonijiet sħaħ, trattament ta' fatturi ta' riskju f'nies li qatt ma kienu se jimirdu) u tirritorna saħħa aktar tard — normalment b'kost *tajjeb* għal kull QALY, kultant bi ffrankar, xi drabi bi prezz terribbli. Li tkun taf f'liema reġim tinsab hija l-analiżi. Id-distinzjoni hija kummerċjalment importanti: prodott tal-prevenzjoni mibjugħ bħala "jiffranka l-flus tan-NHS" jistieden verifika li se jfalli; mibjugħ bħala "jixtri QALYs b'£4,000" jista' jirbaħ fuq l-istess fatti. Ara [l-intervent aktar kmieni](../intervent-aktar-kmieni/) għall-verżjoni fi ħdan il-mogħdija. Qabel tikkalkula l-kost ta' programm ta' prevenzjoni, [il-frazzjoni attribwibbli tal-popolazzjoni](../il-frazzjoni-attribwibbli-tal-popolazzjoni/) twieġeb il-mistoqsija tad-daqs l-ewwel — kemm mill-piż tal-marda mmirata l-fattur ta' riskju li l-programm jindirizza jista' b'mod plawsibbli jelimina.

## Il-matematika

```
Net cost of prevention (per person) =
    intervention cost × everyone treated
  − downstream costs avoided × the few who would have progressed
  (both discounted — the avoided costs are years away; see
   discounting-and-time-preference.md)

Cost-saving requires: intervention cost < P(progression) × avoided cost × discount factor
Cost-effective requires only: net cost / QALYs gained < threshold
```

Il-paradoss tal-prevenzjoni: il-kost tal-intervent jimmultiplika fuq il-popolazzjoni kollha; il-benefiċċji jakkumulaw biss għall-ftit kontrofattwali.

## Eżempju maħdum

App għall-ġestjoni tal-pressjoni għolja offruta lil 100,000 adult f'riskju, £25 persuna fis-sena. Fuq 10 snin tipprevjeni 400 puplesija (kull waħda tiswa £45,000 diskontati, u 3 QALYs mitlufa).

```
Cost:    100,000 × £25 × 10 yrs (discounted ≈ ×8.3) ≈ £20.8M
Offsets: 400 × £45,000 = £18.0M
Net cost ≈ £2.8M — NOT cost-saving

QALYs gained = 400 × 3 = 1,200
Cost per QALY = 2.8M / 1,200 ≈ £2,300/QALY — outstandingly cost-effective
```

L-istess programm, iż-żewġ veritajiet: jitlef £2.8M fi flus u jixtri saħħa b'għaxar parti mil-limitu ta' NICE. Iffinanzjah fuq it-tieni numru; qatt twiegħed l-ewwel.

## Rabta mal-inġinerija tas-softwer

Il-kwalità shift-left hija ekonomija tal-prevenzjoni, bit-twissija inkluża. Reviżjonijiet, testijiet u analiżi statika japplikaw kost għal *kull* bidla biex jaqbdu problemi fil-ftit li kienu se jipprogressaw għal inċidenti fil-produzzjoni. Il-kurva tal-kost tad-difetti (10–100× skont l-istadju) tilgħab ir-rwol tal-kostijiet tal-puplesija — u l-konklużjoni onesta tirrifletti s-saħħa: shift-left normalment huwa kost*effettiv*, mhux awtomatikament kost *iffrankat*, għax il-biċċa l-kbira tal-problemi mmarkati qatt ma kienu se jsiru inċidenti (il-problema tal-ftit kontrofattwali). Ikkalkulah: il-kost totali tal-gate f'perjodu kontra l-inċidenti verament evitati × il-kost tal-inċident — l-istess struttura tal-eżempju maħdum, bl-[NNT](../in-numru-meħtieġ-biex-jiġu-ttrattati/) bħala l-unità għal kull qabda.

## Nases komuni

- **Tiddikjara ffrankar ta' kostijiet meta l-evidenza tappoġġja kosteffettività** — l-iżball definenti tal-avvokazija tal-prevenzjoni fiż-żewġ oqsma.
- **Kumpensi futuri mhux diskontati**: benefiċċji 15-il sena 'l quddiem fil-valur sħiħ.
- **Tinjora l-kostijiet ta' dijanjosi żejda/trattament żejjed**: il-prevenzjoni ssib psewdo-mard ukoll — ara [l-ekonomija tal-iscreening](../l-ekonomija-tal-iscreening/).

## Sorsi

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- Masters R, et al. "Return on investment of public health interventions." JECH 2017. <https://pmc.ncbi.nlm.nih.gov/articles/PMC5537512/>
