## ✅ How It Uses at Least 4 of the Twelve Factors
_Factor	How it applies in React + Firebase app_

1. **Dependencies**	All dependencies declared explicitly (firebase, react-router-dom, etc.) in package.json
2. **Config**	Firebase config (API key, authDomain, projectId, etc.) stored in environment variables (.env) and injected into app. No hardcoding secrets.
3. **Backing services**	Firebase Auth as backing services
4. **Logs**	User interactions and just console logs (event streams) that can be reviewed later.

---


## 🧱 The Twelve-Factor App Principles (Explained)

### 1. **Codebase**

A twelve-factor app is always tracked in version control (such as Git) with a single codebase for the app. Multiple deployments (e.g., dev, staging, production) all come from the same shared codebase — there are no multiple forks or versions per environment.

---

### 2. **Dependencies**

An app should explicitly declare all external libraries or packages it depends on, using a dependency manager (like `npm` or `yarn`). This ensures the app can be installed and run consistently across environments by anyone with access to the code.

---

### 3. **Config**

All configuration that may vary between environments (e.g., database URLs, API keys, credentials) should be stored in environment variables. This separates config from code, ensuring secure and flexible deployments.

---

### 4. **Backing Services**

Backing services (like databases, caching systems, email services, authentication providers) are treated as attached resources. They should be interchangeable and accessed via configuration (URLs, API keys), without tightly coupling them to the app code.

---

### 5. **Build, Release, Run**

The app lifecycle is divided into three stages:

* **Build**: Convert code into a deployable form.
* **Release**: Combine the build with environment-specific config.
* **Run**: Execute the app in a runtime (e.g., development server, cloud host).
  This separation improves stability, versioning, and rollbacks.

---

### 6. **Processes**

Twelve-factor apps execute in stateless processes. Any data that needs to persist should be stored in a backing service (like a database). This allows processes to be started, stopped, and scaled quickly without impacting user experience.

---

### 7. **Port Binding**

An app should self-contain and expose its functionality over a port (HTTP, for example), rather than being tied to an external web server like Apache or Nginx. This makes the app portable and easy to deploy.

---

### 8. **Concurrency**

Apps should be designed to scale out by running multiple instances (processes) of themselves — each handling different parts of the workload. This enables better horizontal scaling, especially in cloud environments.

---

### 9. **Disposability**

Processes should start up fast and shut down gracefully. This allows for rapid scaling, quick recovery from failures, and smooth deployment of updates without downtime or corruption of state.

---

### 10. **Dev/Prod Parity**

The gap between development, staging, and production environments should be as small as possible. Keeping environments consistent helps prevent bugs that only appear in production due to environment differences.

---

### 11. **Logs**

Logs should be treated as event streams and written to standard output (stdout). The app should not manage log files or storage itself. Instead, external tools should be used to aggregate, analyze, and store logs for monitoring and debugging.

---

### 12. **Admin Processes**

Tasks like database migrations, backups, or user creation should be run as one-off admin processes in the same environment as the app. This ensures consistency and avoids differences between manual tasks and app behavior.

---