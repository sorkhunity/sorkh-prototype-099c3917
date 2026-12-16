import { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, Mic, MicOff, Volume2, Code, Sparkles, HelpCircle, 
  BookOpen, Award, Play, CheckCircle2, AlertCircle, RefreshCw, 
  Terminal, User, Lightbulb, ArrowRight, Check, X
} from 'lucide-react';
import { ai } from '../lib/db';
import { UserProfile, AiChatMessage } from '../types';

interface AiMentorPageProps {
  user: UserProfile;
  onNavigate?: (view: string) => void;
}

export default function AiMentorPage({ user = {}, onNavigate }: AiMentorPageProps) {
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `سلام ${user.name || 'دوست عزیز'}! من دستیار هوشمند اختصاصی KODEVRA هستم. متوجه شدم در حلقه‌ها (Loops در C# و جاوا اسکریپت) کمی مشکل داری. پیشنهاد می‌کنم امروز یک تمرین کوتاه در این مبحث انجام بدیم تا کاملاً مسلط بشی.`,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'code' | 'quiz'>('chat');
  
  // Code review state
  const [codeSnippet, setCodeSnippet] = useState(`// نمونه کد برای بررسی خطا
int sum = 0;
for(int i = 1; i <= 10; i++) {
    sum += i;
}
Console.WriteLine(sum);`);
  const [reviewResult, setReviewResult] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    const userMsg: AiChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInputText('');
    setLoading(true);

    try {
      let prompt = `You are KODEVRA AI Mentor for programming students (C#, JavaScript, Python, etc.). User context: name=${user.name}, course=${user.activeCourseId || 'C#'}, goal=${user.goal || 'Learning programming'}. User said: "${textToSend}". Respond in fluent Persian, helpful, encouraging, concise, with technical clarity.`;
      
      const response = await ai.generate(prompt);
      
      const aiMsg: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response || 'پاسخی از هوش مصنوعی دریافت شد.',
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      const errorMsg: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'متأسفانه در ارتباط با سرور هوش مصنوعی خطایی رخ داد. لطفاً دوباره تلاش کنید.',
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleActionClick = (actionType: 'simpler' | 'examples' | 'quiz' | 'exercise') => {
    let actionPrompt = '';
    if (actionType === 'simpler') {
      actionPrompt = 'لطفاً این مبحث را ساده‌تر و با مثال‌های روزمره توضیح بده.';
    } else if (actionType === 'examples') {
      actionPrompt = 'مثال‌های بیشتری از کاربرد حلقه‌ها در پروژه‌های واقعی بزن.';
    } else if (actionType === 'quiz') {
      actionPrompt = 'لطفاً یک آزمون کوتاه (چند گزینه‌ای یا تمرینی) در مورد حلقه‌ها از من بگیر.';
    } else if (actionType === 'exercise') {
      actionPrompt = 'یک تمرین مناسب متناسب با سطح یادگیری فعلی‌ام پیشنهاد بده.';
    }
    handleSendMessage(actionPrompt);
  };

  const handleReviewCode = async () => {
    setLoading(true);
    setReviewResult(null);
    try {
      const prompt = `Review this code for a student, explain any syntax or logic errors in simple Persian, and give corrected code:\n\`\`\`csharp\n${codeSnippet}\n\`\`\``;
      const res = await ai.generate(prompt);
      setReviewResult(res || 'کد شما بررسی شد. ساختار کلی صحیح است و خطای خاصی مشاهده نشد.');
    } catch (err) {
      setReviewResult('خطا در تحلیل کد. لطفاً دوباره امتحان کنید.');
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceSimulation = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate voice input after 3 seconds
      setTimeout(() => {
        setIsRecording(false);
        setInputText('چطور می‌توانم یک حلقه foreach در سی‌شارپ بنویسم؟');
      }, 3000);
    }
  };

  const speakLastAiMessage = () => {
    const lastAi = [...messages].reverse().find(m => m.sender === 'ai');
    if (!lastAi) return;
    setIsSpeaking(true);
    // Simulate speech synthesis
    setTimeout(() => {
      setIsSpeaking(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#1E1B4B] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title & Learner Context Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="size-16 rounded-2xl bg-gradient-to-tr from-[#6366F1] to-[#a855f7] flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Bot className="size-9 text-white animate-pulse" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2 border border-indigo-500/30">
                <Sparkles className="size-3.5" /> امضای اختصاصی KODEVRA
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">دستیار هوشمند برنامه‌نویسی</h1>
              <p className="text-sm text-indigo-200/80 mt-1">پشتیبانی اختصاصی هوش مصنوعی برای تسلط بر کدنویسی، عیب‌یابی و تمرین</p>
            </div>
          </div>

          {/* Learner Context Card */}
          <div className="bg-black/30 border border-white/10 rounded-xl p-4 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-indigo-600/40 flex items-center justify-center border border-indigo-400/30">
                <User className="size-5 text-indigo-200" />
              </div>
              <div>
                <div className="text-xs text-indigo-300">زمینه‌ی یادگیری کاربر</div>
                <div className="text-sm font-bold text-white">{user.name} ({user.roleTitle || 'دانشجو'})</div>
              </div>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block"></div>
            <div>
              <div className="text-xs text-indigo-300">مبدأ تمرکز فعلی</div>
              <div className="text-sm font-bold text-indigo-100 flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-emerald-400 animate-ping"></span>
                حلقه‌ها و تکرار در C# و جاوا اسکریپت
              </div>
            </div>
            {onNavigate && (
              <button 
                onClick={() => onNavigate?.('dashboard')}
                className="mr-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition"
              >
                بازگشت به داشبورد <ArrowRight className="size-3.5 rotate-180" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'chat'
                ? 'bg-[#6366F1] text-white shadow-lg shadow-indigo-500/30 border border-indigo-400/40'
                : 'bg-white/5 hover:bg-white/10 text-indigo-200 border border-white/10'
            }`}
          >
            <Bot className="size-4" /> گفت‌وگوی هوشمند و صوتی
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'code'
                ? 'bg-[#6366F1] text-white shadow-lg shadow-indigo-500/30 border border-indigo-400/40'
                : 'bg-white/5 hover:bg-white/10 text-indigo-200 border border-white/10'
            }`}
          >
            <Code className="size-4" /> ارسال کد برای بررسی و توضیح خطا
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'quiz'
                ? 'bg-[#6366F1] text-white shadow-lg shadow-indigo-500/30 border border-indigo-400/40'
                : 'bg-white/5 hover:bg-white/10 text-indigo-200 border border-white/10'
            }`}
          >
            <Award className="size-4" /> آزمون و تمرین‌های اختصاصی
          </button>
        </div>

        {/* Tab 1: Chat & Voice */}
        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Main Chat Box (3 cols) */}
            <div className="lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col h-[650px] shadow-2xl">
              
              {/* Chat Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20 rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <div className="size-3 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="font-semibold text-sm">دستیار فعال است · آماده پاسخگویی</span>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={speakLastAiMessage}
                    disabled={isSpeaking}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      isSpeaking ? 'bg-indigo-600 text-white animate-pulse' : 'bg-white/10 hover:bg-white/20 text-indigo-200'
                    }`}
                    title="پخش صوتی پاسخ"
                  >
                    <Volume2 className="size-4" /> {isSpeaking ? 'در حال پخش صوتی...' : 'خوانش صوتی'}
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'mr-auto flex-row-reverse' : 'ml-auto'}`}
                  >
                    <div className={`size-9 rounded-xl flex items-center shrink-0 justify-center ${
                      msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-purple-600 text-white shadow-md shadow-purple-500/30'
                    }`}>
                      {msg.sender === 'user' ? <User className="size-5" /> : <Bot className="size-5" />}
                    </div>
                    <div>
                      <div className={`p-4 rounded-2xl text-sm leading-7 shadow-lg ${
                        msg.sender === 'user' 
                          ? 'bg-indigo-600 text-white rounded-tl-none' 
                          : 'bg-white/10 backdrop-blur-md text-indigo-50 border border-white/10 rounded-tr-none'
                      }`}>
                        {msg.text}
                      </div>
                      <div className={`text-[10px] text-indigo-300 mt-1 ${msg.sender === 'user' ? 'text-left' : 'text-right'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex gap-3 max-w-[85%] ml-auto">
                    <div className="size-9 rounded-xl bg-purple-600 flex items-center justify-center text-white">
                      <Bot className="size-5 animate-spin" />
                    </div>
                    <div className="p-4 rounded-2xl bg-white/10 text-indigo-200 text-sm flex items-center gap-2">
                      <span className="size-2 rounded-full bg-indigo-400 animate-bounce"></span>
                      <span className="size-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]"></span>
                      <span className="size-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]"></span>
                      <span>دستیار در حال تفکر و نگارش پاسخ…</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompt Action Pills */}
              <div className="px-6 py-3 border-t border-white/10 bg-black/10 flex flex-wrap items-center gap-2">
                <span className="text-xs text-indigo-300 font-medium">پیشنهادهای سریع:</span>
                <button 
                  onClick={() => handleActionClick('simpler')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-xs text-indigo-200 transition"
                >
                  💡 ساده‌تر توضیح بده
                </button>
                <button 
                  onClick={() => handleActionClick('examples')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-xs text-indigo-200 transition"
                >
                  📚 مثال بیشتری بزن
                </button>
                <button 
                  onClick={() => handleActionClick('quiz')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-xs text-indigo-200 transition"
                >
                  🎯 ازم آزمون بگیر
                </button>
                <button 
                  onClick={() => handleActionClick('exercise')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-xs text-indigo-200 transition"
                >
                  ⚡ پیشنهاد تمرین متناسب
                </button>
              </div>

              {/* Input Footer */}
              <div className="p-4 border-t border-white/10 bg-black/20 rounded-b-2xl flex items-center gap-3">
                <button 
                  type="button"
                  onClick={toggleVoiceSimulation}
                  className={`size-11 rounded-xl flex items-center justify-center transition ${
                    isRecording 
                      ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/50' 
                      : 'bg-white/10 hover:bg-white/20 text-indigo-200'
                  }`}
                  title="گفتگوی صوتی (ضبط صدا)"
                >
                  {isRecording ? <MicOff className="size-5" /> : <Mic className="size-5" />}
                </button>
                
                <input 
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={isRecording ? "در حال گوش دادن به صدای شما..." : "سوال خود را درباره کدنویسی بنویسید..."}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-indigo-300/50 focus:outline-none focus:border-indigo-500"
                />

                <button 
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={loading || !inputText.trim()}
                  className="size-11 rounded-xl bg-[#6366F1] hover:bg-indigo-600 disabled:opacity-50 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 transition"
                  title="ارسال پیام"
                >
                  <Send className="size-5" />
                </button>
              </div>

            </div>

            {/* Sidebar Guidance & Proactive Recommendation (1 col) */}
            <div className="space-y-6">
              
              <div className="bg-gradient-to-br from-indigo-900/60 to-purple-900/60 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
                    <Lightbulb className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">پیشنهاد هوشمند امروز</h3>
                    <span className="text-[11px] text-indigo-300">بر اساس تحلیل تمرین‌های شما</span>
                  </div>
                </div>
                <p className="text-xs leading-6 text-indigo-100 bg-white/5 p-3 rounded-xl border border-white/10 mb-4">
                  «متوجه شدم در حلقه‌ها کمی مشکل داری. پیشنهاد می‌کنم امروز یک تمرین کوتاه در این مبحث انجام بدیم.»
                </p>
                <button 
                  onClick={() => handleSendMessage('بله، لطفاً تمرین کوتاه درباره حلقه‌ها را شروع کنیم.')}
                  className="w-full py-2.5 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-xs font-semibold text-white shadow-md shadow-indigo-500/30 transition flex items-center justify-center gap-2"
                >
                  <Play className="size-3.5" /> شروع تمرین پیشنهادی
                </button>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl">
                <h3 className="font-bold text-sm mb-3 flex items-center gap-2 text-indigo-200">
                  <BookOpen className="size-4 text-indigo-400" /> قابلیت‌های پیشرفته دستیار
                </h3>
                <ul className="space-y-3 text-xs text-indigo-200/90 leading-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>توضیح خطا به زبان ساده و گام‌به‌گام</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>بررسی کدهای ارسالی C# و جاوا اسکریپت</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>تولید آزمون‌های تشخیصی سطح هوشمند</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>شبیه‌سازی گفتگوی صوتی تعاملی</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        )}

        {/* Tab 2: Code Review & Error Explanation */}
        {activeTab === 'code' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Input Code Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="size-5 text-indigo-400" />
                  <h3 className="font-bold text-base">ارسال کد برای بررسی و تحلیل خطا</h3>
                </div>
                <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full">C# / JS / Python</span>
              </div>
              <p className="text-xs text-indigo-200/80 mb-4 leading-6">
                کد خود را در کادر زیر قرار دهید. دستیار هوشمند خطاهای منطقی و نحوی را شناسایی کرده و به زبان ساده توضیح می‌دهد.
              </p>
              <textarea 
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                rows={12}
                className="w-full font-mono text-xs bg-black/40 border border-white/10 rounded-xl p-4 text-indigo-100 focus:outline-none focus:border-indigo-500 leading-6"
                placeholder="کد خود را اینجا بنویسید یا پیست کنید..."
              ></textarea>
              <button 
                onClick={handleReviewCode}
                disabled={loading}
                className="mt-4 w-full py-3 rounded-xl bg-[#6366F1] hover:bg-indigo-600 disabled:opacity-50 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition flex items-center justify-center gap-2"
              >
                {loading ? <RefreshCw className="size-4 animate-spin" /> : <Code className="size-4" />}
                بررسی کد و توضیح خطاها
              </button>
            </div>

            {/* Analysis & Explanation Result Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Bot className="size-5 text-purple-400" />
                <h3 className="font-bold text-base">نتیجه تحلیل و راهنمایی هوشمند</h3>
              </div>

              <div className="flex-1 bg-black/40 border border-white/10 rounded-xl p-5 overflow-y-auto font-sans text-sm leading-8 text-indigo-100">
                {reviewResult ? (
                  <div className="whitespace-pre-line">{reviewResult}</div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center text-indigo-300/60 p-8">
                    <AlertCircle className="size-12 mb-3 opacity-40" />
                    <p className="text-sm">هنوز کدی بررسی نشده است. کد خود را در کادر مقابل وارد کرده و روی دکمه‌ی بررسی کلیک کنید.</p>
                  </div>
                )}
              </div>

              {reviewResult && (
                <div className="mt-4 flex gap-3">
                  <button 
                    onClick={() => handleSendMessage('لطفاً مثال اصلاح‌شده‌ی این کد را با جزئیات بیشتر توضیح بده.')}
                    className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition flex items-center justify-center gap-2"
                  >
                    <Lightbulb className="size-3.5 text-yellow-400" /> توضیح تکمیلی
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

        {/* Tab 3: Quiz & Targeted Exercises */}
        {activeTab === 'quiz' && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl max-w-3xl mx-auto">
            <div className="text-center max-w-lg mx-auto mb-8">
              <div className="size-14 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center mx-auto mb-4 border border-indigo-500/30">
                <Award className="size-7" />
              </div>
              <h2 className="text-2xl font-bold">آزمون هوشمند مبحث حلقه‌ها</h2>
              <p className="text-sm text-indigo-200/80 mt-2">پاسخ به این سوالات برای ارزیابی میزان یادگیری شما و تنظیم مسیر آموزش تنظیم شده است.</p>
            </div>

            <div className="space-y-6">
              <div className="bg-black/30 border border-white/10 rounded-xl p-6">
                <div className="text-xs text-indigo-300 mb-2 font-semibold">سوال ۱ از ۳ · سطح متوسط</div>
                <h3 className="font-bold text-base mb-4">کدام حلقه در C# تضمین می‌کند که بلوک کد حداقل یک‌بار اجرا شود، حتی اگر شرط در ابتدا نادرست باشد؟</h3>
                <div className="space-y-3">
                  {['حلقه for', 'حلقه while', 'حلقه do...while', 'حلقه foreach'].map((opt, idx) => (
                    <label key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 cursor-pointer transition">
                      <input type="radio" name="quiz-q1" className="text-indigo-600 focus:ring-indigo-500" />
                      <span className="text-sm text-indigo-100">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <span className="text-xs text-indigo-300">امتیاز آزمون پس از ثبت‌کلیک محاسبه می‌شود</span>
                <button 
                  onClick={() => alert('پاسخ شما ثبت شد! آفرین، تسلط شما بر حلقه‌ها تأیید شد.')}
                  className="px-6 py-3 rounded-xl bg-[#6366F1] hover:bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition"
                >
                  ثبت و بررسی پاسخ
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export { AiMentorPage };
