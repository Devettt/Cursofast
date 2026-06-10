import React from "react";
import { BookOpen, BookOpenCheck, CheckSquare, Square, Award, ArrowRight, CornerDownRight, Play, Check, HelpCircle } from "lucide-react";
import { Course, Lesson, Student } from "../types";

interface StudentAreaProps {
  courses: Course[];
  student: Student;
  onToggleLesson: (lessonId: string) => void;
  onGenerateCertificate: (courseId: string) => void;
  onEnrollSample: (courseId: string) => void;
}

export default function StudentArea({
  courses,
  student,
  onToggleLesson,
  onGenerateCertificate,
  onEnrollSample,
}: StudentAreaProps) {
  // Find which courses the student owns
  const enrolledCourses = courses.filter((c) =>
    student.purchasedCourses.includes(c.id)
  );

  const [activeCourseId, setActiveCourseId] = React.useState<string | null>(
    enrolledCourses.length > 0 ? enrolledCourses[0].id : null
  );

  const [activeLessonId, setActiveLessonId] = React.useState<string | null>(null);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = React.useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = React.useState(false);
  const [quizCorrect, setQuizCorrect] = React.useState<boolean | null>(null);

  // Auto-select active course or lesson if changes occur
  React.useEffect(() => {
    if (enrolledCourses.length > 0) {
      if (!activeCourseId || !student.purchasedCourses.includes(activeCourseId)) {
        setActiveCourseId(enrolledCourses[0].id);
      }
    } else {
      setActiveCourseId(null);
    }
  }, [student.purchasedCourses]);

  const activeCourse = courses.find((c) => c.id === activeCourseId);

  React.useEffect(() => {
    if (activeCourse) {
      // Default to first lesson of this course
      const firstLesson = activeCourse.modules[0]?.lessons[0];
      if (firstLesson) {
        setActiveLessonId(firstLesson.id);
        setSelectedQuizAnswer(null);
        setQuizSubmitted(false);
        setQuizCorrect(null);
      }
    } else {
      setActiveLessonId(null);
    }
  }, [activeCourseId]);

  // Handle lesson changes
  const handleSelectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setSelectedQuizAnswer(null);
    setQuizSubmitted(false);
    setQuizCorrect(null);
  };

  const activeLesson = activeCourse?.modules
    .flatMap((m) => m.lessons)
    .find((l) => l.id === activeLessonId);

  // Stats for the active course
  const getCourseProgress = (course: Course) => {
    const courseLessons = course.modules.flatMap((m) => m.lessons);
    const total = courseLessons.length;
    if (total === 0) return { percent: 0, completed: 0, total: 1 };
    
    const completed = courseLessons.filter((l) =>
      student.completedLessons.includes(l.id)
    ).length;
    
    return {
      percent: Math.round((completed / total) * 100),
      completed,
      total,
    };
  };

  const handleQuizSubmit = (quiz: NonNullable<Lesson["quiz"]>) => {
    if (selectedQuizAnswer === null) return;
    setQuizSubmitted(true);
    const correct = selectedQuizAnswer === quiz.correctAnswer;
    setQuizCorrect(correct);
    if (correct && activeLesson && !student.completedLessons.includes(activeLesson.id)) {
      // Auto complete lesson on correct quiz answer
      onToggleLesson(activeLesson.id);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {enrolledCourses.length === 0 ? (
        /* Empty student state - prompts them to buy or gives instant sample enrollment */
        <div className="vintage-paper rounded-lg retro-border-thick retro-shadow p-8 text-center max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-full bg-vintage-bg border-2 border-vintage-primary flex items-center justify-center text-2xl mx-auto shadow-sm text-vintage-primary">
            ✒
          </div>
          <div className="space-y-2">
            <h2 className="font-serif font-extrabold text-2xl text-vintage-primary">
              Matrículas d'Estudante Encontradas Vazias
            </h2>
            <p className="font-serif italic text-sm text-vintage-secondary max-w-md mx-auto leading-relaxed">
              Damos-lhe as boas-vindas ao gabinete de registro! Atualmente você não possui nenhuma oficina ativa ligada ao seu prontuário escolar acadêmico.
            </p>
          </div>

          <div className="bg-vintage-card p-5 rounded retro-border text-left space-y-4">
            <h4 className="font-serif font-bold text-xs text-vintage-primary uppercase tracking-wider text-center">
              ✦ Experimente agora gratuitamente ✦
            </h4>
            <p className="font-serif text-xs text-stone-700 text-center">
              Para testar imediatamente a área do aluno e emitir seu primeiro certificado vintage de demonstração, clique na opção abaixo para registrar-se como amostra grátis!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                onClick={() => onEnrollSample("tipografia-impressao")}
                className="bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-xs py-2 px-4 rounded cursor-pointer retro-border retro-shadow-sm flex items-center justify-center gap-1.5"
              >
                <span>Oficina de Tipografia (Amostra)</span>
                <ArrowRight size={12} />
              </button>
              <button
                onClick={() => onEnrollSample("encadernacao-restauro")}
                className="bg-vintage-secondary text-vintage-bg hover:opacity-90 font-serif font-bold text-xs py-2 px-4 rounded cursor-pointer retro-border retro-shadow-sm flex items-center justify-center gap-1.5"
              >
                <span>Oficina de Restauro (Amostra)</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          <div className="text-stone-500 font-serif text-xs italic">
            Ou navegue na guia principal **"Painel de Ofícios"** para ver detalhes históricos e realizar a simulação de pagamento de cada curso.
          </div>
        </div>
      ) : (
        /* Enrolled student classroom */
        <div className="space-y-6">
          {/* Top selection bar of user owned courses */}
          <div className="flex flex-wrap gap-2 border-b-2 border-dashed border-vintage-primary/20 pb-4">
            <label className="font-mono text-[9px] text-vintage-secondary uppercase tracking-wider block w-full mb-1">
              Escolha seu Ofício de Estudo Ativo:
            </label>
            {enrolledCourses.map((c) => {
              const { percent } = getCourseProgress(c);
              const isActive = c.id === activeCourseId;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveCourseId(c.id)}
                  className={`px-4 py-2.5 rounded font-serif font-bold text-xs tracking-wide transition-all border flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? "bg-vintage-primary text-vintage-bg border-vintage-primary retro-shadow-sm"
                      : "bg-vintage-slate hover:bg-[#eae6cc] text-vintage-primary border-vintage-border"
                  }`}
                >
                  <span>📜 {c.title}</span>
                  <span className="font-mono text-[9px] px-1.5 py-0.25 rounded bg-black/10">
                    {percent}% Concluído
                  </span>
                </button>
              );
            })}
          </div>

          {activeCourse && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left sidebar - study progress and lessons ledger */}
              <div className="lg:col-span-4 bg-vintage-card p-4 rounded retro-border-thick retro-shadow space-y-5">
                <div className="border-b border-vintage-primary/30 pb-3">
                  <h3 className="font-serif font-bold text-vintage-primary text-sm leading-tight">
                    {activeCourse.title}
                  </h3>
                  <span className="font-mono text-[9px] text-vintage-secondary block mt-1 uppercase">
                    Instrutor: {activeCourse.instructor.name}
                  </span>
                </div>

                {/* Course progress state */}
                {(() => {
                  const progress = getCourseProgress(activeCourse);
                  const is100Percent = progress.percent === 100;
                  return (
                    <div className="bg-vintage-bg p-3 rounded retro-border space-y-2">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-vintage-secondary uppercase">Seu Progresso:</span>
                        <strong className="text-vintage-primary font-bold">
                          {progress.completed} / {progress.total} aulas
                        </strong>
                      </div>
                      
                      {/* Bar graph */}
                      <div className="w-full bg-vintage-slate h-3 rounded overflow-hidden p-[2px] border border-vintage-primary/20">
                        <div 
                          className="bg-vintage-primary h-full rounded transition-all duration-300"
                          style={{ width: `${progress.percent}%` }}
                        />
                      </div>

                      {is100Percent ? (
                        /* Unlocked Ribbon Button for Automatic certificate generation */
                        <button
                          onClick={() => onGenerateCertificate(activeCourse.id)}
                          className="w-full bg-[#a35e4d] hover:bg-[#8c493a] text-white font-serif font-extrabold text-xs py-2 px-1 rounded flex items-center justify-center gap-1.5 animate-bounce retro-border-double border-orange-200 mt-3 cursor-pointer shadow"
                        >
                          <Award size={14} />
                          <span>🎖️ EMITIR MEU DIPLOMA REGISTRADO</span>
                        </button>
                      ) : (
                        <div className="bg-vintage-card/60 p-2 rounded text-center text-[10px] font-serif text-vintage-secondary italic">
                          💡 Marque todas as lições abaixo como cumpridas para liberar o botão de Emissão d'Diploma d'Aproveitamento.
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* List of modules & lessons */}
                <div className="space-y-4">
                  {activeCourse.modules.map((m) => (
                    <div key={m.id} className="space-y-1.5">
                      <h4 className="font-serif font-bold text-stone-700 text-xs tracking-wide">
                        {m.title}
                      </h4>
                      <div className="space-y-1 pl-1">
                        {m.lessons.map((lesson) => {
                          const isCurrent = lesson.id === activeLessonId;
                          const isCompleted = student.completedLessons.includes(lesson.id);
                          return (
                            <div
                              key={lesson.id}
                              className={`w-full flex items-center justify-between p-2 rounded text-left transition-all border ${
                                isCurrent
                                  ? "bg-vintage-bg border-vintage-primary font-bold"
                                  : "bg-white/40 border-vintage-border hover:bg-[#f3efd6]"
                              }`}
                            >
                              <button
                                onClick={() => handleSelectLesson(lesson.id)}
                                className="flex-1 font-serif text-xs text-vintage-primary flex items-start gap-1.5 pr-2 cursor-pointer text-left"
                              >
                                <span className="text-[10px] mt-0.5 mt-1 text-vintage-secondary">🖎</span>
                                <span className={isCompleted ? "line-through opacity-75" : ""}>
                                  {lesson.title}
                                </span>
                              </button>
                              
                              {/* Custom completion toggler */}
                              <button
                                onClick={() => onToggleLesson(lesson.id)}
                                className="text-vintage-primary hover:text-emerald-800 p-0.5 rounded cursor-pointer"
                                title={isCompleted ? "Marcar como não concluído" : "Marcar como concluído"}
                              >
                                {isCompleted ? (
                                  <div className="w-4 h-4 bg-vintage-primary text-vintage-bg flex items-center justify-center rounded text-[10px]">
                                    ✓
                                  </div>
                                ) : (
                                  <div className="w-4 h-4 border border-vintage-primary rounded bg-vintage-bg" />
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right notebook - live lesson typewriter reader and quizzes */}
              <div className="lg:col-span-8 bg-vintage-bg p-6 sm:p-8 rounded-lg retro-border-double text-stone-800 retro-shadow space-y-6 relative">
                {/* Visual Watermark pattern card */}
                <div className="absolute top-4 right-4 text-vintage-primary/5 font-serif text-[100px] leading-none pointer-events-none select-none italic font-extrabold font-serif">
                  ⚜
                </div>

                {activeLesson ? (
                  <div className="space-y-6">
                    {/* Header specs of active lesson */}
                    <div className="border-b-2 border-vintage-primary/20 pb-4">
                      <div className="flex justify-between items-center text-[10px] font-mono text-vintage-secondary uppercase tracking-wider">
                        <span>Lição Oficial de {activeCourse.category}</span>
                        <span>⏱ {activeLesson.duration} d'estudos</span>
                      </div>
                      <h2 className="font-serif font-extrabold text-xl text-vintage-primary mt-1">
                        {activeLesson.title}
                      </h2>
                    </div>

                    {/* Lesson manual text (The typewriter paper) */}
                    <div className="font-serif text-sm leading-relaxed text-stone-800 space-y-5 whitespace-pre-line bg-vintage-bg/40 p-4 border border-vintage-border rounded-xs shadow-inner">
                      {activeLesson.content}
                    </div>

                    {/* Lesson Completion bottom control */}
                    <div className="bg-vintage-card/50 p-4 rounded-xs border border-vintage-border flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div>
                        <span className="font-mono text-[9px] text-vintage-secondary uppercase block">Assinatura de Presença</span>
                        <p className="font-serif text-xs text-stone-700 mt-0.5">
                          Assinale que completou a leitura e atividades manuais desta lição.
                        </p>
                      </div>
                      <button
                        onClick={() => onToggleLesson(activeLesson.id)}
                        className={`font-serif text-xs font-bold py-2 px-5 rounded retro-border cursor-pointer flex items-center gap-2 shadow-sm transition-all ${
                          student.completedLessons.includes(activeLesson.id)
                            ? "bg-emerald-800 text-white hover:bg-emerald-900 animate-pulse"
                            : "bg-vintage-slate hover:bg-[#eae6cc] text-vintage-primary"
                        }`}
                      >
                        {student.completedLessons.includes(activeLesson.id) ? (
                          <>
                            <Check size={14} />
                            <span>✓ Lição Cumprida</span>
                          </>
                        ) : (
                          <>
                            <span>Marcar como Cumprida</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* INTERACTIVE QUIZ DEBATE SECTION */}
                    {activeLesson.quiz && (
                      <div className="bg-vintage-card p-5 rounded-md retro-border space-y-4">
                        <div className="flex items-center gap-2 border-b border-vintage-primary/20 pb-2">
                          <HelpCircle size={16} className="text-vintage-primary" />
                          <h4 className="font-serif font-bold text-vintage-primary text-xs uppercase tracking-wider">
                            Votação Escolar: Arguimento d'Ofício
                          </h4>
                        </div>

                        <p className="font-serif font-bold text-xs leading-relaxed text-slate-800">
                          {activeLesson.quiz.question}
                        </p>

                        <div className="space-y-2">
                          {activeLesson.quiz.options.map((option, index) => (
                            <button
                              key={index}
                              onClick={() => {
                                if (!quizSubmitted) setSelectedQuizAnswer(index);
                              }}
                              disabled={quizSubmitted}
                              className={`w-full p-2.5 rounded text-left font-serif text-xs border transition-all cursor-pointer flex items-start gap-2.5 ${
                                selectedQuizAnswer === index
                                  ? "bg-vintage-primary text-vintage-bg border-vintage-primary"
                                  : "bg-vintage-bg border-vintage-border hover:bg-[#f6f2d6]"
                              } disabled:opacity-90`}
                            >
                              <span className="font-mono bg-stone-200/50 text-stone-800 text-[10px] w-5 h-5 rounded flex items-center justify-center font-bold">
                                {index === 0 ? "A" : index === 1 ? "B" : "C"}
                              </span>
                              <span className="flex-1">{option}</span>
                            </button>
                          ))}
                        </div>

                        {!quizSubmitted ? (
                          <div className="text-right">
                            <button
                              onClick={() => handleQuizSubmit(activeLesson.quiz!)}
                              className="bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-xs py-2 px-5 rounded cursor-pointer retro-shadow-sm retro-border transition-transform active:translate-y-0.5"
                            >
                              Submeter Arguimento à Banca
                            </button>
                          </div>
                        ) : (
                          <div className="bg-vintage-bg p-3 rounded text-xs leading-relaxed retro-border space-y-1.5">
                            {quizCorrect ? (
                              <p className="font-semibold text-emerald-800 flex items-center gap-1.5">
                                🌟 EXCELENTE! Arguimento aceito com distinção!
                              </p>
                            ) : (
                              <p className="font-semibold text-red-800 flex items-center gap-1.5">
                                ❌ INCORRETO. O conselho refutou sua justificativa.
                              </p>
                            )}
                            <p className="font-serif italic text-stone-600">
                              {activeLesson.quiz.explanation}
                            </p>
                            
                            {!quizCorrect && (
                              <button
                                onClick={() => {
                                  setQuizSubmitted(false);
                                  setSelectedQuizAnswer(null);
                                  setQuizCorrect(null);
                                }}
                                className="mt-2 text-[10px] uppercase font-mono tracking-wider font-bold text-vintage-primary hover:underline"
                              >
                                Tentar outra resposta
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-64 flex flex-col items-center justify-center text-center space-y-2">
                    <BookOpenCheck size={48} className="text-vintage-accent-border animate-pulse" />
                    <p className="font-serif text-vintage-secondary italic text-sm">
                      Nenhuma lição ativa foi selecionada. Clique em um dos capítulos do menu lateral do caixote à esquerda para iniciar sua leitura histórica.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
