"use client";

import {useState, useRef} from "react";
import {useTranslations} from "next-intl";
import {Search, X, Files, ListChecks, BookOpenText, Scale} from "lucide-react";
import {Link} from "@/i18n/navigation";

type Entry = {title: string; desc: string};
type Guide = Entry & {slug: string; text: string};
const icons = [Files, ListChecks, BookOpenText, Scale];

function normalize(value: string) {
    return value.normalize("NFKC").toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک")
        .replace(/[أإآ]/g,"ا").replace(/[\s\u200c\u200d\u064b-\u065f]/g,"");
}

export default function KnowledgeSearch({posts, full}: {posts: Guide[]; full: boolean}) {
    const t = useTranslations("KnowledgePreview");
    const [query, setQuery] = useState("");
    const input = useRef<HTMLInputElement>(null);
    const term = normalize(query);
    const categories = (t.raw("items") as Entry[]).map((item,i) => ({...item, Icon: icons[i]}))
        .filter(item => normalize(item.title + item.desc).includes(term));
    const results = full || term ? posts.filter(post => normalize(post.title + post.desc + post.text).includes(term)) : [];
    function clear() {
        setQuery("");
        input.current?.focus();
    }
    return <>
        <search className="mb-6 flex max-w-2xl items-center gap-3 rounded-control border border-cream/25 px-4 focus-within:border-accent">
            <Search size={20} className="shrink-0 text-gold" aria-hidden="true" />
            <input ref={input} value={query} onChange={e => setQuery(e.target.value)}
                className="h-14 min-w-0 flex-1 bg-transparent placeholder:text-muted focus-visible:outline-none"
                type="text" inputMode="search" aria-label={t("search")} placeholder={t("search")}
                onKeyDown={e => { if (e.key === "Escape") clear(); }} />
            {query && <button className="grid size-11 place-items-center" onClick={clear} aria-label={t("clear")}><X size={18}/></button>}
        </search>
        <div aria-live="polite">
            {!results.length && !categories.length && <p>{t("empty")}</p>}
            {categories.length > 0 && <div className="grid gap-4 min-[440px]:grid-cols-2 xl:grid-cols-4">
                {categories.map(({title,desc,Icon}) => <article key={title} className="rounded-control border border-cream/15 bg-cream/[.055] p-5">
                    <Icon className="mb-4 text-gold" strokeWidth={1.5} size={28} aria-hidden="true" />
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-secondary-text">{desc}</p>
                </article>)}
            </div>}
            {results.length > 0 && <div className="mt-6">
                <p className="mb-2 font-semibold text-gold">{t("guides")}</p>
                {results.map(post => <Link key={post.slug} className="block py-3 hover:text-accent" href={`/blog/${post.slug}`}>
                    <h3 className="text-lg font-semibold">{post.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted">{post.desc}</p>
                </Link>)}
            </div>}
        </div>
    </>;
}
