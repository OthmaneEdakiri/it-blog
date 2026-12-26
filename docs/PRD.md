# IT Blog Platform — PRD (Revised)
 
Dec 20, 2026 · @Othmane · Revision of the Dec 19 summary
 
A multi-author technology blog built on Next.js, TypeScript, and PostgreSQL: a public reader site, an admin dashboard, and an editorial workflow of draft, review, approve, publish.
 
## 1. Goals and scope
 
- **Goals:** fast responsive reading; multi-author publishing with editorial review; categories and tags; search-engine visibility; admin tools for users, content, and settings; a maintainable base.
- **v1.0 succeeds when** a team of authors and editors can take an article from draft to a published, searchable, indexable page, through review, without developer help.
- **Not in v1.0:** multi-tenant CMS, paid subscriptions, real-time co-editing, native apps, AI publishing without human review, a public third-party API, reader accounts and comments, interface translation and multi-language switching.
 
## 2. Roles and security
 
Public visitors read without an account. There are no reader accounts in v1.0 (they have no function until comments arrive in Version 2). Staff roles are fixed in code; there is no dynamic Permission table in v1.0.
 
| Capability | Author | Editor | Admin | Super Admin |
|---|---|---|---|---|
| Write, edit, submit, and withdraw own articles | ✓ | ✓ | ✓ | ✓ |
| Approve or reject other people's articles | – | ✓ | ✓ | ✓ |
| Publish, unpublish, archive; edit published articles | – | ✓ | ✓ | ✓ |
| Manage categories and tags | – | ✓ | ✓ | ✓ |
| Manage Author and Editor accounts | – | – | ✓ | ✓ |
| General settings (site info, contact email) | – | – | ✓ | ✓ |
| Manage Admin and Super Admin accounts; security settings (embed allowlist, upload limits) | – | – | – | ✓ |
 
Rules:
 
- Every protected operation is authorized on the server, not only hidden in the UI.
- A user can assign or change only roles strictly below their own; no one can change their own role; at least one active Super Admin must always exist.
- Deactivated users cannot sign in, and their existing sessions stop working at once: active status and role are re-checked against the database on every protected operation (database sessions).
- Deactivating or deleting a user never removes published articles. A user with articles is deactivated, not deleted; hard deletion requires reassigning their articles first. Their `/authors/[slug]` page keeps showing published articles.
- No one approves their own article, except a Super Admin, and that approval is logged.
- The public sees published content only. Previews of unpublished content require sign-in and permission, are never cached, carry `noindex`, and never appear in the sitemap.
 
## 3. Stack and architecture
 
Next.js App Router, TypeScript, React, Tailwind CSS, shadcn/ui, managed PostgreSQL (with connection pooling) and Prisma, Zod, Auth.js, Tiptap, S3-compatible storage, Resend, a Redis-compatible store (such as Upstash) for rate limits, an error-tracking service (such as Sentry), Vitest, Playwright, GitHub Actions, Vercel.
 
- Server Components by default; Server Actions for admin changes; Route Handlers only for public endpoints.
- Admin routes live under `/admin/...` and use `[id]`; public routes use `[slug]`. Next.js allows one dynamic segment name per path level, so the two never share a level.
- Tiptap JSON is the source of truth. HTML is rendered on the server from supported nodes only and sanitized. Search text and reading time are derived from the JSON on save.
- Files live in object storage; metadata lives in PostgreSQL.
- Prisma cannot express a unique index on `lower(email)` or a tsvector column with a GIN index; these use `citext` or hand-written SQL migrations, which the roadmap accounts for.
 
## 4. Article workflow
 
Statuses: DRAFT, PENDING\_REVIEW, APPROVED, REJECTED, PUBLISHED, ARCHIVED. SCHEDULED is reserved for Version 2 and not exposed in v1.0. Editor+ means Editor, Admin, or Super Admin.
 
| Transition | Who | Conditions |
|---|---|---|
| DRAFT → PENDING\_REVIEW | Author (own article) | Title, category, content, and featured image with alt text are present |
| PENDING\_REVIEW → DRAFT | Author (own article) | Withdraw before a decision |
| PENDING\_REVIEW → APPROVED | Editor+ | Not the article's author (see Roles) |
| PENDING\_REVIEW → REJECTED | Editor+ | A written note is required and stored as a ReviewNote |
| REJECTED → PENDING\_REVIEW | Author (own article) | After editing, with the note visible to the author |
| APPROVED → PUBLISHED | Editor+ | Sets `published_at`; approve and publish may be one action |
| PUBLISHED → DRAFT | Editor+ | Unpublish for rework; the page leaves the public site |
| PUBLISHED → ARCHIVED | Editor+ | Retire the article; the page leaves the public site |
| ARCHIVED → DRAFT | Editor+ | Restore |
 
