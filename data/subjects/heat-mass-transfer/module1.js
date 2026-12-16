/* Heat and Mass Transfer II, Module 1 (Boiling and Condensation) content: explanations, quiz questions with answers, extra questions.
   Built from the course lecture on boiling and condensation; every numeric answer was recomputed independently. A flag marks any answer that needs a second look. */
window.M37_HMT2_CONTENT = window.M37_HMT2_CONTENT || {};
window.M37_HMT2_CONTENT[1] = [
 {
  "exp": [
   "التبخر (evaporation) بيحصل على السطح الفاصل بين السائل والبخار فقط، لما ضغط البخار يكون أقل من ضغط التشبع للسائل في درجة الحرارة دي. ما فيه فقاعات ولا حركة واضحة في السائل.",
   "الغليان (boiling) بيحصل على السطح الفاصل بين الجسم الصلب والسائل: لما السائل يلمس سطح ساخن درجة حرارته أعلى من درجة التشبع بشكل كافي، وتتكوّن فقاعات بخار على السطح نفسو.",
   "الغليان الحر (pool boiling): ما فيه تيار جبري للسائل. أي حركة في السائل بتيجي من تيارات الحمل الطبيعي ومن حركة الفقاعات بالطفو.",
   "الغليان الجبري (flow boiling): فيه تيار جبري للسائل، يعني السائل بتدفّع بمضخة أو وسيلة خارجية وهو بيغلي داخل أنبوب أو على سطح.",
   "الغليان تحت-المبرد (subcooled boiling): جسم السائل الرئيسي درجة حرارته أقل من درجة التشبع، لكن السطح ساخن كفاية عشان تتكوّن فقاعات عليه.",
   "الغليان المشبع (saturated boiling): كل السائل في درجة حرارة التشبع، والفقاعات البتتكوّن بتكبر وتطلع لأعلى من غير ما تتكثف."
  ],
  "quiz": [
   {
    "q": "Evaporation occurs at the liquid-vapor interface when the vapor pressure is:",
    "o": [
     "Equal to the saturation pressure of the liquid.",
     "Greater than the saturation pressure of the liquid.",
     "Less than the saturation pressure of the liquid.",
     "Equal to the atmospheric pressure."
    ],
    "a": 2,
    "w": "التبخر بيحصل لما ضغط البخار يكون أقل من ضغط التشبع في درجة الحرارة دي."
   },
   {
    "q": "Boiling differs from evaporation in that boiling occurs:",
    "o": [
     "At the liquid-vapor interface away from any solid surface.",
     "At a solid-liquid interface when the surface temperature is sufficiently above the saturation temperature.",
     "Only at the saturation temperature of the liquid.",
     "Only in the presence of bulk fluid motion."
    ],
    "a": 1,
    "w": "الغليان بيحصل على السطح الصلب نفسو لما حرارته تتجاوز درجة التشبع، والتبخر بيحصل على سطح السائل الحر من غير فقاعات."
   },
   {
    "q": "Boiling is called pool boiling when:",
    "o": [
     "The fluid is forced to move by a pump.",
     "There is no bulk fluid flow, and motion is due to natural convection and bubble movement.",
     "The liquid temperature is below saturation.",
     "Vapor condenses on the heating surface."
    ],
    "a": 1,
    "w": "الغليان الحر ما فيه تيار جبري؛ الحركة من الحمل الطبيعي وطفو الفقاعات بس."
   },
   {
    "q": "In flow boiling, the bulk fluid motion is produced by:",
    "o": [
     "Buoyancy forces only.",
     "Density differences only.",
     "An external means such as a pump.",
     "Surface tension forces."
    ],
    "a": 2,
    "w": "الغليان الجبري السائل فيه بتدفّع بوسيلة خارجية زي المضخة، زي الحمل الجبري بالظبط."
   },
   {
    "q": "Subcooled boiling takes place when:",
    "o": [
     "The bulk liquid temperature equals the saturation temperature.",
     "The bulk liquid temperature is below the saturation temperature.",
     "The heating surface is below the saturation temperature.",
     "The vapor pressure is above the saturation pressure."
    ],
    "a": 1,
    "w": "تحت-المبرد يعني جسم السائل أبرد من درجة التشبع لكن السطح ساخن كفاية لتكوين فقاعات."
   },
   {
    "q": "In saturated boiling, the temperature of the liquid is:",
    "o": [
     "Below the saturation temperature.",
     "Equal to the saturation temperature.",
     "Above the saturation temperature.",
     "Equal to the surface temperature."
    ],
    "a": 1,
    "w": "في الغليان المشبع كل السائل في درجة التشبع، والفقاعات بتكبر وتطلع من غير ما تتكثف."
   },
   {
    "q": "Water in an open pan on a stove starts to form vapor bubbles on the bottom of the pan while the bulk of the water is still below 100°C. This process is best described as:",
    "o": [
     "Saturated pool boiling.",
     "Subcooled pool boiling.",
     "Flow boiling.",
     "Evaporation."
    ],
    "a": 1,
    "w": "السطح ساخن فوق درجة التشبع وجسم الموية لسه أقل منها، يعني غليان تحت-مبرد، وما فيه تيار جبري فيعني غليان حر."
   },
   {
    "q": "The motion of the liquid in pool boiling is caused by:",
    "o": [
     "A mechanical stirrer.",
     "Natural convection currents and the motion of bubbles under buoyancy.",
     "Forced circulation by a pump.",
     "Radiation from the heating surface."
    ],
    "a": 1,
    "w": "في الغليان الحر الحركة بتيجي من تيارات الحمل الطبيعي وحركة الفقاعات بالطفو بس."
   }
  ],
  "extra": [
   {
    "q": "Any vapor formation at the free surface of a liquid is called boiling.",
    "tf": true,
    "a": false,
    "w": "الغليان بيحصل على السطح الصلب الساخن؛ تكوّن البخار على السطح الحر دا تبخر، مش غليان."
   },
   {
    "q": "In flow boiling, the fluid may be forced to move inside a heated pipe or over a heated surface.",
    "tf": true,
    "a": true,
    "w": "الغليان الجبري ممكن يكون داخل أنبوب مسخن (داخلي) أو على سطح مسخن (خارجي)."
   },
   {
    "q": "Subcooled boiling and saturated boiling differ mainly in:",
    "o": [
     "The pressure of the system.",
     "The temperature of the main body of the liquid relative to the saturation temperature.",
     "The material of the heating surface.",
     "The direction of bubble motion."
    ],
    "a": 1,
    "w": "الفرق في درجة حرارة جسم السائل: أقل من التشبع يعني تحت-مبرد، مساوية ليها يعني مشبع."
   },
   {
    "q": "Boiling heat transfer is usually classified by two independent criteria: the presence of bulk fluid motion and:",
    "o": [
     "The type of container.",
     "The temperature of the bulk liquid relative to saturation.",
     "The size of the vapor bubbles.",
     "The color of the heating surface."
    ],
    "a": 1,
    "w": "التصنيف بيتم بمعيارين: وجود تيار جبري (حر/جبري) ودرجة حرارة جسم السائل (تحت-مبرد/مشبع)."
   },
   {
    "q": "Water boiling inside a heated tube of a boiler, driven by a circulation pump, is an example of:",
    "o": [
     "Pool boiling.",
     "Evaporation.",
     "Internal flow boiling.",
     "Natural convection boiling."
    ],
    "a": 2,
    "w": "فيه تيار جبري بمضخة داخل أنبوب، يعني غليان جبري داخلي."
   },
   {
    "q": "For boiling to start on a heated surface, the surface temperature must be:",
    "o": [
     "Equal to the liquid temperature.",
     "Sufficiently above the saturation temperature of the liquid.",
     "Below the saturation temperature.",
     "Equal to the vapor pressure."
    ],
    "a": 1,
    "w": "الغليان بيبدأ لما حرارة السطح تتجاوز درجة التشبع بشكل كافي عشان الفقاعات تتكوّن."
   }
  ]
 },
 {
  "exp": [
   "شكل الغليان بيتغير حسب فرق الحرارة الزائد <span dir=\"ltr\">ΔT<sub>excess</sub> = T<sub>s</sub> − T<sub>sat</sub></span>، وعلاقة الفيض الحراري بفرق الحرارة الزائد دي بتسمى منحنى الغليان (boiling curve).",
   "الحمل الطبيعي (لحد النقطة A): الفقاعات ما بتتكوّن إلا لما السائل يتسخن درجات قليلة فوق التشبع (حوالي <span dir=\"ltr\">2–6°C</span> للموية)، وفي الحالة دي السائل بيكون فائق التسخين شوية (حالة مستقرة ظاهرياً). انتقال الحرارة هنا بالحمل الطبيعي بس.",
   "الغليان النووي (nucleate boiling): الفقاعات بتتكوّن بمعدل متزايد وفي مواقع تكوين أكتر كل ما مشينا على المنحنى ناحية النقطة C. المنطقة A–B فقاعات منعزلة، والمنطقة B–C أعمدة بخار مستمرة.",
   "في المنطقة A–B التحريك الناتج عن سحب السائل للسطح هو السبب الأساسي في زيادة معامل انتقال الحرارة، والفيض العالي بييجي من تأثيرين مع بعض: سحب السائل والتبخر من عليه.",
   "بعد النقطة B الفيض بيزيد بمعدل أبطأ مع زيادة <span dir=\"ltr\">ΔT<sub>excess</sub></span> لحد ما يوصل أقصى قيمة في النقطة C: الفيض الحرج (critical heat flux, CHF)، ودي نقطة مهمة جداً في التصميم.",
   "الغليان الانتقالي (transition boiling): بعد النقطة C الفيض بينقص لأنو جزء كبير من السطح بيتغطى بطبقة بخار بتعمل زي العازل. في النمط دا الغليان النووي والفيلمي بيحصلو مع بعض جزئياً.",
   "الغليان الفيلمي (film boiling): بعد النقطة D السطح بيتغطى كلو بطبقة بخار مستقرة، وطبقة البخار دي هي المسؤولة عن انتقال الحرارة الضعيف. النقطة D اللي عندها الفيض أقل ما يمكن بتسمى نقطة Leidenfrost.",
   "في الغليان الفيلمي الفيض بيبدأ يزيد تاني مع زيادة <span dir=\"ltr\">ΔT<sub>excess</sub></span> بسبب الإشعاع من السطح للسائل.",
   "ظاهرة الحرق (burnout): لما القدرة المطبقة على السطح تتجاوز قيمة النقطة C ولو شوية، حرارة السطح بتقفز فجأة للنقطة E، وممكن توصل لدرجة انصهار السطح نفسو. عشان كده أجهزة التسخين بنتحكم فيها عشان ما تتجاوز الفيض الحرج.",
   "في التبريد من النقطة E بالتدريج، المنحنى ما بيرجع بنفس الطريق: بيفضل في الغليان الفيلمي لحد النقطة D، وبعد داك بينزل فجأة للغليان النووي."
  ],
  "quiz": [
   {
    "q": "Pool boiling takes different forms depending on the excess temperature, which is defined as:",
    "o": [
     "ΔT_excess = T_sat − T_s",
     "ΔT_excess = T_s − T_sat",
     "ΔT_excess = T_s − T_∞",
     "ΔT_excess = T_f − T_sat"
    ],
    "a": 1,
    "w": "فرق الحرارة الزائد هو حرارة السطح ناقص حرارة التشبع."
   },
   {
    "q": "For water, bubbles do not form on the heating surface until the liquid is superheated by about:",
    "o": [
     "0.1 to 0.5°C.",
     "2 to 6°C.",
     "20 to 30°C.",
     "100°C."
    ],
    "a": 1,
    "w": "الفقاعات بتحتاج تسخين زائد حوالي 2 لـ 6 درجات فوق التشبع للموية، وقبلها انتقال الحرارة بالحمل الطبيعي بس."
   },
   {
    "q": "Up to point A on the boiling curve, heat transfer from the heating surface to the liquid is by:",
    "o": [
     "Nucleate boiling.",
     "Film boiling.",
     "Natural convection.",
     "Radiation."
    ],
    "a": 2,
    "w": "قبل ما تتكوّن الفقاعات، انتقال الحرارة بيتم بتيارات الحمل الطبيعي بس."
   },
   {
    "q": "In region A-B of the nucleate boiling regime, the increased heat transfer is primarily caused by:",
    "o": [
     "Radiation through the vapor film.",
     "The stirring and agitation from liquid entrainment to the heater surface, combined with evaporation.",
     "The insulating effect of a stable vapor film.",
     "Conduction through a continuous vapor layer."
    ],
    "a": 1,
    "w": "في المنطقة A–B التحريك الناتج عن سحب السائل للسطح هو اللي بيزوّد المعامل، والفيض العالي من سحب السائل والتبخر مع بعض."
   },
   {
    "q": "In region B-C of the boiling curve, the vapor forms:",
    "o": [
     "Isolated bubbles.",
     "Numerous continuous columns of vapor in the liquid.",
     "A stable vapor film covering the surface.",
     "Droplets on the surface."
    ],
    "a": 1,
    "w": "في B–C الفقاعات بتبقى أعمدة بخار مستمرة كتيرة، أما في A–B بتكون فقاعات منعزلة."
   },
   {
    "q": "The critical (maximum) heat flux occurs at which point on the boiling curve?",
    "o": [
     "Point A.",
     "Point B.",
     "Point C.",
     "Point D."
    ],
    "a": 2,
    "w": "أقصى فيض حراري بينحصل في النقطة C، نهاية الغليان النووي."
   },
   {
    "q": "In the transition boiling regime, the heat flux decreases with increasing excess temperature because:",
    "o": [
     "The liquid stops evaporating.",
     "A large fraction of the heater surface becomes covered by a vapor film that acts as insulation.",
     "Natural convection currents stop.",
     "The saturation temperature decreases."
    ],
    "a": 1,
    "w": "طبقة البخار بتغطي جزء كبير من السطح وبتعمل زي العازل، فالفيض بينقص رغم زيادة فرق الحرارة."
   },
   {
    "q": "The Leidenfrost point on the boiling curve corresponds to:",
    "o": [
     "The maximum heat flux.",
     "The onset of nucleate boiling.",
     "The minimum heat flux, where the surface is completely covered by a stable vapor film.",
     "The start of natural convection."
    ],
    "a": 2,
    "w": "نقطة Leidenfrost هي النقطة D: أقل فيض حراري، وبعدها السطح متغطي كلو بطبقة بخار مستقرة."
   },
   {
    "q": "When the power applied to a heated surface is increased slightly past point C, the surface temperature:",
    "o": [
     "Decreases suddenly.",
     "Remains constant.",
     "Increases suddenly to point E, possibly melting the surface.",
     "Follows the curve back to point A."
    ],
    "a": 2,
    "w": "دي ظاهرة الحرق: أي زيادة بسيطة فوق الفيض الحرج بتخلي حرارة السطح تقفز فجأة للنقطة E، وممكن السطح ينصهر."
   }
  ],
  "extra": [
   {
    "q": "The heat flux in film boiling increases again with excess temperature mainly because of radiation to the liquid.",
    "tf": true,
    "a": true,
    "w": "في الغليان الفيلمي الإشعاع بيبقى مؤثر وبيعيد الفيض للزيادة مع فرق الحرارة."
   },
   {
    "q": "In the transition boiling regime, both nucleate and film boiling occur partially.",
    "tf": true,
    "a": true,
    "w": "الغليان الانتقالي خليط: جزء من السطح نووي وجزء مغطى بفيلم بخار."
   },
   {
    "q": "A liquid slightly above its saturation temperature without bubble formation is in a metastable state.",
    "tf": true,
    "a": true,
    "w": "قبل تكوّن الفقاعات السائل بيكون فائق التسخين شوية في حالة مستقرة ظاهرياً (metastable)."
   },
   {
    "q": "When cooling a surface gradually from point E, the boiling curve is retraced exactly back through point C.",
    "tf": true,
    "a": false,
    "w": "التبريد بيفضل في الغليان الفيلمي لحد النقطة D وبعدين بينزل فجأة للنووي، ما بيرجع بنفس الطريق."
   },
   {
    "q": "The low heat transfer rates in the film boiling region are caused by:",
    "o": [
     "The absence of any vapor.",
     "The vapor film between the heater surface and the liquid.",
     "The low saturation temperature.",
     "The absence of gravity."
    ],
    "a": 1,
    "w": "طبقة البخار بين السطح والسائل هي المسؤولة عن ضعف انتقال الحرارة في الغليان الفيلمي."
   },
   {
    "q": "The critical heat flux is of prime engineering importance mainly because:",
    "o": [
     "It marks the start of boiling.",
     "Exceeding it can cause a sudden large rise in surface temperature and burnout.",
     "It is where radiation starts.",
     "It is where condensation begins."
    ],
    "a": 1,
    "w": "تجاوز الفيض الحرج بيسبب قفزة كبيرة في حرارة السطح وظاهرة الحرق، عشان كده بنصمم تحتو."
   }
  ]
 },
 {
  "exp": [
   "أنماط الغليان مختلفة جداً في طبيعتها، فكل نمط ليه علاقاته الخاصة. في نمط الحمل الطبيعي بنستخدم علاقات الحمل الطبيعي العادية.",
   "في الغليان النووي ما فيه علاقة نظرية عامة؛ بنستخدم علاقات تجريبية، وانتقال الحرارة بيعتمد بقوة على طبيعة مواقع التكوين ونوع وحالة السطح.",
   "أشهر علاقة للغليان النووي علاقة روزينو (Rohsenow, 1952): <span dir=\"ltr\">q̇<sub>nucleate</sub> = μ<sub>l</sub> h<sub>fg</sub> [g(ρ<sub>l</sub>−ρ<sub>v</sub>)/σ]<sup>1/2</sup> [c<sub>pl</sub>(T<sub>s</sub>−T<sub>sat</sub>)/(C<sub>sf</sub> h<sub>fg</sub> Pr<sub>l</sub><sup>n</sup>)]<sup>3</sup></span>.",
   "ثابت <span dir=\"ltr\">C<sub>sf</sub></span> والأس n بيعتمدو على تركيبة السائل والسطح (زي موية على ستانلس مصقول: <span dir=\"ltr\">C<sub>sf</sub> = 0.0130, n = 1.0</span>).",
   "علاقة روزينو بتنفع لأي شكل هندسي لأنو الغليان النووي أساساً ما بيعتمد على شكل السطح أو اتجاهه، وهي للأسطح النضيفة والناعمة نسبياً.",
   "دقة العلاقة محدودة: الخطأ في الفيض الحراري لفرق حرارة معين ممكن يوصل <span dir=\"ltr\">±100%</span>، وفي فرق الحرارة لفيض معين حوالي <span dir=\"ltr\">±30%</span>.",
   "الفيض الحرج (CHF) حددوه Kutateladze (1948) وZuber (1958) نظرياً: <span dir=\"ltr\">q̇<sub>max</sub> = C<sub>cr</sub> h<sub>fg</sub> [σ g ρ<sub>v</sub><sup>2</sup> (ρ<sub>l</sub>−ρ<sub>v</sub>)]<sup>1/4</sup></span>، والثابت <span dir=\"ltr\">C<sub>cr</sub></span> بيعتمد على شكل السخان وقيمته عموماً حوالي 0.15.",
   "الفيض الحرج ما بيعتمد على تركيبة السائل مع السطح ولا على اللزوجة والموصلية والحرارة النوعية للسائل. بيزيد مع الضغط لحد حوالي تلت الضغط الحرج وبعدين بينقص لحد ما يصفر عند الضغط الحرج. وبيتناسب طردي مع <span dir=\"ltr\">h<sub>fg</sub></span>، فالموية بتديني فيض حرج عالي.",
   "أقل فيض حراري (عند نقطة Leidenfrost) من علاقة Zuber: <span dir=\"ltr\">q̇<sub>min</sub> = 0.09 ρ<sub>v</sub> h<sub>fg</sub> [σ g (ρ<sub>l</sub>−ρ<sub>v</sub>)/(ρ<sub>l</sub>+ρ<sub>v</sub>)<sup>2</sup>]<sup>1/4</sup></span> لصفيحة أفقية كبيرة، وخطأها ممكن يتجاوز 50%.",
   "الغليان الفيلمي على أسطوانة أو كرة أفقية قطرها D: <span dir=\"ltr\">q̇<sub>film</sub> = C<sub>film</sub> [g k<sub>v</sub><sup>3</sup> ρ<sub>v</sub>(ρ<sub>l</sub>−ρ<sub>v</sub>) [h<sub>fg</sub>+0.4c<sub>pv</sub>(T<sub>s</sub>−T<sub>sat</sub>)] / (μ<sub>v</sub> D (T<sub>s</sub>−T<sub>sat</sub>))]<sup>1/4</sup> (T<sub>s</sub>−T<sub>sat</sub>)</span>.",
   "فوق حوالي <span dir=\"ltr\">300°C</span> الإشعاع عبر طبقة البخار بيبقى مؤثر، والآليتين بيأثروا على بعض سلباً فالفيض الكلي أقل من مجموعهم: <span dir=\"ltr\">q̇<sub>total</sub> = q̇<sub>film</sub> + (3/4) q̇<sub>rad</sub></span>.",
   "تحسين الغليان النووي: الخشونة والاتساخ بيزودو مواقع التكوين فبيزودو انتقال الحرارة (تأثيرها بينقص مع الزمن). وفيه أسطح مصنّعة بتحسن الأداء بشكل دائم: انتقال الحرارة يزيد لحد 10 مرات والفيض الحرج لحد 3 مرات.",
   "مثال محلول: موية بتغلي عند 1 atm في قدر ستانلس مصقول قطره <span dir=\"ltr\">30 cm</span> وحرارة قاعه <span dir=\"ltr\">108°C</span>: بعلاقة روزينو <span dir=\"ltr\">q̇ = 7.21×10<sup>4</sup> W/m²</span> والقدرة الكلية <span dir=\"ltr\">≈ 5.1 kW</span> ومعدل التبخر <span dir=\"ltr\">≈ 2.26 g/s</span>.",
   "مثال محلول: سخان نيكل قطره <span dir=\"ltr\">1 cm</span> في موية عند 1 atm: الفيض الحرج <span dir=\"ltr\">≈ 1.02×10<sup>6</sup> W/m²</span> (بـ <span dir=\"ltr\">C<sub>cr</sub> = 0.12</span> من جدول أبعاد السخان).",
   "مثال محلول: سلك نحاس مصقول قطره <span dir=\"ltr\">5 mm</span> عند <span dir=\"ltr\">350°C</span> في موية: غليان فيلمي، الفيض <span dir=\"ltr\">≈ 5.93×10<sup>4</sup> W/m²</span> والإشعال مهمل لانبعاثية السلك الصغيرة، والقدرة لكل متر طول <span dir=\"ltr\">≈ 936 W</span>."
  ],
  "quiz": [
   {
    "q": "In the nucleate boiling regime, heat transfer rates are determined using:",
    "o": [
     "General theoretical relations.",
     "Experimentally based correlations.",
     "Natural convection relations.",
     "Radiation relations."
    ],
    "a": 1,
    "w": "ما فيه علاقة نظرية عامة للغليان النووي؛ بنستخدم علاقات تجريبية زي علاقة روزينو."
   },
   {
    "q": "The Rohsenow correlation for nucleate boiling is applicable to:",
    "o": [
     "Any geometry, since nucleate boiling is essentially independent of surface geometry and orientation.",
     "Horizontal flat plates only.",
     "Vertical cylinders only.",
     "Rough and dirty surfaces only."
    ],
    "a": 0,
    "w": "الغليان النووي ما بيعتمد على شكل السطح أو اتجاهه، فالعلاقة بتنفع لأي شكل، لكن للأسطح النضيفة الناعمة نسبياً."
   },
   {
    "q": "The error involved in the Rohsenow correlation is about 100% for the heat transfer rate for a given excess temperature, and about ___ for the excess temperature for a given heat transfer rate:",
    "o": [
     "10%",
     "30%",
     "50%",
     "200%"
    ],
    "a": 1,
    "w": "الخطأ حوالي 100% في الفيض لفرق حرارة معين، وحوالي 30% في فرق الحرارة لفيض معين."
   },
   {
    "q": "Water is boiled at 1 atm in a mechanically polished stainless steel pan (C_sf = 0.0130, n = 1.0). The bottom inner surface is at 108°C and its diameter is 30 cm. Using the Rohsenow relation with σ = 0.0589 N/m, ρ_l = 957.9 kg/m³, ρ_v = 0.6 kg/m³, h_fg = 2257 kJ/kg, μ_l = 0.282×10⁻³ kg/m·s, c_pl = 4217 J/kg·°C and Pr_l = 1.75, the rate of heat transfer to the water is closest to:",
    "o": [
     "5.1 kW",
     "1.0 kW",
     "10.2 kW"
    ],
    "a": 0,
    "w": "بعلاقة روزينو الفيض ≈ 7.21×10⁴ W/m²، نضربه في مساحة القاع π(0.3)²/4 ≈ 0.0707 m² فتطلع القدرة ≈ 5.1 kW."
   },
   {
    "q": "A pan delivers 5097 W to boiling water at 1 atm (h_fg = 2257 kJ/kg). The rate of evaporation is closest to:",
    "o": [
     "0.23 g/s",
     "2.26 g/s",
     "22.6 g/s"
    ],
    "a": 1,
    "w": "معدل التبخر = القدرة على حرارة التبخير: 5097 / (2257×10³) ≈ 2.26×10⁻³ kg/s يعني حوالي 2.26 جرام في الثانية."
   },
   {
    "q": "The critical heat flux in nucleate pool boiling was determined theoretically by:",
    "o": [
     "Rohsenow in 1952.",
     "Kutateladze in 1948 and Zuber in 1958.",
     "Nusselt in 1916.",
     "Griffith in 1983."
    ],
    "a": 1,
    "w": "Kutateladze في روسيا 1948 وZuber في أمريكا 1958 حددو الفيض الحرج نظرياً."
   },
   {
    "q": "The constant C_cr in the critical heat flux relation depends on the heater geometry, but its value is generally about:",
    "o": [
     "0.015",
     "0.15",
     "1.5",
     "15"
    ],
    "a": 1,
    "w": "C_cr حوالي 0.15 عموماً وبتتغير حسب شكل السخان."
   },
   {
    "q": "For water at 1 atm (σ = 0.0589 N/m, ρ_l = 957.9, ρ_v = 0.6 kg/m³, h_fg = 2257 kJ/kg), the maximum heat flux for a large horizontal plate (C_cr = 0.15) is closest to:",
    "o": [
     "1.27×10⁵ W/m²",
     "1.27×10⁶ W/m²",
     "1.02×10⁷ W/m²"
    ],
    "a": 1,
    "w": "q_max = 0.15 × 2257×10³ × [0.0589 × 9.81 × 0.6² × 957.3]^0.25 ≈ 1.27×10⁶ W/m²."
   },
   {
    "q": "The critical heat flux increases with pressure up to about:",
    "o": [
     "One-third of the critical pressure, then decreases to zero at the critical pressure.",
     "The critical pressure, then remains constant.",
     "Twice the critical pressure.",
     "Half of the atmospheric pressure."
    ],
    "a": 0,
    "w": "الفيض الحرج بيزيد مع الضغط لحد تلت الضغط الحرج تقريباً، وبعدين بينقص لحد ما يصفر عند الضغط الحرج."
   },
   {
    "q": "A 1-cm-diameter nickel-plated steel heating element boils water at 1 atm. With C_cr = 0.12 (from the heater dimension parameter L* ≈ 2.0), the maximum heat flux in the nucleate boiling regime is closest to:",
    "o": [
     "1.02×10⁵ W/m²",
     "1.02×10⁶ W/m²",
     "5.10×10⁶ W/m²"
    ],
    "a": 1,
    "w": "q_max = 0.12 × 2257×10³ × [0.0589 × 9.81 × 0.6² × 957.3]^0.25 ≈ 1.02×10⁶ W/m²."
   }
  ],
  "extra": [
   {
    "q": "The critical heat flux is independent of the fluid-heating surface combination, as well as the viscosity, thermal conductivity and specific heat of the liquid.",
    "tf": true,
    "a": true,
    "w": "الفيض الحرج ما بيعتمد على تركيبة السائل مع السطح ولا على خواص السائل دي؛ بيعتمد أساساً على h_fg والخواص الفاصلة بين الطورين."
   },
   {
    "q": "Large maximum heat fluxes can be obtained using fluids with a large enthalpy of vaporization, such as water.",
    "tf": true,
    "a": true,
    "w": "الفيض الحرج بيتناسب طردي مع h_fg، فالسوائل زي الموية (h_fg كبيرة) بتديني فيض حرج عالي."
   },
   {
    "q": "The minimum heat flux occurs at the Leidenfrost point and represents:",
    "o": [
     "The upper limit for the heat flux in the nucleate boiling regime.",
     "The lower limit for the heat flux in the film boiling regime.",
     "The heat flux at the start of natural convection.",
     "The maximum radiation heat flux."
    ],
    "a": 1,
    "w": "أقل فيض هو الحد الأدنى للفيض في نمط الغليان الفيلمي، عند النقطة D."
   },
   {
    "q": "The minimum heat flux relation derived by Zuber for a large horizontal plate can be in error by:",
    "o": [
     "1% or less.",
     "5%.",
     "50% or more.",
     "It is exact."
    ],
    "a": 2,
    "w": "علاقة أقل فيض حراري خطأها ممكن يوصل 50% أو أكتر."
   },
   {
    "q": "For film boiling on a horizontal cylinder at surface temperatures typically above 300°C:",
    "o": [
     "Radiation across the vapor film becomes significant and must be considered.",
     "Radiation is always negligible.",
     "The vapor film disappears.",
     "The heat flux drops to zero."
    ],
    "a": 0,
    "w": "فوق 300 درجة تقريباً الإشعاع عبر طبقة البخار بيبقى مؤثر ولازم نحسبو، والفيض الكلي = فيض الفيلم + 3/4 فيض الإشعاع."
   },
   {
    "q": "In film boiling, the total heat flux with radiation considered is:",
    "o": [
     "q_film + q_rad",
     "q_film + (3/4) q_rad",
     "q_film − q_rad",
     "(3/4)(q_film + q_rad)"
    ],
    "a": 1,
    "w": "الآليتين بيأثروا على بعض سلباً، فالكلي أقل من مجموعهم: فيض الفيلم + تلاتة أرباع فيض الإشعاع."
   },
   {
    "q": "A 5-mm-diameter polished copper heating element (ε = 0.05) at 350°C boils water at 1 atm. The excess temperature is 250°C (much larger than 30°C), so the regime and the heat flux are closest to:",
    "o": [
     "Nucleate boiling, 5.9×10⁶ W/m²",
     "Film boiling, 5.9×10⁴ W/m²",
     "Natural convection, 5.9×10² W/m²"
    ],
    "a": 1,
    "w": "فرق 250 درجة أكبر بكثير من 30، يعني غليان فيلمي، وبعلاقة الغليان الفيلمي الفيض ≈ 5.93×10⁴ W/m² والإشعاع مهمل هنا."
   },
   {
    "q": "A 5-mm-diameter copper element has a film-boiling heat flux of 5.96×10⁴ W/m². With radiation negligible, the heat transfer rate per metre of element is closest to:",
    "o": [
     "93.6 W",
     "936 W",
     "9360 W"
    ],
    "a": 1,
    "w": "القدرة لكل متر = الفيض × πD = 5.96×10⁴ × π × 0.005 ≈ 936 واط لكل متر طول."
   },
   {
    "q": "Surface roughness and dirt enhance nucleate boiling heat transfer because they:",
    "o": [
     "Increase the vapor film thickness.",
     "Serve as additional nucleation sites.",
     "Reduce the surface tension to zero.",
     "Prevent bubble formation."
    ],
    "a": 1,
    "w": "الشوائب والخشونة بتعمل مواقع تكوين إضافية للفقاعات، لكن تأثيرها بينقص مع الزمن."
   },
   {
    "q": "Specially manufactured enhanced surfaces can increase nucleate boiling heat transfer by a factor of up to ___, and the critical heat flux by a factor of up to ___:",
    "o": [
     "2 and 1.5",
     "10 and 3",
     "100 and 10",
     "3 and 10"
    ],
    "a": 1,
    "w": "الأسطح المحسّنة ممكن تزيد انتقال الحرارة لحد 10 مرات والفيض الحرج لحد 3 مرات."
   }
  ]
 },
 {
  "exp": [
   "في الغليان الجبري (flow boiling) السائل بتدفّع بوسيلة خارجية زي مضخة وهو بيمر بعملية تغير طور، والغليان هنا بيجمع تأثيرات الحمل الجبري والغليان الحر مع بعض.",
   "الغليان الجبري بينقسم لخارجي (external) وداخلي (internal).",
   "في الجريان الخارجي: كل ما زادت سرعة السائل، زاد فيض الغليان النووي وزاد معاه الفيض الحرج.",
   "في الجريان الداخلي داخل أنبوب، الجريان ثنائي الطور بيمر بأنماط متتالية حسب نسبة البخار للسائل: جريان سائل منفرد، فقاعي (bubbly)، رصاصي/قابس (slug)، حلقي (annular)، ضبابي (mist)، وبخار منفرد.",
   "في منطقة الدخول السائل تحت-مبرد وانتقال الحرارة ليه بالحمل الجبري (لو أهملنا الغليان تحت-المبرد).",
   "الجريان الفقاعي: فقاعات منفردة عند جودة بخار (mass quality) منخفضة. الجريان القابس: الفقاعات بتندمج في قوابس بخار عند جودة متوسطة.",
   "الجريان الحلقي: قلب الجريان بخار بس والسائل فيلم على الحيطة، ومعاملات انتقال الحرارة فيه عالية جداً.",
   "الجريان الضبابي: بتحصل فيه قفزة نقصان حادة في معامل انتقال الحرارة. وفي النهاية السائل كلو بيتبخر ويبقى بخار منفرد فائق السخونية."
  ],
  "quiz": [
   {
    "q": "Flow boiling exhibits the combined effects of:",
    "o": [
     "Conduction and radiation.",
     "Convection and pool boiling.",
     "Condensation and evaporation.",
     "Diffusion and radiation."
    ],
    "a": 1,
    "w": "الغليان الجبري بيجمع تأثير الحمل الجبري وتأثير الغليان الحر مع بعض."
   },
   {
    "q": "In external flow boiling, the higher the fluid velocity:",
    "o": [
     "The lower the nucleate boiling heat flux.",
     "The higher the nucleate boiling heat flux and the critical heat flux.",
     "The lower the critical heat flux.",
     "Velocity has no effect."
    ],
    "a": 1,
    "w": "في الجريان الخارجي زيادة السرعة بتزيد فيض الغليان النووي والفيض الحرج مع بعض."
   },
   {
    "q": "The correct order of two-phase flow regimes along a heated tube is:",
    "o": [
     "Bubbly, liquid single-phase, slug, annular, mist, vapor single-phase.",
     "Liquid single-phase, bubbly, slug, annular, mist, vapor single-phase.",
     "Vapor single-phase, mist, annular, slug, bubbly, liquid single-phase.",
     "Liquid single-phase, annular, bubbly, slug, vapor single-phase, mist."
    ],
    "a": 1,
    "w": "الترتيب: سائل منفرد، فقاعي، قابس، حلقي، ضبابي، بخار منفرد."
   },
   {
    "q": "In the annular flow regime:",
    "o": [
     "The core of the flow is liquid and vapor is at the wall.",
     "The core of the flow is vapor only and liquid is adjacent to the wall, with very high heat transfer coefficients.",
     "Individual bubbles rise at low quality.",
     "The heat transfer coefficient drops sharply."
    ],
    "a": 1,
    "w": "الجريان الحلقي قلبه بخار والسائل فيلم على الحيطة، وفيه معاملات انتقال حرارة عالية جداً."
   },
   {
    "q": "The mist flow regime is characterized by:",
    "o": [
     "A sharp decrease in the heat transfer coefficient.",
     "The highest heat transfer coefficients.",
     "Pure liquid flow.",
     "The start of boiling."
    ],
    "a": 0,
    "w": "في الجريان الضبابي معامل انتقال الحرارة بينقص فجأة لأنو الحيطة بتبقى شبه جافة."
   },
   {
    "q": "Slug flow occurs at:",
    "o": [
     "Very low mass qualities.",
     "Moderate mass qualities, where bubbles coalesce into slugs of vapor.",
     "Very high mass qualities.",
     "Zero quality."
    ],
    "a": 1,
    "w": "الجريان القابس بيحصل عند جودة بخار متوسطة لما الفقاعات تندمج في قوابس."
   }
  ],
  "extra": [
   {
    "q": "In the inlet region of a heated tube with subcooled liquid, heat transfer to the liquid is by forced convection (assuming no subcooled boiling).",
    "tf": true,
    "a": true,
    "w": "قبل ما يبدأ الغليان، السائل تحت-مبرد وانتقال الحرارة بالحمل الجبري العادي."
   },
   {
    "q": "In the vapor single-phase region at the end of the tube, the vapor is superheated.",
    "tf": true,
    "a": true,
    "w": "بعد ما السائل كلو يتبخر، البخار بيفضل يتسخن فوق درجة التشبع."
   },
   {
    "q": "Bubbly flow consists of:",
    "o": [
     "A vapor core with liquid film at the wall.",
     "Individual bubbles at low mass qualities.",
     "Large slugs of vapor.",
     "Superheated vapor only."
    ],
    "a": 1,
    "w": "الجريان الفقاعي فقاعات منفردة عند جودة منخفضة."
   },
   {
    "q": "Flow boiling is classified as:",
    "o": [
     "Natural and forced.",
     "External and internal.",
     "Laminar and turbulent.",
     "Film and dropwise."
    ],
    "a": 1,
    "w": "الغليان الجبري بينقسم لخارجي (على سطح) وداخلي (داخل أنبوب)."
   },
   {
    "q": "Compared with pool boiling alone, flow boiling inside a tube generally involves:",
    "o": [
     "No phase change.",
     "Only natural convection effects.",
     "The combined effects of forced convection and pool boiling.",
     "Only radiation."
    ],
    "a": 2,
    "w": "الغليان الجبري خليط من الحمل الجبري والغليان الحر."
   }
  ]
 },
 {
  "exp": [
   "التكثيف (condensation) بيحصل لما درجة حرارة البخار تنزل تحت درجة التشبع. بنركز هنا على التكثيف على الأسطح الصلبة، وليه شكلين: تكثيف فيلمي وتكثيف قطري.",
   "التكثيف الفيلمي (film condensation): المكثّف بيبلّل السطح ويكوّن فيلم سائل بغطي السطح، والفيلم دا بيعمل مقاومة لانتقال الحرارة.",
   "التكثيف القطري (dropwise condensation): البخار المكثّف بيكوّن قطرات على السطح بتنزلق لما تكبر، فما فيه فيلم يقاوم انتقال الحرارة، ومعدلات انتقال الحرارة ممكن تكون أكتر من 10 مرات من الفيلمي.",
   "في التكثيف الفيلمي على صفيحة رأسية: الفيلم بيبدأ يتكوّن من أعلى الصفيحة وينزل بالجاذبية، وسماكته δ بتزيد في اتجاه الجريان x. الحرارة الكامنة h_fg بتتحرر أثناء التكثيف وبتنتقل عبر الفيلم للصفيحة.",
   "شرط التكثيف: حرارة السطح T_s لازم تكون أقل من حرارة التشبع. حرارة الفيلم عند السطح الفاصل مع البخار = T_sat وبتنقص تدريجياً لـ T_s عند الحيطة.",
   "أنماط جريان الفيلم بتحددها رقم رينولدز <span dir=\"ltr\">Re = ρ<sub>l</sub> V<sub>l</sub> D<sub>h</sub> / μ<sub>l</sub></span> بالقطر الهيدروليكي <span dir=\"ltr\">D<sub>h</sub> = 4δ</span>: <span dir=\"ltr\">Re &lt; 30</span> صفائحي بلا موجات، <span dir=\"ltr\">30 &lt; Re &lt; 1800</span> صفائحي-موجي، <span dir=\"ltr\">Re &gt; 1800</span> مضطرب. ورينولدز بيزيد في اتجاه الجريان لتحت.",
   "افتراضات تحليل نسلت (Nusselt): الصفيحة والبخار في حرارتين ثابتتين وتوزيع الحرارة خطي عبر الفيلم، انتقال الحرارة عبر الفيلم بالتوصيل الخالص، البخار ساكن (ما بيجرّ الفيلم)، الجريان صفائحي وخواصه ثابتة، وعجلة الفيلم مهملة.",
   "نتيجة التحليل: سماكة الفيلم <span dir=\"ltr\">δ(x) = [4μ<sub>l</sub>k<sub>l</sub>(T<sub>sat</sub>−T<sub>s</sub>)x / (gρ<sub>l</sub>(ρ<sub>l</sub>−ρ<sub>v</sub>)h<sub>fg</sub>)]<sup>1/4</sup></span>، والمعامل المحلي <span dir=\"ltr\">h<sub>x</sub> = k<sub>l</sub>/δ</span>.",
   "متوسط المعامل على الصفيحة: <span dir=\"ltr\">h<sub>avg</sub> = (4/3) h<sub>x=L</sub> = 0.943 [gρ<sub>l</sub>(ρ<sub>l</sub>−ρ<sub>v</sub>)h<sub>fg</sub>k<sub>l</sub><sup>3</sup> / (μ<sub>l</sub>(T<sub>sat</sub>−T<sub>s</sub>)L)]<sup>1/4</sup></span> للنمط الصفائحي (<span dir=\"ltr\">Re &lt; 30</span>).",
   "علاقة نسلت بتقلّل انتقال الحرارة عن الحقيقة لأنها بتتجاهل التوزيع غير الخطي للحرارة وتبريد المكثّف تحت التشبع. التصحيح: نستبدل <span dir=\"ltr\">h<sub>fg</sub></span> بـ <span dir=\"ltr\">h*<sub>fg</sub> = h<sub>fg</sub> + 0.68 c<sub>pl</sub>(T<sub>sat</sub>−T<sub>s</sub>)</span>.",
   "في النمط الصفائحي ممكن نكتب <span dir=\"ltr\">h<sub>avg</sub> ≅ 1.47 k<sub>l</sub> Re<sup>−1/3</sup> (g/ν<sub>l</sub><sup>2</sup>)<sup>1/3</sup></span> لـ <span dir=\"ltr\">ρ<sub>v</sub> ≪ ρ<sub>l</sub></span>، ونتايجها متوافقة جداً مع التجارب.",
   "النمط الصفائحي-الموجي (wavy): الموجات على سطح الفيلم بتزيد انتقال الحرارة بحوالي 20% في المتوسط وممكن تتجاوز 50%. علاقة Kutateladze: <span dir=\"ltr\">h = Re k<sub>l</sub>/(1.08 Re<sup>1.22</sup> − 5.2) · (g/ν<sub>l</sub><sup>2</sup>)<sup>1/3</sup></span>، مع <span dir=\"ltr\">Re = [4.81 + 3.70 L k<sub>l</sub>(T<sub>sat</sub>−T<sub>s</sub>)/(μ<sub>l</sub> h*<sub>fg</sub>) · (g/ν<sub>l</sub><sup>2</sup>)<sup>1/3</sup>]<sup>0.820</sup></span>.",
   "النمط المضطرب (turbulent) علاقة Labuntsov (1957): <span dir=\"ltr\">h = Re k<sub>l</sub>/[8750 + 58 Pr<sup>−0.5</sup>(Re<sup>0.75</sup> − 253)] · (g/ν<sub>l</sub><sup>2</sup>)<sup>1/3</sup></span>، والخواص بتتقيّم في درجة حرارة الفيلم.",
   "مثال محلول: بخار مشبع عند 1 atm بيتكثف على صفيحة رأسية <span dir=\"ltr\">2 m × 3 m</span> حرارتها <span dir=\"ltr\">80°C</span>: بنفترض صفائحي-موجي ونتحقق: <span dir=\"ltr\">h*<sub>fg</sub> = 2314 kJ/kg</span>، <span dir=\"ltr\">Re = 1287</span> (بين 30 و1800 ✓)، <span dir=\"ltr\">h = 5850 W/m²·°C</span>، القدرة <span dir=\"ltr\">Q̇ = 7.02×10<sup>5</sup> W</span>، ومعدل التكثيف <span dir=\"ltr\">0.303 kg/s</span>."
  ],
  "quiz": [
   {
    "q": "Condensation occurs when the temperature of a vapor is reduced:",
    "o": [
     "Above its saturation temperature.",
     "Below its saturation temperature.",
     "To the critical temperature.",
     "To the film temperature."
    ],
    "a": 1,
    "w": "التكثيف بيحصل لما حرارة البخار تنزل تحت درجة التشبع."
   },
   {
    "q": "In film condensation, the surface is blanketed by a liquid film, which:",
    "o": [
     "Enhances heat transfer.",
     "Serves as a resistance to heat transfer.",
     "Has no effect on heat transfer.",
     "Prevents condensation."
    ],
    "a": 1,
    "w": "فيلم السائل بيغطي السطح وبيعمل مقاومة لانتقال الحرارة."
   },
   {
    "q": "Heat transfer rates in dropwise condensation can be more than ___ times larger than in film condensation:",
    "o": [
     "2",
     "5",
     "10",
     "100"
    ],
    "a": 2,
    "w": "التكثيف القطري معدلاته أكتر من 10 مرات من الفيلمي لأنو ما فيه فيلم يقاوم."
   },
   {
    "q": "For film condensation on a vertical plate, the dimensionless parameter controlling the transition between flow regimes is:",
    "o": [
     "The Nusselt number.",
     "The Reynolds number, with hydraulic diameter D_h = 4δ.",
     "The Grashof number.",
     "The Prandtl number."
    ],
    "a": 1,
    "w": "التحكم في الانتقال بين الأنماط برقم رينولدز، والقطر الهيدروليكي للفيلم = 4δ."
   },
   {
    "q": "The three prime flow regimes of condensate on a vertical plate are:",
    "o": [
     "Laminar for Re &lt; 30, wavy-laminar for 30 &lt; Re &lt; 1800, turbulent for Re &gt; 1800.",
     "Laminar for Re &lt; 2300, turbulent for Re &gt; 2300.",
     "Wavy for Re &lt; 30, laminar for 30 &lt; Re &lt; 1800, turbulent for Re &gt; 1800.",
     "Turbulent for Re &lt; 30, laminar for Re &gt; 1800."
    ],
    "a": 0,
    "w": "صفائحي بلا موجات لحد 30، صفائحي-موجي لحد 1800، ومضطرب فوق 1800."
   },
   {
    "q": "Which of the following is NOT one of the Nusselt analysis assumptions for laminar film condensation?",
    "o": [
     "The temperature across the liquid film varies linearly.",
     "Heat transfer across the film is by pure conduction.",
     "The vapor exerts a large drag force on the condensate.",
     "The flow of the condensate is laminar with constant properties."
    ],
    "a": 2,
    "w": "نسلت بيفترض البخار ساكن وما بيأثر بأي سحب على الفيلم، عكس الاختيار دا."
   },
   {
    "q": "The average heat transfer coefficient over the whole vertical plate is related to the local coefficient at x = L by:",
    "o": [
     "h_avg = h_x=L",
     "h_avg = (4/3) h_x=L",
     "h_avg = (3/4) h_x=L",
     "h_avg = 2 h_x=L"
    ],
    "a": 1,
    "w": "h_avg = (1/L)∫h_x dx = (4/3) h_x عند x = L."
   },
   {
    "q": "The modified latent heat of vaporization that accounts for the nonlinear temperature profile and condensate subcooling is:",
    "o": [
     "h*_fg = h_fg − 0.68 c_pl(T_sat − T_s)",
     "h*_fg = h_fg + 0.68 c_pl(T_sat − T_s)",
     "h*_fg = h_fg + c_pv(T_s − T_sat)",
     "h*_fg = 0.68 h_fg"
    ],
    "a": 1,
    "w": "h*_fg = h_fg + 0.68 c_pl (T_sat − T_s)، والتعديل بيحسب تبريد المكثف تحت التشبع وعدم خطية التوزيع."
   },
   {
    "q": "Saturated steam at 1 atm condenses on a 2-m-high, 3-m-wide vertical plate held at 80°C. With h*_fg = 2314 kJ/kg, k_l = 0.675 W/m·°C, μ_l = 0.315×10⁻³ kg/m·s and ν_l = 0.326×10⁻⁶ m²/s, the wavy-laminar relation gives Re ≈ 1287 and the condensation heat transfer coefficient is closest to:",
    "o": [
     "585 W/m²·°C",
     "5850 W/m²·°C",
     "58,500 W/m²·°C"
    ],
    "a": 1,
    "w": "h = Re k_l/(1.08 Re^1.22 − 5.2) × (g/ν_l²)^(1/3) = 1287×0.675/(1.08×1287^1.22 − 5.2) × (9.81/(0.326×10⁻⁶)²)^(1/3) ≈ 5850 W/m²·°C."
   }
  ],
  "extra": [
   {
    "q": "The Reynolds number of the condensate increases in the flow direction down the plate.",
    "tf": true,
    "a": true,
    "w": "كل ما نزلنا لتحت الفيلم بيسمك والتدفق بيزيد، فرينولدز بيزيد في اتجاه الجريان."
   },
   {
    "q": "The waves at the liquid-vapor interface in wavy-laminar flow increase the heat transfer on average by about:",
    "o": [
     "1%.",
     "20%, and it can exceed 50%.",
     "100%.",
     "They decrease it."
    ],
    "a": 1,
    "w": "الموجات بتزيد انتقال الحرارة بحوالي 20% في المتوسط وممكن تتجاوز 50%."
   },
   {
    "q": "Saturated steam at 100°C condenses on one face of a 2 m × 3 m plate held at 80°C. The average coefficient is 5850 W/m²·°C. The heat transfer rate is closest to:",
    "o": [
     "7.02×10⁴ W",
     "7.02×10⁵ W",
     "7.02×10⁶ W"
    ],
    "a": 1,
    "w": "Q = h A (T_sat − T_s) = 5850 × (2×3) × 20 = 7.02×10⁵ واط."
   },
   {
    "q": "Steam condenses on a plate at a heat transfer rate of 702 kW. With the modified latent heat h*_fg = 2314 kJ/kg, the condensate mass flow rate is closest to:",
    "o": [
     "0.0303 kg/s",
     "0.303 kg/s",
     "3.03 kg/s"
    ],
    "a": 1,
    "w": "ṁ = Q/h*_fg = 7.02×10⁵ / 2314×10³ ≈ 0.303 kg/s، يعني حوالي 303 جرام في الثانية."
   },
   {
    "q": "Condensate leaves a vertical plate of width 0.5 m at a rate of 0.0075 kg/s (μ_l = 0.30×10⁻³ kg/m·s). The Reynolds number (Re = 4ṁ/(b μ_l)) and the flow regime are:",
    "o": [
     "Re = 50, wavy-laminar.",
     "Re = 200, wavy-laminar.",
     "Re = 25, laminar (wave-free)."
    ],
    "a": 1,
    "w": "Re = 4×0.0075/(0.5×0.30×10⁻³) = 0.03/0.00015 = 200، بين 30 و1800 يعني صفائحي-موجي."
   },
   {
    "q": "Condensate (μ_l = 0.30×10⁻³ kg/m·s) leaves a vertical plate of width 0.5 m at 0.0011 kg/s. The Reynolds number and flow regime are:",
    "o": [
     "Re ≈ 29, laminar (wave-free).",
     "Re ≈ 200, wavy-laminar.",
     "Re ≈ 2000, turbulent."
    ],
    "a": 0,
    "w": "Re = 4×0.0011/(0.5×0.30×10⁻³) ≈ 29 أقل من 30، يعني صفائحي بلا موجات."
   },
   {
    "q": "For the turbulent flow of condensate on vertical plates (Labuntsov relation), the physical properties of the condensate are evaluated at:",
    "o": [
     "The saturation temperature.",
     "The wall temperature.",
     "The film temperature.",
     "The critical temperature."
    ],
    "a": 2,
    "w": "خواص المكثف بتتقيّم في درجة حرارة الفيلم T_f = (T_sat + T_s)/2."
   }
  ]
 },
 {
  "exp": [
   "الصفيحة المائلة: في النمط الصفائحي بنستبدل g بـ <span dir=\"ltr\">g cosθ</span> (θ الزاوية من الرأسي)، فـ <span dir=\"ltr\">h<sub>inclined</sub> = h<sub>vert</sub> (cosθ)<sup>1/4</sup></span>. مثال: نفس الصفيحة السابقة بميلان 30°: <span dir=\"ltr\">h = 5643 W/m²·°C</span> والتكثيف نقص حوالي 3.3%.",
   "الأنابيب الرأسية: بتتحسب بنفس علاقات الصفيحة الرأسية طالما قطر الأنبوب كبير بالنسبة لسماكة الفيلم.",
   "الأنبوب الأفقي: <span dir=\"ltr\">h<sub>horiz</sub> = 0.729 [gρ<sub>l</sub>(ρ<sub>l</sub>−ρ<sub>v</sub>)h*<sub>fg</sub>k<sub>l</sub><sup>3</sup> / (μ<sub>l</sub>(T<sub>sat</sub>−T<sub>s</sub>)D)]<sup>1/4</sup></span>، وللكرة نفس الصيغة بثابت 0.815. معامل الأنبوب الأفقي عادة أعلى من الصفيحة الرأسية لأنو مسار تصريف الفيلم قصير.",
   "حزم الأنابيب: المكثّف النازل من الأنابيب العليا بيزيد سماكة الفيلم على اللي تحتها، فمتوسط المعامل لعمود من N أنبوب: <span dir=\"ltr\">h<sub>horiz,N</sub> = h<sub>horiz,1</sub> / N<sup>1/4</sup></span>.",
   "مثال محلول: مكثّف محطة قدرة بخارية عند <span dir=\"ltr\">7.38 kPa</span> (حرارة التشبع <span dir=\"ltr\">40°C</span>) على أنبوب أفقي قطره <span dir=\"ltr\">3 cm</span> سطحه <span dir=\"ltr\">30°C</span>: <span dir=\"ltr\">h = 9294 W/m²·°C</span>، القدرة لكل متر <span dir=\"ltr\">≈ 8760 W</span>، والتكثيف <span dir=\"ltr\">3.6 g/s</span> لكل متر.",
   "مثال محلول: 12 أنبوب في 3 صفوف رأسية: <span dir=\"ltr\">h = 9294/3<sup>1/4</sup> = 7062 W/m²·°C</span>، والقدرة الكلية لكل متر <span dir=\"ltr\">≈ 79.9 kW</span>.",
   "التكثيف القطري من أكتر الآليات فعالية: القطرات بتكبر وتندمج وتنزلق، فمساحة أصغر بتديني نفس انتقال الحرارة. التحدي الحقيقي مش تحقيقه، لكن استدامته لفترات طويلة.",
   "علاقات Griffith (1983) للتكثيف القطري للبخار على أسطح نحاس: <span dir=\"ltr\">h<sub>dropwise</sub> = 51,104 + 2044 T<sub>sat</sub></span> لـ <span dir=\"ltr\">22°C &lt; T<sub>sat</sub> &lt; 100°C</span>، و<span dir=\"ltr\">255,310 W/m²·°C</span> لـ <span dir=\"ltr\">T<sub>sat</sub> &gt; 100°C</span>.",
   "تطبيق خاص: أنبوب الحرارة (heat pipe) بيستخدم دورة تبخر وتكثيف فبينقل حرارة كبيرة بفرق حرارة صغير جداً: مثال أنبوب بطول <span dir=\"ltr\">30 cm</span> بينقل <span dir=\"ltr\">180 W</span> بفرق <span dir=\"ltr\">3°C</span> بس، وقضيب نحاس يعمل نفس الشغل لازم يكون قطره حوالي 40 ضعف قطره."
  ],
  "quiz": [
   {
    "q": "For laminar film condensation on an inclined plate, the heat transfer coefficient is obtained from the vertical-plate relation by:",
    "o": [
     "Multiplying by sin θ.",
     "Replacing g by g cos θ, so h_inclined = h_vert (cos θ)^1/4.",
     "Replacing g by g tan θ.",
     "It is unchanged by inclination."
    ],
    "a": 1,
    "w": "في الصفيحة المائلة بنستبدل g بـ g cosθ، فالمعامل بيضرب في (cosθ)^0.25."
   },
   {
    "q": "A plate with a vertical film-condensation coefficient of 5850 W/m²·°C is tilted 30° from the vertical. Its new heat transfer coefficient is closest to:",
    "o": [
     "5643 W/m²·°C",
     "5066 W/m²·°C",
     "5850 W/m²·°C"
    ],
    "a": 0,
    "w": "h = 5850 × (cos 30°)^0.25 = 5850 × 0.9645 ≈ 5643 W/m²·°C."
   },
   {
    "q": "Vertical tubes can be treated with the vertical-plate condensation relations provided that:",
    "o": [
     "The tube diameter is small compared with the film thickness.",
     "The tube diameter is large relative to the film thickness.",
     "The tube is insulated.",
     "The vapor velocity is high."
    ],
    "a": 1,
    "w": "طالما القطر كبير بالنسبة لسماكة الفيلم، الانحناء مهمل وعلاقات الصفيحة الرأسية بتنفع."
   },
   {
    "q": "Steam at 7.38 kPa (T_sat = 40°C) condenses on a horizontal tube of 3 cm outer diameter held at 30°C. With h*_fg = 2435 kJ/kg, ρ_l = 994 kg/m³, k_l = 0.623 W/m·°C and μ_l = 0.720×10⁻³ kg/m·s, the horizontal-tube relation gives h ≈ 9294 W/m²·°C. The rate of heat transfer to the cooling water per metre of tube is closest to:",
    "o": [
     "876 W",
     "8760 W",
     "87,600 W"
    ],
    "a": 1,
    "w": "Q = h π D L ΔT = 9294 × π × 0.03 × 1 × 10 ≈ 8760 واط لكل متر."
   },
   {
    "q": "For a vertical tier of N horizontal tubes, the average heat transfer coefficient is related to that of a single tube by:",
    "o": [
     "h_N = h_1 × N^1/4",
     "h_N = h_1 / N^1/4",
     "h_N = h_1 / N",
     "h_N = h_1 (independent of N)"
    ],
    "a": 1,
    "w": "المكثف النازل بيسمك الفيلم على الأنابيب التحتانية، فالمتوسط بينقص: h_1/N^0.25."
   },
   {
    "q": "For 12 horizontal tubes arranged in 3 vertical tiers (h for a single tube = 9294 W/m²·°C), the average coefficient for all 12 tubes is closest to:",
    "o": [
     "3098 W/m²·°C",
     "7062 W/m²·°C",
     "9294 W/m²·°C"
    ],
    "a": 1,
    "w": "h = 9294 / 3^0.25 = 9294/1.316 ≈ 7062 W/m²·°C."
   },
   {
    "q": "For a bank of 12 horizontal tubes (D = 3 cm, ΔT = 10°C, average h = 7062 W/m²·°C), the total heat transfer rate per metre of tube length is closest to:",
    "o": [
     "7.99 kW",
     "79.9 kW",
     "799 kW"
    ],
    "a": 1,
    "w": "المساحة = 12 × π × 0.03 × 1 ≈ 1.131 m²، وQ = 7062 × 1.131 × 10 ≈ 79,870 واط ≈ 79.9 كيلوواط."
   },
   {
    "q": "The real challenge in dropwise condensation is:",
    "o": [
     "To achieve it in the first place.",
     "To sustain it for prolonged periods of time.",
     "To calculate its coefficient.",
     "To prevent droplets from forming."
    ],
    "a": 1,
    "w": "التحدي مش الوصول للتكثيف القطري، لكن الحفاظ عليه فترات طويلة."
   },
   {
    "q": "Using the Griffith correlation for dropwise condensation of steam on copper at T_sat = 80°C, the heat transfer coefficient is closest to:",
    "o": [
     "2.15×10⁵ W/m²·°C",
     "5.11×10⁴ W/m²·°C",
     "2.55×10³ W/m²·°C"
    ],
    "a": 0,
    "w": "h = 51,104 + 2044×80 = 51,104 + 163,520 ≈ 2.15×10⁵ W/m²·°C، أعلى بكتير من أي قيمة فيلمية."
   }
  ],
  "extra": [
   {
    "q": "The heat transfer coefficient for condensation on a horizontal tube is usually higher than on a vertical plate because the drainage path of the film is short.",
    "tf": true,
    "a": true,
    "w": "الفيلم على الأنبوب الأفقي بينزل مسافة قصيرة (نصف المحيط)، فبيفضل رقيق والمعامل عالي."
   },
   {
    "q": "Large heat transfer coefficients in dropwise condensation allow designers to achieve a specified heat transfer rate with a smaller surface area.",
    "tf": true,
    "a": true,
    "w": "معاملات التكثيف القطري العالية بتخلينا نصمم مساحات أصغر لنفس الأداء."
   },
   {
    "q": "For the single horizontal tube of the quiz (Q̇ = 8760 W per metre, h*_fg = 2435 kJ/kg), the rate of condensation per metre is closest to:",
    "o": [
     "0.36 g/s",
     "3.6 g/s",
     "36 g/s"
    ],
    "a": 1,
    "w": "ṁ = Q/h*_fg = 8760 / 2435×10³ ≈ 0.0036 kg/s = 3.6 جرام في الثانية لكل متر."
   },
   {
    "q": "If the tube bank had 4 vertical tiers instead of 3 (16 tubes total, single-tube h = 9294 W/m²·°C), the average coefficient would be closest to:",
    "o": [
     "2324 W/m²·°C",
     "6572 W/m²·°C",
     "8365 W/m²·°C"
    ],
    "a": 1,
    "w": "h = 9294 / 4^0.25 = 9294/1.414 ≈ 6572 W/m²·°C."
   },
   {
    "q": "A cylindrical heat pipe 30 cm long dissipates 180 W with a temperature difference of only 3°C. To conduct the same heat at the same ΔT, a copper rod (k = 401 W/m·°C) of the same length would need a cross-sectional area of about:",
    "o": [
     "4.5 cm²",
     "45 cm²",
     "449 cm²"
    ],
    "a": 2,
    "w": "A = Q̇ L/(k ΔT) = 180×0.3/(401×3) ≈ 0.0449 m² ≈ 449 cm²، يعني قطر حوالي 24 سم، عشان كده أنبوب الحرارة أقوى بمراحل من التوصيل الصلب."
   },
   {
    "q": "For dropwise condensation of steam on copper at T_sat = 120°C, the Griffith correlation gives:",
    "o": [
     "h = 51,104 + 2044×120 W/m²·°C",
     "h = 255,310 W/m²·°C",
     "h = 9294 W/m²·°C"
    ],
    "a": 1,
    "w": "فوق 100 درجة العلاقة الثانية: h = 255,310 W/m²·°C ثابتة."
   },
   {
    "q": "A sphere and a long horizontal tube have the same diameter and surface temperature in the same saturated vapor. In the laminar film-condensation correlation, the geometry factors are 0.815 for the sphere and 0.729 for the tube. If the tube has an average coefficient of 8000 W/m²·K, the sphere's average coefficient is closest to:",
    "o": [
     "7160 W/m²·K",
     "8000 W/m²·K",
     "8940 W/m²·K",
     "10000 W/m²·K"
    ],
    "a": 2,
    "w": "القطر وفرق الحرارة وخواص السائل نفسهم في الحالتين، فالجزء المرفوع للقوة ¼ بيتلغي في النسبة. بنضرب معامل الأنبوب في نسبة الثوابت: h_sphere = 8000 × (0.815/0.729) ≈ 8944 W/m²·K."
   },
   {
    "q": "Condensation heat transfer on a tube in a bank is not influenced by the neighboring tubes unless:",
    "o": [
     "The tubes are made of copper.",
     "The condensate from the tubes above drips on it.",
     "The vapor velocity is zero.",
     "The tubes are vertical."
    ],
    "a": 1,
    "w": "التأثير الوحيد هو المكثف النازل من الأنابيب اللي فوق، وعشان كده المعامل بينقص مع عدد الصفوف الرأسية."
   }
  ]
 }
];
