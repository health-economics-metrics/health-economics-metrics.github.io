# L-Attivazzjoni u l-Adozzjoni

Ir-rata tal-attivazzjoni hija s-sehem tal-irreġistrazzjonijiet li jaslu għall-ewwel valur sinifikanti (l-azzjoni "aha" — l-ewwel qari rreġistrat, l-ewwel lezzjoni lesta). L-adozzjoni hija l-verżjoni tal-popolazzjoni: is-sehem tal-popolazzjoni *eliġibbli* li tadotta xejn. Flimkien huma l-bibien ta' quddiem tal-lembut tal-valur: akkwist → adozzjoni → attivazzjoni → [żamma](../iż-żamma-u-t-tluq/) → riżultat.

## Għaliex huwa importanti

Utenti mhux attivati huma kost pur: nefqa tal-akkwist, provvista, wiċċ tal-appoġġ — żero valur kliniku. Il-punti ta' referenza jqiegħdu l-attivazzjoni tas-softwer tal-kura tas-saħħa *taħt* il-medja bejn l-industriji (≈24% kontra ≈37% għall-attivazzjoni ta' utenti ġodda f'sett wieħed ta' punti ta' referenza SaaS; tlestija tal-checklist tal-onboarding ~20%), li jirrifletti onboarding itqal (identità, kunsens, sigurtà klinika). L-adozzjoni ġġorr il-parti tal-popolazzjoni: fil-[qafas RE-AIM](../il-firxa-u-l-ekwità/), l-impatt fuq is-saħħa pubblika ≈ firxa × effettività — app mill-aqwa adottata minn 3% tal-popolazzjoni eliġibbli tċaqlaq il-labra tal-popolazzjoni daqs 3%. Għat-terapewtiċi diġitali preskritti, il-gate tal-adozzjoni huwa viżibbli fid-data nazzjonali: **~81% tar-riċetti DiGA Ġermaniżi jiġu attivati** — waħda minn kull ħames trattamenti preskritti u mħallsa qatt ma tibda (ara [il-fast-track DiGA](../il-fast-track-diga-tal-ġermanja/)).

## Il-matematika

```
Activation rate = users completing key action within window / sign-ups × 100
Uptake rate     = adopters / eligible population × 100
DTx fill rate   = activated prescription codes / issued prescriptions × 100

Funnel value model:
  eligible × uptake × activation × retention-weighted benefit = population value
  — four multiplications; improving the smallest factor usually
  dominates (theory-of-constraints for funnels)
```

## Eżempju maħdum

Kummissjonarju joffri app ta' prevenzjoni tad-dijabete lil 80,000 resident eliġibbli:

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

## Rabta mal-inġinerija tas-softwer

L-attivazzjoni hija l-istadju tal-lembut l-aktar li jista' jiġi ttrattat mill-inġinerija: il-frizzjoni tal-verifika tal-identità, il-flussi tal-kunsens, id-disinn tal-istat vojt u l-ħin sal-valur huma kodiċi, mhux politika (il-medjan tal-ħin sal-valur fil-kura tas-saħħa ≈ jum 1 u 7 sigħat fid-data tal-punti ta' referenza — kull siegħa minnu hija esponiment għat-tluq). L-adozzjoni hija problema ta' sistemi ta' distribuzzjoni: integrazzjoni fil-mogħdijiet tar-riferiment (il-mument tar-riċetta), stediniet approvati mit-tabib tal-familja (trasferimenti ta' fiduċja), u aċċessibbiltà (lingwa, ħiliet diġitali — ara [il-firxa u l-ekwità](../il-firxa-u-l-ekwità/)). Il-mudell tal-valur tal-lembut hawn fuq huwa l-ġeneratur tal-każ ta' negozju għat-tnejn: immultiplika l-fatturi, sib il-limitazzjoni, agħti prezz lis-soluzzjoni kontra l-valur tal-popolazzjoni li teħles.

## Nases komuni

- **Attivazzjoni definita bħala konvenjenza** (email verifikat) minflok sinifikat kliniku (l-ewwel azzjoni terapewtika) — tonfoħ il-metrika, tkisser il-katina tal-valur.
- **Logħob bid-denominatur tal-adozzjoni**: "minn dawk li żaru s-sit" kontra l-popolazzjoni verament eliġibbli — il-kummissjonarji jinteressahom l-aħħar.
- **Effetti ta' selezzjoni**: utenti faċli biex jiġu attivati huma l-anqas morda u l-anqas mċaħħda; titjib tal-lembut jista' jwessa' l-lakuni tal-ekwità waqt li jtejjeb il-medji.

## Sorsi

- Activation benchmarks (healthcare SaaS). <https://userpilot.com/blog/healthcare-product-metrics-benchmark-report/>
- DiGA activation data, npj Digital Medicine 2024. <https://www.nature.com/articles/s41746-024-01137-1>
- RE-AIM framework. <https://re-aim.org/>
