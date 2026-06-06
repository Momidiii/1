import { useState, useRef } from "react";

const SAMPLE_DATA = {
  courses: [
    {
      id: 1,
      title: "محور هیپوتالاموس-هیپوفیز",
      category: "فیزیولوژی",
      color: "#0ea5e9",
      icon: "🧠",
      slides: [
        { id: 1, title: "معرفی محور HPA", body: "محور هیپوتالاموس-هیپوفیز-آدرنال (HPA) یکی از مهم‌ترین سیستم‌های تنظیم هورمونی بدن است. این محور نقش کلیدی در پاسخ به استرس، متابولیسم و ایمنی ایفا می‌کند.", image: null, tag: "مقدماتی" },
        { id: 2, title: "هورمون‌های هیپوتالاموس", body: "هیپوتالاموس هورمون‌های آزادکننده و مهارکننده ترشح می‌کند:\n• CRH — هورمون آزادکننده کورتیکوتروپین\n• TRH — هورمون آزادکننده تیروتروپین\n• GnRH — هورمون آزادکننده گنادوتروپین\n• GHRH — هورمون آزادکننده هورمون رشد", image: null, tag: "هورمون‌ها" },
        { id: 3, title: "فیدبک منفی", body: "سیستم فیدبک منفی تضمین می‌کند که سطح هورمون‌ها در محدوده طبیعی باقی بماند. کورتیزول بالا → مهار هیپوتالاموس و هیپوفیز → کاهش ACTH → کاهش کورتیزول.", image: null, tag: "مکانیسم" }
      ],
      flashcards: [
        { id: 1, q: "هورمون اصلی ترشح‌شده از قشر آدرنال چیست؟", a: "کورتیزول — یک گلوکوکورتیکوئید که نقش مهمی در متابولیسم، ایمنی و پاسخ به استرس دارد." },
        { id: 2, q: "CRH مخفف چیست و کجا ترشح می‌شود؟", a: "Corticotropin-Releasing Hormone — از هیپوتالاموس ترشح می‌شود و باعث آزادسازی ACTH از هیپوفیز قدامی می‌شود." },
        { id: 3, q: "علت سندروم کوشینگ چیست؟", a: "افزایش مزمن کورتیزول — معمولاً به دلیل تومور هیپوفیز (بیماری کوشینگ) یا استفاده طولانی‌مدت از کورتیکواستروئیدها." },
        { id: 4, q: "ACTH از کجا ترشح می‌شود؟", a: "از هیپوفیز قدامی (adenohypophysis) — تحت تأثیر CRH هیپوتالاموس." }
      ]
    },
    {
      id: 2,
      title: "قلب و عروق — اصول پایه",
      category: "کاردیولوژی",
      color: "#ef4444",
      icon: "❤️",
      slides: [
        { id: 1, title: "چرخه قلبی", body: "چرخه قلبی شامل دو فاز اصلی است:\n• سیستول: انقباض بطن‌ها و پمپاژ خون\n• دیاستول: شل شدن بطن‌ها و پر شدن از خون\n\nمدت یک چرخه کامل در ضربان قلب ۷۵ بار در دقیقه حدود ۰.۸ ثانیه است.", image: null, tag: "اصول" },
        { id: 2, title: "صداهای قلبی", body: "S1 (لاب): بسته شدن دریچه‌های میترال و تریکوسپید — شروع سیستول\nS2 (داب): بسته شدن دریچه‌های آئورت و پولمونر — شروع دیاستول\nS3: در نارسایی قلبی یا جوانان طبیعی\nS4: در سفتی بطن چپ (هیپرتروفی)", image: null, tag: "معاینه" }
      ],
      flashcards: [
        { id: 1, q: "فشار خون نرمال چند است؟", a: "۱۲۰/۸۰ mmHg — سیستولیک کمتر از ۱۳۰ و دیاستولیک کمتر از ۸۰ در محدوده طبیعی است." },
        { id: 2, q: "S1 به چه دلیل شنیده می‌شود؟", a: "به دلیل بسته شدن دریچه‌های میترال و تریکوسپید در شروع سیستول بطنی." }
      ]
    }
  ]
};

