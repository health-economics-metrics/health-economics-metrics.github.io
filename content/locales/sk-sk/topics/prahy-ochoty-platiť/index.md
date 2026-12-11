# Prahy ochoty platiť

Prah ochoty platiť (WTP) je najvyššia suma, ktorú rozhodujúci zaplatí za jednotku zdravotného zisku — čiara, ktorá z [ICER](../prírastkový-pomer-nákladov-a-účinnosti/) robí rozhodnutie prijať/zamietnuť.

## Prečo na tom záleží

Pri prahu zdravotnícka ekonómia prestáva byť meraním a stáva sa politikou. Každý národný systém ho má, výslovný alebo skrytý, a znalosť miestneho čísla vám presne povie, ako oceniť tvrdenie o zdravotnej hodnote:

| Orgán | Prah (podľa rešerše, 2024–2025) |
|---|---|
| NICE (Anglicko) | 20 000–30 000 £ za QALY; empirický priemerný rozhodovací prah ≈ 24 400 £ (2022–24); modifikátory závažnosti zvyšujú efektívny strop na ~36–51 tis. £; vysoko špecializované technológie až do vyše 100 tis. £ |
| ICER (USA, mimovládny) | cenové referencie 100 000–150 000 $ za QALY/evLYG; vykazuje rozpätie 50–200 tis. $ |
| Kanada (CADTH / CDA-AMC) | pracovný prah ≈ 50 000 CAD$ za QALY |
| WHO-CHOICE (historický, globálny) | 1–3× HDP na obyvateľa za odvrátený DALY (dnes sa neodporúča ako príliš hrubý) |
| Empirická strana ponuky v UK (Claxton et al.) | ≈ 13 000 £ za QALY skutočne vytlačený na okraji NHS |

## Matematika

Prah λ vstupuje do každého rozhodovacieho pravidla:

```
Adopt if ICER = ΔC/ΔE < λ
Equivalently: adopt if NMB = λ×ΔE − ΔC > 0
```

Dve teórie o tom, čo λ *je*:

- **Strana dopytu**: koľko je spoločnosť ochotná za zdravie zaplatiť (hodnotový súd).
- **Strana ponuky**: zdravie, ktoré rozpočet na okraji práve vytvára (empirická veličina — Claxtonových ~13 tis. £/QALY). Ak λ používaná pri rozhodovaní prevyšuje sadzbu na strane ponuky, schvaľovanie nových technológií vytláča viac zdravia, než pridáva.

## Riešený príklad

Vaša digitálna terapeutika prináša 0,05 QALY na liečeného pacienta pri čistých nákladoch (cena mínus kompenzácie) 800 £.

```
ICER = 800 / 0.05 = £16,000 per QALY
```

- Anglicko: pod 20 tis. £ → financovateľné. Maximálna obhájiteľná cena: pri λ = 20 000 £ price_max = 0,05 × 20 000 + kompenzácie = 1 000 £ + kompenzácie.
- Americké komerčné rámovanie pri 150 tis. $/QALY: cena založená na hodnote je oveľa vyššia.
- Prah krajiny podľa HDP na obyvateľa 4 000 $: ten istý produkt musí stáť menej než ~200 $ čistého.

Ten istý produkt, tri trhy, tri ceny — prah *je* cenovým modelom. Toto je cena založená na hodnote spustená odzadu od λ.

## Súvislosť so softvérovým inžinierstvom

Každá inžinierska organizácia má skrytú λ: latku, pri ktorej financuje nástroje za ušetrenú hodinu inžiniera. Jej zviditeľnenie — „financujeme všetko pod 40 £ za dôveryhodne ušetrenú hodinu inžiniera“ — umožňuje porovnávať platformové investície v tabuľke, presne tak ako ligové tabuľky nákladov na QALY zoraďujú zdravotnícke výdavky. Prenáša sa aj poučenie zo strany ponuky: vaša skutočná vnútorná λ je to, čo váš *súčasný* backlog vytvára na okraji, nie to, čo vedenie hovorí o hodnote času.

## Úskalia

- **Nakupovanie prahov** naprieč jurisdikciami alebo citovanie stropu HST pri bežnom produkte.
- **Považovanie λ za cenové dno**: prekonanie prahu je nutné, nie postačujúce — [dopad na rozpočet](../analýza-dopadu-na-rozpočet/) môže potopiť aj produkt s prijateľnou jednotkovou cenou.
- **Ignorovanie, že prahy sa hýbu**: modifikátory závažnosti NICE (2022) a pravidelné revízie menia efektívnu λ; tvrdenia datujte.
- **Porovnávanie ICER s prahom v inej mene bez predchádzajúceho prevodu**: pozri [porovnanie ICER medzi menami](../porovnanie-icer-medzi-menami/) — spôsob prevodu (parita kúpnej sily či trhový kurz) má metodologické dôsledky, nie je to detail zaokrúhľovania.
- **Zamieňanie oceňovania podľa λ s tradíciou VSL/VPF z trhu práce**: pochádzajú z odlišných teoretických tradícií (metodológia obmedzená zdravotníckym rozpočtom oproti odhalenej preferencii z kompromisu mzda–riziko) a nie vždy sa dajú zladiť — alternatívny prístup k oceňovaniu života cez odhalené preferencie pozri v [hodnote štatistického života](../hodnota-štatistického-života/).

## Zdroje

- NICE: changes to cost-effectiveness thresholds. <https://www.nice.org.uk/news/articles/changes-to-nice-s-cost-effectiveness-thresholds-confirmed>
- Empirical NICE threshold analysis, Value in Health 2024. <https://www.sciencedirect.com/science/article/pii/S1098301524000858>
- Claxton K, et al. HTA 2015;19(14). <https://www.journalslibrary.nihr.ac.uk/hta/hta19140/>
- ICER 2023 Value Assessment Framework. <https://icer.org/wp-content/uploads/2023/09/ICER_2023_VAF_For-Publication_092523.pdf>
