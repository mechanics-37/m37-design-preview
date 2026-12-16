/* Lecture 1: Boiling and Condensation. Original questions; source mapping is in the review ledger. */
window.M37_HMT2_CONTENT = window.M37_HMT2_CONTENT || {};
window.M37_HMT2_CONTENT[1] = [
  {
    "exp": [
      "التبخر بيحصل عند سطح السائل الحر؛ لو الضغط الجزئي للبخار فوق السطح أقل من ضغط التشبع عند حرارة السطح، في تبخر صافي. الغليان على سخان بيبدأ لما حرارة السطح تسمح بتكوّن فقاعات بخار عند السطح الملامس للسائل.",
      "عندنا تصنيفين مستقلين. مصدر حركة السائل: طبيعي (Pool boiling) أو مفروض بمضخة مثلاً (Flow boiling). وحالة السائل بعيد من السخان: تحت التشبع (Subcooled boiling) أو عند التشبع (Saturated boiling).",
      "قارن حرارة جسم السائل مع <bdi dir=\"ltr\">T_sat</bdi> عند ضغط المسألة، ما مع 100°C تلقائياً. قارن حرارة الجدار مع <bdi dir=\"ltr\">T_sat</bdi> عشان تحدد فرق حرارة الغليان؛ راقب الفقاعات عشان تعرف لو بدأ الغليان فعلاً."
    ],
    "quiz": [
      {
        "id": "phase-pump",
        "q": "A pump moves water through a heated channel at a pressure for which T_sat = 120°C. The bulk liquid is at 112°C, the wall is at 135°C, and vapor bubbles form at the wall. Which description best fits?",
        "o": [
          "Saturated flow boiling; vapor bubbles grow throughout the bulk.",
          "Subcooled pool boiling; bubbles tend to collapse away from the wall.",
          "Subcooled flow boiling; bubbles tend to collapse away from the wall.",
          "Single-phase forced convection; no local boiling is possible."
        ],
        "a": 2,
        "w": "<p>المضخة هي الدليل على الغليان الجبري. الجدار أعلى من التشبع بـ <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">135</span> −<wbr> <wbr><span style=\"white-space:nowrap\">120</span> =<wbr> <wbr><span style=\"white-space:nowrap\">15</span> K</bdi> وفي فقاعات فعلاً، إذن حصل غليان عند الجدار.</p><p>جسم السائل أقل من التشبع بـ <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">120</span> −<wbr> <wbr><span style=\"white-space:nowrap\">112</span> =<wbr> <wbr><span style=\"white-space:nowrap\">8</span> K</bdi>، فالبخار في الفقاعات ممكن يتكثف بعيد من الجدار. سخونة الجدار ما معناها السائل الرئيسي وصل للتشبع.</p>"
      },
      {
        "id": "phase-interface",
        "q": "Water at 45°C stands in a shallow pan. Its free surface slowly recedes without bubbles. What change most directly reduces the driving force for this mass loss at unchanged surface temperature?",
        "o": [
          "Raise the water-vapor partial pressure in the air toward saturation.",
          "Raise the total air pressure while keeping the water-vapor partial pressure unchanged.",
          "Lower the water-vapor partial pressure in the air further.",
          "Reduce the pan bottom temperature without changing the surface conditions."
        ],
        "a": 0,
        "w": "<p>السائل قاعد ينقص من السطح الحر من غير فقاعات؛ دي حالة تبخر. القوى الدافعة هنا مرتبطة بالفرق بين ضغط تشبع الموية عند حرارة السطح والضغط الجزئي لبخار الموية في الهواء.</p><p>رفع الضغط الجزئي للبخار نحو التشبع بيقلل الفرق. تغيير الضغط الكلي براهو ما هو نفس تغيير الضغط الجزئي.</p>"
      },
      {
        "id": "phase-pool",
        "q": "At the measured pressure a liquid saturates at 88°C. Its well-mixed bulk is at 88°C and a heater at 98°C produces rising vapor bubbles. No pump or imposed stream is present. How should the boiling be classified?",
        "o": [
          "Subcooled pool boiling, because the liquid is cooler than the heater.",
          "Saturated flow boiling, because the liquid visibly moves.",
          "Subcooled flow boiling, because the wall is 10 K above the bulk.",
          "Saturated pool boiling, because the bulk is at saturation and the motion is not imposed."
        ],
        "a": 3,
        "w": "<p>عشان تحدد التشبع قارن حرارة السائل مع <bdi dir=\"ltr\">T_sat =<wbr> <wbr><span style=\"white-space:nowrap\">88</span>°C</bdi>، ما مع حرارة السخان. وبما إنهم متساويين فالغليان مشبع.</p><p>الحركة ناتجة من الحمل الطبيعي والفقاعات. وجود حركة بالعين ما بكفي نسميها Flow boiling؛ لازم يكون في تيار مفروض.</p>"
      }
    ],
    "extra": [
      {
        "id": "phase-change-mode",
        "q": "A pumped channel initially has wall boiling with its bulk liquid 12 K below saturation. At the same pressure the bulk reaches saturation while wall bubbles continue and the pump runs unchanged. Which label changes?",
        "o": [
          "Flow becomes pool but subcooled remains.",
          "Subcooled becomes saturated but flow remains.",
          "Both classifications change.",
          "Neither changes, since vapor was present at both times."
        ],
        "a": 1,
        "w": "<p>الضغط ثابت، فحرارة التشبع ثابتة. الدليل المتغيّر هو حرارة جسم السائل: كانت أقل من التشبع ووصلت ليهو.</p><p>المضخة لسه شغالة، فمصدر الحركة ما اتغيّر. ظهور الفقاعات ما بحدد وحده تصنيف مشبع أو تحت التشبع.</p>"
      }
    ]
  },
  {
    "exp": [
      "في منحنى الغليان الحر المحور الأفقي <bdi dir=\"ltr\">ΔT =<wbr> T_s −<wbr> T_sat</bdi> والرأسي <bdi dir=\"ltr\">q″</bdi> (فيض الحرارة بوحدة W/m²). عند تسخين سطح مبلول: حمل طبيعي، بعده فقاعات منفصلة ثم تجمعات بخار في الغليان النووي، وبعدها نقطة الفيض الحرج CHF.",
      "بين CHF وقاع Leidenfrost يحصل الغليان الانتقالي: جزء من السطح مغطى ببخار عازل وجزء لسه بيتبلل. بعد القاع يتكون غشاء بخار مستقر؛ وجود الغشاء، ما مجرد تجاوز حرارة مثال معيّن، هو الفيصل.",
      "لو بتتحكم في القدرة، زيادة بسيطة فوق CHF ممكن تنط بحرارة الجدار للفرع الفيلمي وتعمل Burnout. لو بتتحكم في حرارة الجدار نفسها تقدر تمشي خلال الفرع الانتقالي. في التبريد من الفرع الفيلمي الانهيار وإعادة البلل قرب Leidenfrost ممكن ينزلوا حرارة الجدار فجأة."
    ],
    "quiz": [
      {
        "id": "curve-control",
        "q": "A measured pool-boiling curve has a peak C (ΔT = 32 K, q″ = 980 kW/m²), then a falling branch to a minimum D (ΔT = 95 K, q″ = 24 kW/m²), then a rising stable-film branch. A power-controlled heater initially operates just below C. If imposed flux rises above 980 kW/m², what is the immediate engineering concern?",
        "o": [
          "The wall may jump to a much hotter film-boiling state instead of following the falling branch.",
          "The wall temperature must fall along C–D until the flux matches the imposed power.",
          "At C the film ruptures and rewets the wall as it would on cooling through D.",
          "The wall stays in nucleate boiling because the minimum at D is below the applied flux."
        ],
        "a": 0,
        "w": "<p>النقطة C هي أكبر فيض يقدر يطلعو الفرع النووي في الحالة دي. فرع C–D كل نقاطو أقل من الفيض المفروض الجديد؛ ما بقدر يوازن القدرة دي.</p><p>المعدن يسخن لحد ما يصل فرع يقدر يصرف الفيض، أو يتلف قبل يصلو. C حد الغليان النووي، وD حد تاني على جهة الفيلم، ما نفس النقطة.</p>"
      },
      {
        "id": "curve-return",
        "q": "A power-controlled heater is initially on the stable film-boiling branch of a measured curve. The stable film branch ends at a minimum heat flux of 28 kW/m². Power is reduced until the flux drops below that minimum. What response is consistent with the boiling curve?",
        "o": [
          "The wall stays film-covered and retraces the branch through CHF with no temperature jump.",
          "The vapor film can collapse, the surface rewets, and wall temperature can drop abruptly.",
          "Vapor first forms at the heated surface; the wall must jump to a higher temperature.",
          "The minimum is an upper safety limit for nucleate boiling and marks burnout on heating."
        ],
        "a": 1,
        "w": "<p>الغشاء المستقر محتاج على الأقل الفيض عند القاع. لما الفيض ينزل تحته، مافي نقطة مستقرة للفيلم على الفرع ده.</p><p>بتحصل إعادة بلل وتنقص مقاومة انتقال الحرارة؛ عند نفس القدرة الصغيرة الجدار ما محتاج يفضل ساخن شديد. ما بنرجع بنفس المسار عبر CHF.</p>"
      },
      {
        "id": "curve-transition",
        "q": "On a temperature-controlled boiling test, raising wall superheat from 45 to 65 K reduces q″. Video shows wet patches alternating with vapor-covered patches on the heater. What physical interpretation fits both observations?",
        "o": [
          "Single-phase convection; the larger temperature difference stops buoyancy.",
          "Early nucleate boiling; generation of attached bubbles increases wetting as q″ falls.",
          "Transition boiling; more insulating vapor coverage reduces q″ despite the higher wall temperature.",
          "Stable film boiling; a continuous film has already covered the entire wall."
        ],
        "a": 2,
        "w": "<p>العامل الحاسم هو البلل المتقطع: الغشاء ما مستمر، لكن البخار بقى يغطي جزء أكبر من السطح. مقاومة البخار العالية ممكن تغلب أثر زيادة فرق الحرارة.</p><p>الغليان الفيلمي المستقر محتاج غشاء متصل، والغليان النووي ما بفسّر الميل السالب مع زيادة تغطية البخار بالطريقة دي.</p>"
      }
    ],
    "extra": [
      {
        "id": "curve-universal",
        "q": "At ΔT = 55 K a new fluid/heater pair gives a continuous, stable vapor blanket as independently observed. An old water curve had intermittent wetting at 55 K. Which classification should be used for the new pair?",
        "o": [
          "Transition boiling, because 55 K has the same meaning for every fluid.",
          "Natural convection, since a continuous film means no boiling.",
          "Nucleate boiling, because CHF is reached only at 100 K.",
          "Stable film boiling, because film continuity is observed and the old thresholds do not transfer."
        ],
        "a": 3,
        "w": "<p>55 K في المثال القديم وصف لنظام معيّن، ما حد عام. في الجهاز الجديد الملاحظة المباشرة بتقول إن الغشاء متصل ومستقر.</p><p>الغشاء المتقطع مع مناطق بتتبلل بيديك غليان انتقالي، أما هنا السطح معزول بغشاء مستمر.</p>"
      }
    ]
  },
  {
    "exp": [
      "الغليان قبل ظهور الفقاعات ممكن يتحلل بعلاقات الحمل الطبيعي. بعد بداية الغليان النووي بنستخدم علاقة تجريبية زي Rohsenow؛ ثوابت <bdi dir=\"ltr\">C_sf</bdi> و<bdi dir=\"ltr\">n</bdi> لازم تناسب السائل والسطح. للخواص الثابتة العلاقة فيها <bdi dir=\"ltr\">q″ ∝ (ΔT)³</bdi>. ما بنمدّها للفرع الانتقالي أو الفيلمي.",
      "فيض CHF الأكبر للفرع النووي. في صيغة Kutateladze–Zuber المعامل <bdi dir=\"ltr\">C_cr</bdi> بيعتمد على الهندسة. الصيغة الكلاسيكية ما فيها معامل للسائل–السطح، لكن تغيير السطح بشكل هندسي ممكن يغيّر CHF المقاس. الضغط والخواص بتأثر؛ اتجاه العلاقة مع الضغط ما خطي على كل المدى.",
      "أقل فيض مستقر للغليان الفيلمي عند Leidenfrost؛ علاقة Zuber للصفيحة الأفقية الكبيرة تقدير تقريبي وقد يكون خطؤه كبير. الرمز على يسار معادلة سلايد 17 مطبوع q_max، لكن سياق السلايد والمنحنى يقصد <bdi dir=\"ltr\">q″_min</bdi>.",
      "في الغليان الفيلمي بناخد خواص البخار عند متوسط حرارة الجدار والتشبع. مع وجود إشعاع، وفق العلاقة التقريبية في المحاضرة <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_total ≈ q″_film +<wbr> ¾ q″_rad</bdi> احسب الإشعاع باستخدام Kelvin قبل ما تحكم عليه؛ الأثر بيعتمد على الانبعاثية ودرجات الحرارة المطلقة.",
      "الخشونة أو التجاويف بتزيد مواقع تكوّن الفقاعات؛ تحسين نقل الحرارة عند نفس حرارة الجدار مختلف من زيادة حد CHF. عشان تتحول من الفيض للقدرة استخدم <bdi dir=\"ltr\">Q̇ =<wbr> q″ A</bdi>، ومعدل التبخر لصافي حرارة بتدخل سائل مشبع من غير فواقد <bdi dir=\"ltr\">ṁ =<wbr> Q̇/<wbr>h_fg</bdi>."
    ],
    "quiz": [
      {
        "id": "pool-forward",
        "q": "A known nucleate-boiling surface has area 0.042 m² and wall temperature 109°C. Saturated water at 100°C on a mechanically polished stainless-steel surface: C_sf = 0.013, n = 1, μ_l = 0.282×10⁻³ Pa·s, h_fg = 2257 kJ/kg, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, σ = 0.0589 N/m, c_pl = 4217 J/(kg·K), Pr_l = 1.75 and g = 9.81 m/s². Neglect other losses. What heat rate and evaporation rate are closest?",
        "o": [
          "103 kW and 45.5 g/s",
          "4.31 kW and 0.00191 g/s",
          "4.31 kW and 1.91 g/s",
          "4.31 W and 1.91 g/s"
        ],
        "a": 2,
        "w": "<p>النمط معروف إنو نووي، وصفة السطح معطاة، فبنستخدم Rohsenow. فرق الحرارة <bdi dir=\"ltr\">ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">109</span> −<wbr> <wbr><span style=\"white-space:nowrap\">100</span> =<wbr> <wbr><span style=\"white-space:nowrap\">9</span> K</bdi>. نحول <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2257</span> kJ/<wbr>kg =<wbr> <wbr><span style=\"white-space:nowrap\">2.257×10⁶</span> J/<wbr>kg</bdi></p><p>المعامل الأول <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">K =<wbr> μ_l h_fg √(g(ρ_l−<wbr>ρ_v)/<wbr>σ) ≈ <wbr><span style=\"white-space:nowrap\">2.541×10⁵</span> W/<wbr>m²</bdi> النسبة داخل القوس <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">(<wbr><span style=\"white-space:nowrap\">4217</span><wbr><span style=\"white-space:nowrap\">×9</span>)/<wbr>(<wbr><span style=\"white-space:nowrap\">0.013</span><wbr><span style=\"white-space:nowrap\">×2257000</span><wbr><span style=\"white-space:nowrap\">×1.75</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.7392</span></bdi> بلا وحدات. إذن <bdi dir=\"ltr\">q″ =<wbr> K<wbr><span style=\"white-space:nowrap\">×0.7392</span>³ ≈ <wbr><span style=\"white-space:nowrap\">102632</span> W/<wbr>m²</bdi>.</p><p>القدرة <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> q″ A =<wbr> <wbr><span style=\"white-space:nowrap\">102632</span><wbr><span style=\"white-space:nowrap\">×0.042</span> ≈ <wbr><span style=\"white-space:nowrap\">4311</span> W</bdi> لسائل مشبع ومن غير فواقد، <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ṁ =<wbr> Q̇/<wbr>h_fg ≈ <wbr><span style=\"white-space:nowrap\">0.00191</span> kg/<wbr>s =<wbr> <wbr><span style=\"white-space:nowrap\">1.91</span> g/<wbr>s</bdi> <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">103</span> kW/<wbr>m²</bdi> فيض، ما قدرة الجهاز؛ لازم تضرب في المساحة.</p>"
      },
      {
        "id": "pool-chf",
        "q": "A power-controlled cylindrical heater in saturated water has a dimensionless characteristic radius L* = 2.5. A supplied geometry table gives C_cr = 0.12 for this short cylinder for L* > 1.2 and 0.15 for a large horizontal plate. Use h_fg = 2257 kJ/kg, σ = 0.0589 N/m, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, and g = 9.81 m/s². An operating proposal imposes 1.10 MW/m². Which result follows from the classical CHF estimate?",
        "o": [
          "q″_CHF ≈ 1.27 MW/m²; the proposal is below it.",
          "q″_CHF ≈ 19.1 kW/m²; this is the nucleate maximum.",
          "q″_CHF ≈ 1.02 MW/m²; the proposal exceeds it.",
          "q″_CHF ≈ 1.02 kW/m²; the proposal exceeds it."
        ],
        "a": 2,
        "w": "<p>الهندسة أسطوانة و<bdi dir=\"ltr\">L* =<wbr> <wbr><span style=\"white-space:nowrap\">2.5</span> &gt; <wbr><span style=\"white-space:nowrap\">1.2</span></bdi>، فنختار <bdi dir=\"ltr\">C_cr =<wbr> <wbr><span style=\"white-space:nowrap\">0.12</span></bdi> من الجدول، ما 0.15 بتاع الصفيحة الكبيرة.</p><p>بعد تحويل <bdi dir=\"ltr\">h_fg</bdi> لجول لكل كيلوجرام: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_CHF =<wbr> <wbr><span style=\"white-space:nowrap\">0.12</span><wbr><span style=\"white-space:nowrap\">×2257000</span>×<wbr>[<wbr><span style=\"white-space:nowrap\">0.0589</span><wbr><span style=\"white-space:nowrap\">×9.81</span><wbr><span style=\"white-space:nowrap\">×0.60</span>²×<wbr>(<wbr><span style=\"white-space:nowrap\">957.9</span>−<wbr><wbr><span style=\"white-space:nowrap\">0.60</span>)]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">1.017×10⁶</span> W/<wbr>m²</bdi></p><p>المقترح <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">1.10</span> &gt; <wbr><span style=\"white-space:nowrap\">1.017</span> MW/<wbr>m²</bdi>، يعني أعلى من الحد المتوقع. أقل فيض الفيلم عند Leidenfrost ما بنستخدمو بديل لحد الفرع النووي.</p>"
      },
      {
        "id": "pool-min",
        "q": "A large horizontal plate is initially in stable film boiling in saturated water. Use h_fg = 2257 kJ/kg, σ = 0.0589 N/m, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, and g = 9.81 m/s². Using the minimum-film-flux relation q″_min = 0.09ρ_v h_fg [σg(ρ_l−ρ_v)/(ρ_l+ρ_v)²]^(1/4), is steady film predicted at an imposed 15 kW/m² on cooling?",
        "o": [
          "Yes; the minimum is approximately 11.5 kW/m².",
          "No; q″_min is about 19.1 kW/m², above the imposed flux.",
          "Yes; a flux below 19.1 kW/m² sustains the film.",
          "No; the minimum is the same as the CHF, approximately 1.27 MW/m²."
        ],
        "a": 1,
        "w": "<p>دي بداية الانهيار من جهة الفيلم؛ بنحسب أقل فيض مستقر، ما أكبر فيض نووي. <bdi dir=\"ltr\">h_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2.257×10⁶</span> J/<wbr>kg</bdi>.</p><p>التعويض <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_min =<wbr> <wbr><span style=\"white-space:nowrap\">0.09</span><wbr><span style=\"white-space:nowrap\">×0.60</span><wbr><span style=\"white-space:nowrap\">×2257000</span>×<wbr>[<wbr><span style=\"white-space:nowrap\">0.0589</span><wbr><span style=\"white-space:nowrap\">×9.81</span><wbr><span style=\"white-space:nowrap\">×957.3</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">958.5</span>)²]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">19091</span> W/<wbr>m² =<wbr> <wbr><span style=\"white-space:nowrap\">19.1</span> kW/<wbr>m²</bdi></p><p>القيمة <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">15</span> &lt; <wbr><span style=\"white-space:nowrap\">19.1</span> kW/<wbr>m²</bdi>، فحسب التقدير الغشاء المستقر ما بيستمر. ده حد تقريبي خاص بفرضيات العلاقة، ما حد تصميم مضمون.</p>"
      },
      {
        "id": "pool-film",
        "q": "A horizontal cylinder (D = 8.0 mm, heated length L = 0.45 m) is at 380°C in water saturating at 100°C. A continuous stable vapor film is observed. Use C_film = 0.62, ε = 0.72, g = 9.81 m/s², σ_SB = 5.67×10⁻⁸ W/(m²·K⁴), h_fg = 2257 kJ/kg, ρ_l = 958 kg/m³ and vapor-film properties k_v = 0.038 W/(m·K), ρ_v = 0.43 kg/m³, c_pv = 1980 J/(kg·K), μ_v = 1.85×10⁻⁵ Pa·s. Neglect end area and use q″_total = q″_film + ¾ q″_rad. What total heat rate is closest?",
        "o": [
          "666 W",
          "741 W",
          "723 W",
          "6.4 W"
        ],
        "a": 2,
        "w": "<p>الغشاء المستمر هو دليل النمط الفيلمي. الفرق بين السطح والتشبع 280 K والقطر 0.008 m. خواص البخار معطاة عند متوسط حرارة الفيلم 240°C.</p><p>نحسب الحرارة الكامنة المعدّلة وأجزاء علاقة الفيلم:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h′ =<wbr> h_fg +<wbr> <wbr><span style=\"white-space:nowrap\">0.4</span> c_pv ΔT</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h′ =<wbr> <wbr><span style=\"white-space:nowrap\">2257000</span> +<wbr> <wbr><span style=\"white-space:nowrap\">0.4</span>(<wbr><span style=\"white-space:nowrap\">1980</span>)(<wbr><span style=\"white-space:nowrap\">280</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h′ =<wbr> <wbr><span style=\"white-space:nowrap\">2478760</span> J/<wbr>kg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N =<wbr> g k_v³ ρ_v(ρ_l−<wbr>ρ_v)h′</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N ≈ <wbr><span style=\"white-space:nowrap\">5.49406×10⁵</span> (SI)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> μ_v D_tube ΔT</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> <wbr><span style=\"white-space:nowrap\">4.144×10⁻⁵</span> (SI)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_film =<wbr> <wbr><span style=\"white-space:nowrap\">0.62</span> (N/<wbr>D)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ΔT</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_film ≈ <wbr><span style=\"white-space:nowrap\">58.91</span> kW/<wbr>m²</bdi></p><p>نحوّل درجتي الحرارة إلى Kelvin قبل حساب القوة الرابعة:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">T_s =<wbr> <wbr><span style=\"white-space:nowrap\">380</span> +<wbr> <wbr><span style=\"white-space:nowrap\">273.15</span> =<wbr> <wbr><span style=\"white-space:nowrap\">653.15</span> K</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">T_sat =<wbr> <wbr><span style=\"white-space:nowrap\">100</span> +<wbr> <wbr><span style=\"white-space:nowrap\">273.15</span> =<wbr> <wbr><span style=\"white-space:nowrap\">373.15</span> K</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">G =<wbr> T_s⁴ −<wbr> T_sat⁴</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">G ≈ <wbr><span style=\"white-space:nowrap\">1.62604×10¹¹</span> K⁴</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_rad =<wbr> ε σ_SB G ≈ <wbr><span style=\"white-space:nowrap\">6.64</span> kW/<wbr>m²</bdi></p><p>التصحيح يضيف حوالي 4.98 kW/m²، أي حوالي 8.5% من الفيض الفيلمي. نستخدم المساحة الجانبية لأن المسألة بتستبعد الطرفين:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_total =<wbr> q″_film +<wbr> ¾ q″_rad</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">q″_total ≈ <wbr><span style=\"white-space:nowrap\">63.89</span> kW/<wbr>m²</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> π<wbr><span style=\"white-space:nowrap\">×0.008</span><wbr><span style=\"white-space:nowrap\">×0.45</span> m²</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> q″_total A ≈ <wbr><span style=\"white-space:nowrap\">723</span> W</bdi></p><p>إهمال الإشعاع بيدي 666 W، وإضافة كل الإشعاع بغير تصحيح بتدي 741 W. قيمة 6.4 W تقريب مساحة الطرفين بدل مساحة السطح الجانبي.</p>"
      }
    ],
    "extra": [
      {
        "id": "pool-inverse",
        "q": "An observed nucleate-boiling surface must transfer 95.0 kW/m². Saturated water at 100°C on a mechanically polished stainless-steel surface: C_sf = 0.013, n = 1, μ_l = 0.282×10⁻³ Pa·s, h_fg = 2257 kJ/kg, ρ_l = 957.9 kg/m³, ρ_v = 0.60 kg/m³, σ = 0.0589 N/m, c_pl = 4217 J/(kg·K), Pr_l = 1.75 and g = 9.81 m/s². What wall temperature is predicted by inversion of the Rohsenow relation?",
        "o": [
          "107.3°C",
          "108.8°C",
          "112.2°C",
          "100.9°C"
        ],
        "a": 1,
        "w": "<p>المطلوب حرارة الجدار، فبنحل معادلة Rohsenow عكسياً. نحول الفيض <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">95000</span> W/<wbr>m²</bdi> والحرارة الكامنة <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">2257000</span> J/<wbr>kg</bdi>.</p><p>بنحسب <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">K =<wbr> μ_l h_fg √(g(ρ_l−<wbr>ρ_v)/<wbr>σ) ≈ <wbr><span style=\"white-space:nowrap\">254145</span> W/<wbr>m²</bdi> لأن النسبة داخل قوس تكعيبي، <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ΔT =<wbr> (<wbr><span style=\"white-space:nowrap\">95000</span>/<wbr><wbr><span style=\"white-space:nowrap\">254145</span>)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) (<wbr><span style=\"white-space:nowrap\">0.013</span><wbr><span style=\"white-space:nowrap\">×2257000</span><wbr><span style=\"white-space:nowrap\">×1.75</span>/<wbr><wbr><span style=\"white-space:nowrap\">4217</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">8.77</span> K</bdi></p><p>نضيف فرق الحرارة لحرارة التشبع: <bdi dir=\"ltr\">T_s =<wbr> <wbr><span style=\"white-space:nowrap\">108.77</span>°C</bdi>. الجذر التربيعي غلط لأنو الأس الخارجي في Rohsenow تلاتة، ما اتنين.</p>"
      },
      {
        "id": "pool-enhance",
        "q": "At fixed fluid, pressure and heater size, a microstructured surface gives a greater q″ in nucleate boiling at the same wall temperature and a higher measured CHF. A classical CHF correlation uses fluid properties and a geometry factor, with no explicit surface-wetting parameter. Which inference is sound?",
        "o": [
          "The measured CHF cannot change; it must be an instrument error.",
          "Higher nucleate flux and higher measured CHF are distinct effects; the classical model may miss a surface effect.",
          "The result proves all rough surfaces triple CHF.",
          "The better nucleate heat transfer means stable film formed earlier in the test."
        ],
        "a": 1,
        "w": "<p>الخشونة بتقدر تزيد مواقع تكوّن الفقاعات، فترفع الفيض في الفرع النووي عند نفس فرق الحرارة. قيمة الفيض عند نقطة تشغيل مختلفة من الحد الأقصى للفرع.</p><p>عدم وجود متغيّر للسطح في نموذج كلاسيكي ما دليل إنو السطح ما بأثّر على القياس. نتيجة سطح هندسي معيّن ما بتتعمم على أي خشونة.</p>"
      }
    ]
  },
  {
    "exp": [
      "الغليان الجبري يجمع أثر الحمل الجبري وتكوّن البخار. خارجي لو التيار بيمر فوق سطح؛ داخلي لو بيمر داخل مجرى. في المقارنة الخارجية ضمن نفس الظروف، سرعة أعلى ممكن ترفع انتقال الحرارة والفيض الحرج.",
      "لو مشينا على طول أنبوب مسخن، النمط النموذجي: سائل فقط، فقاعات منفصلة، Slugs كبيرة، Annular (قلب بخار مع قطرات ممكنة وغشاء سائل على الجدار)، Mist (قطرات في البخار بعد فقد الغشاء)، ثم بخار فقط. الترتيب التفصيلي بيتأثر بالاتجاه والظروف؛ العبرة بالمكان الموجود فيه السائل والبخار.",
      "الفرق بين Annular وMist إن الغشاء في Annular لسه بيبلل الجدار. Dryout يعني الغشاء اختفى؛ عند نفس الفيض ممكن حرارة الجدار تعلى لأن معامل انتقال الحرارة نقص."
    ],
    "quiz": [
      {
        "id": "flow-pattern",
        "q": "At station A in a heated tube, elongated vapor pockets nearly fill the cross-section and are separated by liquid plugs. At B downstream, a vapor core flows continuously while a liquid film wets the wall. What are the two regimes?",
        "o": [
          "A annular; B slug",
          "A bubbly; B mist",
          "A slug; B annular",
          "A mist; B vapor-only"
        ],
        "a": 2,
        "w": "<p>في A البخار متجمع في جيوب طويلة لكن السائل لسه بفصل الجيوب: دي Slug flow. الفقاعات الصغيرة المتفرقة كانت حتكون Bubbly.</p><p>في B في قلب بخار مستمر وغشاء سائل على الحيطة، فالنمط Annular. وجود الغشاء بيفرقه عن Mist حتى لو قلب البخار فيه قطرات.</p>"
      },
      {
        "id": "flow-dryout",
        "q": "At unchanged heat flux, a heated tube shows a sudden wall-temperature rise downstream. Imaging shows the wall film disappearing while liquid droplets remain in the vapor core. Which diagnosis and heat-transfer change fit?",
        "o": [
          "Onset of bubbly flow; local coefficient rises.",
          "Dryout into mist flow; local coefficient drops.",
          "Exit to single-phase vapor; no droplets remain.",
          "Transition into wet annular flow; liquid resistance vanishes."
        ],
        "a": 1,
        "w": "<p>السطح بقى جاف، لكن في قطرات لسه في البخار: دي Mist بعد Dryout، ما بخار أحادي الطور.</p><p>مع فقد الغشاء المبلل بيقل معامل انتقال الحرارة. لو <bdi dir=\"ltr\">q″</bdi> ثابت، فرق حرارة الجدار اللازم لنقل نفس الفيض بيزيد، وده يفسّر القفزة.</p>"
      },
      {
        "id": "flow-external",
        "q": "Two otherwise identical flat boiling surfaces are swept by saturated liquid from a pump. The second has greater sweep speed. At the same wall superheat in nucleate boiling, which paired trend is expected for this external-flow comparison?",
        "o": [
          "Higher nucleate heat flux; lower CHF.",
          "Lower nucleate heat flux; higher CHF.",
          "Higher nucleate heat flux; unchanged CHF.",
          "Higher nucleate heat flux; higher CHF."
        ],
        "a": 3,
        "w": "<p>التيار مفروض وبيمر فوق سطح، ما داخل أنبوب، فده غليان جبري خارجي. التشبع تصنيف تاني مستقل.</p><p>في مقارنة المحاضرة، زيادة السرعة تقوي الحمل مع الغليان وممكن ترفع الفيض النووي والحد الحرج. وجود المضخة ما بحدد داخلي ولا خارجي.</p>"
      }
    ],
    "extra": [
      {
        "id": "flow-inlet",
        "q": "A pumped liquid enters a heated tube subcooled. At the first station the wall is below the local saturation temperature and imaging shows no vapor. Farther downstream isolated bubbles are visible at the wall. What mechanism best describes the first station?",
        "o": [
          "Single-phase forced convection",
          "Nucleate boiling masked by dryout",
          "Annular flow with a vapor core",
          "Film boiling with no measurable vapor"
        ],
        "a": 0,
        "w": "<p>في المحطة الأولى مافي طور بخار، والحيطة لسه تحت حرارة التشبع؛ ما عندنا دليل على غليان محلي. السائل بيتحرك بسبب المضخة وبيتسخن بالحمل الجبري.</p><p>الفقاعات البتعرفنا إن الغليان بدأ مرصودة في محطة تانية، ما بنعمم وصفها على المدخل.</p>"
      }
    ]
  },
  {
    "exp": [
      "عشان يتكثف البخار على سطح لازم <bdi dir=\"ltr\">T_s &lt; T_sat</bdi> عند ضغط البخار. لو المكثّف بلّل السطح كغشاء، الغشاء يقاوم انتقال الحرارة؛ لو اتجمع في قطرات مع مناطق مكشوفة، المقاومة ممكن تقل.",
      "في Nusselt للصفيحة الرأسية: بخار ساكن تقريباً، سطح بحرارة ثابتة، خواص ثابتة وغشاء صفائحي، الحرارة بتعبر الفيلم بالتوصيل. من ميزان القوى يطلع تصريف المكثّف متناسب مع <bdi dir=\"ltr\">δ³</bdi>؛ وميزان الطاقة المحلي يدي <bdi dir=\"ltr\">dṁ/<wbr>dx ∝ <wbr><span style=\"white-space:nowrap\">1</span>/<wbr>δ</bdi>. بجمعهم <bdi dir=\"ltr\">δ³ dδ ∝ dx</bdi>، وبعد التكامل <bdi dir=\"ltr\">δ ∝ x^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi>.",
      "المعامل المحلي <bdi dir=\"ltr\">h_x =<wbr> k_l/<wbr>δ(x) ∝ x^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi>. المتوسط من بداية الصفيحة لنهايتها <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> (<wbr><span style=\"white-space:nowrap\">1</span>/<wbr>L)∫₀ᴸ h_x dx =<wbr> (<wbr><span style=\"white-space:nowrap\">4</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)h_L</bdi> السطح فوق الفيلم رقيق ومعامل انتقاله أكبر، عشان كده المتوسط أعلى من قيمة النهاية.",
      "لو العرض <bdi dir=\"ltr\">b</bdi> ومعدل المكثّف عند أسفلها <bdi dir=\"ltr\">ṁ</bdi>، يبقى <bdi dir=\"ltr\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span>ṁ/<wbr>(b μ_l)</bdi>. التقسيم التقريبي في السلايدات: أقل من 30 صفائحي بلا موجات، من 30 لحد 1800 صفائحي موجي، وبعدها مضطرب. لو حسبت Re من افتراض أولي، اتأكد بعد الحل إنو في مدى العلاقة.",
      "باستخدام <bdi dir=\"ltr\">X =<wbr> (g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi> وتقريب <bdi dir=\"ltr\">ρ_v ≪ ρ_l</bdi>: الصفائحي الملس <bdi dir=\"ltr\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">1.47</span> k_l Re^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) X</bdi>؛ الموجي <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> Re k_l X/<wbr>(<wbr><span style=\"white-space:nowrap\">1.08</span> Re<wbr><span style=\"white-space:nowrap\">^1.22</span>−<wbr><wbr><span style=\"white-space:nowrap\">5.2</span>)</bdi> المضطرب <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> Re k_l X/<wbr>[<wbr><span style=\"white-space:nowrap\">8750</span> +<wbr> <wbr><span style=\"white-space:nowrap\">58</span> Pr_l^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span>)(Re<wbr><span style=\"white-space:nowrap\">^0.75</span>−<wbr><wbr><span style=\"white-space:nowrap\">253</span>)]</bdi> خواص السائل بتتقيّم عند حرارة الفيلم، وفرق الحرارة بين البخار المشبع والجدار.",
      "رسم المحاضرة في سلايد 48 بيقارن <bdi dir=\"ltr\">h̄(ν_l²/<wbr>g)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)/<wbr>k_l</bdi> مع <bdi dir=\"ltr\">Re</bdi>؛ في الفرع المضطرب منحنيات <bdi dir=\"ltr\">Pr_l</bdi> المختلفة بتدي قيم مختلفة عند نفس Re.",
      "التصحيح <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h*_fg =<wbr> h_fg +<wbr> <wbr><span style=\"white-space:nowrap\">0.68</span> c_pl (T_sat −<wbr> T_s)</bdi> يحسب أثر تبريد المكثف والتوزيع غير الخطي في تحليل المحاضرة. حل الصفيحة فيه <bdi dir=\"ltr\">Q̇ =<wbr> h̄ A(T_sat−<wbr>T_s)</bdi>؛ وضمن تقريب المحاضرة <bdi dir=\"ltr\">ṁ =<wbr> Q̇/<wbr>h*_fg</bdi>."
    ],
    "quiz": [
      {
        "id": "condense-scale",
        "q": "A vertical plate has a steady smooth laminar condensate film, constant wall temperature and negligible vapor shear. Point B is at x_B = 16 x_A. How do film thickness and local h change between A and B, and how does mean h above B compare with h_B?",
        "o": [
          "δ_B/δ_A = 2, h_B/h_A = 1/2, h̄/h_B = 4/3",
          "δ_B/δ_A = 16, h_B/h_A = 1/16, h̄/h_B = 1",
          "δ_B/δ_A = 1/2, h_B/h_A = 2, h̄/h_B = 4/3",
          "δ_B/δ_A = 2, h_B/h_A = 1/2, h̄/h_B = 3/4"
        ],
        "a": 0,
        "w": "<p>نقيس x من أعلى الصفيحة. ميزان القوى بيدي توزيع سرعة الفيلم؛ بتكاملو عبر السماكة نلقى <bdi dir=\"ltr\">ṁ ∝ δ³</bdi>. ومن التوصيل عبر الفيلم <bdi dir=\"ltr\">dṁ/<wbr>dx ∝ <wbr><span style=\"white-space:nowrap\">1</span>/<wbr>δ</bdi>. إذن <bdi dir=\"ltr\">δ³dδ ∝ dx</bdi>، وبالتكامل من بداية الفيلم <bdi dir=\"ltr\">δ⁴ ∝ x</bdi>.</p><p>النسبة <bdi dir=\"ltr\">δ_B/<wbr>δ_A =<wbr> <wbr><span style=\"white-space:nowrap\">16</span>^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">2</span></bdi>. وبما إنو <bdi dir=\"ltr\">h_x =<wbr> k_l/<wbr>δ</bdi> يبقى <bdi dir=\"ltr\">h_B/<wbr>h_A =<wbr> <wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span></bdi>، ما 2؛ زيادة السمك معناها مقاومة أكبر.</p><p>قرب أعلى الصفيحة الفيلم أرق، فمعامل انتقال الحرارة أكبر من قيمتو عند B. فعلاً المتوسط <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> (<wbr><span style=\"white-space:nowrap\">1</span>/<wbr>x_B)∫₀ˣᴮ h_B (x/<wbr>x_B)^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) dx =<wbr> (<wbr><span style=\"white-space:nowrap\">4</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)h_B</bdi> الرقم 3/4 بقلب نسبة المتوسط للقيمة المحلية.</p>"
      },
      {
        "id": "condense-smooth",
        "q": "A smooth vertical plate drains 0.7875 g/s of condensate at the bottom. Assume ρ_v ≪ ρ_l, use b = 0.50 m, μ_l = 0.315×10⁻³ Pa·s, ν_l = 0.326×10⁻⁶ m²/s, k_l = 0.675 W/(m·K), and g = 9.81 m/s². Using the lecture correlations, which outlet flow classification and average h are closest?",
        "o": [
          "Re = 5, smooth laminar, 26.2 kW/(m²·K)",
          "Re = 20, smooth laminar, 16.5 kW/(m²·K)",
          "Re = 20, wavy laminar, 16.5 kW/(m²·K)",
          "Re = 20,000, turbulent, 16.5 kW/(m²·K)"
        ],
        "a": 1,
        "w": "<p>نحول التصريف <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">0.7875</span> g/<wbr>s =<wbr> <wbr><span style=\"white-space:nowrap\">0.0007875</span> kg/<wbr>s</bdi>. <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span><wbr><span style=\"white-space:nowrap\">×0.0007875</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">0.50</span><wbr><span style=\"white-space:nowrap\">×0.000315</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">20</span></bdi> أقل من 30، فالنمط صفائحي من غير موجات.</p><p>نستخدم العلاقة الملساء <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">1.47</span> k_l Re^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)(g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi> بالتعويض <bdi dir=\"ltr\">(g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) ≈ <wbr><span style=\"white-space:nowrap\">45194</span> m⁻¹</bdi>؛ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ ≈ <wbr><span style=\"white-space:nowrap\">1.47</span><wbr><span style=\"white-space:nowrap\">×0.675</span><wbr><span style=\"white-space:nowrap\">×20</span>^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)<wbr><span style=\"white-space:nowrap\">×45194</span> ≈ <wbr><span style=\"white-space:nowrap\">16520</span> W/<wbr>(m²·K)</bdi></p><p>القيمة 5 بتطلع لو نسيت عامل 4 في تعريف Re للفيلم؛ والقيمة 20000 معناها اتعاملت مع g/s كأنها kg/s.</p>"
      },
      {
        "id": "condense-wavy",
        "q": "A vertical plate drains 0.01654 kg/s at its bottom. Assume ρ_v ≪ ρ_l, use b = 0.50 m, μ_l = 0.315×10⁻³ Pa·s, ν_l = 0.326×10⁻⁶ m²/s, k_l = 0.675 W/(m·K), and g = 9.81 m/s². Which regime and average h follow from the lecture correlations?",
        "o": [
          "Re ≈ 105; wavy laminar; h̄ ≈ 10.32 kW/(m²·K)",
          "Re ≈ 420; smooth laminar; h̄ ≈ 6.0 kW/(m²·K)",
          "Re ≈ 420; wavy laminar; h̄ ≈ 7.50 kW/(m²·K)",
          "Re ≈ 420; wavy laminar; h̄ ≈ 6.26 kW/(m²·K)"
        ],
        "a": 2,
        "w": "<p>عند نهاية الصفيحة أول خطوة في الاختيار <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span><wbr><span style=\"white-space:nowrap\">×0.01654</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">0.50</span><wbr><span style=\"white-space:nowrap\">×0.000315</span>) ≈ <wbr><span style=\"white-space:nowrap\">420</span></bdi> ده أكبر من 30 وأقل من 1800، فالنمط موجي صفائحي.</p><p>نستخدم علاقة Kutateladze: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">420</span><wbr><span style=\"white-space:nowrap\">×0.675</span><wbr><span style=\"white-space:nowrap\">×45194</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">1.08</span><wbr><span style=\"white-space:nowrap\">×420</span><wbr><span style=\"white-space:nowrap\">^1.22</span>−<wbr><wbr><span style=\"white-space:nowrap\">5.2</span>) ≈ <wbr><span style=\"white-space:nowrap\">7502</span> W/<wbr>(m²·K)</bdi> قيمة <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">45194</span> m⁻¹</bdi> من <bdi dir=\"ltr\">(g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi>.</p><p>لو نسيت عامل 4 في Re بتطلع 105 وبتستخدم النمط الموجي برقم غلط، فيديك حوالي <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">10.32</span> kW/<wbr>(m²·K)</bdi>. ولو استخدمت أس 1.25 عوض 1.22 في المقام يطلع حوالي 6.26، وده أس ما موجود في العلاقة. علاقة الملس ما بتنطبق لأن شرطها <bdi dir=\"ltr\">Re &lt; <wbr><span style=\"white-space:nowrap\">30</span></bdi>.</p>"
      },
      {
        "id": "condense-turbulent",
        "q": "At its bottom a vertical plate drains 0.0945 kg/s of condensate. Assume ρ_v ≪ ρ_l, use b = 0.50 m, μ_l = 0.315×10⁻³ Pa·s, ν_l = 0.326×10⁻⁶ m²/s, k_l = 0.675 W/(m·K), and g = 9.81 m/s². Take Pr_l = 2.0. Which branch and average h follow?",
        "o": [
          "Re = 600; wavy laminar; 5.89 kW/(m²·K)",
          "Re = 2400; turbulent; 5.89 kW/(m²·K)",
          "Re = 2400; wavy laminar; 5.10 kW/(m²·K)",
          "Re = 2400; turbulent; 8.37 kW/(m²·K)"
        ],
        "a": 1,
        "w": "<p>نحسب رينولدز عند أسفل الصفيحة من معدل التصريف والعرض:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> <wbr><span style=\"white-space:nowrap\">4</span>ṁ/<wbr>(b μ_l)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">4</span>(<wbr><span style=\"white-space:nowrap\">0.0945</span>)/<wbr>(<wbr><span style=\"white-space:nowrap\">0.50</span><wbr><span style=\"white-space:nowrap\">×0.000315</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">2400</span></bdi> الرقم أعلى من 1800، فبنختار النمط المضطرب.</p><p>في علاقة Labuntsov، نكتب البسط والمقام براهم. أولاً العامل المعتمد على خواص السائل:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">X =<wbr> (g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">X ≈ <wbr><span style=\"white-space:nowrap\">45194</span> m⁻¹</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N =<wbr> Re k_l X</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N ≈ <wbr><span style=\"white-space:nowrap\">7.3214×10⁷</span> W/<wbr>(m²·K)</bdi></p><p>نحسب الحد المعتمد على Pr قبل ما نضيفو للمقام:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D₁ =<wbr> <wbr><span style=\"white-space:nowrap\">58</span> Pr_l^(−<wbr><wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D₂ =<wbr> Re<wbr><span style=\"white-space:nowrap\">^0.75</span> −<wbr> <wbr><span style=\"white-space:nowrap\">253</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> <wbr><span style=\"white-space:nowrap\">8750</span> +<wbr> D₁D₂</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D ≈ <wbr><span style=\"white-space:nowrap\">12437</span></bdi></p><p>نقسم البسط على المقام عشان نلقى متوسط المعامل على الصفيحة كلها، ما قيمتو عند النهاية:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> N/<wbr>D ≈ <wbr><span style=\"white-space:nowrap\">5887</span> W/<wbr>(m²·K)</bdi> لو استعملت 8750 براها، حتهمل أثر Pr وRe وتطلع 8.37 kW/(m²·K) بدل الناتج الصحيح.</p>"
      }
    ],
    "extra": [
      {
        "id": "condense-balance",
        "q": "Steam at 100°C condenses on just one face of a vertical plate 1.50 m high and 0.80 m wide, held at 82°C. A validated average h is 5300 W/(m²·K). Take h_fg = 2257 kJ/kg and c_pl = 4.218 kJ/(kg·K). Using h*_fg = h_fg + 0.68 c_pl ΔT, choose the heat rate and condensate mass flow.",
        "o": [
          "114.5 kW and 0.0507 kg/s (uncorrected latent heat)",
          "229.0 kW and 0.0992 kg/s",
          "95.4 kW and 0.0413 kg/s",
          "114.5 kW and 0.0496 kg/s"
        ],
        "a": 3,
        "w": "<p>البخار أعلى من الحيطة بـ <bdi dir=\"ltr\">ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">18</span> K</bdi>. وجه واحد بس مبلول، فالمساحة <bdi dir=\"ltr\">A =<wbr> <wbr><span style=\"white-space:nowrap\">1.50</span><wbr><span style=\"white-space:nowrap\">×0.80</span> =<wbr> <wbr><span style=\"white-space:nowrap\">1.20</span> m²</bdi>. <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> h̄ A ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">5300</span><wbr><span style=\"white-space:nowrap\">×1.20</span><wbr><span style=\"white-space:nowrap\">×18</span> =<wbr> <wbr><span style=\"white-space:nowrap\">114480</span> W</bdi></p><p>نحسب تصحيح تبريد المكثّف: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h*_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2257</span> +<wbr> <wbr><span style=\"white-space:nowrap\">0.68</span><wbr><span style=\"white-space:nowrap\">×4.218</span><wbr><span style=\"white-space:nowrap\">×18</span> =<wbr> <wbr><span style=\"white-space:nowrap\">2308.6</span> kJ/<wbr>kg =<wbr> <wbr><span style=\"white-space:nowrap\">2.3086×10⁶</span> J/<wbr>kg</bdi> يبقى <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ṁ =<wbr> <wbr><span style=\"white-space:nowrap\">114480</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">2.3086×10⁶</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.0496</span> kg/<wbr>s</bdi></p><p>البديل 0.0507 بياخد <bdi dir=\"ltr\">h_fg</bdi> من غير التصحيح. استخدام الوجهين يضاعف الناتجين، لكن المعطى وجه واحد.</p>"
      },
      {
        "id": "condense-unmeasured",
        "q": "Steam at 100°C condenses on one face of a 1.25 m high, 0.60 m wide vertical plate held at 85°C. Neither average h nor drain rate is measured. Use g = 9.81 m/s², k_l = 0.672 W/(m·K), ν_l = 0.330×10⁻⁶ m²/s, μ_l = 0.320×10⁻³ Pa·s, h_fg = 2257 kJ/kg and c_pl = 4.22 kJ/(kg·K). Neglect vapor density. Trial wavy model: Re = [4.81 + 3.70 L k_l ΔT (g/ν_l²)^(1/3)/(μ_l h*_fg)]^0.820. Using the lesson relation for h̄, which result is self-consistent?",
        "o": [
          "Re ≈ 680, h̄ ≈ 6.65 kW/(m²·K), Q̇ ≈ 74.9 kW, ṁ ≈ 0.0325 kg/s.",
          "Re ≈ 680, h̄ ≈ 6.65 kW/(m²·K), Q̇ ≈ 149.7 kW, ṁ ≈ 0.0651 kg/s.",
          "Re ≈ 680, h̄ ≈ 6.65 kW/(m²·K), Q̇ ≈ 74.9 kW, ṁ ≈ 32.5 kg/s.",
          "Re ≈ 680, h̄ ≈ 5.04 kW/(m²·K), Q̇ ≈ 56.7 kW, ṁ ≈ 0.0246 kg/s."
        ],
        "a": 0,
        "w": "<p>ما عندنا تصريف نقيس بيهو رينولدز، فبنجرب العلاقة الموجية ونفحص النتيجة. نحسب فرق الحرارة والحرارة الكامنة المصححة وعامل خواص السائل:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ΔT =<wbr> <wbr><span style=\"white-space:nowrap\">100</span> −<wbr> <wbr><span style=\"white-space:nowrap\">85</span> =<wbr> <wbr><span style=\"white-space:nowrap\">15</span> K</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h*_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2257</span> +<wbr> <wbr><span style=\"white-space:nowrap\">0.68</span>(<wbr><span style=\"white-space:nowrap\">4.22</span>)(<wbr><span style=\"white-space:nowrap\">15</span>)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">2300.0</span> kJ/<wbr>kg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">2.3000×10⁶</span> J/<wbr>kg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">X =<wbr> (g/<wbr>ν_l²)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">3</span>) ≈ <wbr><span style=\"white-space:nowrap\">44828</span> m⁻¹</bdi></p><p>نحسب كسر علاقة رينولدز على جزأين حتى تكون الوحدات واضحة:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">M =<wbr> L k_l ΔT X</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">1.25</span><wbr><span style=\"white-space:nowrap\">×0.672</span><wbr><span style=\"white-space:nowrap\">×15</span><wbr><span style=\"white-space:nowrap\">×44828</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">M ≈ <wbr><span style=\"white-space:nowrap\">564830</span> W/<wbr>m</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">S =<wbr> μ_l h*_fg</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">=<wbr> <wbr><span style=\"white-space:nowrap\">0.000320</span><wbr><span style=\"white-space:nowrap\">×2.3000×10⁶</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">S ≈ <wbr><span style=\"white-space:nowrap\">736.0</span> W/<wbr>m</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">M/<wbr>S ≈ <wbr><span style=\"white-space:nowrap\">767.4</span> (dimensionless)</bdi></p><p>نعوّض في علاقة رينولدز ونراجع حدود النمط الموجي:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">F =<wbr> <wbr><span style=\"white-space:nowrap\">4.81</span> +<wbr> <wbr><span style=\"white-space:nowrap\">3.70</span>(M/<wbr>S)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">F ≈ <wbr><span style=\"white-space:nowrap\">2844.3</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Re =<wbr> F<wbr><span style=\"white-space:nowrap\">^0.820</span> ≈ <wbr><span style=\"white-space:nowrap\">680</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\"><wbr><span style=\"white-space:nowrap\">30</span> &lt; Re &lt; <wbr><span style=\"white-space:nowrap\">1800</span></bdi> إذن فرض النمط الموجي متوافق مع الناتج؛ العلاقة الملساء ما بتنطبق.</p><p>معامل الفيلم الموجي من قسمة البسط على المقام:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">N =<wbr> Re k_l X ≈ <wbr><span style=\"white-space:nowrap\">2.047×10⁷</span> W/<wbr>(m²·K)</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">D =<wbr> <wbr><span style=\"white-space:nowrap\">1.08</span> Re<wbr><span style=\"white-space:nowrap\">^1.22</span> −<wbr> <wbr><span style=\"white-space:nowrap\">5.2</span> ≈ <wbr><span style=\"white-space:nowrap\">3076</span></bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> N/<wbr>D ≈ <wbr><span style=\"white-space:nowrap\">6655</span> W/<wbr>(m²·K)</bdi></p><p>المسألة قالت وجه واحد، فنحسب مساحتو مرة واحدة. القدرة من مساحة الوجه، ومعدل المكثّف من القدرة والحرارة الكامنة المصححة:</p><p><bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> <wbr><span style=\"white-space:nowrap\">1.25</span><wbr><span style=\"white-space:nowrap\">×0.60</span> =<wbr> <wbr><span style=\"white-space:nowrap\">0.75</span> m²</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> h̄ A ΔT ≈ <wbr><span style=\"white-space:nowrap\">74.9</span> kW</bdi> <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">ṁ =<wbr> Q̇/<wbr>h*_fg ≈ <wbr><span style=\"white-space:nowrap\">0.03255</span> kg/<wbr>s</bdi></p><p>آخر فحص: التصريف ده بيدينا رينولدز قريب من 678 عند استخدام 4ṁ/(b μ_l). الفرق الصغير من تقريب العلاقات، والاتنين داخل مدى النمط الموجي.</p>"
      },
      {
        "id": "condense-model",
        "q": "An experiment has a smooth draining condensate film, but fast vapor flows upward and strongly shears the liquid interface. What is the most direct reason to question a gravity-only Nusselt model?",
        "o": [
          "The derivation assumes negligible vapor shear, so the film momentum and thickness may differ.",
          "The derivation requires turbulent condensation, not laminar.",
          "The model predicts condensation only above T_sat.",
          "The model assumes the latent heat is exactly zero."
        ],
        "a": 0,
        "w": "<p>في موازنة القوى المبسطة الجاذبية مع أثر الطفو واللزوجة هم البحددوا حركة الفيلم؛ النموذج مفترض البخار قريب من السكون وما بجرّ سطح السائل.</p><p>لو في قص قوي من البخار، توزيع السرعة وسماكة الغشاء ممكن يتغيروا حتى لو الغشاء ناعم. لو التوصيل لسه هو الآلية الأساسية للحرارة، <bdi dir=\"ltr\">h_x ≈ k_l/<wbr>δ</bdi> يفضل تقريب مفيد، لكن لازم تستعمل سمك الفيلم الحقيقي، ما سمك نموذج الجاذبية وحده.</p>"
      }
    ]
  },
  {
    "exp": [
      "للصفيحة المائلة، لو الفيلم صفائحي، نسبة المعامل للصفيحة الرأسية <bdi dir=\"ltr\">h̄_θ/<wbr>h̄_vert =<wbr> (cos θ)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi>، والزاوية محسوبة من الرأسي. الأنبوب الرأسي ينفع تعاملو زي الصفيحة الرأسية لو القطر كبير مقارنة بسمك الفيلم.",
      "في التكثيف الفيلمي الصفائحي على أنبوب أفقي أو كرة، الصيغة الهندسية <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> C[g ρ_l(ρ_l−<wbr>ρ_v) h*_fg k_l³/<wbr>(μ_l D ΔT)]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi> <bdi dir=\"ltr\">C =<wbr> <wbr><span style=\"white-space:nowrap\">0.729</span></bdi> للأنبوب و<bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">0.815</span></bdi> للكرة. المساحة: <bdi dir=\"ltr\">πDL</bdi> للسطح الجانبي و<bdi dir=\"ltr\">πD²</bdi> لسطح الكرة.",
      "في حزمة أفقية يقع المكثّف من الأنابيب الأعلى على البتحتها. <bdi dir=\"ltr\">h̄_stack =<wbr> h̄_single/<wbr>N^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>)</bdi> حيث <bdi dir=\"ltr\">N</bdi> عدد الأنابيب فوق بعض في كل عمود؛ المساحة الكلية تشمل كل الأنابيب.",
      "في التكثيف بالقطرات السطح ما بيتغطى كله بغشاء عازل. معامل كبير يعني مساحة أقل عند نفس القدرة وفرق الحرارة، لكن صعب نحافظ على التكثيف بالقطرات. علاقة Griffith المذكورة في المحاضرة خاصة ببخار الموية على النحاس وفي حدود درجات الحرارة المعطاة، ما لكل سطح.",
      "أنبوب الحرارة بنقل الطاقة بالتبخر عند الطرف الساخن، انتقال البخار، التكثيف في الطرف البارد ورجوع السائل. نقارن بقضيب صلب عبر ميزان Fourier <bdi dir=\"ltr\">Q̇ =<wbr> k A ΔT/<wbr>L</bdi>.",
      "الصفيحة الأفقية مذكورة ضمن أهداف المحاضرة، لكن ما في طريقة مستقلة ليها في الشرح والأمثلة المتاحة. ما بنستخدم معادلة الأنبوب الأفقي أو علاقة الميل حتى 90° كبديل."
    ],
    "quiz": [
      {
        "id": "geo-incline",
        "q": "A plate has smooth laminar film condensation with h̄ = 6200 W/(m²·K) when vertical. It is inclined by 60° from vertical, remaining laminar. What new average coefficient is predicted by the inclined-film relation?",
        "o": [
          "4380 W/(m²·K)",
          "5210 W/(m²·K)",
          "5980 W/(m²·K)",
          "6200 W/(m²·K)"
        ],
        "a": 1,
        "w": "<p>قوة الجاذبية في اتجاه الفيلم صارت <bdi dir=\"ltr\">g cos(<wbr><span style=\"white-space:nowrap\">60</span>°) =<wbr> <wbr><span style=\"white-space:nowrap\">0.5</span>g</bdi>. لأن الجاذبية في العلاقة للقوة ¼: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄_θ =<wbr> <wbr><span style=\"white-space:nowrap\">6200</span>(<wbr><span style=\"white-space:nowrap\">0.5</span>)^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">5214</span> W/<wbr>(m²·K)</bdi></p><p>الـ5980 تقريباً بتطلع لو استخدمت <bdi dir=\"ltr\">sin <wbr><span style=\"white-space:nowrap\">60</span>°</bdi> كأن الزاوية محسوبة من الأفقي. والقيمة 4380 بتطلع من جذر تربيعي لـ0.5 بدل الجذر الرابع.</p>"
      },
      {
        "id": "geo-horizontal-tube",
        "q": "Laminar film condenses on the outer wall of a horizontal tube (D = 28 mm, cooled length 0.70 m, ΔT = T_sat − T_s = 12 K). Use C = 0.729, g = 9.81 m/s², ρ_l = 991 kg/m³, ρ_v = 0.084 kg/m³, h*_fg = 2448 kJ/kg, k_l = 0.631 W/(m·K), and μ_l = 0.680×10⁻³ Pa·s. Exclude ends. Which heat rate applies to the given segment?",
        "o": [
          "6.84 kW",
          "9.77 kW",
          "0.068 kW",
          "7.64 kW"
        ],
        "a": 0,
        "w": "<p>أنبوب أفقي مع فيلم صفائحي، فنختار معامل الشكل 0.729. نحول <bdi dir=\"ltr\">D =<wbr> <wbr><span style=\"white-space:nowrap\">0.028</span> m</bdi> و<bdi dir=\"ltr\">h*_fg =<wbr> <wbr><span style=\"white-space:nowrap\">2.448×10⁶</span> J/<wbr>kg</bdi>.</p><p>بالتعويض <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄ =<wbr> <wbr><span style=\"white-space:nowrap\">0.729</span>[<wbr><span style=\"white-space:nowrap\">9.81</span><wbr><span style=\"white-space:nowrap\">×991</span>×<wbr>(<wbr><span style=\"white-space:nowrap\">991</span>−<wbr><wbr><span style=\"white-space:nowrap\">0.084</span>)<wbr><span style=\"white-space:nowrap\">×2.448×10⁶</span><wbr><span style=\"white-space:nowrap\">×0.631</span>³/<wbr>(<wbr><span style=\"white-space:nowrap\">0.000680</span><wbr><span style=\"white-space:nowrap\">×0.028</span><wbr><span style=\"white-space:nowrap\">×12</span>)]^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">9251</span> W/<wbr>(m²·K)</bdi></p><p>المساحة الجانبية <bdi dir=\"ltr\">π<wbr><span style=\"white-space:nowrap\">×0.028</span><wbr><span style=\"white-space:nowrap\">×0.70</span> ≈ <wbr><span style=\"white-space:nowrap\">0.06158</span> m²</bdi>؛ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> h̄ A ΔT ≈ <wbr><span style=\"white-space:nowrap\">6836</span> W =<wbr> <wbr><span style=\"white-space:nowrap\">6.84</span> kW</bdi> الناتج حوالي <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">9.77</span> kW/<wbr>m</bdi> لكل متر، لكن الجزء المطلوب طولو 0.70 m.</p>"
      },
      {
        "id": "geo-bank",
        "q": "A condenser has 12 identical horizontal tubes in six separate vertical stacks, two tubes one above the other in each stack. A single tube would have h̄₁ = 8800 W/(m²·K). Each tube has D = 25 mm and cooled length 0.80 m; ΔT = 12 K. Using h̄_N = h̄₁/N^(1/4), what mean h̄ and total heat rate are closest?",
        "o": [
          "4728 W/(m²·K), 42.8 kW",
          "7400 W/(m²·K), 11.2 kW",
          "5623 W/(m²·K), 50.9 kW",
          "7400 W/(m²·K), 67.0 kW"
        ],
        "a": 3,
        "w": "<p>التصريف من الأنبوب الفوق بيأثر على الأنبوب التحته في نفس العمود. هنا <bdi dir=\"ltr\">N =<wbr> <wbr><span style=\"white-space:nowrap\">2</span></bdi>، ما 6 ولا 12، فـ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄_N =<wbr> <wbr><span style=\"white-space:nowrap\">8800</span>/<wbr><wbr><span style=\"white-space:nowrap\">2</span>^(<wbr><span style=\"white-space:nowrap\">1</span>/<wbr><wbr><span style=\"white-space:nowrap\">4</span>) ≈ <wbr><span style=\"white-space:nowrap\">7400</span> W/<wbr>(m²·K)</bdi></p><p>المساحة الكلية بتشمل كل الأنابيب: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> <wbr><span style=\"white-space:nowrap\">12</span>π<wbr><span style=\"white-space:nowrap\">×0.025</span><wbr><span style=\"white-space:nowrap\">×0.80</span> ≈ <wbr><span style=\"white-space:nowrap\">0.7540</span> m²</bdi> بالتالي <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">Q̇ =<wbr> <wbr><span style=\"white-space:nowrap\">7400</span><wbr><span style=\"white-space:nowrap\">×0.7540</span><wbr><span style=\"white-space:nowrap\">×12</span> ≈ <wbr><span style=\"white-space:nowrap\">66953</span> W =<wbr> <wbr><span style=\"white-space:nowrap\">66.95</span> kW</bdi></p><p>لو حسبت مساحة عمود واحد، تطلع قريب من 11.2 kW وده قدرة العمود بس، مش قدرة المكثّف الكامل.</p>"
      },
      {
        "id": "geo-dropwise",
        "q": "A copper surface initially gives dropwise steam condensation at T_sat = 73°C. For 22°C < T_sat < 100°C use h_D = 51,104 + 2044 T_sat in W/(m²·K), with T_sat in °C. An alternative film design has h_F = 6500 W/(m²·K). Both transfer 45.0 kW at ΔT = 15 K. What is the idealized area comparison and its main practical qualification?",
        "o": [
          "Dropwise ≈ 0.0117 m² versus film ≈ 0.462 m²; use the high-temperature constant.",
          "Dropwise ≈ 0.0150 m² versus film ≈ 0.462 m²; the small area assumes dropwise behavior persists.",
          "Dropwise ≈ 0.462 m² versus film ≈ 0.0150 m²; droplets require larger area.",
          "Dropwise ≈ 0.0150 m² versus film ≈ 0.462 m²; the initial observation guarantees long-term performance."
        ],
        "a": 1,
        "w": "<p>درجة التشبع <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">73</span>°C</bdi> داخل مدى العلاقة المعطاة؛ <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h_D =<wbr> <wbr><span style=\"white-space:nowrap\">51104</span> +<wbr> <wbr><span style=\"white-space:nowrap\">2044</span><wbr><span style=\"white-space:nowrap\">×73</span> =<wbr> <wbr><span style=\"white-space:nowrap\">200316</span> W/<wbr>(m²·K)</bdi> القيمة الثابتة للمدى الأعلى ما بتنطبق هنا.</p><p>من <bdi dir=\"ltr\">A =<wbr> Q̇/<wbr>(h ΔT)</bdi>: للقطرات <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A_D =<wbr> <wbr><span style=\"white-space:nowrap\">45000</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">200316</span><wbr><span style=\"white-space:nowrap\">×15</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.0150</span> m²</bdi> وللفيلم <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A_F =<wbr> <wbr><span style=\"white-space:nowrap\">45000</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">6500</span><wbr><span style=\"white-space:nowrap\">×15</span>) ≈ <wbr><span style=\"white-space:nowrap\">0.462</span> m²</bdi></p><p>التغطية بالغشاء بتضيف مقاومة؛ عشان كده مساحة الفيلم أكبر. لكن تصميم المساحة الصغيرة ما مضمون لو القطرات اتحولت لغشاء مع الزمن.</p>"
      }
    ],
    "extra": [
      {
        "id": "geo-vertical-tube",
        "q": "Two vertical tubes have the same wall conditions and smooth laminar condensate films of representative thickness 0.20 mm. Their outer diameters are 40 mm and 0.60 mm. For which tube is a local flat-plate approximation best justified geometrically?",
        "o": [
          "Both; a vertical axis alone is sufficient.",
          "Only the 0.60 mm tube; the radius is closest to the film thickness.",
          "Only the 40 mm tube; the film is thin compared with the diameter.",
          "Neither; a curved surface can never be approximated as flat."
        ],
        "a": 2,
        "w": "<p>الصفيحة نموذج تقريبي لما سماكة الفيلم تكون صغيرة جداً بالنسبة للقطر. الأنبوب الأول نسبتو <bdi dir=\"ltr\">δ/<wbr>D =<wbr> <wbr><span style=\"white-space:nowrap\">0.20</span>/<wbr><wbr><span style=\"white-space:nowrap\">40</span> =<wbr> <wbr><span style=\"white-space:nowrap\">0.005</span></bdi>، فالتغير في الانحناء عبر الفيلم صغير.</p><p>الأنبوب التاني <bdi dir=\"ltr\">δ/<wbr>D =<wbr> <wbr><span style=\"white-space:nowrap\">0.20</span>/<wbr><wbr><span style=\"white-space:nowrap\">0.60</span> ≈ <wbr><span style=\"white-space:nowrap\">0.33</span></bdi>، ما نسبة صغيرة؛ اتجاهه رأسي لكن ده ما بيخلي الفيلم محلياً زي صفيحة.</p>"
      },
      {
        "id": "geo-sphere",
        "q": "For identical diameter and thermal conditions, use geometry factors 0.815 for laminar film condensation on a sphere and 0.729 for a horizontal tube. A comparable tube has h̄ = 7200 W/(m²·K). Which prediction for the sphere follows without knowing the tube length?",
        "o": [
          "h̄ ≈ 6440 W/(m²·K) and the total rate must be lower.",
          "h̄ ≈ 7420 W/(m²·K); take the fourth root of the ratio of factors.",
          "h̄ ≈ 8050 W/(m²·K); compare areas before making a claim about the total rate.",
          "h̄ ≈ 8050 W/(m²·K) and its heat rate must be 12% higher."
        ],
        "a": 2,
        "w": "<p>طالما القطر وفرق الحرارة والخواص نفسها، الحد المرفوع للقوة ¼ بيختصر في النسبة. ثوابت الشكل خارج القوس، فنحسب <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">h̄_s =<wbr> <wbr><span style=\"white-space:nowrap\">7200</span>×<wbr>(<wbr><span style=\"white-space:nowrap\">0.815</span>/<wbr><wbr><span style=\"white-space:nowrap\">0.729</span>) ≈ <wbr><span style=\"white-space:nowrap\">8049</span> W/<wbr>(m²·K)</bdi></p><p>زيادة المعامل ما بالضرورة معناها زيادة نفس النسبة في القدرة. <bdi dir=\"ltr\">Q̇ =<wbr> h̄ A ΔT</bdi> ومساحة الكرة مختلفة من مساحة الأنبوب، وطول الأنبوب ما معطى.</p>"
      },
      {
        "id": "heatpipe-balance",
        "q": "A heat pipe transfers 140 W over 0.24 m with a 4 K end-to-end difference. A solid copper rod of the same length has k = 390 W/(m·K). At steady state, neglect other losses. What cross-sectional area would the rod require, and what mainly carries heat inside the pipe?",
        "o": [
          "≈215 cm²; evaporation, vapor transport and condensation.",
          "≈21.5 cm²; evaporation, vapor transport and condensation.",
          "≈215 cm²; axial conduction through solid metal alone.",
          "≈56 cm²; thermal radiation between the two ends."
        ],
        "a": 0,
        "w": "<p>في الأنبوب السائل بيتبخر عند الطرف الساخن، البخار بيتحرك للطرف البارد ويتكثف، والسائل بيرجع. انتقال الحرارة الكامنة بيخلي الأنبوب ينقل قدرة كبيرة بفرق حرارة صغير.</p><p>القضيب الصلب بنحسبو بقانون Fourier: <bdi dir=\"ltr\" style=\"display:block;text-align:left;margin-block:3px;overflow-wrap:anywhere\">A =<wbr> Q̇ L/<wbr>(k ΔT) =<wbr> <wbr><span style=\"white-space:nowrap\">140</span><wbr><span style=\"white-space:nowrap\">×0.24</span>/<wbr>(<wbr><span style=\"white-space:nowrap\">390</span><wbr><span style=\"white-space:nowrap\">×4</span>) =<wbr> <wbr><span style=\"white-space:nowrap\">0.02154</span> m²</bdi> كل متر مربع <bdi dir=\"ltr\"><wbr><span style=\"white-space:nowrap\">10</span>⁴ cm²</bdi>، فالنتيجة <bdi dir=\"ltr\">≈ <wbr><span style=\"white-space:nowrap\">215</span> cm²</bdi>.</p><p>الحساب ده بمدخلات جديدة ومستقلة، وما محتاج قطر من مثال السلايد.</p>"
      }
    ]
  }
];
window.M37_HMT2_BLUEPRINT = {1: {"revision": "lecture1-rewrite-1", "minutes": 45, "groups": [["phase-interface"], ["phase-pump", "phase-pool"], ["curve-control"], ["curve-return"], ["curve-transition"], ["pool-forward"], ["pool-chf"], ["pool-min"], ["pool-film"], ["flow-dryout"], ["flow-pattern", "flow-external"], ["condense-scale"], ["condense-smooth"], ["condense-wavy"], ["condense-turbulent"], ["geo-incline", "geo-horizontal-tube"], ["geo-bank"], ["geo-dropwise"]]}};
