# Build without Android Studio

1. Create a new GitHub repository.
2. Upload ALL files and folders from this project.
3. Commit them to `main`.
4. Open the repository's **Actions** tab.
5. Choose **Build Android APKs**.
6. Click **Run workflow**.
7. Wait for the green successful run.
8. Open the run and scroll to **Artifacts**.
9. Download `sender-apk` and `admin-apk`.

The server in `server/` is separate and must be deployed to an HTTPS URL. Configure the Sender and Admin apps with that URL.

Use only on phones you own or are authorized to administer. SMS forwarding requires the phone owner's permission and the Sender app's forwarding switch to be ON.
