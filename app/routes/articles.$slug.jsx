import { redirect } from 'react-router';

export const loader = () => redirect('/experience', 301);

export default function ArticleSlugRedirect() {
  return null;
}
