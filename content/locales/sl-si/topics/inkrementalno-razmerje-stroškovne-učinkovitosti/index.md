# Inkrementalno razmerje stroškovne učinkovitosti (ICER)

ICER je dodatni strošek na dodatno enoto zdravstvenega učinka, ko izberete eno možnost namesto naslednje najboljše. Je naslovna številka vrednotenja zdravstvenih tehnologij. (Kadar je enota učinka QALY, se imenuje tudi inkrementalno razmerje stroškov in koristnosti, ICUR.)

## Zakaj je to pomembno

Zdravstveni sistemi tehnologije nikoli ne vrednotijo osamljeno — vedno *inkrementalno*, glede na to, kar bi sicer počeli. NICE ICER tehnologije primerja s pragom **20.000–30.000 £ na QALY**; ameriški inštitut ICER poroča v razponu 50.000–200.000 $/QALY; Kanada dela s približno 50.000 CAD$/QALY. Ali se vaš izdelek nacionalni zdravstveni službi „splača“, formalno pomeni, ali njegov ICER preseže lokalni prag. Glejte [pragove pripravljenosti za plačilo](../pragovi-pripravljenosti-za-plačilo/).

## Matematika

```
ICER = (Cost_new − Cost_comparator) / (Effect_new − Effect_comparator)
     = ΔC / ΔE
```

Pravila razlage:

- ΔC &lt; 0, ΔE > 0: nova možnost **dominira** — cenejša in boljša; razmerja ne potrebujete.
- ΔC > 0, ΔE > 0: izračunajte ICER in ga primerjajte s pragom λ; sprejmite, če je ICER &lt; λ.
- ΔC > 0, ΔE &lt; 0: nova možnost je dominirana — zavrnite.
- Razmerja se blizu ΔE = 0 slabo obnašajo — za razvrščanje raje uporabite [neto denarno korist](../neto-denarna-korist/).

Primerjalnik mora biti *naslednja najboljša nedominirana možnost*, ne „ne storiti ničesar“ — glejte [dominiranost in mejo učinkovitosti](../dominiranost-in-meja-učinkovitosti/).

## Praktični primer

Storitev spremljanja bolnikov s srčnim popuščanjem na daljavo, na 1.000 bolnikov/leto, v primerjavi z običajno oskrbo:

```
Costs:   service £900,000; admissions avoided save £600,000
         ΔC = 900,000 − 600,000 = £300,000
Effects: earlier intervention gains 25 QALYs
         ΔE = 25

ICER = 300,000 / 25 = £12,000 per QALY
```

12.000 £/QALY je udobno pod pragom NICE 20.000 £ — močna utemeljitev. Opazite, kako pomemben je *neto* strošek: brez odbitka 600.000 £ bi bil ICER 36.000 £/QALY in utemeljitev bi verjetno padla. Pri odbitkih stroškov in kakovosti njihovih dokazov se te analize dobijo ali izgubijo (glejte [preprečene poznejše stroške](../preprečeni-poznejši-stroški/)).

## Povezava s programskim inženirstvom

Disciplina ICER se v celoti prenese na inženirske odločitve:

```
(cost of option B − cost of option A) / (outcome B − outcome A)
```

— inkrementalni strošek na dodatno uvedbo, na prihranjeno inženirsko uro, na preprečeni incident — vedno proti naslednji najboljši alternativi, ne proti nedejavnosti. Dve navadi, ki ju velja prevzeti: (1) *primerjalnik izrecno poimenujte*; večina trditev o donosnosti orodij na skrivaj primerja s slamnatim možem; (2) *najprej netirajte stroške* — orodje, ki stane 100 tisoč £, a nadomesti 80 tisoč £ obstoječe porabe, ima ΔC = 20 tisoč £.

## Pasti

- **Primerjava ICER med valutami brez izrecnega koraka pretvorbe**: ICER, izračunan v valuti ene države, je treba pred primerjavo s pragom druge države pretvoriti z navedeno metodo — glejte [primerjavo ICER med valutami](../primerjava-icer-med-valutami/), zakaj lahko že izbira pretvorbenega faktorja (pariteta kupne moči ali tržni tečaj) obrne odločitev o uvedbi.
- **Prirejanje primerjalnika**: primerjava z zastarelim ali umetno slabim izhodiščem napihne ΔE in olepša ICER.
- **Povprečja namesto prirastkov**: strošek na QALY celotnega programa ni ICER njegove širitve ali uvedbe.
- **Čaščenje točkovne ocene**: ICER so razmerja dveh negotovih razlik; negotovost poročajte prek [PSA in CEAC](../verjetnostna-analiza-občutljivosti/).
- **Negativni ICER so dvoumni** (cenejše-in-boljše in dražje-in-slabše dasta isti predznak) — negativnega ICER nikoli ne poročajte, ne da bi povedali, v katerem kvadrantu je.

## Viri

- NICE: cost-effectiveness thresholds FAQ. <https://www.nice.org.uk/what-nice-does/faqs/changes-to-nice-s-cost-effectiveness-thresholds>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
- York Health Economics Consortium glossary: ICER. <https://yhec.co.uk/glossary/incremental-cost-effectiveness-ratio-icer/>
