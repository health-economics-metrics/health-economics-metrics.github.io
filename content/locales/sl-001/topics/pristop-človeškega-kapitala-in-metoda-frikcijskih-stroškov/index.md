# Pristop človeškega kapitala in metoda frikcijskih stroškov

To sta konkurenčni metodi vrednotenja izgubljene produktivnosti — zaradi bolezni, invalidnosti ali smrti — v študijah stroškov bolezni ter stroškov in koristi. Pristop človeškega kapitala (HCA) vrednoti ves izgubljeni učinek za celotno trajanje odsotnosti po plačni postavki; metoda frikcijskih stroškov (FCM) ga vrednoti le za krajše obdobje, ki ga delodajalec dejansko potrebuje, da obnovi proizvodnjo. Izbira med njima spremeni oceno posrednih stroškov za dvakrat ali več.

## Zakaj je to pomembno

Posredni stroški (stroški produktivnosti) so ena najbolj spornih postavk zdravstvene ekonomike prav zato, ker se standardni metodi tako močno razhajata. HCA vsak dan odsotnosti obravnava kot dan učinka, ki ga gospodarstvo resnično izgubi, vrednoten po polni plači za celotno trajanje — pri smrti ali trajni invalidnosti pa za preostalo delovno dobo. FCM trdi, da v gospodarstvu z brezposelnostjo in rezervami na trgu dela večina dolge odsotnosti nacionalnega proizvoda dejansko ne zmanjša, ko delodajalec usposobi nadomestnega delavca ali prerazporedi delo; resnično izgubo predstavlja le „frikcijsko obdobje“ — čas do obnovitve proizvodnje na prejšnjo raven. FCM zato daje sistematično nižje in previdnejše ocene posrednih stroškov kot HCA in metodi nista zamenljivi opombi: gre za različni ekonomski teoriji o tem, kaj pomeni „izgubljena produktivnost“. Zato [referenčni primer NICE](../vrednotenje-zdravstvenih-tehnologij/) stroške produktivnosti privzeto izključuje in jih, če sploh, poroča kot ločeno analizo občutljivosti z družbene perspektive, namesto da bi jih vmešal v ICER referenčnega primera — glejte [perspektivo analize](../perspektiva-analize/).

## Matematika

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

Celotno nesoglasje med metodama tiči v `min()`: HCA `days_lost` nikoli ne omeji, zato strošek raste vso odsotnost, FCM pa štete dneve omeji na frikcijsko obdobje, naj dejanska odsotnost traja še tako dolgo.

## Praktični primer

Zaposleni je z dela odsoten `days_lost = 180` dni in zasluži `daily_wage = £150`.

**Pristop človeškega kapitala**:

```
HCA_cost = 150 × 180 = £27,000
```

**Metoda frikcijskih stroškov** s frikcijskim obdobjem `friction_period_days = 85` (zgodovinsko nizozemsko merilo iMTA, kot ga smernice občasno na novo ocenijo):

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

12.750 £ po FCM je manj kot polovica od 27.000 £ po HCA za *isto* odsotnost — že sama izbira metode bistveno spremeni utemeljitev stroškov bolezni, preden se dotaknete katere koli druge predpostavke.

## Povezava s programskim inženirstvom

To se neposredno preslika v to, kako ekipa vrednoti odhod inženirja:

- **Vrednotenje fluktuacije v slogu HCA**: izguba se vrednoti kot polna plača odišlega inženirja, dokler je mesto prazno. To je naivna različica večine modelov stroškov fluktuacije in izgubo precenjuje iz istega razloga, kot HCA precenjuje izgubo produktivnosti — predpostavlja, da je bila prazna zmogljivost ves čas polno produktivna in da nič drugega ni prevzelo rezerve. Glejte [ohranjanje zaposlenih](../ohranjanje-zaposlenih/), ki ovrednoti verigo zaposlovanja, uvajanja in pokrivanja prostega mesta, v katero se ta metoda vliva.
- **Vrednotenje fluktuacije v slogu FCM**: izguba se vrednoti le za dejanski čas, potreben za nadomestitev in uvajanje naslednika — inženirsko „frikcijsko obdobje“. To je bolj zagovorljiva številka za poslovno utemeljitev, natanko tako kot je FCM previdnejša izbira v študiji stroškov bolezni.
- Disciplina v ozadju je ista kot pri [oportunitetnih stroških](../oportunitetni-stroški/): izrinjeni vir vrednotite po tem, kar je resnično izgubljeno, ne po naslovnem trajanju, pomnoženem s postavko.

## Pasti

- **Mešanje HCA in FCM v eni analizi ali poročanje le ene brez razkritja izbire.** Isti podatki o odsotnosti lahko glede na metodo dajo več kot dvakratno razliko v poročanem strošku; izbiro je treba navesti, ne zakopati.
- **Uporaba HCA za primer z družbeno perspektivo brez oznake, da gre za analizo občutljivosti.** Referenčni primer NICE stroške produktivnosti izrecno izključuje; ocena HCA z družbene perspektive sodi v analizo scenarijev, ne v naslovni ICER.
- **Uporaba katere koli metode za neplačano ali netržno delo (npr. oskrbovanje) brez prilagoditve.** Obe metodi predpostavljata plačno postavko kot približek vrednosti, kar se na delo brez tržne plače ne prenese čisto.

## Viri

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