Any other transition is rejected on the server.
 
- Authors edit only their own articles in DRAFT or REJECTED; articles in PENDING\_REVIEW or APPROVED are locked for authors.
- **Editing a published article:** v1.0 has no revision history, so only Editor+ may edit a published article directly, for corrections. Every save is logged and revalidates caches. A substantial rewrite means unpublishing to DRAFT. Editing a live article through review is Version 2, together with revision history.
- Autosave applies to DRAFT and REJECTED only; published articles are saved explicitly, so half-written edits never go live.
- Slugs are unique and auto-generated from the title. Changing the slug of a published article stores the old slug in SlugHistory, and the old URL redirects (301) to the new one. Managing redirects in the interface is Version 2.
- Only PUBLISHED articles are public. Every change to published content, and every transition into or out of PUBLISHED, revalidates the article page, `/blog`, the home page, its category, tag, and author pages, the sitemap, and the RSS feed.
- Every transition runs in one database transaction that writes the status, an ActivityLog entry, and any ReviewNote or SlugHistory row.
 
## 5. Core features
 
- **Editor:** headings H2–H4 (H1 is the title), lists, links, images with required alt text, quotes, code blocks with language selection and syntax highlighting, tables, video embeds from an allowlist (YouTube privacy mode and Vimeo), autosave, preview, reading time.
- **Taxonomy:** one category and many tags per article. Editor+ manage them; authors choose from existing ones. A category with any articles cannot be deleted without reassignment; deleting a tag only removes its associations.
- **Media:** uploads go directly to object storage through signed URLs (serverless request limits rule out proxying files). Allowed types: JPEG, PNG, WebP, AVIF; SVG is excluded. Maximum 5 MB per image. The server then verifies size, extension, and the real MIME type before registering the file as Media; unverified files are deleted by a cleanup job. EXIF data is stripped, storage keys are unique, and media used by a published article cannot be deleted.
- **Language:** each article has a `language` field (Arabic or English). Text direction follows it, slugs are transliterated to Latin characters, and search uses the matching PostgreSQL text-search configuration. Interface translation and linked translations are Version 2.
- **Search:** PostgreSQL Full-Text Search on published articles, with category, tag, and author filters and pagination.
- **SEO:** dynamic metadata, canonical URLs, sitemap, robots.txt, Open Graph, Twitter/X card tags, and an RSS feed at `/feed.xml`. Non-published content is never indexed.
- **Contact:** a form with server-side validation, rate limiting, and bot protection, sending email through Resend to the address in Settings.
- **Static pages:** `/about`, `/privacy-policy`, and `/terms` are content files in the repository in v1.0; editing them from the dashboard comes later.
- **Public routes:** `/`, `/blog`, `/blog/[slug]`, `/categories/[slug]`, `/tags/[slug]`, `/authors/[slug]`, `/about`, `/contact`, `/privacy-policy`, `/terms`, plus `/feed.xml`, `/sitemap.xml`, `/robots.txt`.
 
## 6. Data and API
 
- **Entities (v1.0):**
  - User: email, password hash, role, active flag, display name, slug, bio.
  - Post: title, slug, excerpt, content JSON, language, status, author, category, featured image and alt text, SEO fields, `submitted_at`, `published_at`.
  - Category, Tag, PostTag.
  - ReviewNote: post, reviewer, decision, note.
  - SlugHistory: post, old slug.
  - Media: storage key, MIME type, size, dimensions, uploader.
  - ActivityLog: actor, action, entity, timestamp, metadata (including every status transition).
  - PasswordResetToken: user, token hash, expiry, used time.
  - Settings: site info, contact email, embed allowlist, upload limits.
  - Sessions are managed by Auth.js. A Subscriber entity arrives with the newsletter.
- **Constraints:** unique case-insensitive email; unique slugs (articles, categories, tags, authors, and old slugs); foreign keys; indexes on (status, published\_at), author, category, and full-text search; UTC timestamps; transactions for multi-step operations.
- **API:** Server Actions for admin mutations. Route Handlers only for public endpoints: search, published articles, and the contact form. Every endpoint validates input, authorizes, and rate-limits through the shared store.
 
## 7. Releases
 
