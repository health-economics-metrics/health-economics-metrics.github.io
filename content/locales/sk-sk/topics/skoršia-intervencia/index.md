# Skoršia intervencia

Ak uvoľnená kapacita umožní zdravotníkovi skôr prejsť diagnostické nedorobky, pacienti sa z čakacej listiny rýchlejšie dostanú k aktívnej liečbe — a liečiť skôr je zvyčajne lacnejšie a lepšie než liečiť neskôr, lebo neliečené stavy postupujú.

## Prečo na tom záleží

Postup choroby je zložené úročenie zdravotníctva. Pacient čakajúci s neliečeným ochorením nie je v ustálenom stave: nádory postupujú v štádiu, srdcové zlyhávanie sa dekompenzuje, mierna depresia prechádza do ťažkej. Skoršia intervencia preto prináša dvojitú dividendu — **lepšie výsledky** (viac QALY, liečba zo zdravšieho východiska) a často **nižšie liečebné náklady** (liečba v skorom štádiu je menej náročná než záchrana v neskorom). Tento mechanizmus povyšuje „rýchlejšie trasy“ z prevádzkovej príjemnosti na klinický a ekonomický imperatív — a je hlbokým dôvodom, prečo [náklady oneskorenia](../náklady-oneskorenia/) platia aj pre klinický softvér.

## Matematika

```
Value of earlier intervention (per patient) =
    [Cost_late − Cost_early]                       (treatment-cost offset)
  + [QALYs_early − QALYs_late] × λ                 (health gain × threshold)
  × P(progression during the delay)                 (probability weighting)
```

Váženie pravdepodobnosťou je podstatné: nie každý čakajúci pacient postúpi. Modelujte pravdepodobnosť prechodu za jednotku času (z údajov o prirodzenom priebehu), nie najhorší prípad. Potom diskontujte: náklady odvrátené o roky neskôr majú dnes menšiu hodnotu ([diskontovanie](../diskontovanie-a-časová-preferencia/)) — a pamätajte, že väčšina včasnej intervencie je nákladovo *efektívna*, nie *šetriaca* náklady (pozri [ekonomiku prevencie](../ekonomika-prevencie/)).

## Riešený príklad

Nedorobok skríningu diabetickej retinopatie: 4 000 pacientov, 6 mesiacov pozadu. Hodnotenie s pomocou AI strojnásobí priepustnosť a rad vyprázdni za 8 týždňov. Prirodzený priebeh: ~2 % čakajúcich pacientov/rok postúpia do štádií ohrožujúcich zrak, kým nie sú posúdení.

```
Progression events avoided by ~4 months' acceleration:
  4,000 × 2% × (4/12) ≈ 27 patients

Per avoided progression:
  treatment offset (intravitreal therapy vs laser) ≈ £4,000
  QALY gain (vision preserved) ≈ 0.8 QALYs × £20,000 = £16,000

Value ≈ 27 × (4,000 + 16,000) ≈ £540,000 — from one backlog cleared once,
before counting the permanent throughput gain.
```

## Súvislosť so softvérovým inžinierstvom

Dva prenosy. Prvý je zrejmý: softvér, ktorý urýchľuje diagnostické a liečebné trasy (triáž, AI hodnotenie, smerovanie výsledkov), sa speňažuje presne týmto modelom — a model povie, ktorú trasu urýchliť: tú s najstrmšou krivkou postupu, nie s najdlhším radom. Druhý je inžinierske zrkadlo: **aj chyby postupujú**. Chyba zachytená v návrhu stojí rozhovor; v produkcii stojí incident; nákladová krivka „shift-left“ (10–100× po etapách) je model postupu a poctivá verzia nesie rovnakú výhradu — včasné zistenie je zvyčajne nákladovo efektívne, nie peniaze zadarmo, lebo revízie a testy majú reálne náklady a väčšina zachytených problémov by nikdy nepostúpila.

## Úskalia

- **Predpoklad najhoršieho postupu pre všetkých** — váženie pravdepodobnosťou je rozdielom medzi analýzou a lobovaním.
- **Skreslenie predstihu**: nájsť chorobu skôr bez zmeny výsledkov vyzerá ako prínos, ale nie je; tvrdí sa skoršia *účinná intervencia*, nie len skoršie zistenie (pozri [ekonomiku skríningu](../ekonomika-skríningu/)).
- **Dvojité počítanie** s tvrdeniami o čakacej listine a RTT postavenými na tom istom zrýchlení — jedno zlepšenie trasy, jedna sada prínosov, priradená raz.

## Zdroje

- Cohen JT, Neumann PJ, Weinstein MC. "Does preventive care save money?" NEJM 2008. <https://www.nejm.org/doi/full/10.1056/NEJMp0708558>
- NHS England, diabetic eye screening programme. <https://www.gov.uk/topic/population-screening-programmes/diabetic-eye>
