# Slot Booking By Tech Man Rohit — Online Sender + Admin

Consent-based SMS forwarding for phones you own or explicitly administer.

Sender Android app -> HTTPS -> Node.js/SQLite server -> authenticated Admin Android app.

Sender: grant SMS permission, configure server URL/device token, turn forwarding ON/OFF.
Admin: login with Admin ID/password and view forwarded SMS.

Use HTTPS in production. Do not use this to secretly collect another person's SMS or authentication codes.

Server: `cd server && npm install && cp .env.example .env && npm start`

Android build (with Android/Gradle tooling): `./gradlew :sender:assembleDebug` and `./gradlew :admin:assembleDebug`.
