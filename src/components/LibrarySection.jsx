import React from "react";
import { BookOpen, Library, Plus } from "lucide-react";
import { LIBRARY_BOOKS } from "../data/library.js";

const SLOTS = [1, 2, 3, 4, 5, 6];

export default function LibrarySection() {
  return (
    <section id="library" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Departmental Library · Reading Room</span>
          </div>
          <p className="kicker flex items-center justify-center gap-2"><Library size={16} /> Books &amp; Reference Volumes</p>
          <h2 className="section-title engraved-text mt-2">The Zoological Library</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            A reserved shelf for the department's book list — zoology texts, field guides, atlases and reference volumes will be catalogued here.
          </p>
        </div>

        <div className="brass-frame wood-oak p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8a672f]/60 pb-4 mb-6">
            <h3 className="display text-xl sm:text-2xl engraved-text flex items-center gap-2"><BookOpen size={20} /> Departmental Bookshelf</h3>
            <span className="font-fell text-[10px] tracking-[0.16em] text-[#ecdba8] uppercase">
              {LIBRARY_BOOKS.length ? `${LIBRARY_BOOKS.length} VOLUMES CATALOGUED` : "READY FOR BOOK LIST"}
            </span>
          </div>

          {LIBRARY_BOOKS.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LIBRARY_BOOKS.map((book, i) => (
                <article key={`${book.title}-${i}`} className="parchment brass-frame p-5 exhibit-card">
                  <p className="font-fell text-[10px] tracking-[0.16em] text-[#8a672f] uppercase">
                    {book.shelf ? `Shelf ${book.shelf}` : `Volume ${String(i + 1).padStart(2, "0")}`}
                  </p>
                  <h4 className="display text-xl text-[#7a2418] leading-tight mt-1">{book.title}</h4>
                  <p className="font-serif italic text-[14px] text-[#3d2a18] mt-1">
                    {book.author}{book.year ? ` (${book.year})` : ""}
                  </p>
                  {book.note && <p className="font-serif text-[13px] text-[#3d2a18] leading-snug mt-2">{book.note}</p>}
                </article>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SLOTS.map((n) => (
                <div key={n} className="parchment brass-frame p-5 flex flex-col items-center justify-center text-center min-h-[190px]"
                     style={{ borderStyle: "dashed", borderColor: "#8a672f" }}>
                  <span className="nameplate w-9 h-9 flex items-center justify-center text-[12px] font-bold mb-3">{String(n).padStart(2, "0")}</span>
                  <Plus size={20} className="text-[#8a672f] mb-2" />
                  <p className="font-fell text-[11px] tracking-[0.16em] text-[#5a3a12] uppercase">Book · Slot {String(n).padStart(2, "0")}</p>
                  <p className="font-serif italic text-[13px] text-[#5a3a12] mt-1">Title, author &amp; shelf note to be added</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
