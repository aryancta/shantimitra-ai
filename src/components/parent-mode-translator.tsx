"use client";

import { useState } from "react";
import { Copy, MessageSquareText, Wand2 } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "./ui/toaster";

const TEMPLATES = [
  {
    id: "rest_day",
    label: "Need a rest day after a bad mock",
    text:
      "Mummy / Papa,\n\nAaj mock theek nahi gaya — but mai usse seekh raha hoon. Ek din ka break le raha hoon, kal fresh start. Trust kariye please. Aap dono ki mehnat samajh raha hoon, isiliye recharge zaroori hai.\n\nLove,\n[name]",
  },
  {
    id: "comparison",
    label: "Asking them to stop comparing with cousin",
    text:
      "Mummy / Papa,\n\nEk request hai — please cousins / dost ke marks se comparison mat kariye. Mujhe pata hai aap meri achchhai chahte ho, but woh comparison se ulta dabav badhta hai. Mai apna best de raha hoon, aur consistent hoon.\n\nThank you,\n[name]",
  },
  {
    id: "counsellor",
    label: "Telling them I want to talk to a counsellor",
    text:
      "Mummy / Papa,\n\nThoda time se mood theek nahi tha, aur soch raha tha ki ek baar professional counsellor se baat kar lun. Yeh ek hygiene check hai — bilkul gym jaane jaisa. Tele-MANAS (14416) free service hai government ki, anonymous bhi hai. Aap support kar sakte ho?\n\nLove,\n[name]",
  },
];

export function ParentModeTranslator() {
  const [active, setActive] = useState(TEMPLATES[0].id);
  const tpl = TEMPLATES.find((t) => t.id === active)!;
  const [text, setText] = useState(tpl.text);
  function pick(id: string) {
    setActive(id);
    setText(TEMPLATES.find((t) => t.id === id)!.text);
  }
  return (
    <div>
      <p className="text-sm text-ink-dim mb-3">
        Pick a situation. ShantiMitra rephrases it into a respectful Hinglish message you can copy
        and forward — keeping the cultural tone parents respond well to.
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => pick(t.id)}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              active === t.id
                ? "border-brand-400/50 bg-brand-500/10 text-brand-200"
                : "border-white/10 text-ink-dim hover:bg-white/5"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        className="w-full rounded-xl border border-white/10 bg-bg-soft/60 p-3 text-[14px] outline-none focus:border-brand-400/50"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          onClick={() => {
            navigator.clipboard.writeText(text);
            toast({ title: "Copied!", body: "Paste in WhatsApp / SMS to send.", tone: "ok" });
          }}
        >
          <Copy size={14} /> Copy to clipboard
        </Button>
        <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
          <Button variant="secondary"><MessageSquareText size={14} /> Open in WhatsApp</Button>
        </a>
        <Button variant="ghost" onClick={() => setText(tpl.text)}>
          <Wand2 size={14} /> Regenerate
        </Button>
      </div>

      <p className="mt-4 text-[11px] text-ink-mute">
        ShantiMitra never sends this on your behalf. You decide if and when.
      </p>
    </div>
  );
}
