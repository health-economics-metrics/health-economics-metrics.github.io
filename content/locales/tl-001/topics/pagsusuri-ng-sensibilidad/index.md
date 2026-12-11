# Pagsusuri ng Sensibilidad

Ang deterministikong pagsusuri ng sensibilidad (DSA) ay nagbabago ng isang palagay sa bawat pagkakataon sa loob ng makatwirang saklaw para makita kung nananatili ang konklusyon. Ang karaniwang biswal ay ang tornado diagram: mga parametrong niraranggo ayon sa laki ng pag-ugoy ng resulta.

## Bakit ito mahalaga

Bawat modelong pang-ekonomiya ay nakabatay sa mga tantya — natipid na oras, paggamit, gastos bawat yunit. Tumatanggi ang health technology assessment sa iisang tantya ("340% ang ROI") nang walang ebidensiyang matatag ang konklusyon sa makatwirang di-pagkakasundo tungkol sa mga input. Sinasabi ng tornado diagram sa nagpapasya *kung aling palagay ang dapat siyasatin*: kung gumagana lang ang kaso kapag nasa optimistikong dulo ang pinakapinagtatalunang parametro, agad itong makikita ng lahat.

Ito ang pinakanalilipat na gawi mula sa ekonomiyang pangkalusugan tungo sa mga business case ng software.

## Ang matematika

Para sa bawat parametrong p na may makatwirang saklaw [p_low, p_high]:

```
Result_low  = model(p = p_low,  all others at base case)
Result_high = model(p = p_high, all others at base case)
Swing(p)    = |Result_high − Result_low|
```

Iranggo ang mga parametro ayon sa ugoy; magguhit ng pahalang na bar sa paligid ng resulta ng base case. Mga baryante: dalawahang DSA (pagbabago ng dalawang parametro sa grid), pagsusuri ng hangganan (hanapin ang halaga ng parametro kung saan bumabaligtad ang pasya).

## Halimbawang kinuwenta

AI coding assistant para sa 200 developer. Base case: lisensiyang £39/dev/buwan; 30 min/dev/araw na natipid; buong gastos £60/oras; 220 araw ng trabaho.

```
Base-case annual benefit = 200 × 0.5h × 220 × £60 = £1,320,000
Annual cost              = 200 × £39 × 12         = £93,600
Base-case net            = £1,226,400
```

Tornado (isang parametro bawat beses):

```
Time saved 0.1–1.0 h/day: net = £170,400 … £2,546,400   (swing £2.38M) ← dominates
Loaded cost £40–£80/h:    net = £786,400 … £1,666,400   (swing £0.88M)
Working days 200–240:     net = £1,106,400 … £1,346,400 (swing £0.24M)
Licence £30–£50/mo:       net = £1,248,000 … £1,200,000 (swing £48k)
```

Pagsusuri ng hangganan: nagiging sero ang netong benepisyo sa mga **2.1 minuto/araw** na natipid. Hindi sensitibo ang pasya sa presyo ng lisensiya at lubos na nakasalalay sa tantya ng natipid na oras — kaya iyon ang sukatin, hindi ang iba. (At tandaang kapasidad ang resulta, hindi pera — tingnan ang [naglalabas ng pera at hindi](../pagtitipid-na-naglalabas-ng-pera-at-hindi/).)

## Kaugnayan sa software engineering

Likas na itong ginagawa ng mga inhinyero bilang "paano kung mali tayo tungkol sa X?" — ginagawa lang itong sistematiko at nakikita ng DSA. Maglagay ng tornado diagram sa bawat panukala ng tool, plano ng kapasidad, at pagsusuri ng gumawa-o-bumili. Ginagawa nitong kasunduan kung aling parametro ang susukatin ang mga pagtatalo tungkol sa kaninong kutob ang tama — madalas sa pamamagitan ng pilot, na ang halaga mismo ay maaaring presyuhan (tingnan ang [inaasahang halaga ng perpektong impormasyon](../inaasahang-halaga-ng-perpektong-impormasyon/)).

## Mga patibong

- **Saklaw na pinili para magpabango**: ±10% sa bawat input anuman ang tunay na kawalang-katiyakan. Ang tantya ng natipid na oras ay nararapat sa ±80%; ang presyo ng lisensiya sa ±10%.
- **Nakakaligtaan ng isa-isa ang interaksiyon** — ang magkakaugnay na parametro (paggamit at natipid na oras) ay nangangailangan ng dalawahang pagsusuri o buong [probabilistikong pagsusuri ng sensibilidad](../probabilistikong-pagsusuri-ng-sensibilidad/).
- **Paggawa ng pagsusuri at pagbalewala rito**: kung sinasabi ng tornado na nakasalalay ang kaso sa isang malambot na bilang, ang susunod ay pagsukat, hindi pag-apruba.

## Mga sanggunian

- York Health Economics Consortium glossary: deterministic sensitivity analysis. <https://yhec.co.uk/glossary/deterministic-sensitivity-analysis/>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
