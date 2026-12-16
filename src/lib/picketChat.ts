// Ask Picket live chat configuration (Texas).
//
// PICKET_CHAT_LIVE stays false until activation. While it is
// false, the Ask Picket panel renders exactly the static answers
// and the chat code makes no network calls at all.
//
// The backend is the shared picket-chat edge function, which
// serves both this site and fencecompaniesusa.com and resolves
// the brand per request; the panel also sends brand: "texas" in
// every request body. Activation: confirm the function answers
// Texas conversations in live mode (the Dec 16, 2026 activation
// battery), then set PICKET_CHAT_LIVE to true and redeploy. If
// the function ever answers with the fallback signal (no key,
// daily cap, outage), the panel quietly swaps back to the static
// answers and the visitor never sees an error.

export const PICKET_CHAT_LIVE = false;

export const PICKET_CHAT_URL =
  "https://yybkjsuqcihqzlbnjjtk.supabase.co/functions/v1/picket-chat";

// The site's public publishable key, the same one the Supabase
// client uses. It identifies the project; it is not a secret.
export const PICKET_CHAT_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5Ymtqc3VxY2locXpsYm5qanRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NTczNDgsImV4cCI6MjExMTEzMzM0OH0.KljNXJYN6G1hyw04caXm9Lt1jBrH_BbA7qcDjD4jQoo";
