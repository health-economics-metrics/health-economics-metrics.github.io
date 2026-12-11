# Retenția forței de muncă

Economia retenției forței de muncă cuantifică cât costă fluctuația personalului un sistem de sănătate — recrutare, integrare, acoperirea posturilor vacante — și, prin urmare, cât valorează un software care reduce epuizarea administrativă. Epuizarea din cauza sarcinilor administrative repetitive de date este un factor principal al fluctuației de personal și al absențelor medicale în NHS.

## De ce contează

Când un clinician pleacă, trustul plătește de trei ori: ca să recruteze un înlocuitor (publicitate, comisioane de agenție, interviuri), ca să îl integreze (luni de productivitate redusă, supervizare) și ca să acopere între timp postul vacant — de obicei cu personal de agenție sau suplinitori la de 2–3 ori tarifele Agenda for Change (vedeți [costurile de externalizare evitabile](../costurile-de-externalizare-evitabile/) și [economiile ferme care eliberează numerar](../economii-ferme-care-eliberează-numerar/)). Fiindcă fluctuația costă numerar real, îmbunătățirile retenției sunt printre puținele beneficii de personal pe care un director financiar le poate încasa. Fricțiunea administrativă se numără constant printre cei mai citați factori ai epuizării clinice, ceea ce o face un cost abordabil prin software.

## Matematica

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

Lanțul cauzal are două verigi estimate — software → epuizare/fricțiune și epuizare → fluctuație —, așa că dovediți-le pe ambele (sondaje de personal înainte/după; asocieri publicate epuizare-plecare) și păstrați Δ revendicat modest.

## Exemplu lucrat

Un trust angajează 1.200 de asistenți medicali; fluctuație 11%/an. Costul per persoană plecată:

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

Un software care reduce povara documentării (evaluări autocompletate, autentificare unică, dictare) mișcă plauzibil fluctuația cu 1 punct procentual:

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

O afirmație de 1 punct sprijinită pe scoruri de fricțiune din sondajele de personal este credibilă; una de 4 puncte nu este. Rulați [diagrama tornado](../analiza-de-sensibilitate/) pe Δfluctuație: domină tot restul modelului.

## Legătura cu ingineria software

Matematica retenției în inginerie este identică și mai prost documentată: înlocuirea unui inginer senior costă 6–12 luni de salariu încărcat (recrutare, pregătire, context pierdut), deci o organizație de 200 de oameni cu o rată de plecare de 15% arde milioane anual pe fluctuație. Investiția în experiența dezvoltatorului ([SPACE și DevEx](../space-și-devex/)) este analogul direct al ușurării poverii documentării pentru asistenți — și ar trebui justificată la fel: scoruri de fricțiune măsurate, un efect modest revendicat asupra plecărilor, cost per persoană plecată din propriile date financiare. Disciplina din economia sănătății de copiat este *calcularea onestă a costului plecării*, în loc de certuri despre dacă oamenii „chiar” pleacă din cauza instrumentelor.

## Capcane

- **Atribuirea întregii mișcări a fluctuației intervenției voastre** — piața muncii mișcă fluctuația mult mai mult decât software-ul; folosiți grupuri de control sau cel puțin ajustarea pentru tendința sectorului.
- **Dubla numărare**: economiile din retenție și din cheltuiala de agenție se suprapun (acoperirea posturilor *este* cheltuială de agenție); reconciliați liniile.
- **Ignorarea decalajului**: plecările determinate de epuizare răspund la schimbări de fricțiune în 1–2 ani, nu în trimestrul următor.

## Surse

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
