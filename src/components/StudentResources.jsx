import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, HelpCircle, Search, Download, Compass, Presentation, CheckCircle2, XCircle, RotateCcw, BookOpen } from "lucide-react";
import { QUIZ_QUESTIONS, IDENTIFICATION_CHALLENGE, GLOSSARY, STUDY_NOTE_SECTIONS, GUIDED_TOUR } from "../data/exhibits.js";
import { MUSEUM_DATA } from "../data/catalogue.js";
import { museumAudio } from "../lib/audio.js";

export default function StudentResources({ onStartTour, professorMode, setProfessorMode }) {
  const [quizIdx, setQuizIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizDone, setQuizDone] = useState(false);
  const [idIdx, setIdIdx] = useState(0);
  const [idChoice, setIdChoice] = useState(null);
  const [glossaryQuery, setGlossaryQuery] = useState("");
  const [noteIdx, setNoteIdx] = useState(0);
  const [tourStep, setTourStep] = useState(null);

  const score = QUIZ_QUESTIONS.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const question = QUIZ_QUESTIONS[quizIdx];
  const challenge = IDENTIFICATION_CHALLENGE[idIdx];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return GLOSSARY.filter(([term, def]) => !q || term.toLowerCase().includes(q) || def.toLowerCase().includes(q));
  }, [glossaryQuery]);

  const answerQuiz = (choice) => {
    setAnswers((a) => ({ ...a, [quizIdx]: choice }));
    museumAudio.playPageTurn();
  };

  const downloadNotes = () => {
    const text = [
      "THE ZOOLOGICAL MUSEUM — STUDY NOTES",
      "A Journey Through the Wonders of Life",
      "Departmental zoology revision notes (undergraduate & postgraduate)",
      "",
      ...STUDY_NOTE_SECTIONS.flatMap((s) => [s.title, "-".repeat(s.title.length), s.body, ""]),
      "",
      "GLOSSARY",
      ...GLOSSARY.map(([t, d]) => `${t}: ${d}`),
      "",
            `Catalogue: ${MUSEUM_DATA.specimens.length} names in ${MUSEUM_DATA.groups.length} divisions; ${MUSEUM_DATA.preparations.length} anatomical and life-history preparations.`,
      "Source PDFs: Zoology_Catalogue_Species_List (1).pdf; Zoology Museum Specimen Catalogue.pdf."
    ].join("\n");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "zoological-museum-study-notes.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section id="resources" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Study Tools · Open Archive</span>
          </div>
          <p className="kicker">The Student's Reading Room</p>
          <h2 className="section-title engraved-text mt-2">Student Resources</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            Preparation for tutorials, viva voce and practical examinations: quizzes, specimen identification, a glossary, printable notes and a guided tour of the halls.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Quiz */}
          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><HelpCircle size={15} /> Zoological Quiz · {QUIZ_QUESTIONS.length} Questions</p>
            {!quizDone ? (
              <div className="parchment p-5 mt-4">
                <p className="font-fell text-[11px] tracking-[0.18em] text-[#5a3a12]">QUESTION {quizIdx + 1} OF {QUIZ_QUESTIONS.length}</p>
                <h3 className="font-serif text-[19px] text-[#24160d] mt-2 leading-snug">{question.q}</h3>
                <div className="space-y-2 mt-4">
                  {question.options.map((opt, i) => {
                    const chosen = answers[quizIdx];
                    const answered = chosen !== undefined;
                    const right = i === question.answer;
                    let cls = "border border-[#b79b74] hover:bg-[#e8d5b0]/50";
                    if (answered && right) cls = "border-2 border-[#3f6b46] bg-[#dce8d6]";
                    else if (answered && chosen === i && !right) cls = "border-2 border-[#8c2f22] bg-[#f0d8d2]";
                    return (
                      <button key={i} type="button" disabled={answered} onClick={() => answerQuiz(i)} className={`w-full text-left px-3 py-2 font-serif text-[15px] text-[#24160d] flex items-center gap-2 transition ${cls}`}>
                        <span className="font-fell text-[12px] text-[#5a3a12]">{String.fromCharCode(65 + i)}.</span>
                        <span className="flex-1">{opt}</span>
                        {answered && right && <CheckCircle2 size={16} className="text-[#3f6b46]" />}
                        {answered && chosen === i && !right && <XCircle size={16} className="text-[#7a2418]" />}
                      </button>
                    );
                  })}
                </div>
                {answers[quizIdx] !== undefined && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-serif italic text-[14px] text-[#3d2a18] mt-3 border-l-2 border-[#8a672f] pl-3">
                    {question.explanation}
                  </motion.p>
                )}
                <div className="flex items-center justify-between mt-5 pt-3 border-t border-[#b79b74]">
                  <span className="font-fell text-[11px] tracking-[0.14em] text-[#5a3a12]">SCORE: {score} / {QUIZ_QUESTIONS.length}</span>
                  <div className="flex gap-2">
                    {quizIdx < QUIZ_QUESTIONS.length - 1 ? (
                      <button type="button" onClick={() => setQuizIdx(quizIdx + 1)} className="parchment-btn !py-1.5 !px-3 !text-[11px]">Next Question →</button>
                    ) : (
                      <button type="button" onClick={() => setQuizDone(true)} className="parchment-btn !py-1.5 !px-3 !text-[11px]">View Result</button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="parchment p-8 mt-4 text-center">
                <p className="kicker !text-[#5a3a12]">Examination Concluded</p>
                <h3 className="display text-3xl text-[#24160d] mt-2">{score} / {QUIZ_QUESTIONS.length}</h3>
                <p className="font-serif italic text-[#3d2a18] mt-2">
                  {score >= 7 ? "Distinction — a commanding command of zoological principles." : score >= 5 ? "Credit — sound foundations; revisit the illustrated specimen records." : "Revisit the galleries and study notes, then try again."}
                </p>
                <button type="button" onClick={() => { setAnswers({}); setQuizIdx(0); setQuizDone(false); }} className="parchment-btn mt-5"><RotateCcw size={14} /> Begin Anew</button>
              </div>
            )}
          </div>

          {/* Specimen identification challenge */}
          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><Search size={15} /> Specimen Identification Challenge</p>
            <div className="parchment p-5 mt-4">
              <p className="font-fell text-[11px] tracking-[0.18em] text-[#5a3a12]">SPECIMEN {idIdx + 1} OF {IDENTIFICATION_CHALLENGE.length} · CURATOR'S CLUE</p>
              <p className="font-serif text-[17px] text-[#24160d] italic mt-2 leading-relaxed">“{challenge.clue}”</p>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {challenge.options.map((opt) => {
                  const answered = idChoice !== null;
                  const right = opt === challenge.answer;
                  let cls = "border border-[#b79b74] hover:bg-[#e8d5b0]/50";
                  if (answered && right) cls = "border-2 border-[#3f6b46] bg-[#dce8d6]";
                  else if (answered && idChoice === opt && !right) cls = "border-2 border-[#8c2f22] bg-[#f0d8d2]";
                  return (
                    <button key={opt} type="button" disabled={answered} onClick={() => { setIdChoice(opt); museumAudio.playPageTurn(); }} className={`px-3 py-2 font-serif italic text-[16px] text-[#24160d] ${cls}`}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {idChoice !== null && (
                <p className="font-serif text-[14px] text-[#3d2a18] mt-3 border-l-2 border-[#8a672f] pl-3">
                  <strong>{idChoice === challenge.answer ? "Correct!" : `The specimen is ${challenge.answer}.`}</strong> {challenge.explanation}
                </p>
              )}
              <div className="flex justify-end mt-5 pt-3 border-t border-[#b79b74]">
                <button type="button" onClick={() => { setIdIdx((i) => (i + 1) % IDENTIFICATION_CHALLENGE.length); setIdChoice(null); }} className="parchment-btn !py-1.5 !px-3 !text-[11px]">Next Specimen →</button>
              </div>
            </div>
          </div>
        </div>

        {/* Glossary & study notes */}
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 mb-6">
          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><BookOpen size={15} /> Glossary of Zoological Terms</p>
            <div className="relative mt-3">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5a3a12]" />
              <input type="search" value={glossaryQuery} onChange={(e) => setGlossaryQuery(e.target.value)} placeholder="Search a term or definition…" className="w-full parchment pl-9 pr-3 py-2 font-serif text-[15px]" style={{ border: "1px solid var(--brass-deep)" }} aria-label="Search glossary" />
            </div>
            <div className="parchment mt-3 p-4 max-h-[340px] overflow-y-auto">
              <dl className="space-y-2">
                {filteredGlossary.map(([term, def]) => (
                  <div key={term} className="ledger-entry pb-2">
                    <dt className="display text-[14px] text-[#7a2418]">{term}</dt>
                    <dd className="font-serif text-[14px] text-[#2a1a10]">{def}</dd>
                  </div>
                ))}
                {!filteredGlossary.length && <p className="font-serif italic text-[#5a3a12]">No glossary entries match “{glossaryQuery}”.</p>}
              </dl>
            </div>
          </div>

          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><GraduationCap size={15} /> Downloadable Study Notes</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {STUDY_NOTE_SECTIONS.map((s, i) => (
                <button key={s.title} type="button" onClick={() => { setNoteIdx(i); museumAudio.playPageTurn(); }} className={`brass-btn !text-[9px] !px-2.5 !py-1.5 ${noteIdx === i ? "!bg-[#8a5a31]" : ""}`}>
                  {s.title.split(".")[0]}
                </button>
              ))}
            </div>
            <div className="parchment mt-3 p-4 max-h-[300px] overflow-y-auto">
              <h3 className="display text-lg text-[#24160d]">{STUDY_NOTE_SECTIONS[noteIdx].title}</h3>
              <div className="font-serif text-[15px] text-[#24160d] leading-relaxed mt-2 whitespace-pre-line">
                {STUDY_NOTE_SECTIONS[noteIdx].body}
              </div>
            </div>
            <button type="button" onClick={downloadNotes} className="brass-btn w-full mt-4">
              <Download size={16} /> Download Complete Study Notes (.txt)
            </button>
          </div>
        </div>

        {/* Guided tour & professor mode */}
        <div className="brass-frame wood-dark p-5 sm:p-8">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-7 items-start">
            <div>
              <p className="kicker flex items-center gap-2"><Compass size={15} /> Guided Museum Tour</p>
              <h3 className="display text-2xl engraved-text mt-1">Nine Stops Through the Collection</h3>
              <div className="mt-4 space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {GUIDED_TOUR.map((stop, i) => (
                  <button key={stop.stop} type="button" onClick={() => { setTourStep(i); onStartTour(stop.target); }} className={`w-full text-left p-3 border transition ${tourStep === i ? "nameplate !text-[#26150b]" : "border-[#8a672f]/50 bg-[#2a140d]/60 hover:bg-[#5b3821]"}`}>
                    <span className={`font-fell text-[11px] tracking-[0.16em] ${tourStep === i ? "text-[#4a2c14]" : "text-[#c9a35b]"}`}>STOP {stop.stop}</span>
                    <span className="display text-sm block">{stop.title}</span>
                    <span className={`font-serif text-[14px] block leading-snug mt-0.5 ${tourStep === i ? "text-[#3b2414]" : "text-[#f7efd8]"}`}>{stop.text}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="glass-case p-5 parchment !border-[#8a672f]">
              <p className="kicker !text-[#5a3a12] flex items-center gap-2"><Presentation size={15} /> Professor Mode</p>
              <h3 className="display text-2xl text-[#24160d] mt-1">Classroom Demonstration</h3>
              <p className="font-serif text-[16px] text-[#2a1a10] mt-3 leading-relaxed">
                Professor Mode enlarges scientific plates, type and specimen records and stills the floating dust and butterfly animations for clear projection in a lecture theatre.
              </p>
              <button type="button" onClick={() => setProfessorMode(!professorMode)} className="parchment-btn mt-4">
                <Presentation size={15} /> {professorMode ? "Exit Professor Mode" : "Activate Professor Mode"}
              </button>
              <p className="font-serif italic text-[13px] text-[#5a3a12] mt-4 border-t border-[#b79b74] pt-3">
                Curatorial note: this site combines faithful transcriptions of the departmental PDF inventories (392 names, 20 preparations) with curated scientific profiles and explicitly labelled educational demonstrations.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