- **v1.0:** login, password reset, role-based access, user management; article CRUD with the review workflow, review notes, and slug redirects; categories, tags, editor, media, featured image, preview; public pages, search, RSS, contact form, and static pages; SEO essentials including Open Graph and Twitter/X cards; server-side validation and authorization, tests, deployment, error logging, backups.
- **First post-launch release:** newsletter subscription (double opt-in, unsubscribe), structured data, article table of contents, two-factor authentication for Admin and Super Admin, editing static pages from the dashboard.
- **Version 2:** reader accounts and comments, newsletter campaigns, advanced analytics, revision history with review of edits to published articles, scheduled publishing, typo-tolerant search, multi-language interface and linked translations, redirect management.
 
## 8. Roadmap (10 weeks)
 
The plan assumes a team of 2–3 full-time developers; with one developer it needs a smaller scope. Tests are written within each phase, not at the end.
 
1. Weeks 1–2: foundation, database design, authentication, authorization, CI, staging environment, error logging.
2. Week 3: user management, categories and tags.
3. Weeks 4–5: editor, media upload, featured image.
4. Weeks 6–7: review workflow, preview, slug history, activity log, publishing and cache revalidation.
5. Weeks 8–9: public site, search, SEO, RSS, contact form, static pages.
6. Week 10: security review, performance and accessibility fixes, backup restore test, documentation, production launch.
 
If the schedule slips, cut in this order: tables, video embeds, autosave (keep manual save), author avatars.
 
## 9. Quality and success metrics
 
- **Security:** server-side authorization and validation; protection against XSS, CSRF, and SQL injection; secure cookies and database sessions; passwords of at least 12 characters hashed with Argon2id or bcrypt; rate limits on login, reset, search, contact, and uploads; validated uploads; secrets outside code; dependency audit in CI. A Content Security Policy is **required**, with frames limited to the video allowlist. Two-factor authentication for Admin and Super Admin follows after launch; until then, strong passwords and login rate limits apply.
- **Performance and accessibility:** server rendering, optimized images, pagination, indexes, Core Web Vitals monitoring, WCAG 2.2 AA with automated axe checks in Playwright (no serious or critical violations) and a manual keyboard pass.
- **Operations:** daily database backups, recovery point of at most 24 hours and recovery time of at most 4 hours (proposed), and a tested restore before launch.
- **Testing:** unit and integration tests for slugs (including Arabic titles and collisions), every cell of the permission and transition tables, publishing, and cache revalidation. Playwright journeys: author drafts and submits, editor approves and publishes, reader finds the article through search, old slug redirects, unauthorized and deactivated access is blocked.
- **Key acceptance criteria:**
  1. An Author calling an editor-only action directly gets 403 and nothing changes.
  2. No one can change their own role, and an Admin cannot create or promote a Super Admin.
  3. A deactivated user's next request is rejected, even with a previously valid session.
  4. Rejecting without a note fails validation.
  5. Changing a published slug keeps the old URL working through a 301 redirect.
  6. Non-published articles never appear in search, listings, the sitemap, the RSS feed, or by direct URL.
  7. A file whose real type differs from its extension is rejected, and an image without alt text cannot be inserted.
  8. Publishing or editing a published article shows on the home, category, tag, and author pages without a redeploy.
- **Done means:** requirements met, validation and authorization enforced, tests passing, accessibility checked, backup restore verified, no known critical or high security issue.
 
| Metric | Proposed target |
|---|---|
| Time to publish (submission to publication, from ActivityLog timestamps) | Median ≤ 48 hours |
| Editorial throughput | Published articles per week; baseline after 4 weeks, then a target |
| Organic visibility | Search Console connected at launch; all published articles indexed; target after a 3-month baseline |
| Core Web Vitals (75th percentile) | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 |
| Error rate | Server errors below 1% of requests |
| Unresolved vulnerabilities | None critical or high at launch |
 
## 10. Decisions and open questions
 
**Decisions made in this revision (please confirm):**
 
1. Reader accounts move to Version 2; v1.0 has staff roles only.
2. Roles and permissions are fixed in code; Super Admin differs from Admin by managing privileged accounts and security settings.
3. Published articles are edited directly only by Editor+ until revision history exists.
4. SlugHistory is part of v1.0 so slug changes can redirect.
5. Articles carry a language field from the start to avoid a schema change in Version 2.
6. Twitter/X cards (just metadata) and RSS move into v1.0; newsletter, structured data, and two-factor authentication follow after launch.
7. Static pages are repository files in v1.0.
 
**Open questions:**
 
