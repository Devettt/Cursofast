import React from "react";
import { Compass, BookOpen, Award, Check, Mail, Loader2, Landmark, ShieldCheck, Heart, Sparkles, MessageSquare } from "lucide-react";
import Header from "./components/Header";
import StudentArea from "./components/StudentArea";
import CheckoutModal from "./components/CheckoutModal";
import CertificateModal from "./components/CertificateModal";
import { VINTAGE_COURSES } from "./data";
import { Student, Certificate, Course } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = React.useState<"catalog" | "cabinet">("catalog");
  
  // App-wide Student state persistable in localStorage for extra durability
  const [student, setStudent] = React.useState<Student>(() => {
    const saved = localStorage.getItem("vintage_student_profile");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      name: "Manoel de Souza Ferreira",
      email: "manoel.ferreira@correios.com",
      purchasedCourses: ["tipografia-impressao"], // Pre-purchased Tipografia to let user play with materials immediately!
      completedLessons: ["l-origem-imp"] // Pre-started lesson
    };
  });

  // State to track newsletter subscription
  const [newsEmail, setNewsEmail] = React.useState("");
  const [newsSubscribed, setNewsSubscribed] = React.useState(false);
  const [newsLoading, setNewsLoading] = React.useState(false);

  // Modals state
  const [selectedCourseForCheckout, setSelectedCourseForCheckout] = React.useState<Course | null>(null);
  const [activeCertificate, setActiveCertificate] = React.useState<Certificate | null>(null);

  // Update localStorage whenever student changes
  React.useEffect(() => {
    localStorage.setItem("vintage_student_profile", JSON.stringify(student));
  }, [student]);

  const handleUpdateStudentName = (newName: string) => {
    setStudent(prev => ({
      ...prev,
      name: newName
    }));
  };

  const handleToggleLesson = (lessonId: string) => {
    setStudent(prev => {
      const isCompleted = prev.completedLessons.includes(lessonId);
      const updated = isCompleted
        ? prev.completedLessons.filter(id => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        completedLessons: updated
      };
    });
  };

  const handlePaymentSuccess = (courseId: string) => {
    setStudent(prev => {
      if (prev.purchasedCourses.includes(courseId)) return prev;
      return {
        ...prev,
        purchasedCourses: [...prev.purchasedCourses, courseId]
      };
    });
  };

  const handleGenerateCertificate = (courseId: string) => {
    const course = VINTAGE_COURSES.find(c => c.id === courseId);
    if (!course) return;

    const formattedDate = new Date().toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });

    const randomID = "DPL-" + Math.floor(Math.random() * 899999 + 100000);

    const newCertificate: Certificate = {
      id: randomID,
      studentName: student.name,
      courseTitle: course.title,
      courseId: course.id,
      issueDate: formattedDate,
      verificationCode: `REG-1928-` + Math.floor(Math.random() * 8999 + 1000),
      workload: course.duration
    };

    setActiveCertificate(newCertificate);
  };

  const handleEnrollSample = (courseId: string) => {
    setStudent(prev => {
      if (prev.purchasedCourses.includes(courseId)) return prev;
      return {
        ...prev,
        purchasedCourses: [...prev.purchasedCourses, courseId]
      };
    });
    setActiveTab("cabinet");
  };

  const handleSubscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;
    setNewsLoading(true);
    setTimeout(() => {
      setNewsLoading(false);
      setNewsSubscribed(true);
      setNewsEmail("");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-vintage-bg text-stone-800 font-sans flex flex-col selection:bg-vintage-primary selection:text-vintage-bg vintage-paper">
      
      {/* HEADER COMPONENT */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        student={student}
        onUpdateStudentName={handleUpdateStudentName}
      />

      {/* MAIN CONTAINER */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 relative">
        {activeTab === "catalog" ? (
          /* CATALOG VIEW / HOMEPAGE */
          <div className="space-y-12">
            
            {/* HERO INTRODUCTION RETRO PANEL */}
            <div className="bg-vintage-card border-4 border-double border-vintage-primary p-6 sm:p-10 rounded-lg retro-shadow flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
              {/* Corner decor arches */}
              <div className="absolute top-2 left-2 text-vintage-primary/20 font-serif text-[40px]">❦</div>
              <div className="absolute top-2 right-2 text-vintage-primary/20 font-serif text-[40px]">❦</div>
              
              <div className="space-y-4 flex-1 text-center md:text-left relative z-10">
                <span className="font-mono text-[10px] text-vintage-primary border border-vintage-primary px-2 py-0.5 rounded bg-vintage-bg font-bold uppercase tracking-widest inline-block">
                  ✦ Estudos Clássicos e Manuais Preservados ✦
                </span>
                <h2 className="font-serif font-extrabold text-3xl sm:text-4xl text-vintage-primary leading-tight">
                  A Nobreza dos Ofícios Manuais Conduzidos à Era Digital
                </h2>
                <p className="font-serif italic text-sm sm:text-base text-vintage-secondary leading-relaxed max-w-2xl">
                  Benvindo às Oficinas Conjuntas d'Época. Aqui, os ensinamentos da tipografia manual, o restauro sagrado do papel e a aquarela botânica científica são ensinados em lições literais calmas. Matricule-se, estude em silêncio no Gabinete de Estudos, e obtenha seu diploma oficial selado na cera direto em sua impressora.
                </p>

                {/* Micro Stats ribbon */}
                <div className="pt-2 flex flex-wrap gap-4 justify-center md:justify-start text-xs font-mono text-vintage-primary font-semibold">
                  <span className="flex items-center gap-1">⚔️ 489 Discentes Ativos</span>
                  <span className="flex items-center gap-1">📜 Chancelagem Cartorial Geral</span>
                  <span className="flex items-center gap-1">🕯️ Emissão Manual Autêntica</span>
                </div>
              </div>

              {/* Graphical Crest illustration */}
              <div className="w-48 h-48 rounded-full border-4 border-double border-vintage-primary bg-vintage-bg flex flex-col items-center justify-center p-4 relative shrink-0 retro-shadow-sm select-none">
                <div className="text-4xl">🖎</div>
                <span className="font-serif font-extrabold text-xs text-vintage-primary mt-2 block tracking-wider uppercase text-center">
                  Ofícios Reunidos
                </span>
                <span className="font-mono text-[8px] text-vintage-secondary mt-1 text-center uppercase tracking-widest">
                  Garantia de Zelo
                </span>
                {/* Vintage Wax Seal Decor on Crest */}
                <div className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full bg-[#832626] border-2 border-vintage-primary flex items-center justify-center text-vintage-bg font-serif text-[8px] rotate-12 shadow">
                  ⚜ Sindic.
                </div>
              </div>
            </div>

            {/* MAIN COURSES SECTION HEADER */}
            <div className="space-y-2 text-center max-w-xl mx-auto">
              <span className="font-mono text-[9px] text-vintage-secondary uppercase tracking-widest block">
                Folheto de Instruções
              </span>
              <h3 className="font-serif font-extrabold text-2xl text-vintage-primary tracking-tight">
                Matrículas de Ofícios d'Época Disponíveis
              </h3>
              <p className="font-serif italic text-xs text-vintage-secondary">
                Inscrições abertas para as oficinas trimestrais vigentes. Selecione um dos saberes para iniciar o preenchimento de suas credenciais financeiras.
              </p>
            </div>

            {/* COURSES CARD GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {VINTAGE_COURSES.map((course) => {
                const isPurchased = student.purchasedCourses.includes(course.id);
                return (
                  <div
                    key={course.id}
                    className="bg-vintage-card hover:bg-vintage-slate border-2 border-vintage-primary rounded-lg p-5 flex flex-col justify-between tracking-wide transition-all duration-200 retro-shadow hover:translate-y-[-2px] relative overflow-hidden"
                  >
                    <div>
                      {/* Category Badge */}
                      <span className="font-mono text-[9px] text-vintage-bg bg-vintage-primary px-2 py-0.5 rounded font-semibold uppercase tracking-wider block w-max mb-3.5">
                        {course.category}
                      </span>

                      {/* Course Cover Illustration Block */}
                      <div className="w-full h-36 bg-vintage-bg border border-vintage-primary/20 rounded mb-4 flex flex-col items-center justify-center relative select-none">
                        <div className="text-5xl drop-shadow-xs">
                          {course.id === "tipografia-impressao" && "🖨️"}
                          {course.id === "encadernacao-restauro" && "📖"}
                          {course.id === "botanica-aquarela" && "🌿"}
                        </div>
                        <div className="absolute bottom-2 font-mono text-[9px] text-vintage-primary/40 tracking-wider">
                          DIPLOMA REGISTRADO
                        </div>
                      </div>

                      {/* Course Title */}
                      <h4 className="font-serif font-extrabold text-lg text-vintage-primary leading-snug">
                        {course.title}
                      </h4>

                      {/* Brief description */}
                      <p className="font-serif text-xs text-stone-700 italic mt-2 line-clamp-3 leading-relaxed">
                        {course.description}
                      </p>

                      {/* Info bullets ledger */}
                      <div className="mt-4 pt-4 border-t border-vintage-border grid grid-cols-2 gap-2 text-left font-mono text-[10px] text-stone-600">
                        <div>⏳ Carga: <strong className="text-vintage-primary">{course.duration} horas</strong></div>
                        <div>🎖️ Grau: <strong className="text-vintage-primary">{course.difficulty}</strong></div>
                      </div>
                    </div>

                    {/* Bottom Actions and Price */}
                    <div className="mt-6 pt-4 border-t border-dashed border-vintage-border space-y-4">
                      <div className="flex justify-between items-baseline">
                        <span className="font-mono text-[9px] uppercase text-vintage-secondary">Taxa d'Inscrição</span>
                        <strong className="font-serif text-xl font-extrabold text-vintage-primary">
                          R$ {course.price.toFixed(2).replace(".", ",")}
                        </strong>
                      </div>

                      {isPurchased ? (
                        <div className="space-y-2">
                          {/* Success tag */}
                          <div className="bg-[#e4ebd3] text-emerald-800 font-serif font-bold text-xs p-2 rounded text-center border border-emerald-800/30 flex items-center justify-center gap-1">
                            <Check size={14} />
                            <span>Inscrito com Sucesso</span>
                          </div>
                          <button
                            onClick={() => {
                              setActiveTab("cabinet");
                            }}
                            className="w-full bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-xs py-2 px-4 rounded border border-vintage-primary cursor-pointer text-center block"
                          >
                            Ir para Sala d'Aulas
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setSelectedCourseForCheckout(course)}
                          className="w-full bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-xs py-2 px-4 rounded border border-vintage-primary retro-shadow-sm cursor-pointer transition-transform hover:translate-y-0.5 text-center flex justify-center items-center gap-1"
                        >
                          <span>Saber Mais & Matricular-se</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* METHODOLOGY EXPLANATION LEDGER */}
            <div className="bg-vintage-card p-6 sm:p-8 rounded-lg border-2 border-vintage-primary space-y-6">
              <h4 className="font-serif font-bold text-vintage-primary text-sm uppercase tracking-wider text-center border-b border-vintage-primary/20 pb-2">
                O Ciclo Metodológico de Formação d'Ofício
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                <div className="space-y-1 text-center">
                  <div className="w-8 h-8 rounded-full bg-vintage-primary text-vintage-bg flex items-center justify-center font-mono font-bold mx-auto mb-2 text-xs">I</div>
                  <h5 className="font-serif font-bold text-stone-800 text-xs">Escolha d'Saber</h5>
                  <p className="font-serif text-[11px] text-vintage-secondary leading-relaxed">Navegue pelas oficinas tradicionais registradas e escolha o que deseja reviver.</p>
                </div>
                <div className="space-y-1 text-center">
                  <div className="w-8 h-8 rounded-full bg-vintage-primary text-vintage-bg flex items-center justify-center font-mono font-bold mx-auto mb-2 text-xs">II</div>
                  <h5 className="font-serif font-bold text-stone-800 text-xs">Simulação d'Faturamento</h5>
                  <p className="font-serif text-[11px] text-vintage-secondary leading-relaxed">Conclua o faturamento utilizando as vias retro (Pix, Boleto Rústico ou Cartão d'Época).</p>
                </div>
                <div className="space-y-1 text-center">
                  <div className="w-8 h-8 rounded-full bg-vintage-primary text-vintage-bg flex items-center justify-center font-mono font-bold mx-auto mb-2 text-xs">III</div>
                  <h5 className="font-serif font-bold text-stone-800 text-xs">Estudo no Gabinete</h5>
                  <p className="font-serif text-[11px] text-vintage-secondary leading-relaxed">Assista às lições literais, execute os exercícios e argumente sua aprovação em questionários.</p>
                </div>
                <div className="space-y-1 text-center">
                  <div className="w-8 h-8 rounded-full bg-vintage-primary text-vintage-bg flex items-center justify-center font-mono font-bold mx-auto mb-2 text-xs">IV</div>
                  <h5 className="font-serif font-bold text-stone-800 text-xs">Chancelaria e Diploma</h5>
                  <p className="font-serif text-[11px] text-vintage-secondary leading-relaxed">Gere instantaneamente o diploma impresso em papel de linho após completar o cronograma.</p>
                </div>
              </div>
            </div>

            {/* TESTIMONIALS / HONOR ROLL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t-2 border-dashed border-vintage-border pt-10">
              <div className="space-y-4">
                <h4 className="font-serif font-bold text-stone-700 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare size={14} className="text-vintage-primary" />
                  <span>Livro d'Opiniões de Alunos Laureados</span>
                </h4>
                <div className="space-y-4 font-serif italic text-xs text-stone-600 bg-white/40 p-4 rounded border border-vintage-border">
                  <p className="leading-relaxed">
                    "O Mestre Lourenço Guttemberg preserva um amor palpável pelas gavetas de cincoltipia. Concluí a oficina de tipografia e já componho meus próprios cartazes em casa, sob o olhar espantado de meus netos."
                    <span className="block font-mono text-[9px] text-vintage-primary not-italic mt-2 font-bold">— Coronel Arthur Peixoto, Tipógrafo Amador, 1928</span>
                  </p>
                  <div className="border-t border-vintage-border/40 my-3" />
                  <p className="leading-relaxed">
                    "A aula de costura Yotsume Toji foi pacífica e meditativa. Consegui restaurar com cola neutra o álbum d'fotografias de casamento de meus pais, mantendo a autenticidade e a costura firme de linho."
                    <span className="block font-mono text-[9px] text-vintage-primary not-italic mt-2 font-bold">— Alzira Goulart, Conservadora Familiar</span>
                  </p>
                </div>
              </div>

              {/* RETRO NEWS GAZETTE SUBSCRIPTION */}
              <div className="space-y-4">
                <h4 className="font-serif font-bold text-stone-700 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Mail size={14} className="text-vintage-primary" />
                  <span>A Gazeta Tipográfica Semanal (Novidades)</span>
                </h4>
                <div className="bg-vintage-card border-2 border-vintage-primary p-5 rounded retro-shadow-sm space-y-4">
                  <p className="font-serif text-xs text-stone-800 leading-relaxed">
                    Inscreva o seu correio eletrônico abaixo para receber folhetos informativos impressos virtuais e avisos de novas oficinas raras abertas para matrícula.
                  </p>

                  {newsSubscribed ? (
                    <div className="bg-[#e4ebd3] text-emerald-800 p-3 rounded retro-border text-center font-serif text-xs font-bold leading-normal">
                      📢 CADASTRO REGISTRADO! <br />
                      <span className="font-normal font-serif text-[11px] block mt-1">Sua caixa de correio eletrônico receberá nosso folhetim em instantes.</span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribeNewsletter} className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="email"
                          required
                          placeholder="seu.email@correios.com"
                          value={newsEmail}
                          onChange={(e) => setNewsEmail(e.target.value)}
                          className="font-mono text-xs p-2 bg-vintage-bg border border-vintage-primary rounded focus:outline-none flex-1 text-stone-800 placeholder-stone-400"
                        />
                        <button
                          type="submit"
                          disabled={newsLoading}
                          className="bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-xs py-2 px-4 rounded cursor-pointer border-s-0 transition-all flex items-center gap-1.5"
                        >
                          {newsLoading ? (
                            <>
                              <Loader2 size={12} className="animate-spin" />
                              <span>Enviando...</span>
                            </>
                          ) : (
                            <span>Subscrever</span>
                          )}
                        </button>
                      </div>
                      <span className="font-mono text-[8px] text-stone-500 block leading-tight">
                        Prometemos solenemente nunca disparar folhetos espúrios ou propagandas invasivas.
                      </span>
                    </form>
                  )}
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* CABINET / ACTIVE CLASSROOM VIEW */
          <StudentArea
            courses={VINTAGE_COURSES}
            student={student}
            onToggleLesson={handleToggleLesson}
            onGenerateCertificate={handleGenerateCertificate}
            onEnrollSample={handleEnrollSample}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-vintage-card border-t-2 border-vintage-primary py-8 mt-12 text-center text-stone-800">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="font-serif text-stone-300 font-bold text-xl select-none">❧</div>
          <div className="font-serif italic text-xs leading-relaxed max-w-lg mx-auto text-vintage-secondary">
            "O zelo sincero e a agilidade nas mãos superam qualquer frenesi mecânico descartável." — Oficinas de Ensino Tradicional de Minas Gerais.
          </div>
          <p className="font-mono text-[9px] text-vintage-secondary uppercase tracking-wider">
            © 1928-2026 Cursofast Ltda. • Todos os Direitos Simulado-Cartorários Reservados
          </p>
        </div>
      </footer>

      {/* CHECKOUT BILLING DIALOG OVERLAY */}
      {selectedCourseForCheckout && (
        <CheckoutModal
          course={selectedCourseForCheckout}
          student={student}
          onClose={() => setSelectedCourseForCheckout(null)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* GENERATED AUTOMATIC DIPLOMA DIALOG OVERLAY */}
      {activeCertificate && (
        <CertificateModal
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      )}

    </div>
  );
}
