# Kapansanan sa Produktibidad sa Trabaho at Gawain (WPAI)

Ang WPAI ay napatunayang talatanungang sinasagot ng sarili (Reilly, Zbrozek, Dasbach, 1993) na sumusukat kung gaano naaapektuhan ng problema sa kalusugan ang bayad na trabaho at pang-araw-araw na gawain, karaniwan sa nakaraang 7 araw. Hinahati nito ang kawalan sa *absenteeism* — oras ng trabahong literal na napalampas — at *presenteeism* — bumabang produktibidad habang pisikal na nasa trabaho — at ang ikalawa ang karaniwang mas malaki at mas natatagong bahagi ng gastos.

## Bakit ito mahalaga

Absenteeism lang ang nakikita ng payak na pagbilang ng araw ng sakit. Ang klinisyan o manggagawang kaalaman na hindi lumiliban pero nagtatrabaho sa 60% na kapasidad dahil sa talamak na kondisyon ay sero ang ambag sa talaan ng pagliban habang malaki at tunay ang nawawalang produktibidad — idinisenyo ang WPAI partikular para ilantad ang di-nakikitang gastos na iyon. Dahil napatunayang instrumento ito at hindi sariling gawang survey, magagamit ang mga marka nito sa mga pakete ng ebidensiya ng [mga kinalabasang iniulat ng pasyente](../mga-kinalabasang-iniulat-ng-pasyente/) at pag-aaral ng gastos ng sakit nang hindi na kailangang patunayan muli ng tagasuri ang sukat. Bilang sariling-ulat, anyo rin ito ng PROM, na natatangi sa pagtuon sa trabaho at gawain sa halip na sintomas o kalidad ng buhay.

## Ang matematika

```
Absenteeism % = hours_missed_due_to_health / (hours_missed_due_to_health + hours_worked) × 100

Presenteeism %  = self-rated 0–10 impairment while working, × 10
                  (elicited directly via questionnaire, not derived here)

Overall Work Impairment % =
    Absenteeism% + (1 − Absenteeism%/100) × Presenteeism%
    (combines the two so the total can never exceed 100%)

Productivity cost = Overall Work Impairment% / 100 × period_earnings
```

Sadyang hindi payak na pagsuma ang pormula ng kabuuang kapansanan: maaaring lumampas sa 100% kung tuwirang pagdaragdagin ang dalawang porsiyento, kaya inilalapat lang ang presenteeism sa *natitirang* (hindi lumiban) bahagi ng oras.

## Halimbawang kinuwenta

Iniulat ng empleyadong may migraine na nakaiskedyul siya sa 40-oras na linggo pero 4 na oras ang napalampas:

```
hours_missed = 4, hours_worked = 36
Absenteeism% = 4 / (4 + 36) × 100 = 10%
```

Hiwalay niyang minarkahan ang epekto sa produktibidad habang nagtatrabaho bilang 3 sa 10 sa talatanungan ng WPAI, ibig sabihin `Presenteeism% = 30%` (hilaw na sagot ito sa talatanungan, hindi hinango sa ibang bilang):

```
Overall Work Impairment% = 10 + (1 − 10/100) × 30
                          = 10 + 0.9 × 30
                          = 10 + 27
                          = 37%
```

Sa 5-araw na linggong kumikita ng £800 (£160/araw):

```
Productivity cost = 37/100 × 800 = £296
```

Pansining 4 na oras (10%) lang ang maitatala ng payak na pagbilang — halos tinriple ng bahaging presenteeism ang tunay na kapansanan kapag isinama.

## Kaugnayan sa software engineering

Tuwirang tumutugma ito sa mga sukatan ng kalusugan ng koponan ng inhinyeriya:

- Ang **absenteeism** ay sick leave at PTO — nakikita, sinusubaybayan na, at ang madaling bahagi.
- Ang **presenteeism** ay ang pagod na pagod o sobrang nagpapalit-konteksto na inhinyerong nasa bawat stand-up habang bawas ang kapasidad — karaniwang mas malaki at mas natatagong gastos, at di-nakikita sa bilang ng tauhan o datos ng pagdalo. Lumilitaw ito bilang bumabang throughput sa [DORA](../mga-sukatang-dora/) at [mga sukatan ng daloy](../mga-sukatan-ng-daloy/), o mas mabagal na paglutas ng mismong [utang na teknikal](../utang-na-teknikal/) na ang "interes" ay lalong nagpapalala sa kapansanan.
- Kapareho ng klinikal ang aral sa inhinyeriya: sistematikong minamaliit ang tunay na gastos kapag pagliban lang ang sinusukat at tinatawag na "nawalang produktibidad," dahil nakakaligtaan ang lahat ng naroon pero may kapansanan.

## Mga patibong

- **Pagkiling sa pag-alala sa sariling ulat.** Ang 7-araw na palugit ng pag-alala ay may parehong mga pagbaluktot ng anumang pagbabalik-tanaw na sariling ulat.
- **Pagtrato sa iskalang presenteeism na 0–10 bilang tunay na pisikal na sukat.** Ordinal ito, kinuha sa sariling pagmarka, hindi napatunayang pisikal na dami — kaginhawahan lang sa pagmomodelo ang pagtrato sa mga pagkakaiba nito bilang mahigpit na linear o interval.
- **Pagsasama ng marka ng iba't ibang baryante ng WPAI.** May ilang bersiyong partikular sa kondisyon ang WPAI — WPAI:GH (pangkalahatang kalusugan), WPAI:SHP (tiyak na problema sa kalusugan), at mga partikular sa sakit — at hindi dapat pagsamahin o ikumpara ang marka nang hindi muna tinitiyak na iisang bersiyon ng instrumento.

## Mga sanggunian

- Reilly MC, Zbrozek AS, Dasbach EJ. "The validity and reproducibility of a work productivity and activity impairment instrument." PharmacoEconomics 1993;4(5):353-65.
- WPAI instrument documentation, Reilly Associates — the official scoring reference. <https://www.reillyassociates.net/>
