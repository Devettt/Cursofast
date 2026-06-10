import React from "react";
import { X, Printer, Download, Award, Share2, ShieldCheck, Sparkles } from "lucide-react";
import { Certificate } from "../types";

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const printAreaRef = React.useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    // Elegant custom print wrapper
    const printContent = printAreaRef.current?.innerHTML;
    const originalContent = document.body.innerHTML;

    if (printContent) {
      const win = window.open("", "_blank");
      if (win) {
        win.document.write(`
          <html>
            <head>
              <title>Diploma - ${certificate.courseTitle}</title>
              <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Courier+Prime&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;1,9..144,400&display=swap" />
              <script src="https://cdn.tailwindcss.com"></script>
              <style>
                @media print {
                  body { background: #fff; padding: 0; margin: 0; }
                  .no-print { display: none; }
                }
                body {
                  font-family: 'Fraunces', Georgia, serif;
                }
              </style>
            </head>
            <body class="bg-stone-100 p-8 flex items-center justify-center min-h-screen">
              <div class="w-[900px] bg-[#fbf8e7] border-[16px] border-double border-[#5b6245] p-12 text-center relative shadow-lg">
                ${printContent}
              </div>
            </body>
          </html>
        `);
        win.document.close();
        // Wait minor delays for font rendering
        setTimeout(() => {
          win.print();
        }, 600);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div 
        className="vintage-paper w-full max-w-4xl rounded-lg border-2 border-vintage-primary flex flex-col max-h-[95vh] overflow-hidden shadow-2xl"
        style={{ animation: "scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        {/* Modal bar */}
        <div className="bg-vintage-primary text-vintage-bg p-4 flex justify-between items-center no-print">
          <div className="flex items-center gap-2">
            <Award size={18} />
            <span className="font-serif font-bold text-xs uppercase tracking-wider">
              Secretaria Acadêmica de Artes e Ofícios • Emissão de Diploma
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-vintage-bg hover:text-vintage-slate p-1 rounded-full cursor-pointer hover:bg-vintage-secondary transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Action Header bar inside modal */}
        <div className="bg-vintage-slate p-3 border-b border-vintage-primary flex flex-col sm:flex-row justify-between items-center gap-3 no-print">
          <div className="text-center sm:text-left">
            <h4 className="font-serif font-bold text-xs text-vintage-primary">
              Seu diploma está devidamente selado e arquivado!
            </h4>
            <p className="font-mono text-[10px] text-vintage-secondary mt-0.5">
              Emitido sob o código de averbamento: {certificate.verificationCode}
            </p>
          </div>
          <div className="flex gap-2.5">
            <button
              onClick={handlePrint}
              className="bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-xs py-2 px-4 rounded border border-vintage-primary flex items-center gap-1.5 cursor-pointer shadow-sm transition-transform hover:translate-y-[0.5px]"
            >
              <Printer size={14} />
              <span>Imprimir / Salvar PDF</span>
            </button>
            <button
              onClick={() => {
                // Link is a mockup to show authenticity
              }}
              className="bg-vintage-card text-vintage-primary hover:bg-vintage-slate font-serif font-bold text-xs py-2 px-4 rounded border border-vintage-primary flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Share2 size={14} />
              <span>Copiar Autenticidade</span>
            </button>
          </div>
        </div>

        {/* Certificate paper (Print Area) */}
        <div className="p-4 sm:p-8 overflow-auto flex-1 bg-stone-100 flex justify-center">
          <div 
            ref={printAreaRef}
            className="w-[850px] min-w-[800px] h-[580px] bg-vintage-bg border-[14px] border-double border-vintage-primary p-10 flex flex-col justify-between text-center relative shadow-md select-none select-text-for-printing"
          >
            {/* Victorian / Baroque floral borders at four corners (pure Tailwind icons/styles) */}
            <div className="absolute top-3 left-4 font-serif text-vintage-primary text-lg">⚜</div>
            <div className="absolute top-3 right-4 font-serif text-vintage-primary text-lg">⚜</div>
            <div className="absolute bottom-3 left-4 font-serif text-vintage-primary text-lg">⚜</div>
            <div className="absolute bottom-3 right-4 font-serif text-vintage-primary text-lg">⚜</div>

            {/* Inner background watermarks */}
            <div className="absolute inset-0 bg-[radial-gradient(var(--color-vintage-primary)_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

            {/* Title / Crest */}
            <div className="space-y-1 relative z-10">
              <span className="font-mono text-[9px] uppercase tracking-[4px] text-vintage-primary font-bold block">
                REPÚBLICA DOS ESTADOS UNIDOS DO BRASIL
              </span>
              <h2 className="font-serif font-extrabold text-2xl text-vintage-primary tracking-wide uppercase drop-shadow-xs">
                Chancelaria de Ofícios d'Antigamente
              </h2>
              <div className="w-1/3 h-0.5 bg-vintage-primary mx-auto opacity-40 mt-1 line-decoration" />
              <div className="font-serif italic text-vintage-secondary text-xs mt-1 block">
                Fundada sob os auspícios das Belas Artes e do Trabalho Manual Zangado
              </div>
            </div>

            {/* Main content body */}
            <div className="my-4 space-y-4 relative z-10">
              <span className="font-serif font-bold text-stone-700 italic text-[15px] block">
                Certificamos para fins de honra e mérito, que o(a) ilustre discente
              </span>

              {/* Recipient's Name (Calligraphic-like) */}
              <h1 className="font-serif font-bold text-3xl text-emerald-950 italic border-b border-dashed border-vintage-primary/40 py-2.5 max-w-lg mx-auto font-bold tracking-wide">
                {certificate.studentName}
              </h1>

              {/* Course Title and Statement */}
              <div className="text-stone-700 font-serif text-sm px-6 leading-relaxed max-w-xl mx-auto">
                concluiu com aproveitamento intelectual impecável e perícia tátil exemplar a instrução prática continuada na oficina de{" "}
                <strong className="font-serif italic text-base text-vintage-primary block mt-1.5 font-bold uppercase tracking-wide">
                  {certificate.courseTitle}
                </strong>
              </div>

              {/* Workload and hours details */}
              <span className="font-mono text-[10px] text-vintage-secondary bg-vintage-card/40 px-3 py-1 rounded inline-block uppercase tracking-wider">
                Carga Horária Efetiva: {certificate.workload} Horas Acadêmicas • Registro: Nº {certificate.id}
              </span>
            </div>

            {/* Signatures & Seal floor */}
            <div className="grid grid-cols-3 items-end pt-4 border-t border-vintage-primary/20 relative z-10 gap-2">
              {/* Left Signatures */}
              <div className="flex flex-col items-center">
                <div className="font-serif italic text-vintage-primary text-xs border-b border-vintage-primary/30 w-36 pb-1">
                  Lourenço Guttemberg
                </div>
                <span className="font-mono text-[8px] text-vintage-secondary uppercase mt-1">
                  Mestre Instrutor d'Ofício
                </span>
              </div>

              {/* Center Seal */}
              <div className="flex justify-center relative">
                {/* Red Wax Seal */}
                <div className="w-20 h-20 rounded-full bg-[#8c1d1d] text-vintage-bg flex flex-col items-center justify-center border-4 border-double border-[#ffc375]/30 rotate-6 shadow-md cursor-help hover:rotate-12 transition-transform duration-300">
                  <div className="border border-dashed border-vintage-bg/30 rounded-full p-0.5 flex flex-col items-center justify-center w-[90%] h-[90%] font-serif">
                    <span className="text-[7px] leading-none tracking-widest font-bold">CHANCELARIA</span>
                    <span className="text-[12px] leading-none my-0.5">⚜</span>
                    <span className="text-[7px] leading-none font-bold uppercase">100% OFICIAL</span>
                  </div>
                </div>
              </div>

              {/* Right Signatures */}
              <div className="flex flex-col items-center">
                <div className="font-serif italic text-vintage-primary text-xs border-b border-vintage-primary/30 w-36 pb-1">
                  Clara Velasco
                </div>
                <span className="font-mono text-[8px] text-vintage-secondary uppercase mt-1">
                  Secretária de Registro Geral
                </span>
              </div>
            </div>

            {/* Veracity footer */}
            <div className="flex justify-between items-center text-[8px] font-mono text-vintage-secondary border-t border-vintage-primary/10 pt-1 relative z-10">
              <span>AVERBADO ACADEMICAMENTE EM {certificate.issueDate}</span>
              <span>CONFIRMAÇÃO EM CURSOS.VINTAGE/VERIFICAR</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
