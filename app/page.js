"use client";
import { useEffect, useRef, useState } from "react"; 
import VerseCard from "@/components/VerseCard";
import { EMOTIONS, getVerse, searchVerses, guessEmotion } from "@/lib/quran";

export default function Home() {
  const [mode, setMode] = useState("keyword");
  const [text, setText] = useState("");
  const [verses, setVerses] = useState([]);
  const [status, setStatus] = useState("Search a word or choose a feeling to begin.");
  const loaded = useRef(false); 
  const run = useRef(0);

   async function show(label, findKeys) {
    const id = ++run.current;   // lets a new click cancel the old loading
    setVerses([]);
    setStatus("Loading verses…");
    try {
      const keys = await findKeys();
      let count = 0;
      for (let i = 0; i < keys.length; i += 5) {
        const results = await Promise.allSettled(keys.slice(i, i + 5).map(getVerse));
        if (id !== run.current) return;
        const row = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
        count += row.length;
        setVerses((old) => [...old, ...row]);
        await new Promise((done) => setTimeout(done, 1000));
        if (id !== run.current) return;
      }
      setStatus(count ? label : "No verses loaded. Please refresh and try again.");
    } catch {
      setStatus("No verses loaded. Check your internet connection or try another word.");
    }
  }
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    const picks = new Set();
    while (picks.size < 25) {
      picks.add(Math.floor(Math.random() * 6236) + 1);   // 6236 verses in total
    }
    show("Verses to reflect on", async () => [...picks]);
  }, []);

  function submit(e) {
    e.preventDefault();
    const q = text.trim();
    if (!q) return;
    if (mode === "keyword") return show(`Results for “${q}”`, () => searchVerses(q));
    const feeling = guessEmotion(q);
    show(`Demo match: ${feeling}`, async () => EMOTIONS[feeling]);
  }

  return (
    <main>
      <header className="bg-teal text-white text-center px-5 pt-10 pb-14 rounded-b-[50%_3rem]">
        <h1 className="text-3xl sm:text-5xl font-bold">Find a verse for what you’re living through</h1>
        <div className="flex  justify-center gap-2 mt-6 text-ink">
          {[["keyword", "Keyword"], ["ask", "Ask the Quran"]].map(([id, name]) => (
            <button key={id} onClick={() => setMode(id)} aria-pressed={mode === id}
              className={`btn ${mode === id ? "!bg-gold" : ""}`}>{name}</button>
          ))}
        </div>
        <form onSubmit={submit} className="flex gap-2 max-w-xl mx-auto mt-4">
          <input className="field" value={text} onChange={(e) => setText(e.target.value)}
            aria-label="Search"
            placeholder={mode === "keyword" ? "parents, charity, ধৈর্য" : "How can I manage anxiety at work?"} />
          <button className="btn !bg-gold text-ink">Search</button>
        </form>
        <div className="flex flex-wrap justify-center gap-2 mt-6 text-ink">
          {Object.keys(EMOTIONS).map((name) => (
            <button key={name} className="btn" onClick={() => show(`Verses for: ${name}`, async () => EMOTIONS[name])}>
              {name}
            </button>
          ))}
        </div>
      </header>
           <section className="px-4 py-8">
        <p role="status" className="text-center mb-5">{status}</p>
        <div className="grid gap-4 items-start sm:grid-cols-2 lg:grid-cols-5">
          {verses.map((v) => <VerseCard key={v.key} verse={v} />)}
        </div>
      </section>
    </main>
  );
}
