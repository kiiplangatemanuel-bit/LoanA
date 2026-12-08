# Deployment

## Backend environment
Set MONGODB_URI, JWT_SECRET (long random secret), ADMIN_EMAIL, ADMIN_PASSWORD, CLIENT_ORIGIN, APP_BASE_URL and TELEGRAM_BOT_TOKEN. The initial admin is created from ADMIN_EMAIL and ADMIN_PASSWORD; its password is bcrypt-hashed. Keep bot token and database credentials server-side only.

## Render
Create a Node web service with root directory server, build command npm install and start command npm start. Configure environment variables in the Render dashboard. Use managed MongoDB with network access restricted to the service.

## Vercel
Import repository, set root directory client, framework Vite, build command npm run build and output directory dist. Set VITE_API_URL to the backend URL ending /api.

## Telegram
Create a bot with BotFather, add it to the selected destination chat and configure TELEGRAM_BOT_TOKEN on the backend. Each application link stores its own Telegram chat ID. Notification delivery success/failure is recorded.

## Production checklist
Use HTTPS, database backups, access restrictions, monitoring and a privacy notice. Publish lender identity, eligibility, rates, fees, repayment terms and complaint channels, and confirm applicable licensing/legal obligations before accepting applicants. Test rate limits, access control, expiry, disabled links, invalid references, duplicate verification and failed Telegram delivery.

## Safety
Application Code must match APP-[A-Z0-9]{6,20}; TV Code must match TV-[A-Z0-9]{6,20}. These are application reference identifiers only. Never collect, store or forward OTPs, PINs, passwords, banking credentials or authentication codes.