1. Why build rather than adopt WordPress or Ghost? The answer should be recorded here.
2. Primary content language and expected publishing volume.
3. Team size and fixed launch date.
4. Hosting vendors for PostgreSQL, object storage, and the rate-limit store.
5. Who writes and maintains the privacy policy and terms?
 
 
---
 
# منصة IT Blog — وثيقة متطلبات المنتج (نسخة معدّلة)
 
Dec 20, 2026 · @Othmane · مراجعة لملخص Dec 19
 
مدونة تقنية متعددة الكتّاب مبنية على Next.js وTypeScript وPostgreSQL، تضم موقعاً عاماً للقرّاء ولوحة إدارة وسير عمل تحريرياً: مسودة، مراجعة، اعتماد، نشر.
 
## 1. الأهداف والنطاق
 
- **الأهداف:** تجربة قراءة سريعة ومتجاوبة؛ نشر متعدد الكتّاب مع مراجعة تحريرية؛ تصنيفات ووسوم؛ ظهور جيد في محركات البحث؛ أدوات لإدارة المستخدمين والمحتوى والإعدادات؛ أساس قابل للصيانة.
- **تنجح النسخة 1.0 عندما** يستطيع فريق من الكتّاب والمحررين نقل مقال من مسودة إلى صفحة منشورة قابلة للبحث والفهرسة، عبر المراجعة، دون مساعدة مطوّر.
- **خارج النسخة 1.0:** منصة متعددة المدونات، الاشتراكات المدفوعة، التحرير التعاوني الفوري، تطبيقات الجوال الأصلية، النشر بالذكاء الاصطناعي دون مراجعة بشرية، واجهة API عامة لأطراف ثالثة، حسابات القرّاء والتعليقات، وترجمة الواجهة وتعدد اللغات.
 
## 2. الأدوار والأمان
 
الزائر العام يقرأ دون حساب. لا توجد حسابات قرّاء في النسخة 1.0 (لا وظيفة لها حتى تصل التعليقات في النسخة 2). أدوار الفريق ثابتة في الكود، ولا يوجد جدول Permission ديناميكي في النسخة 1.0.
 
| الصلاحية | Author | Editor | Admin | Super Admin |
|---|---|---|---|---|
| كتابة مقالاته وتعديلها وإرسالها وسحبها | ✓ | ✓ | ✓ | ✓ |
| اعتماد مقالات الآخرين أو رفضها | – | ✓ | ✓ | ✓ |
| النشر وإلغاء النشر والأرشفة؛ تعديل المقالات المنشورة | – | ✓ | ✓ | ✓ |
| إدارة التصنيفات والوسوم | – | ✓ | ✓ | ✓ |
| إدارة حسابات Author وEditor | – | – | ✓ | ✓ |
| الإعدادات العامة (بيانات الموقع، بريد التواصل) | – | – | ✓ | ✓ |
| إدارة حسابات Admin وSuper Admin؛ إعدادات الأمان (قائمة الفيديو المعتمدة، حدود الرفع) | – | – | – | ✓ |
 
القواعد:
 
- تُفرض الصلاحيات على الخادم لكل عملية محمية، وليس بإخفاء عناصر الواجهة فقط.
- يستطيع المستخدم منح أو تغيير الأدوار الأدنى من دوره فقط؛ لا يغيّر أحد دور نفسه؛ ويجب أن يبقى Super Admin نشط واحد على الأقل.
- من عُطّل حسابه لا يسجّل الدخول، وتتوقف جلساته القائمة فوراً: تُفحص حالة المستخدم ودوره في قاعدة البيانات عند كل عملية محمية (جلسات في قاعدة البيانات).
- تعطيل المستخدم أو حذفه لا يزيل مقالاته المنشورة. من لديه مقالات يُعطَّل ولا يُحذف؛ ولا يتم الحذف النهائي قبل إعادة إسناد مقالاته. وتبقى صفحة `/authors/[slug]` تعرض مقالاته المنشورة.
- لا يعتمد أحد مقالته بنفسه، إلا Super Admin ويُسجَّل ذلك.
- لا يرى الزائر إلا المحتوى المنشور. معاينة غير المنشور تتطلب تسجيل الدخول وصلاحية، ولا تُخزَّن مؤقتاً، وتحمل `noindex`، ولا تظهر في خريطة الموقع.
 
## 3. التقنيات والبنية
 
Next.js (App Router) وTypeScript وReact وTailwind CSS وshadcn/ui وPostgreSQL مُدار (مع connection pooling) وPrisma وZod وAuth.js وTiptap وتخزين متوافق مع S3 وResend ومخزن متوافق مع Redis (مثل Upstash) لتحديد المعدل وخدمة تتبع أخطاء (مثل Sentry) وVitest وPlaywright وGitHub Actions والاستضافة على Vercel.
 
