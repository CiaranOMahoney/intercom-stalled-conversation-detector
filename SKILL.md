# Stalled Conversation Detector Skill

## What the app does

Flags conversations where a customer's message is not followed by an agent reply within a 30-minute window, returning "Stalled" or "Not Stalled".

## How to install/run

```powershell
npm install
npm start
```

Demo mode: no credentials required.

## Example PowerShell request

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/webhook -ContentType application/json -Body '{"last_customer_message_ts":"2026-02-09T11:00:00Z","last_agent_message_ts":null,"now_ts":"2026-02-09T11:40:00Z"}'
```

## How to verify output

The command returns "Stalled" or "Not Stalled" and the console logs request details.
