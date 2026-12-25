import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';

export { routes, notFound } from './routes';
export const render = (pathname: string) => renderToString(<StrictMode><App pathname={pathname} /></StrictMode>);
