import type { Configuration } from '@azure/msal-browser';
import { LogLevel, PublicClientApplication } from '@azure/msal-browser';

export const msalConfig: Configuration = {
    auth: {
        clientId: import.meta.env.VITE_AZURE_CLIENT_ID || '',
        authority: 'https://login.microsoftonline.com/organizations',
        redirectUri: `/`,
        postLogoutRedirectUri: '/',
    }, 
    cache: {
        cacheLocation: 'localStorage',
    },
    system: {
        loggerOptions: {
            loggerCallback: (level, message, containPii) => {
                if (containPii) return;
                switch (level) {
                    case LogLevel.Error:
                        console.error(message);
                        return;
                    case LogLevel.Warning:
                        console.warn(message);
                        return;
                    case LogLevel.Info:
                        console.info(message);
                        return;
                }
            },
            logLevel: LogLevel.Warning,
        },
    },
};

export const loginRequest = {
  scopes: ['User.Read', 'User.ReadBasic.All'],
};
export const msalInstance = new PublicClientApplication(msalConfig);