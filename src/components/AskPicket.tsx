// AskPicket: the one quiet way to get Picket's help from any page.
// A small fixed button with the wave pose and his name opens the
// panel. Two behaviors live behind it:
//
// - Static answers (the shipped behavior): plain answers to the
//   questions people ask most about the calculator and how the
//   program works, written from the program's actual rules. This is
//   what every visitor gets today.
// - Live chat (built Dec 16, 2026, ships dark): when
//   PICKET_CHAT_LIVE in src/lib/picketChat.ts is flipped at
//   activation, the panel becomes a real conversation with Picket,
//   served by the picket-chat edge function. Photos can be added,
//   estimates can be priced in words, and, only with the visitor's
//   explicit yes, a project can be passed to one local fence
//   company. If the function answers with its fallback signal (no
//   key, daily cap, outage) or cannot be reached, the panel swaps
//   back to the static answers and the visitor never sees an error.
//
// Mounted once in AppRoutes (never on the /embed routes), so it
// is present on every regular page. The Texas artwork is the same
// Picket in a brown cowboy hat; the poses live under public/brand/.

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import PicketGuide from "@/components/PicketGuide";
import {
  PICKET_CHAT_ANON_KEY,
  PICKET_CHAT_LIVE,
  PICKET_CHAT_URL,
} from "@/lib/picketChat";

const QUESTIONS: { q: string; a: string }[] = [
  {
    q: "Do I need an account, an email, or a phone number to see my estimate?",
    a: "No. Type your address, draw your fence on your yard, and your estimate appears. Nothing is asked for before your number, and there is no account to make.",
  },
  {
    q: "What does Save do?",
    a: "Save emails your estimate and your drawing to the email you give, so the design is yours to keep and come back to. That is all we ever send unless you ask for more. Your drawing also stays saved on your device.",
  },
  {
    q: "What does Send do?",
    a: "Send gives your drawing, measurements, design, and the estimate you saw to one local fence company. That company calls within one business day to schedule a measurement on site. It goes to that one company only, never to a list.",
  },
  {
    q: "Is my information sold?",
    a: "No. Your details are never sold or shared with anyone else. If you send your project, the one company that receives it is the only one who has it.",
  },
  {
    q: "How accurate is the estimate?",
    a: "It is priced from the line you drew, at the rate shown, so it is as accurate as your drawing. The fence company verifies the measurements on site before work starts, and if the measured footage differs, the total adjusts at that same rate.",
  },
  {
    q: "What does the estimate cover?",
    a: "The fence itself: posts, pickets or panels, rails, concrete, hardware, and the labor to build it. It cannot price ground conditions nobody can see from the air, like slopes, roots, and rock, and it does not include removing an old fence.",
  },
  {
    q: "Can the calculator work for my address?",
    a: "It works for any address in Texas, for homes and businesses. On newer construction or rural lots the aerial view can lag behind what is on the ground; draw as best the imagery allows, and the on site measurement corrects the record before anything is built.",
  },
];

interface ChatAction {
  type: string;
  url?: string;
  address?: string;
  leadId?: string;
  total?: number;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  actions?: ChatAction[];
}

function chatSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem("picket_chat_session");
    if (existing) return existing;
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : "chat-" + Date.now() + "-" + Math.floor(Math.random() * 1e9);
    window.sessionStorage.setItem("picket_chat_session", id);
    return id;
  } catch {
    return "chat-ephemeral";
  }
}

// The calculator tool's own session id, read from the tool frame on
// this same page when there is one. Same browser, same session:
// this is the only bridge between the chat and the tool, and it is
// read only, never written.
function toolSessionId(): string | null {
  try {
    const frame = document.querySelector(
      'iframe[data-fc-tool="true"]'
    ) as HTMLIFrameElement | null;
    const win = frame?.contentWindow as
      | (Window & { FC?: { sessionId?: () => string } })
      | null;
    if (win && win.FC && typeof win.FC.sessionId === "function") {
      const id = win.FC.sessionId();
      if (typeof id === "string" && id.length > 0) return id;
    }
  } catch {
    // Cross frame timing or no tool on this page: no context.
  }
  return null;
}

const StaticAnswers = ({ onClose }: { onClose: () => void }) => (
  <div className="max-h-[50vh] overflow-y-auto p-4 space-y-1">
    {QUESTIONS.map((item) => (
      <details key={item.q} className="border-b border-gray-100 last:border-0 py-2">
        <summary className="cursor-pointer font-medium text-gray-900 text-[15px]">
          {item.q}
        </summary>
        <p className="text-sm text-gray-600 leading-relaxed mt-1">{item.a}</p>
      </details>
    ))}
    <div className="pt-3">
      <p className="font-medium text-gray-900 text-[15px]">
        I would rather not draw. Is there another way?
      </p>
      <p className="text-sm text-gray-600 leading-relaxed mt-1">
        Yes.{" "}
        <Link
          to="/#quote"
          className="underline text-emerald-700"
          onClick={onClose}
        >
          Tell us about your project on the form instead
        </Link>
        , and one local fence company can call to talk it through.
      </p>
    </div>
    <p className="text-sm text-gray-500 pt-3">
      Still stuck? Email{" "}
      <a href="mailto:team@fencestexas.com" className="underline">
        team@fencestexas.com
      </a>{" "}
      and a person will answer.
    </p>
  </div>
);

