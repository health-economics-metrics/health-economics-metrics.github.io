# Cost-Benefit Analysis (CBA)

Pinahahalagahan ng CBA sa pera ang gastos *at* kinalabasan. Ito lang ang uri ng pagsusuri na makasasagot ng "sulit bang gawin ito?" — hindi lang "alin ang pinakamahusay?" — dahil tuwirang maikukumpara ang isinaperang benepisyo sa gastos.

## Bakit ito mahalaga

CBA ang pamantayan ng HM Treasury **Green Book** ng UK sa lahat ng pagtatasa ng pampublikong gastusin, kasama ang kalusugan kapag maisasapera ang kinalabasan. Kung saan humihinto ang [CEA](../pagsusuri-ng-pagiging-sulit/)/[CUA](../cost-utility-analysis/) sa "gastos bawat yunit ng kalusugan," pinepresyuhan ng CBA ang kalusugan mismo (QALY × halaga ng hangganan) at lahat ng iba pa — oras, biyahe, carbon — at iniuulat ang iisang netong bilang. May kasong pang-ekonomiyang hugis-CBA ang bawat buong digital na business case ng NHS.

## Ang matematika

```
NPV (net present social value) = Σ_t [ (Benefits_t − Costs_t) / (1 + r)^t ]
BCR (benefit-cost ratio)       = PV(benefits) / PV(costs)

Adopt if NPV > 0 (equivalently BCR > 1); rank by NPV, not BCR.
r = 3.5% (Green Book social time preference rate)
```

Maaaring pumasok ang epekto sa kalusugan bilang QALY × λ (tingnan ang [mga hangganan ng kahandaang magbayad](../mga-hangganan-ng-kahandaang-magbayad/)). Iniuutos din ng Green Book ang **pagsasaayos sa optimism bias** — pagtataas ng tantya ng gastos at pagbawas ng benepisyo sa porsiyentong batay sa ebidensiya, dahil sistematikong masyadong maganda ang mga pagtatasa.

## Halimbawang kinuwenta

Sistema ng e-referral, 5-taong saklaw, 3.5% diskuwento:

```
Costs:    build £1.2M (year 0), run £300k/yr (years 1–5)
Benefits: admin savings £250k/yr, avoided duplicate diagnostics £280k/yr,
          patient time saved 40,000 hrs/yr × £15 = £600k/yr → £1,130k/yr

PV costs    = 1,200k + 300k × 4.515 (annuity factor) = £2,555k
PV benefits = 1,130k × 4.515                          = £5,102k

NPV = 5,102 − 2,555 = +£2,547k     BCR = 2.0
```

Ilapat ang optimism bias ng Green Book (halimbawa +40% sa gastos ng pagbuo, −20% sa benepisyo): PV ng gastos ≈ £3,035k, PV ng benepisyo ≈ £4,082k, NPV ≈ **+£1,047k** — positibo pa rin, na siyang punto ng pagsasaayos: dapat mabuhay ang kaso sa sarili nitong pag-asa.

## Kaugnayan sa software engineering

Di-pormal na CBA ang mga business case ng inhinyeriya. Mga pagpapahusay ng Green Book na sulit hiramin:

- **Optimism bias bilang pamantayang dagdag** — kasing-maaasahan ng pagmamaliit ng ministeryo sa gastos ng imprastruktura ang pagmamaliit ng inhinyero sa gastos ng migration; maglapat ng isinasaad na dagdag sa halip na magkunwaring iba ito ngayon.
- **Isapera nang tapat ang nangingibabaw na benepisyo o huwag na lang** — isinasapera ang oras ng pasyente/user sa maipagtatanggol na rate; hindi ang "halaga ng tatak."
- **NPV ang nagraranggo, hindi BCR**: maaaring mas kaunti ang halaga ng maliit na proyektong BCR 5 kaysa malaking BCR 1.6.

## Mga patibong

- **Pagsasapera ng hindi maisasapera** para palakihin ang benepisyo (morale, "estratehikong pagkakahanay") — panatilihing husay-uri, ayon sa [cost-consequence analysis](../cost-consequence-analysis/).
- **Pagbibilang ng paglilipat bilang benepisyo**: sero ang neto ng perang lumilipat sa pagitan ng mga pampublikong lupon sa [pananaw](../pananaw-ng-pagsusuri/) ng lipunan.
- **Walang counterfactual**: sinusukat ang benepisyo laban sa opsiyong gawin-ang-pinakamaliit, hindi laban sa sero.

## Mga sanggunian

- HM Treasury, The Green Book. <https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020>
- Green Book discounting guidance. <https://www.gov.uk/government/publications/green-book-supplementary-guidance-discounting>
