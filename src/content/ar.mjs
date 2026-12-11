const p = (html) => ({ type: "p", html });
const h3 = (html) => ({ type: "h3", html });
const ol = (items) => ({ type: "ol", items });
const ul = (items) => ({ type: "ul", items });
const note = (html, tone) => ({ type: "note", html, tone });
const table = (headers, rows, caption) => ({ type: "table", headers, rows, caption });
const figure = (src, alt, caption) => ({ type: "figure", src, alt, caption });
const cards = (items) => ({ type: "cards", items });

export const pages = [
  {
    slug: "",
    nav: "البدء",
    kicker: "ابدأ من هنا",
    title: "البدء مع RAFAAH.ai",
    description: "سجّل الدخول إلى RAFAAH.ai عبر جوجل، وتعرّف على شريط التنقل، وبدّل بين العربية والإنجليزية.",
    lede: "يتابع RAFAAH.ai الأسهم والعملات الرقمية والعقارات والنقد والودائع الثابتة والمعادن الثمينة في لوحة واحدة، مع الدخل الساكن والزكاة والتقرير الشهري ومزامنة حسابات الوساطة.",
    appPath: "",
    sections: [
      {
        id: "sign-in",
        title: "تسجيل الدخول عبر جوجل",
        blocks: [
          p("التسجيل يتم عبر جوجل فقط."),
          ol([
            "افتح <a href=\"https://app.rafaah.ai\">app.rafaah.ai</a>. ينقلك التطبيق إلى صفحة الدخول: <bdi>/en/login</bdi> بالإنجليزية أو <bdi>/ar/login</bdi> بالعربية.",
            "عنوان الصفحة: <strong>كل ثروتك. لوحة واحدة.</strong> وتحتها ست بطاقات عن تطور المحفظة، وتوزيع الأصول، وتتبع الأرباح والخسائر، والدخل، وتقرير الثروة الشهري، ومزامنة الوسطاء مع Binance وAlpaca وIBKR.",
            "اضغط <strong>المتابعة باستخدام جوجل</strong>. في الإنجليزية الزر <bdi>Continue with Google</bdi>.",
            "في صفحة جوجل اختر الحساب الذي تريد استخدامه. هذا الدليل لا يشرح حقول جوجل نفسها.",
            "بعد إتمام جوجل تُفتح لوحة التحكم.",
          ]),
          p("أسماء البطاقات الست في الواجهة الإنجليزية:"),
          ul([
            "<bdi>Portfolio evolution</bdi>",
            "<bdi>Allocation breakdown</bdi>",
            "<bdi>P&amp;L tracking</bdi>",
            "<bdi>Passive income</bdi>",
            "<bdi>Monthly wealth report</bdi>",
            "<bdi>Broker auto-sync</bdi>",
          ]),
          p("أسفل زر الدخول عبارة بأن البدء مجاني ومن دون بطاقة. أيقونة الكرة الأرضية في زاوية الصفحة تبدّل لغة شاشة الدخول قبل أن تسجّل."),
          figure(
            "/images/login-ar.png",
            "صفحة الدخول العربية العامة لتطبيق RAFAAH.ai، باتجاه من اليمين إلى اليسار، وعنوان كل ثروتك. لوحة واحدة، وزر المتابعة باستخدام جوجل.",
            "صفحة الدخول العربية العامة. الأرقام الظاهرة على البطاقات جزء من شاشة التعريف، وليست محفظة أحد.",
          ),
          note("<p>في الإنجليزية العنوان <bdi>All your wealth. One dashboard.</bdi> والزر <bdi>Continue with Google</bdi>، وتذييل الصفحة يقول <bdi>Free to start · no card required</bdi>.</p>"),
        ],
      },
      {
        id: "navigation",
        title: "تخطيط التنقل",
        blocks: [
          p("بعد تسجيل الدخول يبقى الشريط نفسه أعلى التطبيق."),
          ul([
            "شعار <strong>RAFAAH.ai</strong> يعيدك إلى لوحة التحكم.",
            "<strong>لوحة التحكم</strong> — ملخص المحفظة. بالإنجليزية <bdi>Dashboard</bdi>.",
            "<strong>النظرة المالية</strong> — الدخل والدين والمصروفات وصافي الدخل. بالإنجليزية <bdi>Financial Overview</bdi>.",
            "<strong>إضافة الأصول</strong> — نقد أو أسهم أو عقار أو عملات رقمية أو معادن ثمينة، أو استيراد ملف CSV. بالإنجليزية <bdi>Add Asset</bdi>.",
            "<strong>الأسعار</strong> — خطط Starter وInvestor وWhale. بالإنجليزية <bdi>Pricing</bdi>.",
            "<strong>تواصل معنا</strong> — راسل الدعم. بالإنجليزية <bdi>Contact Us</bdi>.",
            "أيقونة الكرة الأرضية تفتح <strong>English</strong> و<strong>العربية</strong>.",
            "زر الحساب يعرض حرفًا من اسمك. يفتح <bdi>My Account</bdi> ثم <strong>الإعدادات</strong> و<bdi>Sign Out</bdi>.",
          ]),
          p("تذييل التطبيق يقول «All rights reserved. © RAFAAH 2026» ويحوي رابط <bdi>RAFAAH AI Knowledge Center</bdi>."),
          note("<p>الأرقام داخل التطبيق تخص حسابك. هذا الدليل لا يعرض أرصدة ولا أرقام حسابات ولا عناوين بريد. العملة الافتراضية في المنتج هي الدرهم الإماراتي (AED)، ويمكن تغيير <bdi>Default account currency</bdi> من الإعدادات ← البيانات الشخصية.</p>"),
        ],
      },
      {
        id: "language",
        title: "تبديل اللغة",
        blocks: [
          ol([
            "اضغط أيقونة الكرة الأرضية في الشريط العلوي.",
            "اختر <strong>English</strong> أو <strong>العربية</strong>. القائمتان ظاهرتان معًا.",
            "يتبدل عنوان الصفحة بين <bdi>/en</bdi> و<bdi>/ar</bdi>. الصفحات العربية تنعكس من اليمين إلى اليسار.",
          ]),
          p("بعض الأرقام في العربية تظهر بالأرقام الهندية. بطاقة الزكاة قد تعرض العملة «د.إ.» بينما تبقي شاشات أخرى الاختصار AED. بعض تسميات الرسم البياني قد تبقى بالإنجليزية. التحية في لوحة التحكم <strong>مرحبا</strong>، وفي صفحة إضافة الأصول قد تظهر التحية <strong>سلام</strong>."),
        ],
      },
      {
        id: "topics",
        title: "إلى أين بعد ذلك",
        blocks: [
          cards([
            { href: "{{dashboard}}", title: "لوحة التحكم", text: "قيمة المحفظة والدخل الساكن والزكاة والتقرير الشهري والرسم البياني." },
            { href: "{{assets}}", title: "الأصول والعمليات", text: "افتح فئة الأصل ثم اعرض العملية أو عدّلها أو احذفها." },
            { href: "{{financial-overview}}", title: "النظرة المالية", text: "الدخل والدين والمصروفات وصافي الدخل وإضافة دين." },
            { href: "{{add-asset}}", title: "إضافة الأصول", text: "النقد والودائع الثابتة والأسهم والعملات والعقار والمعادن وملف CSV." },
            { href: "{{linking}}", title: "ربط وسيط", text: "IBKR وAlpaca وBinance وBinance.US بصلاحية قراءة فقط." },
            { href: "{{settings}}", title: "الإعدادات", text: "البيانات والمالية والخطط والدعوات وحذف الحساب." },
            { href: "{{pricing}}", title: "الأسعار", text: "Starter وInvestor وWhale، شهريًا أو سنويًا." },
            { href: "{{contact}}", title: "تواصل معنا", text: "أرسل رسالة. الرد في العادة خلال 24 ساعة." },
            { href: "{{faq}}", title: "الأسئلة الشائعة", text: "لماذا تختلف قيمة المحفظة عن الرسم، وأسئلة مشابهة." },
          ]),
        ],
      },
    ],
  },
  {
    slug: "dashboard",
    nav: "لوحة التحكم",
    kicker: "الشاشة الرئيسية",
    title: "لوحة التحكم",
    description: "كيف تقرأ قيمة المحفظة وإجمالي الأرباح والدخل الساكن والزكاة والتقرير الشهري ورسم القيمة وجدول المحفظة.",
    lede: "لوحة التحكم هي ملخص المحفظة في شاشة واحدة. الإنجليزية على /en والعربية على /ar.",
    appPath: "",
    sections: [
      {
        id: "cards",
        title: "بطاقات الملخص",
        blocks: [
          p("تحت التحية وتسمية <bdi>Portfolio</bdi> تظهر ثلاث بطاقات."),
          ul([
            "<strong>قيمة المحفظة</strong> (<bdi>Portfolio value</bdi>) — مجموع كل فئات الأصول، مع رسم صغير. هذا المجموع يشمل النقد والعقار.",
            "<strong>إجمالي الأرباح</strong> (<bdi>Total profit</bdi>) — الربح أو الخسارة مع نسبة صعود أو هبوط منذ البداية.",
            "<strong>الدخل الساكن</strong> (<bdi>Passive income</bdi>) — مفتاح <strong>شهري / سنوي</strong> (<bdi>Monthly / Yearly</bdi>). يبدّل عرض الرقم بين الشهر والسنة ولا يعدّل أي أصل.",
          ]),
          h3("عرض الدخل الساكن سنويًا"),
          ol([
            "جد بطاقة <strong>الدخل الساكن</strong>.",
            "حوّل المفتاح إلى <strong>سنوي</strong>.",
            "أعده إلى <strong>شهري</strong> عندما تريد الرقم الشهري.",
          ]),
        ],
      },
      {
        id: "footnotes",
        title: "العبارات تحت البطاقات",
        blocks: [
          p("عبارات قصيرة تحت البطاقات تشرح طريقة الحساب. في النسخة الإنجليزية الموثّقة نصوصها كالتالي، والمعنى بالعربية بجانبها:"),
          ul([
            "<bdi>Across</bdi> ثم عدد فئات الأصول: يظهر عدد الفئات الداخلة في العرض.",
            "<bdi>Total profit/loss is calculated since inception.</bdi> إجمالي الربح أو الخسارة محسوب منذ البداية.",
            "<bdi>Cash and real estate assets are not included in the total profit.</bdi> النقد والعقارات غير داخلين في إجمالي الأرباح.",
            "<bdi>Real estate passive income is based on the rents values.</bdi> الدخل الساكن من العقار مبني على قيم الإيجار.",
            "<bdi>Dividends' passive income is based on the last ex-dividend announcement.</bdi> دخل التوزيعات مبني على آخر إعلان لخلوّ السهم من الأرباح، ويليه شهر آخر تحديث.",
            "<bdi>Fixed deposits passive income is based on the interest rate and deposit amount till the maturity date.</bdi> دخل الودائع الثابتة مبني على نسبة الفائدة ومبلغ الوديعة حتى تاريخ الاستحقاق.",
          ]),
        ],
      },
      {
        id: "zakat",
        title: "الزكاة",
        blocks: [
          p("شريط <strong>الزكاة</strong> (<bdi>Zakat</bdi>) يعرض الأيام المتبقية حتى استحقاق الزكاة، مع رابط <bdi>Show Zakat details</bdi>. الشريط نفسه يظهر أيضًا في صفحة إضافة الأصول. الحاسبة ضمن خطة Whale. راجع <a href=\"{{pricing}}\">الأسعار</a>."),
          ol([
            "اضغط <bdi>Show Zakat details</bdi>. التفاصيل تنفتح داخل الصفحة نفسها، من دون نافذة منبثقة.",
            "اقرأ <bdi>Progress toward the nisab</bdi>، وصافي الثروة الخاضعة للزكاة، و<bdi>Nisab (85g of gold)</bdi>، و<bdi>Estimated Zakat</bdi>، وتاريخ الاستحقاق بالهجري والميلادي.",
            "اضغط <bdi>View full breakdown</bdi> لمزيد من التفصيل: مجموع النقد والذهب والفضة، و<bdi>Deductible debts</bdi>.",
          ]),
          note("<p>التنبيه يقول إن الرقم تقدير، ويطلب تأكيد الزكاة مع مختص مؤهل. عامل الرقم بوصفه دليلًا لا فتوى.</p>"),
        ],
      },
      {
        id: "monthly-report",
        title: "التقرير الشهري",
        blocks: [
          p("<strong>التقرير الشهري</strong> (<bdi>Monthly Report</bdi>) ميزة في خطة Whale. يفتح نافذة عنوانها <bdi>Your Monthly Report</bdi> عن الشهر السابق."),
          ol([
            "من لوحة التحكم اضغط <strong>التقرير الشهري</strong>.",
            "اقرأ البطاقة. العنوان يصف حركة الثروة خلال ذلك الشهر. بجانب <bdi>Profit &amp; loss this month</bdi> أيقونة معلومات: النقد والعقار مستبعدان من هذه النسبة.",
            "تحت <bdi>Asset Allocation</bdi> بدّل بين <bdi>Percentage</bdi> و<bdi>Numbers</bdi>. الفئات المعروضة: النقد، والعقار، والعملات الرقمية، والمعادن، والأسهم.",
            "اضغط <bdi>Close</bdi> عند الانتهاء.",
          ]),
          p("زرا <bdi>Share</bdi> و<bdi>Download</bdi> يشاركان التقرير أو ينزّلانه. لم تُفتح شاشة المشاركة ولا الملف في هذا الدليل، فاتبع ما يعرضه التطبيق."),
        ],
      },
      {
        id: "chart",
        title: "رسم القيمة والمدد",
        blocks: [
          p("الرسم بعنوان <bdi>Current value</bdi>. يعرض القيمة والتغيّر بالمبلغ وبالنسبة، وتبويبات المدة: <bdi>1 Week</bdi> و<bdi>1 Month</bdi> و<bdi>3 Months</bdi> و<bdi>6 Months</bdi> و<bdi>Year to Date</bdi> و<bdi>1 Year</bdi> و<bdi>5 Years</bdi> و<bdi>Max</bdi>. في العربية يبدأ الصف بـ <strong>أسبوع واحد</strong> وينتهي بـ <strong>الحد الأقصى</strong>."),
          p("بجانب الرسم: <bdi>Period high</bdi> و<bdi>Period low</bdi> و<bdi>Average</bdi>. خط المتوسط منقّط داخل المساحة."),
          ol([
            "لتغيير المدة اضغط تبويبًا أعلى الرسم.",
            "للتكبير اسحب أفقيًا على الرسم. العبارة تقول: <bdi>Drag horizontally on the chart to zoom into a date range.</bdi>",
          ]),
          note("<p>النقد والعقار غير داخلين في تطوّر المحفظة، لذلك <bdi>Current value</bdi> على الرسم ليس رقم بطاقة <strong>قيمة المحفظة</strong>. انظر <a href=\"{{faq}}#value-vs-chart\">لماذا يختلف الرقمان</a>.</p>"),
        ],
      },
      {
        id: "table",
        title: "جدول المحفظة",
        blocks: [
          p("الأعمدة: <bdi>Name</bdi> و<bdi>Value</bdi> و<bdi>Gain</bdi> و<bdi>Allocation</bdi> وسهم. الصفوف: <strong>نقد</strong> و<strong>أسهم</strong> و<strong>عملات رقمية</strong> و<strong>عقارات</strong> و<strong>المعادن الثمينة</strong> (الذهب والفضة). بالإنجليزية: Cash وStock وCrypto وReal Estate وPrecious Metals."),
          ul([
            "رابط <bdi>Add Asset</bdi> في رأس الجدول يفتح شاشة إضافة الأصول.",
            "اضغط الصف لفتح فئة الأصل.",
            "عمود <bdi>Gain</bdi> للنقد والعقار يبقى 0.00%. هاتان الفئتان خارج إجمالي الأرباح.",
          ]),
        ],
      },
    ],
  },
  {
    slug: "assets",
    nav: "الأصول والعمليات",
    kicker: "المحفظة",
    title: "فئات الأصول والعمليات",
    description: "افتح الأسهم أو العملات الرقمية أو النقد أو العقار أو المعادن الثمينة، ثم اعرض العملية أو عدّلها أو احذفها.",
    lede: "كل صف في لوحة التحكم يفتح فئة أصل. من هناك ترى المجموعات، وتفتح الحيازة، وتستخدم أيقونات المعلومات والتعديل والحذف على العملية.",
    appPath: "/stocks",
    sections: [
      {
        id: "pages",
        title: "فتح فئة أصل",
        blocks: [
          ol([
            "من لوحة التحكم اضغط صفًا في جدول المحفظة.",
            "أو افتح الفئة مباشرة: <a href=\"{{app:/stocks}}\">الأسهم</a>، <a href=\"{{app:/crypto}}\">العملات الرقمية</a>، <a href=\"{{app:/cash}}\">النقد</a>، <a href=\"{{app:/real-estate}}\">العقار</a>، أو <a href=\"{{app:/precious-metals}}\">المعادن الثمينة</a>.",
          ]),
          p("تظهر الصفحة عنوان الفئة وزر <bdi>Add Asset</bdi> الذي يفتح نموذج الإضافة الخاص بها. رابط <bdi>Back</bdi> يعيدك نحو لوحة التحكم."),
        ],
      },
      {
        id: "evolution",
        title: "رسم التطور",
        blocks: [
          p("الأسهم والعملات الرقمية والمعادن الثمينة تعرض رسم <bdi>Evolution</bdi> بتبويبات المدة نفسها وإحصاءات القمة والدنى والمتوسط."),
          p("النقد والعقار ليسا ضمن تطوّر المحفظة. يظهر بدل الرسم فراغ عنوانه <bdi>No Asset Data</bdi> ونصه: <bdi>Your asset evolution will appear here once you start adding assets… Start adding assets to see your progress.</bdi> إضافة أصول لهاتين الفئتين لا تحوّل هذا الفراغ إلى رسم."),
        ],
      },
      {
        id: "groups",
        title: "المجموعات",
        blocks: [
          p("تحت الرسم تُجمَّع الحيازات بحسب <bdi>Grouped by</bdi>: السهم أو الصندوق، أو اسم العملة، أو اسم البنك، أو نوع العقار، أو العيار. الرسم الدائري يقول <bdi>Click to view details</bdi>."),
          p("مربعات الملخص: <bdi>Groups</bdi> و<bdi>Total transactions/accounts</bdi> و<bdi>Total value</bdi> و<bdi>Avg profit</bdi> أو <bdi>Avg interest</bdi>."),
          table(
            ["الفئة", "أعمدة الجدول"],
            [
              ["الأسهم والعملات والمعادن", "الاسم، والقيمة الحالية، ومتوسط التكلفة (DCA)، والتوزيع، والعمليات، والربح، والإجراءات"],
              ["النقد", "اسم البنك، والرصيد، والتوزيع، والفائدة، والإجراءات"],
              ["العقار", "نوع العقار، والقيمة الحالية، والتوزيع، والعمليات، والإجراءات"],
            ],
          ),
          p("القوائم الطويلة تستخدم ترقيم صفحات مثل «Page 1 of …». اضغط الصف أو السهم لفتح المجموعة. عنوان مجموعة الأسهم يكون بصيغة «Stocks –» ثم الرمز. في الصفحة زر <bdi>Sell Asset</bdi>، ورسم يقول «Showing history for» ذلك الرمز، وجدول «Transactions for» ذلك الرمز."),
          note("<p>زر <bdi>Sell Asset</bdi> لم يُفتح، لذلك لا يصف هذا الدليل نموذجه. لتسجيل بيع يدويًا، نماذج الإضافة تحوي نوع العملية <bdi>Buy</bdi> أو <bdi>Sell</bdi>.</p>"),
        ],
      },
      {
        id: "transactions",
        title: "تفاصيل العملية",
        blocks: [
          p("أعمدة جدول العمليات: <bdi>Operation</bdi> و<bdi>Cost</bdi> و<bdi>Value</bdi> و<bdi>Profit</bdi> و<bdi>Allocation</bdi> و<bdi>Operation date</bdi> و<bdi>Actions</bdi>."),
          ul([
            "أيقونة المعلومات تفتح تفاصيل للقراءة فقط.",
            "أيقونة القلم تفتح معالج التعديل.",
            "أيقونة سلة المهملات تحذف.",
          ]),
        ],
      },
      {
        id: "edit",
        title: "التعديل أو الحذف",
        blocks: [
          p("التعديل يفتح صفحة كاملة لا نافذة صغيرة، على عنوان مثل <bdi>/en/stocks/…/edit</bdi>. هو معالج الإضافة نفسه من ثلاث خطوات: <bdi>Get Started</bdi> ثم <bdi>Asset Details</bdi> ثم <bdi>Review</bdi>. الحقول معبأة مسبقًا. زر <bdi>Delete Asset</bdi> في الأعلى. <bdi>Back</bdi> و<bdi>Next</bdi> ينقلان بين الخطوات."),
          ol([
            "افتح فئة الأصل، ثم المجموعة، ثم العملية.",
            "اضغط أيقونة القلم.",
            "عدّل الحقول التي تحتاجها.",
            "اضغط <bdi>Next</bdi> حتى تصل إلى <bdi>Review</bdi>.",
            "راجع الملخص الذي يعرضه التطبيق ثم أكّد. خطوة المراجعة نفسها لم تُفتح لهذا الدليل، فاتبع الملخص على الشاشة.",
          ]),
          note("<p><bdi>Delete Asset</bdi> يحذف تلك العملية أو ذلك الأصل نهائيًا. لم تُوثَّق رسالة التأكيد، لذا اقرأ ما يعرضه التطبيق قبل المتابعة. التحذير نفسه ينطبق على أيقونة سلة المهملات.</p>", "warn"),
        ],
      },
    ],
  },
  {
    slug: "financial-overview",
    nav: "النظرة المالية",
    kicker: "التدفق النقدي",
    title: "النظرة المالية",
    description: "اقرأ الدخل الشهري والدين والمصروفات وصافي الدخل، وأضف دينًا أو عدّله.",
    lede: "النظرة المالية صورة التدفق النقدي الشهري: الدخل والدين والمصروفات وما يتبقى. لا تبويبات مدة فيها ولا رسم بياني.",
    appPath: "/financial-overview",
    sections: [
      {
        id: "summary",
        title: "مربعات الملخص",
        blocks: [
          ul([
            "<bdi>Total Income</bdi> — إجمالي الدخل في الشهر.",
            "<bdi>Monthly Debt</bdi> — الدين الشهري كنسبة من الدخل.",
            "<bdi>Total Expenses</bdi> — إجمالي المصروفات كنسبة من الدخل.",
            "<bdi>Net Income</bdi> — صافي الدخل ونسبة ما يُدَّخر.",
          ]),
          p("الراتب والمصروفات الشهرية يأتيان من <a href=\"{{settings}}#finances\">الإعدادات ← المالية الشخصية</a>. التوزيعات والإيجار وفائدة النقد تُحسب من الأصول التي تتابعها."),
        ],
      },
      {
        id: "income",
        title: "الدخل الشهري",
        blocks: [
          p("بطاقة <bdi>Monthly Income</bdi> تعرض المجموع وأربعة بنود، لكل منها أيقونة «؟»: <bdi>Salary</bdi> و<bdi>Stock dividends</bdi> و<bdi>Real Estate rent</bdi> و<bdi>Cash Interest</bdi>."),
          note("<p>أيقونات المساعدة هذه لم تُظهر نصًا مقروءًا عند مراجعة التطبيق، لذلك لا يخترع هذا الدليل نص تلميح. الراتب هو المبلغ في المالية الشخصية. البنود الثلاثة الأخرى تأتي من الأصول المتابَعة.</p>"),
        ],
      },
      {
        id: "debt",
        title: "إضافة دين أو تعديله",
        blocks: [
          p("بطاقة <bdi>Monthly Debt</bdi> تعرض المجموع، ونسبة الدين إلى الدخل، وأصل المبلغ، وقائمة الديون. <strong>إضافة دين</strong> (<bdi>Add Debt</bdi>) تفتح مربع حوار."),
          h3("إضافة دين"),
          ol([
            "اضغط <strong>إضافة دين</strong>.",
            "أدخل <bdi>Debt Title</bdi>.",
            "أدخل <bdi>Monthly Payment</bdi> وعملته.",
            "اختر <bdi>Debt Type</bdi>: <bdi>Personal Loan</bdi> أو <bdi>Car Loan</bdi> أو <bdi>Credit Card</bdi> أو <bdi>Mortgage</bdi> أو <bdi>Other</bdi>.",
            "أدخل <bdi>Principal Amount</bdi> وعملته.",
            "أضف <bdi>Notes</bdi> إن أردت. الملاحظات اختيارية.",
            "اضغط <bdi>Save</bdi>. <bdi>Cancel</bdi> يغلق المربع من دون حفظ.",
          ]),
          h3("العرض أو التعديل أو الحذف"),
          ul([
            "أيقونة المعلومات تفتح <bdi>Debt Details</bdi> للقراءة فقط. <bdi>Close</bdi> يغلقها.",
            "أيقونة القلم تفتح <bdi>Edit Debt</bdi> بالحقول نفسها. <bdi>Cancel</bdi> أو <bdi>Save</bdi>.",
            "أيقونة سلة المهملات هي زر الحذف. لم تُوثَّق شاشة تأكيد.",
          ]),
          note("<p>مجاميع الدين داخل الإعدادات ← المالية الشخصية للقراءة فقط، ومكتوب أنها تُدار من النظرة المالية. عدّل الديون هنا لا في ذلك القسم.</p>"),
        ],
      },
      {
        id: "expenses",
        title: "المصروفات وصافي الدخل",
        blocks: [
          p("<bdi>Monthly Expenses</bdi> تعرض المجموع ونسبة المصروفات إلى الدخل. مبلغ المصروفات يُعدَّل من الإعدادات ← المالية الشخصية، لا من هذه البطاقة."),
          p("<bdi>Net Income</bdi> تعرض الصافي ونسبته، والتفصيل: إجمالي الدخل ناقص الدين الشهري ناقص إجمالي المصروفات. وتعرض أيضًا <bdi>Grand Total Expenses</bdi> ونسبة ذلك الرقم إلى الدخل."),
        ],
      },
    ],
  },
  {
    slug: "add-asset",
    nav: "إضافة الأصول",
    kicker: "الإضافة",
    title: "إضافة الأصول",
    description: "أضف النقد والودائع الثابتة والأسهم والعملات الرقمية والعقار والمعادن الثمينة، أو استورد ملف CSV.",
    lede: "إضافة الأصول تطلب منك اختيار طريقة إضافة الاستثمار. شريط الزكاة الموجود في لوحة التحكم يظهر هنا أيضًا.",
    appPath: "/add-asset",
    sections: [
      {
        id: "choose",
        title: "اختيار النوع",
        blocks: [
          p("العبارة: <bdi>To get started, select how you want to add your investments.</bdi> كل نموذج إضافة معالج من ثلاث خطوات في شريط جانبي: <bdi>Get Started</bdi> ثم <bdi>Asset Details</bdi> ثم <bdi>Review</bdi>، مع <bdi>Back</bdi> و<bdi>Next</bdi>. خطوة المراجعة هي التي تحفظ. لم تُفتح لهذا الدليل، لذا راجع الملخص على الشاشة ثم أكّد."),
          note("<p>لقطات النماذج أدناه من الواجهة الإنجليزية، لأن نماذج الإضافة العربية لم تُلتقط. الخطوات والحقول هي نفسها، والتخطيط في العربية ينعكس من اليمين.</p>"),
          table(
            ["البطاقة", "طريقة الإضافة"],
            [
              ["<strong>إضافة مدخرات نقدية</strong> (<bdi>Add cash savings</bdi>)", "ربط بنك (مؤشر قريبًا) أو إدخال يدوي"],
              ["<bdi>Add stocks</bdi>", "ربط وسيط أو إدخال الصفقة يدويًا. الربط الفعلي من الإعدادات ← الحسابات المرتبطة."],
              ["<bdi>Add real estate</bdi>", "يدوي فقط"],
              ["<bdi>Add crypto</bdi>", "ربط محفظة أو إدخال يدوي. ربط المنصات الموثَّق من الحسابات المرتبطة."],
              ["<bdi>Add precious metals</bdi>", "يدوي فقط"],
              ["<bdi>Import from CSV</bdi>", "رفع جماعي، حتى 50 صفًا"],
            ],
          ),
        ],
      },
      {
        id: "cash",
        title: "النقد والودائع الثابتة",
        blocks: [
          p("لا توجد بطاقة مستقلة للوديعة الثابتة. الوديعة الثابتة نقد نوع حسابه <bdi>Fixed Deposit</bdi>. فايدتها تغذّي بطاقة الدخل الساكن."),
          p("الحقول: <bdi>Bank name</bdi>، و<bdi>Account type</bdi> (<bdi>Current</bdi> أو <bdi>Savings</bdi> أو <bdi>Fixed Deposit</bdi>)، و<bdi>Balance amount</bdi> والعملة (<bdi>USD</bdi> أو <bdi>SAR</bdi> أو <bdi>AED</bdi> أو <bdi>EGP</bdi> أو <bdi>QAR</bdi>). للوديعة الثابتة أيضًا <bdi>Interest rate (%)</bdi> و<bdi>Maturity date of the deposit</bdi>. منتقي التاريخ يفتح على تاريخ بعد سنة."),
          ol([
            "افتح <strong>إضافة الأصول</strong>.",
            "اختر <strong>إضافة مدخرات نقدية</strong>.",
            "أدخل <bdi>Bank name</bdi>.",
            "اختر <bdi>Current</bdi> أو <bdi>Savings</bdi> أو <bdi>Fixed Deposit</bdi>.",
            "أدخل <bdi>Balance amount</bdi> والعملة.",
            "إذا اخترت <bdi>Fixed Deposit</bdi> فأدخل <bdi>Interest rate (%)</bdi> و<bdi>Maturity date of the deposit</bdi>.",
            "اضغط <bdi>Next</bdi> ثم راجع وأكّد.",
          ]),
          figure(
            "/images/add-cash.png",
            "نموذج إضافة النقد مع نوع الحساب وديعة ثابتة، وحقولا نسبة الفائدة وتاريخ الاستحقاق.",
            "إضافة النقد مع اختيار الوديعة الثابتة، في خطوة Get Started. الصورة للواجهة الإنجليزية. لا تعامل التاريخ الظاهر على أنه وديعتك.",
          ),
          note("<p>عبارة ربط الحساب البنكي على بطاقة النقد معلَّمة <bdi>Soon</bdi>. استخدم الإدخال اليدوي إلى أن يتاح الربط. تبويب البنك في الحسابات المرتبطة معطّل ومعلَّم Soon أيضًا.</p>"),
        ],
      },
      {
        id: "stocks",
        title: "الأسهم",
        blocks: [
          p("في خطة Starter يمكنك متابعة 5 أسهم أمريكية. السعودية وقطر وسوق أبوظبي (ADX) تحتاج Investor أو Whale. سوق دبي (DFM) ومصر معلَّمان Coming soon. راجع <a href=\"{{pricing}}\">الأسعار</a>."),
          p("الحقول: <bdi>Select country</bdi> (مصر — Coming soon؛ الولايات المتحدة؛ السعودية؛ قطر؛ الإمارات ADX؛ الإمارات DFM — Coming soon). <bdi>Stock symbol</bdi> بحث يبقى معطّلًا حتى تختار دولة. ثم <bdi>Operation type</bdi> (<bdi>Buy</bdi> / <bdi>Sell</bdi>)، و<bdi>Date of transaction</bdi> (اليوم افتراضيًا)، و<bdi>Number of shares</bdi>، و<bdi>Cost per share</bdi> (يُقترح سعر السوق الحي) مع العملة، و<bdi>Broker fee</bdi> الاختياري مع العملة."),
          ol([
            "اختر الدولة.",
            "ابحث عن رمز السهم.",
            "اختر <bdi>Buy</bdi> أو <bdi>Sell</bdi>.",
            "حدّد التاريخ.",
            "أدخل عدد الأسهم.",
            "أدخل تكلفة السهم. يمكنك الإبقاء على السعر الحي المقترح أو استبداله.",
            "أدخل عمولة الوسيط إن وُجدت. الحقل اختياري.",
            "اضغط <bdi>Next</bdi> ثم راجع وأكّد.",
          ]),
          note("<p>نموذج الأسهم يتحدث عن ربط حساب الوساطة. الربط الموثَّق موجود في <a href=\"{{linking}}\">الإعدادات ← الحسابات المرتبطة</a>، لا داخل هذا النموذج.</p>"),
        ],
      },
      {
        id: "crypto",
        title: "العملات الرقمية",
        blocks: [
          p("العملات الرقمية تحتاج Investor أو Whale. الحقول على غرار صفقة الأسهم: <bdi>Crypto symbol</bdi>، ونوع العملية شراء أو بيع، والتاريخ، و<bdi>Quantity</bdi>، و<bdi>Purchase price</bdi> (سعر السوق الحي) مع العملة، و<bdi>Broker fee</bdi> مع العملة."),
          ol([
            "افتح <strong>إضافة الأصول</strong> واختر <bdi>Add crypto</bdi>.",
            "أدخل الرمز، والشراء أو البيع، والتاريخ، والكمية.",
            "أدخل سعر الشراء، وعمولة الوسيط إن لزم.",
            "اضغط <bdi>Next</bdi> ثم راجع وأكّد.",
          ]),
          p("لمزامنة Binance أو Binance.US بدل كتابة الصفقات، استخدم <a href=\"{{linking}}\">الحسابات المرتبطة</a>. تلك المزامنة لا تستورد ما قبل لحظة الربط."),
        ],
      },
      {
        id: "real-estate",
        title: "العقار",
        blocks: [
          p("العقار إدخال يدوي فقط. أرقام الإيجار تغذّي الدخل الساكن. الحقول بالترتيب:"),
          ul([
            "<bdi>Country</bdi>: مصر أو قطر أو السعودية أو الإمارات أو الولايات المتحدة.",
            "<bdi>City</bdi> و<bdi>District</bdi> و<bdi>Location</bdi>.",
            "<bdi>Property type</bdi>: <bdi>Apartment</bdi> أو <bdi>Commercial</bdi> أو <bdi>Land</bdi> أو <bdi>Villa</bdi>.",
            "<bdi>Area</bdi> بوحدة <bdi>Sq. M</bdi> أو <bdi>Sq. Ft</bdi>.",
            "<bdi>Name</bdi>.",
            "نوع العملية: شراء أو بيع. عند البيع يصبح عنوان التاريخ <bdi>Date of selling</bdi>.",
            "التاريخ.",
            "<bdi>Cost including closing fees</bdi> والعملة. عند البيع يصبح الحقل <bdi>Selling price</bdi>.",
          ]),
          ol([
            "افتح <strong>إضافة الأصول</strong> واختر <bdi>Add real estate</bdi>.",
            "املأ الحقول أعلاه.",
            "اضغط <bdi>Next</bdi> ثم راجع وأكّد.",
          ]),
        ],
      },
      {
        id: "metals",
        title: "المعادن الثمينة",
        blocks: [
          p("المعادن الثمينة إدخال يدوي فقط، وتحتاج Investor أو Whale. الحقول:"),
          ul([
            "نوع العملية: شراء أو بيع.",
            "<bdi>Precious metal type</bdi>: ذهب أو فضة (<bdi>Gold</bdi> / <bdi>Silver</bdi>).",
            "التاريخ.",
            "<bdi>Carat</bdi>: 24K أو 23K أو 22K أو 21.6K أو 21K أو 18K أو 16K أو 14K أو 12K أو 10K أو 9K أو 8K أو 6K.",
            "<bdi>Weight</bdi> بالغرام أو الأونصة أو الكيلوغرام. العبارة تقول إن الوزن يمكن أن يكون كسريًا (<bdi>Can be fractional</bdi>).",
            "<bdi>Purchase price per gram</bdi>، معبّأ مسبقًا بسعر السوق الحي، مع العملة.",
            "<bdi>Total price (including manufacturing fees)</bdi> مع العملة.",
          ]),
          ol([
            "افتح <strong>إضافة الأصول</strong> واختر <bdi>Add precious metals</bdi>.",
            "اختر الشراء أو البيع، ثم الذهب أو الفضة، والتاريخ، والعيار.",
            "أدخل الوزن. الكسر مسموح.",
            "راجع سعر الغرام وأدخل السعر الإجمالي شامل رسوم التصنيع.",
            "اضغط <bdi>Next</bdi> ثم راجع وأكّد.",
          ]),
          figure(
            "/images/add-metals.png",
            "نموذج إضافة المعادن الثمينة في خطوة Asset Details، مع نوع العملية والمعدن والعيار والوزن وسعر الغرام والسعر الإجمالي.",
            "إضافة المعادن الثمينة في خطوة Asset Details. أي سعر معبّأ مسبقًا هو اقتراح سعر السوق الحي لا حيازة محفوظة. نماذج الإضافة العربية لم تُلتقط.",
          ),
        ],
      },
      {
        id: "csv",
        title: "استيراد CSV",
        blocks: [
          p("<bdi>Import from CSV</bdi> يفتح <bdi>Bulk Import Assets</bdi>. يحتاج Investor أو Whale. الحد الأقصى 50 صفًا في الرفعة الواحدة."),
          ol([
            "نزّل القالب لنوع الأصل.",
            "املأ ذلك القالب.",
            "اختر نوع الأصل نفسه وارفع الملف.",
            "راجع أخطاء التحقق ثم ارفع.",
          ]),
          p("أزرار النوع: <bdi>Stocks</bdi> و<bdi>Crypto</bdi> و<bdi>Cash (Bank)</bdi> و<bdi>Precious Metals</bdi> و<bdi>Real Estate</bdi>. واستخدم أيضًا <bdi>Download Template</bdi> وقائمة <bdi>Select Asset Type</bdi> و<bdi>Choose File</bdi> و<bdi>Validate</bdi> و<bdi>Upload</bdi>. يبقى <bdi>Upload</bdi> معطّلًا حتى اختيار ملف. رابط يعيد إلى لوحة التحكم."),
        ],
      },
    ],
  },
  {
    slug: "linking",
    nav: "ربط الوسطاء",
    kicker: "المزامنة",
    title: "ربط وسيط أو منصة",
    description: "اربط IBKR أو Alpaca أو Binance أو Binance.US أو ألغِ الربط من الإعدادات ← الحسابات المرتبطة. الصلاحية للقراءة فقط.",
    lede: "مزامنة الوسطاء ميزة في خطة Whale. مكانها الإعدادات ← الحسابات المرتبطة، لا داخل نموذج إضافة الأسهم.",
    appPath: "/settings?section=linked-accounts",
    sections: [
      {
        id: "where",
        title: "فتح الحسابات المرتبطة",
        blocks: [
          ol([
            "افتح قائمة الحساب ثم <strong>الإعدادات</strong>.",
            "اختر <strong>الحسابات المرتبطة</strong>.",
            "تصل إلى الإعدادات وقسم الحسابات المرتبطة محدد.",
          ]),
          p("ثلاثة تبويبات: <bdi>Brokerage account</bdi> و<bdi>Crypto wallet</bdi> و<bdi>Bank account</bdi>. تبويب البنك معلَّم <bdi>Soon</bdi> ومعطّل."),
        ],
      },
      {
        id: "before",
        title: "قبل أن تربط",
        blocks: [
          p("كل تبويب يبدأ بعبارة <bdi>Before you connect</bdi>. اقرأها ثم اضغط <bdi>I understand, continue</bdi>. التنبيه يغطي ثلاث نقاط:"),
          ul([
            "سلامة البيانات.",
            "الصلاحية <strong>للقراءة فقط</strong>. الربط لا يمنح الوسيط إذنًا بتحريك المال.",
            "المزامنة التلقائية تشمل العمليات من لحظة اكتمال الربط فقط. السجل الأقدم لا يُستورد. أدخل الصفقات الأقدم يدويًا من <a href=\"{{add-asset}}\">إضافة الأصول</a>.",
          ]),
        ],
      },
      {
        id: "brokers",
        title: "IBKR وAlpaca",
        blocks: [
          p("تبويب الوساطة يعرض <bdi>Interactive Brokers (IBKR)</bdi> و<bdi>Alpaca</bdi>. كل بطاقة تقول إن النطاق <bdi>All portfolios</bdi> وإن الجديد هو <bdi>New transactions after you connect (synced automatically)</bdi>."),
          ul([
            "IBKR: قد تظهر التحديثات بعد مدة تصل إلى 24 ساعة.",
            "البطاقة المربوطة تعرض <bdi>Active</bdi> و<bdi>Revoke access</bdi>.",
            "البطاقة غير المربوطة تعرض <bdi>Connect</bdi>.",
          ]),
        ],
      },
      {
        id: "exchanges",
        title: "Binance وBinance.US",
        blocks: [
          p("تبويب العملات الرقمية يعرض منصتين."),
          ul([
            "<bdi>Binance</bdi> — صفقات السوق الفورية وأوامر Convert بعملتي USDT أو USDC، غالبًا خلال نحو 30 دقيقة. عملات التسعير الأخرى، مثل FDUSD، لا تُستورد. قد تظهر العبارة <bdi>Sync delayed. Nothing has synced yet.</bdi>",
            "<bdi>Binance.US</bdi> — صفقات السوق الفورية بـ USD أو USDT أو USDC، غالبًا خلال نحو 30 دقيقة. أوامر Convert لا تُستورد.",
          ]),
          p("البطاقات المربوطة تعرض <bdi>Active</bdi> و<bdi>Revoke access</bdi>. غيرها تعرض <bdi>Connect</bdi>."),
        ],
      },
      {
        id: "connect",
        title: "الربط أو إلغاؤه",
        blocks: [
          ol([
            "افتح <strong>الإعدادات</strong> ← <strong>الحسابات المرتبطة</strong>.",
            "اختر <bdi>Brokerage account</bdi> أو <bdi>Crypto wallet</bdi>.",
            "اقرأ التنبيه واضغط <bdi>I understand, continue</bdi>.",
            "اضغط <bdi>Connect</bdi> على IBKR أو Alpaca أو Binance أو Binance.US.",
            "أكمل على شاشة المزود نفسه. تبقى الصلاحية للقراءة فقط. شاشات المزودين لم تُفتح لهذا الدليل، فاتبع خطوات المزود لا نسخة منها هنا.",
            "بعد الربط تتزامن العمليات الجديدة وحدها. IBKR قد يحتاج حتى 24 ساعة. Binance وBinance.US غالبًا خلال نحو 30 دقيقة، للأزواج المذكورة أعلاه.",
          ]),
          p("<bdi>Revoke access</bdi> يقطع ربط ذلك المزود. ما حدث قبل الربط يُدخل يدويًا."),
        ],
      },
    ],
  },
  {
    slug: "settings",
    nav: "الإعدادات",
    kicker: "الحساب",
    title: "الإعدادات",
    description: "البيانات الشخصية والمالية وتقييم المخاطر ومؤشر الثروة والخطط والفوترة والدعوات والحسابات المرتبطة وحذف الحساب.",
    lede: "تُفتح الإعدادات من قائمة الحساب: My Account ثم Settings. قائمة يسارية (أو يمينية في العربية) تعرض كل الأقسام، وBack to Dashboard يعيدك إلى المحفظة. سياسة الخصوصية والشروط تفتحان خارج التطبيق.",
    appPath: "/settings?section=personal-details",
    sections: [
      {
        id: "menu",
        title: "الأقسام",
        blocks: [
          ul([
            "<strong>البيانات الشخصية</strong> — <bdi>Personal Details</bdi>",
            "<strong>المالية الشخصية</strong> — <bdi>Personal Finances</bdi>",
            "<strong>تقييم المخاطر</strong> — <bdi>Risk Assessment</bdi>",
            "<strong>مؤشر الثروة</strong> — <bdi>Wealth Score</bdi>",
            "<strong>الخطط والفوترة</strong> — <bdi>Plans &amp; Billing</bdi>",
            "<strong>ادعُ أصدقاءك</strong> — <bdi>Invite friends</bdi>",
            "<strong>الحسابات المرتبطة</strong> — <bdi>Linked Accounts</bdi>",
            "<strong>تسجيل الدخول والأمان</strong> — <bdi>Login &amp; Security</bdi>",
          ]),
          p("<bdi>Sign Out</bdi> في قائمة الحساب، بجانب الإعدادات."),
        ],
      },
      {
        id: "personal-details",
        title: "البيانات الشخصية",
        blocks: [
          p("يمكنك رؤية <bdi>Full name</bdi> و<bdi>Username</bdi> و<bdi>Country of residence</bdi> و<bdi>Date of birth</bdi> و<bdi>Citizen of</bdi> و<bdi>Default account currency</bdi> و<bdi>About you</bdi>."),
          ol([
            "افتح <strong>البيانات الشخصية</strong>.",
            "اضغط <bdi>Edit</bdi>. الحقول نفسها تصبح نموذجًا.",
            "عدّل ما تحتاج ثم <bdi>Save changes</bdi>. <bdi>Cancel</bdi> يُبقي القيم المحفوظة كما كانت.",
          ]),
        ],
      },
      {
        id: "finances",
        title: "المالية الشخصية",
        blocks: [
          p("هذه المبالغ تغذّي <a href=\"{{financial-overview}}\">النظرة المالية</a>."),
          ul([
            "<bdi>Income/Salary</bdi> — قابل للتعديل. هذا بند الراتب في النظرة المالية.",
            "<bdi>Total debt</bdi> — للقراءة فقط. العبارة: <bdi>Managed via Financial Overview.</bdi>",
            "<bdi>Total monthly debt payments</bdi> — للقراءة فقط.",
            "<bdi>Total monthly expenses</bdi> — قابل للتعديل. هذا رقم المصروفات في النظرة المالية.",
            "<bdi>Debt-Income Ratio</bdi>، مع النص: <bdi>Your debt-to-income ratio shows how much of your income you use to pay off debt.</bdi>",
          ]),
          ol([
            "اضغط <bdi>Edit</bdi>.",
            "حدّث الراتب أو المصروفات الشهرية.",
            "اضغط <bdi>Save changes</bdi> أو <bdi>Cancel</bdi>.",
          ]),
        ],
      },
      {
        id: "risk",
        title: "تقييم المخاطر",
        blocks: [
          p("تعرض الصفحة حالة، ومستوى المخاطرة الحالي، وتاريخ آخر إكمال، وزر <bdi>Retake assessment</bdi>. صفحات الاستبيان لم تُوثَّق، لذلك يتوقف هذا الدليل عند ذلك الزر."),
        ],
      },
      {
        id: "wealth",
        title: "مؤشر الثروة",
        blocks: [
          p("تعرض الصفحة حالة، والنتيجة الحالية من 200، وتاريخ آخر إكمال، وزر <bdi>Retake questionnaire</bdi>. الاستبيان نفسه لم يُوثَّق."),
        ],
      },
      {
        id: "billing",
        title: "الخطط والفوترة",
        blocks: [
          p("قد يستغرق هذا القسم عدة ثوانٍ حتى يُحمَّل. يعرض اسم الخطة الحالية وفترة الفوترة والسعر وتاريخ الدفعة التالية وميزات الخطة."),
          p("أعمدة جدول سجل الفوترة: <bdi>Plan</bdi> و<bdi>Method</bdi> و<bdi>Date</bdi> و<bdi>Amount</bdi> و<bdi>Invoice</bdi> (رابط <bdi>View</bdi>) و<bdi>Status</bdi> و<bdi>Cancel reason</bdi>."),
          p("زر <bdi>Cancel plan</bdi> في هذه الصفحة. مسار الإلغاء لم يُفتح. اقرأ ما على الشاشة قبل التأكيد؛ هذا الدليل لا يصف تلك الخطوات. أسماء الخطط وأسعارها في <a href=\"{{pricing}}\">الأسعار</a>."),
        ],
      },
      {
        id: "referrals",
        title: "ادعُ أصدقاءك",
        blocks: [
          p("تحصل على رابط دعوة شخصي مع زر <bdi>Copy</bdi>، ورمز. العرض الظاهر: تحصلان معًا على شهر مجاني عندما يبدأ الصديق خطة مدفوعة."),
          ul([
            "قائمة <bdi>How it works</bdi> من ثلاث خطوات. نص الخطوات لم يُنسخ إلى هذا الدليل؛ اقرأه في الصفحة.",
            "ملاحظات <bdi>Good to know</bdi>.",
            "عدّاد تقدّم «Friends who subscribed» من 12.",
            "جدول الدعوات: <bdi>Friend</bdi> و<bdi>Joined</bdi> و<bdi>Status</bdi>.",
          ]),
        ],
      },
      {
        id: "linked",
        title: "الحسابات المرتبطة",
        blocks: [
          p("من هنا يُربط IBKR وAlpaca وBinance وBinance.US. الخطوات وتنبيه القراءة فقط و<bdi>Revoke access</bdi> في صفحة <a href=\"{{linking}}\">ربط وسيط أو منصة</a>."),
        ],
      },
      {
        id: "security",
        title: "تسجيل الدخول والأمان",
        blocks: [
          p("<strong>تسجيل الدخول والأمان</strong> يعرض طريقة الدخول: <bdi>Social login</bdi> (البريد المرتبط بالدخول)، و<bdi>Backup email</bdi>، و<bdi>Phone number</bdi>. الدخول نفسه عبر جوجل فقط."),
          note("<p>زر <bdi>Delete Account</bdi> في هذه الصفحة. لم يُستخدم عند مراجعة التطبيق لأنه إجراء نهائي. خطوات التأكيد لم تُوثَّق. إن استخدمته فاقرأ كل ما يعرضه التطبيق. حذف الحساب ليس شيئًا يُجرَّب من هذا الدليل.</p>", "warn"),
        ],
      },
    ],
  },
  {
    slug: "pricing",
    nav: "الأسعار",
    kicker: "الخطط",
    title: "الأسعار والخطط",
    description: "قارن Starter وInvestor وWhale، وبدّل بين السعر الشهري والسنوي.",
    lede: "صفحة الأسعار عنوانها «Pricing Plans – Choose the plan that fits your needs». الخطط الثلاث: Starter وInvestor وWhale.",
    appPath: "/pricing",
    sections: [
      {
        id: "plans",
        title: "Starter وInvestor وWhale",
        blocks: [
          ul([
            "<bdi>Starter</bdi> — مجانية، وعليها العبارة <bdi>Free forever</bdi>. السجل محدود بـ 12 شهرًا.",
            "<bdi>Investor</bdi> — معلَّمة <bdi>MOST POPULAR</bdi>. السعر الشهري 99 درهمًا. السعر السنوي 999 درهمًا.",
            "<bdi>Whale</bdi> — السعر الشهري 299 درهمًا. السعر السنوي لـ Whale يظهر على البطاقة عند اختيار السنوي؛ لم يُنسخ هنا.",
          ]),
          p("نص الزر على البطاقة يعتمد على خطتك الحالية. قد يكون <bdi>Choose Plan</bdi> أو <bdi>Upgrade</bdi> أو <bdi>Downgrade</bdi> أو <bdi>Current Plan</bdi>. زر <bdi>Current Plan</bdi> معطّل على الخطة التي أنت عليها. اختيار خطة مدفوعة يبدأ الدفع. شاشة الدفع لم تُفتح لهذا الدليل."),
          p("أسفل الصفحة: <bdi>Ready to get started?</bdi> وزر <bdi>Get Started</bdi>."),
        ],
      },
      {
        id: "billing-period",
        title: "شهري أو سنوي",
        blocks: [
          ol([
            "افتح <strong>الأسعار</strong>.",
            "استخدم المفتاح <bdi>Monthly / Yearly (2 months free)</bdi>.",
            "المفتاح يغيّر الأسعار المعروضة على البطاقات فقط، ولا يشتري الخطة بنفسه.",
          ]),
        ],
      },
      {
        id: "comparison",
        title: "ما الذي تتضمنه كل خطة",
        blocks: [
          table(
            ["", "Starter", "Investor", "Whale"],
            [
              ["النقد والعقار والأسهم", "نعم", "نعم", "نعم"],
              ["الأسهم الأمريكية", "5 أسهم", "نعم", "نعم"],
              ["السعودية وقطر وأبوظبي (ADX)", "لا", "نعم", "نعم"],
              ["دبي (DFM) ومصر", "قريبًا", "قريبًا", "قريبًا"],
              ["المعادن الثمينة ومنها الذهب والفضة", "لا", "نعم", "نعم"],
              ["العملات الرقمية", "لا", "نعم", "نعم"],
              ["استيراد CSV", "لا", "نعم", "نعم"],
              ["الحد الأدنى للمحفظة", "—", "—", "100,000 دولار"],
              ["فائدة النقد وإيجارات العقار", "نعم", "نعم", "نعم"],
              ["توزيعات الأسهم الأمريكية", "نعم", "نعم", "نعم"],
              ["توزيعات أسهم السعودية وقطر", "لا", "نعم", "نعم"],
              ["توزيعات ADX وDFM ومصر", "قريبًا", "قريبًا", "قريبًا"],
              ["خطة الميزانية وخطة المحفظة واجتماع مراجعة لنصف ساعة", "خصم 20%", "خصم 50%", "خصم 70%"],
              ["ربط بنك أو وسيط أو محفظة رقمية", "لا", "لا", "نعم"],
              ["حاسبة الزكاة", "لا", "لا", "نعم"],
              ["محادثة المستشار الآلي ومقارنة الأقران والتنبيهات المخصصة", "—", "—", "قريبًا"],
              ["السجل", "12 شهرًا", "غير محدود", "غير محدود"],
              ["التقرير الشهري", "لا", "لا", "نعم"],
              ["التقرير الربعي", "لا", "نعم", "نعم"],
              ["التقرير السنوي", "نعم", "نعم", "نعم"],
              ["الدعم الهاتفي", "لا", "لا", "نعم"],
              ["واتساب", "لا", "خلال 24 ساعة", "أولوية"],
              ["البريد", "نعم", "نعم", "نعم"],
            ],
            "المقارنة كما في صفحة الأسعار",
          ),
          note("<p>ربط البنك مذكور لخطة Whale، لكن داخل التطبيق ما زال معلَّمًا <bdi>Soon</bdi> ولا يمكن استخدامه بعد. ربط الوسطاء والمنصات هو مسار Whale المشروح في <a href=\"{{linking}}\">ربط وسيط</a>.</p>"),
        ],
      },
    ],
  },
  {
    slug: "contact",
    nav: "تواصل معنا",
    kicker: "الدعم",
    title: "تواصل معنا",
    description: "أرسل رسالة إلى RAFAAH.ai من صفحة تواصل معنا. الرد في العادة خلال 24 ساعة، بالعربية أو الإنجليزية.",
    lede: "تواصل معنا هي طريقة مراسلة الدعم من داخل التطبيق. يمكنك البدء أيضًا من رابط Contact في الشريط العلوي.",
    appPath: "/contact",
    sections: [
      {
        id: "support",
        title: "ماذا تتوقع",
        blocks: [
          p("اللوحة اليسرى (أو اليمنى في العربية) عنوانها <bdi>SUPPORT – We're here to help you.</bdi> وتعرض:"),
          ul([
            "زمن الرد: <bdi>Within 24 hours</bdi>، أي خلال 24 ساعة.",
            "اللغات: <bdi>English &amp; العربية</bdi>.",
            "أيقونات المتابعة لـ X (تويتر) ولينكدإن وفيسبوك. هذا الدليل لا يضيف عناوين لتلك الأيقونات.",
          ]),
          p("سطر تحت النموذج يكرر: <bdi>We typically respond within 24 hours.</bdi>"),
        ],
      },
      {
        id: "message",
        title: "إرسال رسالة",
        blocks: [
          p("عنوان النموذج <bdi>Send us a message</bdi>. الحقول: <bdi>Full Name</bdi> و<bdi>Email Address</bdi> و<bdi>Subject (optional)</bdi> و<bdi>Message</bdi>. قد يظهر الاسم والبريد من بيانات حسابك. الزر <strong>إرسال الرسالة</strong> (<bdi>Send Message</bdi>)."),
          ol([
            "افتح <strong>تواصل معنا</strong>.",
            "راجع الاسم والبريد. غيّرهما إن سمح النموذج وكانا غير العنوان الذي تريد استخدامه.",
            "أضف <bdi>Subject</bdi> إن كان يفيد. الحقل اختياري.",
            "اكتب الرسالة. سمِّ الشاشة والزر، مثل لوحة التحكم ثم التقرير الشهري.",
            "اضغط <strong>إرسال الرسالة</strong>.",
          ]),
          note("<p>لا حاجة للصق أرقام حسابات أو تصدير كامل لممتلكاتك. صِف الصفحة والتسمية التي تراها.</p>"),
        ],
      },
    ],
  },
  {
    slug: "faq",
    nav: "الأسئلة الشائعة",
    kicker: "استكشاف الأخطاء",
    title: "الأسئلة الشائعة",
    description: "لماذا تختلف قيمة المحفظة عن الرسم، ولماذا يستبعد الربح النقد والعقار، وأين يكون ربط الوسيط فعلًا.",
    lede: "هذه النقاط التي تبدو غالبًا كأنها خلل. كل إجابة تطابق طريقة حساب التطبيق أو تسمية الشاشة.",
    appPath: "",
    sections: [
      {
        id: "value-vs-chart",
        title: "لماذا تختلف قيمة المحفظة عن الرسم؟",
        blocks: [
          p("<strong>قيمة المحفظة</strong> تشمل كل الفئات، ومنها النقد والعقار. <bdi>Current value</bdi> على الرسم هو تطوّر المحفظة، والنقد والعقار خارجان من تلك السلسلة. الرقمان غير مُعدَّين ليطابقا بعضهما."),
          p("ملاحظة الرسم تقول إن النقد والعقار غير داخلين في تطوّر المحفظة."),
        ],
      },
      {
        id: "total-profit",
        title: "لماذا يتخطى إجمالي الأرباح النقد والعقار؟",
        blocks: [
          p("العبارة تحت البطاقات تقول: <bdi>Cash and real estate assets are not included in the total profit.</bdi> أي أن النقد والعقار غير داخلين في إجمالي الأرباح. الإجمالي يُحسب منذ البداية للفئات التي لها رقم ربح."),
          p("الاستبعاد نفسه ينطبق على <bdi>Profit &amp; loss this month</bdi> داخل التقرير الشهري. أيقونة المعلومات هناك تقول إن النقد والعقار مستبعدان."),
        ],
      },
      {
        id: "gain-zero",
        title: "لماذا Gain للنقد والعقار 0.00%؟",
        blocks: [
          p("في جدول المحفظة على لوحة التحكم يبقى <bdi>Gain</bdi> لصف النقد وصف العقار عند 0.00%. ذلك يتبع القاعدة السابقة: هاتان الفئتان ليستا جزءًا من إجمالي الأرباح."),
        ],
      },
      {
        id: "dividends",
        title: "لماذا يبدو دخل التوزيعات قديمًا؟",
        blocks: [
          p("الدخل الساكن من التوزيعات يعتمد على آخر إعلان لخلوّ السهم من الأرباح، لا على تغذية حية من الوسيط. العبارة تتضمن شهر آخر تحديث. إلى أن يتغير ذلك التاريخ يبقى جزء التوزيعات في <strong>الدخل الساكن</strong> على آخر إعلان."),
          p("الدخل الساكن من العقار يستخدم قيم الإيجار التي أدخلتها. الدخل الساكن من الوديعة الثابتة يستخدم نسبة الفائدة ومبلغ الوديعة حتى تاريخ الاستحقاق."),
        ],
      },
      {
        id: "zakat",
        title: "أين الزكاة، وهل المبلغ نهائي؟",
        blocks: [
          p("شريط <strong>الزكاة</strong> في لوحة التحكم وفي إضافة الأصول. <bdi>Show Zakat details</bdi> يوسّعه داخل الصفحة. لا نافذة مستقلة. <bdi>View full breakdown</bdi> يضيف النقد والذهب والفضة والديون القابلة للخصم."),
          p("الشريط يقول إن النتيجة تقدير وإن عليك تأكيدها مع مختص مؤهل. الحاسبة متاحة في Whale."),
        ],
      },
      {
        id: "where-brokers",
        title: "نموذج الأسهم يقول اربط الوسيط. أين ذلك؟",
        blocks: [
          p("بطاقة إضافة الأسهم تتحدث عن ربط وسيط، لكن مسار الربط هو <strong>الإعدادات ← الحسابات المرتبطة</strong>. افتح قائمة الحساب، ثم الإعدادات، ثم الحسابات المرتبطة. اختر IBKR أو Alpaca في تبويب الوساطة، أو Binance أو Binance.US في تبويب العملات."),
          p("الربط ميزة Whale، والصلاحية للقراءة فقط. الخطوات في <a href=\"{{linking}}\">ربط وسيط أو منصة</a>."),
        ],
      },
      {
        id: "history-sync",
        title: "لماذا تغيب صفقاتي القديمة بعد الربط؟",
        blocks: [
          p("المزامنة تبدأ عند اكتمال الربط. العمليات التي سبقت تلك اللحظة لا تُستورد. أضف الصفقات الأقدم يدويًا. تحديثات IBKR قد تستغرق حتى 24 ساعة. بطاقة Binance قد تقول <bdi>Sync delayed. Nothing has synced yet.</bdi> أثناء الانتظار."),
        ],
      },
      {
        id: "binance",
        title: "لماذا تُركت صفقة على Binance؟",
        blocks: [
          ul([
            "Binance تستورد صفقات السوق الفورية وأوامر Convert المسعّرة بـ USDT أو USDC. عملات التسعير الأخرى، مثل FDUSD، لا تُستورد.",
            "Binance.US تستورد صفقات السوق الفورية بـ USD أو USDT أو USDC. أوامر Convert على Binance.US لا تُستورد.",
          ]),
          p("الصفقات خارج هذه القواعد تُدخل من <a href=\"{{add-asset}}#crypto\">إضافة العملات الرقمية</a>."),
        ],
      },
      {
        id: "bank",
        title: "لماذا لا أستطيع ربط بنك؟",
        blocks: [
          p("في إضافة النقد، ربط الحساب البنكي معلَّم <bdi>Soon</bdi>. في الحسابات المرتبطة تبويب <bdi>Bank account</bdi> معطّل ومعلَّم Soon أيضًا. أدخل الرصيد يدويًا. الأسعار تذكر ربط البنك لخطة Whale، لكن الزر غير متاح بعد."),
        ],
      },
      {
        id: "edit-delete",
        title: "لماذا يفتح التعديل صفحة كاملة؟",
        blocks: [
          p("قلم العملية يفتح معالجًا بصفحة كاملة، مسار الإضافة نفسه من Get Started إلى Asset Details إلى Review، مع حقول معبأة. <bdi>Delete Asset</bdi> في أعلى تلك الصفحة. ليس مربع حوار صغيرًا. تعديل الدين مختلف: <bdi>Edit Debt</bdi> في النظرة المالية مربع حوار."),
        ],
      },
      {
        id: "debt-settings",
        title: "لماذا لا أستطيع تعديل إجمالي الدين في الإعدادات؟",
        blocks: [
          p("<bdi>Total debt</bdi> و<bdi>Total monthly debt payments</bdi> في المالية الشخصية للقراءة فقط. التسمية تقول إنهما يُداران من النظرة المالية. استخدم <strong>إضافة دين</strong> أو القلم أو سلة المهملات هناك. الراتب والمصروفات الشهرية هما ما تعدّله في الإعدادات."),
        ],
      },
      {
        id: "plans",
        title: "أي خطة أحتاج؟",
        blocks: [
          ul([
            "أكثر من 5 أسهم أمريكية، أو إدراج سعودي أو قطري أو ADX: Investor أو Whale.",
            "العملات الرقمية أو المعادن الثمينة أو استيراد CSV: Investor أو Whale.",
            "حاسبة الزكاة أو التقرير الشهري أو مزامنة الوسيط والمنصة: Whale.",
            "دبي (DFM) ومصر: Coming soon في كل الخطط.",
            "سجل أقدم من 12 شهرًا: Starter يحتفظ بـ 12 شهرًا. Investor وWhale يحتفظان بسجل غير محدود.",
          ]),
          p("الأسعار والجدول الكامل في <a href=\"{{pricing}}\">الأسعار</a>."),
        ],
      },
      {
        id: "cash-chart",
        title: "لماذا لا يوجد رسم في النقد أو العقار؟",
        blocks: [
          p("هاتان الفئتان خارج تطوّر المحفظة. الصفحة تعرض <bdi>No Asset Data</bdi> والجملة التي تقول إن تطور الأصل سيظهر بعد البدء بإضافة الأصول. الأسهم والعملات الرقمية والمعادن هي الفئات التي لها رسم Evolution."),
        ],
      },
      {
        id: "fixed-deposits",
        title: "أين أضيف وديعة ثابتة؟",
        blocks: [
          p("استخدم <strong>إضافة مدخرات نقدية</strong> ثم اجعل <bdi>Account type</bdi> على <bdi>Fixed Deposit</bdi>. أدخل نسبة الفائدة وتاريخ الاستحقاق. لا توجد بطاقة مستقلة للوديعة. الخطوات في <a href=\"{{add-asset}}#cash\">النقد والودائع الثابتة</a>."),
        ],
      },
    ],
  },
];
