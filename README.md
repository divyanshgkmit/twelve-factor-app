### How it uses at least 4 of the Twelve Factors:
_Factor	How it applies in React + Firebase Notes app_
1. **Dependencies**	All dependencies declared explicitly (firebase, react, react-dom, etc.) in package.json with lockfiles to isolate versions.
2. **Config**	Firebase config (API key, authDomain, projectId, etc.) stored in environment variables (.env.local, .env.production) and injected into app. No hardcoding secrets.
3. **Backing services**	Firebase Auth and Firestore treated as attached backing services — you can swap these for others easily without changing core code. Configured via env.
4. **Logs**	User interactions and errors logged to Firebase Analytics or just console logs (event streams) that can be reviewed later.