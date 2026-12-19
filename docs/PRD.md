# IT Blog Platform — PRD (Short Summary)

Dec 19, 2026 · @Othmane

A multi-author technology blog built on Next.js, TypeScript, and PostgreSQL: a public reader site, an admin dashboard, and an editorial workflow of draft, review, approve, publish.

## Goals and scope

- **Goals:** fast responsive reading; multi-author publishing with editorial review; categories and tags; search-engine visibility; admin tools for users, content, and settings; a maintainable base.
- **Not in v1.0:** multi-tenant CMS, paid subscriptions, real-time co-editing, native apps, AI publishing without human review, a public third-party API.

## Roles and security

- **Super Admin:** full access.
- **Admin:** users, content, and settings.
- **Editor:** reviews, approves, and publishes articles.
- **Author:** writes own articles and submits them for review.
- **Reader:** optional account; public visitors need none.
- Every protected operation is authorized on the server, not only hidden in the UI.
- Authors edit only their own drafts; no one can grant themselves a role; deactivated users cannot sign in; the public sees published content only.

## Stack and architecture

Next.js App Router, TypeScript, React, Tailwind CSS, shadcn/ui, PostgreSQL with Prisma, Zod, Auth.js, Tiptap, S3-compatible storage, Resend, Vitest, Playwright, Vercel. Server Components by default; Server Actions for admin changes; files in object storage with metadata in PostgreSQL; only supported editor nodes are rendered and all HTML is sanitized.

## Article workflow

DRAFT → PENDING\_REVIEW → APPROVED or REJECTED → PUBLISHED; ARCHIVED and SCHEDULED (Version 2) complete the set.

- Rejected articles return to the author with feedback; authors edit only DRAFT or REJECTED articles.
- Unpublishing returns an article to DRAFT or ARCHIVED.
- Slugs are unique and auto-generated; changing the slug of a published article needs a redirect.
- Only PUBLISHED articles are public; every change to published content revalidates caches.

## Core features

- **Editor:** headings H2–H4 (H1 is the title), lists, links, images with required alt text, quotes, code blocks, tables, approved video embeds, autosave, preview, reading time.
- **Taxonomy:** one category and many tags per article; a category with published articles cannot be deleted without reassignment.
- **Media:** validate size, extension, and real MIME type; unique storage keys.
- **Search:** PostgreSQL Full-Text Search on published articles, with filters and pagination.
- **SEO:** dynamic metadata, canonical URLs, sitemap, robots.txt, Open Graph; non-published content is never indexed.
- **Public routes:** `/`, `/blog`, `/blog/[slug]`, `/categories/[slug]`, `/tags/[slug]`, `/authors/[slug]`, `/about`, `/contact`, `/privacy-policy`, `/terms`.

## Data and API

- **Entities:** User, Role, Permission, Post, Category, Tag, PostTag, Media, ActivityLog, Settings.
- **Constraints:** unique case-insensitive email and unique slugs; foreign keys; indexes on (status, published\_at), author, category, and full-text search; UTC timestamps; transactions for multi-step operations.
- **API:** Server Actions for admin mutations; Route Handlers only for public endpoints such as search, published articles, and newsletter signup. Next.js cannot host `[slug]` and `[id]` at the same path level. Every endpoint validates input, authorizes, and rate-limits.

## MVP and later

- **v1.0:** login, password reset, role-based access, minimal user management; article CRUD with the review workflow; categories, tags, editor, featured image, preview; public pages with basic search and static pages; SEO essentials; server-side validation, tests, deployment, error logging, backups.
- **First post-launch release:** newsletter subscription, Twitter/X cards, structured data.
- **Version 2:** comments, newsletter campaigns, advanced analytics, revision history, scheduled publishing, typo-tolerant search, multi-language, redirect management.

## Roadmap (10 weeks)

1. Weeks 1–2: foundation, database design, authentication, authorization.
2. Week 3: minimal user management, categories and tags.
3. Weeks 4–6: article CRUD, editor and media, review and publishing workflow.
4. Weeks 7–8: public site, SEO, search.
5. Weeks 9–10: testing, security review, performance, deployment, documentation.

## Quality and success metrics

