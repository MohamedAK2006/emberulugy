// Embryology Quiz Questions - 50 Questions
const quizQuestions = [
    // Introduction to Embryology (Questions 1-10)
    {
        id: 1,
        category: "مقدمة في علم الأجنة",
        question: "ما هو تعريف علم الأجنة (Embryology)؟",
        options: [
            "علم يدرس تطور الكائنات الحية من الإخصاب حتى الولادة",
            "علم يدرس تشريح الأعضاء الداخلية للإنسان",
            "علم يدرس وظائف الأعضاء في الجسم",
            "علم يدرس الأمراض الوراثية فقط"
        ],
        correct: 0,
        explanation: "علم الأجنة هو فرع من علم الأحياء يدرس تطور الكائنات الحية من مرحلة الإخصاب حتى الولادة، ويشمل جميع التغيرات المورفولوجية والفسيولوجية."
    },
    {
        id: 2,
        category: "مقدمة في علم الأجنة",
        question: "كم تستغرق فترة الحمل الطبيعية في الإنسان؟",
        options: [
            "36 أسبوع",
            "38 أسبوع",
            "40 أسبوع",
            "42 أسبوع"
        ],
        correct: 2,
        explanation: "فترة الحمل الطبيعية في الإنسان تستغرق حوالي 40 أسبوعاً (280 يوماً) من آخر دورة شهرية، أو 38 أسبوعاً من الإخصاب."
    },
    {
        id: 3,
        category: "مقدمة في علم الأجنة",
        question: "ما هي الطبقات الجرثومية الثلاث الأساسية؟",
        options: [
            "الأديم الظاهر، الأديم المتوسط، الأديم الباطن",
            "الأديم العلوي، الأديم الأوسط، الأديم السفلي",
            "الطبقة الخارجية، الطبقة الوسطى، الطبقة الداخلية",
            "البشرة، الأدمة، تحت الأدمة"
        ],
        correct: 0,
        explanation: "الطبقات الجرثومية الثلاث هي: الأديم الظاهر (Ectoderm)، الأديم المتوسط (Mesoderm)، والأديم الباطن (Endoderm)."
    },
    {
        id: 4,
        category: "مقدمة في علم الأجنة",
        question: "متى تحدث عملية التكوين الأولي (Gastrulation)؟",
        options: [
            "الأسبوع الأول",
            "الأسبوع الثاني",
            "الأسبوع الثالث",
            "الأسبوع الرابع"
        ],
        correct: 2,
        explanation: "عملية التكوين الأولي (Gastrulation) تحدث في الأسبوع الثالث من التطور الجنيني وتؤدي إلى تكوين الطبقات الجرثومية الثلاث."
    },
    {
        id: 5,
        category: "مقدمة في علم الأجنة",
        question: "ما هو الهدف الرئيسي من دراسة علم الأجنة في الطب؟",
        options: [
            "فهم التشوهات الخلقية وأسبابها",
            "تعلم كيفية إجراء العمليات الجراحية",
            "دراسة الأمراض المعدية",
            "تعلم كيفية تشخيص الأمراض النفسية"
        ],
        correct: 0,
        explanation: "الهدف الرئيسي من دراسة علم الأجنة في الطب هو فهم التطور الطبيعي للجنين وبالتالي فهم التشوهات الخلقية وأسبابها."
    },
    {
        id: 6,
        category: "مقدمة في علم الأجنة",
        question: "ما هي المرحلة التي تسمى بالتمايز (Differentiation)؟",
        options: [
            "تحول الخلايا العامة إلى خلايا متخصصة",
            "انقسام الخلايا بسرعة",
            "موت الخلايا المبرمج",
            "نمو الخلايا في الحجم"
        ],
        correct: 0,
        explanation: "التمايز (Differentiation) هو العملية التي تتحول فيها الخلايا العامة إلى خلايا متخصصة لتكوين أنسجة وأعضاء مختلفة."
    },
    {
        id: 7,
        category: "مقدمة في علم الأجنة",
        question: "في أي أسبوع يبدأ تكوين الأعضاء (Organogenesis)؟",
        options: [
            "الأسبوع الثاني",
            "الأسبوع الثالث",
            "الأسبوع الرابع",
            "الأسبوع الخامس"
        ],
        correct: 2,
        explanation: "تكوين الأعضاء (Organogenesis) يبدأ في الأسبوع الرابع من التطور الجنيني ويستمر حتى الأسبوع الثامن."
    },
    {
        id: 8,
        category: "مقدمة في علم الأجنة",
        question: "ما هي أهمية الأسابيع الثمانية الأولى من الحمل؟",
        options: [
            "فترة تكوين الأعضاء الأساسية",
            "فترة نمو الجنين في الحجم فقط",
            "فترة تكوين الأطراف فقط",
            "فترة تطور الجهاز العصبي فقط"
        ],
        correct: 0,
        explanation: "الأسابيع الثمانية الأولى تُعرف بالفترة الجنينية وهي الأهم لأنها فترة تكوين جميع الأعضاء والأجهزة الأساسية."
    },
    {
        id: 9,
        category: "مقدمة في علم الأجنة",
        question: "ما هو الفرق بين المرحلة الجنينية والمرحلة الجنينية المتأخرة؟",
        options: [
            "الجنينية: 0-8 أسابيع، المتأخرة: 9-40 أسبوع",
            "الجنينية: 0-12 أسبوع، المتأخرة: 13-40 أسبوع",
            "الجنينية: 0-16 أسبوع، المتأخرة: 17-40 أسبوع",
            "الجنينية: 0-20 أسبوع، المتأخرة: 21-40 أسبوع"
        ],
        correct: 0,
        explanation: "المرحلة الجنينية تمتد من الإخصاب حتى الأسبوع الثامن (تكوين الأعضاء)، والمرحلة الجنينية المتأخرة من الأسبوع التاسع حتى الولادة (النمو والنضج)."
    },
    {
        id: 10,
        category: "مقدمة في علم الأجنة",
        question: "ما هي العوامل المسببة للتشوهات الخلقية؟",
        options: [
            "العوامل الوراثية فقط",
            "العوامل البيئية فقط",
            "العوامل الوراثية والبيئية معاً",
            "العوامل الغذائية فقط"
        ],
        correct: 2,
        explanation: "التشوهات الخلقية تنتج عن تفاعل العوامل الوراثية (الجينات) والعوامل البيئية (الأدوية، الإشعاع، العدوى) معاً."
    },

    // Gametogenesis (Questions 11-20)
    {
        id: 11,
        category: "تكوين الأمشاج",
        question: "كم تستغرق عملية تكوين الحيوانات المنوية (Spermatogenesis)؟",
        options: [
            "64 يوم",
            "74 يوم",
            "84 يوم",
            "94 يوم"
        ],
        correct: 1,
        explanation: "عملية تكوين الحيوانات المنوية تستغرق حوالي 74 يوماً من بداية الانقسام حتى تكوين حيوانات منوية ناضجة."
    },
    {
        id: 12,
        category: "تكوين الأمشاج",
        question: "أين تحدث عملية تكوين الحيوانات المنوية؟",
        options: [
            "في البربخ",
            "في الأنابيب المنوية للخصية",
            "في الحويصلات المنوية",
            "في غدة البروستاتا"
        ],
        correct: 1,
        explanation: "تكوين الحيوانات المنوية يحدث في الأنابيب المنوية (Seminiferous tubules) داخل الخصيتين."
    },
    {
        id: 13,
        category: "تكوين الأمشاج",
        question: "متى تبدأ عملية تكوين البويضات (Oogenesis)؟",
        options: [
            "عند البلوغ",
            "أثناء التطور الجنيني",
            "بعد الولادة مباشرة",
            "في سن العشرين"
        ],
        correct: 1,
        explanation: "تكوين البويضات يبدأ أثناء التطور الجنيني في الأسبوع السادس، حيث تتكون الخلايا الجرثومية الأولية."
    },
    {
        id: 14,
        category: "تكوين الأمشاج",
        question: "كم عدد الحيوانات المنوية التي تنتج من خلية منوية أولية واحدة؟",
        options: [
            "حيوان منوي واحد",
            "حيوانان منويان",
            "ثلاثة حيوانات منوية",
            "أربعة حيوانات منوية"
        ],
        correct: 3,
        explanation: "من كل خلية منوية أولية واحدة تنتج أربعة حيوانات منوية ناضجة بعد انقسامين ميوزيين."
    },
    {
        id: 15,
        category: "تكوين الأمشاج",
        question: "كم عدد البويضات الناضجة التي تنتج من خلية بيضية أولية واحدة؟",
        options: [
            "بويضة واحدة",
            "بويضتان",
            "ثلاث بويضات",
            "أربع بويضات"
        ],
        correct: 0,
        explanation: "من كل خلية بيضية أولية واحدة تنتج بويضة ناضجة واحدة فقط، بالإضافة إلى ثلاثة أجسام قطبية تتحلل."
    },
    {
        id: 16,
        category: "تكوين الأمشاج",
        question: "ما هي وظيفة خلايا سيرتولي (Sertoli cells)؟",
        options: [
            "إنتاج الهرمونات الذكرية",
            "دعم وتغذية الحيوانات المنوية النامية",
            "إنتاج السائل المنوي",
            "نقل الحيوانات المنوية"
        ],
        correct: 1,
        explanation: "خلايا سيرتولي تقوم بدعم وتغذية الحيوانات المنوية النامية وتكوين الحاجز الدموي الخصوي."
    },
    {
        id: 17,
        category: "تكوين الأمشاج",
        question: "متى تكتمل المرحلة الأولى من الانقسام الميوزي في البويضة؟",
        options: [
            "أثناء التطور الجنيني",
            "عند الولادة",
            "عند الإباضة",
            "بعد الإخصاب"
        ],
        correct: 2,
        explanation: "المرحلة الأولى من الانقسام الميوزي في البويضة تكتمل عند الإباضة، بينما المرحلة الثانية تكتمل بعد الإخصاب."
    },
    {
        id: 18,
        category: "تكوين الأمشاج",
        question: "ما هو عدد الكروموسومات في الحيوان المنوي الناضج؟",
        options: [
            "46 كروموسوم",
            "23 كروموسوم",
            "22 كروموسوم",
            "24 كروموسوم"
        ],
        correct: 1,
        explanation: "الحيوان المنوي الناضج يحتوي على 23 كروموسوماً (أحادي الصبغيات) بما في ذلك كروموسوم جنسي واحد (X أو Y)."
    },
    {
        id: 19,
        category: "تكوين الأمشاج",
        question: "ما هي وظيفة الأكروسوم في الحيوان المنوي؟",
        options: [
            "توفير الطاقة للحركة",
            "حماية المادة الوراثية",
            "إفراز إنزيمات لاختراق البويضة",
            "تحديد اتجاه الحركة"
        ],
        correct: 2,
        explanation: "الأكروسوم يحتوي على إنزيمات ضرورية لاختراق المنطقة الشفافة المحيطة بالبويضة أثناء الإخصاب."
    },
    {
        id: 20,
        category: "تكوين الأمشاج",
        question: "كم عدد البويضات التي تولد بها الأنثى عند الولادة تقريباً؟",
        options: [
            "100,000 بويضة",
            "500,000 بويضة",
            "1,000,000 بويضة",
            "2,000,000 بويضة"
        ],
        correct: 3,
        explanation: "الأنثى تولد بحوالي 1-2 مليون بويضة أولية، ولكن هذا العدد ينخفض تدريجياً ليصل إلى حوالي 400,000 عند البلوغ."
    },

    // Fertilization (Questions 21-30)
    {
        id: 21,
        category: "الإخصاب",
        question: "أين يحدث الإخصاب عادة؟",
        options: [
            "في المبيض",
            "في الرحم",
            "في الثلث الخارجي من قناة فالوب",
            "في عنق الرحم"
        ],
        correct: 2,
        explanation: "الإخصاب يحدث عادة في الثلث الخارجي من قناة فالوب (الأمبولة) حيث تلتقي البويضة مع الحيوان المنوي."
    },
    {
        id: 22,
        category: "الإخصاب",
        question: "كم من الوقت تبقى البويضة قابلة للإخصاب بعد الإباضة؟",
        options: [
            "6 ساعات",
            "12 ساعة",
            "24 ساعة",
            "48 ساعة"
        ],
        correct: 2,
        explanation: "البويضة تبقى قابلة للإخصاب لمدة 12-24 ساعة بعد الإباضة، بينما الحيوانات المنوية تبقى نشطة لمدة 2-3 أيام."
    },
    {
        id: 23,
        category: "الإخصاب",
        question: "ما هو اسم البويضة المخصبة؟",
        options: [
            "الجاميت",
            "الزيجوت",
            "البلاستولا",
            "الجاسترولا"
        ],
        correct: 1,
        explanation: "البويضة المخصبة تسمى الزيجوت (Zygote) وتحتوي على 46 كروموسوماً (23 من كل والد)."
    },
    {
        id: 24,
        category: "الإخصاب",
        question: "ما هي المرحلة الأولى في عملية الإخصاب؟",
        options: [
            "اندماج الأغشية",
            "التعرف والارتباط",
            "تفاعل الأكروسوم",
            "اندماج النوى"
        ],
        correct: 1,
        explanation: "المرحلة الأولى في الإخصاب هي التعرف والارتباط بين الحيوان المنوي والمنطقة الشفافة للبويضة."
    },
    {
        id: 25,
        category: "الإخصاب",
        question: "ما هو تفاعل الأكروسوم؟",
        options: [
            "انفجار الحيوان المنوي",
            "إطلاق إنزيمات لاختراق المنطقة الشفافة",
            "تكوين الذيل",
            "تفعيل الحركة"
        ],
        correct: 1,
        explanation: "تفاعل الأكروسوم هو إطلاق الإنزيمات من رأس الحيوان المنوي لاختراق المنطقة الشفافة المحيطة بالبويضة."
    },
    {
        id: 26,
        category: "الإخصاب",
        question: "ماذا يحدث لمنع دخول حيوانات منوية أخرى بعد الإخصاب؟",
        options: [
            "تكوين الحاجز القشري",
            "موت البويضة",
            "إغلاق قناة فالوب",
            "تدمير الحيوانات المنوية"
        ],
        correct: 0,
        explanation: "بعد دخول الحيوان المنوي الأول، تتكون تغيرات في غشاء البويضة (الحاجز القشري) لمنع دخول حيوانات منوية أخرى."
    },
    {
        id: 27,
        category: "الإخصاب",
        question: "متى يكتمل الانقسام الميوزي الثاني للبويضة؟",
        options: [
            "قبل الإخصاب",
            "أثناء الإخصاب",
            "بعد الإخصاب مباشرة",
            "بعد الانغراس"
        ],
        correct: 2,
        explanation: "الانقسام الميوزي الثاني للبويضة يكتمل بعد دخول الحيوان المنوي مباشرة، مما يؤدي إلى طرد الجسم القطبي الثاني."
    },
    {
        id: 28,
        category: "الإخصاب",
        question: "ما هو عدد الكروموسومات في الزيجوت؟",
        options: [
            "23 كروموسوم",
            "46 كروموسوم",
            "69 كروموسوم",
            "92 كروموسوم"
        ],
        correct: 1,
        explanation: "الزيجوت يحتوي على 46 كروموسوماً (ثنائي الصبغيات): 23 من الحيوان المنوي و 23 من البويضة."
    },
    {
        id: 29,
        category: "الإخصاب",
        question: "كم عدد الحيوانات المنوية التي تصل عادة إلى قناة فالوب؟",
        options: [
            "100-200 حيوان منوي",
            "1000-2000 حيوان منوي",
            "10,000-20,000 حيوان منوي",
            "100,000-200,000 حيوان منوي"
        ],
        correct: 0,
        explanation: "من ملايين الحيوانات المنوية المقذوفة، فقط 100-200 حيوان منوي يصل إلى قناة فالوب حيث يحدث الإخصاب."
    },
    {
        id: 30,
        category: "الإخصاب",
        question: "ما هي النتيجة المباشرة لاندماج النوى الذكرية والأنثوية؟",
        options: [
            "تكوين الكيسة الأريمية",
            "بداية الانقسامات الانشطارية",
            "تكوين الطبقات الجرثومية",
            "بداية تكوين الأعضاء"
        ],
        correct: 1,
        explanation: "اندماج النوى الذكرية والأنثوية يؤدي إلى تكوين نواة الزيجوت وبداية الانقسامات الانشطارية الأولى."
    },

    // Embryonic Development (Questions 31-40)
    {
        id: 31,
        category: "التطور الجنيني",
        question: "متى تصل الكيسة الأريمية إلى الرحم؟",
        options: [
            "اليوم الثالث",
            "اليوم الخامس",
            "اليوم السابع",
            "اليوم العاشر"
        ],
        correct: 1,
        explanation: "الكيسة الأريمية تصل إلى الرحم في اليوم الخامس بعد الإخصاب وتبدأ عملية الانغراس في اليوم السادس."
    },
    {
        id: 32,
        category: "التطور الجنيني",
        question: "ما هو اسم المرحلة التي تحتوي على 16-32 خلية؟",
        options: [
            "البلاستولا",
            "التوتة (Morula)",
            "الكيسة الأريمية",
            "الجاسترولا"
        ],
        correct: 1,
        explanation: "مرحلة التوتة (Morula) تحتوي على 16-32 خلية وتتكون في اليوم الثالث أو الرابع بعد الإخصاب."
    },
    {
        id: 33,
        category: "التطور الجنيني",
        question: "ما هي الخلايا التي تكون المشيمة؟",
        options: [
            "الخلايا الجذعية الداخلية",
            "الخلايا الأرومية المغذية",
            "خلايا الأديم الظاهر",
            "خلايا الأديم المتوسط"
        ],
        correct: 1,
        explanation: "الخلايا الأرومية المغذية (Trophoblast) في الكيسة الأريمية تتطور لتكون المشيمة والأغشية الجنينية."
    },
    {
        id: 34,
        category: "التطور الجنيني",
        question: "متى يبدأ إفراز هرمون hCG؟",
        options: [
            "بعد الإخصاب مباشرة",
            "عند الانغراس",
            "في الأسبوع الثالث",
            "في الأسبوع الرابع"
        ],
        correct: 1,
        explanation: "هرمون hCG يبدأ إفرازه من الخلايا الأرومية المغذية عند بداية الانغراس في اليوم السادس-السابع."
    },
    {
        id: 35,
        category: "التطور الجنيني",
        question: "ما هو الخط البدائي (Primitive streak)؟",
        options: [
            "أول علامة للتكوين الأولي",
            "بداية تكوين الجهاز العصبي",
            "تكوين القلب البدائي",
            "بداية تكوين الأطراف"
        ],
        correct: 0,
        explanation: "الخط البدائي هو أول علامة مرئية لعملية التكوين الأولي ويظهر في اليوم الخامس عشر من التطور."
    },
    {
        id: 36,
        category: "التطور الجنيني",
        question: "من أي طبقة جرثومية يتكون الجهاز العصبي؟",
        options: [
            "الأديم الباطن",
            "الأديم المتوسط",
            "الأديم الظاهر",
            "جميع الطبقات"
        ],
        correct: 2,
        explanation: "الجهاز العصبي يتكون من الأديم الظاهر (Ectoderm) من خلال عملية تكوين الأنبوب العصبي."
    },
    {
        id: 37,
        category: "التطور الجنيني",
        question: "متى يبدأ تكوين الأنبوب العصبي؟",
        options: [
            "الأسبوع الثاني",
            "الأسبوع الثالث",
            "الأسبوع الرابع",
            "الأسبوع الخامس"
        ],
        correct: 1,
        explanation: "تكوين الأنبوب العصبي (Neurulation) يبدأ في الأسبوع الثالث ويكتمل في الأسبوع الرابع من التطور الجنيني."
    },
    {
        id: 38,
        category: "التطور الجنيني",
        question: "ما هي وظيفة الحبل الظهري (Notochord)؟",
        options: [
            "تكوين العمود الفقري",
            "توجيه تكوين الأنبوب العصبي",
            "تكوين الجهاز الهضمي",
            "تكوين الجهاز الدوري"
        ],
        correct: 1,
        explanation: "الحبل الظهري يلعب دوراً مهماً في توجيه تكوين الأنبوب العصبي ويحفز تطور الجهاز العصبي المركزي."
    },
    {
        id: 39,
        category: "التطور الجنيني",
        question: "من أي طبقة جرثومية يتكون القلب؟",
        options: [
            "الأديم الظاهر",
            "الأديم المتوسط",
            "الأديم الباطن",
            "الأديم الظاهر والمتوسط"
        ],
        correct: 1,
        explanation: "القلب يتكون من الأديم المتوسط (Mesoderm)، وتحديداً من المنطقة المسماة بالأديم المتوسط الجانبي."
    },
    {
        id: 40,
        category: "التطور الجنيني",
        question: "متى يبدأ القلب في النبض؟",
        options: [
            "الأسبوع الثالث",
            "الأسبوع الرابع",
            "الأسبوع الخامس",
            "الأسبوع السادس"
        ],
        correct: 1,
        explanation: "القلب يبدأ في النبض في نهاية الأسبوع الثالث أو بداية الأسبوع الرابع من التطور الجنيني."
    },

    // Organogenesis (Questions 41-50)
    {
        id: 41,
        category: "تكوين الأعضاء",
        question: "من أي طبقة جرثومية يتكون الجهاز الهضمي؟",
        options: [
            "الأديم الظاهر",
            "الأديم المتوسط",
            "الأديم الباطن",
            "الأديم المتوسط والباطن"
        ],
        correct: 2,
        explanation: "الجهاز الهضمي يتكون أساساً من الأديم الباطن (Endoderm)، بينما العضلات الملساء تتكون من الأديم المتوسط."
    },
    {
        id: 42,
        category: "تكوين الأعضاء",
        question: "متى تظهر براعم الأطراف؟",
        options: [
            "الأسبوع الرابع",
            "الأسبوع الخامس",
            "الأسبوع السادس",
            "الأسبوع السابع"
        ],
        correct: 1,
        explanation: "براعم الأطراف تظهر في الأسبوع الخامس من التطور الجنيني، وتبدأ الأطراف العلوية قبل السفلية بيومين."
    },
    {
        id: 43,
        category: "تكوين الأعضاء",
        question: "من أي طبقة جرثومية تتكون الكلى؟",
        options: [
            "الأديم الظاهر",
            "الأديم المتوسط الوسطي",
            "الأديم الباطن",
            "الأديم المتوسط الجانبي"
        ],
        correct: 1,
        explanation: "الكلى تتكون من الأديم المتوسط الوسطي (Intermediate mesoderm) في المنطقة الخلفية من الجنين."
    },
    {
        id: 44,
        category: "تكوين الأعضاء",
        question: "متى يبدأ تكوين الرئتين؟",
        options: [
            "الأسبوع الثالث",
            "الأسبوع الرابع",
            "الأسبوع الخامس",
            "الأسبوع السادس"
        ],
        correct: 1,
        explanation: "تكوين الرئتين يبدأ في الأسبوع الرابع من التطور الجنيني بظهور البرعم الرئوي من الأنبوب الهضمي الأمامي."
    },
    {
        id: 45,
        category: "تكوين الأعضاء",
        question: "ما هو مصدر تكوين الجلد؟",
        options: [
            "الأديم الظاهر فقط",
            "الأديم المتوسط فقط",
            "الأديم الظاهر والمتوسط",
            "جميع الطبقات الجرثومية"
        ],
        correct: 2,
        explanation: "الجلد يتكون من طبقتين: البشرة من الأديم الظاهر، والأدمة من الأديم المتوسط."
    },
    {
        id: 46,
        category: "تكوين الأعضاء",
        question: "متى يبدأ تمايز الأعضاء التناسلية الخارجية؟",
        options: [
            "الأسبوع السادس",
            "الأسبوع الثامن",
            "الأسبوع العاشر",
            "الأسبوع الثاني عشر"
        ],
        correct: 1,
        explanation: "تمايز الأعضاء التناسلية الخارجية يبدأ في الأسبوع الثامن تحت تأثير الهرمونات الجنسية."
    },
    {
        id: 47,
        category: "تكوين الأعضاء",
        question: "من أي طبقة جرثومية يتكون الكبد؟",
        options: [
            "الأديم الظاهر",
            "الأديم المتوسط",
            "الأديم الباطن",
            "الأديم المتوسط والباطن"
        ],
        correct: 2,
        explanation: "الكبد يتكون من الأديم الباطن (Endoderm) كبرعم من الأنبوب الهضمي الأمامي في الأسبوع الرابع."
    },
    {
        id: 48,
        category: "تكوين الأعضاء",
        question: "متى تكتمل عملية إغلاق الأنبوب العصبي؟",
        options: [
            "اليوم 21",
            "اليوم 24",
            "اليوم 28",
            "اليوم 35"
        ],
        correct: 2,
        explanation: "إغلاق الأنبوب العصبي يكتمل في اليوم 28 من التطور الجنيني، وأي خلل في هذه العملية يؤدي إلى تشوهات الأنبوب العصبي."
    },
    {
        id: 49,
        category: "تكوين الأعضاء",
        question: "ما هو مصدر تكوين العضلات الهيكلية؟",
        options: [
            "الأديم الظاهر",
            "الأديم المتوسط المحوري",
            "الأديم الباطن",
            "الأديم المتوسط الجانبي"
        ],
        correct: 1,
        explanation: "العضلات الهيكلية تتكون من الأديم المتوسط المحوري (Paraxial mesoderm) من خلال تكوين القطع العضلية (Somites)."
    },
    {
        id: 50,
        category: "تكوين الأعضاء",
        question: "في أي أسبوع تكتمل معظم الأعضاء الأساسية؟",
        options: [
            "الأسبوع السادس",
            "الأسبوع الثامن",
            "الأسبوع العاشر",
            "الأسبوع الثاني عشر"
        ],
        correct: 1,
        explanation: "معظم الأعضاء الأساسية تكتمل في الأسبوع الثامن من التطور الجنيني، وهو نهاية الفترة الجنينية الحرجة."
    }
];

