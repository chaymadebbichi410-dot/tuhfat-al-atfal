
/* =====================================================
   🌸 TUHFAT AL-ATFAL | تحفة الأطفال
   أكاديمية التجويد الذكية
   ملف JavaScript كامل
   ===================================================== */

"use strict";

/* =====================================================
   1. أدوات مساعدة
   ===================================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const STORAGE_KEY = "tuhfatAtfalApp";

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function normalizeText(value = "") {
    return String(value)
        .replace(/[ًٌٍَُِّّْـ]/g, "")
        .replace(/[أإآ]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .trim()
        .toLowerCase();
}

function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function setHidden(element, hidden = true) {
    if (element) {
        element.classList.toggle("hidden", hidden);
    }
}

function percentage(value, total) {
    if (!total) return 0;
    return Math.round((value / total) * 100);
}

/* =====================================================
   2. أبيات تحفة الأطفال كاملة
   المصدر: ضبط منظومة تحفة الأطفال
   الشيخ حسن بن مصطفى الورّاقي
   ===================================================== */

const verses = [
    {
        id: 1,
        chapter: "المقدمة",
        first: "يقولُ راجي رحمةِ الغفورِ",
        second: "دومًا سليمانُ هو الجمزوري",
        explanation: "يبدأ الناظم بالتعريف بنفسه، ويذكر أنه يرجو رحمة الله ومغفرته.",
        rule: "مقدمة المنظومة والتعريف بالناظم."
    },
    {
        id: 2,
        chapter: "المقدمة",
        first: "الحمدُ للهِ مُصلّيًا على",
        second: "محمدٍ وآلهِ ومَن تلا",
        explanation: "يحمد الناظم الله تعالى، ويصلي ويسلم على النبي محمد ﷺ وآله ومن تبعه.",
        rule: "الحمد والصلاة على النبي ﷺ."
    },
    {
        id: 3,
        chapter: "المقدمة",
        first: "وبعدُ: هذا النظمُ للمريدِ",
        second: "في النونِ والتنوينِ والمدودِ",
        explanation: "يوضح الناظم أن المنظومة تتناول أحكام النون الساكنة والتنوين والمدود.",
        rule: "موضوعات المنظومة."
    },
    {
        id: 4,
        chapter: "المقدمة",
        first: "سمّيتُه بتحفةِ الأطفالِ",
        second: "عن شيخِنا المِيهِيِّ ذي الكمالِ",
        explanation: "يذكر الناظم اسم منظومته وشيخه الذي تلقى عنه العلم.",
        rule: "اسم المنظومة ونسبتها."
    },
    {
        id: 5,
        chapter: "المقدمة",
        first: "أرجو به أن ينفعَ الطلّابا",
        second: "والأجرَ والقبولَ والثوابا",
        explanation: "يرجو الناظم أن ينتفع الطلاب بهذه المنظومة وأن ينال الأجر والقبول.",
        rule: "الدعاء بالقبول والنفع."
    },

    {
        id: 6,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "للنونِ إن تسكنْ وللتنوينِ",
        second: "أربعُ أحكامٍ فخذْ تبييني",
        explanation: "للنون الساكنة والتنوين أربعة أحكام أساسية.",
        rule: "الإظهار والإدغام والإقلاب والإخفاء."
    },
    {
        id: 7,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "فالأولُ الإظهارُ قبلَ أحرفِ",
        second: "للحلقِ ستٌّ رُتِّبتْ فلتعرفِ",
        explanation: "الإظهار يكون إذا جاءت النون الساكنة أو التنوين قبل حرف من حروف الحلق.",
        rule: "الإظهار الحلقي."
    },
    {
        id: 8,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "همزٌ فهاءٌ ثم عينٌ حاءُ",
        second: "مهملتانِ ثم غينٌ خاءُ",
        explanation: "يذكر البيت حروف الإظهار الستة: الهمزة والهاء والعين والحاء والغين والخاء.",
        rule: "حروف الإظهار الحلقي: ء، هـ، ع، ح، غ، خ."
    },
    {
        id: 9,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "والثانِ إدغامٌ بستّةٍ أتتْ",
        second: "في يرملونَ عندهم قد ثبتتْ",
        explanation: "حروف الإدغام ستة، مجموعة في كلمة يرملون.",
        rule: "الإدغام."
    },
    {
        id: 10,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "لكنّها قسمانِ قسمٌ يُدغما",
        second: "فيهِ بغنّةٍ بينمو عُلِما",
        explanation: "الإدغام بغنة حروفه مجموعة في كلمة ينمو.",
        rule: "الإدغام بغنة: ي، ن، م، و."
    },
    {
        id: 11,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "إلّا إذا كانا بكلمةٍ فلا",
        second: "تُدغمْ كدنيا ثم صنوانٍ تلا",
        explanation: "لا يقع الإدغام في النون الساكنة إذا اجتمعت مع حرف الإدغام في كلمة واحدة في هذا الموضع.",
        rule: "الإظهار المطلق في كلمات مثل دنيا وصنوان."
    },
    {
        id: 12,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "والثانِ إدغامٌ بغيرِ غُنّةٍ",
        second: "في اللامِ والرا ثم كرّرَنّهْ",
        explanation: "الإدغام بغير غنة يكون عند اللام والراء.",
        rule: "الإدغام بغير غنة: ل، ر."
    },
    {
        id: 13,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "والثالثُ الإقلابُ عندَ الباءِ",
        second: "ميمًا بغنّةٍ مع الإخفاءِ",
        explanation: "إذا جاءت النون الساكنة أو التنوين قبل الباء تقلب ميمًا مخفاة مع الغنة.",
        rule: "الإقلاب عند حرف الباء."
    },
    {
        id: 14,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "والرابعُ الإخفاءُ عندَ الفاضلِ",
        second: "من الحروفِ واجبٌ للفاضلِ",
        explanation: "الإخفاء الحقيقي يكون عند حروفه الخمسة عشر.",
        rule: "الإخفاء الحقيقي."
    },
    {
        id: 15,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "في خمسةٍ من بعدِ عشرٍ رمزُها",
        second: "في كِلْمِ هذا البيتِ قد ضمّنتُها",
        explanation: "يمهد الناظم لذكر حروف الإخفاء الخمسة عشر في البيت التالي.",
        rule: "عدد حروف الإخفاء الحقيقي."
    },
    {
        id: 16,
        chapter: "أحكام النون الساكنة والتنوين",
        first: "صِفْ ذا ثنا كم جاد شخصٌ قد سما",
        second: "دمْ طيّبًا زدْ في تُقى ضعْ ظالما",
        explanation: "يجمع هذا البيت حروف الإخفاء الحقيقي الخمسة عشر.",
        rule: "حروف الإخفاء الحقيقي."
    },

    {
        id: 17,
        chapter: "أحكام النون والميم المشددتين",
        first: "وغُنَّ ميمًا ثم نونًا شُدِّدا",
        second: "وسمِّ كلا حرفَ غُنّةٍ بدا",
        explanation: "النون والميم إذا كانتا مشددتين وجب إظهار الغنة فيهما.",
        rule: "غنة النون والميم المشددتين."
    },

    {
        id: 18,
        chapter: "أحكام الميم الساكنة",
        first: "والميمُ إن تسكنْ تجي قبلَ الهجا",
        second: "لا ألفٍ ليّنةٍ لذي الحجا",
        explanation: "يتحدث الناظم عن الميم الساكنة وأحكامها.",
        rule: "أحكام الميم الساكنة."
    },
    {
        id: 19,
        chapter: "أحكام الميم الساكنة",
        first: "أحكامُها ثلاثةٌ لمن ضبطْ",
        second: "إخفاءٌ إدغامٌ إظهارٌ فقطْ",
        explanation: "للميم الساكنة ثلاثة أحكام.",
        rule: "الإخفاء الشفوي والإدغام الشفوي والإظهار الشفوي."
    },
    {
        id: 20,
        chapter: "أحكام الميم الساكنة",
        first: "فالأولُ الإخفاءُ عندَ الباءِ",
        second: "وسمِّهِ الشفويَّ للقرّاءِ",
        explanation: "تخفى الميم الساكنة إذا جاء بعدها حرف الباء.",
        rule: "الإخفاء الشفوي."
    },
    {
        id: 21,
        chapter: "أحكام الميم الساكنة",
        first: "والثاني إدغامٌ بمثلِها أتى",
        second: "وسمِّ إدغامًا صغيرًا يا فتى",
        explanation: "تدغم الميم الساكنة في ميم متحركة بعدها.",
        rule: "الإدغام الشفوي."
    },
    {
        id: 22,
        chapter: "أحكام الميم الساكنة",
        first: "والثالثُ الإظهارُ في البقيّةِ",
        second: "من أحرفٍ وسمِّها شفويّةْ",
        explanation: "تظهر الميم الساكنة عند بقية الحروف ما عدا الميم والباء.",
        rule: "الإظهار الشفوي."
    },
    {
        id: 23,
        chapter: "أحكام الميم الساكنة",
        first: "واحذرْ لدى واوٍ وفا أن تختفي",
        second: "لقربِها والاتحادِ فاعرفِ",
        explanation: "ينبه الناظم إلى العناية بإظهار الميم الساكنة عند الواو والفاء.",
        rule: "العناية بالإظهار الشفوي عند الواو والفاء."
    },

    {
        id: 24,
        chapter: "أحكام لام أل ولام الفعل",
        first: "للامِ ألْ حالانِ قبلَ الأحرفِ",
        second: "أولاهما إظهارُها فلتعرفِ",
        explanation: "للام التعريف حالتان: الإظهار والإدغام.",
        rule: "اللام القمرية واللام الشمسية."
    },
    {
        id: 25,
        chapter: "أحكام لام أل ولام الفعل",
        first: "قبلَ أربعٍ معَ عشرةٍ خذْ علمَهُ",
        second: "من أبغِ حجّكَ وخفْ عقيمَهْ",
        explanation: "يذكر حروف اللام القمرية، وهي أربعة عشر حرفًا.",
        rule: "حروف اللام القمرية."
    },
    {
        id: 26,
        chapter: "أحكام لام أل ولام الفعل",
        first: "ثانيهما إدغامُها في أربعٍ",
        second: "وعشرةٍ أيضًا ورمزُها فغْ",
        explanation: "اللام الشمسية تدغم في أربعة عشر حرفًا.",
        rule: "حروف اللام الشمسية."
    },
    {
        id: 27,
        chapter: "أحكام لام أل ولام الفعل",
        first: "طبْ ثم صِلْ رحمًا تفزْ ضفْ ذا نعمْ",
        second: "دعْ سوء ظنٍّ زرْ شريفًا للكرمْ",
        explanation: "يجمع هذا البيت حروف اللام الشمسية.",
        rule: "حروف اللام الشمسية."
    },
    {
        id: 28,
        chapter: "أحكام لام أل ولام الفعل",
        first: "واللامُ الأولى سمِّها قمريةْ",
        second: "واللامُ الأخرى سمِّها شمسيةْ",
        explanation: "يسمي الناظم اللام المظهرة قمرية واللام المدغمة شمسية.",
        rule: "اللام القمرية واللام الشمسية."
    },
    {
        id: 29,
        chapter: "أحكام لام أل ولام الفعل",
        first: "وأظهرنَّ لامَ فعلٍ مطلقًا",
        second: "في نحوِ قلْ نعمْ وقلنا والتقى",
        explanation: "لام الفعل تظهر، مثل اللام في قلْ.",
        rule: "إظهار لام الفعل."
    },

    {
        id: 30,
        chapter: "المثلين والمتقاربين والمتجانسين",
        first: "إنْ في الصفاتِ والمخارجِ اتفقْ",
        second: "حرفانِ فالمثلانِ فيهما أحقُّ",
        explanation: "إذا اتفق حرفان في المخرج والصفات فهما متماثلان.",
        rule: "المتماثلان."
    },
    {
        id: 31,
        chapter: "المثلين والمتقاربين والمتجانسين",
        first: "وإن يكونا مخرجًا تقاربا",
        second: "وفي الصفاتِ اختلفا يُلقّبا",
        explanation: "إذا تقارب الحرفان في المخرج واختلفا في الصفات فهما متقاربان.",
        rule: "المتقاربان."
    },
    {
        id: 32,
        chapter: "المثلين والمتقاربين والمتجانسين",
        first: "متقاربينَ أو يكونا اتفقا",
        second: "في مخرجٍ دونَ الصفاتِ حُقّقا",
        explanation: "يتناول البيت حالة اتفاق الحرفين في المخرج واختلافهما في الصفات.",
        rule: "المتجانسان."
    },
    {
        id: 33,
        chapter: "المثلين والمتقاربين والمتجانسين",
        first: "بالمتجانسينَ ثم إن سكنْ",
        second: "أولُ كلٍّ فالصغيرَ سمِّيَنْ",
        explanation: "إذا سكن الحرف الأول من الحرفين كان الإدغام صغيرًا.",
        rule: "الإدغام الصغير."
    },
    {
        id: 34,
        chapter: "المثلين والمتقاربين والمتجانسين",
        first: "أو حُرِّكَ الحرفانِ في كلٍّ فقلْ",
        second: "كلٌّ كبيرٌ وافهمنَّهُ بالمثلِ",
        explanation: "إذا تحرك الحرفان كان الإدغام كبيرًا.",
        rule: "الإدغام الكبير."
    },

    {
        id: 35,
        chapter: "أقسام المد",
        first: "والمدُّ أصليٌّ وفرعيٌّ لهُ",
        second: "وسمِّ أولًا طبيعيًّا وهوَ",
        explanation: "ينقسم المد إلى مد أصلي ومد فرعي، ويسمى الأصلي طبيعيًا.",
        rule: "المد الأصلي والمد الفرعي."
    },
    {
        id: 36,
        chapter: "أقسام المد",
        first: "ما لا توقّفَ لهُ على سببْ",
        second: "ولا بدونِهِ الحروفُ تُجتلبْ",
        explanation: "المد الطبيعي لا يتوقف على سبب من همز أو سكون.",
        rule: "تعريف المد الطبيعي."
    },
    {
        id: 37,
        chapter: "أقسام المد",
        first: "بل أيُّ حرفٍ غيرُ همزٍ أو سكونْ",
        second: "جا بعدَ مدٍّ فالطبيعيُّ يكونْ",
        explanation: "يوضح البيت أن المد الطبيعي لا يأتي بعده همز أو سكون.",
        rule: "المد الطبيعي."
    },
    {
        id: 38,
        chapter: "أقسام المد",
        first: "والآخرُ الفرعيُّ موقوفٌ على",
        second: "سببٍ كهمزٍ أو سكونٍ مُسجّلا",
        explanation: "المد الفرعي يكون بسبب الهمز أو السكون.",
        rule: "المد الفرعي."
    },
    {
        id: 39,
        chapter: "أقسام المد",
        first: "حروفُهُ ثلاثةٌ فعيها",
        second: "من لفظِ وايٍ وهيَ في نوحيها",
        explanation: "حروف المد ثلاثة: الألف والواو والياء، وتجمع في كلمة واي.",
        rule: "حروف المد الثلاثة."
    },
    {
        id: 40,
        chapter: "أقسام المد",
        first: "والكسرُ قبلَ الياءِ وقبلَ الواوِ ضمْ",
        second: "شرطٌ وفتحٌ قبلَ ألفٍ يلتزمْ",
        explanation: "لكل حرف مد شرط: الكسرة قبل الياء، والضمة قبل الواو، والفتحة قبل الألف.",
        rule: "شروط حروف المد."
    },
    {
        id: 41,
        chapter: "أقسام المد",
        first: "واللينُ منها الياءُ وواوٌ سَكنا",
        second: "إنِ انفتاحٌ قبلَ كلٍّ أُعلِنا",
        explanation: "حرفا اللين هما الواو والياء الساكنتان المفتوح ما قبلهما.",
        rule: "حروف اللين."
    },

    {
        id: 42,
        chapter: "أحكام المد",
        first: "للمدِّ أحكامٌ ثلاثةٌ تدومْ",
        second: "وهيَ الوجوبُ والجوازُ واللزومْ",
        explanation: "أحكام المد ثلاثة: الوجوب والجواز واللزوم.",
        rule: "أحكام المد."
    },
    {
        id: 43,
        chapter: "أحكام المد",
        first: "فواجبٌ إن جاءَ همزٌ بعدَ مدْ",
        second: "في كلمةٍ وذا بمتصلٍ يُعدْ",
        explanation: "إذا جاء الهمز بعد حرف المد في الكلمة نفسها فهو مد واجب متصل.",
        rule: "المد الواجب المتصل."
    },
    {
        id: 44,
        chapter: "أحكام المد",
        first: "وجائزٌ مدٌّ وقصرٌ إن فُصلْ",
        second: "كلٌّ بكلمةٍ وهذا المنفصلْ",
        explanation: "إذا كان حرف المد في كلمة والهمز في الكلمة التالية فهو مد جائز منفصل.",
        rule: "المد الجائز المنفصل."
    },
    {
        id: 45,
        chapter: "أحكام المد",
        first: "ومثلُ ذا إن عرضَ السكونُ",
        second: "وقفًا كتعلمونَ نستعينْ",
        explanation: "إذا جاء السكون بسبب الوقف بعد حرف المد فهو مد عارض للسكون.",
        rule: "المد العارض للسكون."
    },
    {
        id: 46,
        chapter: "أحكام المد",
        first: "أو قُدِّمَ الهمزُ على المدِّ وذا",
        second: "بدلْ كآمنوا وإيمانًا خذا",
        explanation: "إذا تقدم الهمز على حرف المد في الكلمة فهو مد بدل.",
        rule: "مد البدل."
    },
    {
        id: 47,
        chapter: "أحكام المد",
        first: "ولازمٌ إنِ السكونُ أصلًا",
        second: "وصلًا ووقفًا بعدَ مدٍّ طولا",
        explanation: "إذا جاء بعد حرف المد سكون أصلي في الوصل والوقف فهو مد لازم.",
        rule: "المد اللازم."
    },

    {
        id: 48,
        chapter: "أقسام المد اللازم",
        first: "أقسامُ لازمٍ لديهم أربعةْ",
        second: "وتلكَ كلميٌّ وحرفيٌّ معهْ",
        explanation: "للمد اللازم أربعة أقسام، باعتبار كونه كلميًا أو حرفيًا ومثقلًا أو مخففًا.",
        rule: "أقسام المد اللازم."
    },
    {
        id: 49,
        chapter: "أقسام المد اللازم",
        first: "كلاهما مخففٌ مثقّلُ",
        second: "فهذه أربعةٌ تفصّلُ",
        explanation: "ينقسم كل من الكلمي والحرفي إلى مخفف ومثقل.",
        rule: "المد اللازم الكلمي والحرفي."
    },
    {
        id: 50,
        chapter: "أقسام المد اللازم",
        first: "فإنْ بكلمةٍ سكونٌ اجتمعْ",
        second: "مع حرفِ مدٍّ فهو كلميٌّ وقعْ",
        explanation: "إذا اجتمع حرف المد والسكون الأصلي في كلمة واحدة فهو مد لازم كلمي.",
        rule: "المد اللازم الكلمي."
    },
    {
        id: 51,
        chapter: "أقسام المد اللازم",
        first: "أو في ثلاثيِّ الحروفِ وُجدا",
        second: "والمدُّ وسطَهُ فحرفيٌّ بدا",
        explanation: "إذا كان حرف المد في وسط حرف هجائي ثلاثي في أوائل السور فهو مد لازم حرفي.",
        rule: "المد اللازم الحرفي."
    },
    {
        id: 52,
        chapter: "أقسام المد اللازم",
        first: "كلاهما مثقّلٌ إن أُدغما",
        second: "مخففٌ كلٌّ إذا لم يُدغما",
        explanation: "يكون المد مثقلًا إذا حصل إدغام، ومخففًا إذا لم يحصل إدغام.",
        rule: "المد اللازم المثقل والمخفف."
    },
    {
        id: 53,
        chapter: "أقسام المد اللازم",
        first: "واللازمُ الحرفيُّ أولَ السورْ",
        second: "وجودُهُ وفي ثمانٍ انحصرْ",
        explanation: "يوجد المد اللازم الحرفي في الحروف المقطعة في أوائل السور.",
        rule: "المد اللازم الحرفي."
    },
    {
        id: 54,
        chapter: "أقسام المد اللازم",
        first: "يجمعُها حروفٌ كم عسلْ نقصْ",
        second: "وعينٌ ذو وجهينِ والطولُ أخصُّ",
        explanation: "يجمع البيت الحروف التي يأتي فيها المد اللازم الحرفي، ويذكر أن حرف العين له وجهان.",
        rule: "حروف المد اللازم الحرفي."
    },
    {
        id: 55,
        chapter: "أقسام المد اللازم",
        first: "وما سوى الحرفِ الثلاثيِّ لا ألفْ",
        second: "فمدُّهُ مدًّا طبيعيًّا أُلِفْ",
        explanation: "الحروف المقطعة التي لا تكون على ثلاثة أحرف ولا تحتوي ألفًا تمد مدًا طبيعيًا.",
        rule: "المد الطبيعي في الحروف المقطعة."
    },
    {
        id: 56,
        chapter: "أقسام المد اللازم",
        first: "وذاكَ أيضًا في فواتحِ السورْ",
        second: "في لفظِ حيٍّ طاهرٍ قد انحصرْ",
        explanation: "يجمع لفظ حي طاهر الحروف التي تمد مدًا طبيعيًا في فواتح السور.",
        rule: "المد الطبيعي في فواتح السور."
    },
    {
        id: 57,
        chapter: "أقسام المد اللازم",
        first: "ويجمعُ الفواتحَ الأربعَ عشرْ",
        second: "صلةٌ سهيرًا من قطعكَ ذا اشتهرْ",
        explanation: "يجمع هذا البيت الحروف المقطعة التي وردت في أوائل السور.",
        rule: "الحروف المقطعة في فواتح السور."
    },

    {
        id: 58,
        chapter: "الخاتمة",
        first: "وتمَّ ذا النظمُ بحمدِ اللهِ",
        second: "على تمامِهِ بلا تناهي",
        explanation: "يعلن الناظم انتهاء المنظومة ويحمد الله على إتمامها.",
        rule: "خاتمة المنظومة."
    },
    {
        id: 59,
        chapter: "الخاتمة",
        first: "أبياتُهُ ندٌّ بدا الذي انتهى",
        second: "تاريخُها بشرى لمن يتقنُها",
        explanation: "يذكر الناظم تاريخ نظم الأبيات بطريقة حسابية شعرية.",
        rule: "تاريخ نظم المنظومة."
    },
    {
        id: 60,
        chapter: "الخاتمة",
        first: "ثم الصلاةُ والسلامُ أبدًا",
        second: "على ختامِ الأنبياءِ أحمدا",
        explanation: "يختم الناظم بالصلاة والسلام على النبي محمد ﷺ.",
        rule: "الصلاة والسلام على النبي ﷺ."
    },
    {
        id: 61,
        chapter: "الخاتمة",
        first: "والآلِ والصحبِ وكلِّ تابعِ",
        second: "وكلِّ قارئٍ وكلِّ سامعِ",
        explanation: "يدعو الناظم بالصلاة والسلام على آل النبي وصحابته وكل من تبعه وكل قارئ وسامع.",
        rule: "خاتمة الصلاة والسلام."
    }
];

