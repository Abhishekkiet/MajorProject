import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

// Enable logging in development
worker.events.on('request:start', ({ request }) => {
    console.log('[MSW] Intercepted:', request.method, request.url);
});