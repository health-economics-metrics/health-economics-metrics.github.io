# Il-Kisba tal-Utilità bl-Iskambju taż-Żmien (TTO)

It-TTO huwa metodu standard biex tikseb valur ta' utilità ta' stat tas-saħħa direttament mingħand min iwieġeb, minflok tivvintah. Huwa wieħed mill-metodi ta' kisba — flimkien mal-logħba standard u l-esperimenti ta' għażla diskreta — li jipproduċu s-settijiet ta' valuri wara strumenti bħal [EQ-5D](../eq-5d/), u għalhekk wara l-biċċa l-kbira tal-kalkoli ta' [QALY](../is-sena-ta-ħajja-aġġustata-skont-il-kwalità/) aktar 'l isfel.

## Għaliex huwa importanti

Kull piż ta' utilità li jidħol f'kalkolu ta' QALY kellu jiġi minn xi mkien. It-TTO huwa kif: għal stat meqjus aħjar mill-mewt, min iwieġeb jiġi mistoqsi kemm snin `X` f'saħħa sħiħa jqis ekwivalenti għal `T` snin fl-istat imfixkel (`X &lt; T`); l-utilità hija `X / T`. Għal stat li xi persuni jqisu agħar mill-mewt, il-formula standard tinkiser (ma tistax tirrappreżenta utilitajiet taħt iż-żero b'mod nadif), għalhekk japplika TTO estiż. Inġinier tas-softwer jew analista li jittratta piż ta' utilità bħala input mogħti, mingħajr ma jkun jaf li kien jeħtieġ protokoll ta' kisba vvalidat biex jiġi prodott, ikun pass 'il bogħod minn numru li ma jistax jiddefendi jekk jiġi kkontestat.

## Il-matematika

```
Standard TTO (state better than death):
  utility = time_in_full_health / time_in_impaired_state

Extended TTO (state worse than death):
  utility = -time_traded_for_death / (total_duration - time_traded_for_death)
```

`time_in_full_health` / `time_in_impaired_state` — snin `X` f'saħħa sħiħa meqjusa ekwivalenti għal `T` snin fl-istat imfixkel. `time_traded_for_death` / `total_duration` — fil-formulazzjoni tal-agħar-mill-mewt, snin `a` minn ħajja li fadal ta' `T` snin li min iwieġeb jibdel ma' mewt immedjata, billi jippreferi `T − a` snin f'saħħa sħiħa segwiti mill-mewt fuq `T` snin fl-istat agħar mill-mewt. Ir-riżultat huwa negattiv, ankrat b'mod li l-mewt = 0.

## Eżempju maħdum

**Standard**: persuna tkun fi stat imfixkel għal 10 snin u hija indifferenti ma' 7 snin f'saħħa sħiħa: utilità = 7 / 10 = **0.7**.

**Agħar mill-mewt**: fuq ħajja li fadal ta' 10 snin, il-persuna tibdel sentejn ma' mewt immedjata — tippreferi 8 snin f'saħħa sħiħa segwiti mill-mewt fuq 10 snin fl-istat agħar mill-mewt: utilità = −2 / (10 − 2) = −2 / 8 = **−0.25**.

## Rabta mal-inġinerija tas-softwer

L-istess punt li stħarriġ ta' DevEx jew ta' involviment jiltaqa' miegħu meta jitlob lin-nies jikklassifikaw xi ħaġa fuq skala ta' 0–10 mhux eżaminata japplika hawn bil-maqlub: it-TTO jeżisti preċiżament għax "sempliċiment itlob lin-nies jikklassifikawha" waħdu mhux metodu ta' kisba vvalidat. Qabel ma tibni indiċi kompost — punteġġ ta' DevEx, indiċi ta' involviment, skala ta' burnout — fuq numru li n-nies jagħtu lilhom infushom, staqsi x'kiseb dak in-numru u jekk dak il-metodu ġiex ivvalidat, l-istess mistoqsija li l-ekonomisti tas-saħħa jistaqsu dwar piż ta' utilità qabel ma jidħol f'QALY.

## Nases komuni

- **Ġeneralizzazzjoni tal-valur individwali**: il-valuri tat-TTO jiġu miksuba minn *kampjun* tal-pubbliku ġenerali (jew pazjenti), mhux mill-individwu li l-kura tiegħu qed tiġi deċiża — li tuża l-valur ta' persuna waħda bħallikieku jiġġeneralizza huwa żball ta' kampjunar.
- **Formulazzjoni ħażina għall-istat**: il-formula standard tat-TTO tassumi li l-istat huwa bla dubju aħjar mill-mewt; li tapplikaha għal stat li xi persuni jqisu agħar mill-mewt, mingħajr ma taqleb għall-formulazzjoni estiża, tipproduċi bla ħoss utilità żbaljata (pożittiva).
- **Tulijiet mhux komparabbli**: il-valuri tat-TTO miksuba b'tulijiet differenti `T` ta' ħajja li fadal għat-tqabbil agħar-mill-mewt mhumiex komparabbli direttament mingħajr ma tivverifika li d-disinn tal-istudju żamm `T` kostanti.

## Sorsi

- Torrance GW. "Social preferences for health states: an empirical evaluation of three measurement techniques." Socioecon Plan Sci. 1976;10(3):129-36.
- Patrick DL, Starks HE, Cain KC, Uhlmann RF, Pearlman RA. "Measuring preferences for health states worse than death." Med Decis Making. 1994;14(1):9-18.