const AskPicket = () => {
  const [open, setOpen] = useState(false);
  const [liveDown, setLiveDown] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [photoCount, setPhotoCount] = useState(0);
  const [photoBusy, setPhotoBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const live = PICKET_CHAT_LIVE && !liveDown;

  const scrollSoon = () => {
    window.setTimeout(() => {
      const el = listRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    }, 50);
  };

  const send = async () => {
    const text = draft.trim();
    if (!text || sending) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setDraft("");
    setSending(true);
    scrollSoon();
    try {
      const res = await fetch(PICKET_CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: PICKET_CHAT_ANON_KEY,
        },
        body: JSON.stringify({
          brand: "texas",
          session_id: chatSessionId(),
          tool_session_id: toolSessionId(),
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      if (!data || data.mode !== "live" || typeof data.reply !== "string") {
        setLiveDown(true);
        return;
      }
      setMessages([
        ...next,
        {
          role: "assistant",
          content: data.reply,
          actions: Array.isArray(data.actions) ? data.actions : [],
        },
      ]);
      scrollSoon();
    } catch {
      setLiveDown(true);
    } finally {
      setSending(false);
    }
  };

  const addPhoto = (file: File) => {
    if (photoBusy) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return;
    if (file.size > 5 * 1024 * 1024) return;
    setPhotoBusy(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const dataUrl = String(reader.result || "");
        const base64 = dataUrl.split(",")[1] || "";
        const res = await fetch(PICKET_CHAT_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: PICKET_CHAT_ANON_KEY,
          },
          body: JSON.stringify({
            brand: "texas",
            action: "photo",
            session_id: chatSessionId(),
            filename: file.name,
            content_type: file.type,
            data_base64: base64,
          }),
        });
        const data = await res.json();
        if (data && data.ok) {
          setPhotoCount((n) => n + 1);
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content:
                "Got your photo, thank you. It is stored privately with our chat. Anything you want to tell me about it?",
            },
          ]);
          scrollSoon();
        }
      } catch {
        // A failed photo never breaks the conversation.
      } finally {
        setPhotoBusy(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Ask Picket, help with the calculator"
        className="fixed bottom-20 right-4 md:bottom-4 z-50 flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow"
      >
        <img
          src="/brand/picket-wave.svg"
          alt=""
          aria-hidden="true"
          className="h-9 w-auto select-none"
          draggable={false}
        />
        <span className="font-semibold text-gray-900 text-sm">Ask Picket</span>
      </button>

      {open && (
        <div className="fixed bottom-36 right-4 md:bottom-20 z-50 w-[calc(100vw-2rem)] max-w-sm bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="flex items-start gap-3 bg-amber-50 border-b border-amber-100 p-4">
            <PicketGuide pose="wave" className="h-14 w-auto shrink-0" decorative />
            <div className="flex-1">
              <p className="font-bold text-gray-900">Ask Picket</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                {live
                  ? "I'm Picket, the guide here. Ask me about your fence, your yard, or your estimate."
                  : "I'm Picket, the guide here. I help you draw your fence and understand your estimate. Here are the questions people ask most."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Picket's help"
              className="text-gray-400 hover:text-gray-700 text-xl leading-none px-1"
            >
              &times;
            </button>
          </div>

          {live ? (
            <>
              <div
                ref={listRef}
                className="max-h-[50vh] overflow-y-auto p-4 space-y-3"
              >
                {messages.length === 0 && (
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Tell me what you are thinking about for your yard, or ask
                    me anything about how the estimate works. No name, email,
                    or phone number needed.
                  </p>
                )}
                {messages.map((m, i) => (
                  <div key={i} className={m.role === "user" ? "text-right" : ""}>
                    <div
                      className={
                        m.role === "user"
                          ? "inline-block bg-emerald-600 text-white text-sm leading-relaxed rounded-2xl rounded-br-sm px-3 py-2 text-left max-w-[85%]"
                          : "inline-block bg-gray-100 text-gray-800 text-sm leading-relaxed rounded-2xl rounded-bl-sm px-3 py-2 text-left max-w-[85%]"
                      }
                    >
                      {m.content}
                    </div>
                    {m.actions &&
                      m.actions
                        .filter((a) => a.type === "open_tool" && a.url)
                        .map((a, j) => (
                          <div key={j} className="mt-2 text-left">
                            <a
                              href={a.url}
                              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-full px-4 py-2"
                            >
                              Open the calculator on your yard
                            </a>
                          </div>
                        ))}
                    {m.actions &&
                      m.actions.some((a) => a.type === "lead_created") && (
                        <p className="text-xs text-gray-500 mt-1 text-left">
                          Your project is on its way to one local fence
                          company. Nobody else gets it, and your details are
                          never sold.
                        </p>
                      )}
                  </div>
                ))}
                {sending && (
                  <p className="text-sm text-gray-400">Picket is thinking...</p>
                )}
              </div>
              {photoCount > 0 && (
                <p className="px-4 pb-1 text-xs text-gray-500">
                  {photoCount} photo{photoCount > 1 ? "s" : ""} added to this
                  chat, stored privately.
                </p>
              )}
              <div className="border-t border-gray-100 p-3 flex items-end gap-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={photoBusy}
                  aria-label="Add a photo of your yard or fence"
                  className="shrink-0 text-sm font-medium text-emerald-700 border border-emerald-200 rounded-full px-3 py-2 hover:bg-emerald-50 disabled:opacity-50"
                >
                  Photo
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) addPhoto(f);
                    e.target.value = "";
                  }}
                />
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send();
                    }
                  }}
                  rows={1}
                  maxLength={2000}
                  placeholder="Ask Picket..."
                  aria-label="Ask Picket a question"
                  className="flex-1 resize-none border border-gray-200 rounded-2xl px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => void send()}
                  disabled={sending || draft.trim().length === 0}
                  className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-full px-4 py-2 disabled:opacity-50"
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <StaticAnswers onClose={() => setOpen(false)} />
          )}
        </div>
      )}
    </>
  );
};

export default AskPicket;