- مكونات الخادم هي الافتراضية، وتُستخدم Server Actions لتعديلات الإدارة، وRoute Handlers للنقاط العامة فقط.
- مسارات الإدارة تحت `/admin/...` وتستخدم `[id]`، والمسارات العامة تستخدم `[slug]`. يسمح Next.js باسم واحد للمقطع الديناميكي في كل مستوى، لذلك لا يلتقيان في المستوى نفسه.
- JSON الخاص بـ Tiptap هو مصدر الحقيقة. يُولَّد HTML على الخادم من العناصر المدعومة فقط ويُعقَّم. ويُستخرج نص البحث وزمن القراءة من JSON عند الحفظ.
- تُحفظ الملفات في التخزين السحابي وبياناتها الوصفية في PostgreSQL.
- لا يعبّر Prisma عن فهرس فريد على `lower(email)` ولا عن عمود tsvector مع فهرس GIN؛ يُستخدم `citext` أو ترحيلات SQL يدوية، وهذا محسوب في خطة التنفيذ.
 
## 4. سير عمل المقال
 
الحالات: DRAFT وPENDING\_REVIEW وAPPROVED وREJECTED وPUBLISHED وARCHIVED. حالة SCHEDULED محجوزة للنسخة 2 وغير ظاهرة في النسخة 1.0. يعني Editor+ كلاً من Editor وAdmin وSuper Admin.
 
| الانتقال | من يملكه | الشروط |
|---|---|---|
| DRAFT ← PENDING\_REVIEW | Author (مقالته) | وجود العنوان والتصنيف والمحتوى والصورة البارزة بنص بديل |
| PENDING\_REVIEW ← DRAFT | Author (مقالته) | السحب قبل صدور القرار |
| PENDING\_REVIEW ← APPROVED | Editor+ | ألا يكون كاتب المقال (انظر الأدوار) |
| PENDING\_REVIEW ← REJECTED | Editor+ | ملاحظة مكتوبة إلزامية تُحفظ في ReviewNote |
| REJECTED ← PENDING\_REVIEW | Author (مقالته) | بعد التعديل، مع ظهور الملاحظة للكاتب |
| APPROVED ← PUBLISHED | Editor+ | يضبط `published_at`؛ ويجوز الاعتماد والنشر في إجراء واحد |
| PUBLISHED ← DRAFT | Editor+ | إلغاء النشر لإعادة العمل؛ تخرج الصفحة من الموقع العام |
| PUBLISHED ← ARCHIVED | Editor+ | إيقاف المقال؛ تخرج الصفحة من الموقع العام |
| ARCHIVED ← DRAFT | Editor+ | الاسترجاع |
 
يرفض الخادم أي انتقال آخر.
 
- يعدّل الكاتب مقالاته فقط وبحالة DRAFT أو REJECTED؛ والمقالات بحالة PENDING\_REVIEW أو APPROVED مقفلة أمام الكاتب.
- **تعديل مقال منشور:** لا يوجد سجل مراجعات في النسخة 1.0، لذلك يعدّل المقال المنشور مباشرةً Editor+ فقط، لأجل التصحيحات. كل حفظ يُسجَّل ويُعيد توليد الصفحات المخزّنة. وإعادة الكتابة الجوهرية تعني إلغاء النشر إلى DRAFT. أما تعديل مقال حي عبر المراجعة فهو من النسخة 2 مع سجل المراجعات.
- الحفظ التلقائي لحالتي DRAFT وREJECTED فقط؛ والمقالات المنشورة تُحفظ يدوياً، حتى لا تظهر تعديلات نصف مكتوبة للعامة.
- الروابط (slugs) فريدة وتُولَّد تلقائياً من العنوان. تغيير رابط مقال منشور يحفظ الرابط القديم في SlugHistory، ويُحوَّل القديم (301) إلى الجديد. أما إدارة إعادة التوجيه من الواجهة فهي من النسخة 2.
- المقالات بحالة PUBLISHED وحدها عامة. كل تغيير في محتوى منشور، وكل انتقال إلى PUBLISHED أو منه، يُعيد توليد صفحة المقال و`/blog` والرئيسية وصفحات تصنيفه ووسومه وكاتبه وخريطة الموقع وخلاصة RSS.
- كل انتقال يُنفَّذ في معاملة واحدة بقاعدة البيانات تكتب الحالة وسجل ActivityLog وأي ReviewNote أو SlugHistory.
 
