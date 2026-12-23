import { useMemo, useState } from "react";
import {
  Archive,
  CheckSquare,
  FileText,
  Heading,
  Highlighter,
  Image as ImageIcon,
  Languages,
  Link2,
  Mic,
  Pin,
  Plus,
  Search,
  Star,
  Trash2,
  Type,
  Volume2,
} from "lucide-react";
import { AppData, Note, NoteBlock, NoteBlockType } from "../types";

interface NotesWorkspaceProps {
  data: AppData;
  onMutate: (action: string, payload?: unknown) => Promise<unknown>;
  onPickFile: (filters?: Array<{ name: string; extensions: string[] }>) => Promise<string | null>;
  onOpenUrl: (url: string) => Promise<unknown>;
}

export function NotesWorkspace({
  data,
  onMutate,
  onPickFile,
  onOpenUrl,
}: NotesWorkspaceProps) {
  const [search, setSearch] = useState("");
  const [filterTab, setFilterTab] = useState<"all" | "pinned" | "favorites" | "archived">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [activeNoteId, setActiveNoteId] = useState<string | null>(data.notes[0]?.id ?? null);
  const [toolsOpen, setToolsOpen] = useState(true);
  const [voiceActive, setVoiceActive] = useState(false);

  const categories = useMemo(() => {
    const s = new Set<string>(["All", "General", "Study Notes", "College"]);
    data.notes.forEach((n) => s.add(n.category));
    return Array.from(s);
  }, [data.notes]);

  const filteredNotes = useMemo(() => {
    return data.notes.filter((n) => {
      if (filterTab === "archived") {
        if (!n.archived) return false;
      } else if (n.archived) {
        return false;
      }
      if (filterTab === "pinned" && !n.pinned) return false;
      if (filterTab === "favorites" && !n.favorite) return false;
      if (categoryFilter !== "All" && n.category !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const inTitle = n.title.toLowerCase().includes(q);
        const inBlocks = n.blocks.some((b) => b.content.toLowerCase().includes(q));
        if (!inTitle && !inBlocks) return false;
      }
      return true;
    });
  }, [data.notes, filterTab, categoryFilter, search]);

  const activeNote = useMemo(
    () => data.notes.find((n) => n.id === activeNoteId) ?? filteredNotes[0] ?? null,
    [data.notes, activeNoteId, filteredNotes]
  );

  const saveNote = async (patch: Partial<Note> & { id: string }) => {
    if (!activeNote) return;
    await onMutate("updateNote", {
      ...activeNote,
      ...patch,
    });
  };

  const handleCreateNote = async () => {
    const id = (await onMutate("createNote", {
      title: "New Study Note",
      category: categoryFilter === "All" ? "Study Notes" : categoryFilter,
      blocks: [
        { id: `b-${Date.now()}`, type: "heading", content: "Key Takeaways" },
        { id: `b-${Date.now() + 1}`, type: "text", content: "" },
      ],
    })) as string;
    setActiveNoteId(id);
  };

  const addBlock = async (type: NoteBlockType) => {
    if (!activeNote) return;
    let newBlock: NoteBlock = {
      id: `blk-${Date.now()}`,
      type,
      content: "",
      checked: type === "checklist" ? false : undefined,
    };

    if (type === "image") {
      const file = await onPickFile([{ name: "Images", extensions: ["png", "jpg", "jpeg", "webp"] }]);
      if (!file) return;
      newBlock = { ...newBlock, content: file, meta: { name: file.split(/[\\/]/).pop(), url: file } };
    } else if (type === "document") {
      const file = await onPickFile([{ name: "Documents", extensions: ["pdf", "docx", "txt", "md"] }]);
      if (!file) return;
      newBlock = { ...newBlock, content: file, meta: { name: file.split(/[\\/]/).pop(), url: file } };
    } else if (type === "audio") {
      const file = await onPickFile([{ name: "Audio", extensions: ["mp3", "wav", "m4a", "ogg"] }]);
      newBlock = {
        ...newBlock,
        content: file ? file : "Voice Lecture Recording Note",
        meta: { name: file ? file.split(/[\\/]/).pop() : "Audio Memo", url: file ?? "" },
      };
    } else if (type === "link") {
      newBlock = { ...newBlock, content: "Reference Link", meta: { url: "https://example.com" } };
    }

    await saveNote({ id: activeNote.id, blocks: [...activeNote.blocks, newBlock] });
  };

  const updateBlock = async (blockId: string, patch: Partial<NoteBlock>) => {
    if (!activeNote) return;
    const next = activeNote.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b));
    await saveNote({ id: activeNote.id, blocks: next });
  };

  const deleteBlock = async (blockId: string) => {
    if (!activeNote) return;
    await saveNote({
      id: activeNote.id,
      blocks: activeNote.blocks.filter((b) => b.id !== blockId),
    });
  };

  const handleVoiceDictation = () => {
    if (!activeNote) return;
    const SpeechRec =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
    if (!SpeechRec) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec = new (SpeechRec as any)();
    rec.lang = "en-US";
    setVoiceActive(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = async (ev: any) => {
      const text = ev.results?.[0]?.[0]?.transcript;
      if (text) {
        await saveNote({
          id: activeNote.id,
          blocks: [...activeNote.blocks, { id: `blk-${Date.now()}`, type: "text", content: text }],
        });
      }
      setVoiceActive(false);
    };
    rec.onerror = () => setVoiceActive(false);
    rec.onend = () => setVoiceActive(false);
    rec.start();
  };

  const handleReadAloud = () => {
    if (!activeNote || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const text = [activeNote.title, ...activeNote.blocks.map((b) => b.content)].join(". ");
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  };

  return (
    <div className="flex-1 flex min-h-0 overflow-hidden">
      {/* Left Notes List */}
      <aside className="w-[300px] shrink-0 border-r border-white/[0.07] p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold">Notes &amp; Study</h2>
          <button
            onClick={handleCreateNote}
            className="neu-btn px-2.5 py-1.5 rounded-xl text-[12px] text-orange-400 flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New
          </button>
        </div>

        <div className="neu-inset rounded-xl px-3 py-2 flex items-center gap-2">
          <Search className="w-3.5 h-3.5 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full bg-transparent text-[12.5px] outline-none"
          />
        </div>

        <div className="flex gap-1 text-[11px]">
          {(["all", "pinned", "favorites", "archived"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilterTab(t)}
              className={`flex-1 py-1 rounded-lg capitalize cursor-pointer ${
                filterTab === t ? "bg-orange-500 text-white font-medium" : "neu-inset text-zinc-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="neu-inset rounded-xl px-2.5 py-1.5 text-[12px] outline-none"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              Category: {c}
            </option>
          ))}
        </select>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {filteredNotes.map((note) => {
            const active = activeNote?.id === note.id;
            return (
              <div
                key={note.id}
                onClick={() => setActiveNoteId(note.id)}
                className={`rounded-2xl p-3 cursor-pointer transition-all ${
                  active ? "bg-orange-500/15 border border-orange-500/50" : "neu-card"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold truncate">{note.title}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    {note.pinned && <Pin className="w-3 h-3 text-orange-400" />}
                    {note.favorite && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
                  </div>
                </div>
                <div className="text-[11px] text-zinc-400 mt-1 flex items-center justify-between">
                  <span>{note.category}</span>
                  <span>{note.blocks.length} blocks</span>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Center Rich Block Editor */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {activeNote ? (
          <>
            <div className="px-6 py-4 border-b border-white/[0.07] flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0 space-y-1">
                <input
                  type="text"
                  value={activeNote.title}
                  onChange={(e) => saveNote({ id: activeNote.id, title: e.target.value })}
                  className="w-full bg-transparent text-[20px] font-semibold outline-none"
                />
                <input
                  type="text"
                  value={activeNote.category}
                  onChange={(e) => saveNote({ id: activeNote.id, category: e.target.value })}
                  placeholder="Category (e.g., Study Notes, Biology)"
                  className="bg-transparent text-[12px] text-orange-400 outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => saveNote({ id: activeNote.id, pinned: !activeNote.pinned })}
                  title="Pin note"
                  className={`neu-btn p-2 rounded-xl cursor-pointer ${
                    activeNote.pinned ? "text-orange-400" : "text-zinc-400"
                  }`}
                >
                  <Pin className="w-4 h-4" />
                </button>
                <button
                  onClick={() => saveNote({ id: activeNote.id, favorite: !activeNote.favorite })}
                  title="Favorite note"
                  className={`neu-btn p-2 rounded-xl cursor-pointer ${
                    activeNote.favorite ? "text-amber-400" : "text-zinc-400"
                  }`}
                >
                  <Star className="w-4 h-4" />
                </button>
                <button
                  onClick={() => saveNote({ id: activeNote.id, archived: !activeNote.archived })}
                  title="Archive note"
                  className="neu-btn p-2 rounded-xl text-zinc-400 hover:text-white cursor-pointer"
                >
                  <Archive className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setToolsOpen((o) => !o)}
                  title="Toggle Editor Tools"
                  className="neu-btn px-3 py-2 rounded-xl text-[12px] text-orange-400 cursor-pointer"
                >
                  Tools
                </button>
                <button
                  onClick={() => onMutate("deleteNote", { id: activeNote.id })}
                  title="Delete note"
                  className="neu-btn p-2 rounded-xl text-zinc-400 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 flex min-h-0 overflow-hidden">
              {/* Blocks Canvas */}
              <div className="flex-1 overflow-y-auto p-6 space-y-3">
                {activeNote.blocks.map((blk) => (
                  <div
                    key={blk.id}
                    className={`group rounded-2xl p-3 flex items-start gap-3 transition-colors ${
                      blk.meta?.highlight ? "bg-orange-500/15 border border-orange-500/30" : "neu-inset"
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      {blk.type === "heading" && (
                        <input
                          type="text"
                          value={blk.content}
                          onChange={(e) => updateBlock(blk.id, { content: e.target.value })}
                          placeholder="Section heading..."
                          className="w-full bg-transparent text-[16px] font-semibold text-orange-300 outline-none"
                        />
                      )}

                      {blk.type === "text" && (
                        <textarea
                          rows={2}
                          value={blk.content}
                          onChange={(e) => updateBlock(blk.id, { content: e.target.value })}
                          placeholder="Write notes, study details, or ideas..."
                          className={`w-full bg-transparent outline-none resize-y ${
                            blk.meta?.fontSize === "lg"
                              ? "text-[15px]"
                              : blk.meta?.fontSize === "sm"
                                ? "text-[12px]"
                                : "text-[13.5px]"
                          }`}
                        />
                      )}

                      {blk.type === "checklist" && (
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={Boolean(blk.checked)}
                            onChange={(e) => updateBlock(blk.id, { checked: e.target.checked })}
                            className="accent-orange-500 w-4 h-4 cursor-pointer"
                          />
                          <input
                            type="text"
                            value={blk.content}
                            onChange={(e) => updateBlock(blk.id, { content: e.target.value })}
                            placeholder="Checklist item..."
                            className={`flex-1 bg-transparent text-[13px] outline-none ${
                              blk.checked ? "line-through text-zinc-500" : ""
                            }`}
                          />
                        </div>
                      )}

                      {(blk.type === "image" || blk.type === "document" || blk.type === "audio") && (
                        <div className="flex items-center justify-between text-[12.5px]">
                          <div className="flex items-center gap-2 text-orange-300 truncate">
                            {blk.type === "image" && <ImageIcon className="w-4 h-4 shrink-0" />}
                            {blk.type === "document" && <FileText className="w-4 h-4 shrink-0" />}
                            {blk.type === "audio" && <Volume2 className="w-4 h-4 shrink-0" />}
                            <span className="truncate">{blk.meta?.name || blk.content}</span>
                          </div>
                          <span className="text-[11px] text-zinc-400 uppercase">{blk.type}</span>
                        </div>
                      )}

                      {blk.type === "link" && (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            value={blk.content}
                            onChange={(e) => updateBlock(blk.id, { content: e.target.value })}
                            placeholder="Link title"
                            className="w-full bg-transparent text-[13px] font-medium outline-none"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={blk.meta?.url ?? ""}
                              onChange={(e) =>
                                updateBlock(blk.id, {
                                  meta: { ...blk.meta, url: e.target.value },
                                })
                              }
                              placeholder="https://..."
                              className="flex-1 bg-transparent text-[12px] text-orange-400 outline-none"
                            />
                            {blk.meta?.url && (
                              <button
                                onClick={() => onOpenUrl(blk.meta!.url!)}
                                className="text-[11px] px-2 py-0.5 rounded bg-orange-500/20 text-orange-300 cursor-pointer"
                              >
                                Open
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() =>
                          updateBlock(blk.id, {
                            meta: {
                              ...blk.meta,
                              highlight: blk.meta?.highlight ? undefined : "orange",
                            },
                          })
                        }
                        title="Highlight block"
                        className="p-1 text-zinc-400 hover:text-orange-400 cursor-pointer"
                      >
                        <Highlighter className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteBlock(blk.id)}
                        title="Remove block"
                        className="p-1 text-zinc-400 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* D. Note Editor Popup Side Tools Menu */}
              {toolsOpen && (
                <aside className="w-[210px] shrink-0 border-l border-white/[0.07] p-4 space-y-2.5 overflow-y-auto">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Insert Content
                  </div>
                  {[
                    { type: "text" as NoteBlockType, label: "Text Block", icon: Type },
                    { type: "heading" as NoteBlockType, label: "Heading", icon: Heading },
                    { type: "checklist" as NoteBlockType, label: "Checklist", icon: CheckSquare },
                    { type: "image" as NoteBlockType, label: "Attach Image", icon: ImageIcon },
                    { type: "audio" as NoteBlockType, label: "Attach Audio", icon: Volume2 },
                    { type: "document" as NoteBlockType, label: "Attach Document", icon: FileText },
                    { type: "link" as NoteBlockType, label: "Web Link", icon: Link2 },
                  ].map((tool) => (
                    <button
                      key={tool.type}
                      onClick={() => addBlock(tool.type)}
                      className="w-full neu-btn px-3 py-2 rounded-xl flex items-center gap-2.5 text-[12px] hover:text-orange-400 cursor-pointer"
                    >
                      <tool.icon className="w-4 h-4 text-orange-400" />
                      <span>{tool.label}</span>
                    </button>
                  ))}

                  <div className="h-px bg-white/[0.07] my-2" />
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Smart Tools
                  </div>
                  <button
                    onClick={handleVoiceDictation}
                    className={`w-full neu-btn px-3 py-2 rounded-xl flex items-center gap-2.5 text-[12px] cursor-pointer ${
                      voiceActive ? "text-rose-400" : "hover:text-orange-400"
                    }`}
                  >
                    <Mic className="w-4 h-4 text-orange-400" />
                    <span>{voiceActive ? "Listening..." : "Voice Typing"}</span>
                  </button>
                  <button
                    onClick={handleReadAloud}
                    className="w-full neu-btn px-3 py-2 rounded-xl flex items-center gap-2.5 text-[12px] hover:text-orange-400 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-orange-400" />
                    <span>Read Note Aloud</span>
                  </button>
                  <button
                    onClick={() =>
                      onOpenUrl(
                        `https://translate.google.com/?sl=auto&tl=en&text=${encodeURIComponent(
                          activeNote.blocks.map((b) => b.content).join(" ").slice(0, 400)
                        )}`
                      )
                    }
                    className="w-full neu-btn px-3 py-2 rounded-xl flex items-center gap-2.5 text-[12px] hover:text-orange-400 cursor-pointer"
                  >
                    <Languages className="w-4 h-4 text-orange-400" />
                    <span>Translate Note</span>
                  </button>
                </aside>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-500 text-[13px]">
            Select or create a note to start writing.
          </div>
        )}
      </main>
    </div>
  );
}