// Quiz functionality
let currentQuestion = 0;
let userAnswers = [];
let quizStartTime;
let timerInterval;
let timeRemaining = 3600; // 60 minutes in seconds

// DOM elements
const questionText = document.getElementById('question-text');
const questionOptions = document.getElementById('question-options');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const progressFill = document.querySelector('.progress-fill');
const timerSpan = document.getElementById('timer');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const quizResults = document.getElementById('quiz-results');
const finalScore = document.getElementById('final-score');
const percentage = document.getElementById('percentage');
const timeTaken = document.getElementById('time-taken');
const restartBtn = document.getElementById('restart-btn');

// Initialize quiz
function initQuiz() {
    currentQuestion = 0;
    userAnswers = new Array(quizQuestions.length).fill(-1);
    quizStartTime = Date.now();
    timeRemaining = 3600;
    
    totalQuestionsSpan.textContent = quizQuestions.length;
    quizResults.style.display = 'none';
    
    displayQuestion();
    startTimer();
}

// Display current question
function displayQuestion() {
    const question = quizQuestions[currentQuestion];
    
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = currentQuestion + 1;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    progressFill.style.width = progress + '%';
    
    // Display options
    questionOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if (userAnswers[currentQuestion] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.innerHTML = `
            <div class="option-letter">${String.fromCharCode(65 + index)}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionDiv.addEventListener('click', () => selectOption(index));
        questionOptions.appendChild(optionDiv);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestion === 0;
    
    if (currentQuestion === quizQuestions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

// Select option
function selectOption(index) {
    userAnswers[currentQuestion] = index;
    
    // Update visual selection
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        option.classList.toggle('selected', i === index);
    });
}

// Navigation functions
function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        displayQuestion();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

// Timer functions
function startTimer() {
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            submitQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerSpan.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Submit quiz
function submitQuiz() {
    clearInterval(timerInterval);
    
    // Calculate results
    let correctAnswers = 0;
    quizQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            correctAnswers++;
        }
    });
    
    const percentageScore = Math.round((correctAnswers / quizQuestions.length) * 100);
    const totalTime = 3600 - timeRemaining;
    const timeTakenMinutes = Math.floor(totalTime / 60);
    const timeTakenSeconds = totalTime % 60;
    
    // Display results
    finalScore.textContent = `${correctAnswers}/${quizQuestions.length}`;
    percentage.textContent = `${percentageScore}%`;
    timeTaken.textContent = `${timeTakenMinutes}:${timeTakenSeconds.toString().padStart(2, '0')}`;
    
    // Hide quiz content and show results
    document.querySelector('.quiz-content').style.display = 'none';
    quizResults.style.display = 'block';
}

// Restart quiz
function restartQuiz() {
    document.querySelector('.quiz-content').style.display = 'block';
    quizResults.style.display = 'none';
    initQuiz();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });
    
    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
    
    // Quiz event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
    if (prevBtn) prevBtn.addEventListener('click', prevQuestion);
    if (submitBtn) submitBtn.addEventListener('click', submitQuiz);
    if (restartBtn) restartBtn.addEventListener('click', restartQuiz);
    
    // Initialize quiz if on quiz section
    if (questionText) {
        initQuiz();
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.feature-card, .content-card, .reference-card').forEach(el => {
        observer.observe(el);
    });
});

// Utility functions
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        quizQuestions,
        initQuiz,
        submitQuiz,
        restartQuiz
    };
}

