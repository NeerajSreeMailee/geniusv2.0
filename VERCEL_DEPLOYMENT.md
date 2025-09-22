# Vercel Deployment Guide

## Firebase Environment Variables

To deploy successfully to Vercel, you need to set the following environment variables in your Vercel project settings:

### Firebase Admin Credentials (for server-side operations)
- `FIREBASE_PROJECT_ID` - Your Firebase project ID
- `FIREBASE_CLIENT_EMAIL` - Your Firebase service account email
- `FIREBASE_PRIVATE_KEY` - Your Firebase service account private key (with escaped newlines)

### Firebase Client Credentials (for frontend operations)
- `NEXT_PUBLIC_FIREBASE_API_KEY` - Your Firebase web API key
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` - Your Firebase auth domain
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID` - Your Firebase project ID
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` - Your Firebase storage bucket
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` - Your Firebase messaging sender ID
- `NEXT_PUBLIC_FIREBASE_APP_ID` - Your Firebase app ID

## Setting Environment Variables in Vercel

1. Go to your Vercel project dashboard
2. Navigate to Settings > Environment Variables
3. Add each of the required environment variables listed above
4. Make sure to set the environment variables for the correct environment (Production, Preview, Development)

## Private Key Formatting

When adding the `FIREBASE_PRIVATE_KEY` environment variable, make sure to:
1. Keep the `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----` markers
2. Replace actual newlines with `\n` characters
3. The entire key should be on a single line

Example:
```
-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n
```

## Troubleshooting

If you encounter the "Service account object must contain a string 'project_id' property" error:

1. Verify that all required Firebase environment variables are set in Vercel
2. Check that the environment variables are accessible to your application
3. Ensure there are no extra spaces or characters in the environment variable values
4. Make sure the private key is properly formatted with `\n` instead of actual newlines

The application is designed to handle missing environment variables gracefully by logging warnings instead of throwing errors that would prevent the build from completing.