import React from "react";
import { X, Check, CreditCard, Receipt, QrCode, ArrowRight, Loader2, Sparkles, ShieldCheck } from "lucide-react";
import { Course, Student } from "../types";

interface CheckoutModalProps {
  course: Course;
  student: Student;
  onClose: () => void;
  onPaymentSuccess: (courseId: string) => void;
}

export default function CheckoutModal({
  course,
  student,
  onClose,
  onPaymentSuccess,
}: CheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = React.useState<"pix" | "boleto" | "card">("pix");
  const [processing, setProcessing] = React.useState(false);
  const [step, setStep] = React.useState<"intro" | "payment" | "success">("intro");

  // Form states for retro Card
  const [cardNumber, setCardNumber] = React.useState("");
  const [cardName, setCardName] = React.useState(student.name);
  const [cardExpiry, setCardExpiry] = React.useState("");
  const [cardCvv, setCardCvv] = React.useState("");
  const [errors, setErrors] = React.useState<string | null>(null);

  // QR Code or Boleto generated values
  const mockPixKey = "cursos.vintage.oficios.antigos.pix.key";
  const mockBarcode = "00190.00009 02345.192807 00000.000012 9 987600000" + Math.floor(course.price * 100);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors(null);

    if (cardNumber.length < 15) {
      setErrors("Por favor, preencha um número de cartão válido.");
      return;
    }
    if (!cardName.trim()) {
      setErrors("Por favor, preencha o nome do titular.");
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
      setErrors("A validade deve estar no formato MM/AA.");
      return;
    }
    if (cardCvv.length < 3) {
      setErrors("O código CVV deve ter pelo menos 3 dígitos.");
      return;
    }

    processPayment();
  };

  const processPayment = () => {
    setProcessing(true);
    setErrors(null);
    
    // Simulate telégrafo/server verification lag (1.8 seconds)
    setTimeout(() => {
      setProcessing(false);
      setStep("success");
      onPaymentSuccess(course.id);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div 
        className="vintage-paper w-full max-w-2xl rounded-lg retro-border-thick retro-shadow-lg flex flex-col max-h-[90vh] overflow-hidden"
        style={{ animation: "scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        {/* Header decoration */}
        <div className="bg-vintage-primary text-vintage-bg p-4 flex justify-between items-center border-b-2 border-vintage-primary">
          <div className="flex items-center gap-2">
            <span className="text-lg">📜</span>
            <span className="font-serif font-bold text-sm tracking-wide uppercase">
              Guia d'Inscrição & Faturamento d'Ofício
            </span>
          </div>
          <button 
            onClick={onClose}
            className="text-vintage-bg hover:text-vintage-slate p-1 rounded-full hover:bg-vintage-secondary transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal body Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === "intro" && (
            <div className="space-y-5">
              <div className="border-b-2 border-dashed border-vintage-border pb-4">
                <span className="font-mono text-[10px] text-vintage-secondary uppercase tracking-wider block">
                  Matrícula Selecionada
                </span>
                <h2 className="font-serif font-extrabold text-2xl text-vintage-primary mt-1">
                  {course.title}
                </h2>
                <p className="font-serif italic text-sm text-vintage-secondary mt-1.5 leading-relaxed">
                  {course.description}
                </p>
              </div>

              {/* Course details bullet cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5">
                <div className="bg-vintage-card p-3 rounded retro-border retro-shadow-sm text-center">
                  <span className="font-serif font-bold text-vintage-primary text-lg block">⏳ {course.duration}h</span>
                  <span className="font-mono text-[9px] text-vintage-secondary uppercase">Carga Horária</span>
                </div>
                <div className="bg-vintage-card p-3 rounded retro-border retro-shadow-sm text-center">
                  <span className="font-serif font-bold text-vintage-primary text-lg block">🏷️ {course.category}</span>
                  <span className="font-mono text-[9px] text-vintage-secondary uppercase">Especialidade</span>
                </div>
                <div className="bg-vintage-card p-3 rounded retro-border retro-shadow-sm text-center">
                  <span className="font-serif font-bold text-vintage-primary text-lg block">🎖️ {course.difficulty}</span>
                  <span className="font-mono text-[9px] text-vintage-secondary uppercase">Grau d'Estudo</span>
                </div>
              </div>

              {/* What is included ledger list */}
              <div className="bg-vintage-bg p-4 rounded border border-vintage-primary/30">
                <h4 className="font-serif font-bold text-xs text-vintage-primary uppercase tracking-wider mb-2.5">
                  ✓ Garantias inclusas nesta inscrição:
                </h4>
                <ul className="text-xs font-serif text-vintage-secondary space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-vintage-primary">✦</span>
                    <div>Acesso vitalício ao Gabinete de Estudos com lições históricas guiadas por mestres.</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-vintage-primary">✦</span>
                    <div>Geração imediata do **Diploma Registrado** com selos imperiais virtuais após término das aulas.</div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-vintage-primary">✦</span>
                    <div>Isenção tributária retroativa simulada de 1928 sobre manuais de artes.</div>
                  </li>
                </ul>
              </div>

              {/* Value and Proceed Trigger */}
              <div className="flex flex-col sm:flex-row justify-between items-center bg-vintage-slate p-4 rounded retro-border gap-4 mt-6">
                <div>
                  <span className="font-mono text-[10px] text-vintage-secondary uppercase block">Preço d'Arremate</span>
                  <span className="font-serif text-3xl font-extrabold text-vintage-primary">
                    R$ {course.price.toFixed(2).replace(".", ",")}
                  </span>
                </div>
                <button
                  onClick={() => setStep("payment")}
                  className="w-full sm:w-auto bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-sm py-2.5 px-6 rounded retro-border retro-shadow flex items-center justify-center gap-2 cursor-pointer transition-all hover:translate-y-0.5"
                >
                  <span>Prosseguir para o Faturamento</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === "payment" && (
            <div className="space-y-6">
              {/* Payment selection tabs */}
              <div className="grid grid-cols-3 border-2 border-vintage-primary rounded-md overflow-hidden bg-vintage-slate text-center">
                <button
                  onClick={() => { setPaymentMethod("pix"); setErrors(null); }}
                  className={`py-3 flex flex-col items-center justify-center gap-1 font-serif text-xs font-bold cursor-pointer transition-colors ${
                    paymentMethod === "pix"
                      ? "bg-vintage-primary text-vintage-bg"
                      : "text-vintage-primary hover:bg-[#eae6cc]"
                  }`}
                >
                  <QrCode size={18} />
                  <span>Pix Clássico</span>
                </button>
                <button
                  onClick={() => { setPaymentMethod("boleto"); setErrors(null); }}
                  className={`py-3 flex flex-col items-center justify-center gap-1 font-serif text-xs font-bold cursor-pointer transition-colors ${
                    paymentMethod === "boleto"
                      ? "bg-vintage-primary text-vintage-bg"
                      : "text-vintage-primary hover:bg-[#eae6cc]"
                  }`}
                >
                  <Receipt size={18} />
                  <span>Boleto Antigo</span>
                </button>
                <button
                  onClick={() => { setPaymentMethod("card"); setErrors(null); }}
                  className={`py-3 flex flex-col items-center justify-center gap-1 font-serif text-xs font-bold cursor-pointer transition-colors ${
                    paymentMethod === "card"
                      ? "bg-vintage-primary text-vintage-bg"
                      : "text-vintage-primary hover:bg-[#eae6cc]"
                  }`}
                >
                  <CreditCard size={18} />
                  <span>Cartão d'Época</span>
                </button>
              </div>

              {/* Error log */}
              {errors && (
                <div className="bg-[#f2dede] text-[#a94442] p-3 rounded retro-border border-red-400 font-serif text-xs">
                  ⚠️ {errors}
                </div>
              )}

              {/* PIX SCREEN */}
              {paymentMethod === "pix" && (
                <div className="flex flex-col items-center text-center space-y-4">
                  <p className="font-serif text-xs text-vintage-secondary max-w-md">
                    Escaneie o código vintage gerado pelas nossas matrizes analógicas. O Pix é compensado em instantes por telégrafo postal de alta velocidade.
                  </p>

                  {/* Engraved style QR Code Frame */}
                  <div className="p-4 bg-vintage-bg rounded retro-border-double flex flex-col items-center justify-center shadow-md">
                    {/* Simulated elegant woodblock retro styled QR */}
                    <div className="w-40 h-40 border-2 border-stone-800 bg-white p-2 relative flex flex-col justify-between">
                      {/* Generates structured matrix layout inside for retro block style */}
                      <div className="grid grid-cols-4 gap-1.5 w-full h-full opacity-90">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <div 
                            key={i} 
                            className={`rounded-xs ${
                              (i * 7 + 12) % 3 === 0 || i === 0 || i === 3 || i === 12 || i === 15
                                ? "bg-stone-800" 
                                : "bg-stone-200"
                            }`}
                          />
                        ))}
                      </div>
                      {/* Super cute retro wax stamp in the center */}
                      <div className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-red-800 border-2 border-stone-800 flex items-center justify-center text-red-100 font-serif font-bold text-[8px] rotate-12 shadow">
                        Aprov.
                      </div>
                    </div>
                    <span className="font-mono text-[9px] text-vintage-secondary mt-2 block tracking-widest uppercase">
                      ID PIX d'Arremate #9283-A
                    </span>
                  </div>

                  {/* Pix Copy and Paste Details */}
                  <div className="w-full max-w-sm space-y-2">
                    <label className="font-mono text-[10px] text-vintage-secondary uppercase block text-left">
                      Chave d'Cobrança Copa-Pix:
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        value={mockPixKey}
                        className="font-mono text-xs p-2 bg-vintage-slate border border-vintage-primary rounded focus:outline-none flex-1 text-stone-700 select-all"
                      />
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(mockPixKey);
                          // Removed window.alert to comply with iframe restrictions
                        }}
                        className="bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif text-xs py-2 px-3 rounded sm:px-4 cursor-pointer border border-vintage-primary"
                      >
                        Copiar
                      </button>
                    </div>
                  </div>

                  {/* Simulate Pix Trigger */}
                  <div className="pt-4 border-t border-vintage-border w-full flex flex-col items-center">
                    <button
                      onClick={processPayment}
                      disabled={processing}
                      className="bg-emerald-800 hover:bg-emerald-900 text-vintage-bg font-serif font-bold text-sm tracking-wide py-2.5 px-8 rounded retro-border retro-shadow flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {processing ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Consultando telégrafo bancário...</span>
                        </>
                      ) : (
                        <>
                          <span>Disparar Confirmação do Pix</span>
                        </>
                      )}
                    </button>
                    <span className="font-mono text-[9px] text-emerald-800 mt-2 italic animate-pulse">
                      ● Canal d'escuta automática de Pix ativo
                    </span>
                  </div>
                </div>
              )}

              {/* BOLETO SCREEN */}
              {paymentMethod === "boleto" && (
                <div className="space-y-4">
                  <p className="font-serif text-xs text-vintage-secondary text-center max-w-md mx-auto">
                    Nossos boletos são desenhados de forma rústica por tipos da era da tipografia mecânica. Vence ao portador em até 10 dias de folga.
                  </p>

                  <div className="bg-vintage-card p-4 rounded border-2 border-stone-800 text-stone-800 font-mono text-[10px] space-y-4 shadow-sm relative overflow-hidden">
                    {/* Retro Stamp */}
                    <div className="absolute top-4 right-4 text-orange-950/20 border-4 border-orange-950/20 rounded-lg p-2 font-serif font-extrabold text-lg select-none uppercase tracking-widest rotate-12">
                      REGISTRADO
                    </div>

                    <div className="flex justify-between border-b border-stone-800 pb-1.5">
                      <div>
                        <span className="font-bold block uppercase text-[11px] text-vintage-primary">Oficinas Reunidas d'Antigamente S/A</span>
                        <span>Av. Central, № 1928 - Rio de Janeiro, Brasil</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold block uppercase">Recibo do Sacado</span>
                        <span>No. Doc: 002931</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-b border-stone-800 pb-1.5">
                      <div>
                        <span className="block font-bold">Faturado a:</span>
                        <span className="font-serif text-stone-700">{student.name}</span>
                        <span className="block mt-0.5 font-sans leading-none">{student.email}</span>
                      </div>
                      <div className="text-right">
                        <span className="block font-bold">Valor do Ofício:</span>
                        <span className="font-serif text-sm font-bold">R$ {course.price.toFixed(2).replace(".", ",")}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="block font-bold">Barra de Codificação em Tipo-Linotípico:</span>
                      
                      {/* Barcode representation */}
                      <div className="bg-stone-900 text-stone-100 p-2 text-center rounded tracking-[3.5px] font-mono text-xs select-all">
                        ||||||||| | ||| || ||| | ||||| | ||| |||||| | ||| | |||
                      </div>
                      <span className="block text-[8px] text-stone-600 font-mono text-center select-all">
                        {mockBarcode}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-vintage-border flex flex-col items-center">
                    <button
                      onClick={processPayment}
                      disabled={processing}
                      className="bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-sm py-2.5 px-8 rounded retro-border retro-shadow flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {processing ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Autenticando chancela física...</span>
                        </>
                      ) : (
                        <>
                          <Check size={16} />
                          <span>Simular Liquidação do Boleto</span>
                        </>
                      )}
                    </button>
                    <span className="font-mono text-[9px] text-vintage-secondary mt-2 block">
                      A compensação simula uma assinatura cartorial autorizada.
                    </span>
                  </div>
                </div>
              )}

              {/* CARD SCREEN */}
              {paymentMethod === "card" && (
                <form onSubmit={handleCardSubmit} className="space-y-4">
                  <p className="font-serif text-xs text-vintage-secondary text-center max-w-sm mx-auto">
                    Insira as chaves gravadas no seu cartão metálico de cooperados de ofícios.
                  </p>

                  <div className="bg-vintage-card border-2 border-vintage-primary p-5 rounded-lg retro-shadow space-y-4 relative overflow-hidden">
                    {/* Metal plate decoration */}
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-vintage-primary/5 rounded-full pointer-events-none" />
                    
                    <div className="flex justify-between items-center pb-2 border-b border-vintage-primary/20">
                      <span className="font-serif font-bold italic text-vintage-primary text-xs">REDE COOPERATIVA NACIONAL</span>
                      <CreditCard size={20} className="text-vintage-primary" />
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="font-mono text-[9px] text-vintage-secondary uppercase block mb-1">
                          Número Embossado do Cartão (16 dígs)
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="0000 0000 0000 0000"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          maxLength={19}
                          className="w-full font-mono text-xs p-2 bg-vintage-bg border border-vintage-primary rounded focus:outline-none text-stone-800 placeholder-stone-400"
                        />
                      </div>

                      <div>
                        <label className="font-mono text-[9px] text-vintage-secondary uppercase block mb-1">
                          Nome do Titular (conforme gravado)
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Manoel d'Oliveira"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          className="w-full font-serif text-xs p-2 bg-vintage-bg border border-vintage-primary rounded focus:outline-none text-stone-800 placeholder-stone-400"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="font-mono text-[9px] text-vintage-secondary uppercase block mb-1">
                            Validade (MM/AA)
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="12/32"
                            value={cardExpiry}
                            onChange={(e) => {
                              const v = e.target.value.replace(/[^0-9/]/g, "");
                              setCardExpiry(v);
                            }}
                            maxLength={5}
                            className="w-full font-mono text-xs p-2 bg-vintage-bg border border-vintage-primary rounded focus:outline-none text-stone-800 text-center"
                          />
                        </div>
                        <div>
                          <label className="font-mono text-[9px] text-vintage-secondary uppercase block mb-1">
                            Código d'Segurança (CVV)
                          </label>
                          <input
                            type="password"
                            required
                            placeholder="***"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ""))}
                            maxLength={4}
                            className="w-full font-mono text-xs p-2 bg-vintage-bg border border-vintage-primary rounded focus:outline-none text-stone-800 text-center"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col items-center">
                    <button
                      type="submit"
                      disabled={processing}
                      className="w-full bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-sm py-2.5 px-8 rounded retro-border retro-shadow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-transform active:scale-95"
                    >
                      {processing ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Verificando bobina magnética...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck size={16} />
                          <span>Pagar R$ {course.price.toFixed(2).replace(".", ",")}</span>
                        </>
                      )}
                    </button>
                    <span className="font-mono text-[8px] text-vintage-secondary mt-2 text-center block">
                      🛡️ Transação criptografada em bobinas virtuais de bronze.
                    </span>
                  </div>
                </form>
              )}
            </div>
          )}

          {step === "success" && (
            <div className="text-center p-6 space-y-6 flex flex-col items-center">
              {/* Grand Wax stamp / Approved style seal */}
              <div 
                className="w-20 h-20 rounded-full bg-red-800 text-vintage-bg font-serif font-bold border-4 border-double border-orange-200 flex flex-col items-center justify-center rotate-12 retro-shadow-sm mb-2"
                style={{ animation: "bounce 0.8s ease-out 1" }}
              >
                <Check size={32} />
                <span className="text-[10px] leading-tight font-sans tracking-wide uppercase font-bold">PAGO</span>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-serif font-bold text-2xl text-vintage-primary">
                  Transação Concluída com Sucesso!
                </h3>
                <p className="font-serif italic text-sm text-vintage-secondary max-w-md mx-auto">
                  Sua inscrição na oficina **{course.title}** foi autenticada pelo escrivão financeiro. As lições já se encontram arquivadas e disponíveis em seu Gabinete de Estudos!
                </p>
                <div className="font-mono text-[10px] text-stone-500 bg-vintage-card py-1 px-3.5 rounded border border-vintage-primary/20 inline-block">
                  CÓDIGO DE MATRÍCULA NOVO: #REG-1928-{Math.floor(Math.random() * 89999 + 10000)}
                </div>
              </div>

              {/* Action trigger -> close and watch */}
              <button
                onClick={onClose}
                className="bg-vintage-primary text-vintage-bg hover:bg-vintage-secondary font-serif font-bold text-sm py-2.5 px-8 rounded retro-border retro-shadow flex items-center gap-2 cursor-pointer mt-4"
              >
                <span>Entrar no Gabinete de Estudos</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
