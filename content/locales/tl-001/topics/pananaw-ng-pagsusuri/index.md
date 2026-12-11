# Pananaw ng Pagsusuri

Itinatakda ng pananaw (perspective) kung *kaninong* gastos at benepisyo ang binibilang sa pagsusuring pang-ekonomiya: ng nagbabayad, ng tagapagbigay ng serbisyo, o ng buong lipunan. Ang iisang interbensiyon ay maaaring magmukhang napakahusay mula sa isang pananaw at napakasama mula sa iba.

## Bakit ito mahalaga

Dapat ideklara agad ng bawat pagsusuri ang pananaw nito, dahil ito ang nagtatakda kung aling mga aytem ang umiiral:

- **Pananaw ng nagbabayad** (hal., NHS commissioner, tagaseguro): mga gastos lang na binabayaran niya.
- **Pananaw ng tagapagbigay** (hal., hospital trust): mga panloob na gastos sa paghahatid, tauhan, ari-arian.
- **Pananaw ng lipunan**: lahat — kasama ang oras ng pasyente, biyahe, di-pormal na pag-aalaga ng pamilya, at nawalang produktibidad ng mga amo.

Ginagamit ng reference case ng NICE ang pananaw ng **NHS at Personal Social Services (PSS)** para sa mga gastos. Inirerekomenda ng US Second Panel on Cost-Effectiveness na iulat kapwa ang pagsusuri sa sektor ng pangangalagang pangkalusugan at ang panlipunang pagsusuri na may "imbentaryo ng epekto" na naglilista ng mga kasama.

## Ang matematika

Walang pormula — isang patakaran sa saklaw na inilalapat bago ang anumang matematika:

```
Included cost/benefit categories = f(perspective)
```

Isang kapaki-pakinabang na pagsubok: gumawa ng talahanayan ng imbentaryo ng epekto na may isang hanay bawat gastos/benepisyo at isang kolum bawat pananaw, at markahan kung aling selda ang binibilang.

## Halimbawang kinuwenta

Inililihis ng isang symptom-checker app ang 10,000 pagbisita sa GP bawat taon tungo sa pag-aalaga sa sarili.

- **Nagbabayad (NHS)**: nakatitipid ng 10,000 × £42 bawat konsultasyon sa GP = **£420,000/taon** — lubhang positibo.
- **Tagapagbigay (klinika ng GP)**: kung binabayaran ang klinika sa capitation, hindi nagbabago ang kita pero bumababa ang trabaho — bahagyang positibo.
- **Lipunan**: idagdag ang natipid na biyahe at oras ng paghihintay ng pasyente, hal. 10,000 × 2 oras × £15/oras = £300,000 na halaga ng oras; pero ibawas ang pinsala kung 2% ang maling napanatag at dumating nang huli at mas malubha, sa 200 × £3,000 = £600,000 na dagdag na paggamot. Neto sa lipunan: 420,000 + 300,000 − 600,000 = **£120,000/taon** — positibo, ngunit nakasalalay sa palagay tungkol sa kaligtasan.

Iisang app, tatlong magkakaibang sagot. Ang pagdedeklara ng pananaw ang nagpapahambing at nagpapatapat sa mga bilang.

## Kaugnayan sa software engineering

May pananaw din ang ROI ng mga tool at platform:

- **Badyet ng koponan ("nagbabayad")**: kasya ba ang bayad sa lisensiya sa aking cost centre?
- **Platform org ("tagapagbigay")**: kabuuang gastos kasama ang integrasyon, suporta, at pagpapanatili.
- **Kompanya ("lipunan")**: isama ang epekto sa customer, mga panlabas na epekto sa seguridad, at oras ng bawat apektadong koponan.

Ang CI tool na mura para sa bumibiling koponan pero nagtutulak ng gawaing migration sa 40 iba pang koponan ay bersiyong software ng paglilipat ng gastos — nakikita lang sa mas malawak na pananaw. Sabihin ang pananaw sa bawat business case; hindi mahahamon ng mga tagasuri ang palagay na hindi nila nakikita.

## Mga patibong

- **Tahimik na pagpapalit ng pananaw**: kapag binibilang ang benepisyong panlipunan pero gastos lang ng nagbabayad, magmumukhang sulit ang kahit ano.
- **Dobleng pagbibilang** kapag pinagsasama ang mga pananaw (hal., pagbibilang sa natipid na appointment sa GP bilang tipid ng nagbabayad at tipid sa oras ng pasyente gayong kasama na sa bilang ng nagbabayad ang oras ng tauhan).
- **Pagbalewala sa paglilipat ng gastos**: "tipid" na inililipat lang ang gastos sa pasyente, tagapag-alaga, o ibang departamento.

## Mga sanggunian

- Sanders GD, et al. "Recommendations for Conduct, Methodological Practices, and Reporting of Cost-effectiveness Analyses: Second Panel on Cost-Effectiveness in Health and Medicine." JAMA 2016. <https://jamanetwork.com/journals/jama/fullarticle/2552214>
- NICE health technology evaluations: the manual (PMG36). <https://www.nice.org.uk/process/pmg36>
