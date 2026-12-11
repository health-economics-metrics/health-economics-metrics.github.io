# L-Analiżi tal-Kosteffettività (CEA)

Is-CEA tqabbel il-kostijiet ta' interventi alternattivi kontra riżultat wieħed imkejjel f'**unitajiet naturali** — snin ta' ħajja, każijiet misjuba, rikoveri evitati, mmHg ta' tnaqqis tal-pressjoni tad-demm. L-output tagħha huwa kost għal kull unità ta' riżultat.

## Għaliex huwa importanti

Is-CEA hija t-tqabbil ewlieni meta l-għażliet kollha jimmiraw lejn l-istess riżultat. Twieġeb "liema minn dawn il-modi biex nilħqu X huwa l-aħjar użu tal-flus?" — iżda *mhux* "X jistħoqq li jintlaħaq?" (dak jeħtieġ [analiżi tal-kost-benefiċċju](../l-analiżi-tal-kost-benefiċċju/)) u *mhux* "kif jitqabbel X ma' prijoritajiet mhux relatati?" (dak jeħtieġ [analiżi tal-kost-utilità](../l-analiżi-tal-kost-utilità/) u riżultat ġeneriku bħall-QALY).

## Il-matematika

L-istatistika tat-tqabbil hija l-[ICER](../il-proporzjon-inkrementali-tal-kosteffettività/) f'unitajiet naturali:

```
ICER = (Cost_A − Cost_B) / (Effect_A − Effect_B)
     = £ per additional case detected / admission avoided / etc.
```

Proċedura: iddefinixxi l-unità tar-riżultat; ikkalkula l-kost ta' kull għażla mill-istess [perspettiva](../il-perspettiva-tal-analiżi/) fuq l-istess [orizzont taż-żmien](../l-orizzont-taż-żmien/); elimina l-għażliet iddominati ([il-fruntiera tal-effiċjenza](../id-dominanza-u-l-fruntiera-tal-effiċjenza/)); ikkalkula proporzjonijiet inkrementali tul il-fruntiera.

## Eżempju maħdum

Tliet modi biex tinstab il-fibrillazzjoni atrijali mhux iddijanjostikata f'popolazzjoni ta' 100,000:

```
Option                    Cost        Cases found
Opportunistic pulse checks £150,000       300
Pharmacy screening events  £400,000       520
Wearable-based screening   £900,000       610

ICER pharmacy vs pulse:  (400k−150k)/(520−300) = £1,136 per additional case
ICER wearable vs pharmacy:(900k−400k)/(610−520) = £5,556 per additional case
```

Jekk £5,556 għal kull każ addizzjonali "jistħoqqux" jiddependi mill-valur ta' każ misjub (prevenzjoni ta' puplesija aktar 'il quddiem) — is-CEA tikklassifika l-għażliet iżda d-deċiżjoni ta' adozzjoni teħtieġ dik il-valutazzjoni esterna. Innota li l-kost *medju* għal kull każ tal-għażla tal-wearable (900k/610 = £1,475) jidher tajjeb; il-£5,556 *inkrementali* hija n-numru onest għad-deċiżjoni ta' espansjoni.

## Rabta mal-inġinerija tas-softwer

Is-CEA hija l-mudell it-tajjeb kull meta l-għażliet jaqsmu riżultat wieħed: kost għal kull test instabbli eliminat fuq tliet approċċi ta' rimedju; kost għal kull inċident evitat fost bejjiegħa tal-osservabbiltà; kost għal kull deployment b'suċċess fost arkitetturi CI. Id-dixxiplina li timponi — unità waħda ta' riżultat iddikjarata, proporzjonijiet inkrementali (mhux medji), għażliet iddominati eliminati l-ewwel — toqtol il-biċċa l-kbira tat-tqabbil ħażin ta' bejjiegħa qabel jibda d-dibattitu dwar il-prezz.

## Nases komuni

- **Tqabbel għażliet b'riżultati differenti** ("każijiet misjuba" kontra "sodisfazzjon") f'CEA waħda — dak jeħtieġ [analiżi tal-kost-konsegwenza](../l-analiżi-tal-kost-konsegwenza/) jew riżultat ġeneriku.
- **Proporzjonijiet medji tal-kosteffettività** ppreżentati fejn jeħtieġu inkrementali (l-eżempju tal-wearable hawn fuq).
- **Unitajiet ta' riżultat magħżula biex ifaħħru**: "allarmi ġġenerati" huwa output, mhux riżultat; insisti fuq unitajiet li jġorru valur.

## Sorsi

- CDC POLARIS: cost-effectiveness analysis. <https://www.cdc.gov/policy/polaris/economics/cost-effectiveness/index.html>
- York Health Economics Consortium glossary. <https://yhec.co.uk/glossary/cost-effectiveness-analysis/>
