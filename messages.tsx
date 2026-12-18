import { ArrowLeft, CheckCheck, MessageCircle, Send } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { matchProfiles } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_dashboard/messages")({
  head: () => ({
    meta: [
      { title: "Messages — shadiwebsite" },
      { name: "description", content: "Preview local demo conversations with your shadiwebsite matches." },
      { property: "og:title", content: "Your shadiwebsite messages" },
      { property: "og:description", content: "Meaningful connections begin with thoughtful conversation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MessagesPage,
});

type DemoMessage = { id: number; from: "me" | "them"; text: string };

const initialConversations: Record<string, DemoMessage[]> = {
  "somya-singhal": [{ id: 1, from: "them", text: "Hello Aarav, thank you for your interest. I enjoyed reading about your love for books and Sunday cooking." }, { id: 2, from: "me", text: "Hello Somya! Thank you for accepting. Your travel stories sound wonderful too." }],
  "ananya-rao": [{ id: 1, from: "them", text: "Hi Aarav! Your profile made me smile. How is your week going?" }],
  "meera-kapoor": [{ id: 1, from: "me", text: "Hello Meera, it would be lovely to get to know you over a conversation sometime." }],
};

function MessagesPage() {
  const [selectedId, setSelectedId] = useState("somya-singhal");
  const [conversations, setConversations] = useState(initialConversations);
  const [mobileChat, setMobileChat] = useState(false);
  const selected = matchProfiles.find((profile) => profile.id === selectedId)!;
  const messages = conversations[selectedId] ?? [];

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const text = String(data.get("message") ?? "").trim();
    if (!text) { toast.error("Write a message before sending"); return; }
    setConversations((current) => ({ ...current, [selectedId]: [...(current[selectedId] ?? []), { id: Date.now(), from: "me", text: text.slice(0, 500) }] }));
    form.reset();
    toast.success("Message added to this local demo conversation");
  };

  return <div className="mx-auto h-[calc(100vh-9.5rem)] min-h-[34rem] max-w-6xl overflow-hidden rounded-2xl border border-border bg-card shadow-soft"><div className="grid h-full md:grid-cols-[20rem_minmax(0,1fr)]"><aside className={cn("h-full overflow-y-auto border-r border-border", mobileChat ? "hidden md:block" : "block")}><div className="border-b border-border p-5"><h2 className="font-display text-3xl font-semibold text-wine-deep">Conversations</h2><p className="mt-1 text-xs text-muted-foreground">Local demo messages</p></div>{matchProfiles.slice(0, 3).map((profile) => { const thread = conversations[profile.id] ?? []; const last = thread.at(-1); return <button type="button" key={profile.id} onClick={() => { setSelectedId(profile.id); setMobileChat(true); }} className={cn("grid w-full grid-cols-[auto_minmax(0,1fr)] gap-3 border-b border-border/60 p-4 text-left transition hover:bg-cream", selectedId === profile.id && "bg-gold-pale/60")}><img src={profile.image} alt="" width={1152} height={1440} loading="lazy" className="size-12 rounded-full object-cover object-top" /><span className="min-w-0"><span className="flex items-center justify-between gap-2"><strong className="truncate text-sm text-wine-deep">{profile.name}</strong><span className="size-2 shrink-0 rounded-full bg-success" /></span><span className="mt-1 block truncate text-xs text-muted-foreground">{last?.text ?? "Start a conversation"}</span></span></button>; })}</aside><section className={cn("h-full min-h-0 flex-col", mobileChat ? "flex" : "hidden md:flex")}><header className="flex items-center gap-3 border-b border-border px-4 py-3"><button type="button" className="flex size-9 items-center justify-center rounded-full border md:hidden" onClick={() => setMobileChat(false)} aria-label="Back to conversations"><ArrowLeft className="size-4" /></button><img src={selected.image} alt="" width={1152} height={1440} className="size-11 rounded-full object-cover object-top" /><div><h3 className="font-display text-2xl font-semibold text-wine-deep">{selected.name}</h3><p className="text-[0.65rem] text-success">{selected.online ? "Online now" : "Active this week"} · Demo</p></div></header><div className="flex-1 space-y-4 overflow-y-auto bg-cream/50 p-4 sm:p-6">{messages.map((message) => <div key={message.id} className={cn("flex", message.from === "me" ? "justify-end" : "justify-start")}><div className={cn("max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-xs", message.from === "me" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm border border-border bg-card text-foreground")}><p>{message.text}</p><p className={cn("mt-1 flex items-center justify-end gap-1 text-[0.6rem]", message.from === "me" ? "text-primary-foreground/60" : "text-muted-foreground")}>Now {message.from === "me" && <CheckCheck className="size-3" />}</p></div></div>)}</div><form onSubmit={send} className="border-t border-border p-4"><label htmlFor="demo-message" className="sr-only">Message {selected.name}</label><div className="flex gap-2"><input id="demo-message" name="message" maxLength={500} className="h-12 min-w-0 flex-1 rounded-full border border-input bg-background px-5 text-sm outline-hidden focus:border-gold" placeholder={`Message ${selected.name.split(" ")[0]}…`} /><button type="submit" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-label="Send demo message"><Send className="size-4" /></button></div><p className="mt-2 text-center text-[0.65rem] text-muted-foreground"><MessageCircle className="mr-1 inline size-3" /> Messages are not delivered to real people.</p></form></section></div></div>;
}