## 5. الميزات الأساسية
 
- **المحرر:** عناوين من H2 إلى H4 (H1 لعنوان المقال)، قوائم، روابط، صور بنص بديل إلزامي، اقتباسات، كتل أكواد مع اختيار اللغة وتلوين الصياغة، جداول، فيديو من قائمة معتمدة (YouTube بوضع الخصوصية وVimeo)، حفظ تلقائي، معاينة، وزمن القراءة.
- **التصنيف:** تصنيف واحد ووسوم متعددة لكل مقال. يديرها Editor+، ويختار الكتّاب من الموجود. لا يُحذف تصنيف فيه أي مقالات دون إعادة إسنادها؛ وحذف الوسم يزيل ارتباطاته فقط.
- **الوسائط:** يُرفع الملف مباشرة إلى التخزين السحابي عبر روابط موقّعة (حدود الطلبات في بيئة serverless تمنع تمريره عبر الخادم). الأنواع المسموحة: JPEG وPNG وWebP وAVIF، ويُستثنى SVG. الحد الأقصى 5 MB للصورة. ثم يتحقق الخادم من الحجم والامتداد ونوع MIME الفعلي قبل تسجيل الملف كـ Media، وتُحذف الملفات غير المتحقق منها بمهمة تنظيف. تُزال بيانات EXIF، والمفاتيح فريدة، ولا تُحذف وسائط مستخدمة في مقال منشور.
- **اللغة:** لكل مقال حقل `language` (عربي أو إنجليزي). يتبع اتجاه النص هذا الحقل، وتُحوَّل الروابط إلى أحرف لاتينية، ويستخدم البحث إعداد البحث النصي المناسب في PostgreSQL. أما ترجمة الواجهة والترجمات المرتبطة فمن النسخة 2.
- **البحث:** البحث النصي الكامل في PostgreSQL ضمن المقالات المنشورة، مع فلترة بالتصنيف والوسم والكاتب وترقيم.
- **SEO:** بيانات وصفية ديناميكية، روابط canonical، خريطة الموقع، robots.txt، Open Graph، وسوم بطاقات Twitter/X، وخلاصة RSS على `/feed.xml`. ولا يُفهرس أي محتوى غير منشور.
- **التواصل:** نموذج بتحقق على الخادم وتحديد معدل وحماية من الروبوتات، يرسل بريداً عبر Resend إلى العنوان المحدد في Settings.
- **الصفحات الثابتة:** `/about` و`/privacy-policy` و`/terms` ملفات محتوى داخل المستودع في النسخة 1.0؛ وتحريرها من لوحة الإدارة لاحقاً.
- **المسارات العامة:** `/`، `/blog`، `/blog/[slug]`، `/categories/[slug]`، `/tags/[slug]`، `/authors/[slug]`، `/about`، `/contact`، `/privacy-policy`، `/terms`، إضافةً إلى `/feed.xml` و`/sitemap.xml` و`/robots.txt`.
 
## 6. البيانات وواجهات API
 
- **الكيانات (النسخة 1.0):**
  - User: البريد، تجزئة كلمة المرور، الدور، حالة التفعيل، الاسم المعروض، الرابط، نبذة.
  - Post: العنوان، الرابط، المقتطف، JSON المحتوى، اللغة، الحالة، الكاتب، التصنيف، الصورة البارزة ونصها البديل، حقول SEO، `submitted_at`، `published_at`.
  - Category وTag وPostTag.
  - ReviewNote: المقال، المراجع، القرار، الملاحظة.
  - SlugHistory: المقال، الرابط القديم.
  - Media: مفتاح التخزين، نوع MIME، الحجم، الأبعاد، الرافع.
  - ActivityLog: الفاعل، الإجراء، الكيان، الوقت، بيانات إضافية (ومنها كل انتقال حالة).
  - PasswordResetToken: المستخدم، تجزئة الرمز، الانتهاء، وقت الاستخدام.
  - Settings: بيانات الموقع، بريد التواصل، قائمة الفيديو المعتمدة، حدود الرفع.
  - تُدار الجلسات عبر Auth.js. ويصل كيان Subscriber مع النشرة البريدية.
