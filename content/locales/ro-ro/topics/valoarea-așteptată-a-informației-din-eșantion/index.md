# Valoarea așteptată a informației din eșantion (EVSI)

EVSI este valoarea unui *studiu propus specific* — un anumit design, o anumită mărime a eșantionului — înainte de a fi efectuat, spre deosebire de [EVPI](../valoarea-așteptată-a-informației-perfecte/), care evaluează eliminarea completă a incertitudinii. EVSI răspunde la întrebarea cu care se confruntă de fapt un finanțator de cercetare: „merită *acest* studiu, la *această* mărime, costul său?”

## De ce contează

EVPI vă spune plafonul valorii pe care o poate avea orice cercetare; nu vă spune niciodată dacă studiul din fața voastră trece de ștachetă. Un finanțator național care alege între un pilot cu 50 de pacienți și un studiu definitiv cu 500 de pacienți trebuie să știe cât valorează *fiecare design concret*, nu doar valoarea omniscienței. EVSI furnizează acest număr și, pentru că crește odată cu mărimea eșantionului, permite finanțatorului să găsească mărimea eșantionului care maximizează beneficiul net așteptat, în loc să ghicească.

De aceea EVSI este întotdeauna mai mic sau egal cu EVPI: un eșantion finit poate rezolva incertitudinea doar parțial, iar un studiu care pare să valoreze mai mult decât informația perfectă este semn că calculul este greșit, nu un rezultat real.

## Matematica

```
General:
EVSI(n) = E_data[ max_d E_θ|data[NB(d,θ)] ]  −  max_d E_θ[NB(d,θ)]
  (nested expectation: outer over possible study results, inner over the
  posterior belief about θ after seeing that result — usually estimated by
  nested Monte Carlo / Bayesian updating over probabilistic sensitivity
  analysis draws)

Closed-form normal approximation (single uncertain parameter, conjugate
normal-normal model — a standard shortcut, not exact for every model):
EVSI(n) = EVPI × n / (n + n0)

n  = proposed study's sample size
n0 = "prior-equivalent sample size" — the size of an imaginary sample that
     would carry the same information as the current prior, derived from
     the ratio of data variance to prior variance
ENBS(n) = EVSI(n) − Cost(n)
Population EVSI = per-decision EVSI × decisions affected
```

Forma generală este o așteptare imbricată, deoarece rezultatul viitor al unui studiu este el însuși incert: trebuie să faceți media peste fiecare set de date posibil pe care l-ar putea produce studiul și, pentru fiecare, să recalculați cea mai bună decizie având în vedere convingerea actualizată (posterioară). Aproximația normală în formă închisă schimbă acest cost de calcul pe un singur raport, valid când parametrul incert și datele sunt (aproximativ) distribuite normal și conjugate — o comoditate, nu o lege universală. Monte Carlo imbricat complet este metoda de uz general când această ipoteză nu se respectă. Vedeți [analiza de sensibilitate probabilistică](../analiza-de-sensibilitate-probabilistică/) pentru extragerile PSA din care se estimează de obicei EVSI.

## Exemplu lucrat

Pornind de la exemplul [EVPI](../valoarea-așteptată-a-informației-perfecte/) — lansarea unui asistent AI de documentare pentru 5.000 de clinicieni, unde EVPI era de 1,2 mil. £ — exprimăm același EVPI în lire întregi: **EVPI = 1.200.000 £**.

Se propune un studiu-pilot cu 50 de clinicieni. Din raportul dintre varianța convingerii anterioare și precizia de măsurare a pilotului, mărimea eșantionului echivalent anterior este `n0 = 75`:

```
EVSI(50) = 1,200,000 × 50 / (50 + 75)
         = 1,200,000 × 50 / 125
         = 1,200,000 × 0.4
         = £480,000
```

Pilotul costă 120.000 £:

```
ENBS = EVSI − Cost = 480,000 − 120,000 = £360,000
```

Un ENBS clar pozitiv: finanțați pilotul. Dacă aceeași decizie de achiziție se repetă în 3 trusturi regionale similare, valoarea pilotului se multiplică:

```
Population EVSI = 480,000 × 3 = £1,440,000
```

## Legătura cu ingineria software

EVSI este economia alegerii *cât de mare* să fie un pilot sau un test A/B, nu doar dacă să îl rulați:

- **Mărimea eșantionului ca decizie de investiție.** Un beta cu 50 de utilizatori și o lansare etapizată la 5.000 sunt „studii” diferite, cu EVSI și costuri diferite — EVSI permite compararea pe aceeași bază, în loc să presupuneți „mai multe date sunt mereu mai bune”.
- **ENBS, nu doar EVSI, este testul de comandare.** Un studiu cu EVSI mare, dar cu un cost care îl consumă în cea mai mare parte, este o propunere slabă; regula de decizie este beneficiul net așteptat al eșantionării, exact cum un studiu de caz scade costul din beneficiu în loc să raporteze doar beneficiul.
- **Randamentele descrescătoare sunt explicite.** Deoarece EVSI(n) crește cu `n/(n+n0)`, dublarea mărimii unui pilot nu îi dublează niciodată valoarea — o versiune formală a instinctului ingineresc că un experiment mai mare are o valoare marginală descrescătoare a informației.

## Capcane

- **Aplicarea aproximației normale în afara ipotezelor sale.** Este valabilă doar pentru o incertitudine aproximativ conjugată, cu un singur parametru; un model de decizie cu adevărat neliniar sau cu mai mulți parametri necesită Monte Carlo imbricat complet, nu această scurtătură.
- **Compararea EVSI doar cu costul în numerar.** EVSI trebuie cântărit față de costul *complet* al studiului, inclusiv costul propriu al întârzierii deciziei — vedeți [costul întârzierii](../costul-întârzierii/) — nu doar factura studiului.
- **Tratarea EVSI &gt; EVPI drept constatare reală.** EVSI nu poate depăși niciodată EVPI prin construcție; un calcul care produce asta este o eroare de modelare, nu o descoperire.

## Surse

- Ades AE, Lu G, Claxton K. "Expected value of sample information calculations in medical decision modeling." Medical Decision Making 2004;24(2):207-27.
- Willan AR, Pinto EM. "The value of information and optimal clinical trial design." Statistics in Medicine 2005;24(12):1791-806.
- Strong M, Oakley JE. "When is a model-based value of information analysis feasible?" Medical Decision Making 2014.