// ── helpers ──────────────────────────────────────────────
function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

// ── ImageUploader component ───────────────────────────────
function ImageUploader({ value, onChange }) {
  const ref = useRef();
  const [dragging, setDragging] = useState(false);

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const dataUrl = await readFileAsDataURL(file);
    onChange(dataUrl);
  };

  return (
    <div>
      <input ref={ref} type="file" accept="image/*" style={{ display: "none" }}
        onChange={e => handleFile(e.target.files[0])} />

      {value ? (
        <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", border: "1px solid #334155" }}>
          <img src={value} alt="slide" style={{ width: "100%", maxHeight: 220, objectFit: "cover", display: "block" }} />
          <button onClick={() => onChange(null)}
            style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,0.7)", border: "none", borderRadius: 8, color: "#fff", padding: "4px 10px", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
            ✕ حذف تصویر
          </button>
          <button onClick={() => ref.current.click()}
            style={{ position: "absolute", top: 8, right: 8, background: "rgba(14,165,233,0.85)", border: "none", borderRadius: 8, color: "#fff", padding: "4px 10px", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
            🔄 تغییر
          </button>
        </div>
      ) : (
        <div
          onClick={() => ref.current.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
          style={{
            border: `2px dashed ${dragging ? "#38bdf8" : "#334155"}`,
            borderRadius: 12, padding: "28px 20px", textAlign: "center", cursor: "pointer",
            background: dragging ? "rgba(56,189,248,0.06)" : "rgba(255,255,255,0.02)",
            transition: "all 0.2s"
          }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>🖼️</div>
          <div style={{ color: "#64748b", fontSize: 13 }}>کلیک کنید یا تصویر را اینجا رها کنید</div>
          <div style={{ color: "#475569", fontSize: 11, marginTop: 4 }}>PNG، JPG، WebP پشتیبانی می‌شود</div>
        </div>
      )}
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home");
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [activeTab, setActiveTab] = useState("slides");
  const [slideIndex, setSlideIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [data, setData] = useState(SAMPLE_DATA);
  const [adminTab, setAdminTab] = useState("slide");
  const [newSlide, setNewSlide] = useState({ title: "", body: "", tag: "", image: null });
  const [newCard, setNewCard] = useState({ q: "", a: "" });
  const [newCourse, setNewCourse] = useState({ title: "", category: "", icon: "📚", color: "#6366f1" });
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [toast, setToast] = useState(null);
  const [lightbox, setLightbox] = useState(null); // image url

  const showToast = (msg, type = "success") => { setToast({ msg, type }); setTimeout(() => setToast(null), 2800); };

  const currentCourse = data.courses.find(c => c.id === activeCourseId);

  const openCourse = (course) => {
    setActiveCourseId(course.id);
    setSlideIndex(0); setCardIndex(0); setFlipped(false);
    setView("course");
  };

  const updateCourseData = (courseId, updater) =>
    setData(prev => ({ ...prev, courses: prev.courses.map(c => c.id === courseId ? updater(c) : c) }));

  const addSlide = () => {
    if (!selectedCourseId || !newSlide.title || !newSlide.body) return showToast("لطفاً عنوان و متن را پر کنید", "error");
    updateCourseData(selectedCourseId, c => ({ ...c, slides: [...c.slides, { id: Date.now(), ...newSlide }] }));
    setNewSlide({ title: "", body: "", tag: "", image: null });
    showToast("اسلاید اضافه شد ✓");
  };

  const addCard = () => {
    if (!selectedCourseId || !newCard.q || !newCard.a) return showToast("سوال و جواب الزامی است", "error");
    updateCourseData(selectedCourseId, c => ({ ...c, flashcards: [...c.flashcards, { id: Date.now(), ...newCard }] }));
    setNewCard({ q: "", a: "" });
    showToast("فلش‌کارت اضافه شد ✓");
  };

  const addCourse = () => {
    if (!newCourse.title || !newCourse.category) return showToast("عنوان و دسته‌بندی الزامی است", "error");
    setData(prev => ({ ...prev, courses: [...prev.courses, { id: Date.now(), ...newCourse, slides: [], flashcards: [] }] }));
    setNewCourse({ title: "", category: "", icon: "📚", color: "#6366f1" });
    showToast("درس جدید ایجاد شد ✓");
  };

  const deleteSlide = (courseId, slideId) => {
    updateCourseData(courseId, c => ({ ...c, slides: c.slides.filter(s => s.id !== slideId) }));
    setSlideIndex(0);
  };

  const slide = currentCourse?.slides[slideIndex];
  const card = currentCourse?.flashcards[cardIndex];

  return (
    <div style={{ fontFamily: "'Vazirmatn','Tahoma',sans-serif", direction: "rtl", minHeight: "100vh", background: "#0f172a", color: "#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#1e293b}::-webkit-scrollbar-thumb{background:#334155;border-radius:3px}
        .btn{cursor:pointer;border:none;border-radius:10px;font-family:inherit;transition:all .2s}
        .btn:active{transform:scale(.97)}
        .btn:disabled{opacity:.35;cursor:not-allowed}
        .glass{background:rgba(255,255,255,.04);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.08)}
        .card-3d{perspective:1000px}
        .card-inner{transition:transform .6s cubic-bezier(.4,0,.2,1);transform-style:preserve-3d;position:relative}
        .card-inner.flipped{transform:rotateY(180deg)}
        .card-face{backface-visibility:hidden;-webkit-backface-visibility:hidden}
        .card-back{transform:rotateY(180deg);position:absolute;top:0;left:0;right:0;bottom:0}
        .fadein{animation:fadeUp .35s ease}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        .progress-bar{height:3px;background:#1e293b;border-radius:2px;overflow:hidden}
        .progress-fill{height:100%;border-radius:2px;transition:width .4s ease}
        textarea,input,select{font-family:inherit;direction:rtl}
        .tag{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600}
        .hover-lift{transition:transform .2s,box-shadow .2s}
        .hover-lift:hover{transform:translateY(-4px)}
        .img-thumb{cursor:zoom-in;transition:opacity .2s}.img-thumb:hover{opacity:.85}
      `}</style>

      {/* LIGHTBOX */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.88)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <img src={lightbox} alt="" style={{ maxWidth: "100%", maxHeight: "90vh", borderRadius: 12, boxShadow: "0 24px 80px rgba(0,0,0,.6)" }} />
          <div style={{ position: "absolute", top: 20, left: 20, color: "#94a3b8", fontSize: 13 }}>کلیک کنید تا ببندد</div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div style={{ position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)", background: toast.type === "error" ? "#ef4444" : "#22c55e", color: "#fff", padding: "10px 24px", borderRadius: 30, fontWeight: 600, zIndex: 9998, fontSize: 14, boxShadow: "0 4px 20px rgba(0,0,0,.3)" }}>
          {toast.msg}
        </div>
      )}

      {/* NAV */}
      <nav style={{ background: "rgba(15,23,42,.97)", borderBottom: "1px solid #1e293b", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {view !== "home" && (
            <button className="btn" onClick={() => setView("home")} style={{ background: "#1e293b", color: "#94a3b8", padding: "6px 14px", fontSize: 13 }}>← بازگشت</button>
          )}
          <span style={{ fontWeight: 800, fontSize: 18, color: "#38bdf8" }}>🏥 MedSlide</span>
          <span style={{ color: "#475569", fontSize: 12 }}>پلتفرم آموزش پزشکی</span>
        </div>
        <button className="btn" onClick={() => setView("admin")} style={{ background: view === "admin" ? "#6366f1" : "#1e293b", color: "#e2e8f0", padding: "7px 16px", fontSize: 13, fontWeight: 600 }}>
          ⚙️ پنل مدیریت
        </button>
      </nav>

      {/* ══ HOME ══ */}
      {view === "home" && (
        <div style={{ maxWidth: 920, margin: "0 auto", padding: "40px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }} className="fadein">
            <h1 style={{ fontSize: 34, fontWeight: 800, color: "#f1f5f9", lineHeight: 1.35, marginBottom: 12 }}>
              یادگیری پزشکی<br /><span style={{ color: "#38bdf8" }}>هوشمند و جذاب</span>
            </h1>
            <p style={{ color: "#64748b", fontSize: 15 }}>اسلاید با تصویر، فلش‌کارت تعاملی برای پزشکان و دانشجویان</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", gap: 20 }}>
            {data.courses.map((course, i) => (
              <div key={course.id} className="glass hover-lift fadein" onClick={() => openCourse(course)}
                style={{ borderRadius: 16, padding: 24, cursor: "pointer", animationDelay: `${i * 0.07}s` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: course.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, border: `1px solid ${course.color}44` }}>
                    {course.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: course.color, fontWeight: 700, marginBottom: 2 }}>{course.category}</div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "#f1f5f9" }}>{course.title}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  {[["📊", course.slides.length, "اسلاید", "#38bdf8"], ["🃏", course.flashcards.length, "فلش‌کارت", "#a78bfa"]].map(([icon, count, label, clr]) => (
                    <div key={label} style={{ flex: 1, textAlign: "center", background: "#1e293b", borderRadius: 10, padding: "10px 6px" }}>
                      <div style={{ fontSize: 20, fontWeight: 800, color: clr }}>{count}</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>{icon} {label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ COURSE ══ */}
      {view === "course" && currentCourse && (
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "32px 24px" }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }} className="fadein">
            <div style={{ width: 52, height: 52, borderRadius: 14, background: currentCourse.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, border: `1px solid ${currentCourse.color}44` }}>
              {currentCourse.icon}
            </div>
            <div>
              <div style={{ fontSize: 11, color: currentCourse.color, fontWeight: 700 }}>{currentCourse.category}</div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: "#f1f5f9" }}>{currentCourse.title}</h2>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 28, background: "#1e293b", borderRadius: 12, padding: 6 }}>
            {[["slides", "📊 اسلایدها", currentCourse.slides.length], ["flashcards", "🃏 فلش‌کارت‌ها", currentCourse.flashcards.length]].map(([t, label, count]) => (
              <button key={t} className="btn" onClick={() => { setActiveTab(t); setSlideIndex(0); setCardIndex(0); setFlipped(false); }}
                style={{ flex: 1, padding: "10px 16px", background: activeTab === t ? currentCourse.color : "transparent", color: activeTab === t ? "#fff" : "#64748b", fontWeight: 700, fontSize: 14, borderRadius: 8 }}>
                {label} <span style={{ opacity: .7, fontSize: 12 }}>({count})</span>
              </button>
            ))}
          </div>

          {/* ── SLIDES ── */}
          {activeTab === "slides" && (
            <div className="fadein">
              {currentCourse.slides.length === 0
                ? <div style={{ textAlign: "center", padding: 60, color: "#475569" }}>هنوز اسلایدی اضافه نشده<br /><span style={{ fontSize: 13 }}>از پنل مدیریت اسلاید اضافه کنید</span></div>
                : slide && <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ color: "#64748b", fontSize: 13 }}>اسلاید {slideIndex + 1} از {currentCourse.slides.length}</span>
                    {slide.tag && <span className="tag" style={{ background: currentCourse.color + "22", color: currentCourse.color }}>{slide.tag}</span>}
                  </div>
                  <div className="progress-bar" style={{ marginBottom: 20 }}>
                    <div className="progress-fill" style={{ width: `${((slideIndex + 1) / currentCourse.slides.length) * 100}%`, background: currentCourse.color }} />
                  </div>

                  <div className="glass" style={{ borderRadius: 20, overflow: "hidden" }}>
                    {/* Image area */}
                    {slide.image && (
                      <div style={{ position: "relative" }}>
                        <img src={slide.image} alt={slide.title} className="img-thumb"
                          onClick={() => setLightbox(slide.image)}
                          style={{ width: "100%", maxHeight: 280, objectFit: "cover", display: "block" }} />
                        <div style={{ position: "absolute", bottom: 10, left: 10, background: "rgba(0,0,0,.6)", borderRadius: 8, padding: "3px 10px", fontSize: 11, color: "#94a3b8" }}>
                          🔍 برای بزرگ‌نمایی کلیک کنید
                        </div>
                      </div>
                    )}
                    <div style={{ padding: 28 }}>
                      <h3 style={{ fontSize: 20, fontWeight: 800, color: "#f1f5f9", marginBottom: 16, lineHeight: 1.6 }}>{slide.title}</h3>
                      <p style={{ color: "#94a3b8", lineHeight: 2.1, fontSize: 15, whiteSpace: "pre-line" }}>{slide.body}</p>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                    <button className="btn" onClick={() => setSlideIndex(i => Math.max(0, i - 1))} disabled={slideIndex === 0}
                      style={{ flex: 1, padding: 13, background: "#1e293b", color: "#e2e8f0", fontWeight: 700, fontSize: 14 }}>← قبلی</button>
                    <button className="btn" onClick={() => setSlideIndex(i => Math.min(currentCourse.slides.length - 1, i + 1))} disabled={slideIndex === currentCourse.slides.length - 1}
                      style={{ flex: 1, padding: 13, background: currentCourse.color, color: "#fff", fontWeight: 700, fontSize: 14 }}>بعدی →</button>
                  </div>
                </>}
            </div>
          )}

          {/* ── FLASHCARDS ── */}
          {activeTab === "flashcards" && (
            <div className="fadein">
              {currentCourse.flashcards.length === 0
                ? <div style={{ textAlign: "center", padding: 60, color: "#475569" }}>هنوز فلش‌کارتی اضافه نشده</div>
                : card && <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ color: "#64748b", fontSize: 13 }}>کارت {cardIndex + 1} از {currentCourse.flashcards.length}</span>
                    <span style={{ color: "#475569", fontSize: 12 }}>👆 روی کارت بزن تا برگه</span>
                  </div>
                  <div className="progress-bar" style={{ marginBottom: 20 }}>
                    <div className="progress-fill" style={{ width: `${((cardIndex + 1) / currentCourse.flashcards.length) * 100}%`, background: "#a78bfa" }} />
                  </div>
                  <div className="card-3d" style={{ height: 260, cursor: "pointer" }} onClick={() => setFlipped(f => !f)}>
                    <div className={`card-inner ${flipped ? "flipped" : ""}`} style={{ height: "100%" }}>
                      <div className="card-face glass" style={{ borderRadius: 20, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
                        <div style={{ fontSize: 11, color: "#a78bfa", fontWeight: 700, marginBottom: 14, letterSpacing: 1 }}>سوال</div>
                        <p style={{ fontSize: 17, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.9 }}>{card.q}</p>
                        <div style={{ marginTop: 22, fontSize: 12, color: "#334155" }}>👆 لمس کنید</div>
                      </div>
                      <div className="card-face card-back glass" style={{ borderRadius: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center", background: "rgba(167,139,250,.07)", borderColor: "#a78bfa44" }}>
                        <div style={{ fontSize: 11, color: "#22c55e", fontWeight: 700, marginBottom: 14, letterSpacing: 1 }}>پاسخ</div>
                        <p style={{ fontSize: 15, color: "#e2e8f0", lineHeight: 2 }}>{card.a}</p>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                    <button className="btn" onClick={() => { setCardIndex(i => Math.max(0, i - 1)); setFlipped(false); }} disabled={cardIndex === 0}
                      style={{ flex: 1, padding: 13, background: "#1e293b", color: "#e2e8f0", fontWeight: 700, fontSize: 14 }}>← قبلی</button>
                    <button className="btn" onClick={() => { setCardIndex(i => Math.min(currentCourse.flashcards.length - 1, i + 1)); setFlipped(false); }} disabled={cardIndex === currentCourse.flashcards.length - 1}
                      style={{ flex: 1, padding: 13, background: "#a78bfa", color: "#fff", fontWeight: 700, fontSize: 14 }}>بعدی →</button>
                  </div>
                </>}
            </div>
          )}
        </div>
      )}

      {/* ══ ADMIN ══ */}
      {view === "admin" && (
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "32px 24px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", marginBottom: 24 }}>⚙️ پنل مدیریت محتوا</h2>

          <div style={{ display: "flex", gap: 8, marginBottom: 28, background: "#1e293b", borderRadius: 12, padding: 6 }}>
            {[["slide", "➕ اسلاید"], ["card", "🃏 فلش‌کارت"], ["course", "📚 درس جدید"]].map(([t, label]) => (
              <button key={t} className="btn" onClick={() => setAdminTab(t)}
                style={{ flex: 1, padding: "10px 8px", background: adminTab === t ? "#6366f1" : "transparent", color: adminTab === t ? "#fff" : "#64748b", fontWeight: 700, fontSize: 13, borderRadius: 8 }}>
                {label}
              </button>
            ))}
          </div>

          {/* Course selector */}
          {(adminTab === "slide" || adminTab === "card") && (
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>انتخاب درس:</label>
              <select value={selectedCourseId || ""} onChange={e => setSelectedCourseId(Number(e.target.value))}
                style={{ width: "100%", padding: "12px 16px", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14 }}>
                <option value="">-- یک درس انتخاب کنید --</option>
                {data.courses.map(c => <option key={c.id} value={c.id}>{c.icon} {c.title}</option>)}
              </select>
            </div>
          )}

          {/* ── ADD SLIDE ── */}
          {adminTab === "slide" && (
            <div className="glass fadein" style={{ borderRadius: 16, padding: 24 }}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>عنوان اسلاید *</label>
                <input value={newSlide.title} onChange={e => setNewSlide(s => ({ ...s, title: e.target.value }))} placeholder="مثال: هورمون‌های هیپوتالاموس"
                  style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14 }} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>متن اسلاید *</label>
                <textarea value={newSlide.body} onChange={e => setNewSlide(s => ({ ...s, body: e.target.value }))} rows={4} placeholder="توضیحات کامل..."
                  style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14, resize: "vertical" }} />
              </div>

              {/* IMAGE UPLOADER */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>🖼️ تصویر اسلاید (اختیاری)</label>
                <ImageUploader value={newSlide.image} onChange={img => setNewSlide(s => ({ ...s, image: img }))} />
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>برچسب (اختیاری)</label>
                <input value={newSlide.tag} onChange={e => setNewSlide(s => ({ ...s, tag: e.target.value }))} placeholder="مثال: مقدماتی، پیشرفته..."
                  style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14 }} />
              </div>

              {/* Preview */}
              {(newSlide.title || newSlide.image) && (
                <div style={{ marginBottom: 20, border: "1px dashed #334155", borderRadius: 12, overflow: "hidden" }}>
                  <div style={{ padding: "8px 14px", background: "#1e293b", fontSize: 12, color: "#64748b" }}>پیش‌نمایش اسلاید</div>
                  {newSlide.image && <img src={newSlide.image} alt="" style={{ width: "100%", maxHeight: 160, objectFit: "cover", display: "block" }} />}
                  <div style={{ padding: 16 }}>
                    {newSlide.title && <div style={{ fontWeight: 700, color: "#f1f5f9", marginBottom: 8 }}>{newSlide.title}</div>}
                    {newSlide.body && <div style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.8, whiteSpace: "pre-line" }}>{newSlide.body}</div>}
                  </div>
                </div>
              )}

              <button className="btn" onClick={addSlide} style={{ width: "100%", padding: 14, background: "#0ea5e9", color: "#fff", fontWeight: 700, fontSize: 15 }}>
                ➕ افزودن اسلاید
              </button>
            </div>
          )}

          {/* ── ADD CARD ── */}
          {adminTab === "card" && (
            <div className="glass fadein" style={{ borderRadius: 16, padding: 24 }}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>سوال *</label>
                <textarea value={newCard.q} onChange={e => setNewCard(c => ({ ...c, q: e.target.value }))} rows={3} placeholder="سوال را اینجا بنویسید..."
                  style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14, resize: "vertical" }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>پاسخ *</label>
                <textarea value={newCard.a} onChange={e => setNewCard(c => ({ ...c, a: e.target.value }))} rows={3} placeholder="پاسخ کامل..."
                  style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14, resize: "vertical" }} />
              </div>
              <button className="btn" onClick={addCard} style={{ width: "100%", padding: 14, background: "#a78bfa", color: "#fff", fontWeight: 700, fontSize: 15 }}>
                🃏 افزودن فلش‌کارت
              </button>
            </div>
          )}

          {/* ── ADD COURSE ── */}
          {adminTab === "course" && (
            <div className="glass fadein" style={{ borderRadius: 16, padding: 24 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                <div>
                  <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>عنوان درس *</label>
                  <input value={newCourse.title} onChange={e => setNewCourse(c => ({ ...c, title: e.target.value }))} placeholder="نام درس..."
                    style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14 }} />
                </div>
                <div>
                  <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>دسته‌بندی *</label>
                  <input value={newCourse.category} onChange={e => setNewCourse(c => ({ ...c, category: e.target.value }))} placeholder="مثال: کاردیولوژی"
                    style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 14 }} />
                </div>
                <div>
                  <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>آیکون (ایموجی)</label>
                  <input value={newCourse.icon} onChange={e => setNewCourse(c => ({ ...c, icon: e.target.value }))} placeholder="🧠"
                    style={{ width: "100%", padding: "12px 16px", background: "#0f172a", border: "1px solid #334155", borderRadius: 10, color: "#e2e8f0", fontSize: 20, textAlign: "center" }} />
                </div>
                <div>
                  <label style={{ fontSize: 13, color: "#94a3b8", display: "block", marginBottom: 8 }}>رنگ</label>
                  <input type="color" value={newCourse.color} onChange={e => setNewCourse(c => ({ ...c, color: e.target.value }))}
                    style={{ width: "100%", height: 46, padding: 4, background: "#0f172a", border: "1px solid #334155", borderRadius: 10, cursor: "pointer" }} />
                </div>
              </div>
              <button className="btn" onClick={addCourse} style={{ width: "100%", padding: 14, background: "#22c55e", color: "#fff", fontWeight: 700, fontSize: 15 }}>
                📚 ایجاد درس جدید
              </button>
            </div>
          )}

          {/* Course list summary */}
          <div style={{ marginTop: 32 }}>
            <div style={{ fontSize: 13, color: "#64748b", marginBottom: 12 }}>درس‌های موجود ({data.courses.length})</div>
            {data.courses.map(c => (
              <div key={c.id} className="glass" style={{ borderRadius: 12, padding: "12px 16px", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 20 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#f1f5f9" }}>{c.title}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{c.slides.length} اسلاید · {c.flashcards.length} فلش‌کارت</div>
                  </div>
                </div>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: c.color }} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
