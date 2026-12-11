# Is-Snin ta' Ħajja Miksuba (LYG)

Is-snin ta' ħajja miksuba huma s-sopravivenza addizzjonali attribwibbli għal intervent, mingħajr aġġustament tal-kwalità: iż-żona bejn il-kurvi tas-sopravivenza bih u mingħajru. Is-sena ta' ħajja miksuba ta' valur ugwali (evLYG) hija varjant modern li tagħti kreditu ugwali lil kull estensjoni tal-ħajja.

## Għaliex huwa importanti

L-LYG huwa r-riżultat tas-saħħa l-aktar mhux ipproċessat: kemm jgħixu aktar in-nies? Jimporta meta tonqos id-data tal-kwalità, meta tqabbel ma' udjenzi xettiċi dwar il-QALY, u fl-onkoloġija fejn il-kurvi tas-sopravivenza huma r-riżultat primarju tal-provi. L-**evLYG** (użat mill-istitut ICER tal-Istati Uniti flimkien mal-kost/QALY) jeżisti għal raġuni etika: il-QALYs jivvalutaw sena ta' ħajja estiża skont l-utilità tal-pazjent, għalhekk l-estensjoni tal-ħajja ta' persuna b'diżabilità "tgħodd anqas" — l-evLYG tivvaluta kull sena estiża b'utilità fissa, u tneħħi dik id-diskriminazzjoni.

## Il-matematika

```
LYG = mean survival_new − mean survival_comparator
    = area between survival curves (restricted to the time horizon)

QALY view of life extension:  extension × patient utility
evLYG view of life extension: extension × fixed utility (ICER uses ~0.851,
                              the average US population utility)
```

It-tnejn huma [diskontati](../id-diskontar-u-l-preferenza-taż-żmien/) fil-mudelli ekonomiċi.

## Eżempju maħdum

Algoritmu ta' twissija bikrija tas-sepsis fi sptar: il-mudellar juri li antibijotiċi aktar kmieni jipprevjenu 12-il mewta fis-sena; l-età medja ta' dawk il-pazjenti tagħti 8 snin ta' ħajja li fadal lil kull wieħed b'utilità 0.7.

```
LYG   = 12 × 8            = 96 life-years/year
QALYs = 96 × 0.7          = 67.2
evLYG = 96 × 0.851        = 81.7
```

B'£20,000 għal kull QALY, il-qafas QALY jivvaluta s-sopravivenza f'£1.34M fis-sena; il-qafas evLYG f'£1.63M. Id-differenza hija eżattament il-ġudizzju etiku dwar jekk sena ta' ħajja b'utilità 0.7 tiswiex 70% ta' waħda "sħiħa". Dossiers serji jirrappurtaw it-tnejn.

## Rabta mal-inġinerija tas-softwer

- L-analiżi tas-sopravivenza hija l-kaxxa tal-għodda kondiviża: il-kurvi Kaplan-Meier għall-pazjenti u għas-*servizzi* (żmien sal-falliment, żmien sat-tluq) huma l-istess matematika. "Snin ta' servizz miksuba" minn investiment fl-affidabbiltà = iż-żona bejn il-kurvi tas-sopravivenza tas-sistema bih/mingħajru — qafas aktar onest minn pretensjonijiet ta' MTTF f'punt wieħed.
- L-evLYG iġorr twissija dwar id-disinn tal-metriċi għall-inġinerija wkoll: kwalunkwe metrika ta' produttività li tpeżi l-output b'fattur ta' "kwalità tat-tim" sistematikament tissottovaluta t-titjib għal timijiet ristretti jew li qed jitħabtu — xi drabi trid il-varjant ta' valur ugwali apposta.

## Nases komuni

- **Sopravivenza medjana kontra medja**: il-mudelli ekonomiċi jeħtieġu l-medja (iż-żona taħt il-kurva); il-provi spiss jippreżentaw il-medjana bħala titlu. Dawn jvarjaw ħafna f'distribuzzjonijiet imxandra.
- **L-estrapolazzjoni lil hinn mis-segwitu tal-prova** tiddomina l-LYG mudellati f'mard kroniku — iddikjara l-mudell ta' estrapolazzjoni u ttestjah f'[analiżi tas-sensittività](../l-analiżi-tas-sensittività/).
- **Tiddikjara imwiet evitati minn data osservazzjonali ta' qabel/wara** mingħajr aġġustament għat-taħlita tal-każijiet u x-xejriet fuq medda twila.

## Sorsi

- York Health Economics Consortium glossary: life-years gained. <https://yhec.co.uk/glossary/life-years-gained/>
- ICER, "Cost-Effectiveness, the QALY, and the evLYG." <https://icer.org/our-approach/methods-process/cost-effectiveness-the-qaly-and-the-evlyg/>
