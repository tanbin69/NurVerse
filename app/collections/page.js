"use client";
import { useEffect, useState } from "react";
import { loadSaved, storeSaved } from "@/lib/store";

export default function Collections() {
  const [list, setList] = useState([]);
  useEffect(() => setList(loadSaved()), []);

  function update(next) { setList(next); storeSaved(next); }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 space-y-4">
      <h1 className="text-3xl font-bold">My collection</h1>
      {list.length === 0 && <p>Nothing saved yet. Search for a verse and press Save.</p>}
      {list.map((v) => (
        <article key={v.key} className="bg-white border border-line rounded-xl p-5 space-y-3">
          <h2 className="font-medium text-teal">{v.surah} {v.key}</h2>
          <p dir="rtl" lang="ar" className="font-arabic text-2xl leading-[2.2]">{v.arabic}</p>
          <p>{v.english}</p>
          <textarea className="field" aria-label="Your note" placeholder="Write your note" value={v.note}
            onChange={(e) => update(list.map((x) => (x.key === v.key ? { ...x, note: e.target.value } : x)))} />
          <button className="btn text-sm" onClick={() => update(list.filter((x) => x.key !== v.key))}>Remove</button>
        </article>
      ))}
    </main>
  );
}
