# It-Tqabbil tal-ICER bejn Muniti

It-tqabbil ta' [ICER](../il-proporzjon-inkrementali-tal-kosteffettività/) ikkalkulat fil-munita ta' pajjiż wieħed mal-[limitu tar-rieda li tħallas](../il-limiti-tar-rieda-li-tħallas/) ta' pajjiż ieħor — jew l-għaqda ta' data tal-kost miġbura fi prova multinazzjonali — teħtieġ pass espliċitu u awditjabbli ta' konverżjoni tal-munita. Żball fil-metodu ta' konverżjoni u l-istess evidenza sottostanti tista' taqleb deċiżjoni ta' adozzjoni, anke jekk xejn dwar id-data klinika jew tal-kost ma nbidel.

## Għaliex huwa importanti

Il-gwida tal-metodi tal-ISPOR għal provi kliniċi multinazzjonali (Willke et al., *Health Economics*, 1998) tirrakkomanda li tikkonverti l-kostijiet tar-riżorsi bl-użu tal-**parità tas-setgħa tal-akkwist (PPP)** — mhux ir-rati tal-kambju tas-suq — meta tqabbel il-valur ekonomiku reali tar-riżorsi bejn pajjiżi, u li żżomm ir-rati tal-kambju barrani tas-suq għal dak li huma verament: il-mudellar ta' flussi reali ta' ħlas ta' flus transkonfinali. It-taħlit tat-tnejn huwa wieħed mill-aktar żbalji komuni fil-metodoloġija HTA multinazzjonali, preċiżament għax it-tnejn jidhru bħala "ir-rata tal-kambju" lil min ma qrax il-gwida, u spreadsheet ma jwaqqfekx milli tagħmel żball.

## Il-matematika

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

Ir-regola tad-deċiżjoni nnifisha hija r-[regola ordinarja tal-limitu tal-ICER](../il-limiti-tar-rieda-li-tħallas/) — `adopt if ICER &lt; λ` — il-mistoqsija metodoloġika li tindirizza din it-tema hija kompletament dwar *liema fattur ta' konverżjoni* jipproduċi ċ-ċifra `icer_in_local_currency` li dik ir-regola tiġi applikata għaliha.

## Eżempju maħdum

L-ICER ta' mediċina minn prova tal-Istati Uniti huwa $45,000/QALY. Pajjiż importatur ipotetiku jistabbilixxi l-limitu illustrattiv tiegħu f'£34,000/QALY (ċifra ipotetika speċifika għall-pajjiż għal dan l-eżempju biss — il-limiti reali jvarjaw skont il-pajjiż u jinbidlu maż-żmien, u dejjem iridu jkollhom sors u data).

**Bl-użu ta' fattur ta' konverżjoni PPP ta' 0.72** (illustrattiv, għal dan l-eżempju maħdum biss): $45,000 × 0.72 = £32,400/QALY. £32,400 &lt; £34,000 → **adotta**.

**Bl-użu ta' rata tal-kambju tas-suq ta' 0.79** minflok (illustrattiva): $45,000 × 0.79 = £35,550/QALY. £35,550 &gt; £34,000 → **irrifjuta**.

L-istess ICER sottostanti ta' $45,000/QALY jipproduċi deċiżjoni ta' adozzjoni taħt il-konverżjoni PPP u deċiżjoni ta' rifjut taħt il-konverżjoni tar-rata tal-kambju tas-suq. Din hija l-illustrazzjoni konkreta ta' għaliex il-gwida tal-ISPOR titratta l-għażla tal-fattur ta' konverżjoni bħala metodoloġikament konsegwenzjali — mhux dettall ta' arrotondament, u mhux xi ħaġa li titħalla impliċita f'formula ta' spreadsheet li ħadd ma jiċċekkja darbtejn.

## Rabta mal-inġinerija tas-softwer

Din hija l-mera tal-ekonomija tas-saħħa ta' qasam magħruf sew tal-inġinerija: il-korrettezza tal-prezzar b'ħafna muniti f'i18n/l10n fi softwer kummerċjali, fejn paġna ta' prezzijiet SaaS qatt m'għandha tqabbel bil-kwiet ammont f'`$` ma' prezz f'`£`. Il-garanzija f'livell ta' tip li jipprovdi tip `Money` mibni sew — metodi ta' tqabbil li jirrifjutaw li jqabblu muniti mhux imqabbla, u jisforzaw pass espliċitu ta' konverżjoni l-ewwel — hija paralleliżmu dirett tal-inġinerija tas-softwer mal-punt metodoloġiku tal-ekonomija tas-saħħa hawn: tqabbilx ċifri mhux ikkonvertiti bejn muniti, u tħallix il-pass ta' konverżjoni jkun impliċitu jew mhux dokumentat.

## Nases komuni

- **Tqabbil bil-kwiet ta' ammonti f'muniti differenti**: xogħol HTA f'spreadsheets ad hoc li jnaqqas jew iqabbel ċifra f'dollari u ċifra f'liri mingħajr pass ta' konverżjoni l-ewwel — klassi ta' bug li tip `Money` li jagħraf il-munita jaqbad mill-kostruzzjoni minflok iħalliha bħala żball siekta.
- **Tħawwad ir-rata tal-kambju tas-suq mal-PPP**: l-aktar żball komuni wieħed fil-metodi HTA multinazzjonali skont il-gwida tal-ISPOR — iż-żewġ numri jistgħu jvarjaw sostanzjalment u jwieġbu mistoqsijiet differenti (valur ekonomiku reali kontra fluss ta' flus attwali).
- **Ma tiddatax ir-rata tal-kambju jew l-indiċi PPP użat**: it-tnejn jiċċaqalqu maż-żmien, għalhekk kull fattur ta' konverżjoni ċċitat irid ikollu data bl-istess mod li dan ir-repożitorju jiddata ċ-ċifri ta' referenza l-oħra tiegħu (il-valuri tal-karbonju tal-Green Book, il-valur ta' fatalità evitata, eċċ.).

## Sorsi

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
