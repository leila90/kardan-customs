import type { SiteLocale } from "@/lib/site-config";

export type LocalizedText = Record<SiteLocale, string>;

export type BlogPost = {
    slug: string;
    coverImage: string;
    publishedAt: string; // ISO date
    updatedAt: string; // ISO date
    sources: {url: string; label: LocalizedText}[];
    title: LocalizedText;
    description: LocalizedText;
    /** Simple paragraph-per-item body. Swap for rich text/markdown when a CMS is connected. */
    content: Record<SiteLocale, string[]>;
};

const customs = {url: "https://irica.gov.ir/", label: {fa: "گمرک جمهوری اسلامی ایران", en: "Iran Customs Administration"}};
const tradePortal = {url: "https://www.ntsw.ir/", label: {fa: "سامانه جامع تجارت ایران", en: "Iran Comprehensive Trade System"}};
const harmonizedSystem = {
    url: "https://www.wcoomd.org/en/topics/nomenclature/overview/what-is-the-harmonized-system.aspx",
    label: {fa: "معرفی نظام هماهنگ‌شدهٔ طبقه‌بندی کالا در سازمان جهانی گمرک", en: "World Customs Organization overview of the Harmonized System"},
};

const posts: BlogPost[] = [
    {
        slug: "customs-clearance-process",
        coverImage: "/images/knowlegde/car.webp",
        publishedAt: "2026-05-01",
        updatedAt: "2026-12-25",
        sources: [customs, tradePortal],
        title: {
            fa: "مراحل ترخیص کالا از گمرک؛ راهنمای گام‌به‌گام",
            en: "The Customs Clearance Process: A Step-by-Step Guide",
        },
        description: {
            fa: "آشنایی با مراحل قانونی و اسناد لازم برای ترخیص کالا از گمرک ایران.",
            en: "Understand the legal steps and required documents for clearing goods through Iranian customs.",
        },
        content: {
            fa: [
                "ترخیص کالا از گمرک فرآیندی چندمرحله‌ای است که با ثبت اظهارنامه آغاز می‌شود.",
                "پیش از اظهار، شرح و تعداد اقلام را در فاکتور، فهرست عدل‌بندی و سند حمل با هم تطبیق دهید. مجوزهای لازم به نوع کالا و مقررات روز بستگی دارند. اختلاف در شرح یا مقدار را پیش از ثبت اظهارنامه پیگیری کنید.",
                "در ارزیابی، گمرک ممکن است مدارک تکمیلی یا بررسی فیزیکی بخواهد. پس از تأیید اظهار و پرداخت وجوه و انجام کنترل‌های لازم، وضعیت پروانه و مجوز خروج را بررسی کنید و سپس بارگیری را با متصدی حمل هماهنگ کنید.",
            ],
            en: [
                "Customs clearance is a multi-step process that begins with filing a customs declaration.",
                "Before filing, compare the item descriptions and quantities across the invoice, packing list and transport document. Required permits depend on the goods and current regulations. Resolve discrepancies in description or quantity before submitting the declaration.",
                "Customs may request supplementary documents or inspect the shipment during assessment. After approval, payment and completion of the required controls, confirm that release and exit permits are in place before scheduling collection.",
            ],
        },
    },
    {
        slug: "order-registration-guide",
        coverImage: "/images/knowlegde/pharma.png",
        publishedAt: "2026-05-10",
        updatedAt: "2026-12-25",
        sources: [tradePortal],
        title: {
            fa: "ثبت سفارش کالا چیست و چرا اهمیت دارد؟",
            en: "What Is Order Registration and Why Does It Matter?",
        },
        description: {
            fa: "بررسی مفهوم ثبت سفارش، جایگاه قانونی آن و نقشش در واردات موفق.",
            en: "A look at order registration, its legal standing, and its role in successful imports.",
        },
        content: {
            fa: [
                "ثبت سفارش پیش‌شرط قانونی واردات بسیاری از کالاها به کشور است.",
                "برای تشکیل پرونده در سامانه جامع تجارت، اطلاعات فروشنده و خریدار، شرح و مقدار کالا، ارزش، ارز و شرایط تحویل را با پیش‌فاکتور تطبیق دهید. پیش از قطعی‌کردن خرید یا حمل، وضعیت پرونده، مجوزهای ارجاع‌شده و اعتبار ثبت را بررسی کنید. اگر پیش‌فاکتور تغییر کرد، لزوم اصلاح پرونده و مدارک مربوط را در سامانه بررسی کنید.",
            ],
            en: [
                "Order registration is a legal prerequisite for importing many categories of goods.",
                "When creating the record in the trade portal, compare the parties, item descriptions and quantities, value, currency and delivery terms with the pro forma invoice. Before confirming purchase or shipment, check the record status, any permits referred for approval and the period of validity. If the invoice changes, check whether the record and supporting documents need to be updated.",
            ],
        },
    },
    {
        slug: "customs-tariff-basics",
        coverImage: "/images/knowlegde/carPart.webp",
        publishedAt: "2026-05-18",
        updatedAt: "2026-12-25",
        sources: [customs, harmonizedSystem],
        title: {
            fa: "آشنایی با تعرفه گمرکی و نحوه محاسبه آن",
            en: "Understanding Customs Tariffs and How They're Calculated",
        },
        description: {
            fa: "تعرفه گمرکی چگونه تعیین می‌شود و چه عواملی بر آن اثر می‌گذارند؟",
            en: "How customs tariffs are determined and which factors influence them.",
        },
        content: {
            fa: [
                "شش رقم نخست کد HS طبقه‌بندی بین‌المللی کالا را مشخص می‌کند. در جدول تعرفهٔ ملی، ردیف‌های جزئی‌تر به این کد افزوده می‌شوند. برای تعیین ردیف، جنس، کارکرد، اجزا و شکل عرضهٔ کالا را با متن ردیف و یادداشت‌های فصل تطبیق دهید.",
                "برای برآورد حقوق ورودی، ردیف تعرفه و تاریخ ورود را با مقررات جاری تطبیق دهید و ارزش گمرکی و مدارک مبدأ را بررسی کنید. هزینه‌های حمل، انبارداری و سایر مبالغ ممکن است در برآورد هزینهٔ کل واردات جداگانه محاسبه شوند.",
            ],
            en: [
                "The first six digits of an HS code identify the international classification. National tariff schedules add more detailed lines. To select a line, compare the composition, function, components and presentation of the product with the heading and relevant chapter notes.",
                "To estimate import duty, check the tariff line and date of import against current rules and verify the customs value and origin documents. Freight, storage and other charges may need to be considered separately in the total landed-cost estimate.",
            ],
        },
    },
];

export function getAllPosts(): BlogPost[] {
    return [...posts].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
    return posts.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
    return posts.map((post) => post.slug);
}

export function readingMinutes(post: BlogPost, locale: SiteLocale): number {
    const words = post.content[locale].join(" ").trim().split(/\s+/).length;
    return Math.max(1, Math.ceil(words / 180));
}
