import { redirect } from 'react-router';

export const loader = () => redirect('/tools', 301);

export default function UsesRedirect() {
  return null;
}
