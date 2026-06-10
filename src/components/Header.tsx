import React from "react";
import { BookOpen, Award, Compass, Sparkles, UserCheck } from "lucide-react";
import { Student } from "../types";

interface HeaderProps {
  activeTab: "catalog" | "cabinet";
  setActiveTab: (tab: "catalog" | "cabinet") => void;
  student: Student;
  onUpdateStudentName: (name: string) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  student,
  onUpdateStudentName,
}: HeaderProps) {
  const [isEditingName, setIsEditingName] = React.useState(false);
  const [nameInput, setNameInput] = React.useState(student.name);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateStudentName(nameInput.trim());
      setIsEditingName(false);
    }
  };

  return (
    <header className="w-full flex flex-col items-center border-b-4 border-double border-vintage-primary bg-vintage-bg relative z-10">
      {/* Top Banner Ribbon */}
      <div className="w-full bg-vintage-primary text-vintage-bg py-2 px-4 shadow-inner text-center font-mono text-[10px] sm:text-xs tracking-wider uppercase flex justify-between items-center">
        <span>✦ Oficinas Reunidas de Tipografia, Restauro e Belas Artes ✦</span>
        <span className="hidden md:inline font-mono">Anno Domini MMXXVI • Certificação Automática Registrada</span>
      </div>

      <div className="w-full max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Main Brand with Elegant Serif Crest */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-vintage-primary bg-vintage-slate flex items-center justify-center text-xl shadow-sm text-vintage-primary font-serif font-bold">
              ⚔️
            </div>
            <div>
              <h1 className="font-serif text-3xl font-extrabold text-vintage-primary tracking-tight flex items-center gap-2 drop-shadow-sm">
                Cursofast <span className="font-mono text-xs font-normal border border-vintage-primary px-1.5 py-0.5 rounded bg-vintage-card">Estd. 1928</span>
              </h1>
              <p className="font-serif italic text-sm text-vintage-secondary mt-0.5">
                Revivendo os nobres ofícios manuais através da prensa, papel e pigmentação
              </p>
            </div>
          </div>
        </div>

        {/* Vintage Identity Card (Student Switcher) */}
        <div className="retro-border bg-vintage-card p-3 rounded retro-shadow-sm max-w-sm w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-vintage-primary text-vintage-bg flex items-center justify-center rounded text-lg font-mono font-bold border border-vintage-primary">
              🎓
            </div>
            <div className="flex-1">
              <span className="font-mono text-[9px] text-vintage-secondary block uppercase tracking-wider">Estudante Registrado</span>
              
              {isEditingName ? (
                <form onSubmit={handleSaveName} className="flex gap-1.5 mt-1">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="font-serif text-xs px-1.5 py-0.5 border border-vintage-primary bg-vintage-bg focus:outline-none w-36 max-w-full rounded text-slate-800"
                    maxLength={32}
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="font-mono text-[10px] bg-vintage-primary text-vintage-bg px-1.5 py-0.5 rounded hover:bg-vintage-secondary cursor-pointer"
                  >
                    OK
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif font-bold text-xs text-vintage-primary break-words line-clamp-1">
                    {student.name}
                  </h3>
                  <button
                    onClick={() => {
                      setNameInput(student.name);
                      setIsEditingName(true);
                    }}
                    className="font-mono text-[9px] underline text-vintage-secondary hover:text-vintage-primary cursor-pointer"
                  >
                    (Alterar)
                  </button>
                </div>
              )}
              
              <span className="font-mono text-[10px] text-emerald-800 font-semibold block mt-0.5">
                {student.purchasedCourses.length} Ofício(s) Matriculado(s)
              </span>
            </div>
          </div>
          <div className="hidden sm:block text-right self-start">
            <div className="text-[10px] text-vintage-secondary font-mono leading-none">Matrícula</div>
            <div className="text-[11px] text-vintage-primary font-mono font-bold mt-1">№ 1928-09</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs (Vintage Cabinet Tabs Style) */}
      <div className="w-full max-w-6xl px-4 flex justify-center md:justify-start gap-4 -mb-[4px] relative">
        <button
          onClick={() => setActiveTab("catalog")}
          className={`flex items-center gap-2 px-6 py-2.5 font-serif font-semibold text-sm transition-all duration-200 border-t-2 border-x-2 rounded-t-lg shadow-sm cursor-pointer ${
            activeTab === "catalog"
              ? "bg-vintage-bg border-vintage-primary text-vintage-primary z-10 h-[44px]"
              : "bg-vintage-slate border-vintage-border text-vintage-secondary hover:bg-vintage-card hover:text-vintage-primary h-[40px] mt-1"
          }`}
          style={{ transition: "all 0.15s ease-out" }}
        >
          <Compass size={16} />
          <span>Painel de Ofícios (Catálogo)</span>
        </button>

        <button
          onClick={() => setActiveTab("cabinet")}
          className={`flex items-center gap-2 px-6 py-2.5 font-serif font-semibold text-sm transition-all duration-200 border-t-2 border-x-2 rounded-t-lg shadow-sm cursor-pointer relative ${
            activeTab === "cabinet"
              ? "bg-vintage-bg border-vintage-primary text-vintage-primary z-10 h-[44px]"
              : "bg-vintage-slate border-vintage-border text-vintage-secondary hover:bg-vintage-card hover:text-vintage-primary h-[40px] mt-1"
          }`}
          style={{ transition: "all 0.15s ease-out" }}
        >
          <BookOpen size={16} />
          <span>Gabinete de Estudos (Minha Área)</span>
          {student.purchasedCourses.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-[#a35e4d] text-vintage-bg text-[9px] font-mono font-serif h-4 px-1.5 rounded-full flex items-center justify-center border border-vintage-primary animate-pulse">
              Ativo
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
