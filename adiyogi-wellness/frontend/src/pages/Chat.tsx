import { API_BASE_URL } from "@/lib/api";
// src/pages/Chat.tsx
import { useEffect, useState } from "react";
import PageShell from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import type { Message, ChatResponse } from "@/lib/api";
import { useNavigate } from "react-router-dom";


const makeSessionId = () =>
  "sess-" + Math.random().toString(36).slice(2, 10);

const Chat = () => {
  const navigate = useNavigate();
  const [sessionId] = useState(makeSessionId);
  const [name, setName] = useState("");
  const [mainConcern, setMainConcern] = useState("");
  const [currentEmotion, setCurrentEmotion] = useState("");
  const [intakeDone, setIntakeDone] = useState(false);

  const [input, setInput] = useState("");
  const [allMessages, setAllMessages] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState("");

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Please login first!");
      navigate('/login');
    }
  }, [navigate]);

  // Get auth headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Token ${token}` : '',
    };
  };

  // Load history once intake is done
  useEffect(() => {
    if (!intakeDone) return;

    (async () => {
      try {
        const res = await fetch(
          `${API_BASE_URL}/session/${sessionId}/messages/`,
          {
            headers: getAuthHeaders()
          }
        );
        if (!res.ok) {
          // Session doesn't exist yet, that's OK for first time
          return;
        }
        const data = (await res.json()) as ChatResponse;
        setAllMessages(data.messages || []);
      } catch (err) {
        console.error("getSessionMessages failed:", err);
      }
    })();
  }, [intakeDone, sessionId]);

  const handleStartSession = () => {
    if (!mainConcern.trim()) return;
    setIntakeDone(true);
  };

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    setIsSending(true);
    setSendError("");
    try {
      const res = await fetch(`${API_BASE_URL}/message/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          session_id: sessionId,
          issue: mainConcern.trim() || "general",
          user_message: trimmed,
        }),
      });

      if (res.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem('token');
        navigate('/login');
        return;
      }

      if (!res.ok) {
        const errorBody = await res.json().catch(() => null);
        console.error("createMessage failed:", res.status, errorBody);
        setSendError("Your message was not sent. Please try again.");
        return;
      }

      const data = (await res.json()) as ChatResponse;
      // Append new messages to existing ones
      if (data.messages && Array.isArray(data.messages)) {
        setAllMessages(prev => [...prev, ...data.messages]);
      }
      setInput("");
    } catch (err) {
      console.error("createMessage error:", err);
      setSendError("We could not reach the server. Your message is still here, so you can try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleSend = () => {
    void sendMessage();
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const field = (id: string, label: string, value: string, set: (v: string) => void, placeholder: string, required = false) => (
    <div className="space-y-2">
      <label htmlFor={id} className="block font-bold">{label}</label>
      <Input id={id} value={value} onChange={(e) => set(e.target.value)} placeholder={placeholder} required={required} />
    </div>
  );

  return (
    <PageShell>
      <div className="wrap max-w-3xl space-y-6 py-10">
        <header className="space-y-2">
          <h1 className="page-title">Therapy chat</h1>
          <p className="text-muted-foreground">
            Share anything on your mind: stress, relationships, burnout, fear, or self-doubt. This space is
            AI-guided and not a substitute for emergency care.
          </p>
        </header>

        {!intakeDone ? (
          <form
            className="space-y-5 rounded-lg border bg-card p-5 sm:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              handleStartSession();
            }}
          >
            <h2 className="text-xl font-semibold">Before we begin</h2>
            {field("name", "What should I call you? (optional)", name, setName, "Your first name or a nickname")}
            {field("concern", "What would you like support with today?", mainConcern, setMainConcern, "Anxiety, a breakup, work stress…", true)}
            {field("feeling", "How are you feeling right now? (optional)", currentEmotion, setCurrentEmotion, "Overwhelmed, numb, restless, hopeful…")}
            <Button type="submit" disabled={!mainConcern.trim()}>Start session</Button>
          </form>
        ) : (
          <div className="flex h-[65dvh] min-h-[420px] flex-col rounded-lg border bg-card">
            <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
              {allMessages.length === 0 && (
                <div className="mx-auto mt-8 max-w-md space-y-2 text-center text-muted-foreground">
                  <p>
                    {name ? `Hi ${name}, ` : ""}you mentioned <strong className="text-foreground">{mainConcern}</strong>
                    {currentEmotion ? ` and feeling ${currentEmotion}.` : "."}
                  </p>
                  <p>I'm here to listen. Whenever you're ready, share what's on your mind.</p>
                </div>
              )}
              {allMessages.map((m, index) => (
                <div key={m.id || index} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 leading-relaxed ${
                      m.role === "user" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted"
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              ))}
              {isSending && <p role="status" className="text-sm text-muted-foreground">Writing a reply…</p>}
            </div>
            <div className="space-y-2 border-t p-3">
              {sendError && <p role="alert" className="text-sm text-destructive">{sendError}</p>}
              <div className="flex items-end gap-2">
                <Textarea
                  aria-label="Your message"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type what you're feeling…"
                  className="max-h-[120px] min-h-[52px] resize-none"
                />
                <Button onClick={handleSend} disabled={isSending || !input.trim()}>Send</Button>
              </div>
              <p className="text-xs text-muted-foreground">Enter to send, Shift+Enter for a new line.</p>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  );
};

export default Chat;
