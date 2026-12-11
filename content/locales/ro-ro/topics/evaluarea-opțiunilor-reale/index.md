# Evaluarea opțiunilor reale

Evaluarea opțiunilor reale aplică logica de preț a opțiunilor financiare la decizii de investiții reale (nu din piețele financiare) — mai exact, la *opțiunea de a extinde* ulterior un proiect dacă reușește, fără a fi obligat să o faceți. Un model binomial simplificat cu o singură perioadă (Cox, Ross, Rubinstein, 1979) evaluează direct această flexibilitate, transformând „să lansăm mic și vedem” dintr-o intuiție într-un număr inclus în preț.

## De ce contează

Un calcul NPV static evaluează un proiect ca pe un pariu totul-sau-nimic: finanțați sau nu, la scara de azi, pentru totdeauna. Proiectele reale — și mai ales lansările etapizate de sănătate digitală — rareori se joacă așa: un sistem de sănătate poate finanța un pilot mic, poate urmări ce se întâmplă și poate angaja bani în plus doar dacă funcționează. Această flexibilitate are valoare reală, iar ignorarea ei subevaluează sistematic investițiile etapizate față de cele unice, exact invers pentru procesele de achiziții care răsplătesc propunerea etapizată ce pare mai sigură. Evaluarea opțiunilor reale atribuie un preț flexibilității în sine, astfel încât o propunere etapizată să poată fi comparată corect cu o alternativă cu angajament integral, în loc să fie penalizată fiindcă pare mai mică pe o linie NPV naivă.

## Matematica

```
Risk-neutral probability of the "up" state:
  p = ((1 + risk_free_rate) − down_factor) / (up_factor − down_factor)

Expansion payoff in each state (floored at zero — expanding is optional):
  payoff_up   = max(project_value × up_factor   − expansion_cost, 0)
  payoff_down = max(project_value × down_factor − expansion_cost, 0)

Option value (discounted expected payoff):
  option_value = (p × payoff_up + (1 − p) × payoff_down) / (1 + risk_free_rate)

Expanded NPV = static_npv + option_value
```

Valoarea proiectului fie crește (`up_factor`), fie scade (`down_factor`) până la următorul punct de decizie. Extinderea se exercită doar dacă este profitabilă în acea stare — pragul de zero al câștigului este ceea ce face din aceasta o *opțiune* reală, nu o obligație. Pentru evaluarea opțiunii de a aduna mai întâi informații, în loc de opțiunea de a extinde mai târziu, vedeți [valoarea așteptată a informației perfecte](../valoarea-așteptată-a-informației-perfecte/). Pentru costul așteptării acelei decizii, vedeți [costul întârzierii](../costul-întârzierii/).

## Exemplu lucrat

Un pilot de serviciu digital cu `project_value = £1,000,000`, cu o posibilă creștere la 1,5× sau scădere la 0,5× până la următorul punct de decizie, o rată fără risc de 8% și un cost de extindere de 600.000 £:

```
p = (1.08 − 0.5) / (1.5 − 0.5) = 0.58

payoff_up   = max(1,000,000 × 1.5 − 600,000, 0) =  900,000
payoff_down = max(1,000,000 × 0.5 − 600,000, 0) = max(−100,000, 0) = 0

The floor matters: the option would NOT be exercised if the market
disappoints — the £600,000 expansion cost exceeds the £500,000 the
project would be worth in the down state.

option_value = (0.58 × 900,000 + 0.42 × 0) / 1.08
             = 522,000 / 1.08
             ≈ £483,333.33
```

Adăugând valoarea opțiunii la o bază NPV statică de 200.000 £: NPV extins = 200.000 + 483.333,33 ≈ **683.333,33 £**. Raportarea doar a NPV static de 200.000 £, fără această valoare a opțiunii, ar subestima valoarea reală a proiectului etapizat de peste două ori.

## Legătura cu ingineria software

Aceasta este versiunea formală a „lansează acum o versiune minimă, păstrează opțiunea de a investi mai mult dacă prinde” — direct relevantă pentru lansarea etapizată a unui produs de sănătate digitală, structural paralelă cu [costul întârzierii](../costul-întârzierii/) și cu încadrarea secvențierii sub incertitudine din [WSJF/CD3](../wsjf-și-cd3/) și complementară [valorii așteptate a informației perfecte](../valoarea-așteptată-a-informației-perfecte/) și [valorii așteptate a informației din eșantion](../valoarea-așteptată-a-informației-din-eșantion/) — toate trei atribuie un preț flexibilității sau informației în condiții de incertitudine, din unghiuri diferite.

## Capcane

- **Împrumutarea prețurilor neutre la risc fără ipoteza de activ tranzacționat pe care se bazează**: modelele de opțiuni reale împrumută probabilitatea neutră la risc din evaluarea opțiunilor financiare, care presupune că valoarea de bază este un activ *tranzacționat* — pentru un proiect real netranzacționat aceasta este o comoditate de modelare, nu un fapt de piață literal.
- **Tratarea `up_factor`/`down_factor` ca parametri liberi**: intrările binomiale de creștere/scădere sunt ele însele ipoteze care necesită justificare, nu parametri liberi aleși pentru a obține răspunsul dorit.
- **Raportarea doar a valorii opțiunii**: valoarea opțiunilor reale se *adaugă* la NPV static al unui proiect independent — o greșeală frecventă este raportarea doar a valorii opțiunii și renunțarea la cazul de bază, ceea ce supraestimează cazul dacă NPV static este negativ și îl subestimează (ca în exemplul de mai sus) când NPV static este omis complet.

## Surse

- Cox JC, Ross SA, Rubinstein M. "Option pricing: a simplified approach." J Financ Econ. 1979;7(3):229-63.
- Trigeorgis L. *Real Options: Managerial Flexibility and Strategy in Resource Allocation*. MIT Press. 1996.
- Driffield T, Smith PC. "A real options approach to watchful waiting: theory and an illustration." Med Decis Making. 2007;27(2):178-88 — ties real options directly to a health-economics decision context. <https://pubmed.ncbi.nlm.nih.gov/17395932/>
