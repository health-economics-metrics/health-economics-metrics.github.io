# Udržanie pracovníkov

Ekonomika udržania pracovníkov vyčísľuje, koľko zdravotný systém stojí fluktuácia — nábor, zaučenie, pokrytie voľných miest —, a teda akú hodnotu má softvér, ktorý znižuje administratívne vyhorenie. Vyhorenie z opakujúcich sa administratívnych dátových úloh je v NHS hlavnou príčinou fluktuácie a práceneschopnosti.

## Prečo na tom záleží

Keď klinik odíde, trust platí trikrát: za nábor náhrady (inzercia, agentúrne poplatky, pohovory), za zaučenie (mesiace zníženej produktivity, dohľad) a medzitým za pokrytie voľného miesta — zvyčajne agentúrnymi či záskokovými pracovníkmi za 2–3-násobok sadzieb Agenda for Change (pozri [odvrátiteľné náklady outsourcingu](../odvrátiteľné-náklady-outsourcingu/) a [tvrdé úspory uvoľňujúce hotovosť](../tvrdé-úspory-uvoľňujúce-hotovosť/)). Keďže fluktuácia stojí skutočnú hotovosť, zlepšenia udržania patria medzi málo personálnych prínosov, ktoré finančný riaditeľ naozaj dokáže získať. Administratívne trenie sa pravidelne uvádza medzi hlavnými príčinami klinického vyhorenia, a preto ide o náklad riešiteľný softvérom.

## Matematika

```
Cost per leaver = recruitment cost + onboarding/productivity-ramp cost
                + vacancy cover premium × vacancy duration

Annual turnover cost = headcount × turnover rate × cost per leaver

Value of software  = headcount × Δturnover rate × cost per leaver
                   + sickness-absence reduction × cover cost/day
```

Kauzálny reťazec má dva odhadované články — softvér → vyhorenie/trenie a vyhorenie → fluktuácia —, preto doložte oba (prieskumy zamestnancov pred/po; publikované súvislosti medzi vyhorením a odchodmi) a tvrdenú Δ držte skromnú.

## Riešený príklad

Trust zamestnáva 1 200 sestier; fluktuácia 11 %/rok. Náklady na jedného odchádzajúceho:

```
Recruitment ≈ £4,500;  onboarding/ramp ≈ £6,000
Vacancy cover: 4 months × 0.6 WTE covered by agency premium ≈ £8,000
Total ≈ £18,500 per leaver
Baseline turnover cost = 1,200 × 0.11 × 18,500 ≈ £2.44M/year
```

Softvér na zníženie dokumentačnej záťaže (automaticky predvyplnené hodnotenia, jednotné prihlásenie, diktovanie) vierohodne posunie fluktuáciu o 1 percentuálny bod:

```
Value = 1,200 × 0.01 × 18,500 = £222,000/year cash-relevant
```

Tvrdenie o 1 bode podložené skóre trenia z prieskumov je dôveryhodné; o 4 bodoch nie. Pre Δfluktuácie spustite [tornádo](../analýza-citlivosti/): ovláda všetko ostatné v modeli.

## Súvislosť so softvérovým inžinierstvom

Matematika udržania inžinierov je rovnaká, len horšie zdokumentovaná: nahradenie seniorného inžiniera stojí 6–12 mesiacov zaťaženého platu (nábor, zaúčanie, stratený kontext), takže 200-členná organizácia s 15 % odchodov ročne spáli milióny na fluktuácii. Investícia do vývojárskej skúsenosti ([SPACE a DevEx](../space-a-devex/)) je priamou obdobou odľahčenia dokumentačnej záťaže sestier — a treba ju zdôvodňovať rovnako: odmerané skóre trenia, skromný tvrdený účinok na odchody, náklady na odchádzajúceho z vlastných finančných údajov. Disciplína zo zdravotníckej ekonómie, ktorú sa oplatí kopírovať, je *poctivé ocenenie odchádzajúceho* namiesto hádok, či ľudia „naozaj“ odchádzajú kvôli nástrojom.

## Úskalia

- **Pripísanie celého pohybu fluktuácie vašej intervencii** — pracovný trh hýbe fluktuáciou oveľa viac než softvér; použite kontrolné skupiny alebo aspoň úpravu o sektorový trend.
- **Dvojité počítanie**: úspory z udržania a z výdavkov na agentúry sa prekrývajú (pokrytie voľných miest *sú* výdavky na agentúry); riadky zlaďte.
- **Ignorovanie oneskorenia**: odchody z vyhorenia reagujú na zmeny trenia za 1–2 roky, nie v budúcom štvrťroku.

## Zdroje

- NHS England, reducing agency spend. <https://www.england.nhs.uk/long-read/reducing-agency-spend-in-the-nhs/>
- NHS Staff Survey (burnout and intention-to-leave data). <https://www.nhsstaffsurveys.com/>
