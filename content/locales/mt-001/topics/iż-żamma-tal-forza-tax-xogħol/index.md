# Iż-Żamma tal-Forza tax-Xogħol

L-ekonomija taż-żamma tal-forza tax-xogħol tikkwantifika kemm it-tluq tal-persunal jiswa lil sistema tas-saħħa — reklutaġġ, introduzzjoni, kopertura tal-postijiet vojta — u għalhekk kemm jiswa softwer li jnaqqas il-burnout amministrattiv. Il-burnout minn kompiti amministrattivi ripetittivi ta' data huwa mutur primarju tat-tluq tal-persunal u l-assenza minħabba mard fin-NHS.

## Għaliex huwa importanti

Meta kliniku jitlaq, it-trust iħallas tliet darbiet: biex jirrekluta sostitut (reklamar, ħlasijiet ta' aġenzija, intervisti), biex jintroduċih (xhur ta' produttività mnaqqsa, superviżjoni), u biex ikopri l-post vojt sakemm — tipikament b'persunal ta' aġenzija jew locum bi 2–3× ir-rati sostantivi ta' Agenda for Change (ara [il-kostijiet ta' outsourcing li jistgħu jiġu evitati](../il-kostijiet-ta-outsourcing-li-jistgħu-jiġu-evitati/) u [l-iffrankar iebes li jinħeles bħala flus](../iffrankar-iebes-li-jinħeles-bħala-flus/)). Peress li l-kostijiet tat-tluq huma flus reali, it-titjib fiż-żamma huwa fost il-ftit benefiċċji tal-forza tax-xogħol li direttur finanzjarju jista' jiddepożita. Il-frizzjoni amministrattiva hija konsistentement fost l-aktar kawżi ċċitati tal-burnout kliniku, li tagħmilha kost li s-softwer jista' jindirizza.

## Il-matematika

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

Il-katina kawżali għandha żewġ rabtiet stmati — softwer → burnout/frizzjoni, u burnout → tluq — għalhekk ipprova t-tnejn (stħarriġ tal-persunal qabel/wara; assoċjazzjonijiet ippubblikati bejn burnout u attrizzjoni) u żomm id-Δ iddikjarat modest.

## Eżempju maħdum

Trust jimpjega 1,200 infermiera; tluq 11% fis-sena. Kost għal kull persuna li titlaq:

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

Softwer li jnaqqas il-piż tad-dokumentazzjoni (valutazzjonijiet mimlija awtomatikament, single sign-on, dettatura) b'mod plawsibbli jċaqlaq it-tluq b'punt perċentwali wieħed:

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

Pretensjoni ta' punt wieħed appoġġjata minn punteġġi ta' frizzjoni tal-istħarriġ tal-persunal hija kredibbli; pretensjoni ta' 4 punti le. Mexxi t-[tornado](../l-analiżi-tas-sensittività/) fuq Δtluq: jiddomina kull ħaġa oħra fil-mudell.

## Rabta mal-inġinerija tas-softwer

Il-matematika taż-żamma fl-inġinerija hija identika u dokumentata agħar: is-sostituzzjoni ta' inġinier anzjan tiswa 6–12-il xahar ta' salarju mgħobbi (reklutaġġ, introduzzjoni, kuntest mitluf), għalhekk organizzazzjoni ta' 200 persuna b'15% attrizzjoni taħraq miljuni fis-sena fi tluq. L-investiment fl-esperjenza tal-iżviluppatur ([SPACE u DevEx](../space-u-devex/)) huwa l-analoġija diretta tat-tħaffif tal-piż tad-dokumentazzjoni għall-infermiera — u għandu jiġi ġġustifikat bl-istess mod: punteġġi mkejla ta' frizzjoni, effett iddikjarat modest fuq l-attrizzjoni, kost għal kull persuna li titlaq mid-data finanzjarja tiegħek. Id-dixxiplina tal-ekonomija tas-saħħa li għandek tikkopja hija li *tikkalkula l-kost tal-persuna li titlaq b'onestà* minflok tiġġieled dwar jekk in-nies "verament" jitilqux minħabba l-għodod.

## Nases komuni

- **Tattribwixxi l-moviment kollu tat-tluq lill-intervent tiegħek** — is-swieq tax-xogħol iċaqalqu t-tluq ferm aktar mis-softwer; uża gruppi ta' kontroll jew tal-anqas aġġustament għax-xejra tas-settur.
- **Għadd doppju**: l-iffrankar taż-żamma u l-iffrankar tal-infiq tal-aġenzija jikkoinċidu (il-kopertura tal-postijiet vojta *hija* l-infiq tal-aġenzija); irrikonċilja l-linji.
- **Tinjora d-dewmien**: l-attrizzjoni mmexxija mill-burnout twieġeb għal bidliet fil-frizzjoni fuq sena-sentejn, mhux fil-kwart li jmiss.

## Sorsi

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
