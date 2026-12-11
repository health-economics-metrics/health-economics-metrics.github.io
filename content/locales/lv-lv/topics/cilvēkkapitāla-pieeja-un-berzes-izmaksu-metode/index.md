# Cilvēkkapitāla pieeja un berzes izmaksu metode

Šīs ir divas konkurējošas metodes, kā slimības izmaksu un izmaksu-ieguvumu pētījumos vērtēt zaudēto produktivitāti slimības, invaliditātes vai nāves dēļ. Cilvēkkapitāla pieeja (HCA) visu zaudēto izlaidi vērtē par algas likmi visā prombūtnes laikā; berzes izmaksu metode (FCM) to vērtē tikai īsākā periodā, kas darba devējam patiešām vajadzīgs ražošanas atjaunošanai. Izvēle starp tām netiešo izmaksu novērtējumu maina divas un vairāk reizes.

## Kāpēc tas ir svarīgi

Netiešās (produktivitātes) izmaksas ir viena no visstrīdīgākajām rindām veselības ekonomikā tieši tāpēc, ka abas standarta metodes tik krasi atšķiras. HCA katru prombūtnes dienu uztver kā dienu, kurā ekonomika patiešām zaudē izlaidi, un vērtē to par pilnu algu visā laikā — vai nāves vai paliekošas invaliditātes gadījumā — atlikušajā darba mūžā. FCM apgalvo, ka ekonomikā ar bezdarbu un darba tirgus rezervēm lielākā daļa ilgas prombūtnes nacionālo izlaidi faktiski nesamazina, kad darba devējs ir apmācījis aizvietotāju vai pārdalījis darbu; reālu zaudējumu veido tikai "berzes periods" — laiks, kas vajadzīgs, lai ražošanu atjaunotu iepriekšējā līmenī. Tāpēc FCM sistemātiski dod zemākus, piesardzīgākus netiešo izmaksu novērtējumus nekā HCA, un abas metodes nav savstarpēji aizstājamas zemsvītras piezīmes: tās ir atšķirīgas ekonomikas teorijas par to, ko nozīmē "zaudēta produktivitāte". Tāpēc arī [NICE atsauces gadījums](../veselības-tehnoloģiju-novērtējums/) pēc noklusējuma produktivitātes izmaksas izslēdz, un, ja vispār ziņo, tad atsevišķā sabiedrības perspektīvas jutīguma analīzē, nevis sajauc atsauces gadījuma ICER — skatiet [analīzes perspektīvu](../analīzes-perspektīva/).

## Matemātika

```
Human Capital Approach:
HCA_cost = daily_wage × days_lost

Friction Cost Method (simplified, capped-at-friction-period form):
FCM_cost = daily_wage × min(days_lost, friction_period_days)

friction_period_days = country/sector-specific estimate of time-to-restore
                        production (historically ~85 days in Dutch iMTA
                        costing guidance; varies by country and is
                        periodically re-estimated)
```

Visa abu metožu domstarpība slēpjas `min()`: HCA nekad neierobežo `days_lost`, tāpēc izmaksas aug visu prombūtnes laiku, bet FCM skaitīto dienu skaitu ierobežo ar berzes periodu, lai cik ilgi prombūtne patiesībā ilgtu.

## Izstrādāts piemērs

Darbinieks neierodas darbā `days_lost = 180` dienas un pelna `daily_wage = £150`.

**Cilvēkkapitāla pieeja**:

```
HCA_cost = 150 × 180 = £27,000
```

**Berzes izmaksu metode**, ar berzes periodu `friction_period_days = 85` (vēsturiskais Nīderlandes iMTA atskaites punkts pēc vadlīniju periodiskās pārvērtēšanas):

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

FCM £12 750 ir mazāk nekā puse no HCA £27 000 par *to pašu* prombūtni — metodes izvēle vien būtiski maina slimības izmaksu pamatojumu, pirms tiek aizskarts kāds cits pieņēmums.

## Saistība ar programmatūras inženieriju

Tas tieši atbilst tam, kā komanda vērtē inženiera aiziešanu:

- **HCA stila mainības izmaksas**: zaudējumu vērtē kā aizgājušā inženiera pilnu algu tik ilgi, cik vieta paliek vakanta. Šī ir naivā versija lielākajā daļā mainības izmaksu modeļu, un tā pārspīlē zaudējumu tā paša iemesla dēļ, kāpēc HCA pārspīlē produktivitātes zudumu — pieņem, ka vakantā jauda visu laiku bija pilnībā produktīva un nekas cits neuzsūca rezervi. Skatiet [darbaspēka noturēšanu](../darbaspēka-noturēšana/), kas kvantificē pieņemšanas, ievadīšanas un vakances segšanas ķēdi, kurā šī metode ietek.
- **FCM stila mainības izmaksas**: zaudējumu vērtē tikai par faktisko laiku, kas vajadzīgs aizvietotāja atrašanai un uzņemšanai pilnā tempā — inženierijas "berzes periodu". Biznesa pamatojumam šis ir aizstāvamāks skaitlis, tieši tāpat kā FCM ir piesardzīgāka izvēle slimības izmaksu pētījumā.
- Pamatā esošā disciplīna ir tā pati, kas [alternatīvajās izmaksās](../alternatīvās-izmaksas/): vērtējiet izspiestu resursu pēc tā, kas patiešām zaudēts, nevis pēc virsraksta ilguma, reizināta ar likmi.

## Biežākās kļūdas

- **HCA un FCM jaukšana vienā analīzē vai tikai vienas ziņošana bez izvēles atklāšanas.** Vieni un tie paši prombūtnes dati atkarībā no metodes var dot 2 reizes un lielāku atšķirību ziņotajās izmaksās; izvēle jānorāda, nevis jāapglabā.
- **HCA lietošana sabiedrības perspektīvas pamatojumā, neatzīmējot to kā jutīguma analīzi.** NICE atsauces gadījums produktivitātes izmaksas skaidri izslēdz; sabiedrības perspektīvas HCA novērtējums pieder scenāriju analīzē, nevis virsraksta ICER.
- **Jebkuras metodes lietošana neapmaksātam vai ārpustirgus darbam (piem., aprūpei) bez koriģēšanas.** Abas metodes pieņem algas likmi kā vērtības aizstājēju, kas nepārnesas tīri uz darbu bez tirgus algas.

## Avoti

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
