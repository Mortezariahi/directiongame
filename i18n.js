/* ------------------------------------------------------------------
   دو زبانه: فارسی و انگلیسی
------------------------------------------------------------------ */
window.LEGAL_CONFIG = {
  owner: 'Morteza Riahi',
  contactEmail: 'info@directiongame.com',
  updated: '2026-07-31',
  designerUrl: 'https://mrva.com',
  hostPrivacyUrl: 'https://vercel.com/legal/privacy-notice'
};

window.I18N = {

  /* ============================ فارسی ============================ */
  fa: {
    label: 'فارسی', short: 'فا', dir: 'rtl', digits: 'fa', script: 'arabic',
    ui: {
      title: 'سفر پرنسس به قصر',
      titleShort: 'سفر پرنسس',
      metaTitle: 'سفر پرنسس به قصر — DirectionGame',
      metaDescription: 'بازی فکری رایگان برای کودکان، بدون تبلیغات و بدون جمع‌آوری اطلاعات. به پرنسس کمک کن گل‌ها را جمع کند، از آب رد شود و به قصر برسد.',
      lang: 'زبان',
      sound: 'صدا',
      hintBtn: 'راهنمایی — راه را نشانم بده',
      help: 'راهنما',
      levelsNav: 'مرحله‌های بازی',
      statusLabel: 'وضعیت بازی',
      gameBoard: 'صفحه‌ی بازی',
      directions: { up: 'بالا', right: 'راست', down: 'پایین', left: 'چپ' },
      levelLabel: 'مرحله‌ی {n}: {name}',
      levelLocked: 'قفل است',
      levelStar: '{n} ستاره',
      levelStars: '{n} ستاره',
      statLevel: 'مرحله', statFlowers: 'گل‌ها', statKey: 'کلید',
      statMoves: 'حرکت‌ها', statPar: 'راه کوتاه',
      ferry: 'سوار دلفین شو',
      undo: 'یک قدم برگرد',
      reset: 'از اول',
      tip: 'با دکمه‌های جهت‌دار صفحه‌کلید هم می‌توانی بازی کنی — یا روی صفحه بکش.',
      winTitle: 'آفرین!',
      winTitleLast: 'پرنسس به قصر رسید!',
      winPerfect: 'کوتاه‌ترین راه را پیدا کردی! فقط {n} حرکت.',
      winNormal: 'با {n} حرکت رسیدی. کوتاه‌ترین راه {par} حرکت است.',
      winLastExtra: ' حالا پرنسس و پرنس کنار هم هستند.',
      next: 'مرحله بعد', nextLast: 'از اول بازی', again: 'دوباره',
      stuckTitle: 'یک مسیر دیگر پیدا کنیم',
      stuckText: 'از اینجا راهی برای جمع کردن همه‌ی گل‌ها و رسیدن به قصر نمانده. یک قدم برگرد و مسیر دیگری را امتحان کن.',
      boatRuleTitle: 'برای فکر کردن وقت داری',
      boatRuleText: 'قایق منتظرت می‌ماند؛ فقط بعد از رسیدن به ساحل دیگر دور می‌شود.',
      boatAboardTitle: 'قایق منتظر توست',
      boatAboardText: 'عجله نکن. می‌توانی عبور کنی یا به همان خانه‌ی ساحل قبلی برگردی؛ با برگشتن، قایق می‌ماند.',
      boatCrossingTitle: 'در حال رسیدن به ساحل',
      boatCrossingText: 'اول پرنسس به ساحل می‌رسد، بعد قایق آرام دور می‌شود.',
      boatDepartingTitle: 'عبور کامل شد',
      boatDepartingText: 'حالا قایق دور می‌شود. با «یک قدم برگرد» می‌توانی آن را برگردانی.',
      boatWarningTitle: 'راه برگشت را نگه داریم',
      boatWarningText: 'با این عبور، راه بعضی گل‌ها یا قصر بسته می‌شود. قایق را نگه داشتیم؛ مسیر روشن‌شده را امتحان کن.',
      routeWarning: 'این مسیر راه گل‌ها یا قصر را می‌بندد. حرکت نکردیم؛ مسیر روشن‌شده را امتحان کن.',
      helpTitle: 'چطور بازی کنیم؟',
      helpLead: 'پرنسس می‌خواهد به قصر برود، جایی که پرنس منتظرش است. اما اول باید همه‌ی گل‌ها را جمع کند!',
      helpStart: 'شروع بازی',
      legend: [
        'پرنسس — با دکمه‌های جهت‌دار حرکتش بده',
        'گل — همه‌ی گل‌ها را باید جمع کنی',
        'قصر — پرنس آنجا منتظر است',
        'درخت — از آن نمی‌شود رد شد',
        'قایق — منتظرت می‌ماند؛ بعد از عبور کامل دور می‌شود. برگشتن به خانه‌ی ساحل قبلی امن است',
        'دلفین — از اسکله تو را از دریا عبور می‌دهد',
        'کلید — برای باز کردن دروازه',
        'دروازه — با یک کلید باز می‌شود'
      ],
      blocked: {
        edge: 'اینجا لبه‌ی باغ است.',
        tree: 'درخت است! از این طرف نمی‌شود رفت.',
        sea: 'آب عمیق است! دنبال قایق یا اسکله باش.',
        gone: 'از این قایق عبور کرده‌ای. قایق دیگر را پیدا کن یا یک قدم برگرد.',
        locked: 'دروازه قفل است — اول کلید را پیدا کن.',
        flowers: 'اول همه‌ی گل‌ها را جمع کن.'
      },
      toastKey: 'یک کلید پیدا کردی!',
      toastGate: 'دروازه باز شد!',
      toastDolphin: 'دلفین کمکت کرد!',
      terms: 'شرایط استفاده',
      privacy: 'حریم خصوصی',
      close: 'بستن',
      deleteData: 'پاک کردن اطلاعات ذخیره‌شده',
      deleteDone: 'همه‌ی اطلاعات ذخیره‌شده پاک شد.',
      copyright: 'یک بازی فکری برای بچه‌ها — بدون حساب کاربری، تبلیغات و خرید درون‌برنامه‌ای.',
      credit: 'طراحی از', creditName: 'مرتضی ریاحی',
      updatedLabel: 'آخرین به‌روزرسانی: {date}'
    },
    levels: [
      { name: 'باغ گل‌ها', hint: 'همه‌ی گل‌ها را جمع کن، بعد به قصر برو.' },
      { name: 'رودخانه‌ی قایق‌ها', hint: 'اول گل‌ها را پیدا کن. هر قایق برای یک عبور کامل است؛ عجله‌ای نیست.' },
      { name: 'دروازه‌ی طلایی', hint: 'اول کلید را بردار تا بتوانی دروازه را باز کنی.' },
      { name: 'دریای دلفین', hint: 'روی اسکله برو و دلفین مهربان تو را از دریا عبور می‌دهد.' },
      { name: 'سفر بلند', hint: 'هم قایق، هم دلفین. راه کوتاه را پیدا کن.' },
      { name: 'قصر پرنس', hint: 'کلید، دروازه و دلفین؛ پرنسس تا قصر راه درازی دارد.' }
    ],
    legal: {
      terms: {
        title: 'شرایط استفاده',
        body: [
          ['درباره‌ی بازی و پذیرش شرایط', 'DirectionGame یک بازی فکری رایگان برای کودکان است. استفاده از سایت به معنی پذیرش این شرایط است. اگر بازیکن کودک است، والد یا سرپرست باید این شرایط را بررسی کند و بر استفاده‌ی او نظارت داشته باشد.'],
          ['استفاده‌ی مجاز', 'می‌توانی بازی را برای استفاده‌ی شخصی و خانوادگی اجرا کنی و پیوند رسمی سایت را با دیگران به اشتراک بگذاری. کپی، بازنشر، فروش، مهندسی معکوس برای بهره‌برداری تجاری یا معرفی کد و تصویرها به نام شخص دیگر، بدون اجازه‌ی کتبی صاحب اثر مجاز نیست.'],
          ['مالکیت فکری', 'کد، مرحله‌ها، متن‌ها و تصویرهای اختصاصی بازی متعلق به {owner} است و همه‌ی حقوق آن محفوظ است. قلم وزیرمتن تحت پروانه‌ی مستقل SIL Open Font License استفاده شده و همان پروانه بر فایل‌های قلم حاکم است.'],
          ['کودکان و ایمنی', 'بازی حساب کاربری، تبلیغ، خرید درون‌برنامه‌ای، گفت‌وگوی آنلاین یا امکان ارسال محتوای کاربر ندارد. هیچ درخواستی برای نام، سن، عکس، موقعیت یا اطلاعات تماس کودک نمایش داده نمی‌شود. همراهی و نظارت متناسب با سن کودک بر عهده‌ی والد یا سرپرست است.'],
          ['میزبانی و دسترس‌پذیری سرویس', 'سایت با زیرساخت Vercel میزبانی و از طریق اینترنت ارائه می‌شود. دسترسی ممکن است به دلیل نگهداری، اختلال شبکه، تغییرات فنی یا رویدادهای خارج از کنترل موقتاً قطع شود. ارائه‌ی دائمی، بدون خطا یا سازگاری با همه‌ی دستگاه‌ها تضمین نمی‌شود.'],
          ['خدمات و پیوندهای بیرونی', 'Vercel تحویل فنی سایت را انجام می‌دهد و شرایط و سیاست‌های خودش بر پردازش‌های زیرساختی آن حاکم است. پیوند وب‌سایت طراح نیز مقصدی مستقل با مقررات خودش است. ما مسئول محتوا، دسترس‌پذیری یا عملکرد سایت‌های مستقل نیستیم.'],
          ['سلب تضمین و محدودیت مسئولیت', 'بازی «همان‌گونه که هست» و برای سرگرمی و تمرین فکری ارائه می‌شود و جایگزین خدمات آموزشی، درمانی یا تخصصی نیست. تا بیشترین حدی که قانون اجازه می‌دهد، صاحب اثر مسئول خسارت غیرمستقیم، از دست رفتن داده یا وقفه‌ی ناشی از استفاده از سایت نیست؛ حقوق اجباری مصرف‌کننده محدود نمی‌شود.'],
          ['تغییرات و تماس', 'ممکن است برای بهبود بازی، امنیت یا رعایت قانون، سایت و این شرایط تغییر کند. تاریخ بالا نسخه‌ی جاری را نشان می‌دهد. برای پرسش یا درخواست مجوز: {email}']
        ]
      },
      privacy: {
        title: 'سیاست حریم خصوصی',
        body: [
          ['مسئول حریم خصوصی', '{owner} مسئول محتوای این سایت و تصمیم‌های مربوط به داده‌های آن است. برای هر پرسش یا درخواست حریم خصوصی می‌توانی به {email} پیام بدهی.'],
          ['داده‌ای که بازی از تو درخواست می‌کند', 'بازی حساب کاربری، فرم، تبلیغ، تحلیل رفتار، پروفایل‌سازی یا خرید ندارد و نام، سن، ایمیل، عکس، موقعیت دقیق یا محتوای کاربر را درخواست نمی‌کند. کد بازی هیچ داده‌ی شخصی را به سرور اختصاصی ما ارسال نمی‌کند.'],
          ['اطلاعات ذخیره‌شده روی دستگاه', 'پیشرفت بازی (ستاره‌های هر مرحله)، تنظیم صدا، زبان انتخابی و دیده‌شدن راهنمای اولیه فقط در حافظه‌ی محلی مرورگر (localStorage) ذخیره می‌شود. این داده‌ها برای ادامه‌ی بازی لازم‌اند، روی همان دستگاه می‌مانند و با دکمه‌ی پایین یا پاک‌کردن داده‌های مرورگر قابل حذف‌اند.'],
          ['میزبانی روی Vercel و داده‌های فنی', 'فایل‌های سایت از زیرساخت Vercel دریافت می‌شوند. هنگام هر درخواست وب، Vercel ممکن است داده‌های فنی لازم مانند نشانی IP، موقعیت تقریبی استنباط‌شده از IP، نوع و تنظیمات مرورگر یا دستگاه، نشانی درخواستی، زمان درخواست، ارجاع‌دهنده و اطلاعات خطا یا امنیت را پردازش کند. این پردازش برای تحویل محتوا، پایداری، جلوگیری از سوءاستفاده و امنیت زیرساخت انجام می‌شود.'],
          ['نقش‌ها و مسئولیت مشترک', 'ما مسئول انتخاب قابلیت‌های سایت، محتوای آن و تنظیمات حریم خصوصی هستیم؛ Vercel مسئول امنیت و عملکرد زیرساختی است که در اختیارش قرار دارد. ابزار اختیاری Vercel Web Analytics، ردیاب تبلیغاتی و سرویس تحلیل ثالث برای این سایت فعال نمی‌شود. سیاست Vercel در {hostPrivacyUrl} در دسترس است.'],
          ['مبنای پردازش و کوکی‌ها', 'بازی هیچ کوکی‌ای تنظیم نمی‌کند. حافظه‌ی محلی فقط برای قابلیت‌های درخواستی بازی استفاده می‌شود. پردازش محدود داده‌های فنی میزبان، در صورت اعمال GDPR یا قوانین مشابه، برای ارائه و ایمن‌سازی سرویس و منافع مشروع مربوط به امنیت و جلوگیری از سوءاستفاده انجام می‌شود؛ حقوق و آزادی‌های کاربر در اولویت باقی می‌ماند.'],
          ['نگهداری و انتقال بین‌المللی', 'داده‌های محلی تا زمان حذف توسط تو یا مرورگر روی دستگاه می‌مانند. نگهداری داده‌های فنی زیرساخت مطابق تنظیمات حساب، الزامات امنیتی و سیاست‌های Vercel انجام می‌شود. Vercel شبکه‌ای جهانی دارد و ممکن است داده را خارج از کشور محل اقامت، از جمله در ایالات متحده، با سازوکارهای قانونی مناسب پردازش کند.'],
          ['حریم خصوصی کودکان', 'این سرویس برای کودک طراحی شده، اما از کودک اطلاعات تماس یا محتوای شخصی نمی‌خواهد و از شناسه‌های فنی برای تبلیغ رفتاری، تماس با کودک یا ساخت پروفایل استفاده نمی‌کنیم. اگر تصور می‌کنی کودکی اطلاعات شخصی برای ما فرستاده است، با {email} تماس بگیر تا موضوع بررسی و در صورت وجود، حذف شود.'],
          ['امنیت', 'سایت فقط فایل‌های ایستا ارائه می‌کند، ارتباط اصلی با HTTPS رمزگذاری می‌شود و سیاست‌های امنیتی مرورگر برای کاهش بارگذاری ناخواسته‌ی منابع اعمال می‌شود. با این حال هیچ روش انتقال یا نگهداری داده را نمی‌توان کاملاً بدون خطر تضمین کرد.'],
          ['حقوق حریم خصوصی', 'بسته به محل زندگی، ممکن است حق دسترسی، اصلاح، حذف، محدودکردن یا اعتراض به پردازش و شکایت نزد مرجع حفاظت از داده را داشته باشی. چون بازی حساب یا پایگاه داده‌ی کاربر ندارد، معمولاً داده‌ای برای تطبیق با هویت تو در اختیار ما نیست؛ با این حال درخواست‌های معتبر از طریق {email} بررسی می‌شوند.'],
          ['تغییرات', 'اگر قابلیت یا ارائه‌دهنده‌ای اضافه شود که شیوه‌ی پردازش را تغییر دهد، این متن پیش از استفاده‌ی مرتبط به‌روزرسانی می‌شود. تاریخ بالا آخرین نسخه را نشان می‌دهد.']
        ]
      }
    }
  },

  /* ============================ English ============================ */
  en: {
    label: 'English', short: 'EN', dir: 'ltr', digits: 'latin', script: 'latin',
    ui: {
      title: "The Princess's Journey to the Castle",
      titleShort: 'Princess Journey',
      metaTitle: "The Princess's Journey to the Castle — DirectionGame",
      metaDescription: 'A free, ad-free thinking game for children. Help the princess collect every flower, cross the water and reach the castle. Plays in any browser.',
      lang: 'Language',
      sound: 'Sound',
      hintBtn: 'Hint — show me the way',
      help: 'Help',
      levelsNav: 'Game levels',
      statusLabel: 'Game status',
      gameBoard: 'Game board',
      directions: { up: 'Up', right: 'Right', down: 'Down', left: 'Left' },
      levelLabel: 'Level {n}: {name}',
      levelLocked: 'locked',
      levelStar: '{n} star',
      levelStars: '{n} stars',
      statLevel: 'Level', statFlowers: 'Flowers', statKey: 'Key',
      statMoves: 'Moves', statPar: 'Shortest',
      ferry: 'Ride the dolphin',
      undo: 'Step back',
      reset: 'Start over',
      tip: 'You can also play with the arrow keys — or swipe across the board.',
      winTitle: 'Well done!',
      winTitleLast: 'The princess reached the castle!',
      winPerfect: 'You found the shortest path! Only {n} moves.',
      winNormal: 'You made it in {n} moves. The shortest path is {par} moves.',
      winLastExtra: ' Now the princess and the prince are together.',
      next: 'Next level', nextLast: 'Play again', again: 'Retry',
      stuckTitle: 'Let’s find another path',
      stuckText: 'There is no route from here to collect every flower and reach the castle. Step back and try another path.',
      boatRuleTitle: 'Take your time',
      boatRuleText: 'The boat waits for you. It leaves only after you reach the other bank.',
      boatAboardTitle: 'The boat is waiting',
      boatAboardText: 'No hurry. Cross over, or return to the same spot on the bank you came from; the boat will stay.',
      boatCrossingTitle: 'Reaching the bank',
      boatCrossingText: 'First the princess reaches the bank, then the boat gently drifts away.',
      boatDepartingTitle: 'You made it across',
      boatDepartingText: 'Now the boat is leaving. Use “Step back” to bring it back.',
      boatWarningTitle: 'Let’s keep a way back',
      boatWarningText: 'This crossing would cut off a flower or the castle. We kept the boat here; try the glowing path.',
      routeWarning: 'This route would cut off a flower or the castle. We kept you here; try the glowing path.',
      helpTitle: 'How to play',
      helpLead: 'The princess wants to reach the castle, where the prince is waiting. But first she must collect every flower!',
      helpStart: 'Start playing',
      legend: [
        'Princess — move her with the arrow buttons',
        'Flower — you must collect them all',
        'Castle — the prince is waiting there',
        'Tree — you cannot pass through it',
        'Boat — waits for you, then leaves after a full crossing. Returning to your starting bank is safe',
        'Dolphin — carries you across the sea from a pier',
        'Key — opens a gate',
        'Gate — one key opens it'
      ],
      blocked: {
        edge: 'That is the edge of the garden.',
        tree: 'A tree! You cannot go this way.',
        sea: 'Deep water! Look for a boat or a pier.',
        gone: 'You have crossed with this boat. Find another boat or step back.',
        locked: 'The gate is locked — find the key first.',
        flowers: 'Collect all the flowers first.'
      },
      toastKey: 'You found a key!',
      toastGate: 'The gate opened!',
      toastDolphin: 'The dolphin helped you!',
      terms: 'Terms of Use',
      privacy: 'Privacy Policy',
      close: 'Close',
      deleteData: 'Delete my saved data',
      deleteDone: 'All saved data has been deleted.',
      copyright: 'A thinking game for children — no accounts, ads or in-app purchases.',
      credit: 'Design by', creditName: 'Morteza Riahi',
      updatedLabel: 'Last updated: {date}'
    },
    levels: [
      { name: 'Flower Garden', hint: 'Collect every flower, then head for the castle.' },
      { name: 'Boat River', hint: 'Find the flowers first. Each boat makes one full crossing; take your time.' },
      { name: 'The Golden Gate', hint: 'Pick up the key first so you can open the gate.' },
      { name: 'Dolphin Sea', hint: 'Stand on the pier and the friendly dolphin will carry you across.' },
      { name: 'The Long Journey', hint: 'Boats and a dolphin. Find the shortest way.' },
      { name: "The Prince's Castle", hint: 'Key, gate and dolphin — a long road to the castle.' }
    ],
    legal: {
      terms: {
        title: 'Terms of Use',
        body: [
          ['About the game and acceptance', 'DirectionGame is a free puzzle game for children. Using the site means accepting these terms. If the player is a child, a parent or guardian should review these terms and supervise their use of the game.'],
          ['Permitted use', 'You may play the game for personal and family use and share the official website link. Copying, republishing, selling, commercially exploiting, or presenting the code or artwork as someone else’s work is not permitted without the owner’s written consent.'],
          ['Intellectual property', 'The original code, levels, text and artwork belong to {owner}; all rights are reserved. Vazirmatn is used under its separate SIL Open Font License, which continues to govern the included font files.'],
          ['Children and safety', 'The game has no account, advertising, in-app purchase, online chat or user-content feature. It does not ask a child for a name, age, photo, location or contact detail. A parent or guardian remains responsible for age-appropriate supervision.'],
          ['Hosting and availability', 'The site is hosted on Vercel and delivered over the internet. Access may be interrupted by maintenance, network failure, technical changes or events outside our control. Continuous, error-free availability and compatibility with every device are not guaranteed.'],
          ['External services and links', 'Vercel provides technical delivery under its own terms and policies. The designer’s website is an independent destination governed by its own policies. We are not responsible for the content, availability or operation of independent third-party sites.'],
          ['Disclaimer and limitation of liability', 'The game is provided “as is” for entertainment and thinking practice; it is not educational, medical or other professional advice. To the fullest extent permitted by law, the owner is not liable for indirect loss, lost data or interruption arising from use of the site. Mandatory consumer rights are not limited.'],
          ['Changes and contact', 'The game and these terms may change for improvement, security or legal compliance. The date above identifies the current version. Questions or licence requests: {email}']
        ]
      },
      privacy: {
        title: 'Privacy Policy',
        body: [
          ['Who is responsible', '{owner} is responsible for this site’s content and decisions about its data use. For any privacy question or request, contact {email}.'],
          ['Information the game asks from you', 'The game has no account, form, advertising, behavioural analytics, profiling or purchase. It does not ask for a name, age, email, photo, precise location or user content. The game code does not send personal data to a server operated by us.'],
          ['Information stored on your device', 'Game progress (stars per level), the sound setting, chosen language and whether the introductory help was seen are stored only in browser local storage. They support requested game features, remain on that device, and can be removed with the button below or by clearing browser data.'],
          ['Vercel hosting and technical data', 'The site files are delivered by Vercel. When a web request is made, Vercel may process necessary technical data such as IP address, approximate location derived from IP, browser or device type and configuration, requested URL, timestamp, referrer, and error or security information. This supports content delivery, reliability, abuse prevention and infrastructure security.'],
          ['Shared responsibilities', 'We are responsible for the site features, content and privacy configuration we choose; Vercel is responsible for the security and operation of infrastructure under its control. Optional Vercel Web Analytics, advertising trackers and third-party analytics are not enabled for this site. Vercel’s notice is available at {hostPrivacyUrl}.'],
          ['Legal basis and cookies', 'The game sets no cookies. Local storage is used only for requested game functionality. Where GDPR or similar law applies, the host’s limited technical processing is necessary to provide and secure the service and supports legitimate interests in security and abuse prevention, while users’ rights and freedoms remain a priority.'],
          ['Retention and international transfers', 'Local game data remains on the device until you or the browser deletes it. Infrastructure data is retained according to account configuration, security needs and Vercel’s policies. Vercel operates a global network and may process data outside your country, including in the United States, using applicable legal safeguards.'],
          ["Children's privacy", 'The service is designed for children but does not ask them for contact details or personal content. We do not use technical identifiers for behavioural advertising, contacting a child or building a profile. If you believe a child sent personal information to us, contact {email} so it can be investigated and, if present, deleted.'],
          ['Security', 'The site serves static files, its primary connection is encrypted with HTTPS, and browser security policies are applied to reduce unwanted resource loading. No method of transmission or storage can be guaranteed completely risk-free.'],
          ['Your privacy rights', 'Depending on where you live, you may have rights to access, correct, delete, restrict or object to processing, and to complain to a data-protection authority. Because the game has no user account or user database, we normally hold nothing that can be matched to your identity; valid requests sent to {email} will still be reviewed.'],
          ['Changes', 'If a feature or provider is added that changes data processing, this notice will be updated before the relevant use. The date above identifies the latest version.']
        ]
      }
    }
  }
};

window.I18N_ORDER = ['en', 'fa'];