- **Security:** server-side authorization and validation; protection against XSS, CSRF, and SQL injection; secure sessions; rate limits; validated uploads; secrets outside code; a Content Security Policy is recommended.
- **Performance and accessibility:** server rendering, optimized images, pagination, indexes, Core Web Vitals, WCAG 2.2 AA.
- **Testing:** unit and integration tests for slugs, statuses, permissions, and publishing; Playwright journeys from author draft to reader search, plus blocked unauthorized access.
- **Done means:** requirements met, validation and authorization enforced, tests passing, accessibility checked, no known critical security issue.
- **Metrics:** time to publish, editorial throughput, organic visibility, Core Web Vitals, error rate, unresolved vulnerabilities.


# منصة IT Blog — وثيقة متطلبات المنتج (ملخص موجز)

Dec 19, 2026 · @Othmane

مدونة تقنية متعددة الكتّاب مبنية على Next.js وTypeScript وPostgreSQL، تضم موقعاً عاماً للقرّاء ولوحة إدارة وسير عمل تحريرياً: مسودة، مراجعة، اعتماد، نشر.

## الأهداف والنطاق

- **الأهداف:** تجربة قراءة سريعة ومتجاوبة؛ نشر متعدد الكتّاب مع مراجعة تحريرية؛ تصنيفات ووسوم؛ ظهور جيد في محركات البحث؛ أدوات لإدارة المستخدمين والمحتوى والإعدادات؛ أساس قابل للصيانة.
- **خارج النسخة 1.0:** منصة متعددة المدونات، الاشتراكات المدفوعة، التحرير التعاوني الفوري، تطبيقات الجوال الأصلية، النشر بالذكاء الاصطناعي دون مراجعة بشرية، وواجهة API عامة لأطراف ثالثة.

## الأدوار والأمان

- **Super Admin:** صلاحيات كاملة.
- **Admin:** إدارة المستخدمين والمحتوى والإعدادات.
- **Editor:** مراجعة المقالات واعتمادها ونشرها.
- **Author:** كتابة مقالاته وإرسالها للمراجعة.
- **Reader:** حساب اختياري؛ الزائر العام لا يحتاج إلى حساب.
- تُفرض الصلاحيات على الخادم لكل عملية محمية، وليس بإخفاء عناصر الواجهة فقط.
- يعدّل الكاتب مسوداته فقط؛ لا يستطيع أحد منح نفسه دوراً؛ لا يسجّل الدخول من عُطّل حسابه؛ ولا يرى الزائر إلا المحتوى المنشور.

## التقنيات والبنية

Next.js (App Router) وTypeScript وReact وTailwind CSS وshadcn/ui وPostgreSQL مع Prisma وZod وAuth.js وTiptap وتخزين متوافق مع S3 وResend وVitest وPlaywright والاستضافة على Vercel. مكونات الخادم هي الافتراضية، وتُستخدم Server Actions لتعديلات الإدارة، وتُحفظ الملفات في التخزين السحابي وبياناتها الوصفية في PostgreSQL، ولا يُعرض من المحرر إلا العناصر المدعومة مع تعقيم كل HTML.

## سير عمل المقال

DRAFT ثم PENDING\_REVIEW ثم APPROVED أو REJECTED ثم PUBLISHED، وتكتمل الحالات بـ ARCHIVED وSCHEDULED (النسخة 2).

- يعود المقال المرفوض إلى كاتبه مع ملاحظات، ولا يعدّل الكاتب إلا المقالات بحالة DRAFT أو REJECTED.
- إلغاء النشر يعيد المقال إلى DRAFT أو ARCHIVED.
- الروابط (slugs) فريدة وتُولَّد تلقائياً؛ وتغيير رابط مقال منشور يتطلب إعادة توجيه.
- المقالات بحالة PUBLISHED وحدها عامة، وكل تغيير في محتوى منشور يُعيد توليد الصفحات المخزّنة مؤقتاً.

## الميزات الأساسية

