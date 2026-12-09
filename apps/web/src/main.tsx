import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { msalInstance } from './authConfig.ts';
import { MsalProvider } from '@azure/msal-react';
import App from './App.tsx';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './api/index.ts';

await msalInstance.initialize();

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <MsalProvider instance={msalInstance}>
      <StrictMode>
        <App />
      </StrictMode>
    </MsalProvider>
    {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
  </QueryClientProvider>
);