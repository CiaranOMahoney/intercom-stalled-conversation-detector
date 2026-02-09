# Stalled Conversation Detector Skill

## What the app does

Flags conversations where a customer's message is not followed by an agent reply within a 30-minute window, returning "Stalled" or "Not Stalled".

## How to install/run

```powershell
npm install
npm start
```

Demo mode: no credentials required.

## How to use

Send a POST request to `http://localhost:3000/webhook` with JSON payload:

```json
{
  "last_customer_message_ts": "2026-02-09T11:00:00Z",
  "last_agent_message_ts": null,
  "now_ts": "2026-02-09T11:40:00Z"
}
```

Example PowerShell command:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/webhook -ContentType application/json -Body '{"last_customer_message_ts":"2026-02-09T11:00:00Z","last_agent_message_ts":null,"now_ts":"2026-02-09T11:40:00Z"}'
```

## How to verify it is running

1. Observe console startup logs confirming server is listening.
2. Run the above Invoke-RestMethod command and verify the response is "Stalled".