/* =====================================================
   3. الدروس التعليمية
   ===================================================== */

const lessons = {
    izhar: {
        title: "الإظهار الحلقي",
        category: "أحكام النون الساكنة والتنوين",
        icon: "🌼",
        explanation: `
            <h4>ما هو الإظهار الحلقي؟</h4>
            <p>هو إخراج النون الساكنة أو التنوين واضحين من غير غنة زائدة عند حروف الحلق.</p>
            <h4>حروفه</h4>
            <p class="rule-example">ء - هـ - ع - ح - غ - خ</p>
            <h4>أمثلة</h4>
            <p>مِنْ هَادٍ — مِنْ عِلْمٍ — عَلِيمٌ حَكِيمٌ</p>
            <div class="info-note">تذكّري: حروف الإظهار ستة، ومخارجها من الحلق.</div>
        `
    },

    idgham: {
        title: "الإدغام",
        category: "أحكام النون الساكنة والتنوين",
        icon: "💜",
        explanation: `
            <h4>ما هو الإدغام؟</h4>
            <p>هو إدخال النون الساكنة أو التنوين في الحرف الذي يأتي بعدها.</p>
            <h4>حروفه</h4>
            <p class="rule-example">يَرْمَلُونَ</p>
            <h4>إدغام بغنة</h4>
            <p>حروفه: ي، ن، م، و. وتجمع في كلمة ينمو.</p>
            <h4>إدغام بغير غنة</h4>
            <p>حرفاه: اللام والراء.</p>
            <div class="info-note">انتبهي إلى حكم النون الساكنة في كلمة واحدة مثل دنيا وصنوان.</div>
        `
    },

    iqlab: {
        title: "الإقلاب",
        category: "أحكام النون الساكنة والتنوين",
        icon: "🌷",
        explanation: `
            <h4>ما هو الإقلاب؟</h4>
            <p>هو قلب النون الساكنة أو التنوين ميمًا مخفاة مع الغنة عند حرف الباء.</p>
            <h4>حرفه</h4>
            <p class="rule-example">ب</p>
            <h4>أمثلة</h4>
            <p>مِنْ بَعْدِ — سَمِيعٌ بَصِيرٌ</p>
            <div class="info-note">حرف الإقلاب واحد فقط، وهو الباء.</div>
        `
    },

    ikhfa: {
        title: "الإخفاء الحقيقي",
        category: "أحكام النون الساكنة والتنوين",
        icon: "🌸",
        explanation: `
            <h4>ما هو الإخفاء؟</h4>
            <p>هو النطق بالنون الساكنة أو التنوين بحالة بين الإظهار والإدغام مع الغنة.</p>
            <h4>عدد حروفه</h4>
            <p class="rule-example">خمسة عشر حرفًا</p>
            <h4>حروفه مجموعة في البيت:</h4>
            <p>صف ذا ثنا كم جاد شخص قد سما<br>دم طيبًا زد في تقى ضع ظالمًا</p>
            <div class="info-note">يكون الإخفاء عند هذه الحروف الخمسة عشر.</div>
        `
    },

    meem_ikhfa: {
        title: "الإخفاء الشفوي",
        category: "أحكام الميم الساكنة",
        icon: "🌺",
        explanation: `
            <h4>ما هو الإخفاء الشفوي؟</h4>
            <p>هو إخفاء الميم الساكنة عند حرف الباء مع الغنة.</p>
            <h4>حرفه</h4>
            <p class="rule-example">ب</p>
            <h4>مثال</h4>
            <p>تَرْمِيهِمْ بِحِجَارَةٍ</p>
        `
    },

    meem_idgham: {
        title: "الإدغام الشفوي",
        category: "أحكام الميم الساكنة",
        icon: "💜",
        explanation: `
            <h4>ما هو الإدغام الشفوي؟</h4>
            <p>هو إدغام الميم الساكنة في ميم متحركة بعدها، مع الغنة.</p>
            <h4>حرفه</h4>
            <p class="rule-example">م</p>
            <h4>مثال</h4>
            <p>لَهُمْ مَا يَشَاءُونَ</p>
        `
    },

    meem_izhar: {
        title: "الإظهار الشفوي",
        category: "أحكام الميم الساكنة",
        icon: "🌼",
        explanation: `
            <h4>ما هو الإظهار الشفوي؟</h4>
            <p>هو إظهار الميم الساكنة عند جميع الحروف ما عدا الميم والباء.</p>
            <h4>مثال</h4>
            <p>أَنْعَمْتَ عَلَيْهِمْ</p>
            <div class="info-note">انتبهي خاصة عند الواو والفاء.</div>
        `
    },

    ghunnah: {
        title: "النون والميم المشددتان",
        category: "الغنة",
        icon: "🌷",
        explanation: `
            <h4>ما هي الغنة؟</h4>
            <p>صوت يخرج من الخيشوم، ويظهر في النون والميم المشددتين.</p>
            <h4>أمثلة</h4>
            <p>إِنَّ — ثُمَّ — عَمَّ</p>
            <div class="info-note">مقدار الغنة حركتان.</div>
        `
    },

    madd: {
        title: "أحكام المدود",
        category: "المدود",
        icon: "📖",
        explanation: `
            <h4>ما هو المد؟</h4>
            <p>إطالة الصوت بحرف من حروف المد.</p>
            <h4>حروف المد</h4>
            <p class="rule-example">الألف والواو والياء</p>
            <h4>أنواع المد</h4>
            <p>المد الطبيعي، المد المتصل، المد المنفصل، مد البدل، المد العارض للسكون، والمد اللازم.</p>
            <div class="info-note">تعلّمي أولًا شروط حروف المد الثلاثة.</div>
        `
    },

    lam: {
        title: "أحكام اللام",
        category: "أحكام اللام",
        icon: "💎",
        explanation: `
            <h4>اللام القمرية</h4>
            <p>تظهر فيها اللام عند النطق، مثل: الْقَمَر.</p>
            <h4>اللام الشمسية</h4>
            <p>تدغم فيها اللام في الحرف الذي بعدها، مثل: الشَّمْس.</p>
            <h4>لام الفعل</h4>
            <p>تظهر لام الفعل، مثل: قُلْ نَعَمْ.</p>
        `
    },

    makharij: {
        title: "مخارج الحروف",
        category: "مخارج الحروف",
        icon: "🌸",
        explanation: `
            <h4>ما معنى مخرج الحرف؟</h4>
            <p>هو الموضع الذي يخرج منه الحرف عند النطق به.</p>
            <h4>المخارج العامة</h4>
            <p>الجوف، الحلق، اللسان، الشفتان، الخيشوم.</p>
            <div class="info-note">تعلّمي موضع خروج الحرف مع معلمة متقنة للتلاوة.</div>
        `
    },

    sifat: {
        title: "صفات الحروف",
        category: "صفات الحروف",
        icon: "🌿",
        explanation: `
            <h4>ما معنى صفة الحرف؟</h4>
            <p>هي الكيفية التي يوصف بها الحرف عند النطق به.</p>
            <h4>من صفات الحروف</h4>
            <p>الهمس، الجهر، الشدة، الرخاوة، الاستعلاء، الاستفال، الإطباق، الانفتاح.</p>
            <div class="info-note">الصفات تساعد على النطق بالحروف نطقًا صحيحًا.</div>
        `
    }
};

