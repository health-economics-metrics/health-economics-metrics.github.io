# Aktivacija in prevzem

Stopnja aktivacije je delež prijavljenih, ki dosežejo prvo pomembno vrednost (dejanje „aha“ — prva zabeležena meritev, prva dokončana lekcija). Prevzem je populacijska različica: delež *upravičene* populacije, ki sploh začne uporabljati. Skupaj sta vstopna vrata lijaka vrednosti: pridobivanje → prevzem → aktivacija → [ohranjanje](../ohranjanje-in-odliv/) → izid.

## Zakaj je to pomembno

Neaktivirani uporabniki so čisti strošek: poraba za pridobivanje, vzpostavitev, obremenitev podpore — nič klinične vrednosti. Merila postavljajo aktivacijo zdravstvene programske opreme *pod* medpanožno povprečje (≈24 % proti ≈37 % aktivacije novih uporabnikov v enem naboru meril SaaS; dokončanje kontrolnega seznama za uvajanje ~20 %), kar odraža zahtevnejše uvajanje (identiteta, privolitev, klinična varnost). Prevzem nosi populacijske zastavke: v [okviru RE-AIM](../doseg-in-enakost/) je vpliv na javno zdravje ≈ doseg × učinkovitost — odlična aplikacija, ki jo prevzame 3 % upravičene populacije, populacijski kazalnik premakne le za vrednost teh 3 %. Pri predpisanih digitalnih terapijah so vrata prevzema vidna v nacionalnih podatkih: **aktiviranih je ~81 % nemških receptov DiGA** — eno od petih predpisanih in plačanih zdravljenj se nikoli ne začne (glejte [hitri postopek DiGA](../nemški-hitri-postopek-diga/)).

## Matematika

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## Praktični primer

Naročnik 80.000 upravičenim prebivalcem ponudi aplikacijo za preprečevanje sladkorne bolezni:

```
Invited → registered:  80,000 → 12,000  (uptake 15%)
Registered → activated (first session + goal set, 7 days): 12,000 → 5,400 (45%)
Activated → completed 6-month programme: 5,400 → 1,600 (30%)

Programme effect (trial, completers): 0.03 QALYs + £180 avoided costs
Population value = 1,600 × (0.03 × £20,000 + £180) ≈ £1.25M
Per-eligible-person value = £15.6 — versus £780 if every eligible person completed.

Where to invest? Doubling uptake (15→30%) doubles value; raising
activation 45→65% adds ~44%; both beat further polishing the programme
content the 1,600 already complete.
```

## Povezava s programskim inženirstvom

Aktivacija je faza lijaka, ki je inženirstvu najbolj dostopna: trenje pri preverjanju identitete, tokovi privolitve, zasnova praznih stanj in čas do prve vrednosti so koda, ne politika (mediana časa do vrednosti v zdravstvu je v merilnih podatkih ≈ 1 dan in 7 ur — vsaka ura tega je izpostavljenost odlivu). Prevzem je problem distribucijskih sistemov: vključitev v napotne poti (trenutek predpisovanja), vabila s podporo družinskega zdravnika (zaupanje se prenese) in dostopnost (jezik, digitalne veščine — glejte [doseg in enakost](../doseg-in-enakost/)). Zgornji model vrednosti lijaka ustvari poslovno utemeljitev za oboje: pomnožite faktorje, poiščite omejitev, popravek ovrednotite proti populacijski vrednosti, ki jo sprosti.

## Pasti

- **Aktivacija, opredeljena po priročnosti** (potrjena e-pošta) namesto po kliničnem pomenu (prvo terapevtsko dejanje) — napihne metriko in pretrga verigo vrednosti.
- **Igre z imenovalcem prevzema**: „od obiskovalcev spletišča“ proti resnično upravičeni populaciji — naročnike zanima slednja.
- **Učinki izbire**: uporabniki, ki jih je lahko aktivirati, so najmanj bolni in najmanj prikrajšani; izboljšave lijaka lahko povečajo vrzeli v enakosti, medtem ko povprečja izboljšajo.

## Viri

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
