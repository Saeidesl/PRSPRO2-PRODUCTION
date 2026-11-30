## 🎯 Current Objective
افزودن مسیر مستقل «ثبت اطلاعات» با دکمه جدید روی کارت پروژه در صفحه رویدادها؛ دکمه «مشاهده» فعلی و مسیر «ثبت رویداد» کاملاً دست‌نخورده بمانند. ثبت و ویرایش اطلاعات طراحی، الگو‌سازی و نمونه‌دوزی با استفاده از سیستم اطلاعات پروژه موجود، بدون دیتابیس موازی.

## 🗺️ Technical Spec & Architecture Map (DO NOT DELETE)
- تصمیم قطعی UI: دکمه جدید «ثبت اطلاعات» به کارت اضافه شود؛ دکمه «مشاهده» فعلی (navigate به `print-output/:projectId`) تغییر نکند. مسیر ثبت رویداد نیز خارج از scope است.
- تصمیم ذخیره‌سازی: از `28_InformationTypes`, `29_InformationTypeColumns`, `30_ProjectInformation`, `31_ProjectInformationHistory` و API موجود استفاده شود؛ شیت یا API CRUD موازی ایجاد نشود. ایجاد/configuration نوع اطلاعات باید tenant-scoped و با مجوز مناسب باشد.
- مخزن عملیاتی Frontend: `Saeidesl/PRSPRO2-PRODUCTION`؛ مبنا `main`؛ شاخه فاز: `feat/project-information-register-20261128`.
- مخزن عملیاتی Backend: `Saeidesl/PRSPRO2BACKEND-PRODUCTION`؛ مبنا `main`؛ در Discovery فقط بررسی شد. TODO5 بک‌اند `Ready for the next feature` است.
- صفحه رویداد: `pages/events.html`؛ مسیر انتخاب پروژه و ورود فعلی در `js/modules/events.js`. مسیر فعلی مرتبط با پروژه از کارت/entry انتخاب پروژه به فرم ثبت رویداد متصل است و باید با بررسی دقیق handlerها و modalها جایگزین شود، نه به‌صورت مسیر موازی.
- لایه API Frontend: `js/core/api.js`؛ استفاده از API wrapper موجود (token، error handling، caching/invalidation) الزامی است.
- Backend موجود: `Router.js` و `EventService.js`؛ کنترل Tenant/permissions و دسترسی پروژه در سرویس‌های فعلی. هر API جدید باید از Router، AccessControlService و الگوی Response موجود استفاده کند.
- Google Sheets: ساخت Sheet اختصاصی با headerهای داده درخواستی و شناسه ارتباطی پروژه (ProjectID)؛ رکورد واحد به‌ازای هر پروژه، با کنترل duplicate و عملیات update به‌جای insert تکراری. نام دقیق sheet و repository پس از ردیابی DatabaseSetup و repository patterns در Task 2 تعیین شود.
- قرارداد داده پیشنهادی: ProjectID (کلید ارتباطی/unique)، کد، عنوان، طراح، الگو ساز، نمونه دوز، تعداد، جنس پارچه، سایز بندی، شروع الگو سازی، پایان الگو سازی، شروع نمونه دوزی، پایان نمونه دوزی، تاریخ تایید توسط مدیر، تاریخ ارسال به برش. ProjectID ممکن است ستون فنی باشد و در UI نمایش داده نشود؛ کد و عنوان نیز از نظر business rule نیاز به تطبیق با داده پروژه دارد.
- رفتار UI: فقط دکمه موجود «مشاهده» روی کارت‌های پروژه در بخش رویدادها تغییر نام به «ثبت اطلاعات» می‌دهد؛ کلیک آن Modal اختصاصی را باز می‌کند. در بازکردن، وجود رکورد بررسی شود؛ رکورد موجود به فرم populate شود و قابل ویرایش باشد؛ در غیر این صورت فرم خالی. Save برای رکورد موجود update و برای رکورد جدید insert؛ جلوگیری از رکورد تکراری.
- محدوده: فقط action دکمه «مشاهده» روی کارت‌های پروژه در بخش رویدادها، label آن و Modal اختصاصی؛ دکمه/مسیر «ثبت رویداد»، فرم رویداد، مسیرهای مستقل، تاریخچه و workflow کاملاً دست‌نخورده. از حذف functionality یا داده موجود اجتناب شود.
- مشخصات سایزبندی و قالب ذخیره‌سازی آن در Task 2 باید با داده/الگوهای فعلی پروژه (رنگ/سایز یا اطلاعات مرکزی) سازگار بررسی شود؛ فرض اولیه ذخیره ساختار قابل بازسازی JSON است، تصمیم قطعی بعد از بررسی.
- فایل‌های معماری/کد در Discovery: `pages/events.html`, `js/modules/events.js`, Backend `Router.js`, `EventService.js`, `DatabaseSetup.js` و repository patterns. بررسی اولیه ساختار UI و event service انجام شد؛ ردیابی کامل API/schema و مجوزها در Macro-task بعدی.

## 📋 Macro-Task Queue & Implementation Log
- [x] Task 1 — Discovery & Planning: مرور TODO5/ARCHITECTURE، baseline مخازن و branch، صفحه ورود به ثبت رویداد، ساختار API و ذخیره‌سازی؛ تعریف نقشه و task queue.
  - *Log:* Frontend `main` آخرین commit مشاهده‌شده `70aeb8252edc458cba4612e6a8ed6a971d9ed710`؛ branch فاز `feat/project-information-register-20261128` از `main` ساخته شد. Backend `main` آخرین commit قابل مشاهده در نتایج commit `98917163a1681f8878f37f9e8b7f49a8ed0b191e` و TODO5 برابر «Ready for the next feature» بود. `pages/events.html` مسیرهای «ثبت از طریق پروژه»، «کارهای من» و «ثبت مستقل» را دارد؛ `js/modules/events.js` ماژول مرکزی entry، فرم، بارگذاری پروژه و رویداد، cache و modal را مدیریت می‌کند. Backend `EventService.js` منطق رویداد، tenant/project access و workflow را دارد؛ `Router.js` و `DatabaseSetup.js` باید در Task 2 به‌طور کامل برای مسیر sheet/repository/permissions بررسی شوند. هیچ کد اجرایی، API یا داده عملیاتی تغییر نکرده است.
- [ ] Task 2 — Data Model, Backend API & Save/Load Contract (IN PROGRESS): تکمیل ردیابی معماری سیستم اطلاعات موجود و تعیین روش امن ایجاد/configuration نوع اطلاعات؛ reuse API و repository موجود، بدون ایجاد Sheet جدید.
- [ ] Task 3 — Frontend مسیر مستقل و دکمه جدید: افزودن route/page و action جدید روی کارت پروژه؛ دکمه «مشاهده» و ثبت رویداد تغییر نکنند.
- [ ] Task 4 — Integration, Regression & Operational Acceptance: تست مجوز، load/save/edit، tenant isolation، responsive و CI؛ توقف برای تست PO.

