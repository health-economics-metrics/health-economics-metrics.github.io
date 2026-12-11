# Abordarea capitalului uman față de metoda costurilor de fricțiune

Acestea sunt cele două metode concurente de evaluare a productivității pierdute — din cauza bolii, dizabilității sau decesului — în studiile de cost al bolii și de cost-beneficiu. Abordarea capitalului uman (HCA) evaluează toată producția pierdută pe întreaga durată a absenței la nivelul salariului; metoda costurilor de fricțiune (FCM) o evaluează doar pentru perioada mai scurtă de care un angajator are efectiv nevoie pentru a restabili producția. Alegerea dintre ele schimbă o estimare a costurilor indirecte de două ori sau mai mult.

## De ce contează

Costurile indirecte (de productivitate) sunt printre cele mai contestate poziții din economia sănătății tocmai pentru că cele două metode standard diferă atât de mult. HCA tratează fiecare zi de absență ca pe o zi de producție pe care economia o pierde cu adevărat, evaluată la salariul întreg pe toată durata — sau, pentru deces ori dizabilitate permanentă, pe restul vieții active. FCM susține că într-o economie cu șomaj și rezerve pe piața muncii, cea mai mare parte a unei absențe lungi nu reduce efectiv producția națională odată ce angajatorul a instruit un înlocuitor sau a redistribuit munca; doar „perioada de fricțiune” — timpul necesar pentru a readuce producția la nivelul anterior — reprezintă o pierdere reală. FCM produce deci estimări sistematic mai mici și mai conservatoare decât HCA, iar cele două metode nu sunt note de subsol interschimbabile: sunt teorii economice diferite despre ce înseamnă „productivitate pierdută”. De aceea și [cazul de referință NICE](../evaluarea-tehnologiilor-medicale/) exclude implicit costurile de productivitate, raportându-le, dacă o face, ca o analiză de sensibilitate separată din perspectivă societală, în loc să le amestece în ICER-ul cazului de referință — vedeți [perspectiva analizei](../perspectiva-analizei/).

## Matematica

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

Întregul dezacord dintre cele două metode stă în `min()`: HCA nu plafonează niciodată `days_lost`, deci costul continuă să crească pe toată absența, în timp ce FCM plafonează zilele numărate la perioada de fricțiune, oricât de lungă ar fi absența reală.

## Exemplu lucrat

Un angajat lipsește de la muncă `days_lost = 180` zile și câștigă `daily_wage = £150`.

**Abordarea capitalului uman**:

```
HCA_cost = 150 × 180 = £27,000
```

**Metoda costurilor de fricțiune**, folosind o perioadă de fricțiune `friction_period_days = 85` (reperul istoric olandez iMTA, conform reestimării periodice a ghidului):

```
FCM_cost = 150 × min(180, 85) = 150 × 85 = £12,750
```

Cele 12.750 £ ale FCM sunt sub jumătate din cele 27.000 £ ale HCA pentru *aceeași* absență — doar alegerea metodei schimbă material un caz de cost al bolii, înainte de a atinge vreo altă ipoteză.

## Legătura cu ingineria software

Aceasta se suprapune direct pe modul în care o echipă evaluează plecarea unui inginer:

- **Calculul costului de fluctuație în stil HCA**: evaluarea pierderii ca salariu integral al inginerului plecat pe toată durata în care postul rămâne vacant. Este versiunea naivă a majorității modelelor de cost al fluctuației și supraestimează pierderea din același motiv pentru care HCA supraestimează pierderea de productivitate — presupune că acea capacitate vacantă ar fi fost pe deplin productivă tot timpul și că nimic altceva nu a absorbit golul. Vedeți [retenția forței de muncă](../retenția-forței-de-muncă/), care cuantifică lanțul recrutare/integrare/acoperire a posturilor vacante pe care îl alimentează această metodă.
- **Calculul în stil FCM**: evaluarea pierderii doar pentru timpul efectiv de ocupare și pregătire a unui înlocuitor — „perioada de fricțiune” inginerească. Este numărul mai ușor de susținut într-un studiu de caz, exact cum FCM este alegerea mai conservatoare într-un studiu de cost al bolii.
- Disciplina de bază este aceeași ca în [costul de oportunitate](../costul-de-oportunitate/): evaluați o resursă înlocuită prin ceea ce se pierde cu adevărat, nu printr-o durată de titlu înmulțită cu un tarif.

## Capcane

- **Amestecarea HCA și FCM în aceeași analiză sau raportarea doar uneia fără a dezvălui alegerea.** Aceleași date de absență pot produce o diferență de peste 2× în costul raportat în funcție de metodă; alegerea trebuie declarată, nu îngropată.
- **Folosirea HCA într-un caz din perspectivă societală fără a-l marca drept analiză de sensibilitate.** Cazul de referință NICE exclude explicit costurile de productivitate; o estimare HCA din perspectivă societală aparține unei analize de scenarii, nu ICER-ului principal.
- **Aplicarea oricăreia dintre metode la muncă neplătită sau în afara pieței (de ex. îngrijire) fără ajustare.** Ambele presupun salariul ca aproximare a valorii, ceea ce nu se transferă curat la o muncă fără salariu de piață.

## Surse

- Koopmanschap MA, Rutten FFH, van Ineveld BM, van Roijen L. "The friction cost method for measuring indirect costs of disease." Journal of Health Economics 1995;14(2):171-89.
- Drummond MF, Sculpher MJ, Claxton K, Stoddart GL, Torrance GW. "Methods for the Economic Evaluation of Health Care Programmes." 4th ed. Oxford University Press — topic on productivity costs.
- NICE health technology evaluations manual (PMG36) — reference-case perspective and optional societal-perspective guidance. <https://www.nice.org.uk/process/pmg36>
