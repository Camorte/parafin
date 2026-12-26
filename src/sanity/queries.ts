import { defineQuery } from 'next-sanity';

const picture = /* groq */ `
  alt, caption, credit, crop, hotspot,
  "asset": asset->{
    url,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height,
    "lqip": metadata.lqip
  }`;

const category = /* groq */ `"slug": slug.current, title, description`;

const contributor = /* groq */ `"id": _id, name`;

/** Drafts can lack required fields, and those can't be shown yet. */
const readyArticle = /* groq */ `_type == "article" && defined(slug.current) && defined(title)
  && defined(image.asset) && defined(category->slug.current)`;

/** Editors can turn off the stories. They show until someone has used the switch. */
const storiesAreOn = /* groq */ `coalesce(*[_id == "frontPage"][0].showStories, true)`;

const readyStory = /* groq */ `_type == "story" && defined(slug.current) && defined(title)
  && defined(author->name) && ${storiesAreOn}`;

const articleSummary = /* groq */ `
  "slug": slug.current, kind, title, summary, publishedAt, "updatedAt": _updatedAt,
  category->{${category}},
  image{${picture}}`;

const storySummary = /* groq */ `
  "slug": slug.current, form, title, summary, publishedAt, pages, spine,
  author->{${contributor}}`;

export const articlesQuery = defineQuery(
  `*[${readyArticle}] | order(publishedAt desc) [0...$limit] {${articleSummary}}`,
);

export const categoryArticlesQuery = defineQuery(
  `*[${readyArticle} && category->slug.current == $slug] | order(publishedAt desc) {${articleSummary}}`,
);

export const articleQuery = defineQuery(`
  *[${readyArticle} && slug.current == $slug][0] {
    ${articleSummary},
    language,
    layout,
    "credits": coalesce(credits[defined(contributor->name)]{role, contributor->{${contributor}}}, []),
    body[]{..., _type == "pictureBlock" => {"image": image{${picture}}}},
    "recommended": *[
      ${readyArticle} && category._ref == ^.category._ref && _id != ^._id
    ] | order(publishedAt desc) [0...3] {${articleSummary}}
  }`);

export const featuredArticleQuery = defineQuery(
  `*[${readyArticle} && _id == *[_id == "frontPage"][0].featured._ref][0] {
    ${articleSummary},
    "bannerTitle": *[_id == "frontPage"][0].bannerTitle
  }`,
);

export const storiesQuery = defineQuery(
  `*[${readyStory}] | order(publishedAt desc) [0...$limit] {${storySummary}}`,
);

export const storiesAreOnQuery = defineQuery(storiesAreOn);

export const storyQuery = defineQuery(`
  *[${readyStory} && slug.current == $slug][0] {
    ${storySummary}, language, isExcerpt, "chapters": coalesce(chapters[]{title, text}, [])
  }`);

export const categoriesQuery = defineQuery(
  `*[_type == "category" && defined(slug.current)] | order(title asc) {${category}}`,
);

export const categoryQuery = defineQuery(
  `*[_type == "category" && slug.current == $slug][0] {${category}}`,
);

export const menuQuery = defineQuery(
  `*[_id == "menu"][0].items[page != "stories" || ${storiesAreOn}]{_type, label, page, category->{${category}}}`,
);

export const aboutPageQuery = defineQuery(`
  *[_id == "aboutPage" && defined(image.asset)][0] {
    summary, text, image{${picture}},
    "editorialGroup": editorialGroup[defined(contributor->name)]{
      "title": coalesce(title, contributor->role),
      "bio": coalesce(bio, contributor->description),
      contributor->{${contributor}, "image": select(defined(image.asset) => image{${picture}})}
    }
  }`);

export const slugsQuery = defineQuery(`*[_type == $type && defined(slug.current)].slug.current`);

export const searchArticlesQuery = defineQuery(`
  *[${readyArticle}] | order(publishedAt desc) {
    ${articleSummary},
    "names": credits[].contributor->name,
    "text": pt::text(body),
    "quotes": body[_type == "quoteBlock"].text
  }`);

export const searchStoriesQuery = defineQuery(`
  *[${readyStory}] | order(publishedAt desc) {
    ${storySummary}, "texts": chapters[]{title, "text": pt::text(text)}
  }`);
