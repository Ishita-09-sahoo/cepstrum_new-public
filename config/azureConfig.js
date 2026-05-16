const msal = require('@azure/msal-node');

/**
 * Azure AD MSAL Configuration
 * This configuration is used to authenticate users via Microsoft Azure AD
 */
const msalConfig = {
    auth: {
        clientId: process.env.AZURE_CLIENT_ID,
        authority: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}`,
        clientSecret: process.env.AZURE_CLIENT_SECRET,
    },
    system: {
        loggerOptions: {
            loggerCallback(loglevel, message, containsPii) {
                if (process.env.NODE_ENV === 'development') {
                    console.log(message);
                }
            },
            piiLoggingEnabled: false,
            logLevel: msal.LogLevel.Verbose,
        }
    }
};

// Initialize MSAL confidential client application
const msalInstance = new msal.ConfidentialClientApplication(msalConfig);

// Redirect URI for OAuth callback
const REDIRECT_URI = process.env.AZURE_REDIRECT_URI || 'http://localhost:5000/api/auth/redirect';

// Scopes requested from Azure AD
const SCOPES = process.env.AZURE_SCOPE 
    ? process.env.AZURE_SCOPE.split(' ') 
    : ['openid', 'profile', 'email', 'offline_access', 'User.Read'];

module.exports = {
    msalInstance,
    REDIRECT_URI,
    SCOPES,
    msalConfig
};
