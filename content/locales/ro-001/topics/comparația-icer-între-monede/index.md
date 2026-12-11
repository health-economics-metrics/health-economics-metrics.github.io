# Comparația ICER între monede

Compararea unui [ICER](../raportul-incremental-cost-eficacitate/) calculat în moneda unei țări cu [pragul disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/) al altei țări — sau combinarea datelor de cost culese într-un studiu multinațional — necesită un pas explicit și auditabil de conversie valutară. Dacă greșiți metoda de conversie, aceleași dovezi pot inversa o decizie de adoptare, deși nimic din datele clinice sau de cost nu s-a schimbat.

## De ce contează

Ghidul de metode ISPOR pentru studiile clinice multinaționale (Willke et al., *Health Economics*, 1998) recomandă conversia costurilor resurselor folosind **paritatea puterii de cumpărare (PPP)** — nu cursurile de schimb de piață — când se compară valoarea economică reală a resurselor între țări și rezervarea cursurilor de schimb de piață pentru ceea ce sunt de fapt: modelarea fluxurilor reale de plăți transfrontaliere. Confundarea lor este una dintre cele mai frecvente erori de metodologie în evaluarea multinațională, tocmai pentru că ambele arată ca „cursul de schimb” pentru cine nu a citit ghidul, iar o foaie de calcul nu vă oprește să greșiți.

## Matematica

```
icer_in_local_currency = convert(icer_in_source_currency, conversion_factor)

conversion_factor should be:
  PPP conversion factor  — for comparing real economic value of resources
                            across countries (ISPOR-recommended for
                            multinational CEA)
  market FX rate         — only for actual cross-border cash payments

adopt if icer_in_local_currency < local_threshold
```

Regula de decizie în sine este obișnuita [regulă a pragului ICER](../pragurile-disponibilității-de-a-plăti/) — `adopt if ICER < λ` — întrebarea metodologică pe care o tratează acest subiect privește în întregime *ce factor de conversie* produce cifra `icer_in_local_currency` la care se aplică regula.

## Exemplu lucrat

ICER-ul unui medicament dintr-un studiu din SUA este 45.000 $/QALY. O țară importatoare ipotetică își stabilește un prag ilustrativ de 34.000 £/QALY (cifră ipotetică specifică țării, doar pentru acest exemplu — pragurile reale diferă între țări și se schimbă în timp și trebuie întotdeauna citate cu sursă și dată).

**Folosind un factor de conversie PPP de 0,72** (ilustrativ, doar pentru acest exemplu): 45.000 $ × 0,72 = 32.400 £/QALY. 32.400 £ &lt; 34.000 £ → **adoptare**.

**Folosind în schimb un curs de piață de 0,79** (ilustrativ): 45.000 $ × 0,79 = 35.550 £/QALY. 35.550 £ > 34.000 £ → **respingere**.

Același ICER de bază de 45.000 $/QALY duce la adoptare prin conversie PPP și la respingere prin conversie la cursul de piață. Aceasta este ilustrarea concretă a motivului pentru care ghidul ISPOR tratează alegerea factorului de conversie ca având consecințe metodologice — nu ca pe un detaliu de rotunjire și nu ca pe ceva de lăsat implicit într-o formulă de foaie de calcul pe care nimeni nu o verifică.

## Legătura cu ingineria software

Aceasta este oglinda din economia sănătății a unui domeniu ingineresc bine cunoscut: corectitudinea prețurilor în mai multe monede în software-ul comercial (i18n/l10n), unde o pagină de prețuri SaaS nu trebuie niciodată să compare în tăcere o sumă în `$` cu un preț în `£`. Garanția la nivel de tip pe care o oferă un tip `Money` bine construit — metode de comparare care refuză să compare monede nepotrivite, impunând mai întâi un pas explicit de conversie — este o paralelă directă din ingineria software cu punctul metodologic de aici: nu comparați cifre neconvertite între monede și nu lăsați pasul de conversie implicit sau nedocumentat.

## Capcane

- **Compararea tăcută a sumelor în monede diferite**: lucrul ad-hoc în foi de calcul care scade sau compară o cifră în dolari cu una în lire fără un pas de conversie — o clasă de erori pe care un tip `Money` conștient de monedă o prinde prin construcție, în loc să o lase ca eroare tăcută.
- **Confundarea cursului de piață cu PPP**: cea mai frecventă eroare de metode în evaluarea multinațională conform ghidului ISPOR — cele două numere pot diferi substanțial și răspund la întrebări diferite (valoare economică reală față de flux real de numerar).
- **Nedatarea cursului sau a indicelui PPP folosit**: ambele se mișcă în timp, deci orice factor de conversie citat trebuie datat în același mod în care acest depozit datează celelalte cifre de referință (valorile carbonului din Green Book, valoarea unui deces prevenit și așa mai departe).

## Surse

- Willke RJ, Glick HA, Polsky D, Schulman K. "Estimating country-specific cost-effectiveness from multinational clinical trials." *Health Economics*. 1998;7(6):481-93.
- OECD, Purchasing Power Parities (PPP) data. <https://www.oecd.org/en/data/indicators/purchasing-power-parities-ppp.html>
