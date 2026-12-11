# Il-Limiti tar-Rieda li Tħallas

Limitu tar-rieda li tħallas (WTP) huwa l-massimu li min jiddeċiedi jħallas għal kull unità ta' gwadann ta' saħħa — il-linja li tittrasforma [ICER](../il-proporzjon-inkrementali-tal-kosteffettività/) f'deċiżjoni ta' adozzjoni jew rifjut.

## Għaliex huwa importanti

Il-limitu huwa fejn l-ekonomija tas-saħħa tieqaf tkun kejl u ssir politika. Kull sistema nazzjonali għandha wieħed, espliċitu jew impliċitu, u li tkun taf in-numru lokali jgħidlek eżattament kif tagħti prezz lil pretensjoni ta' valur ta' saħħa:

| Korp | Limitu (kif irriċerkat, 2024–2025) |
|---|---|
| NICE (l-Ingilterra) | £20,000–£30,000 għal kull QALY; il-limitu medju empiriku tad-deċiżjonijiet ≈ £24,400 (2022–24); il-modifikaturi tas-severità jgħollu s-saqaf effettiv għal ~£36k–£51k; teknoloġiji speċjalizzati ħafna sa £100k+ |
| ICER (US, mhux governattiv) | $100,000–$150,000 għal kull punt ta' referenza tal-prezz ta' QALY/evLYG; jirrapporta medda ta' $50k–$200k |
| Il-Kanada (CADTH / CDA-AMC) | ≈ CAD$50,000 għal kull QALY limitu operattiv |
| WHO-CHOICE (storiku, globali) | 1–3× il-PDG per capita għal kull DALY evitata (issa mhux irrakkomandat bħala wisq goff) |
| In-naħa tal-provvista empirika tar-Renju Unit (Claxton et al.) | ≈ £13,000 għal kull QALY verament imneħħija fil-marġni tan-NHS |

## Il-matematika

Il-limitu λ jidħol f'kull regola ta' deċiżjoni:

```
Adopt if ICER = ΔC/ΔE < λ
Equivalently: adopt if NMB = λ×ΔE − ΔC > 0
```

Żewġ teoriji dwar x'inhu λ:

- **Naħa tad-domanda**: dak li s-soċjetà hija lesta tħallas għas-saħħa (ġudizzju ta' valur).
- **Naħa tal-provvista**: is-saħħa li l-baġit bħalissa jipproduċi fil-marġni (kwantità empirika — il-~£13k/QALY ta' Claxton). Jekk λ użat għad-deċiżjonijiet jaqbeż ir-rata tan-naħa tal-provvista, l-approvazzjoni ta' teknoloġija ġdida tneħħi aktar saħħa milli żżid.

## Eżempju maħdum

It-terapewtika diġitali tiegħek tagħti 0.05 QALYs għal kull pazjent trattat b'kost nett (prezz anqas il-kumpensi) ta' £800.

```
ICER = 800 / 0.05 = £16,000 per QALY
```

- L-Ingilterra: taħt £20k → tista' tiġi ffinanzjata. Prezz massimu difensibbli: b'λ = £20,000, price_max = 0.05 × 20,000 + kumpensi = £1,000 + kumpensi.
- Il-qafas kummerċjali tal-Istati Uniti b'$150k/QALY: il-prezz ibbażat fuq il-valur huwa ferm ogħla.
- Pajjiż b'limitu ta' $4,000 per capita tal-PDG: l-istess prodott irid jiswa anqas minn ~$200 nett.

L-istess prodott, tliet swieq, tliet prezzijiet — il-limitu *huwa* l-mudell tal-prezz. Dan huwa prezzar ibbażat fuq il-valur, imħaddem lura minn λ.

## Rabta mal-inġinerija tas-softwer

Kull organizzazzjoni tal-inġinerija għandha λ impliċitu: l-ostaklu li fih tiffinanzja għodod għal kull siegħa ta' inġinier iffrankata. Li tagħmlu espliċitu — "niffinanzjaw kull ħaġa taħt £40 għal kull siegħa ta' inġinier iffrankata b'mod kredibbli" — jippermetti tqabbil ta' investimenti ta' pjattaforma f'tabella tal-klassifika, eżattament bħalma t-tabelli tal-kost-għal-kull-QALY jikklassifikaw l-infiq tas-saħħa. Il-lezzjoni tan-naħa tal-provvista tgħodd ukoll: il-λ intern veru tiegħek huwa dak li l-backlog *attwali* tiegħek jipproduċi fil-marġni, mhux dak li t-tmexxija tgħid li jiswa l-ħin.

## Nases komuni

- **Xiri tal-limitu** bejn ġurisdizzjonijiet jew li ssemmi s-saqaf tat-teknoloġiji speċjalizzati ħafna għal prodott ordinarju.
- **Tittratta λ bħala art tal-prezz**: li tgħaddi l-limitu huwa meħtieġ, mhux biżżejjed — [l-impatt fuq il-baġit](../l-analiżi-tal-impatt-fuq-il-baġit/) xorta jista' jegħreq prodott li huwa affordabbli għal kull unità.
- **Tinjora li l-limiti jiċċaqalqu**: il-modifikaturi tas-severità ta' NICE (2022) u r-reviżjonijiet perjodiċi jbiddlu λ effettiv; agħti data lill-pretensjonijiet tiegħek.
- **Tqabbil ta' ICER ma' limitu f'munita differenti mingħajr konverżjoni l-ewwel**: ara [it-tqabbil tal-ICER bejn muniti](../it-tqabbil-tal-icer-bejn-muniti/) — il-metodu ta' konverżjoni (il-parità tas-setgħa tal-akkwist kontra r-rata tal-kambju tas-suq) huwa metodoloġikament konsegwenzjali, mhux dettall ta' arrotondament.
- **Tħallat il-valutazzjoni bbażata fuq λ mat-tradizzjoni tal-VSL/VPF tas-suq tax-xogħol**: dawn ġejjin minn tradizzjonijiet teoretiċi differenti (metodoloġija limitata mill-baġit tas-saħħa kontra preferenza rivelata mill-iskambji bejn il-paga u r-riskju) u mhux dejjem jistgħu jiġu rikonċiljati — għall-approċċ alternattiv ta' preferenza rivelata biex tivvaluta l-ħajja, ara [Il-Valur ta' Ħajja Statistika](../il-valur-ta-ħajja-statistika/).

## Sorsi

- NICE: changes to cost-effectiveness thresholds. <https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-confirmed>
- Empirical NICE threshold analysis, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- Claxton K, et al. HTA 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
