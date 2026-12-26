import type { Article } from '@/content/types';

import { ArticleCard } from './ArticleCard';

type Props = { articles: Article[]; headingLevel?: 'h2' | 'h3' };

export function ArticleGrid({ articles, headingLevel }: Props) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <li key={article.slug}>
          <ArticleCard article={article} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