/* =====================================================
   4. أسئلة الاختبارات
   ===================================================== */

const quizQuestions = [
    {
        question: "كم عدد أحكام النون الساكنة والتنوين؟",
        answers: ["حكمان", "ثلاثة أحكام", "أربعة أحكام", "خمسة أحكام"],
        correct: 2,
        explanation: "أحكام النون الساكنة والتنوين أربعة: الإظهار والإدغام والإقلاب والإخفاء."
    },
    {
        question: "ما حروف الإظهار الحلقي؟",
        answers: ["يرملون", "ء هـ ع ح غ خ", "ينمو", "قطب جد"],
        correct: 1,
        explanation: "حروف الإظهار ستة، وهي الهمزة والهاء والعين والحاء والغين والخاء."
    },
    {
        question: "ما حروف الإدغام بغير غنة؟",
        answers: ["الياء والواو", "الميم والنون", "اللام والراء", "الباء والميم"],
        correct: 2,
        explanation: "الإدغام بغير غنة يكون عند اللام والراء."
    },
    {
        question: "ما حرف الإقلاب؟",
        answers: ["الباء", "الميم", "اللام", "الراء"],
        correct: 0,
        explanation: "حرف الإقلاب هو الباء."
    },
    {
        question: "كم عدد حروف الإخفاء الحقيقي؟",
        answers: ["ستة", "عشرة", "خمسة عشر", "أربعة عشر"],
        correct: 2,
        explanation: "حروف الإخفاء الحقيقي خمسة عشر حرفًا."
    },
    {
        question: "ما حكم الميم الساكنة عند الباء؟",
        answers: ["الإظهار الشفوي", "الإخفاء الشفوي", "الإدغام الشفوي", "الإقلاب"],
        correct: 1,
        explanation: "تخفى الميم الساكنة عند الباء، ويسمى الحكم الإخفاء الشفوي."
    },
    {
        question: "ما حروف الغنة في الإدغام؟",
        answers: ["يرملون", "ينمو", "قطب جد", "خص ضغط قظ"],
        correct: 1,
        explanation: "حروف الإدغام بغنة مجموعة في كلمة ينمو."
    },
    {
        question: "كم عدد حروف المد؟",
        answers: ["حرفان", "ثلاثة", "أربعة", "خمسة"],
        correct: 1,
        explanation: "حروف المد ثلاثة: الألف والواو والياء."
    },
    {
        question: "متى يكون المد واجبًا متصلًا؟",
        answers: [
            "إذا جاء الهمز بعد المد في كلمة واحدة",
            "إذا جاء الهمز في كلمة أخرى",
            "إذا جاء السكون بسبب الوقف",
            "إذا لم يوجد سبب"
        ],
        correct: 0,
        explanation: "المد الواجب المتصل يكون إذا جاء الهمز بعد حرف المد في الكلمة نفسها."
    },
    {
        question: "ما حروف اللام الشمسية؟",
        answers: [
            "أبغ حجك وخف عقيمه",
            "طب ثم صل رحمًا تفز ضف ذا نعم دع سوء ظن زر شريفًا للكرم",
            "ينمو",
            "حي طاهر"
        ],
        correct: 1,
        explanation: "البيت الذي يبدأ بطب ثم صل رحمًا يجمع حروف اللام الشمسية."
    },
    {
        question: "ما مخرج الغنة؟",
        answers: ["الحلق", "اللسان", "الخيشوم", "الشفتان"],
        correct: 2,
        explanation: "الغنة صوت يخرج من الخيشوم."
    },
    {
        question: "ما أقسام المد اللازم؟",
        answers: [
            "طبيعي وفرعي",
            "كلمي وحرفي، وكل منهما مخفف ومثقل",
            "متصل ومنفصل فقط",
            "بدل وعارض فقط"
        ],
        correct: 1,
        explanation: "المد اللازم كلمي أو حرفي، وكل منهما مثقل أو مخفف."
    }
];

