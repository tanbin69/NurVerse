"use client";
import { useEffect, useRef, useState } from "react";
import { loadSaved, storeSaved } from "@/lib/store";

const small = "btn text-xs !px-2 !py-1";

export default function VerseCard({ verse }) {
  const audio = useRef(null);
  const [panel, setPanel] = useState("");
  const [loop, setLoop] = useState(false);
  const [slow, setSlow] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => setSaved(loadSaved().some((v) => v.key === verse.key)), [verse.key]);

  function save() {
    if (saved) return;
    storeSaved([...loadSaved(), { ...verse, note: "" }]);
    setSaved(true);
  }
  function toggleSlow() {
    audio.current.playbackRate = slow ? 1 : 0.75;
    setSlow(!slow);
  }

  return (
    <article className="flex flex-col h-[28rem] min-w-0 bg-white border border-line rounded-t-3xl rounded-b-xl p-3 gap-2">
      <h2 className="text-center text-teal font-medium">{verse.surah} {verse.key}</h2>

      {/* Long verses scroll here, so all cards stay the same height */}
      <div tabIndex={0} className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-1 text-sm">
        <p dir="rtl" lang="ar" className="font-arabic text-xl leading-[2.1]">{verse.arabic}</p>
        <p>{verse.english}</p>
        <p lang="bn">{verse.bengali}</p>
        {panel === "compare" && (
          <div className="space-y-2 border-t border-line pt-2">
            <p><b>Pickthall</b><br />{verse.english2}</p>
            <p lang="bn"><b>জহুরুল হক</b><br />{verse.bengali2}</p>
          </div>
        )}
      </div>

      <audio ref={audio} src={verse.audio} loop={loop} controls preload="none" className="w-full h-9"
        onPlay={(e) => (e.target.playbackRate = slow ? 0.75 : 1)} />

      <div className="flex flex-wrap justify-center gap-1">
        <button className={small} aria-pressed={loop} onClick={() => setLoop(!loop)}>Loop {loop ? "on" : "off"}</button>
        <button className={small} aria-pressed={slow} onClick={toggleSlow}>{slow ? "0.75x" : "1x"}</button>
        <button className={small} onClick={() => setPanel(panel === "compare" ? "" : "compare")}>Compare</button>
        <button className={small} onClick={() => setPanel("context")}>Context</button>
        <button className={small} onClick={save}>{saved ? "Saved" : "Save"}</button>
      </div>

      {panel === "context" && (
        <aside className="fixed inset-y-0 right-0 z-10 w-80 max-w-full bg-white border-l-4 border-gold p-6 shadow-xl overflow-auto">
          <button className="btn mb-4" onClick={() => setPanel("")}>Close</button>
          <h3 className="text-lg font-bold">Asbab al-Nuzul for {verse.key}</h3>
          <p className="mt-3">Verified revelation notes will appear here once the database is connected.</p>
        </aside>
      )}
    </article>
  );
}
