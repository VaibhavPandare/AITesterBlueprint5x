# Jira Test Plan

Run `npm install`, then `npm run dev` from this folder and open http://localhost:5173.

The backend reads Jira and Groq credentials and the model from the repository's parent `.env` file. Keep credentials server-side. The supplied test-plan template is used as the generation format; review each draft before approval.

No UI design was supplied, so the app uses a minimal layout. Jira and Groq requests require valid credentials and network access.
