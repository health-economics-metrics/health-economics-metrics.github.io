# Il-Fast-Track DiGA tal-Ġermanja

DiGA (Digitale Gesundheitsanwendungen) hija l-mogħdija statutorja tal-Ġermanja ta' "apps bir-riċetta" — l-ewwel sistema nazzjonali fid-dinja fejn it-tobba jippreskrivu apps tas-saħħa approvati u l-assigurazzjoni statutorja trid tirrimborżahom. Hija l-esperiment ħaj ewlieni fil-ħlas għal terapewtiċi diġitali fuq skala nazzjonali.

## Għaliex huwa importanti

DiGA wieġbet il-mistoqsija li kull kumpanija tas-saħħa diġitali tistaqsi — "min verament se jħallas?" — b'leġiżlazzjoni (id-DVG, 2019). Id-disinn huwa notevoli:

- **Deċiżjoni mgħaġġla**: BfArM (ir-regolatur) irid jiddeċiedi fi żmien 3 xhur.
- **Elenkar provviżorju**: l-apps jistgħu jiġu elenkati għal 12-il xahar *waqt li għadhom jiġġeneraw evidenza* — u jaqilgħu dħul waqt l-istudju ewlieni tagħhom.
- **Limitu ta' żmien għall-evidenza**: ipprova "effett pożittiv tas-saħħa" (benefiċċju mediku, jew titjib strutturali/proċedurali rilevanti għall-pazjent) permezz ta' studju komparattiv — normalment RCT — inkella tneħħa mill-elenkar. Madwar nofs l-entrati provviżorji jfallu fil-konverżjoni.
- **Prezzar**: il-manifattur jistabbilixxi l-prezz tas-sena 1 liberament; imbagħad jiġi nnegozjat mal-federazzjoni tal-assiguraturi. Prezzijiet medjani inizjali ta' 3 xhur madwar €500; elementi ta' prezzar ibbażati fuq il-prestazzjoni jaslu mill-2026.

Verifika tar-realtà tas-suq (riċerka sa tmiem 2024): ~68 app elenkati, &gt;1M riċetta kumulattiva, ~81% tar-riċetti attivati, ~€234M infiq kumulattiv tal-assiguraturi — suq reali, iżda modest meta mqabbel mal-ħajt tal-promozzjoni, u l-aderenza wara l-attivazzjoni tibqa' l-punt dgħajjef.

## Il-matematika

Il-mudell kummerċjali li kull fundatur DiGA jħaddem:

```
Revenue = prescriptions × activation rate × price per prescription period
Evidence cost = pivotal RCT (typically €1M–3M) within the 12-month window
Expected value = P(evidence succeeds) × steady-state revenue − evidence cost

With ~50% conversion failure, P must be honestly assessed — half the field
spends the RCT money and loses the listing.
```

## Eżempju maħdum

App għall-ġestjoni tad-dipressjoni tiġi elenkata b'mod provviżorju b'€450 kull kwart:

```
Year 1: 20,000 prescriptions × 81% activation × €450 ≈ €7.3M revenue
RCT cost: €2M, running concurrently
Outcome A (evidence positive): permanent listing, negotiated price ~€380,
  steady state 60,000 scripts/yr ≈ €18.5M/yr
Outcome B (evidence fails): delisted at month 12; revenue stops.
```

Is-sena provviżorja tiffinanzja l-ġenerazzjoni tal-evidenza — l-innovazzjoni ewlenija tal-mogħdija. Qabbel mas-sekwenza tradizzjonali (l-ewwel evidenza, dħul snin wara), li ġġiegħel bil-ġuħ eżattament il-prodotti li DiGA trid jeżistu.

## Rabta mal-inġinerija tas-softwer

Il-mudell ta' DiGA — **adozzjoni provviżorja b'metrika ta' suċċess irreġistrata minn qabel u skadenza awtomatika** — jista' jiġi kkupjat direttament għall-governanza tal-għodod tal-inġinerija: ibgħat l-għodda lill-utenti tal-produzzjoni għal 12-il xahar, irreġistra minn qabel il-metrika (ħin iffrankat imkejjel, tnaqqis tal-inċidenti), u skada awtomatikament sakemm tiġi l-evidenza. Isolvi l-paradoss tal-pilot (għodod li jeħtieġu skala biex jippruvaw valur qatt ma jiksbu skala) mingħajr ma jagħti tenura permanenti lil teknoloġija mhux ippruvata. Id-data ta' 81% attivazzjoni/aderenza baxxa ġġorr ukoll lezzjoni ta' prodott: ir-riċetta (jew il-mandat eżekuttiv) tikseb installazzjonijiet; il-kwalità tal-prodott biss tikseb użu sostnut — ara [l-aderenza u l-persistenza](../l-aderenza-u-l-persistenza/).

## Nases komuni

- **Tittratta l-elenkar bħala l-linja tat-tmiem** — ir-riċetti jeħtieġu l-fiduċja tal-preskrittur; ħafna DiGAs elenkati jaraw volum negliġibbli.
- **Qawwa nieqsa fl-istudju ewlieni** biex tiffranka flus waqt is-sena tad-dħul — l-ekonomija falza li tispjega ħafna mir-rata ta' 50% ta' falliment.
- **Ġarr tal-mudell mingħajr min iħallas**: DiGA taħdem għax ir-rimborż huwa statutorju; kopja mingħajr ħlas obbligatorju hija sempliċiment programm pilota.

## Sorsi

- Analysis of the DiGA market, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- DiGA pricing trends, npj Digital Medicine 2025. <https://www.nature.com/articles/s41746-025-01879-6>
- BfArM, Digital Health Applications. <https://www.bfarm.de/EN/Medical-devices/Tasks/DiGA-and-DiPA/Digital-Health-Applications/_node.html>