/* =====================================================
   5. حفظ البيانات واسترجاعها
   ===================================================== */

const defaultState = {
    learnedVerses: [],
    favoriteVerses: [],
    favoriteLessons: [],
    completedLessons: [],
    favoriteTab: "verses",
    quizScore: 0,
    quizAttempts: 0,
    notes: "",
    challengeWins: 0,
    theme: "light"
};

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return { ...defaultState };
        }

        return {
            ...defaultState,
            ...JSON.parse(saved)
        };
    } catch (error) {
        console.error("تعذّر تحميل التقدّم:", error);
        return { ...defaultState };
    }
}

let state = loadState();

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        console.error("تعذّر حفظ التقدّم:", error);
        showToast("تعذّر حفظ البيانات في المتصفح.");
    }
}

/* =====================================================
   6. التنقّل بين الصفحات
   ===================================================== */

function openPage(pageName) {
    const target = document.getElementById(pageName);

    if (!target) return;

    $$(".page").forEach((page) => {
        page.classList.remove("active");
    });

    target.classList.add("active");

    $$(".nav-btn").forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    if (pageName === "favorites") {
        renderFavorites();
    }

    if (pageName === "progress") {
        updateProgress();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function initializeNavigation() {
    $$(".nav-btn").forEach((button) => {
        button.addEventListener("click", () => {
            openPage(button.dataset.page);
        });
    });

    $$("[data-go]").forEach((element) => {
        element.addEventListener("click", () => {
            openPage(element.dataset.go);
        });
    });
}

/* =====================================================
   7. عرض الأبيات
   ===================================================== */

function renderVerses() {
    const container = $("#verseList");
    if (!container) return;

    const searchValue = normalizeText($("#searchVerse")?.value || "");
    const filterValue = $("#verseFilter")?.value || "all";

    let filtered = verses.filter((verse) => {
        const fullText = normalizeText(
            `${verse.first} ${verse.second} ${verse.chapter} ${verse.rule}`
        );

        const matchesSearch = fullText.includes(searchValue);

        const learned = state.learnedVerses.includes(verse.id);
        const favorite = state.favoriteVerses.includes(verse.id);

        let matchesFilter = true;

        if (filterValue === "learned") {
            matchesFilter = learned;
        } else if (filterValue === "unlearned") {
            matchesFilter = !learned;
        } else if (filterValue === "favorite") {
            matchesFilter = favorite;
        }

        return matchesSearch && matchesFilter;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                🌸 لم يتم العثور على أبيات مطابقة.
            </div>
        `;
        return;
    }

    let previousChapter = "";

    container.innerHTML = filtered.map((verse) => {
        let chapterTitle = "";

        if (verse.chapter !== previousChapter) {
            previousChapter = verse.chapter;
            chapterTitle = `
                <h3 class="verse-chapter-title">
                    🌷 ${escapeHTML(verse.chapter)}
                </h3>
            `;
        }

        const learned = state.learnedVerses.includes(verse.id);
        const favorite = state.favoriteVerses.includes(verse.id);

        return `
            ${chapterTitle}

            <article class="verse-card ${learned ? "learned" : ""}"
                     data-verse-card="${verse.id}">

                <div class="verse-card-top">
                    <span class="verse-number">البيت ${verse.id}</span>

                    <span class="verse-status">
                        ${learned ? "✓ محفوظ" : "📖 للمراجعة"}
                    </span>
                </div>

                <div class="verse-text">
                    <p>${escapeHTML(verse.first)}</p>
                    <p>${escapeHTML(verse.second)}</p>
                </div>

                <div class="verse-card-actions">
                    <button class="secondary-btn"
                            data-action="details"
                            data-id="${verse.id}">
                        💡 شرح البيت
                    </button>

                    <button class="icon-action"
                            data-action="favorite-verse"
                            data-id="${verse.id}"
                            aria-label="إضافة إلى المفضلة">
                        ${favorite ? "💗" : "♡"}
                    </button>
                </div>

            </article>
        `;
    }).join("");

    updateProgress();
}

/* =====================================================
   8. تفاصيل البيت
   ===================================================== */

let currentVerseId = null;

function openVerseDetails(id) {
    const verse = verses.find((item) => item.id === Number(id));
    if (!verse) return;

    currentVerseId = verse.id;

    $("#detailVerseTitle").textContent = `شرح البيت رقم ${verse.id}`;

    $("#detailVerseText").innerHTML = `
        <p>${escapeHTML(verse.first)}</p>
        <p>${escapeHTML(verse.second)}</p>
    `;

    $("#detailExplanation").textContent = verse.explanation;
    $("#detailRule").textContent = verse.rule;

    const learned = state.learnedVerses.includes(verse.id);
    const favorite = state.favoriteVerses.includes(verse.id);

    $("#markVerseLearned").textContent = learned
        ? "✓ أزيلي علامة الحفظ"
        : "✓ علّمت هذا البيت";

    $("#favoriteVerseBtn").textContent = favorite
        ? "💗 إزالة من المفضّلة"
        : "♡ أضيفيه للمفضّلة";

    setHidden($("#verseDetails"), false);

    $("#verseDetails").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function closeVerseDetails() {
    setHidden($("#verseDetails"), true);
    currentVerseId = null;
}

function toggleLearnedVerse(id) {
    id = Number(id);

    if (state.learnedVerses.includes(id)) {
        state.learnedVerses = state.learnedVerses.filter(
            (item) => item !== id
        );

        showToast("تم إلغاء علامة الحفظ.");
    } else {
        state.learnedVerses.push(id);
        showToast("أحسنتِ! تم حفظ البيت 🌸");
    }

    saveState();
    renderVerses();
    updateProgress();

    if (currentVerseId === id) {
        openVerseDetails(id);
    }
}

function toggleFavoriteVerse(id) {
    id = Number(id);

    if (state.favoriteVerses.includes(id)) {
        state.favoriteVerses = state.favoriteVerses.filter(
            (item) => item !== id
        );

        showToast("تمت إزالة البيت من المفضّلة.");
    } else {
        state.favoriteVerses.push(id);
        showToast("أضيف البيت إلى المفضّلة 💗");
    }

    saveState();
    renderVerses();
    updateProgress();

    if (currentVerseId === id) {
        openVerseDetails(id);
    }
}

/* =====================================================
   9. عرض الدروس
   ===================================================== */

let currentLessonId = null;

function openLesson(id) {
    const lesson = lessons[id];
    if (!lesson) {
        showToast("هذا الدرس غير موجود.");
        return;
    }

    currentLessonId = id;

    $("#lessonTitle").textContent = `${lesson.icon} ${lesson.title}`;

    const isCompleted = state.completedLessons.includes(id);
    const isFavorite = state.favoriteLessons.includes(id);

    $("#lessonContent").innerHTML = `
        <div class="lesson-detail-content">
            <p class="lesson-category-label">
                ${escapeHTML(lesson.category)}
            </p>

            ${lesson.explanation}

            <div class="lesson-actions">
                <button id="toggleFavoriteLesson" class="secondary-btn">
                    ${isFavorite ? "💗 إزالة من المفضّلة" : "♡ أضيفي الدرس للمفضّلة"}
                </button>
            </div>
        </div>
    `;

    $("#completeLesson").textContent = isCompleted
        ? "✓ إلغاء إتمام الدرس"
        : "✓ إتمام الدرس";

    setHidden($("#lessonViewer"), false);

    $("#lessonViewer").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    $("#toggleFavoriteLesson").addEventListener("click", () => {
        toggleFavoriteLesson(id);
        openLesson(id);
    });
}

function closeLesson() {
    setHidden($("#lessonViewer"), true);
    currentLessonId = null;
}

function toggleFavoriteLesson(id) {
    if (state.favoriteLessons.includes(id)) {
        state.favoriteLessons = state.favoriteLessons.filter(
            (item) => item !== id
        );

        showToast("تمت إزالة الدرس من المفضّلة.");
    } else {
        state.favoriteLessons.push(id);
        showToast("أضيف الدرس إلى المفضّلة 💗");
    }

    saveState();
    renderFavorites();
    updateProgress();
}

function toggleCompleteLesson() {
    if (!currentLessonId) return;

    if (state.completedLessons.includes(currentLessonId)) {
        state.completedLessons = state.completedLessons.filter(
            (item) => item !== currentLessonId
        );

        showToast("تم إلغاء إتمام الدرس.");
    } else {
        state.completedLessons.push(currentLessonId);
        showToast("رائع! أكملتِ الدرس 🎓");
    }

    saveState();
    updateProgress();
    openLesson(currentLessonId);
}

function initializeLessonCards() {
    $$("[data-lesson]").forEach((card) => {
        card.addEventListener("click", () => {
            openLesson(card.dataset.lesson);
        });
    });
}

/* =====================================================
   10. الاختبارات
   ===================================================== */

let currentQuestions = [];
let questionIndex = 0;
let currentQuizPoints = 0;
let answerSelected = false;

function startQuiz() {
    currentQuestions = [...quizQuestions]
        .sort(() => Math.random() - 0.5)
        .slice(0, 10);

    questionIndex = 0;
    currentQuizPoints = 0;
    answerSelected = false;

    setHidden($("#quizStart"), true);
    setHidden($("#quizResult"), true);
    setHidden($("#quizContainer"), false);

    renderQuestion();
}

function renderQuestion() {
    const question = currentQuestions[questionIndex];
    if (!question) return;

    answerSelected = false;

    $("#questionNumber").textContent =
        `السؤال ${questionIndex + 1} من ${currentQuestions.length}`;

    $("#questionPoints").textContent =
        `⭐ ${currentQuizPoints} نقطة`;

    $("#questionText").textContent = question.question;

    $("#quizProgressBar").style.width =
        `${percentage(questionIndex, currentQuestions.length)}%`;

    $("#answerFeedback").textContent = "";

    setHidden($("#nextQuestion"), true);

    $("#answersContainer").innerHTML = question.answers.map(
        (answer, index) => `
            <button class="answer-option"
                    data-answer="${index}">
                ${escapeHTML(answer)}
            </button>
        `
    ).join("");

    $$("#answersContainer [data-answer]").forEach((button) => {
        button.addEventListener("click", () => {
            selectAnswer(Number(button.dataset.answer));
        });
    });
}

function selectAnswer(selectedIndex) {
    if (answerSelected) return;

    answerSelected = true;

    const question = currentQuestions[questionIndex];
    const buttons = $$("#answersContainer [data-answer]");

    buttons.forEach((button) => {
        button.disabled = true;

        const answerIndex = Number(button.dataset.answer);

        if (answerIndex === question.correct) {
            button.classList.add("correct");
        } else if (answerIndex === selectedIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === question.correct) {
        currentQuizPoints += 10;
        $("#answerFeedback").textContent =
            `🌟 إجابة صحيحة! ${question.explanation}`;
    } else {
        $("#answerFeedback").textContent =
            `💡 ليست الإجابة الصحيحة. ${question.explanation}`;
    }

    $("#questionPoints").textContent =
        `⭐ ${currentQuizPoints} نقطة`;

    setHidden($("#nextQuestion"), false);

    $("#nextQuestion").textContent =
        questionIndex === currentQuestions.length - 1
            ? "عرض النتيجة 🏆"
            : "السؤال التالي ←";
}

function nextQuestion() {
    if (!answerSelected) return;

    questionIndex++;

    if (questionIndex < currentQuestions.length) {
        renderQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    state.quizScore += currentQuizPoints;
    state.quizAttempts++;

    saveState();
    updateProgress();

    setHidden($("#quizContainer"), true);
    setHidden($("#quizResult"), false);

    const correctAnswers = currentQuizPoints / 10;

    $("#resultText").textContent =
        `أجبتِ إجابة صحيحة عن ${correctAnswers} من ${currentQuestions.length} أسئلة، وحصلتِ على ${currentQuizPoints} نقطة.`;

    $("#quizProgressBar").style.width = "100%";
}

function resetQuizView() {
    setHidden($("#quizResult"), true);
    setHidden($("#quizContainer"), true);
    setHidden($("#quizStart"), false);
}

/* =====================================================
   11. التحدّيات
   ===================================================== */

let currentChallenge = null;

function openChallenge(title, content) {
    currentChallenge = title;

    $("#challengeTitle").textContent = title;
    $("#challengeContent").innerHTML = content;
    $("#challengeFeedback").textContent = "";

    setHidden($("#challengeArea"), false);

    $("#challengeArea").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function closeChallenge() {
    setHidden($("#challengeArea"), true);
    currentChallenge = null;
}

function winChallenge(message) {
    state.challengeWins++;
    saveState();
    updateProgress();

    $("#challengeFeedback").textContent =
        message || "أحسنتِ! إجابة صحيحة 🌟";

    showToast("أكملتِ التحدّي بنجاح 🏆");
}

/* التحدي الأول: إكمال البيت */

function startCompleteVerseChallenge() {
    const challengeVerses = verses.filter(
        (verse) => verse.id >= 6 && verse.id <= 16
    );

    const verse = challengeVerses[
        Math.floor(Math.random() * challengeVerses.length)
    ];

    const correctWords = verse.second.split(" ");
    const missingIndex = Math.floor(Math.random() * correctWords.length);
    const missingWord = correctWords[missingIndex];

    const shownWords = [...correctWords];
    shownWords[missingIndex] = "........";

    openChallenge(
        "🧩 أكملي البيت",
        `
            <p class="challenge-question">
                ${escapeHTML(verse.first)}
                <br>
                ${escapeHTML(shownWords.join(" "))}
            </p>

            <p>ما الكلمة الناقصة؟</p>

            <input id="missingWordInput"
                   type="text"
                   placeholder="اكتبي الكلمة الناقصة">

            <button id="checkMissingWord" class="primary-btn">
                تحقّقي من الإجابة
            </button>
        `
    );

    $("#checkMissingWord").addEventListener("click", () => {
        const answer = normalizeText($("#missingWordInput").value);
        const correct = normalizeText(missingWord);

        if (answer && answer === correct) {
            winChallenge("إجابة صحيحة! أحسنتِ 🌸");
        } else {
            $("#challengeFeedback").textContent =
                "حاولي مرة أخرى، وراجعي البيت جيدًا.";
        }
    });
}

/* التحدي الثاني: ترتيب الكلمات */

function startWordOrderChallenge() {
    const correctWords = ["يرملون", "حروف", "الإدغام", "ستة"];

    const shuffled = [...correctWords].sort(
        () => Math.random() - 0.5
    );

    openChallenge(
        "🔤 رتّبي الكلمات",
        `
            <p>رتّبي الكلمات لتكوين معلومة صحيحة:</p>

            <div class="word-order-list">
                ${shuffled.map((word) => `
                    <label class="word-option">
                        <input type="checkbox" value="${escapeHTML(word)}">
                        ${escapeHTML(word)}
                    </label>
                `).join("")}
            </div>

            <p>اكتبي الجملة الصحيحة:</p>

            <input id="orderedWordsInput"
                   type="text"
                   placeholder="حروف الإدغام ...">

            <button id="checkWordOrder" class="primary-btn">
                تحقّقي من الإجابة
            </button>
        `
    );

    $("#checkWordOrder").addEventListener("click", () => {
        const answer = normalizeText($("#orderedWordsInput").value);

        const accepted = [
            "حروف الادغام سته يرملون",
            "يرملون حروف الادغام سته"
        ];

        if (accepted.includes(answer)) {
            winChallenge("ممتاز! رتّبتِ المعلومة بشكل صحيح.");
        } else {
            $("#challengeFeedback").textContent =
                "راجعي الإجابة وحاولي مرة أخرى.";
        }
    });
}

/* التحدي الثالث: اكتشاف الحكم */

const ruleChallenges = [
    {
        example: "مِنْ هَادٍ",
        answer: "الإظهار الحلقي",
        options: [
            "الإظهار الحلقي",
            "الإقلاب",
            "الإخفاء الحقيقي"
        ]
    },
    {
        example: "مِنْ بَعْدِ",
        answer: "الإقلاب",
        options: [
            "الإدغام",
            "الإقلاب",
            "الإظهار الحلقي"
        ]
    },
    {
        example: "لَهُمْ مَا",
        answer: "الإدغام الشفوي",
        options: [
            "الإظهار الشفوي",
            "الإخفاء الشفوي",
            "الإدغام الشفوي"
        ]
    },
    {
        example: "إِنَّ",
        answer: "غنة النون المشددة",
        options: [
            "غنة النون المشددة",
            "الإقلاب",
            "المد الطبيعي"
        ]
    }
];

function startIdentifyRuleChallenge() {
    const item = ruleChallenges[
        Math.floor(Math.random() * ruleChallenges.length)
    ];

    openChallenge(
        "🔎 اكتشفي الحكم",
        `
            <p>ما الحكم التجويدي في المثال التالي؟</p>

            <div class="rule-example">
                ${escapeHTML(item.example)}
            </div>

            <div class="challenge-options">
                ${item.options.map((option) => `
                    <button class="secondary-btn"
                            data-rule-answer="${escapeHTML(option)}">
                        ${escapeHTML(option)}
                    </button>
                `).join("")}
            </div>
        `
    );

    $$("[data-rule-answer]").forEach((button) => {
        button.addEventListener("click", () => {
            if (button.dataset.ruleAnswer === item.answer) {
                winChallenge("صحيح! تعرّفتِ على الحكم 🌷");
            } else {
                $("#challengeFeedback").textContent =
                    "ليست الإجابة الصحيحة، حاولي مرة أخرى.";
            }
        });
    });
}

/* =====================================================
   12. الأوسمة التعليمية
   ===================================================== */

function updateBadges() {
    const beginner = $("#badgeBeginner");
    const memorization = $("#badgeMemorization");
    const lessonBadge = $("#badgeLessons");
    const quizBadge = $("#badgeQuiz");

    const allLessonsCompleted =
        state.completedLessons.length >= Object.keys(lessons).length;

    if (beginner) {
        beginner.classList.toggle(
            "unlocked",
            state.learnedVerses.length > 0 ||
            state.completedLessons.length > 0 ||
            state.quizAttempts > 0
        );
    }

    if (memorization) {
        memorization.classList.toggle(
            "unlocked",
            state.learnedVerses.length >= 5
        );
    }

    if (lessonBadge) {
        lessonBadge.classList.toggle(
            "unlocked",
            allLessonsCompleted
        );
    }

    if (quizBadge) {
        quizBadge.classList.toggle(
            "unlocked",
            state.quizAttempts > 0
        );
    }
}

/* =====================================================
   13. المفضّلة
   ===================================================== */

function renderFavorites() {
    const container = $("#favoritesContent");
    if (!container) return;

    const activeTab = state.favoriteTab || "verses";

    $$(".favorite-tab").forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.fav === activeTab
        );
    });

    if (activeTab === "verses") {
        renderFavoriteVerses(container);
    } else if (activeTab === "lessons") {
        renderFavoriteLessons(container);
    } else if (activeTab === "notes") {
        renderFavoriteNotes(container);
    }
}

function renderFavoriteVerses(container) {
    const favoriteItems = verses.filter((verse) =>
        state.favoriteVerses.includes(verse.id)
    );

    if (!favoriteItems.length) {
        container.innerHTML = `
            <div class="empty-message">
                💗 لم تضيفي أي بيت إلى المفضّلة بعد.
            </div>
        `;
        return;
    }

    container.innerHTML = favoriteItems.map((verse) => `
        <article class="verse-card">
            <div class="verse-card-top">
                <span class="verse-number">البيت ${verse.id}</span>
                <span>${escapeHTML(verse.chapter)}</span>
            </div>

            <div class="verse-text">
                <p>${escapeHTML(verse.first)}</p>
                <p>${escapeHTML(verse.second)}</p>
            </div>

            <button class="secondary-btn"
                    data-action="details"
                    data-id="${verse.id}">
                💡 شرح البيت
            </button>

            <button class="icon-action"
                    data-action="favorite-verse"
                    data-id="${verse.id}">
                إزالة 💔
            </button>
        </article>
    `).join("");
}

function renderFavoriteLessons(container) {
    const favoriteItems = state.favoriteLessons;

    if (!favoriteItems.length) {
        container.innerHTML = `
            <div class="empty-message">
                📚 لم تضيفي أي درس إلى المفضّلة بعد.
            </div>
        `;
        return;
    }

    container.innerHTML = favoriteItems.map((id) => {
        const lesson = lessons[id];
        if (!lesson) return "";

        return `
            <article class="lesson-card">
                <span class="lesson-symbol">${lesson.icon}</span>
                <h4>${escapeHTML(lesson.title)}</h4>
                <p>${escapeHTML(lesson.category)}</p>

                <button class="secondary-btn"
                        data-open-lesson="${escapeHTML(id)}">
                    فتح الدرس
                </button>

                <button class="icon-action"
                        data-remove-lesson="${escapeHTML(id)}">
                    إزالة 💔
                </button>
            </article>
        `;
    }).join("");
}

function renderFavoriteNotes(container) {
    const note = state.notes.trim();

    if (!note) {
        container.innerHTML = `
            <div class="empty-message">
                📝 لا توجد ملاحظات محفوظة بعد.
                يمكنك كتابة ملاحظاتك في صفحة تقدّمي.
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <article class="note-card">
            <h3>📔 ملاحظاتي</h3>
            <p>${escapeHTML(note).replace(/\n/g, "<br>")}</p>
            <button class="secondary-btn" data-go="progress">
                تعديل الملاحظات
            </button>
        </article>
    `;
}

function initializeFavoriteTabs() {
    $$(".favorite-tab").forEach((button) => {
        button.addEventListener("click", () => {
            state.favoriteTab = button.dataset.fav;
            saveState();
            renderFavorites();
        });
    });
}

/* =====================================================
   14. التقدّم والإحصائيات
   ===================================================== */

function updateProgress() {
    const totalVerses = verses.length;
    const learnedCount = state.learnedVerses.length;
    const completedCount = state.completedLessons.length;
    const totalLessons = Object.keys(lessons).length;

    const versePercent = percentage(learnedCount, totalVerses);
    const lessonPercent = percentage(completedCount, totalLessons);

    const overall = Math.round(
        (versePercent + lessonPercent) / 2
    );

    if ($("#totalVerses")) {
        $("#totalVerses").textContent = totalVerses;
    }

    if ($("#completedLessons")) {
        $("#completedLessons").textContent = completedCount;
    }

    if ($("#quizScore")) {
        $("#quizScore").textContent = state.quizScore;
    }

    if ($("#favoriteCount")) {
        $("#favoriteCount").textContent =
            state.favoriteVerses.length +
            state.favoriteLessons.length;
    }

    if ($("#matnProgressText")) {
        $("#matnProgressText").textContent = `${versePercent}%`;
    }

    if ($("#matnProgressBar")) {
        $("#matnProgressBar").style.width = `${versePercent}%`;
    }

    if ($("#learnedVersesCount")) {
        $("#learnedVersesCount").textContent =
            `${learnedCount} / ${totalVerses}`;
    }

    if ($("#versesProgress")) {
        $("#versesProgress").style.width = `${versePercent}%`;
    }

    if ($("#lessonsProgressText")) {
        $("#lessonsProgressText").textContent =
            `${lessonPercent}%`;
    }

    if ($("#lessonsProgress")) {
        $("#lessonsProgress").style.width =
            `${lessonPercent}%`;
    }

    if ($("#totalPoints")) {
        $("#totalPoints").textContent = state.quizScore;
    }

    if ($("#overallProgressText")) {
        $("#overallProgressText").textContent = `${overall}%`;
    }

    if ($("#overallProgress")) {
        $("#overallProgress").style.background =
            `conic-gradient(#a56acb ${overall * 3.6}deg, #eadcf4 0deg)`;
    }

    updateBadges();
}

/* =====================================================
   15. دفتر المراجعة
   ===================================================== */

function initializeNotes() {
    const notesArea = $("#revisionNotes");
    if (!notesArea) return;

    notesArea.value = state.notes || "";

    $("#saveNotes")?.addEventListener("click", () => {
        state.notes = notesArea.value;

        saveState();

        if ($("#notesMessage")) {
            $("#notesMessage").textContent =
                "💗 تم حفظ ملاحظاتك بنجاح.";
        }

        showToast("تم حفظ الملاحظات 💾");
        renderFavorites();
    });
}

/* =====================================================
   16. الوضع الليلي
   ===================================================== */

function applyTheme() {
    const isDark = state.theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    const button = $("#themeBtn");

    if (button) {
        button.textContent = isDark ? "☀️" : "🌙";
    }
}

function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";

    saveState();
    applyTheme();
}

/* =====================================================
   17. إعادة ضبط التقدّم
   ===================================================== */

function resetProgress() {
    const confirmed = window.confirm(
        "هل تريدين فعلًا إعادة ضبط التقدّم والمفضّلة والملاحظات والنقاط؟"
    );

    if (!confirmed) return;

    const savedTheme = state.theme;

    state = {
        ...defaultState,
        theme: savedTheme
    };

    saveState();

    if ($("#revisionNotes")) {
        $("#revisionNotes").value = "";
    }

    if ($("#notesMessage")) {
        $("#notesMessage").textContent = "";
    }

    closeVerseDetails();
    closeLesson();
    closeChallenge();

    renderVerses();
    renderFavorites();
    updateProgress();
    applyTheme();

    showToast("تمت إعادة ضبط التقدّم.");
}

/* =====================================================
   18. ربط الأزرار والأحداث
   ===================================================== */

function initializeEvents() {

    /* البحث والتصفية */
    $("#searchVerse")?.addEventListener("input", renderVerses);
    $("#verseFilter")?.addEventListener("change", renderVerses);

    /* تفاصيل الأبيات */
    $("#closeVerseDetails")?.addEventListener(
        "click",
        closeVerseDetails
    );

    $("#markVerseLearned")?.addEventListener("click", () => {
        if (currentVerseId !== null) {
            toggleLearnedVerse(currentVerseId);
        }
    });

    $("#favoriteVerseBtn")?.addEventListener("click", () => {
        if (currentVerseId !== null) {
            toggleFavoriteVerse(currentVerseId);
        }
    });

    /* الدروس */
    $("#closeLesson")?.addEventListener("click", closeLesson);
    $("#completeLesson")?.addEventListener(
        "click",
        toggleCompleteLesson
    );

    /* الاختبارات */
    $("#startQuiz")?.addEventListener("click", startQuiz);
    $("#nextQuestion")?.addEventListener("click", nextQuestion);
    $("#retryQuiz")?.addEventListener("click", resetQuizView);

    /* التحديات */
    $("#completeVerseChallenge")?.addEventListener(
        "click",
        startCompleteVerseChallenge
    );

    $("#wordOrderChallenge")?.addEventListener(
        "click",
        startWordOrderChallenge
    );

    $("#identifyRuleChallenge")?.addEventListener(
        "click",
        startIdentifyRuleChallenge
    );

    $("#closeChallenge")?.addEventListener(
        "click",
        closeChallenge
    );

    /* المظهر */
    $("#themeBtn")?.addEventListener("click", toggleTheme);

    /* المفضلة */
    initializeFavoriteTabs();

    /* الملاحظات */
    initializeNotes();

    /* إعادة ضبط التقدّم */
    $("#resetProgress")?.addEventListener(
        "click",
        resetProgress
    );

    /* أزرار البطاقات التي تُنشأ بواسطة JavaScript */
    document.addEventListener("click", (event) => {
        const detailsButton = event.target.closest(
            '[data-action="details"]'
        );

        if (detailsButton) {
            openVerseDetails(detailsButton.dataset.id);
            return;
        }

        const favoriteButton = event.target.closest(
            '[data-action="favorite-verse"]'
        );

        if (favoriteButton) {
            toggleFavoriteVerse(favoriteButton.dataset.id);
            return;
        }

        const lessonButton = event.target.closest(
            "[data-open-lesson]"
        );

        if (lessonButton) {
            openLesson(lessonButton.dataset.openLesson);
            return;
        }

        const removeLessonButton = event.target.closest(
            "[data-remove-lesson]"
        );

        if (removeLessonButton) {
            toggleFavoriteLesson(
                removeLessonButton.dataset.removeLesson
            );
            return;
        }

        const goButton = event.target.closest("[data-go]");

        if (goButton) {
            openPage(goButton.dataset.go);
        }
    });
}

/* =====================================================
   19. بدء التطبيق
   ===================================================== */

function initializeApp() {
    initializeNavigation();
    initializeLessonCards();
    initializeEvents();

    renderVerses();
    renderFavorites();
    updateProgress();

    applyTheme();

    if ($("#revisionNotes")) {
        $("#revisionNotes").value = state.notes || "";
    }

    setHidden($("#loadingScreen"), true);

    console.log("🌸 Tuhfat Al-Atfal App is ready!");
    console.log("عدد الأبيات:", verses.length);
    console.log("عدد الدروس:", Object.keys(lessons).length);
}

/* =====================================================
   20. واجهة التطبيق
   ===================================================== */

window.TuhfaApp = {
    verses,
    lessons,

    getVerses() {
        return verses;
    },

    getLessons() {
        return lessons;
    },

    getProgress() {
        return {
            learnedVerses: state.learnedVerses.length,
            totalVerses: verses.length,
            completedLessons: state.completedLessons.length,
            totalLessons: Object.keys(lessons).length,
            quizScore: state.quizScore,
            quizAttempts: state.quizAttempts,
            challengeWins: state.challengeWins
        };
    },

    openPage,
    openLesson,
    renderVerses,
    updateProgress
};

/* =====================================================
   تشغيل التطبيق بعد تحميل الصفحة
   ===================================================== */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp);
} else {
    initializeApp();
}