- **المحرر:** عناوين من H2 إلى H4 (H1 لعنوان المقال)، قوائم، روابط، صور بنص بديل إلزامي، اقتباسات، كتل أكواد، جداول، فيديو من مصادر معتمدة، حفظ تلقائي، معاينة، وزمن القراءة.
- **التصنيف:** تصنيف واحد ووسوم متعددة لكل مقال؛ لا يُحذف تصنيف فيه مقالات منشورة دون إعادة إسنادها.
- **الوسائط:** التحقق من الحجم والامتداد ونوع MIME الفعلي، ومفاتيح تخزين فريدة.
- **البحث:** البحث النصي الكامل في PostgreSQL ضمن المقالات المنشورة، مع الفلترة والترقيم.
- **SEO:** بيانات وصفية ديناميكية، روابط canonical، خريطة الموقع، robots.txt، وOpen Graph؛ ولا يُفهرس أي محتوى غير منشور.
- **المسارات العامة:** `/`، `/blog`، `/blog/[slug]`، `/categories/[slug]`، `/tags/[slug]`، `/authors/[slug]`، `/about`، `/contact`، `/privacy-policy`، `/terms`.

## البيانات وواجهات API

- **الكيانات:** User وRole وPermission وPost وCategory وTag وPostTag وMedia وActivityLog وSettings.
- **القيود:** بريد إلكتروني فريد غير حساس لحالة الأحرف وروابط فريدة؛ مفاتيح أجنبية؛ فهارس على (status, published\_at) وعلى الكاتب والتصنيف والبحث النصي؛ أوقات بتوقيت UTC؛ معاملات (transactions) للعمليات متعددة الخطوات.
- **واجهات API:** Server Actions لتعديلات الإدارة، وRoute Handlers للنقاط العامة فقط كالبحث والمقالات المنشورة والاشتراك في النشرة. لا يسمح Next.js بوجود `[slug]` و`[id]` على المستوى نفسه من المسار. كل نقطة تتحقق من المدخلات وتفوّض الصلاحيات وتحدّ المعدل.

## نطاق النسخة 1.0 وما بعدها

- **النسخة 1.0:** تسجيل الدخول واستعادة كلمة المرور والتحكم بالوصول حسب الأدوار وإدارة مستخدمين أساسية؛ إدارة المقالات مع سير المراجعة؛ التصنيفات والوسوم والمحرر والصورة البارزة والمعاينة؛ صفحات عامة مع بحث أساسي وصفحات ثابتة؛ أساسيات SEO؛ تحقق وصلاحيات على الخادم، واختبارات، ونشر إنتاجي، وتسجيل أخطاء، ونسخ احتياطية.
- **أول إصدار بعد الإطلاق:** الاشتراك في النشرة البريدية، وبطاقات Twitter/X، والبيانات المنظمة.
- **النسخة 2:** التعليقات، وحملات النشرة البريدية، والتحليلات المتقدمة، وسجل المراجعات، والنشر المجدول، والبحث المتسامح مع الأخطاء الإملائية، وتعدد اللغات، وإدارة إعادة التوجيه.

## خطة التنفيذ (10 أسابيع)

1. الأسبوعان 1–2: التأسيس وتصميم قاعدة البيانات والمصادقة والصلاحيات.
2. الأسبوع 3: إدارة مستخدمين أساسية والتصنيفات والوسوم.
3. الأسابيع 4–6: إدارة المقالات والمحرر والوسائط وسير المراجعة والنشر.
4. الأسبوعان 7–8: الموقع العام وSEO والبحث.
5. الأسبوعان 9–10: الاختبارات والمراجعة الأمنية والأداء والنشر والتوثيق.

## الجودة ومقاييس النجاح

- **الأمان:** صلاحيات وتحقق على الخادم؛ حماية من XSS وCSRF وSQL injection؛ جلسات آمنة؛ تحديد معدل الطلبات؛ فحص الملفات المرفوعة؛ الأسرار خارج الكود؛ ويُوصى بسياسة أمان المحتوى (CSP).
- **الأداء وإمكانية الوصول:** عرض من الخادم، صور محسّنة، ترقيم، فهارس، مراقبة Core Web Vitals، والالتزام بمعيار WCAG 2.2 AA.
- **الاختبار:** اختبارات وحدة وتكامل للروابط والحالات والصلاحيات والنشر؛ ورحلات Playwright من مسودة الكاتب إلى بحث القارئ، مع منع الوصول غير المصرّح به.
- **معيار الاكتمال:** تحقق المتطلبات، وفرض التحقق والصلاحيات، ونجاح الاختبارات، وفحص إمكانية الوصول، وعدم وجود ثغرة أمنية حرجة معروفة.
- **المقاييس:** زمن النشر، وإنتاجية التحرير، والظهور العضوي، وCore Web Vitals، ومعدل الأخطاء، والثغرات غير المعالجة.

