# Digitalne končne točke in biomarkerji

Digitalni biomarker je objektivna fiziološka ali vedenjska mera, zbrana s senzorji (hitrost hoje iz telefona, spanje iz nosljive naprave, tremor iz pospeškometra). Digitalna končna točka je takšna mera, povzdignjena v **izid študije** — uporabljena za dokazovanje učinka zdravljenja. Napredovanje od „podatkov, ki jih oddaja naprava“ do „dokazov, ki jih sprejme regulator“ vodi po določeni lestvi validacije.

## Zakaj je to pomembno

Tradicionalne končne točke so občasne (obiski ambulante vsake 3 mesece) in drage; digitalne so neprekinjene, ekološke (resnično življenje, ne nastop v ambulanti) in poceni na opažanje — študije lahko skrajšajo, učinke zaznajo prej in omogočijo decentralizirane raziskave. Zanka je validacija: sprejeti okvir (usklajen s FDA, trije stebri) zahteva **verifikacijo oziroma analitično validacijo** (senzor točno meri fizikalno količino), **klinično validacijo** (mera odraža klinično stanje, ki ga trdi, da ga) in dokazan **pomemben vidik zdravja** (bolnikom je mar za to, kar zajame). Končna točka brez vseh treh je telemetrija, ne dokaz.

## Matematika

```
Analytical validation: agreement with reference (see wearable-validation.md —
                       MAPE, CCC, Bland-Altman)
Clinical validation:   correlation/discrimination against clinical anchors
                       (known-groups validity, responsiveness to change)
Endpoint economics:
  events detected per patient-year (continuous) vs per-visit sampling
  trial power: continuous measures cut sample size when between-visit
  variance dominates — N ∝ σ²/Δ², and σ² falls with dense sampling
```

## Praktični primer

Študija o Parkinsonovi bolezni razmišlja o hitrosti hoje iz zapestnega senzorja namesto četrtletnih ocen v ambulanti:

```
Clinic endpoint:  4 measurements/patient/year, high day-to-day noise
Digital endpoint: ~200 passive measurements/patient/year

Variance of the annual-change estimate falls ~5× with dense sampling →
detectable effect size at fixed power improves ~√5 ≈ 2.2×, or
equivalently sample size shrinks ~40–60% for the same hypothesis.
At £25,000 per enrolled patient, cutting 200 patients ≈ £5M saved
per trial — the commercial case for the validation investment
(itself perhaps £1–2M) across a sponsor's pipeline.
```

## Povezava s programskim inženirstvom

Digitalne končne točke so disciplina podatkovnega inženirstva v kliničnih oblačilih: **izvor in različiciranje** (posodobitve algoritma sredi študije ogrozijo primerljivost — problem [PCCP](../regulativno-vrednotenje-ui/) v obliki študije; zaklenite različico in premostitveno validirajte); **zasnova za manjkajoče podatke** (vrzeli v času nošenja so informativne, ne naključne — glejte [validacijo nosljivih naprav](../validacija-nosljivih-naprav/); izbira imputacije je znanstvena trditev); in **odločitve o delitvi rob/oblak**, ki spremenijo, kateri surovi signal je pozneje sploh mogoče obnoviti. Ekipe, ki merilni cevovod od prvega dne obravnavajo kot regulirano programsko opremo — testirano, različicirano, dokumentirano —, verodostojnost svojih končnih točk kupijo poceni; naknadno dodajanje validacije hitro sestavljenemu cevovodu je kraj, kjer programi digitalnih končnih točk umrejo.

## Pasti

- **Korelacija z ambulanto kot popolna validacija**: ujemanje s pomanjkljivo ambulantno mero dokaže dedovanje, ne resnice; validirajte proti pomembnemu vidiku zdravja.
- **Regulativno tveganje nove končne točke**: brezprimerna končna točka je lahko znanstveno boljša in kljub temu potopi vlogo — regulatorje vključite zgodaj (programi kvalifikacije obstajajo).
- **Neujemanje senzorja in populacije**: validacija na mladih zdravih zapestjih, uvedba pri starejših bolnikih s tremorjem in razlikami v pigmentaciji, ki jih PPG ni nikoli videl.
- **Odmik značilk**: ponovno učenje algoritma za hojo na novih podatkih tiho na novo opredeli končno točko sredi študije.

## Viri

- Coravos A, Khozin S, Mandl KD. "Developing and adopting safe and effective digital biomarkers to improve patient outcomes." npj Digital Medicine 2019. <https://www.nature.com/articles/s41746-019-0090-4>
- Digital Medicine Society (DiMe), digital endpoints resources. <https://dimesociety.org/>
