// Complete Arabic & English translations grounded in medical_guidelines.md

export const TRANSLATIONS = {
  ar: {
    // Header & Nav
    appTitle: "محاكي الإسعافات الأولية للكسور",
    appSubtitle: "التدريب التفاعلي وتقييم التثبيت الذكي",
    navBasics: "المعلومات العامة",
    navSimulator: "محاكي السيناريوهات",
    navTrainer: "المدرب الذكي بالكاميرا",
    themeToggleDarkLabel: "التبديل إلى الوضع الليلي",
    themeToggleLightLabel: "التبديل إلى الوضع النهاري",

    // Basics Section
    basicsBadge: "القسم التعليمي",
    basicsTitle: "مبادئ الإسعافات الأولية وأساسيات الكسور",
    basicsDesc: "تعرّف على أنواع الكسور، الأعراض التحذيرية، خطوات التثبيت الصحيحة، الممنوعات الطبية، وتقييم ABCDE قبل بدء المحاكاة.",
    startSimulatorCta: "ابدأ المحاكاة التفاعلية",
    startTrainerCta: "جرّب مدرب الكاميرا",
    tabFractures: "أنواع الكسور والأعراض",
    tabSplinting: "التثبيت بالجبيرة وحمالة الذراع",
    tabDonts: "الممنوعات الطبية",
    tabGeneral: "ABCDE والطوارئ الشائعة",

    // Simulator UI
    simBadge: "التدريب العملي",
    simTitle: "محاكي السيناريوهات التفاعلي (4 حالات)",
    simDesc: "اختر الأدوات المناسبة ثم رتّب خطوات الإسعاف بالتسلسل الصحيح. ستتلقى تنبيهاً طبياً فورياً عند ارتكاب أي خطأ.",
    simCompletedLabel: "الحالات المكتملة",
    simTotalScoreLabel: "النتيجة الكلية",
    simResetAll: "إعادة التدريب",
    simCaseLabel: "الحالة",
    simDoneTag: "مكتملة",
    simPendingTag: "قيد التدريب",
    simRedFlagsTitle: "علامات الخطر والملاحظات السريرية:",
    simPhase1Title: "الخطوة 1: اختر الأدوات والمستلزمات المناسبة",
    simPhase1Hint: "اضغط لاختيار جميع الأدوات الصحيحة وتجنّب الأدوات الخاطئة أو الممنوعة طبياً.",
    simVerifyToolsBtn: "تأكيد الأدوات والانتقال لترتيب الخطوات",
    simToolsVerifiedMsg: "أحسنت! جميع الأدوات المناسبة جاهزة. انتقل الآن لترتيب خطوات التدخل.",
    simMissingToolsAlert: "تنبّه: ما زالت هناك أدوات أساسية ناقصة لم تخترها بعد:",
    simTrapToolAlertTitle: "تنبيه طبي فوري — أداة ممنوعة!",
    simPhase2Title: "الخطوة 2: رتّب خطوات الإسعاف بالتسلسل الصحيح",
    simPhase2Hint: "اختر الإجراءات بالترتيب الصحيح من اليمين إلى اليسار (أو انقر بالترتيب الصحيح)، وتجنّب الإجراءات الخاطئة.",
    simAvailableActions: "الإجراءات المتاحة (تشمل خيارات خاطئة)",
    simYourSequence: "تسلسل الإسعاف المعتمد",
    simTrapStepAlertTitle: "تحذير طبي فوري — إجراء خاطئ!",
    simOrderAlertTitle: "تنبّه للترتيب الأولوي!",
    simOrderAlertBody: "هذا الإجراء صحيح طبياً لكنه ليس الخطوة الأولى الآن! راجع الأولويات (أمان المكان ← الاستجابة/الاتصال ← النزيف المهدد للحياة ← الفحص والتثبيت).",
    simStepAddedMsg: "خطوة صحيحة! تم إضافتها للتسلسل.",
    simMistakesLabel: "الأخطاء المسجلة:",
    simCaseScoreLabel: "درجة الحالة:",
    simCompletedBannerTitle: "تم إكمال السيناريو بنجاح!",
    simNextCaseBtn: "الانتقال للحالة التالية",
    simRetryCaseBtn: "إعادة هذه الحالة",
    simViewFinalBtn: "عرض التقرير النهائي",
    simFinalTitle: "النتيجة النهائية لتدريب المحاكاة",
    simFinalSubtitle: "ملخص أدائك عبر الحالات الأربع من منهج الكسور والإصابات:",
    simFinalMasteryHigh: "ممتاز! إتقان متقدم لبروتوكول الكسور والطوارئ.",
    simFinalMasteryMid: "جيد جداً! راجع الأخطاء المسجلة لتثبيت الأولويات الطبية.",
    simFinalMasteryLow: "يُنصح بمراجعة قسم المعلومات العامة وإعادة المحاكاة.",

    // Pose Trainer UI
    trainerBadge: "الذكاء الاصطناعي بالكاميرا",
    trainerTitle: "المدرب الذكي لزاوية تثبيت الذراع (90°)",
    trainerDesc: "يستخدم نموذج MediaPipe Pose Landmarker لقياس زاوية مفصل الكوع مباشرة والتأكد من وضع الساعد في الزاوية المثالية لحمالة الذراع (80°–100°).",
    trainerStartCam: "تشغيل الكاميرا",
    trainerStopCam: "إيقاف الكاميرا",
    trainerArmLabel: "الذراع المستهدفة:",
    armAuto: "تلقائي (الأكثر وضوحاً)",
    armLeft: "الذراع اليسرى",
    armRight: "الذراع اليمنى",
    trainerMirror: "عكس الصورة (مرآة)",
    trainerDemoMode: "وضع المحاكاة بدون كاميرا",
    trainerDemoSliderLabel: "اختبار زاوية الكوع يدوياً:",
    trainerPlaceholder: "اضغط «تشغيل الكاميرا» وابتعد خطوة لتظهر الكتف والكوع والرسغ بوضوح، أو فعّل «وضع المحاكاة بدون كاميرا» للتجربة الفورية.",
    hudAngle: "زاوية الكوع",
    hudTarget: "المدى المثالي",
    hudHold: "ثبات الوضعية",
    trainerRulesTitle: "إرشادات التثبيت السليم أثناء التدريب",
    trainerSafetyTitle: "تنبيه طبي مهم:",
    trainerSafetyBody: "في الواقع العملي، لا تجبر مصاباً على ثني مرفق متصلب أو مشوّه للوصول لزاوية 90°؛ ثبّته في الوضعية التي وُجد عليها.",
    trainerNoWebcam: "المتصفح لا يدعم الوصول للكاميرا أو أن الصفحة لا تعمل عبر بروتوكول آمن (localhost / HTTPS).",
    trainerCamDenied: "تم رفض إذن الكاميرا. يمكنك تفعيل «وضع المحاكاة بدون كاميرا» أو السماح بالكاميرا من إعدادات المتصفح.",
    trainerCamError: "تعذر تشغيل الكاميرا أو تحميل نموذج الذكاء الاصطناعي. تأكد من الاتصال بالإنترنت أو استخدم وضع المحاكاة.",

    coachIdleTitle: "في انتظار التشغيل",
    coachIdleMsg: "شغّل الكاميرا أو وضع المحاكاة لبدء تقييم زاوية تثبيت الذراع.",
    coachIdleSub: "الهدف الطبي: ثني الكوع بزاوية تقارب 90° دون شد أو تحريك قسري إذا كان هناك ألم شديد أو تشوه.",
    coachLoadingTitle: "جارٍ التحضير...",
    coachLoadingMsg: "يتم تحميل نموذج MediaPipe Pose Landmarker وتشغيل الكاميرا...",
    coachLoadingSub: "قد يستغرق التحميل بضع ثوانٍ في المرة الأولى.",
    coachErrorTitle: "تنبيه الكاميرا / النموذج",
    coachErrorSub: "يمكنك تجربة التقييم التفاعلي فوراً بتفعيل «وضع المحاكاة بدون كاميرا».",
    coachLowVisTitle: "الذراع غير واضحة",
    coachLowVisMsg: "اجعل الكتف والكوع والرسغ واضحة تماماً أمام الكاميرا.",
    coachLowVisSub: "قف بزاوية جانبية خفيفة وابتعد خطوة لضمان تتبع النقاط الثلاث بدقة.",
    coachOptimalTitle: "زاوية تثبيت مثالية",
    coachOptimalMsg: "ممتاز! زاوية الكوع مثالية لحمالة الذراع",
    coachOptimalSub: "حافظ على ثبات الذراع لمدة 5 ثوانٍ لإتمام التحقق",
    coachDoneTitle: "اكتمل التحقق بنجاح!",
    coachDoneMsg: "أحسنت! تم تثبيت الذراع بالزاوية الصحيحة",
    coachDoneSub: "لا تنسَ فحص لون ودفء وإحساس الأصابع بعد وضع الحمالة أو الجبيرة.",
    coachAdjustTitle: "تعديل الزاوية مطلوب",
    coachTooOpenMsg: "الذراع ممدودة أكثر من اللازم — اثنِ الكوع قليلاً",
    coachTooOpenSub: "ارفع الساعد برفق نحو الصدر لتقليل الزاوية إلى نطاق 80°–100°.",
    coachTooTightMsg: "الكوع مثني أكثر من اللازم — افتح الزاوية قليلاً",
    coachTooTightSub: "أرخِ الساعد قليلاً للأسفل لتصل إلى زاوية قائمة مريحة (~90°).",

    trainerRules: [
      "اجلس أو قف باستقامة واسند الساعد برفق أمام الصدر بزاوية تقارب 90°.",
      "في الحمالة العريضة: اجعل رأس المنديل المثلث عند المرفق واعقد الطرفين عند تجوّف الرقبة على الجانب السليم.",
      "اترك أطراف الأصابع مكشوفة دائماً لفحص التروية الدموية (اللون والدفء وعودة الدم بالأظافر) والإحساس.",
      "لا تجبر أي مرفق متصلب أو مفصل مخلوع على الانثناء للوصول لزاوية 90°."
    ],

    footerDisclaimer: "أداة تعليمية تدريبية مبنية على محاضرات مقرر الإسعافات الأولية — لا تُغني عن التدريب العملي أو الرعاية الطبية الطارئة (الإسعاف في مصر: 123).",

    // Basics Data
    basicsData: {
      goldenRule: "القاعدة الذهبية: تعامل مع أي اشتباه في وجود كسر على أنه كسر فعلي حتى لو لم تكن متأكداً.",
      fracturesHeading: "أنواع الكسور وإصابات الجهاز العضلي الهيكلي",
      fractureTypes: [
        {
          title: "الكسر المغلق (البسيط)",
          badge: "الجلد سليم",
          badgeType: "primary",
          desc: "انكسار أو شرخ في العظم دون اختراق الجلد، مع احتمال وجود تورم أو كدمات أو تشوه.",
          points: ["إبقاء الطرف ساكناً ودعمه في الوضع الذي وُجد عليه.", "استخدام جبيرة أو حمالة فقط عند التدريب والملاءمة مع فحص التروية قبل وبعد التثبيت."]
        },
        {
          title: "الكسر المفتوح (المضاعف)",
          badge: "طوارئ عاجلة",
          badgeType: "danger",
          desc: "كسر يرافقه جرح مفتوح في الجلد وقد يظهر العظم للعيان، مما يزيد خطر النزيف والعدوى.",
          points: ["السيطرة على النزيف بالضغط حول الجرح بضماد نظيف دون دفع العظم للداخل.", "الاتصال بالإسعاف (123) فوراً وتثبيت الطرف دون تقويمه."]
        },
        {
          title: "الالتواء والشد (Sprain & Strain)",
          badge: "أربطة / عضلات",
          badgeType: "warning",
          desc: "الالتواء إصابة في الأربطة حول المفصل، بينما الشد إصابة في العضلة أو الوتر.",
          points: ["راحة وحماية المفصل/العضلة المصابة.", "كمادة باردة ملفوفة بقماش لفترات قصيرة (ممنوع الثلج مباشرة على الجلد)."]
        },
        {
          title: "الخلع (Dislocation)",
          badge: "ممنوع ردّه",
          badgeType: "danger",
          desc: "خروج العظم من مكانه الطبيعي داخل المفصل مع تشوه واضح وألم شديد وعجز عن الحركة.",
          points: ["ممنوع تماماً محاولة إرجاع المفصل المخلوع إلى مكانه.", "دعم المفصل في الوضعية التي وُجد عليها وطلب رعاية طبية عاجلة."]
        },
        {
          title: "إصابات الرأس والرقبة والعمود الفقري",
          badge: "خطر شوكي",
          badgeType: "danger",
          desc: "تُشتبه بعد السقوط من ارتفاع أو حوادث التصادم أو إصابات الغوص أو الصدمات القوية.",
          points: ["عدم تحريك المصاب إلا لخطر فوري أو أولوية مجرى الهواء وCPR.", "تثبيت الرأس والرقبة يدوياً في خط مستقيم وطلب الإسعاف فوراً."]
        }
      ],
      symptomsHeading: "الأعراض العامة وعلامات الخطر (Red Flags)",
      symptomsList: [
        "ألم موضعي شديد يزداد عند الحركة أو اللمس.",
        "تورم وكدمات وتغيّر لون الجلد حول موضع الإصابة.",
        "تشوه ظاهري أو قِصَر أو زاوية غير طبيعية في الطرف أو المفصل.",
        "عدم القدرة على استخدام الطرف أو تحمّل الوزن.",
        "جرح مفتوح أو ظهور طرف عظم (في الكسور المفتوحة)."
      ],
      redFlagsList: [
        "خدر أو تنميل أو فقدان الإحساس أسفل موضع الكسر.",
        "برودة أو شحوب أو زرقة في الأصابع أو القدم (نقص التروية).",
        "ألم شديد غير محتمل أو تشوه واضح أو عظم ظاهر.",
        "ألم بالرقبة، ضعف بالأطراف، تشوش ذهني، قيء متكرر، أو انخفاض الوعي."
      ],

      splintingHeading: "خطوات التثبيت بالجبيرة وحمالة الذراع",
      splintingNote: "تُستخدم الجبيرة فقط إذا كنت مدرَّباً وكان ذلك مناسباً وآمناً. فحص الدورة الدموية والإحساس قبل التثبيت وبعده إلزامي.",
      splintSteps: [
        "تأمين المكان وارتداء القفازات الطبية وطمأنة المصاب وشرح الخطوات.",
        "في الكسر المفتوح: السيطرة على النزيف حول الجرح بضماد نظيف دون دفع العظم للداخل.",
        "فحص التروية والإحساس قبل التثبيت: دفء الأصابع، اللون/عودة الدم بالأظافر، النبض، والإحساس.",
        "تجهيز جبيرة مبطنة تشمل المفصلين أعلى الكسر وأسفله، وتبطين الفراغات والبروزات العظمية.",
        "تثبيت الطرف في الوضعية التي وُجد عليها دون محاولة تقويمه أو سحبه.",
        "ربط الأربطة العريضة أعلى الكسر وأسفله (ليس فوق موضع الكسر مباشرة) وعقدها على الجانب الخارجي.",
        "إعادة فحص الدورة الدموية والإحساس بعد التثبيت وكل 10–15 دقيقة (أرخِ الأربطة فوراً إذا ظهرت برودة أو تنميل)."
      ],
      slingTitle: "خطوات استخدام حمالة الذراع (Arm Sling)",
      slingSteps: [
        "أجلس المصاب وادعم الساعد مثنياً برفق أمام الصدر (~90°) إذا أمكن دون إجبار.",
        "مرّر المنديل المثلث تحت الذراع بحيث يكون رأس المثلث عند المرفق، وأحد الطرفين فوق الكتف السليم.",
        "ارفع الطرف السفلي أمام الساعد ليلتقي بالطرف الآخر عند تجوّف الرقبة على الجانب السليم (وليس فوق العمود الفقري).",
        "اربط عقدة مربعة مع تبطين تحتها لراحة الرقبة، وثبّت رأس المثلث عند المرفق.",
        "اترك أطراف الأصابع مكشوفة لمراقبة اللون والدفء والإحساس باستمرار."
      ],
      slingDiagramTitle: "مخطط توضيحي لوضع حمالة الذراع وفحص التروية",
      slingDiagramCaptions: {
        elbow: "رأس المثلث عند المرفق (90°)",
        knot: "العقدة على الجانب السليم + تبطين",
        fingers: "الأصابع مكشوفة لفحص التروية"
      },

      dontsHeading: "الممنوعات الطبية التي يجب تجنبها (Medical Don'ts)",
      dontsList: [
        { title: "لا تختبر الكسر بالحركة", body: "لا تطلب من المصاب تحريك الطرف المصاب لإثبات ما إذا كان مكسوراً أم لا." },
        { title: "لا تقوّم طرفاً مشوّهاً", body: "ممنوع سحب الطرف أو محاولة إعادة محاذاة العظام المكسورة خارج المستشفى." },
        { title: "لا تردّ مفصلاً مخلوعاً", body: "لا تحاول إرجاع الخلع لمكانه؛ قد يسبب ذلك إصابة الأعصاب والأوعية الدموية." },
        { title: "لا تدفع العظم البارز", body: "في الكسور المفتوحة، اضغط حول الجرح فقط ولا تدفع العظم للداخل أبداً." },
        { title: "لا تضع الثلج مباشرة على الجلد", body: "استخدم كمادة باردة ملفوفة بقماش لفترات قصيرة لتفادي حروق البرودة." },
        { title: "لا تنزع جسماً مغروزاً", body: "ثبّت الجسم المنغرس في مكانه بالضمادات واضغط حوله دون سحبه." },
        { title: "لا تحرّك مصاب العمود الفقري", body: "امنع الحركة إلا لوجود خطر مباشر أو لأولوية إنعاش القلب ومجرى الهواء." },
        { title: "لا تعطِ طعاماً أو شراباً", body: "يُمنع الأكل والشرب للمصاب بإصابة خطيرة أو فاقد الوعي لاحتمال حاجته لجراحة." },
        { title: "لا تنزع الضمادة المشبعة بالدم", body: "أضف طبقات ضماد جديدة فوق الطبقة الأولى مع استمرار الضغط المباشر." },
        { title: "لا تضع العاصبة على المفصل", body: "تُوضع أعلى الجرح فقط للنزيف المهدد للحياة مع تسجيل الوقت وعدم إرخائها." },
        { title: "لا تنزع الخوذة دون تدريب", body: "لا تنزع الخوذة في حوادث الرأس/الرقبة إلا إذا لزم ذلك لفتح مجرى الهواء وكنت مدرَّباً." },
        { title: "لا تعطِ أدوية عشوائية", body: "تجنب إعطاء أي دواء لست مدرَّباً ومخوّلاً به، ولا تؤخر طلب الإسعاف." }
      ],

      abcdeHeading: "منهجية التقييم الأولي (ABCDE)",
      abcdeItems: [
        { letter: "A", title: "Airway — مجرى الهواء", text: "تأكد من انفتاح المجرى (هل يتكلم؟). لغير المستجيب: افتح المجرى بإمالة الرأس ورفع الذقن، أو دفع الفك عند اشتباه إصابة الرقبة." },
        { letter: "B", title: "Breathing — التنفس", text: "انظر واسمع واشعر خلال ≤10 ثوانٍ. اللهاث المتقطع ليس تنفساً طبيعياً؛ إذا غاب التنفس الطبيعي ابدأ CPR." },
        { letter: "C", title: "Circulation — الدورة الدموية", text: "أوقف النزيف المهدد للحياة فوراً بالضغط المباشر (أو العاصبة عند التدريب). راقب علامات الصدمة (شحوب، برودة، نبض سريع)." },
        { letter: "D", title: "Disability — درجة الوعي", text: "قيّم الوعي بمقياس AVPU: مستيقظ (A)، يستجيب للصوت (V)، للألم (P)، غير مستجيب (U)." },
        { letter: "E", title: "Exposure — الفحص الشامل", text: "ابحث عن كسور أو جروح أو حروق مخفية مع حفظ كرامة المصاب ومنع فقدان الحرارة." }
      ],
      emergencyHeading: "أرقام الطوارئ وبروتوكول الإبلاغ",
      emergencyNumbers: [
        { label: "الإسعاف (مصر - المقرر)", num: "123" },
        { label: "شرطة النجدة", num: "122" },
        { label: "الحماية المدنية / المطافئ", num: "180" },
        { label: "طوارئ الكهرباء / الغاز", num: "121 / 129" },
        { label: "الطوارئ الموحد GSM", num: "112" }
      ],
      kitHeading: "حقيبة الإسعافات الأولية الأساسية (قائمة تفاعلية)",
      kitItems: [
        "قفازات طبية خالية من اللاتكس + حاجز تنفس للـ CPR + معقم يدين",
        "ضمادات شاش معقمة + أربطة ضاغطة وملفوفة + شريط لاصق طبي",
        "محلول ملحي معقم (Saline) لغسل الجروح والعين + مناديل مطهرة",
        "أربطة مثلثة لعمل حمالة الذراع + جبيرة مرنة/مبطنة (SAM Splint)",
        "كمادة تبريد فورية (تُلف بقماش) + ضمادات حروق غير لاصقة / Cling film",
        "مقص طبي غير حاد + ملقط + دبابيس أمان + بطانية حرارية + عاصبة معتمدة",
        "بطاقة أرقام الطوارئ + قلم ومفكرة لتسجيل وقت العاصبة وملاحظات الحالة"
      ],
      commonEmergenciesHeading: "التصرف السريع في الطوارئ الشائعة",
      commonEmergencies: [
        { title: "توقف القلب المفاجئ (CPR & AED)", body: "أمان المكان ← فحص الاستجابة والتنفس (≤10 ث) ← اتصال 123 وطلب AED ← ضغطات منتصف الصدر (5–6 سم، 100–120/دقيقة، ارتداد كامل، نسبة 30:2 للمدرَّب) ← تشغيل AED فور وصوله." },
        { title: "النزيف الشديد والصدمة", body: "ضغط مباشر حازم ومستمر؛ أضف شاشاً فوق المشبع ولا تنزعه؛ عاصبة أعلى الجرح للنزيف الشديد بالأطراف مع تدوين الوقت؛ تدفئة المصاب واستلقاؤه دون طعام أو شراب." },
        { title: "الاختناق لدى البالغين", body: "انسداد خفيف: شجّع السعال. شديد (لا يتكلم/يسعل): 5 ضربات بين لوحي الكتف ثم 5 ضغطات بطنية بالتناوب؛ إذا أغمي عليه ابدأ CPR دون مسح أعمى للفم." },
        { title: "الحروق (حرارية / كيميائية / كهربائية)", body: "الحراري: ماء جارٍ معتدل البرودة 20 دقيقة + تغطية غير لاصقة (ممنوع الثلج/المعجون/الزبدة). الكيميائي: نفض البودرة وغسل وفير (15–20 دقيقة للعين). الكهربائي: اعزل التيار قبل اللمس." },
        { title: "الإغماء (يتنفس طبيعياً دون صدمة)", body: "ضعه في وضعية الإفاقة (Recovery Position) على جانبه لإبقاء مجرى الهواء مفتوحاً وراقب تنفسه لحين وصول الإسعاف." }
      ]
    },

    // 4 Interactive Scenarios (directly from medical_guidelines.md)
    scenarios: [
      {
        id: "closed-forearm",
        shortTitle: "كسر مغلق بالساعد",
        title: "الحالة 1: كسر مغلق في الساعد بساحة الجامعة",
        badge: "كسر مغلق — Closed Fracture",
        vignette: "تعثر طالب أثناء نزوله على درج المبنى وسقط على يده الممدودة. يمسك بساعده الأيمن ويشكو من ألم شديد وتورم واضح وتشوه بسيط في شكل الساعد، والجلد سليم بدون جرح أو نزيف.",
        redFlags: [
          "ألم شديد وتورم وتشوه بسيط في الساعد.",
          "الجلد سليم ولا يوجد نزيف خارجي.",
          "يلزم فحص النبض الطرفي ولون الأصابع والإحساس قبل التثبيت وبعده."
        ],
        tools: [
          { id: "gloves", icon: "🧤", label: "قفازات طبية", required: true },
          { id: "splint", icon: "🩹", label: "جبيرة مبطنة تشمل المفصلين", required: true },
          { id: "sling", icon: "🔺", label: "منديل مثلث (حمالة ذراع)", required: true },
          { id: "bandage", icon: "🧻", label: "أربطة شاش للتثبيت", required: true },
          { id: "painkiller", icon: "💊", label: "مسكن عن طريق الفم وكوب ماء", required: false, trapReason: "ممنوع إعطاء الطعام أو الشراب أو أدوية غير مخوّل بها لمصاب كسر قد يحتاج لتدخل جراحي أو تخدير." },
          { id: "bare-ice", icon: "🧊", label: "ثلج مكشوف مباشرة على الجلد", required: false, trapReason: "ممنوع وضع الثلج مباشرة على الجلد؛ كما أن الأولوية في الكسر هي التثبيت وفحص التروية." }
        ],
        steps: [
          { id: "s1-1", label: "تأمين المكان وارتداء القفازات وطلب الإبقاء على الذراع ساكنة دون حركة.", order: 1 },
          { id: "s1-2", label: "فحص التروية الدموية (الدفء واللون/الأظافر) والإحساس في الأصابع قبل التثبيت.", order: 2 },
          { id: "s1-3", label: "دعم الساعد في الوضعية التي وُجد عليها ووضع الجبيرة المبطنة لتشمل الرسغ والمرفق دون تقويم التشوه.", order: 3 },
          { id: "s1-4", label: "استخدام حمالة الذراع العريضة (دون إجبار) وترك أطراف الأصابع مكشوفة.", order: 4 },
          { id: "s1-5", label: "إعادة فحص الدورة الدموية والإحساس بالأصابع بعد التثبيت وترتيب التقييم الطبي العاجل.", order: 5 }
        ],
        trapSteps: [
          { id: "t1-1", label: "الطلب من الطالب تحريك معصمه وأصابعه بقوة للتأكد من وجود كسر.", errorReason: "ممنوع طبياً! لا تطلب أبداً من المصاب تحريك الجزء المصاب لإثبات ما إذا كان مكسوراً أم لا." },
          { id: "t1-2", label: "سحب الساعد وتقويم التشوه ليصبح مستقيماً قبل وضع الجبيرة.", errorReason: "ممنوع طبياً! لا تحاول تقويم طرف مشوّه أو إعادة محاذاة كسر؛ ادعمه في الوضعية التي وُجد عليها." }
        ],
        summary: "القاعدة: تعامل مع أي اشتباه كسر ككسر فعلي، ادعمه في وضعيته، وافحص الدورة الدموية والإحساس قبل وبعد التثبيت."
      },
      {
        id: "open-tibia",
        shortTitle: "كسر مفتوح بالساق",
        title: "الحالة 2: كسر مفتوح في الساق مع نزيف بورشة الهندسة",
        badge: "كسر مفتوح — Open Fracture",
        vignette: "سقط لوح معدني ثقيل في ورشة الهندسة على ساق طالب (المكان الآن آمن ومعزول كهربائياً). الطالب واعٍ ويتألم بشدة، وهناك جرح مفتوح في أسفل الساق يخرج منه دم غزير مع طرف عظم ظاهر للعيان.",
        redFlags: [
          "نزيف غزير وجرح مفتوح مع عظم ظاهر للعيان.",
          "خطر مرتفع للعدوى والصدمة النزفية (شحوب، برودة، تسارع نبض).",
          "يمنع منعاً باتاً دفع العظم للداخل أو تقويم الساق."
        ],
        tools: [
          { id: "gloves", icon: "🧤", label: "قفازات طبية", required: true },
          { id: "phone123", icon: "📞", label: "الاتصال بالإسعاف (123)", required: true },
          { id: "gauze", icon: "🩹", label: "ضمادات شاش معقمة كثيرة", required: true },
          { id: "blanket", icon: "🧣", label: "بطانية للحفاظ على الحرارة", required: true },
          { id: "belt", icon: "🪢", label: "حزام ضيق فوق الركبة مباشرة", required: false, trapReason: "ممنوع وضع العاصبة فوق مفصل (الركبة)، كما لا يُستخدم حزام مرتجل إلا وفق شروط العاصبة الطبية ولنزيف لا يتوقف بالضغط." },
          { id: "juice", icon: "🧃", label: "عصير لتعويض الدم المفقود", required: false, trapReason: "ممنوع إعطاء الطعام أو الشراب لمصاب بنزيف شديد أو كسر مفتوح لاحتمال احتياجه لتدخل جراحي عاجل." }
        ],
        steps: [
          { id: "s2-1", label: "التأكد من أمان الورشة وارتداء القفازات وتفعيل الإسعاف (123) فوراً.", order: 1 },
          { id: "s2-2", label: "السيطرة على النزيف بالضغط بضمادات معقمة حول العظم البارز دون الضغط على العظم أو دفعه للداخل.", order: 2 },
          { id: "s2-3", label: "إضافة طبقات ضماد جديدة فوق المشبع بالدم دون نزع الطبقة الأولى.", order: 3 },
          { id: "s2-4", label: "دعم وتثبيت الساق في الوضعية التي وُجدت عليها (فحص التروية بالقدم) دون تقويمها.", order: 4 },
          { id: "s2-5", label: "تغطية المصاب لمنع فقدان الحرارة ومراقبة الوعي والتنفس وعلامات الصدمة لحين وصول الإسعاف.", order: 5 }
        ],
        trapSteps: [
          { id: "t2-1", label: "دفع طرف العظم البارز برفق للداخل لتغطيته بالجلد قبل التضميد.", errorReason: "خطأ جسيم! لا تدفع العظم البارز للداخل أبداً لأن ذلك ينقل التلوث لعمق الأنسجة ويفاقم تمزق الأوعية والأعصاب." },
          { id: "t2-2", label: "غسل العظم والجرح بالماء لمدة 10 دقائق قبل إيقاف النزيف وطلب الإسعاف.", errorReason: "خطأ خطير! الأولوية في النزيف الغزير هي طلب الإسعاف وإيقاف النزيف فوراً، وليس إضاعة الوقت في الغسل." }
        ],
        summary: "في الكسر المفتوح: أمان + 123 ← أوقف النزيف حول الجرح دون دفع العظم للداخل ← ثبّت في الوضع الحالي ← راقب الصدمة."
      },
      {
        id: "sprain-dislocation",
        shortTitle: "خلع كتف والتواء كاحل",
        title: "الحالة 3: إصابة كتف وكاحل بالملعب (خلع والتواء)",
        badge: "خلع والتواء — Dislocation & Sprain",
        vignette: "أثناء مباراة جامعية، سقط لاعب على كتفه الأيمن فظهر تشوه واضح بالكتف مع ألم شديد وعجز عن تحريكه (اشتباه خلع). وزميله التوى كاحله بتورم خفيف دون تشوه أو تنميل.",
        redFlags: [
          "اللاعب الأول: تشوه واضح بالكتف وعجز عن الحركة (اشتباه خلع).",
          "اللاعب الثاني: التواء كاحل يُقيَّم لاستبعاد الكسر (العجز عن تحميل الوزن أو التنميل).",
          "ممنوع رد المفصل المخلوع أو وضع الثلج مباشرة على الجلد."
        ],
        tools: [
          { id: "padding", icon: "🛏️", label: "وسائد/لفائف لتثبيت الكتف في وضعه", required: true },
          { id: "wrapped-cold", icon: "❄️", label: "كمادة باردة ملفوفة بقماش للكاحل", required: true },
          { id: "bandage-sling", icon: "🔺", label: "أربطة عريضة لدعم الذراع المخلوعة دون شد", required: true },
          { id: "bare-ice-3", icon: "🧊", label: "مكعبات ثلج مباشرة على جلد الكاحل", required: false, trapReason: "ممنوع وضع الثلج مباشرة على الجلد (يسبب تلف الأنسجة)؛ يجب لفه بقطعة قماش واستخدامه لفترات قصيرة." },
          { id: "hot-cream", icon: "🧴", label: "مرهم حار للتدليك الفوري", required: false, trapReason: "التدليك أو الحرارة في المرحلة الحادة للالتواء يزيدان التورم والنزيف الموضعي." }
        ],
        steps: [
          { id: "s3-1", label: "تأمين الملعب وفحص تروية وإحساس اليد اليمنى للاعب المصاب بالكتف.", order: 1 },
          { id: "s3-2", label: "دعم الكتف والذراع بالوسائد والأربطة في الوضعية المريحة التي وُجدا عليها دون رد الخلع أو ثني قسري.", order: 2 },
          { id: "s3-3", label: "إراحة كاحل اللاعب الثاني وحمايته ووضع الكمادة الباردة الملفوفة بقماش لفترات قصيرة.", order: 3 },
          { id: "s3-4", label: "طلب رعاية طبية عاجلة لخلع الكتف، وإحالة الكاحل إذا ظهر عجز عن تحمل الوزن أو تنميل أو تشوه.", order: 4 }
        ],
        trapSteps: [
          { id: "t3-1", label: "سحب ذراع اللاعب الأول بقوة لإرجاع مفصل الكتف لمكانه في الملعب.", errorReason: "ممنوع طبياً! لا تحاول أبداً إرجاع مفصل مخلوع لمكانه؛ هذا الإجراء قد يمزق الأعصاب والأوعية الدموية." },
          { id: "t3-2", label: "إجبار الذراع المصابة بالكتف على الانثناء بقوة داخل حمالة ضيقة.", errorReason: "خطأ طبي! لا تجبر مفصلاً متيبساً أو مخلوعاً على الثني؛ ادعمه في الوضعية التي وُجد عليها." }
        ],
        summary: "الخلع لا يُردّ بل يُدعم كما وُجد ويُحال للطوارئ، والالتواء يُبرَّد بكمادة ملفوفة مع مراقبة علامات الكسر."
      },
      {
        id: "spinal-trauma",
        shortTitle: "اشتباه عمود فقري",
        title: "الحالة 4: سقوط من ارتفاع مع اشتباه إصابة الرقبة والعمود الفقري",
        badge: "إصابة عمود فقري — Spinal Precautions",
        vignette: "سقط عامل من سلم بارتفاع 3 أمتار داخل المبنى (الموقع آمن). هو مستلقٍ واعٍ لكنه مشوش قليلاً، يشكو من ألم في الرقبة وخدر بالساقين، مع تورم وتشوه في الفخذ الأيمن.",
        redFlags: [
          "آلية سقوط من ارتفاع + ألم بالرقبة + خدر بالساقين + تشوش ذهني.",
          "تشوه بالفخذ الأيمن مع احتمالية نزيف داخلي/صدمة.",
          "قاعدة أساسية: لا تنقل المصاب دون ضرورة، وأولوية مجرى الهواء/CPR إن تدهور التنفس."
        ],
        tools: [
          { id: "phone123-4", icon: "📞", label: "الاتصال الفوري بالإسعاف (123)", required: true },
          { id: "gloves-4", icon: "🧤", label: "قفازات طبية", required: true },
          { id: "blanket-4", icon: "🧣", label: "غطاء/بطانية لمنع فقدان الحرارة", required: true },
          { id: "wheelchair", icon: "♿", label: "كرسي متحرك لنقله للعيادة", required: false, trapReason: "ممنوع تماماً نقل أو إجلاس مصاب يُشتبه بإصابته في الرقبة أو العمود الفقري لأن ذلك قد يسبب شللاً دائماً." },
          { id: "water-4", icon: "🥤", label: "زجاجة ماء لتهدئته", required: false, trapReason: "ممنوع إعطاء الطعام أو الشراب لمصاب بصدمة كبيرة أو اشتباه إصابة عمود فقري وكسر فخذ." }
        ],
        steps: [
          { id: "s4-1", label: "التأكد من أمان الموقع وإبقاء المصاب ساكناً تماماً ومنعه من تحريك رأسه أو الالتفات.", order: 1 },
          { id: "s4-2", label: "الاتصال بالإسعاف (123) فوراً وشرح السقوط من ارتفاع وأعراض الرقبة والخدر.", order: 2 },
          { id: "s4-3", label: "تطبيق التثبيت اليدوي المستقيم للرأس والرقبة (Manual In-Line Stabilization) دون شد.", order: 3 },
          { id: "s4-4", label: "إجراء تقييم ABCDE ومراقبة الوعي (AVPU) والتنفس باستمرار مع عدم تحريك الفخذ المكسور.", order: 4 },
          { id: "s4-5", label: "تغطية المصاب لمنع فقدان الحرارة لحين وصول فريق الإسعاف واللوح الشوكي.", order: 5 }
        ],
        trapSteps: [
          { id: "t4-1", label: "إجلاس المصاب ورفع فخذه لتركيب جبيرة قبل وصول الإسعاف.", errorReason: "خطأ خطير! إجلاس المصاب أو تحريكه مع ألم الرقبة والخدر يهدد الحبل الشوكي؛ أبقِه ساكناً تماماً." },
          { id: "t4-2", label: "نزع خوذة الأمان بسرعة إذا كان يرتديها وهو يتنفس طبيعياً.", errorReason: "ممنوع! لا تنزع الخوذة إلا إذا كانت تعيق مجرى الهواء أو الـ CPR وكنت مدرَّباً على ذلك." }
        ],
        summary: "عند اشتباه إصابة العمود الفقري: لا تحرك المصاب، ثبّت الرأس يدوياً، اطلب 123، وراقب ABCDE (وتتقدم أولوية مجرى الهواء/CPR عند توقف التنفس)."
      }
    ]
  },

  en: {
    // Header & Nav
    appTitle: "Fracture & First Aid Simulator",
    appSubtitle: "Interactive Training & Smart Immobilization Coach",
    navBasics: "First Aid Basics",
    navSimulator: "Interactive Simulator",
    navTrainer: "AI Pose Trainer",
    themeToggleDarkLabel: "Switch to Dark Mode",
    themeToggleLightLabel: "Switch to Light Mode",

    // Basics Section
    basicsBadge: "Learning Module",
    basicsTitle: "First Aid Principles & Fracture Essentials",
    basicsDesc: "Review fracture types, red-flag symptoms, splinting and arm-sling steps, medical don'ts, and ABCDE assessment before training.",
    startSimulatorCta: "Start Interactive Simulator",
    startTrainerCta: "Try AI Camera Trainer",
    tabFractures: "Fracture Types & Signs",
    tabSplinting: "Splinting & Arm Sling",
    tabDonts: "Medical Don'ts",
    tabGeneral: "ABCDE & Common Emergencies",

    // Simulator UI
    simBadge: "Hands-On Practice",
    simTitle: "Interactive Scenario Simulator (4 Cases)",
    simDesc: "Select the proper tools, then sequence first-aid actions in order. Any medical mistake triggers an immediate safety alert.",
    simCompletedLabel: "Completed Cases",
    simTotalScoreLabel: "Overall Score",
    simResetAll: "Reset Training",
    simCaseLabel: "Case",
    simDoneTag: "Completed",
    simPendingTag: "Pending",
    simRedFlagsTitle: "Clinical Red Flags & Assessment Notes:",
    simPhase1Title: "Step 1: Select Appropriate First-Aid Tools",
    simPhase1Hint: "Click to select all required tools and avoid medically unsafe or inappropriate items.",
    simVerifyToolsBtn: "Verify Tools & Unlock Step Sequencing",
    simToolsVerifiedMsg: "Great job! All required tools are ready. Now sequence the intervention steps below.",
    simMissingToolsAlert: "Note: Essential required tools are still missing:",
    simTrapToolAlertTitle: "Immediate Medical Alert — Forbidden Tool!",
    simPhase2Title: "Step 2: Sequence First-Aid Actions in Order",
    simPhase2Hint: "Click actions in exact priority order to build your timeline, and avoid dangerous trap actions.",
    simAvailableActions: "Available Actions (Includes Traps)",
    simYourSequence: "Your Intervention Sequence",
    simTrapStepAlertTitle: "Immediate Medical Alert — Unsafe Action!",
    simOrderAlertTitle: "Priority Order Alert!",
    simOrderAlertBody: "This action is medically valid, but it is NOT the right step next! Check priorities (Scene Safety → Call/Response → Life-Threatening Bleeding → Assessment & Immobilization).",
    simStepAddedMsg: "Correct step! Added to your sequence.",
    simMistakesLabel: "Mistakes:",
    simCaseScoreLabel: "Case Score:",
    simCompletedBannerTitle: "Scenario Completed Successfully!",
    simNextCaseBtn: "Next Scenario",
    simRetryCaseBtn: "Retry This Case",
    simViewFinalBtn: "View Final Score Report",
    simFinalTitle: "Final Simulation Assessment",
    simFinalSubtitle: "Your performance summary across the 4 Fracture & Injury scenarios:",
    simFinalMasteryHigh: "Excellent! Strong mastery of fracture and emergency priorities.",
    simFinalMasteryMid: "Very Good! Review flagged mistakes to sharpen priority order.",
    simFinalMasteryLow: "Recommended: Review First Aid Basics and retry the scenarios.",

    // Pose Trainer UI
    trainerBadge: "Camera AI Coaching",
    trainerTitle: "AI Pose Trainer — 90° Arm Immobilization",
    trainerDesc: "Uses MediaPipe Pose Landmarker in your browser to measure elbow flexion in real time and guide the forearm into the ideal 80°–100° arm-sling angle.",
    trainerStartCam: "Start Camera",
    trainerStopCam: "Stop Camera",
    trainerArmLabel: "Target Arm:",
    armAuto: "Auto (Most Visible)",
    armLeft: "Left Arm",
    armRight: "Right Arm",
    trainerMirror: "Mirror Video",
    trainerDemoMode: "No-Camera Simulation Mode",
    trainerDemoSliderLabel: "Test Elbow Angle Manually:",
    trainerPlaceholder: "Click \"Start Camera\" and step back so shoulder, elbow, and wrist are visible — or enable \"No-Camera Simulation Mode\" to test immediately.",
    hudAngle: "Elbow Angle",
    hudTarget: "Target Zone",
    hudHold: "Posture Hold",
    trainerRulesTitle: "Safe Immobilization Checklist",
    trainerSafetyTitle: "Important Medical Warning:",
    trainerSafetyBody: "In real trauma, NEVER force a stiff or deformed elbow to bend to 90°; support and immobilize it in the position found.",
    trainerNoWebcam: "Browser camera API unavailable or insecure context (requires localhost or HTTPS).",
    trainerCamDenied: "Camera permission denied. Enable \"No-Camera Simulation Mode\" or allow webcam access in browser settings.",
    trainerCamError: "Could not start camera or load AI model. Check network connectivity or use Simulation Mode.",

    coachIdleTitle: "Ready to Start",
    coachIdleMsg: "Start the camera or enable Simulation Mode to evaluate your arm immobilization angle.",
    coachIdleSub: "Clinical goal: flex the elbow near 90° without forcing a painful or deformed joint.",
    coachLoadingTitle: "Loading...",
    coachLoadingMsg: "Initializing MediaPipe Pose Landmarker and camera stream...",
    coachLoadingSub: "First load may take a few seconds.",
    coachErrorTitle: "Camera / Model Notice",
    coachErrorSub: "You can test the angle engine immediately using \"No-Camera Simulation Mode\".",
    coachLowVisTitle: "Arm Not Fully Visible",
    coachLowVisMsg: "Keep shoulder, elbow, and wrist clearly inside the camera frame.",
    coachLowVisSub: "Step back slightly or angle sideways so all three landmarks track smoothly.",
    coachOptimalTitle: "Optimal Angle",
    coachOptimalMsg: "Great! Elbow is in the ideal arm-sling zone",
    coachOptimalSub: "Hold steady for 5 seconds to complete posture check",
    coachDoneTitle: "Posture Verified!",
    coachDoneMsg: "Well done! Proper ~90° immobilization achieved",
    coachDoneSub: "Always remember to check finger color, warmth, and sensation before and after slinging.",
    coachAdjustTitle: "Adjustment Needed",
    coachTooOpenMsg: "Arm is too straight — bend the elbow a bit more",
    coachTooOpenSub: "Gently raise the forearm toward the chest until you reach 80°–100°.",
    coachTooTightMsg: "Elbow is bent too tightly — open the angle slightly",
    coachTooTightSub: "Lower the forearm slightly to reach a comfortable ~90° right angle.",

    trainerRules: [
      "Sit or stand upright and support the forearm gently across the chest at ~90°.",
      "For a broad arm sling: place the triangular bandage apex at the elbow and tie on the uninjured side of the neck.",
      "Always leave fingertips visible to monitor circulation (color, warmth, capillary refill) and sensation.",
      "Never force a stiff, painful, or deformed elbow to bend to 90°."
    ],

    footerDisclaimer: "Educational training simulator based on First Aid course lectures — does not replace hands-on training or emergency medical care (Egypt EMS: 123).",

    // Basics Data
    basicsData: {
      goldenRule: "Golden Rule: Treat a suspected fracture as a fracture even if you are uncertain.",
      fracturesHeading: "Types of Fractures & Musculoskeletal Injuries",
      fractureTypes: [
        {
          title: "Closed (Simple) Fracture",
          badge: "Skin Intact",
          badgeType: "primary",
          desc: "A bone break or crack without breaking the overlying skin; swelling, bruising, or deformity may be present.",
          points: ["Keep the limb still and support it in the position found.", "Use a splint/sling only if trained and appropriate; check circulation before and after."]
        },
        {
          title: "Open (Compound) Fracture",
          badge: "Urgent Emergency",
          badgeType: "danger",
          desc: "A fracture with an open skin wound; bone may be visible, carrying high risk of bleeding and infection.",
          points: ["Control bleeding around the wound with clean dressings without pushing bone back inside.", "Call EMS (123) immediately and support the limb without straightening."]
        },
        {
          title: "Sprain & Strain",
          badge: "Ligaments / Muscles",
          badgeType: "warning",
          desc: "Sprain = ligament injury at a joint; Strain = muscle or tendon injury.",
          points: ["Rest and protect the injured area.", "Use a wrapped cold pack for short intervals (never apply bare ice directly on skin)."]
        },
        {
          title: "Dislocation",
          badge: "Never Reduce",
          badgeType: "danger",
          desc: "Bone displaced out of its normal joint position, causing obvious deformity, severe pain, and immobility.",
          points: ["NEVER attempt to put a dislocated joint back into place.", "Support the joint in the position found and seek urgent medical care."]
        },
        {
          title: "Head, Neck & Spinal Injuries",
          badge: "Spinal Precaution",
          badgeType: "danger",
          desc: "Suspect after falls from height, collisions, diving injuries, or major impacts.",
          points: ["Avoid unnecessary movement unless immediate danger or airway/CPR takes priority.", "Provide manual in-line head/neck stabilization and call EMS immediately."]
        }
      ],
      symptomsHeading: "General Signs & Urgent Red Flags",
      symptomsList: [
        "Localized pain that worsens with movement or pressure.",
        "Swelling, bruising, and discoloration around the injury.",
        "Visible deformity, shortening, or abnormal limb/joint angle.",
        "Inability to use the limb or bear weight.",
        "Open wound or visible bone (in open fractures)."
      ],
      redFlagsList: [
        "Numbness, tingling, or loss of sensation below the injury.",
        "Cold, pale, or bluish fingers/toes (impaired circulation).",
        "Severe uncontrollable pain, obvious deformity, or exposed bone.",
        "Neck pain, limb weakness, confusion, repeated vomiting, or reduced consciousness."
      ],

      splintingHeading: "Splinting & Arm Sling Steps",
      splintingNote: "Use a splint only if trained and appropriate. Checking circulation and sensation before and after splinting is mandatory.",
      splintSteps: [
        "Ensure scene safety, wear disposable gloves, reassure the casualty, and explain your actions.",
        "For an open fracture: control bleeding around the wound with sterile gauze without pushing bone inside.",
        "Pre-splint check: inspect distal warmth, nailbed color/capillary refill, pulse, and sensation.",
        "Prepare a padded splint spanning the joints above and below the fracture; pad natural hollows.",
        "Support and immobilize the limb in the position found without straightening or realigning.",
        "Tie wide bandages above and below the fracture site (never directly over the break) with knots on the outer side.",
        "Recheck circulation and sensation immediately after splinting and every 10–15 min (loosen ties if pale, cold, or numb)."
      ],
      slingTitle: "Arm Sling Application Steps",
      slingSteps: [
        "Seat the casualty and gently support the forearm bent comfortably across the chest (~90°) if possible without forcing.",
        "Slide the triangular bandage under the injured arm with the apex at the elbow and the upper end over the uninjured shoulder.",
        "Bring the lower end up over the forearm to meet the other end in the hollow above the collarbone on the uninjured side (away from the spine).",
        "Tie a reef knot with soft padding beneath it, and neatly fold/pin the apex at the elbow.",
        "Leave fingertips exposed to continuously monitor color, warmth, and sensation."
      ],
      slingDiagramTitle: "Arm Sling & Circulation Check Diagram",
      slingDiagramCaptions: {
        elbow: "Bandage apex at elbow (90°)",
        knot: "Knot on uninjured side + padding",
        fingers: "Fingers exposed for circulation check"
      },

      dontsHeading: "Medical Don'ts (Actions to Avoid)",
      dontsList: [
        { title: "Do NOT test movement", body: "Never ask the casualty to move the injured part to prove whether it is broken." },
        { title: "Do NOT straighten deformities", body: "Never pull a deformed limb or attempt to realign a fracture." },
        { title: "Do NOT reduce dislocations", body: "Never attempt to push a dislocated joint back into place — risk of nerve/vessel injury." },
        { title: "Do NOT push bone inside", body: "In open fractures, control bleeding around the wound without pushing exposed bone back in." },
        { title: "Do NOT put bare ice on skin", body: "Always wrap cold packs in cloth and apply for short intervals only." },
        { title: "Do NOT remove embedded objects", body: "Stabilize impaled objects in place with dressings and apply pressure around them." },
        { title: "Do NOT move spinal casualties", body: "Avoid moving suspected head/neck/spine injuries unless immediate danger or CPR requires it." },
        { title: "Do NOT give food or drink", body: "Withhold food and fluids from seriously injured or unconscious casualties." },
        { title: "Do NOT lift soaked dressings", body: "Leave the original dressing in place and add fresh layers on top while keeping pressure." },
        { title: "Do NOT place tourniquets on joints", body: "Apply above the wound only for life-threatening limb bleeding, note time, and never loosen." },
        { title: "Do NOT remove helmets untrained", body: "Leave helmets on unless trained and strictly required for airway or CPR care." },
        { title: "Do NOT give unauthorized meds", body: "Never give medications you are not trained to administer, and never delay calling EMS." }
      ],

      abcdeHeading: "ABCDE Initial Assessment Approach",
      abcdeItems: [
        { letter: "A", title: "Airway", text: "Check patency (can they speak?). If unresponsive, open via head-tilt–chin-lift, or jaw thrust with manual stabilization if neck trauma is suspected." },
        { letter: "B", title: "Breathing", text: "Look, listen, and feel for ≤10 sec. Gasping is NOT normal breathing; if absent/abnormal, call EMS and start CPR." },
        { letter: "C", title: "Circulation", text: "Stop life-threatening bleeding immediately via direct pressure (or tourniquet when trained). Watch for shock signs." },
        { letter: "D", title: "Disability", text: "Assess consciousness with AVPU: Alert (A), Voice (V), Pain (P), Unresponsive (U)." },
        { letter: "E", title: "Exposure", text: "Check for hidden injuries (burns, wounds, deformities) while protecting dignity and preventing heat loss." }
      ],
      emergencyHeading: "Emergency Numbers & Dispatch Protocol",
      emergencyNumbers: [
        { label: "Ambulance (Egypt - Course)", num: "123" },
        { label: "Emergency Police", num: "122" },
        { label: "Fire & Civil Protection", num: "180" },
        { label: "Electricity / Gas", num: "121 / 129" },
        { label: "Unified GSM Emergency", num: "112" }
      ],
      kitHeading: "Essential First Aid Kit (Interactive Checklist)",
      kitItems: [
        "Latex-free disposable gloves + CPR pocket mask + hand sanitizer",
        "Sterile gauze pads + elastic & roller bandages + medical tape",
        "Sterile saline solution (wounds/eyes) + antiseptic wipes",
        "Triangular bandages (arm slings) + moldable padded splint (SAM splint)",
        "Instant cold pack (wrap in cloth) + non-fluffy burn dressings / cling film",
        "Blunt trauma shears + tweezers + safety pins + thermal foil blanket + tourniquet",
        "Emergency numbers card + pen & notepad to record tourniquet time"
      ],
      commonEmergenciesHeading: "Rapid Response in Common Emergencies",
      commonEmergencies: [
        { title: "Cardiac Arrest (CPR & AED)", body: "Scene safety → check response & breathing (≤10s) → call 123 & get AED → compress center of chest (5–6 cm, 100–120/min, full recoil, 30:2 if trained) → use AED as soon as it arrives." },
        { title: "Severe Bleeding & Shock", body: "Firm continuous direct pressure; add layers on top if soaked; tourniquet above wound for uncontrolled limb hemorrhage & note time; keep warm, lie down, no food/drink." },
        { title: "Adult Choking", body: "Mild: encourage effective cough. Severe (cannot speak/cough): alternate 5 back blows & 5 abdominal thrusts; if unresponsive, start CPR and never do a blind finger sweep." },
        { title: "Burns (Thermal / Chemical / Electrical)", body: "Thermal: cool running water 20 min + non-fluffy cover (NO ice/butter/toothpaste). Chemical: brush dry powder & irrigate copiously (15–20 min for eye). Electrical: isolate power BEFORE touching." },
        { title: "Fainting (Breathing Normally, No Major Trauma)", body: "Place in the Recovery Position on their side to keep the airway open and monitor breathing continuously until EMS arrives." }
      ]
    },

    // 4 Interactive Scenarios
    scenarios: [
      {
        id: "closed-forearm",
        shortTitle: "Closed Forearm Fracture",
        title: "Case 1: Closed Forearm Fracture in the University Courtyard",
        badge: "Closed Fracture",
        vignette: "A student trips on campus stairs and falls onto an outstretched hand. He cradles his right forearm with severe pain, noticeable swelling, and mild deformity; skin is intact with no open wound.",
        redFlags: [
          "Severe pain, swelling, and mild forearm deformity.",
          "Intact skin with no external bleeding.",
          "Must check distal pulse, nailbed color, and finger sensation before and after splinting."
        ],
        tools: [
          { id: "gloves", icon: "🧤", label: "Disposable Gloves", required: true },
          { id: "splint", icon: "🩹", label: "Padded Splint (spanning 2 joints)", required: true },
          { id: "sling", icon: "🔺", label: "Triangular Bandage (Arm Sling)", required: true },
          { id: "bandage", icon: "🧻", label: "Conforming Securing Bandages", required: true },
          { id: "painkiller", icon: "💊", label: "Oral Painkiller & Water", required: false, trapReason: "Do NOT give food, water, or unauthorized medications to a fracture casualty who may require urgent surgical care." },
          { id: "bare-ice", icon: "🧊", label: "Bare Ice Directly on Skin", required: false, trapReason: "Never apply ice directly on skin; moreover, the priority for a suspected fracture is immobilization and circulation checks." }
        ],
        steps: [
          { id: "s1-1", label: "Ensure scene safety, put on gloves, and instruct him to keep the arm still.", order: 1 },
          { id: "s1-2", label: "Check finger circulation (warmth, color/capillary refill) and sensation before splinting.", order: 2 },
          { id: "s1-3", label: "Support the forearm in the position found and apply a padded splint spanning wrist and elbow without straightening.", order: 3 },
          { id: "s1-4", label: "Apply a broad arm sling gently (without forcing) leaving fingertips exposed.", order: 4 },
          { id: "s1-5", label: "Recheck distal circulation and sensation after splinting and arrange urgent medical assessment.", order: 5 }
        ],
        trapSteps: [
          { id: "t1-1", label: "Ask the student to forcefully move his wrist and fingers to prove if it is broken.", errorReason: "Medically forbidden! Never ask a casualty to move an injured part to prove whether it is broken." },
          { id: "t1-2", label: "Pull and straighten the mild deformity before applying the splint.", errorReason: "Medically forbidden! Never straighten a deformed limb or attempt to realign a fracture." }
        ],
        summary: "Treat any suspected fracture as a fracture, support in the position found, and check circulation and sensation before and after splinting."
      },
      {
        id: "open-tibia",
        shortTitle: "Open Tibia Fracture",
        title: "Case 2: Open Tibia Fracture with Bleeding in Workshop",
        badge: "Open Fracture",
        vignette: "A heavy metal plate falls onto a student's lower leg in an engineering workshop (scene is now safe and power isolated). The student is conscious in severe pain, with heavy bleeding and a visible bone end.",
        redFlags: [
          "Heavy bleeding with an open wound and visible bone.",
          "High risk of infection and hypovolemic shock (pale/clammy skin, rapid pulse).",
          "Strictly forbidden to push bone back inside or straighten the leg."
        ],
        tools: [
          { id: "gloves", icon: "🧤", label: "Disposable Gloves", required: true },
          { id: "phone123", icon: "📞", label: "Call EMS (123)", required: true },
          { id: "gauze", icon: "🩹", label: "Sterile Gauze Dressings", required: true },
          { id: "blanket", icon: "🧣", label: "Blanket for Warmth / Shock", required: true },
          { id: "belt", icon: "🪢", label: "Tight Belt Directly Over Knee", required: false, trapReason: "Never place a tourniquet over a joint (knee), and improvised belts are unsafe unless trained protocols apply." },
          { id: "juice", icon: "🧃", label: "Juice to Replace Lost Blood", required: false, trapReason: "Never give food or drink to a casualty with severe bleeding or an open fracture." }
        ],
        steps: [
          { id: "s2-1", label: "Confirm workshop safety, wear gloves, and call EMS (123) immediately.", order: 1 },
          { id: "s2-2", label: "Control bleeding with clean gauze pressed AROUND the exposed bone without pushing bone inside.", order: 2 },
          { id: "s2-3", label: "If blood soaks through, add fresh dressings on top without removing the first layer.", order: 3 },
          { id: "s2-4", label: "Support and pad the leg in the position found (check foot circulation) without straightening.", order: 4 },
          { id: "s2-5", label: "Keep the casualty warm and monitor consciousness, breathing, and shock signs until EMS arrives.", order: 5 }
        ],
        trapSteps: [
          { id: "t2-1", label: "Gently push the exposed bone back inside under the skin before bandaging.", errorReason: "Critical error! Never push exposed bone back inside — it drives contamination deep into tissue and worsens vascular/nerve injury." },
          { id: "t2-2", label: "Wash the bone and wound with tap water for 10 minutes before stopping bleeding.", errorReason: "Dangerous delay! In heavy bleeding, immediate EMS activation and direct bleeding control come first." }
        ],
        summary: "Open fracture protocol: Safety + 123 → control bleeding around wound without pushing bone in → support as found → treat for shock."
      },
      {
        id: "sprain-dislocation",
        shortTitle: "Shoulder Dislocation & Sprain",
        title: "Case 3: Sports Injury — Dislocated Shoulder & Ankle Sprain",
        badge: "Dislocation & Sprain",
        vignette: "During a campus football match, Player 1 falls onto his right shoulder showing obvious deformity and inability to move it (suspected dislocation). Player 2 twists his ankle with mild swelling, no deformity, and no numbness.",
        redFlags: [
          "Player 1: Obvious shoulder deformity and immobility (suspected dislocation).",
          "Player 2: Ankle sprain — assess for inability to bear weight or numbness.",
          "Strictly forbidden to reduce a dislocation or apply bare ice directly to skin."
        ],
        tools: [
          { id: "padding", icon: "🛏️", label: "Padding / Cushions for Shoulder", required: true },
          { id: "wrapped-cold", icon: "❄️", label: "Cloth-Wrapped Cold Pack", required: true },
          { id: "bandage-sling", icon: "🔺", label: "Wide Supporting Bandages", required: true },
          { id: "bare-ice-3", icon: "🧊", label: "Bare Ice Directly on Ankle Skin", required: false, trapReason: "Never apply ice directly on skin; wrap the cold pack in cloth and apply for short intervals only." },
          { id: "hot-cream", icon: "🧴", label: "Hot Ointment & Deep Massage", required: false, trapReason: "Heat and massage in acute sprains worsen swelling and local bleeding." }
        ],
        steps: [
          { id: "s3-1", label: "Ensure field safety and check right-hand circulation and sensation for Player 1.", order: 1 },
          { id: "s3-2", label: "Support Player 1's shoulder/arm with padding and gentle bandages in the position found without reducing.", order: 2 },
          { id: "s3-3", label: "Rest and protect Player 2's ankle and apply a cloth-wrapped cold pack for short intervals.", order: 3 },
          { id: "s3-4", label: "Arrange urgent care for Player 1's dislocation, and refer Player 2 if unable to bear weight, numb, or deformed.", order: 4 }
        ],
        trapSteps: [
          { id: "t3-1", label: "Pull Player 1's arm firmly to pop the dislocated shoulder back into place on the field.", errorReason: "Medically forbidden! Never attempt to put a dislocated joint back into place; it can damage nerves and blood vessels." },
          { id: "t3-2", label: "Force Player 1's stiff arm to bend tightly into a narrow high sling.", errorReason: "Unsafe! Never force a stiff or dislocated joint to bend; pad and support it in the position found." }
        ],
        summary: "Never reduce a dislocation — support as found and seek urgent care. For sprains, rest, protect, and use a wrapped cold pack."
      },
      {
        id: "spinal-trauma",
        shortTitle: "Suspected Spinal Injury",
        title: "Case 4: Fall from Height with Suspected Neck/Spinal Injury",
        badge: "Spinal Precautions",
        vignette: "A worker falls from a 3-meter ladder inside a college building (scene is safe). He is lying flat, conscious but slightly confused, complaining of neck pain and leg numbness, with right thigh deformity.",
        redFlags: [
          "Fall from height + neck pain + leg numbness + mild confusion.",
          "Right thigh deformity (possible internal blood loss/shock).",
          "Rule: Do NOT move unnecessarily; airway/CPR needs take priority if breathing fails."
        ],
        tools: [
          { id: "phone123-4", icon: "📞", label: "Immediate EMS Call (123)", required: true },
          { id: "gloves-4", icon: "🧤", label: "Disposable Gloves", required: true },
          { id: "blanket-4", icon: "🧣", label: "Blanket to Prevent Heat Loss", required: true },
          { id: "wheelchair", icon: "♿", label: "Wheelchair to Move to Clinic", required: false, trapReason: "Strictly forbidden! Moving or sitting up a suspected neck/spinal injury risks permanent spinal cord damage." },
          { id: "water-4", icon: "🥤", label: "Bottle of Water to Calm Him", required: false, trapReason: "Never give food or drink to a casualty with major trauma or suspected spinal/femur injury." }
        ],
        steps: [
          { id: "s4-1", label: "Confirm scene safety and keep the casualty completely still, instructing him not to turn his head.", order: 1 },
          { id: "s4-2", label: "Call EMS (123) immediately and report fall from height, neck pain, and leg numbness.", order: 2 },
          { id: "s4-3", label: "Provide gentle manual in-line stabilization of the head and neck without pulling.", order: 3 },
          { id: "s4-4", label: "Monitor ABCDE, consciousness (AVPU), and breathing continuously without moving the deformed thigh.", order: 4 },
          { id: "s4-5", label: "Cover the casualty to prevent heat loss while awaiting EMS and spinal immobilization board.", order: 5 }
        ],
        trapSteps: [
          { id: "t4-1", label: "Help him sit up and lift the deformed thigh to apply a splint before EMS arrives.", errorReason: "Critical hazard! Sitting up or moving a casualty with neck pain and leg numbness risks severe spinal cord injury." },
          { id: "t4-2", label: "Quickly pull off his safety helmet even though he is breathing normally.", errorReason: "Forbidden! Do not remove a helmet unless trained and strictly needed for airway or CPR management." }
        ],
        summary: "Suspected spinal trauma: keep casualty still, stabilize head/neck manually, call 123, prevent heat loss, and continuously monitor ABCDE."
      }
    ]
  }
};
