// =========================================================
// قاعدة بيانات أجهزة النادي الرياضي (الجيم) الشاملة
// كل جهاز له اسم ملف صورة جاهز في مجلد img/ لتضع صورته بنفس الاسم
// =========================================================

const GYM_CATEGORIES = [
  "كارديو",
  "أرجل وأرداف",
  "صدر وكتف",
  "ظهر وذراع",
  "بطن وجذع",
  "أوزان حرة وكوابل"
];

const GYM_MACHINES = [
  // -------------------- 1. أجهزة الكارديو --------------------
  {
    id: 1,
    name: "جهاز المشي الكهربائي (Treadmill)",
    category: "كارديو",
    muscle: "القلب والتحمل والقدمين",
    image: "img/treadmill.jpg",
    tip: "ابدأ بالإحماء بسرعة خفيفة ثم اضبط السرعة والميل حسب هدفك."
  },
  {
    id: 2,
    name: "جهاز الدراجة الثابتة (Exercise Bike)",
    category: "كارديو",
    muscle: "الفخذ الأمامي واللياقة",
    image: "img/exercise-bike.jpg",
    tip: "اضبط ارتفاع المقعد بحيث تكون الركبة مثنية قليلاً في أسفل الدورة."
  },
  {
    id: 3,
    name: "جهاز الدراجة الظهرية (Recumbent Bike)",
    category: "كارديو",
    muscle: "الأرجل والقلب براحة للظهر",
    image: "img/recumbent-bike.jpg",
    tip: "ممتاز للجلسات الطويلة وتقليل الضغط على أسفل الظهر."
  },
  {
    id: 4,
    name: "جهاز الإليبتيكال / الأوربتراك (Elliptical)",
    category: "كارديو",
    muscle: "كامل الجسم بدون صدمات على المفاصل",
    image: "img/elliptical.jpg",
    tip: "حافظ على استقامة الجذع واستخدم المقابض لتشغيل الجزء العلوي."
  },
  {
    id: 5,
    name: "جهاز صعود الدرج (Stair Climber)",
    category: "كارديو",
    muscle: "الأرداف والأفخاذ واللياقة",
    image: "img/stair-climber.jpg",
    tip: "لا تعتمد بثقل جسمك على الدرابزين لتأخذ العضلة حقها الكامل."
  },
  {
    id: 6,
    name: "جهاز التجديف (Rowing Machine)",
    category: "كارديو",
    muscle: "الظهر والأكتاف والأرجل والقلب",
    image: "img/rowing-machine.jpg",
    tip: "ابدأ الدفع بالأرجل أولاً ثم اسحب المقبض نحو الصدر."
  },
  {
    id: 7,
    name: "جهاز السكي إرغ (SkiErg)",
    category: "كارديو",
    muscle: "الذراعين والظهر والبطن والتحمل",
    image: "img/ski-erg.jpg",
    tip: "استخدم وزن الجسم والنزول بالركبتين مع سحب الذراعين للأسفل."
  },
  {
    id: 8,
    name: "دراجة الهواء (Air Bike)",
    category: "كارديو",
    muscle: "كامل الجسم واللياقة العالية (HIIT)",
    image: "img/air-bike.jpg",
    tip: "مثالية لجولات السرعة العالية والفترات القصيرة المكثفة."
  },

  // -------------------- 2. أجهزة الأرجل والأرداف --------------------
  {
    id: 9,
    name: "جهاز ضغط الأرجل (Leg Press)",
    category: "أرجل وأرداف",
    muscle: "الفخذ الأمامي والأرداف",
    image: "img/leg-press.jpg",
    tip: "لا تقفل الركبتين بالكامل عند أعلى نقطة وتجنب رفع أسفل الظهر."
  },
  {
    id: 10,
    name: "جهاز مد الأرجل الأمامي (Leg Extension)",
    category: "أرجل وأرداف",
    muscle: "العضلة الرباعية الأمامية للفخذ",
    image: "img/leg-extension.jpg",
    tip: "ارفع الوزن بتحكم وثبّت ثانية في الأعلى قبل النزول ببطء."
  },
  {
    id: 11,
    name: "جهاز ثني الأرجل الخلفي مستلقياً (Lying Leg Curl)",
    category: "أرجل وأرداف",
    muscle: "أوتار الركبة / الفخذ الخلفي",
    image: "img/lying-leg-curl.jpg",
    tip: "اجعل مفصل الركبة محاذياً لمحور دوران الجهاز."
  },
  {
    id: 12,
    name: "جهاز ثني الأرجل الخلفي جالساً (Seated Leg Curl)",
    category: "أرجل وأرداف",
    muscle: "الفخذ الخلفي",
    image: "img/seated-leg-curl.jpg",
    tip: "ثبّت وسادة الفخذ بإحكام ولا ترفع الحوض أثناء السحب."
  },
  {
    id: 13,
    name: "جهاز تبعيد الأرجل (Hip Abductor)",
    category: "أرجل وأرداف",
    muscle: "الأرداف الجانبية والخارجية",
    image: "img/hip-abductor.jpg",
    tip: "افتح القدمين للخارج بثبات دون هز الجذع."
  },
  {
    id: 14,
    name: "جهاز تقريب الأرجل (Hip Adductor)",
    category: "أرجل وأرداف",
    muscle: "الفخذ الداخلي",
    image: "img/hip-adductor.jpg",
    tip: "ضم الركبتين للداخل بتحكم كامل مع إرجاع بطيء."
  },
  {
    id: 15,
    name: "جهاز دفع الحوض / الهيب ثرست (Hip Thrust Machine)",
    category: "أرجل وأرداف",
    muscle: "عضلات المؤخرة (Glutes)",
    image: "img/hip-thrust-machine.jpg",
    tip: "ادفع بكعبي القدمين واعصر عضلة الأرداف في أعلى الحركة."
  },
  {
    id: 16,
    name: "جهاز السمانة جالساً (Seated Calf Raise)",
    category: "أرجل وأرداف",
    muscle: "عضلة السمانة / بطة الرجل",
    image: "img/seated-calf-raise.jpg",
    tip: "اهبط بالكعبين للأسفل لتمديد العضلة ثم اصعد لأقصى مدى."
  },
  {
    id: 17,
    name: "جهاز السمانة واقفاً (Standing Calf Raise)",
    category: "أرجل وأرداف",
    muscle: "السمانة كاملة",
    image: "img/standing-calf-raise.jpg",
    tip: "حافظ على استقامة الركبتين تقريباً ونفّذ التكرارات بهدوء."
  },
  {
    id: 18,
    name: "جهاز الهاك سكوات (Hack Squat Machine)",
    category: "أرجل وأرداف",
    muscle: "الفخذ الأمامي والأرداف",
    image: "img/hack-squat.jpg",
    tip: "ثبّت الظهر والكتفين على المسند وانزل بعمق مريح وآمن."
  },

  // -------------------- 3. أجهزة الصدر والكتف --------------------
  {
    id: 19,
    name: "جهاز ضغط الصدر (Chest Press Machine)",
    category: "صدر وكتف",
    muscle: "عضلات الصدر والأمامي للكتف والترايسبس",
    image: "img/chest-press.jpg",
    tip: "اضبط ارتفاع المقعد ليكون المقبض بمحاذاة منتصف الصدر."
  },
  {
    id: 20,
    name: "جهاز الفراشة / تجميع الصدر (Pec Deck / Butterfly)",
    category: "صدر وكتف",
    muscle: "الصدر الداخلي والوسطي",
    image: "img/pec-deck.jpg",
    tip: "ركّز على تقريب الذراعين نحو المنتصف دون شد مفرط للكتف."
  },
  {
    id: 21,
    name: "جهاز الصدر العلوي المائل (Incline Chest Press)",
    category: "صدر وكتف",
    muscle: "الجزء العلوي من الصدر والكتف الأمامي",
    image: "img/incline-chest-press.jpg",
    tip: "اجعل المدى الحركي سلساً وحافظ على ثبات لوحي الكتف."
  },
  {
    id: 22,
    name: "جهاز ضغط الكتف (Shoulder Press Machine)",
    category: "صدر وكتف",
    muscle: "الكتف الأمامي والجانبي والترايسبس",
    image: "img/shoulder-press.jpg",
    tip: "ادفع للأعلى دون تقويس أسفل الظهر."
  },
  {
    id: 23,
    name: "جهاز الرفرفة الجانبية للكتف (Lateral Raise Machine)",
    category: "صدر وكتف",
    muscle: "الكتف الجانبي (تعريض الكتف)",
    image: "img/lateral-raise-machine.jpg",
    tip: "ارفع بالمرفقين وليس بكف اليد ولا تتجاوز مستوى الكتف كثيراً."
  },
  {
    id: 24,
    name: "جهاز الكتف الخلفي / العكسي (Rear Delt Machine)",
    category: "صدر وكتف",
    muscle: "الكتف الخلفي وأعلى الظهر",
    image: "img/rear-delt-machine.jpg",
    tip: "اسحب للخلف بزاوية واسعة مع إبقاء الصدر ملتصقاً بالمسند."
  },

  // -------------------- 4. أجهزة الظهر والذراع --------------------
  {
    id: 25,
    name: "جهاز السحب العلوي (Lat Pulldown)",
    category: "ظهر وذراع",
    muscle: "عضلة الظهر العريضة (Latissimus Dorsi)",
    image: "img/lat-pulldown.jpg",
    tip: "اسحب البار نحو أعلى الصدر مع خفض الكتفين للأسفل."
  },
  {
    id: 26,
    name: "جهاز التجديف الأرضي / السحب الأفقي (Seated Cable Row)",
    category: "ظهر وذراع",
    muscle: "منتصف الظهر واللاتس والبايسبس",
    image: "img/seated-cable-row.jpg",
    tip: "حافظ على استقامة الظهر واسحب المقبض نحو البطن."
  },
  {
    id: 27,
    name: "جهاز سحب الظهر الفردي / المنفرد (Iso-Lateral Row)",
    category: "ظهر وذراع",
    muscle: "الظهر وسمك الظهر",
    image: "img/iso-row.jpg",
    tip: "اسحب بمرفقك للخلف وقرّب لوح الكتف نحو العمود الفقري."
  },
  {
    id: 28,
    name: "جهاز العقلة والمساعدة (Assisted Pull-up / Dip)",
    category: "ظهر وذراع",
    muscle: "الظهر أو الصدر والترايسبس حسب التمرين",
    image: "img/assisted-pullup.jpg",
    tip: "اختر وزناً مساعداً مناسباً لتحقيق مدى كامل وتكرارات نظيفة."
  },
  {
    id: 29,
    name: "جهاز البايسبس (Bicep Curl Machine)",
    category: "ظهر وذراع",
    muscle: "العضلة ذات الرأسين للذراع (Biceps)",
    image: "img/bicep-curl-machine.jpg",
    tip: "ثبّت المرفق على المسند ولا تحرك الكتف للأمام."
  },
  {
    id: 30,
    name: "جهاز الترايسبس (Tricep Extension / Dip Machine)",
    category: "ظهر وذراع",
    muscle: "العضلة ثلاثية الرؤوس خلف الذراع (Triceps)",
    image: "img/tricep-machine.jpg",
    tip: "افرد الذراع بالكامل مع ثبات المرفق في مكانه."
  },

  // -------------------- 5. أجهزة البطن والجذع --------------------
  {
    id: 31,
    name: "جهاز طحن البطن (Ab Crunch Machine)",
    category: "بطن وجذع",
    muscle: "عضلات البطن الأمامية",
    image: "img/ab-crunch-machine.jpg",
    tip: "لف الجذع للأمام عبر عضلات البطن وليس بسحب الرقبة."
  },
  {
    id: 32,
    name: "جهاز دوران الجذع / الخواصر (Torso Rotation Machine)",
    category: "بطن وجذع",
    muscle: "العضلات الجانبية للبطن (Obliques)",
    image: "img/torso-rotation.jpg",
    tip: "تحكم في الحركة يميناً ويساراً دون اندفاع مفاجئ."
  },
  {
    id: 33,
    name: "جهاز رفع الأرجل للبطن (Captain's Chair / Leg Raise)",
    category: "بطن وجذع",
    muscle: "أسفل البطن وثبات الجذع",
    image: "img/leg-raise-station.jpg",
    tip: "ارفع الركبتين أو القدمين ببطء دون تأرجح مفرط."
  },
  {
    id: 34,
    name: "مقعد أسفل الظهر / الهايبر (Back Extension / Roman Chair)",
    category: "بطن وجذع",
    muscle: "أسفل الظهر والأرداف والخلفية",
    image: "img/back-extension.jpg",
    tip: "انزل بالتحكم واصعد حتى استقامة الجسم مع الظهر."
  },

  // -------------------- 6. الأوزان الحرة والكيبل والمنصات --------------------
  {
    id: 35,
    name: "جهاز الكيبل المزدوج / الكروس أوفر (Cable Crossover)",
    category: "أوزان حرة وكوابل",
    muscle: "الصدر والكتف والذراع والظهر حسب التمرين",
    image: "img/cable-crossover.jpg",
    tip: "حافظ على شد مستمر على الكيبل طوال مدى الحركة."
  },
  {
    id: 36,
    name: "جهاز سميث (Smith Machine)",
    category: "أوزان حرة وكوابل",
    muscle: "سكوات، ضغط بنش، كتف وأرجل",
    image: "img/smith-machine.jpg",
    tip: "تأكد من تفعيل أقفال الأمان في كل جولة."
  },
  {
    id: 37,
    name: "ستاند السكوات / الباور راك (Power Rack / Squat Rack)",
    category: "أوزان حرة وكوابل",
    muscle: "الأرجل والظهر والقوة العامة",
    image: "img/power-rack.jpg",
    tip: "اضبط قضبان الأمان على الارتفاع المناسب قبل بدء الوزن."
  },
  {
    id: 38,
    name: "مقعد التمرين متعدد الزوايا (Adjustable Bench)",
    category: "أوزان حرة وكوابل",
    muscle: "مساندة لتمارين الدمبل والبار",
    image: "img/adjustable-bench.jpg",
    tip: "تأكد من تعشيق قفل زاوية المقعد بإحكام قبل الجلوس أو الاستلقاء."
  },
  {
    id: 39,
    name: "رف الدمبل والأوزان الحرة (Dumbbells Rack)",
    category: "أوزان حرة وكوابل",
    muscle: "تمارين شاملة للذراع والكتف والصدر والأرجل",
    image: "img/dumbbells-rack.jpg",
    tip: "اختر وزناً يسمح لك بإتمام التكرارات بأداء نظيف وتحكم."
  },
  {
    id: 40,
    name: "بار الأولمبي والأقراص (Olympic Barbell & Plates)",
    category: "أوزان حرة وكوابل",
    muscle: "القوة الأساسية والرفعات المركبة",
    image: "img/olympic-barbell.jpg",
    tip: "استخدم أقفال الأمان (Collars) في أطراف البار دائماً."
  }
];
