// The footer keeps its page slugs. The navbar always targets sections on the homepage.
export const navItems = [
    {
        key: "home",
        sectionId: "hero",
        slug: "",
    },
    {
        key: "solutions",
        sectionId: "solutions",
        slug: "#solutions",
    },
    {
        key: "about",
        sectionId: "why-kardan",
        slug: "about",
    },
    {
        key: "horizon",
        sectionId: "trade-horizon",
        slug: "horizon",
    },
    {
        key: "routeReview",
        sectionId: "cooperation",
        slug: "#cooperation",
    },
    {
        key: "knowledge",
        sectionId: "knowledge",
        slug: "knowledge",
    },
    {
        key: "contact",
        sectionId: "work-with-kardan",
        slug: "#work-with-kardan",
    },
] as const;
