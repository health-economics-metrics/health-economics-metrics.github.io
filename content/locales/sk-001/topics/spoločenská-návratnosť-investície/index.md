# Spoločenská návratnosť investície (SROI)

SROI rozširuje [ROI](../návratnosť-investície/) na výsledky, ktoré trh neoceňuje — pohodu, spoločenské väzby, environmentálny vplyv —, tým, že ich speňaží finančnými zástupnými hodnotami pre *všetky* dotknuté strany.

## Prečo na tom záleží

Veľká časť toho, čo zdravotné a komunitné intervencie prinášajú, sa nikdy nedotkne rozpočtového riadku: menej osamelosti, úľava pre opatrovateľov, zisky v zamestnanosti, dôstojnosť. SROI, riadená siedmimi princípmi Social Value International (zapojte zainteresovaných, hodnoťte, na čom záleží, nepreháňajte, buďte transparentní, overujte…), prináša výroky ako „3,20 £ spoločenskej hodnoty za 1 £ investície“. Požiadavky na spoločenskú hodnotu v britskom verejnom obstarávaní robia dôkazy v štýle SROI komerčne dôležitými: ponuky na verejné zákazky (vrátane NHS) získavajú body za preukázanú spoločenskú hodnotu.

## Matematika

```
SROI ratio = PV(monetized social outcomes) / PV(investment)

For each outcome:
  value = quantity × financial proxy × attribution × (1 − deadweight) × (1 − displacement)

deadweight   = would have happened anyway
attribution  = share caused by others
displacement = benefit moved from elsewhere rather than created
drop-off     = decay of the outcome over years
```

Úpravové koeficienty sú integritou metódy: bez nich je SROI fikcia so znakom meny.

## Riešený príklad

Aplikácia na spriaznenie, ktorá spája osamelých seniorov s dobrovoľníkmi; náklady programu 200 000 £/rok; 1 500 aktívnych dvojíc.

```
Outcome: reduced loneliness for 1,500 people
  proxy: wellbeing valuation of "relief from loneliness" ≈ £1,800/person/yr
  deadweight 25% (some would have found connection anyway)
  attribution 80% (some credit to other services)

Value = 1,500 × 1,800 × 0.80 × 0.75 = £1,620,000

Outcome: reduced GP visits, 1,500 × 1.2 visits × £42 = £75,600 (payer-real)

SROI = (1,620,000 + 75,600) / 200,000 ≈ 8.5 : 1
```

Všimnite si, že pomer tvorí z 96 % pohoda ocenená zástupnými hodnotami a zo 4 % tvrdá hotovosť. To je legitímna SROI — musí sa však prezentovať ako spoločenská hodnota a nikdy nesmie naznačovať, že 1,7 mil. £ sa dá uložiť do banky.

## Súvislosť so softvérovým inžinierstvom

SROI je poctivý rámec pre inžiniersku prácu, ktorej príjemcovia sú mimo platiaceho tímu: údržba open source, zlepšenia prístupnosti, platformová práca, ktorú využívajú iné tímy, investícia do vývojárskej komunity. Prenositeľná mechanika: určte všetkých zainteresovaných, speňažujte s priznanými zástupnými hodnotami a uplatnite zrážky za mŕtvu váhu a pripísateľnosť (stala by sa tá oprava v OSS aj tak? koľko zo zisku je vaša práca a koľko ekosystému?). Disciplína *zrážania vlastných tvrdení o dopade* je to, čo oddeľuje SROI od marketingového čísla.

## Úskalia

- **Nakupovanie zástupných hodnôt**: výber najštedrejšieho dostupného ocenenia pohody.
- **Vynechanie mŕtvej váhy a pripísateľnosti** — najčastejšie nafúknutie, ktoré pomer často zdvojnásobí.
- **Porovnávanie pomerov medzi štúdiami**: pomery SROI sú citlivé na metódu; porovnávajte len v rámci jednotného rámca.
- **Predkladanie spoločenskej hodnoty ako peňažných úspor** držiteľovi rozpočtu.

## Zdroje

- Social Value International, Guide to SROI. <https://www.socialvalueint.org/guide-to-sroi>
- UK Government guide to SROI. <https://www.gov.uk/government/publications/a-guide-to-social-return-on-investment>
