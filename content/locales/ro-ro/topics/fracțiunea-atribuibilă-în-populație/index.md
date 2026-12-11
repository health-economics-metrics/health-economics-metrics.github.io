# Fracțiunea atribuibilă în populație (PAF)

PAF este proporția poverii unei boli sau a unui rezultat într-o populație care poate fi atribuită unei anumite expuneri la un factor de risc — partea care ar dispărea dacă expunerea ar fi eliminată complet. Transformă „acest factor de risc vă dublează șansele” într-un număr la nivel de populație pe care un comisionar poate planifica efectiv: câte cazuri și ce cost merită de fapt urmărite.

## De ce contează

Levin a introdus PAF în 1953 pentru a răspunde la o întrebare îngustă și concretă: dacă nimeni n-ar fuma, cât cancer pulmonar ar dispărea? Aceeași aritmetică dimensionează azi planificarea națională a prevenției, de la strategiile privind tutunul și obezitatea până la clasamentele factorilor de risc din studiul OMS Povara Globală a Bolii, deoarece un risc relativ singur nu spune nimic despre impact — un factor de risc vă poate dubla șansele unui eveniment rar și abia mișcă povara bolii în populație, sau poate ridica doar puțin șansele unui eveniment frecvent și totuși explica o parte uriașă din cazuri. PAF transformă „factorul de risc X este periculos” în „eliminarea factorului de risc X ar preveni atâtea cazuri pe an”, numărul de care are nevoie de fapt studiul de caz al unui program de prevenție. Vedeți [economia prevenției](../economia-prevenției/) pentru cât costă să acționați asupra acelui număr odată ce îl aveți.

## Matematica

```
PAF = prevalence_exposed × (relative_risk − 1) / (1 + prevalence_exposed × (relative_risk − 1))

prevalence_exposed = fraction of the population exposed to the risk factor (0–1)
relative_risk      = risk of the outcome in exposed vs. unexposed people (e.g. 2.5 = 2.5×)

Cases attributable = total_cases × PAF
```

PAF crește atât cu prevalența expunerii, cât și cu riscul relativ — un risc relativ modest ridicat (să zicem 1,5×) asociat unei expuneri foarte frecvente poate produce un PAF mai mare decât un risc relativ dramatic (să zicem 5×) asociat uneia rare. Acesta este tot motivul pentru care există ca număr distinct de riscul relativ.

## Exemplu lucrat

Un factor de risc este prezent la 30% dintr-o populație (`prevalence_exposed = 0.3`) și crește riscul rezultatului de 2,5 ori (`relative_risk = 2.5`):

```
PAF = 0.3 × (2.5 − 1) / (1 + 0.3 × (2.5 − 1))
    = 0.3 × 1.5 / (1 + 0.3 × 1.5)
    = 0.45 / 1.45
    ≈ 0.3103 (31.0%)

With 1,000 cases/year in the population:
Cases attributable = 1,000 × 0.3103 ≈ 310 cases/year
```

Puțin sub o treime din povara anuală a acestui rezultat este atribuibilă expunerii — eliminarea ei completă (plafonul teoretic; nicio intervenție reală nu elimină 100% din expunere) ar preveni aproximativ 310 din cele 1.000 de cazuri în fiecare an.

## Legătura cu ingineria software

PAF este versiunea epidemiologică a întrebării „cât din volumul nostru de incidente poate fi atribuit acestei singure cauze-rădăcină?” — aceeași formă de întrebare pe care o pun echipele când dimensionează o anumită clasă de lansări sau dependențe față de totalul incidentelor din producție, în loc să trateze fiecare incident ca la fel de meritoriu de remediat în același fel. O categorie de cauză-rădăcină prezentă într-o mare parte din lansări, cu doar un risc relativ modest de a provoca un incident, poate depăși o categorie rară cu risc relativ ridicat în ceea ce privește unde să cheltuiți mai întâi efortul de inginerie — exact intuiția PAF, tradusă.

## Capcane

- **Însumarea PAF între factori de risc**: PAF-urile mai multor factori care afectează același rezultat nu însumează 100% — pot depăși această valoare în total, deoarece factorii interacționează și împart căi cauzale. Tratați fiecare PAF ca „dacă doar acest factor ar fi eliminat”, niciodată ca o împărțire a riscului total.
- **Transplantarea riscului relativ între populații**: un risc relativ estimat într-o populație (altă prevalență de bază a expunerii, alți factori de confuzie) calculează un PAF înșelător când se aplică prevalenței expunerii din altă populație.
- **Confundarea PAF cu riscul atribuibil la expuși**: PAF este la nivel de populație și depinde de prevalența expunerii; riscul atribuibil la expuși este la nivel individual și nu depinde. Răspund la întrebări diferite — nu citați unul ca răspuns la celălalt.

## Surse

- Levin ML. "The occurrence of lung cancer in man." Acta Unio Int Contra Cancrum. 1953;9(3):531-41.
- Rockhill B, Newman B, Weinberg C. "Use and misuse of population attributable fractions." Am J Public Health. 1998;88(1):15-9.
