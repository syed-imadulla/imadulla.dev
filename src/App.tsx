import { Layout } from './components/Layout';
import { matchRoute } from './routes';

export function App({ pathname }: { pathname: string }) {
  const { Page } = matchRoute(pathname);
  return <Layout offerBreak={pathname === '/'}><Page /></Layout>;
}