- **القيود:** بريد إلكتروني فريد غير حساس لحالة الأحرف؛ روابط فريدة (المقالات والتصنيفات والوسوم والكتّاب والروابط القديمة)؛ مفاتيح أجنبية؛ فهارس على (status, published\_at) وعلى الكاتب والتصنيف والبحث النصي؛ أوقات بتوقيت UTC؛ معاملات للعمليات متعددة الخطوات.
- **واجهات API:** Server Actions لتعديلات الإدارة. وRoute Handlers للنقاط العامة فقط: البحث والمقالات المنشورة ونموذج التواصل. كل نقطة تتحقق من المدخلات وتفوّض الصلاحيات وتحدّ المعدل عبر المخزن المشترك.
 
## 7. الإصدارات
 
- **النسخة 1.0:** تسجيل الدخول واستعادة كلمة المرور والتحكم بالوصول حسب الأدوار وإدارة المستخدمين؛ إدارة المقالات مع سير المراجعة وملاحظات المراجعة وإعادة توجيه الروابط؛ التصنيفات والوسوم والمحرر والوسائط والصورة البارزة والمعاينة؛ صفحات عامة وبحث وRSS ونموذج تواصل وصفحات ثابتة؛ أساسيات SEO بما فيها Open Graph وبطاقات Twitter/X؛ تحقق وصلاحيات على الخادم، واختبارات، ونشر إنتاجي، وتسجيل أخطاء، ونسخ احتياطية.
- **أول إصدار بعد الإطلاق:** الاشتراك في النشرة البريدية (تأكيد مزدوج وإلغاء اشتراك)، والبيانات المنظمة، وفهرس محتويات المقال، والمصادقة الثنائية لـ Admin وSuper Admin، وتحرير الصفحات الثابتة من اللوحة.
- **النسخة 2:** حسابات القرّاء والتعليقات، وحملات النشرة البريدية، والتحليلات المتقدمة، وسجل المراجعات مع مراجعة تعديلات المقالات المنشورة، والنشر المجدول، والبحث المتسامح مع الأخطاء الإملائية، وواجهة متعددة اللغات مع ترجمات مرتبطة، وإدارة إعادة التوجيه.
 
## 8. خطة التنفيذ (10 أسابيع)
 
تفترض الخطة فريقاً من 2–3 مطورين بدوام كامل؛ ومع مطور واحد يلزم تقليص النطاق. تُكتب الاختبارات داخل كل مرحلة وليس في النهاية.
 
1. الأسبوعان 1–2: التأسيس وتصميم قاعدة البيانات والمصادقة والصلاحيات وCI وبيئة staging وتسجيل الأخطاء.
2. الأسبوع 3: إدارة المستخدمين والتصنيفات والوسوم.
3. الأسبوعان 4–5: المحرر ورفع الوسائط والصورة البارزة.
4. الأسبوعان 6–7: سير المراجعة والمعاينة وSlugHistory وسجل النشاط والنشر وإعادة توليد الصفحات المخزّنة.
5. الأسبوعان 8–9: الموقع العام والبحث وSEO وRSS ونموذج التواصل والصفحات الثابتة.
6. الأسبوع 10: المراجعة الأمنية وإصلاحات الأداء وإمكانية الوصول واختبار استعادة النسخ الاحتياطية والتوثيق والإطلاق.
 
إذا تأخر الجدول، يُقتطع بهذا الترتيب: الجداول، ثم تضمين الفيديو، ثم الحفظ التلقائي (يبقى الحفظ اليدوي)، ثم صور الكتّاب الشخصية.
 
## 9. الجودة ومقاييس النجاح
 
