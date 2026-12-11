# Rentabilitatea socială a investiției (SROI)

SROI extinde [ROI](../rentabilitatea-investiției/) la rezultate pe care piețele nu le evaluează — bunăstare, legături sociale, impact asupra mediului — monetizându-le cu aproximări financiare, pentru *toate* părțile afectate.

## De ce contează

O mare parte din ceea ce produc intervențiile de sănătate și comunitare nu atinge niciodată o linie de buget: singurătate redusă, ușurare pentru îngrijitori, câștiguri de ocupare, demnitate. SROI, guvernată de cele șapte principii ale Social Value International (implicați părțile interesate, evaluați ce contează, nu supraestimați, fiți transparenți, verificați…), produce afirmații de tipul „3,20 £ de valoare socială pentru fiecare 1 £ investit”. Cerințele de valoare socială din achizițiile publice britanice fac dovezile de tip SROI relevante comercial: ofertele pentru contracte publice (inclusiv NHS) primesc puncte pentru valoarea socială demonstrată.

## Matematica

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

Factorii de ajustare sunt integritatea metodei: fără ei, SROI este ficțiune cu un semn valutar.

## Exemplu lucrat

O aplicație de împrietenire care leagă vârstnicii izolați de voluntari; costul programului 200.000 £/an; 1.500 de perechi active.

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

Observați că raportul este 96% bunăstare evaluată prin aproximări și 4% numerar real. Aceasta este o SROI legitimă — dar trebuie prezentată ca valoare socială, fără a lăsa vreodată să se înțeleagă că 1,7 mil. £ pot fi încasate.

## Legătura cu ingineria software

SROI este cadrul onest pentru munca de inginerie ai cărei beneficiari sunt în afara echipei care plătește: întreținerea de cod open-source, îmbunătățiri de accesibilitate, munca de platformă consumată de alte echipe, investiția în comunitatea de dezvoltatori. Mecanica transferabilă: identificați toate părțile interesate, monetizați cu aproximări declarate și aplicați reduceri pentru efect de balast/atribuire (s-ar fi întâmplat oricum acea corecție OSS? cât din câștig este munca voastră și cât a ecosistemului?). Disciplina *de a vă diminua propriile afirmații de impact* este ceea ce separă SROI de un număr de marketing.

## Capcane

- **Cumpărarea aproximării**: alegerea celei mai generoase evaluări disponibile a bunăstării.
- **Omiterea efectului de balast/atribuirii** — cea mai frecventă umflare, care adesea dublează raportul.
- **Compararea raportului între studii**: rapoartele SROI depind de metodă; comparați doar în cadrul aceluiași cadru coerent.
- **Prezentarea valorii sociale drept economii încasabile** către un deținător de buget.

## Surse

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
