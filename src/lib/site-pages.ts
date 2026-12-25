export const collectionPages = {
    about: {index: true, image: "/images/why-us/why-us-1.png"},
    "case-studies": {index: true, image: "/images/realcase/5.jpg"},
    horizon: {index: false, image: "/images/realcase/1.jpg"},
    knowledge: {index: true, image: "/images/knowlegde/carPart.webp"},
} as const;

export type CollectionSlug = keyof typeof collectionPages;
export const collectionSlugs = Object.keys(collectionPages) as CollectionSlug[];

export const blogPath = "blog";
export const privacyPath = "privacy";