- **الأمان:** صلاحيات وتحقق على الخادم؛ حماية من XSS وCSRF وSQL injection؛ ملفات تعريف ارتباط آمنة وجلسات في قاعدة البيانات؛ كلمات مرور 12 حرفاً على الأقل بتجزئة Argon2id أو bcrypt؛ تحديد معدل لتسجيل الدخول والاستعادة والبحث والتواصل والرفع؛ فحص الملفات المرفوعة؛ الأسرار خارج الكود؛ فحص التبعيات في CI. سياسة أمان المحتوى (CSP) **إلزامية** مع حصر الإطارات في قائمة الفيديو المعتمدة. وتأتي المصادقة الثنائية لـ Admin وSuper Admin بعد الإطلاق، وإلى ذلك الحين تُطبَّق كلمات المرور القوية وتحديد معدل الدخول.
- **الأداء وإمكانية الوصول:** عرض من الخادم، صور محسّنة، ترقيم، فهارس، مراقبة Core Web Vitals، والالتزام بمعيار WCAG 2.2 AA مع فحوص axe آلية في Playwright (دون مخالفات خطيرة أو حرجة) ومراجعة يدوية للوحة المفاتيح.
- **التشغيل:** نسخ احتياطية يومية لقاعدة البيانات، ونقطة استرجاع لا تتجاوز 24 ساعة وزمن استرجاع لا يتجاوز 4 ساعات (مقترح)، واختبار استعادة قبل الإطلاق.
- **الاختبار:** اختبارات وحدة وتكامل للروابط (بما فيها العناوين العربية والتعارضات) ولكل خانة في جدولي الصلاحيات والانتقالات وللنشر وإعادة توليد الصفحات. ورحلات Playwright: يكتب الكاتب ويرسل، ويعتمد المحرر وينشر، ويجد القارئ المقال بالبحث، ويعمل تحويل الرابط القديم، ويُمنع الوصول غير المصرّح به والوصول بحساب معطّل.
- **معايير القبول الأساسية:**
  1. استدعاء Author لإجراء خاص بالمحرر مباشرةً يعيد 403 ولا يتغير شيء.
  2. لا يستطيع أحد تغيير دور نفسه، ولا يستطيع Admin إنشاء Super Admin أو ترقية أحد إليه.
  3. يُرفض أول طلب لمستخدم عُطّل حسابه، حتى لو كانت جلسته السابقة صالحة.
  4. الرفض دون ملاحظة يفشل في التحقق.
  5. تغيير رابط مقال منشور يُبقي الرابط القديم يعمل عبر تحويل 301.
  6. لا يظهر أي مقال غير منشور في البحث أو القوائم أو خريطة الموقع أو RSS أو عبر الرابط المباشر.
  7. يُرفض ملف يختلف نوعه الفعلي عن امتداده، ولا يمكن إدراج صورة بلا نص بديل.
  8. نشر مقال أو تعديل مقال منشور يظهر في الرئيسية وصفحات التصنيف والوسوم والكاتب دون إعادة نشر للموقع.
- **معيار الاكتمال:** تحقق المتطلبات، وفرض التحقق والصلاحيات، ونجاح الاختبارات، وفحص إمكانية الوصول، والتحقق من استعادة النسخ الاحتياطية، وعدم وجود ثغرة أمنية حرجة أو عالية معروفة.
 
| المقياس | الهدف المقترح |
|---|---|
| زمن النشر (من الإرسال إلى النشر، من طوابع ActivityLog) | وسيط ≤ 48 ساعة |
| إنتاجية التحرير | عدد المقالات المنشورة أسبوعياً؛ خط أساس بعد 4 أسابيع ثم هدف |
| الظهور العضوي | ربط Search Console عند الإطلاق؛ فهرسة كل المقالات المنشورة؛ هدف بعد خط أساس لثلاثة أشهر |
| Core Web Vitals (النسبة المئوية 75) | LCP ≤ 2.5 ث، INP ≤ 200 مللي ث، CLS ≤ 0.1 |
| معدل الأخطاء | أخطاء الخادم أقل من 1% من الطلبات |
| الثغرات غير المعالجة | لا ثغرات حرجة أو عالية عند الإطلاق |
 
## 10. القرارات والأسئلة المفتوحة
 
**قرارات اتُّخذت في هذه المراجعة (يرجى تأكيدها):**
 
1. تُنقل حسابات القرّاء إلى النسخة 2؛ والنسخة 1.0 فيها أدوار الفريق فقط.
2. الأدوار والصلاحيات ثابتة في الكود؛ ويختلف Super Admin عن Admin بإدارة الحسابات ذات الامتياز وإعدادات الأمان.
3. لا يعدّل المقالات المنشورة مباشرةً إلا Editor+ إلى أن يوجد سجل مراجعات.
4. يدخل SlugHistory في النسخة 1.0 ليعمل تحويل الروابط.
5. تحمل المقالات حقل اللغة من البداية لتفادي تغيير المخطط في النسخة 2.
6. تنتقل بطاقات Twitter/X (وسوم فقط) وRSS إلى النسخة 1.0؛ وتأتي النشرة والبيانات المنظمة والمصادقة الثنائية بعد الإطلاق.
7. الصفحات الثابتة ملفات في المستودع في النسخة 1.0.
 
**أسئلة مفتوحة:**
 
1. لماذا البناء بدل اعتماد WordPress أو Ghost؟ ينبغي تسجيل الإجابة هنا.
2. لغة المحتوى الأساسية وحجم النشر المتوقع.
3. حجم الفريق وموعد الإطلاق الثابت.
4. مزوّدو الخدمة لـ PostgreSQL والتخزين السحابي ومخزن تحديد المعدل.
5. من يكتب سياسة الخصوصية والشروط ويصونها؟
 