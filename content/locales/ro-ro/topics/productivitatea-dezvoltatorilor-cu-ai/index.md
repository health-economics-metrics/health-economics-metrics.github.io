# Productivitatea dezvoltatorilor cu AI

Metrici pentru ce face efectiv asistența AI la programare cu rezultatele inginerești: rate de acceptare a sugestiilor, accelerări din studii controlate, debit de PR și retenția codului. Baza de dovezi este cu adevărat contradictorie — ceea ce o face un studiu de caz perfect pentru distincția eficacitate vs eficiență în practică, pentru care a fost construită economia sănătății.

## De ce contează

Cele mai citate două studii controlate indică direcții opuse:

- **Peng et al. 2023 (studiu randomizat GitHub Copilot)**: dezvoltatorii au finalizat o sarcină de server HTTP de la zero cu **55,8% mai repede** cu Copilot (1h11m față de 2h41m, n=95).
- **Studiul randomizat METR 2025**: dezvoltatori open-source experimentați care lucrau la *propriile depozite mature* au fost cu **19% mai lenți** cu instrumentele AI de la începutul lui 2025 (16 dezvoltatori, 246 de sarcini) — deși *credeau* că sunt cu 20% mai rapizi.

Ambele sunt studii bune. Contradicția este constatarea: eficacitatea la sarcini de la zero nu se transferă în eficiență pe baze de cod mature, iar beneficiul *perceput* nu poate înlocui beneficiul măsurat. Medicina are nume pentru ambele fenomene (studii explicative vs pragmatice; problema placebo) și mecanisme pentru a le gestiona.

## Matematica

```
Acceptance rate  = accepted suggestions / shown suggestions
                   (GitHub telemetry ~30% avg; varies: SQL 45%, Python 35%, JS 28%)
Retention rate   = AI code surviving to merge / accepted AI code (~88% reported)
Speedup          = (t_control − t_AI) / t_control  (from controlled comparison ONLY)
Throughput delta = Δ merged PRs/dev/week (GitHub/Accenture field data: +8.7%)

Value model     = devs × time saved × loaded rate × utilization factor
                  — every term needs local measurement; see the tornado in
                  sensitivity-analysis.md, where time-saved dominates all
                  other parameters combined
```

## Exemplu lucrat

O organizație de 500 de dezvoltatori pilotează un asistent cu un control adecvat (echipe potrivite, 3 luni, metrici preînregistrate):

```
Pilot result: PR cycle time −18%; merged PRs +6%; CFR unchanged;
              self-reported time saved 45 min/day; measured task-level ≈ 15 min/day

Value the MEASURED number: 500 × 0.25h × 220d × £60 × 0.6 utilization
                          ≈ £990,000/year capacity (non-cash-releasing)
Cost: 500 × £39/mo × 12 ≈ £234,000/year
Net capacity ratio ≈ 4:1 — fundable, at one-third the self-reported claim.
```

Diferența de 3× dintre perceput și măsurat este constatarea METR în lumea reală; un buget bazat pe autoraportare ar fi triplat linia de beneficiu.

## Legătura cu ingineria software

Importurile din economia sănătății pentru oricine evaluează instrumente AI: rulați **studii pragmatice** (baza voastră de cod, inginerii voștri, tichete reale — nu sarcini demonstrative ale furnizorului); tratați **rata de acceptare ca un indicator indirect, nu un rezultat** (este [PPV](../evaluarea-ai-clinic/) al sugestiilor din perspectiva dezvoltatorului — acceptare mare cu retenție mică este supradiagnostic); asociați fiecare câștig de debit cu o **verificare a stabilității** (DORA 2025: AI crește debitul, afectează stabilitatea — o intervenție cu efecte adverse cere analiză de beneficiu net, conform [metricilor DORA](../metricile-dora/)); și clasificați beneficiul onest ca capacitate ([numerar eliberat vs neeliberat](../economii-care-eliberează-numerar-față-de-cele-care-nu-eliberează/)).

## Capcane

- **Transplantarea studiilor furnizorilor**: cifre din studii randomizate de la zero aplicate muncii pe baze de cod vechi — exact eroarea pe care a expus-o studiul METR.
- **Autoraportarea ca măsurătoare**: diferența de percepție de 20 de puncte procentuale este cel mai mare bias cunoscut din această literatură.
- **Umflarea activității**: mai multe PR-uri și mai mult cod sunt Activitate, nu rezultate ([SPACE](../space-și-devex/)); asociați cu refacerile și rata de eșec.
- **Ignorarea curbei de învățare**: măsurătorile din săptămâna 2 surprind efecte de noutate în oricare direcție; măsurați în regim stabil ([orizontul de timp](../orizontul-de-timp/)).

## Surse

- Peng S, et al. "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." 2023. <https://arxiv.org/abs/2302.06590>
- METR, "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." 2025. <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/>
- DORA 2025 report. <https://dora.dev/dora-report-2025/>
