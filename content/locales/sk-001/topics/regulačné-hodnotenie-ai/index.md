# Regulačné hodnotenie AI

Regulačné rámce, ktoré riadia AI v zdravotníctve — režim FDA pre softvér ako zdravotnícku pomôcku (SaMD) s **vopred určenými plánmi riadenia zmien (PCCP)** a programy hodnotenia v reálnej praxi ako ocenenie NHS AI in Health and Care Award — a čo ekonomicky stoja a umožňujú.

## Prečo na tom záleží

Regulácia určuje **dôkazové náklady vstupu na trh** aj **náklady každej ďalšej aktualizácie modelu** — pri produktoch AI na tých druhých často záleží viac. Tradičný režim FDA (model uzamknúť; pri zmenách znova povoľovať) robil priebežné zlepšovanie ekonomicky kruto náročným. **Usmernenie k PCCP (dokončené v decembri 2024)** ekonomiku zmenilo: výrobca môže vopred schváliť *určené* budúce aktualizácie modelu — opis plánovaných úprav, protokol úprav (ako sa každá overí) a posúdenie dopadu —, takže schválené zlepšenia sa vydávajú bez nového podania. FDA povolila vyše 1 000 pomôcok s AI; dnes sa FDA zaujíma aj o monitorovanie výkonnosti v reálnej praxi (vopred stanovené metriky: východiskové miery falošných pozitivít a negativít, posun kalibrácie, indikátory zmeny domény).

## Matematika

PCCP je ekonomika [času dodania podľa DORA](../metriky-dora/) uplatnená na regulované modely:

```
Cost per model update (traditional) = re-submission cost + review delay × CoD
Cost per model update (PCCP-scoped) = protocol-execution cost only

Update economics over a product life:
  N updates × (submission cost + months of review × cost-of-delay per month)
  vs one-time PCCP authoring cost + N × protocol executions
```

Pri vzore NHS AI Award je sada metrík širšia než presnosť: nezávislé hodnotenia v reálnej praxi posudzujú klinický výkon, účinky na pracovný postup a zavádzanie aj ekonomický dopad — celý reťazec [účinnosť v štúdii → účinnosť v praxi → nákladová efektívnosť](../produktivita-vývojárov-s-ai/) v inštitucionálnej podobe.

## Riešený príklad

Dodávateľ AI pre rádiológiu plánuje štvrťročné zlepšenia modelu počas 3 rokov (12 aktualizácií):

```
Traditional: 12 × (£80k submission + 4 months × £50k/month delayed-benefit CoD)
           = 12 × £280k = £3.36M
PCCP route:  £250k PCCP authoring + 12 × £30k protocol execution = £610k
Saving ≈ £2.75M — and patients receive each improvement ~4 months sooner:
12 × 4 months × the update's clinical benefit, a QALY line in its own right.
```

PCCP je regulačné uznanie, že **frekvencia nasadzovania má klinickú hodnotu** — hlavný kauzálny reťazec tohto repozitára, potvrdený regulátorom.

## Súvislosť so softvérovým inžinierstvom

Dobre postaviť PCCP je softvérový problém: vopred stanovené hodnotiace sady, verziované dátové sady, automatizované validačné potrubia, monitorovanie posunu — regulovaný príbuzný priebežného nasadzovania, kde „bránou nasadenia“ je validovaný protokol namiesto code review. Tímy so zrelou hodnotiacou infraštruktúrou ([metriky kvality AI](../metriky-kvality-ai/)) získajú PCCP lacno; tímy bez nej zistia, že regulačné obmedzenie je v skutočnosti obmedzením inžinierskej zrelosti. Pri produktoch vstupujúcich do NHS je súbežnou sadou DTAC (klinická bezpečnosť, ochrana údajov, interoperabilita) plus dôkazové úrovne [NICE ESF](../rámec-štandardov-dôkazov-nice/) — všetko rozpočtujte ako [TCO](../celkové-náklady-vlastníctva/) vstupu na trh.

## Úskalia

- **Sny o rozširovaní rozsahu PCCP**: vopred schválené sú len *určené* typy úprav; zmeny architektúry či nové zamýšľané použitia stále potrebujú úplné posúdenie.
- **Nemonitorovaný posun v reálnej praxi**: povolenie na základe výkonu pri spustení + tichý posun populácie = produkt pracujúci mimo povoleného rozsahu; monitorovanie je regulačné očakávanie aj sebaobrana.
- **Zamieňanie povolenia s hodnotou**: povolenie FDA/UKCA ≠ niekto zaplatí — to je prekážka [HTA](../hodnotenie-zdravotníckych-technológií/), ktorá beží samostatne.

## Zdroje

- FDA, AI-enabled device software / SaMD. <https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-software-medical-device>
- PCCP implementation guidance analysis. <https://intuitionlabs.ai/articles/fda-pccp-implementation-guide-ai-ml-samd>
- NHS England, lessons from AI in Health and Care Award real-world evaluations. <https://www.england.nhs.uk/long-read/planning-and-implementing-real-world-ai-evaluations-lessons-from-the-ai-in-health-and-care-award/>
