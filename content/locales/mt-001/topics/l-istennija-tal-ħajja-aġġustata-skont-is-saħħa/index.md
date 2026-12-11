# L-Istennija tal-Ħajja Aġġustata skont is-Saħħa (HALE)

L-HALE hija sommarju f'livell ta' popolazzjoni: in-numru ta' snin li persuna tista' tistenna tgħix *f'saħħa sħiħa*, billi tnaqqas is-snin mgħoddija f'mard jew diżabilità. L-HALE globali mat-twelid kienet madwar 61.9 snin meta mqabbla ma' stennija tal-ħajja ta' 73.3 (WHO, data tal-2019) — l-umanità tgħix l-aħħar għaxar snin tagħha, bħala medja, f'saħħa anqas minn sħiħa.

## Għaliex huwa importanti

L-HALE hija l-metrika tal-kompass tal-politika tas-saħħa nazzjonali u globali — in-numeratur tal-miri ta' "anzjanità b'saħħitha", u d-differenza li tikxef (stennija tal-ħajja nieqes HALE) hija l-piż li l-prevenzjoni, l-intervent bikri u l-ġestjoni tal-mard kroniku jimmiraw li jagħlqu. L-istrateġiji tas-saħħa diġitali f'livell ministerjali huma ġġustifikati f'termini ta' HALE; portafoll ta' apps, servizzi ta' screening u programmi ta' monitoraġġ fl-aħħar mill-aħħar jinġabar hawn.

## Il-matematika

Il-komputazzjoni standard hija l-**metodu ta' Sullivan**:

```
HALE_age_x = Σ (life-table person-years at each age ≥ x × proportion in full health)
             / survivors at age x

"proportion in full health" = 1 − Σ (prevalence_condition × disability weight)
```

Inputs: tabella tal-ħajja standard flimkien mal-prevalenza u l-piżijiet tad-diżabilità għall-istati tas-saħħa (minn data tal-Global Burden of Disease). L-HALE hija relatata mad-[DALYs](../is-sena-ta-ħajja-aġġustata-skont-id-diżabilità/) — il-piż tad-DALY tal-popolazzjoni u l-vojt tal-HALE huma żewġ fehmiet tal-istess saħħa mitlufa.

## Eżempju maħdum

Programm diġitali nazzjonali għall-pressjoni għolja: 500,000 irreġistrati, il-kontroll medju tal-pressjoni tad-demm jitjieb biżżejjed biex jaqta' l-inċidenza tal-puplesiji b'0.2 punti perċentwali fis-sena. Mudellat fuq il-ħajja tal-koorti, il-puplesiji evitati jsalvaw 15,000 sena aġġustata skont id-diżabilità (YLD b'piż 0.32 flimkien ma' YLL minn puplesiji fatali).

```
HALE contribution ≈ 15,000 healthy years / 500,000 people
                  ≈ 0.03 years (≈ 11 days) of HALE per enrolled person
```

Ħdax-il jum jinstemgħu ftit — iżda fi skala ta' popolazzjoni hekk verament jiċċaqalqu l-metriċi nazzjonali: il-ministeri jixtru miljuni ta' gwadanji ċkejkna għal kull persuna. Din l-aritmetika turi wkoll għaliex **il-firxa tiddomina**: intervent darbtejn aktar effettiv b'għaxar parti mir-reġistrazzjoni jċaqlaq l-HALE ħames darbiet anqas. Ara [il-firxa u l-ekwità](../il-firxa-u-l-ekwità/).

## Rabta mal-inġinerija tas-softwer

L-HALE hija mudell ta' metrika tas-saħħa tal-flotta: **ħajja mistennija tas-servizz × proporzjon ta' dik il-ħajja mgħixa f'saħħtu**. Tim ta' pjattaforma jista' jikkalkula "stennija ta' ħajja b'saħħitha tas-servizz" fuq il-proprjetà tiegħu — is-snin li servizz huwa mistenni jaħdem, imnaqqsa bil-ħin mgħoddi fi stati degradati, mħassra jew ta' inċidenti (piżijiet mill-vojt tal-SLO). Jerġa' jifframmja l-affidabbiltà minn disponibbiltà f'punt għal saħħa tul il-ħajja, u jidderieġi r-rimedjazzjoni lejn is-sistemi li jkaxkru l-HALE tal-proprjetà 'l isfel.

## Nases komuni

- **L-HALE tiċċaqlaq bil-mod u minħabba ħafna kawżi** — l-ebda intervent wieħed ma "jċaqlaq l-HALE" b'mod li jista' jitkejjel; iddikjara l-kontribuzzjoni mudellata, mhux l-istatistika nazzjonali.
- **Id-data tal-prevalenza tibqa' lura** snin; il-gwadanji riċenti mhux se jidhru fl-HALE uffiċjali.
- **Tqabbil tal-HALE bejn pajjiżi** b'kejl differenti tal-istati tas-saħħa huwa perikoluż; użaha lonġitudinalment fi ħdan sistema waħda.

## Sorsi

- WHO indicator registry: HALE. <https://www.who.int/data/gho/indicator-metadata-registry/imr-details/66>
- Global Burden of Disease study (IHME). <https://www.healthdata.org/research-analysis/gbd>
