# Analiza decizională multicriterială (MCDA)

Analiza decizională multicriterială (MCDA) este un model de scorare prin sumă ponderată folosit în evaluarea tehnologiilor medicale când un singur ICER/prag al disponibilității de a plăti nu surprinde tot ce contează pentru un decident: echitate, nevoie neacoperită, inovație, impact bugetar, severitatea bolii. Fiecare criteriu primește o pondere care reflectă importanța sa (obținută de la părțile interesate, ponderile însumând 1), fiecare opțiune primește un scor normalizat per criteriu (de obicei 0–1), iar scorul general este suma ponderată — aceeași formă matematică precum o fișă de scor pentru selectarea unui furnizor de software.

## De ce contează

MCDA este folosită în cadre precum EVIDEM și de unele organisme de evaluare pentru evaluarea medicamentelor orfane/boli rare, unde o abordare strictă cu prag cost-per-QALY este considerată prea îngustă pentru a surprinde tot ce contează într-o decizie. Grupul de lucru ISPOR pentru bune practici MCDA a formalizat ghidaj pentru obținerea ponderilor și scorurilor într-un mod justificabil, tocmai pentru că o decizie ponderată informal este ușor de construit și ușor de manipulat. Când o tehnologie medicală are cu adevărat dimensiuni de valoare pe care un singur [prag al disponibilității de a plăti](../pragurile-disponibilității-de-a-plăti/) nu le poate reprezenta — severitate, inovație, echitate —, MCDA oferă decidenților o structură explicită și auditabilă pentru a le combina, în locul unei judecăți nedeclarate.

## Matematica

```
MCDA score = Σ_i (weight_i × score_i)

weights should sum to 1 (elicited via stakeholder methods such as swing
weighting or the Analytic Hierarchy Process)
```

## Exemplu lucrat

Un comitet de evaluare acordă scoruri unei terapeutice digitale pe patru criterii:

```
Criterion                          Weight   Score   Weight × Score
Clinical benefit                   0.4      0.8     0.32
Cost impact                        0.3      0.5     0.15
Disease severity / unmet need      0.2      0.9     0.18
Innovation                         0.1      0.6     0.06
                                    ─────                ─────
                                    1.0                  0.71
```

Ponderile însumează 1,0 (0,4 + 0,3 + 0,2 + 0,1), iar scorul MCDA este 0,71 (0,32 + 0,15 + 0,18 + 0,06). Comitetul compară 0,71 cu un prag convenit dinainte sau îl ierarhizează față de tehnologii concurente scorate la fel.

## Legătura cu ingineria software

Aceasta este exact aceeași matematică precum o fișă de scor ponderată pentru selectarea furnizorului, o matrice de evaluare RFP sau un model de prioritizare a funcționalităților — vedeți [construiește vs cumpără](../construiește-vs-cumpără/), un caz clasic de utilizare a fișei de scor ponderate în achizițiile de software. Merită comparată și cu [WSJF și CD3](../wsjf-și-cd3/): WSJF/CD3 este o metodă de prioritizare bazată pe *raport* (costul întârzierii împărțit la mărimea sau durata lucrării), în timp ce MCDA este o *sumă* ponderată. MCDA și WSJF/CD3 sunt două răspunsuri structural diferite la „cum ierarhizăm opțiuni concurente”, iar a ști pe care îl cere de fapt o decizie — valoare aditivă pe criterii independente sau densitate de valoare pe unitatea de capacitate rară — contează mai mult decât care formulă pare mai riguroasă.

## Capcane

- **Bias în obținerea ponderilor**: cine stabilește ponderile predetermină efectiv ierarhia, așa că o „formulă” poate spăla o decizie politică sau comercială într-un calcul obiectiv. Documentați cine a stabilit ponderile și cum.
- **Dubla numărare a unui criteriu deja surprins altundeva**: scorarea „cost-eficacității” ca un criteriu și, *separat*, a „impactului de cost” supraponderează banii față de celelalte criterii fără ca cineva să intenționeze.
- **Falsă precizie**: un scor ponderat cu două zecimale (0,71) sugerează mai multă rigoare decât susțin evaluările 0–10 ale părților interesate de la bază, iar variabilitatea între evaluatori adesea nu este raportată deloc.

## Surse

- Thokala P, Devlin N, Marsh K, et al. "Multiple Criteria Decision Analysis for Health Care Decision Making — An Introduction: Report 1 of the ISPOR MCDA Emerging Good Practices Task Force." Value Health. 2016;19(1):1-13.
- Goetghebeur MM, Wagner M, Khoury H, et al. "Evidence and Value: Impact on DEcisionMaking — the EVIDEM framework and potential applications." BMC Health Serv Res. 2008;8:270.
