import { useState, useEffect, useCallback } from "react";

/* ---------- styles ---------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Inter:wght@400;500;600&display=swap');
:root{--ink:#14171f;--paper:#f5f6f8;--line:#e4e7ec;--muted:#667085;--teal:#0f766e;--teal-soft:#e6f4f1;--sun:#fca311;--danger:#b42318}
*{box-sizing:border-box}
body{margin:0;background:#e9ecf2;color:var(--ink);font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:'Bricolage Grotesque',Inter,sans-serif;margin:0;letter-spacing:-.01em}
button{font:inherit;cursor:pointer}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,a:focus-visible{outline:3px solid var(--sun);outline-offset:1px}
.shell{max-width:1180px;margin:24px auto;background:#fff;border-radius:20px;overflow:hidden;min-height:calc(100vh - 48px);box-shadow:0 12px 40px rgba(20,23,31,.1)}
.nav{background:var(--ink);color:#fff;padding:14px 28px;display:flex;align-items:center;gap:22px}
.logo{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:22px}
.logo span{color:#5eead4}
.nav .sp{flex:1}
.tabs{display:flex;gap:4px}
.tabs button{background:transparent;border:0;color:#aab1bf;padding:8px 14px;border-radius:99px;font-size:14px;font-weight:500}
.tabs button:hover{color:#fff}
.tabs button.on{background:#262b37;color:#fff}
.me{display:flex;align-items:center;gap:10px;font-size:14px;color:#d5d9e2}
.me small{display:block;color:#8c93a3;font-size:12px}
.me .av{width:34px;height:34px;font-size:13px}
.pill{border:1px solid #3a3f4b;background:transparent;color:#fff;border-radius:99px;padding:7px 14px;font-size:13px}
.pill:hover{background:#262b37}
.searchbar{background:var(--ink);padding:0 28px 24px;display:flex;gap:12px;flex-wrap:wrap}
.searchbar input,.searchbar select{background:#1d2028;border:1px solid #2c303b;color:#fff;border-radius:10px;padding:12px 14px;font:inherit;min-width:160px}
.searchbar input{flex:1;min-width:220px}
.body{display:grid;grid-template-columns:240px 1fr;gap:32px;padding:28px}
.side h3{font-size:16px;margin:0 0 12px}
.side .grp{margin-bottom:22px}
.side .gl{font-size:13px;color:var(--muted);margin-bottom:8px;font-weight:500}
.chk{display:flex;gap:8px;align-items:center;font-size:14px;margin:7px 0;font-weight:400}
.chk input{accent-color:var(--ink);width:16px;height:16px}
.promo{background:var(--ink);color:#fff;border-radius:16px;padding:20px;margin-bottom:24px}
.promo h3{font-size:19px;margin-bottom:12px;line-height:1.25}
.promo button{width:100%;border:0;background:#7dd3fc;border-radius:99px;padding:10px;font-weight:600}
.head{display:flex;align-items:center;gap:12px;margin-bottom:18px}
.head h2{font-size:28px}
.count{border:1px solid var(--line);border-radius:99px;padding:3px 12px;font-size:14px;background:#fff;white-space:nowrap}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
.jc{border:1px solid var(--line);border-radius:18px;padding:8px;background:#fff;transition:box-shadow .2s}
.jc:hover{box-shadow:0 8px 24px rgba(20,23,31,.08)}
.jc .top{border-radius:12px;padding:14px;min-height:190px;display:flex;flex-direction:column}
.jc .date{background:#fff;border-radius:99px;font-size:12px;padding:4px 10px;align-self:flex-start;font-weight:500}
.jc .co{font-size:13px;margin-top:16px}
.jc .row{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.jc h3{font-size:19px;line-height:1.2;margin-top:2px}
.badge{width:36px;height:36px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:700;flex:none;font-size:13px}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:12px}
.tag{border:1px solid rgba(0,0,0,.18);border-radius:99px;font-size:11px;padding:3px 9px;background:rgba(255,255,255,.45)}
.jc .foot{display:flex;justify-content:space-between;align-items:center;padding:10px 8px 4px}
.jc .pay{font-weight:700;font-size:15px}
.jc .loc{font-size:12px;color:var(--muted)}
.dk{background:var(--ink);color:#fff;border:0;border-radius:10px;padding:9px 18px;font-weight:500}
.dk.done{background:var(--teal-soft);color:var(--teal)}
.c0{background:#fdd9c2}.c1{background:#c8f0e1}.c2{background:#dccffa}.c3{background:#cfe6fb}.c4{background:#fbd3e6}.c5{background:#dde1ea}
.empty{padding:40px;text-align:center;color:var(--muted);border:2px dashed var(--line);border-radius:16px}
.scrim{position:fixed;inset:0;background:rgba(20,23,31,.55);display:grid;place-items:center;padding:20px;z-index:10}
.scrim.right{place-items:stretch end;padding:0}
.modal{background:#fff;border-radius:20px;max-width:560px;width:100%;max-height:90vh;overflow:auto;padding:8px;box-shadow:0 24px 60px rgba(0,0,0,.25)}
.modal .top{border-radius:14px;padding:22px}
.modal .in{padding:18px 16px 14px}
.modal h2{font-size:26px;margin-top:6px}
.modal p{line-height:1.6;color:#344054}
.kv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.kv>div{background:var(--paper);border-radius:10px;padding:10px 12px;font-size:13px;color:var(--muted)}
.kv b{display:block;font-size:15px;margin-top:2px;color:var(--ink);font-weight:600}
label{display:block;font-weight:500;font-size:14px;margin:14px 0 6px}
.f{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff;color:var(--ink)}
.f:hover{border-color:#cfd4dc}
.hint{font-size:12px;color:var(--muted);margin-top:5px}
.btn{border:0;background:var(--ink);color:#fff;border-radius:10px;padding:12px 20px;font-weight:500}
.btn:disabled{opacity:.5;cursor:not-allowed}
.btn.teal{background:var(--teal)}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn.ghost:hover{background:var(--paper)}
.btn.sm{padding:8px 14px;font-size:14px}
.err{color:var(--danger);font-size:14px;margin-top:10px}
.ok{color:var(--teal);font-weight:600}
.callout{background:#fff7e6;border:1px solid #fde1a6;border-radius:12px;padding:14px 16px;margin:14px 0;font-size:14px;line-height:1.5}
.callout.info{background:var(--teal-soft);border-color:#bfe3dc}
.callout b{font-weight:600}
.auth{max-width:440px;margin:60px auto;padding:0 20px}
.auth .logo{color:var(--ink);font-size:30px}.auth .logo span{color:var(--teal)}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}
.seg button{border:2px solid var(--line);background:#fff;border-radius:12px;padding:14px;text-align:left;font-weight:500}
.seg button.on{border-color:var(--teal);background:var(--teal-soft)}
.seg small{display:block;color:var(--muted);margin-top:2px;font-weight:400}
.link{background:none;border:0;color:var(--teal);padding:0;font-weight:500}
.dash{padding:28px}
.dash .sub{color:var(--muted);margin-top:4px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:22px 0 30px}
.stat{border-radius:16px;padding:18px 20px;font-size:14px}
.stat b{display:block;font-family:'Bricolage Grotesque',sans-serif;font-size:36px;line-height:1.1;margin-bottom:2px}
.jrow{border:1px solid var(--line);border-radius:16px;margin-bottom:12px;overflow:hidden;background:#fff}
.jrow .r{display:flex;align-items:center;gap:14px;padding:14px 16px;flex-wrap:wrap}
.jrow .dot{width:10px;height:38px;border-radius:6px}
.jrow .grow{flex:1;min-width:180px}
.jrow .grow small{color:var(--muted)}
.apps{background:var(--paper);padding:8px 16px 16px;border-top:1px solid var(--line)}
.app{display:flex;align-items:center;gap:14px;padding:12px 14px;margin-top:10px;background:#fff;border:1px solid var(--line);border-radius:14px;flex-wrap:wrap}
.app .info{flex:1;min-width:200px}
.app .info b{font-size:15px}
.app .info .hd{color:#344054;font-size:14px}
.app .info small{color:var(--muted);font-size:12px}
.av{width:42px;height:42px;border-radius:50%;background:var(--teal);color:#fff;display:grid;place-items:center;font-weight:600;flex:none;font-size:15px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.chip{background:var(--teal-soft);color:#0b5b54;border-radius:99px;font-size:12px;padding:4px 10px;font-weight:500;display:inline-flex;align-items:center;gap:6px}
.chip button{background:none;border:0;padding:0;color:inherit;font-size:14px;line-height:1}
.chip.plain{background:var(--paper);color:#344054}
.pf{display:grid;grid-template-columns:1fr 320px;gap:24px;padding:28px;align-items:start}
.card{border:1px solid var(--line);border-radius:18px;padding:22px;background:#fff}
.card h3{font-size:18px;margin-bottom:2px}
.card .sub{color:var(--muted);font-size:14px;margin-bottom:6px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
.bar{height:8px;background:var(--line);border-radius:99px;overflow:hidden;margin:12px 0 14px}
.bar i{display:block;height:100%;background:var(--teal);border-radius:99px;transition:width .3s}
.todo{list-style:none;padding:0;margin:0;font-size:14px}
.todo li{display:flex;gap:10px;align-items:center;padding:5px 0;color:var(--muted)}
.todo li.d{color:var(--ink)}
.todo .ic{width:18px;height:18px;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;font-size:11px;color:#fff;flex:none}
.todo li.d .ic{background:var(--teal);border-color:var(--teal)}
.drop{border:2px dashed #cfd4dc;border-radius:14px;padding:18px;text-align:center;background:var(--paper)}
.drop p{margin:0 0 10px;font-size:14px;color:var(--muted)}
.file{display:flex;align-items:center;gap:12px;border:1px solid var(--line);border-radius:12px;padding:12px;background:#fff;text-decoration:none;color:var(--ink)}
.file .ft{width:38px;height:44px;border-radius:8px;background:#fde8e8;color:var(--danger);display:grid;place-items:center;font-size:11px;font-weight:700;flex:none}
.file .nm{font-size:14px;font-weight:500;word-break:break-all}
.file small{color:var(--muted)}
.drawer{background:#fff;width:min(500px,100%);height:100%;overflow:auto;padding:26px;animation:slide .22s ease-out}
@keyframes slide{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}
.dh{display:flex;gap:16px;align-items:center;margin-bottom:6px}
.dh .av{width:60px;height:60px;font-size:20px}
.dh h2{font-size:24px}
.dh p{margin:2px 0 0;color:var(--muted)}
.sec{margin-top:22px}
.sec h3{font-size:15px;margin-bottom:8px}
.sec p{margin:0;line-height:1.6;color:#344054;font-size:14px;white-space:pre-wrap}
.acts{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 4px}
.acts a{text-decoration:none;display:inline-block}
@media(max-width:900px){.pf{grid-template-columns:1fr}}
@media(max-width:820px){.body{grid-template-columns:1fr}.shell{margin:0;border-radius:0}.nav{flex-wrap:wrap;gap:12px}.me div{display:none}.two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

/* ---------- constants & helpers ---------- */
const TYPES = ["Full time", "Part time", "Contract", "Internship"];
const LEVELS = ["Entry level", "Mid level", "Senior level"];
const EDUCATION = [
  "Secondary school",
  "Certificate",
  "Diploma",
  "Bachelor's degree",
  "Master's degree",
  "PhD",
];
const LOCATIONS = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Remote",
];
const EMPTY_PROFILE = {
  phone: "",
  headline: "",
  location: "Nairobi",
  experience: "",
  education: "",
  skills: [],
  about: "",
  expectedSalary: "",
  link: "",
  cv: null,
};
const MAX_CV = 2 * 1024 * 1024;

const API = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
const api = async (path, { method = "GET", body, token } = {}) => {
  const res = await fetch(API + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(data.error || "Something went wrong. Try again.");
  return data;
};

const kes = (n) => "KES " + Number(n).toLocaleString("en-KE");
const colorFor = (id) => {
  const s = String(id ?? "");
  let n = 0;
  for (let i = 0; i < s.length; i++) n += s.charCodeAt(i);
  return n % 6;
};
const initials = (s = "") =>
  s
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
const fmtSize = (b) =>
  b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.ceil(b / 1024) + " KB";
const years = (n) =>
  n === "" || n == null ? "" : n + (+n === 1 ? " year" : " years");

const checklist = (p) => [
  ["Phone number", !!p.phone.trim(), true],
  ["Professional headline", !!p.headline.trim(), true],
  ["Summary", !!p.about.trim(), true],
  ["Location", !!p.location, false],
  ["Years of experience", p.experience !== "" && p.experience != null, false],
  ["Education", !!p.education, false],
  ["Skills", p.skills.length > 0, false],
  ["Portfolio or LinkedIn link", !!p.link.trim(), false],
  ["CV", !!p.cv, false],
];
const missingRequired = (p) =>
  checklist(p)
    .filter(([, done, req]) => req && !done)
    .map(([label]) => label.toLowerCase());

/* ---------- small parts ---------- */
function Nav({ user, onLogout, tab, setTab }) {
  return (
    <header className="nav">
      <div className="logo">
        Kazi<span>Net</span>
      </div>
      {user.role === "seeker" && (
        <nav className="tabs" aria-label="Main">
          <button
            className={tab === "jobs" ? "on" : ""}
            onClick={() => setTab("jobs")}
          >
            Find jobs
          </button>
          <button
            className={tab === "profile" ? "on" : ""}
            onClick={() => setTab("profile")}
          >
            My profile
          </button>
        </nav>
      )}
      <div className="sp" />
      <div className="me">
        <div className="av">{initials(user.name)}</div>
        <div>
          {user.name}
          <small>{user.role === "employer" ? "Employer" : "Job seeker"}</small>
        </div>
      </div>
      <button className="pill" onClick={onLogout}>
        Log out
      </button>
    </header>
  );
}

function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [f, setF] = useState({
    name: "",
    email: "",
    password: "",
    role: "seeker",
  });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async () => {
    if (mode === "signup" && !f.name.trim())
      return setErr("Enter your name or company name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email))
      return setErr("Enter a valid email address.");
    if (f.password.length < 6)
      return setErr("Password must be at least 6 characters.");
    try {
      const body =
        mode === "signup" ? f : { email: f.email, password: f.password };
      onAuth(
        await api(mode === "signup" ? "/auth/signup" : "/auth/login", {
          method: "POST",
          body,
        }),
      );
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <div className="auth">
      <div className="logo">
        Kazi<span>Net</span>
      </div>
      <p style={{ color: "#667085", margin: "4px 0 20px" }}>
        {mode === "login"
          ? "Log in to find work or hire."
          : "Create your account."}
      </p>
      {mode === "signup" && (
        <>
          <label>I want to</label>
          <div className="seg">
            <button
              className={f.role === "seeker" ? "on" : ""}
              onClick={() => setF({ ...f, role: "seeker" })}
            >
              Find a job<small>Browse and apply</small>
            </button>
            <button
              className={f.role === "employer" ? "on" : ""}
              onClick={() => setF({ ...f, role: "employer" })}
            >
              Post a job<small>Hire talent</small>
            </button>
          </div>
          <label htmlFor="nm">
            {f.role === "employer" ? "Company name" : "Full name"}
          </label>
          <input id="nm" className="f" value={f.name} onChange={set("name")} />
        </>
      )}
      <label htmlFor="em">Email</label>
      <input
        id="em"
        type="email"
        className="f"
        value={f.email}
        onChange={set("email")}
      />
      <label htmlFor="pw">Password</label>
      <input
        id="pw"
        type="password"
        className="f"
        value={f.password}
        onChange={set("password")}
        onKeyDown={(e) => e.key === "Enter" && submit()}
      />
      {err && (
        <div className="err" role="alert">
          {err}
        </div>
      )}
      <button
        className="btn"
        style={{ width: "100%", marginTop: 20 }}
        onClick={submit}
      >
        {mode === "login" ? "Log in" : "Create account"}
      </button>
      <p style={{ marginTop: 18, fontSize: 14 }}>
        {mode === "login" ? "New to KaziNet? " : "Already have an account? "}
        <button
          className="link"
          onClick={() => {
            setMode(mode === "login" ? "signup" : "login");
            setErr("");
          }}
        >
          {mode === "login" ? "Sign up" : "Log in"}
        </button>
      </p>
    </div>
  );
}

function JobCard({ job, applied, onOpen }) {
  return (
    <article className="jc">
      <div className={"top c" + colorFor(job.id)}>
        <span className="date">{job.date}</span>
        <div className="co">{job.company}</div>
        <div className="row">
          <h3>{job.title}</h3>
          <div className="badge">{initials(job.company)}</div>
        </div>
        <div className="tags">
          <span className="tag">{job.type}</span>
          <span className="tag">{job.level}</span>
        </div>
      </div>
      <div className="foot">
        <div>
          <div className="pay">{kes(job.salary)}/mo</div>
          <div className="loc">{job.location}</div>
        </div>
        <button
          className={"dk" + (applied ? " done" : "")}
          onClick={() => onOpen(job)}
        >
          {applied ? "Applied" : "Details"}
        </button>
      </div>
    </article>
  );
}

function JobModal({
  job,
  user,
  profile,
  applied,
  onApply,
  onProfile,
  onClose,
}) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const missing = profile ? missingRequired(profile) : [];
  const submit = async () => {
    setBusy(true);
    await onApply(job, note);
    setBusy(false);
  };
  return (
    <div className="scrim" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-label={job.title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={"top c" + colorFor(job.id)}>
          <div>
            {job.company} · posted {job.date}
          </div>
          <h2>{job.title}</h2>
        </div>
        <div className="in">
          <div className="kv">
            <div>
              Salary<b>{kes(job.salary)}/mo</b>
            </div>
            <div>
              Location<b>{job.location}</b>
            </div>
            <div>
              Job type<b>{job.type}</b>
            </div>
            <div>
              Experience<b>{job.level}</b>
            </div>
          </div>
          <p>{job.desc}</p>
          {user.role === "seeker" &&
            (applied ? (
              <p className="ok">
                You applied to this job. The employer can see your profile.
              </p>
            ) : !profile ? (
              <p style={{ color: "#667085" }}>Loading your profile…</p>
            ) : missing.length ? (
              <div className="callout" role="alert">
                <b>Finish your profile before you apply.</b> Employers see your
                profile with every application. Still needed:{" "}
                {missing.join(", ")}.
                <div style={{ marginTop: 12 }}>
                  <button className="btn sm" onClick={onProfile}>
                    Complete profile
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="callout info">
                  Applying as <b>{user.name}</b>, {profile.headline}. Your
                  profile{profile.cv ? " and CV" : ""} will be shared with{" "}
                  {job.company}.
                </div>
                <label htmlFor="note">
                  Short note to the employer (optional)
                </label>
                <textarea
                  id="note"
                  className="f"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
                <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                  <button className="btn" disabled={busy} onClick={submit}>
                    {busy ? "Sending…" : "Apply now"}
                  </button>
                  <button className="btn ghost" onClick={onClose}>
                    Close
                  </button>
                </div>
              </>
            ))}
          {(user.role !== "seeker" ||
            applied ||
            (profile && missing.length > 0)) && (
            <button
              className="btn ghost"
              style={{ marginTop: 10 }}
              onClick={onClose}
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- seeker ---------- */
function SeekerHome({ user, token, tab, setTab }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api("/profile", { token })
      .then((r) => setProfile({ ...EMPTY_PROFILE, ...r }))
      .catch(() => setProfile(EMPTY_PROFILE));
  }, [token]);

  const saveProfile = async (p) => {
    await api("/profile", { method: "PUT", body: p, token });
    setProfile(p);
  };

  return tab === "profile" ? (
    profile ? (
      <Profile user={user} profile={profile} onSave={saveProfile} />
    ) : (
      <div className="dash">Loading your profile…</div>
    )
  ) : (
    <Jobs
      user={user}
      token={token}
      profile={profile}
      goProfile={() => setTab("profile")}
    />
  );
}

function Profile({ user, profile, onSave }) {
  const [p, setP] = useState(profile);
  const [skill, setSkill] = useState("");
  const [err, setErr] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => {
    setP({ ...p, [k]: e.target.value });
    setSaved(false);
  };

  const addSkill = () => {
    const s = skill.trim().replace(/,$/, "");
    if (!s) return;
    if (p.skills.length >= 12) return setErr("You can add up to 12 skills.");
    if (!p.skills.some((x) => x.toLowerCase() === s.toLowerCase()))
      setP({ ...p, skills: [...p.skills, s] });
    setSkill("");
    setErr("");
    setSaved(false);
  };

  const pickCv = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!/\.(pdf|docx?)$/i.test(file.name))
      return setErr("Upload your CV as a PDF or Word file.");
    if (file.size > MAX_CV) return setErr("Your CV must be 2 MB or smaller.");
    const r = new FileReader();
    r.onload = () => {
      setP((x) => ({
        ...x,
        cv: { name: file.name, size: file.size, data: r.result },
      }));
      setErr("");
      setSaved(false);
    };
    r.onerror = () => setErr("We could not read that file. Try another.");
    r.readAsDataURL(file);
  };

  const save = async () => {
    const miss = missingRequired(p);
    if (miss.length) return setErr("Add your " + miss.join(", ") + " to save.");
    setBusy(true);
    try {
      await onSave({
        ...p,
        expectedSalary: p.expectedSalary === "" ? "" : +p.expectedSalary,
      });
      setSaved(true);
      setErr("");
    } catch (e) {
      setErr(e.message);
    }
    setBusy(false);
  };

  const items = checklist(p);
  const done = items.filter((i) => i[1]).length;
  const pct = Math.round((done / items.length) * 100);

  return (
    <div className="pf">
      <div className="card">
        <h2 style={{ fontSize: 26 }}>My profile</h2>
        <p className="sub">
          Employers see this when you apply. Keep it short and specific.
        </p>

        <label htmlFor="hl">Professional headline</label>
        <input
          id="hl"
          className="f"
          placeholder="e.g. Customer service agent with 3 years in telecoms"
          value={p.headline}
          onChange={set("headline")}
        />
        <div className="two">
          <div>
            <label htmlFor="ph">Phone number</label>
            <input
              id="ph"
              className="f"
              type="tel"
              placeholder="0712 345 678"
              value={p.phone}
              onChange={set("phone")}
            />
          </div>
          <div>
            <label htmlFor="lc">Where you are based</label>
            <select
              id="lc"
              className="f"
              value={p.location}
              onChange={set("location")}
            >
              {LOCATIONS.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ex">Years of experience</label>
            <input
              id="ex"
              className="f"
              type="number"
              min="0"
              max="50"
              value={p.experience}
              onChange={set("experience")}
            />
          </div>
          <div>
            <label htmlFor="ed">Highest education</label>
            <select
              id="ed"
              className="f"
              value={p.education}
              onChange={set("education")}
            >
              <option value="">Select</option>
              {EDUCATION.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="es">Expected salary (KES / month)</label>
            <input
              id="es"
              className="f"
              type="number"
              min="0"
              step="1000"
              value={p.expectedSalary}
              onChange={set("expectedSalary")}
            />
          </div>
          <div>
            <label htmlFor="lk">LinkedIn or portfolio link</label>
            <input
              id="lk"
              className="f"
              type="url"
              placeholder="https://"
              value={p.link}
              onChange={set("link")}
            />
          </div>
        </div>

        <label htmlFor="sk">Skills</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            id="sk"
            className="f"
            placeholder="Type a skill and press Enter"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addSkill();
              }
            }}
          />
          <button className="btn ghost" onClick={addSkill}>
            Add
          </button>
        </div>
        {p.skills.length > 0 && (
          <div className="chips">
            {p.skills.map((s) => (
              <span className="chip" key={s}>
                {s}
                <button
                  aria-label={"Remove " + s}
                  onClick={() =>
                    setP({ ...p, skills: p.skills.filter((x) => x !== s) })
                  }
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <label htmlFor="ab">Summary</label>
        <textarea
          id="ab"
          className="f"
          rows={5}
          maxLength={1200}
          placeholder="Tell employers about your work history and what you are looking for."
          value={p.about}
          onChange={set("about")}
        />
        <div className="hint">{p.about.length} / 1200</div>

        {err && (
          <div className="err" role="alert">
            {err}
          </div>
        )}
        <div
          style={{
            display: "flex",
            gap: 14,
            alignItems: "center",
            marginTop: 20,
          }}
        >
          <button className="btn teal" onClick={save} disabled={busy}>
            {busy ? "Saving…" : "Save profile"}
          </button>
          {saved && <span className="ok">Profile saved</span>}
        </div>
      </div>

      <div style={{ display: "grid", gap: 16 }}>
        <div className="card">
          <h3>Profile strength</h3>
          <div className="bar" aria-hidden="true">
            <i style={{ width: pct + "%" }} />
          </div>
          <div className="sub" style={{ marginBottom: 10 }}>
            {pct}% complete
          </div>
          <ul className="todo">
            {items.map(([label, ok, req]) => (
              <li key={label} className={ok ? "d" : ""}>
                <span className="ic">{ok ? "✓" : ""}</span>
                {label}
                {req && !ok && (
                  <span style={{ marginLeft: "auto", fontSize: 12 }}>
                    Required
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Your CV</h3>
          <p className="sub">PDF or Word, up to 2 MB.</p>
          {p.cv ? (
            <div className="file" style={{ marginBottom: 12 }}>
              <div className="ft">
                {/\.pdf$/i.test(p.cv.name) ? "PDF" : "DOC"}
              </div>
              <div>
                <div className="nm">{p.cv.name}</div>
                <small>{p.cv.size ? fmtSize(p.cv.size) : ""}</small>
              </div>
            </div>
          ) : (
            <div className="drop">
              <p>No CV uploaded yet.</p>
            </div>
          )}
          <label
            className="btn ghost sm"
            style={{
              display: "inline-block",
              marginTop: 12,
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            {p.cv ? "Replace CV" : "Upload CV"}
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={pickCv}
              style={{ position: "absolute", opacity: 0, width: 1, height: 1 }}
            />
          </label>
          {p.cv && (
            <button
              className="link"
              style={{ marginLeft: 14, fontSize: 14 }}
              onClick={() => {
                setP({ ...p, cv: null });
                setSaved(false);
              }}
            >
              Remove
            </button>
          )}
          <div className="hint">Remember to save after uploading.</div>
        </div>
      </div>
    </div>
  );
}

function Jobs({ user, token, profile, goProfile }) {
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const [types, setTypes] = useState([]);
  const [levels, setLevels] = useState([]);
  const [minPay, setMinPay] = useState(0);
  const [open, setOpen] = useState(null);
  const [list, setList] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [error, setError] = useState("");

  const toggle = (arr, set, v) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  useEffect(() => {
    api("/applications/mine", { token })
      .then((r) => setAppliedIds(r.jobIds))
      .catch(() => {});
  }, [token]);

  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (loc) p.set("location", loc);
    if (types.length) p.set("type", types.join(","));
    if (levels.length) p.set("level", levels.join(","));
    if (minPay) p.set("minSalary", minPay);
    const t = setTimeout(() => {
      api("/jobs?" + p, { token })
        .then((r) => {
          setList(r);
          setError("");
        })
        .catch((e) => setError(e.message));
    }, 250);
    return () => clearTimeout(t);
  }, [q, loc, types, levels, minPay, token]);

  const applyTo = async (job, note) => {
    try {
      await api("/jobs/" + job.id + "/apply", {
        method: "POST",
        body: { note },
        token,
      });
      setAppliedIds((ids) => [...ids, job.id]);
    } catch (e) {
      setError(e.message);
      setOpen(null);
    }
  };

  const reset = () => {
    setQ("");
    setLoc("");
    setTypes([]);
    setLevels([]);
    setMinPay(0);
  };
  const applied = (j) => appliedIds.includes(j.id);

  return (
    <>
      <div className="searchbar">
        <input
          aria-label="Search jobs"
          placeholder="Search job title or company"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          aria-label="Location"
          value={loc}
          onChange={(e) => setLoc(e.target.value)}
        >
          <option value="">All locations</option>
          {LOCATIONS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      <div className="body">
        <aside className="side">
          <div className="promo">
            <h3>Get your best profession with KaziNet</h3>
            <button onClick={reset}>Clear filters</button>
          </div>
          <h3>Filters</h3>
          <div className="grp">
            <div className="gl">Job type</div>
            {TYPES.map((t) => (
              <label className="chk" key={t}>
                <input
                  type="checkbox"
                  checked={types.includes(t)}
                  onChange={() => toggle(types, setTypes, t)}
                />
                {t}
              </label>
            ))}
          </div>
          <div className="grp">
            <div className="gl">Experience level</div>
            {LEVELS.map((t) => (
              <label className="chk" key={t}>
                <input
                  type="checkbox"
                  checked={levels.includes(t)}
                  onChange={() => toggle(levels, setLevels, t)}
                />
                {t}
              </label>
            ))}
          </div>
          <div className="grp">
            <div className="gl">Minimum salary: {kes(minPay)}/mo</div>
            <input
              type="range"
              min="0"
              max="250000"
              step="5000"
              value={minPay}
              onChange={(e) => setMinPay(+e.target.value)}
              style={{ width: "100%", accentColor: "#14171f" }}
              aria-label="Minimum salary"
            />
          </div>
        </aside>
        <section>
          {profile && missingRequired(profile).length > 0 && (
            <div className="callout">
              <b>Your profile is incomplete.</b> Employers see it when you
              apply, so add your {missingRequired(profile).join(", ")} first.{" "}
              <button className="link" onClick={goProfile}>
                Complete profile
              </button>
            </div>
          )}
          <div className="head">
            <h2>Recommended jobs</h2>
            <span className="count">{list.length}</span>
          </div>
          {error && (
            <div className="err" role="alert">
              {error}
            </div>
          )}
          {list.length ? (
            <div className="grid">
              {list.map((j) => (
                <JobCard
                  key={j.id}
                  job={j}
                  applied={applied(j)}
                  onOpen={setOpen}
                />
              ))}
            </div>
          ) : (
            <div className="empty">
              No jobs match these filters. Try widening the salary or clearing a
              filter.
            </div>
          )}
        </section>
      </div>
      {open && (
        <JobModal
          job={open}
          user={user}
          profile={profile}
          applied={applied(open)}
          onClose={() => setOpen(null)}
          onProfile={goProfile}
          onApply={applyTo}
        />
      )}
    </>
  );
}

/* ---------- employer ---------- */
function PostForm({ onSave, onClose }) {
  const [f, setF] = useState({
    title: "",
    location: "Nairobi",
    type: "Full time",
    level: "Entry level",
    salary: "",
    desc: "",
  });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const save = () => {
    if (!f.title.trim() || !f.salary || !f.desc.trim())
      return setErr("Add a title, monthly salary and description.");
    onSave({ ...f, salary: +f.salary });
  };
  return (
    <div className="scrim" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="in">
          <h2>Post a job</h2>
          <label htmlFor="t">Job title</label>
          <input id="t" className="f" value={f.title} onChange={set("title")} />
          <div className="two" style={{ marginTop: 4 }}>
            <div>
              <label htmlFor="pl">Location</label>
              <select
                id="pl"
                className="f"
                value={f.location}
                onChange={set("location")}
              >
                {LOCATIONS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pt">Job type</label>
              <select
                id="pt"
                className="f"
                value={f.type}
                onChange={set("type")}
              >
                {TYPES.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pe">Experience</label>
              <select
                id="pe"
                className="f"
                value={f.level}
                onChange={set("level")}
              >
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ps">Salary (KES / month)</label>
              <input
                id="ps"
                className="f"
                type="number"
                min="0"
                value={f.salary}
                onChange={set("salary")}
              />
            </div>
          </div>
          <label htmlFor="d">Description</label>
          <textarea
            id="d"
            className="f"
            rows={4}
            value={f.desc}
            onChange={set("desc")}
          />
          {err && (
            <div className="err" role="alert">
              {err}
            </div>
          )}
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button className="btn" onClick={save}>
              Publish job
            </button>
            <button className="btn ghost" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApplicantDrawer({ a, job, onClose }) {
  const p = a.profile;
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div className="scrim right" onClick={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-label={a.name + " profile"}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <span className="count">Applied for {job.title}</span>
          <button className="btn ghost sm" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="dh">
          <div className="av">{initials(a.name)}</div>
          <div>
            <h2>{a.name}</h2>
            <p>{p?.headline || "No headline added"}</p>
          </div>
        </div>

        <div className="acts">
          <a className="btn teal sm" href={"mailto:" + a.email}>
            Email
          </a>
          {p?.phone && (
            <a
              className="btn ghost sm"
              href={"tel:" + p.phone.replace(/\s/g, "")}
            >
              Call {p.phone}
            </a>
          )}
          {p?.link && (
            <a
              className="btn ghost sm"
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              View link
            </a>
          )}
        </div>

        {!p ? (
          <div className="callout" style={{ marginTop: 18 }}>
            This applicant has not added profile details. You can reach them at{" "}
            {a.email}.
          </div>
        ) : (
          <>
            <div className="kv">
              <div>
                Location<b>{p.location || "Not given"}</b>
              </div>
              <div>
                Experience<b>{years(p.experience) || "Not given"}</b>
              </div>
              <div>
                Education<b>{p.education || "Not given"}</b>
              </div>
              <div>
                Expected salary
                <b>
                  {p.expectedSalary
                    ? kes(p.expectedSalary) + "/mo"
                    : "Not given"}
                </b>
              </div>
            </div>
            {a.note && (
              <div className="sec">
                <h3>Note with application</h3>
                <p>{a.note}</p>
              </div>
            )}
            {p.about && (
              <div className="sec">
                <h3>Summary</h3>
                <p>{p.about}</p>
              </div>
            )}
            {p.skills?.length > 0 && (
              <div className="sec">
                <h3>Skills</h3>
                <div className="chips" style={{ marginTop: 0 }}>
                  {p.skills.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="sec">
              <h3>CV</h3>
              {p.cv ? (
                <a
                  className="file"
                  href={p.cv.data || p.cv.url}
                  download={p.cv.name}
                >
                  <div className="ft">
                    {/\.pdf$/i.test(p.cv.name) ? "PDF" : "DOC"}
                  </div>
                  <div>
                    <div className="nm">{p.cv.name}</div>
                    <small>
                      Download{p.cv.size ? " · " + fmtSize(p.cv.size) : ""}
                    </small>
                  </div>
                </a>
              ) : (
                <p>No CV uploaded.</p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function Employer({ user, token }) {
  const [posting, setPosting] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [mine, setMine] = useState([]);
  const [error, setError] = useState("");

  const load = useCallback(
    () =>
      api("/employer/jobs", { token })
        .then(setMine)
        .catch((e) => setError(e.message)),
    [token],
  );

  useEffect(() => {
    load();
  }, [load]);

  const appsFor = (id) => mine.find((j) => j.id === id)?.applicants || [];
  const total = mine.reduce((n, j) => n + j.applicants.length, 0);
  const onPost = async (j) => {
    try {
      await api("/jobs", { method: "POST", body: j, token });
      setPosting(false);
      setError("");
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="dash">
      <div
        className="head"
        style={{ justifyContent: "space-between", marginBottom: 0 }}
      >
        <div>
          <h2>Hello, {user.name}</h2>
          <div className="sub">Here is how your hiring is going.</div>
        </div>
        <button className="btn" onClick={() => setPosting(true)}>
          Post a job
        </button>
      </div>
      <div className="stats">
        <div className="stat c1">
          <b>{mine.length}</b>Jobs posted
        </div>
        <div className="stat c2">
          <b>{total}</b>Total applicants
        </div>
        <div className="stat c0">
          <b>{mine.filter((j) => appsFor(j.id).length === 0).length}</b>
          Jobs awaiting applicants
        </div>
      </div>
      {error && (
        <div className="err" role="alert">
          {error}
        </div>
      )}
      <h3 style={{ marginBottom: 12 }}>Your jobs</h3>
      {mine.length === 0 && (
        <div className="empty">
          You have not posted any jobs yet. Choose Post a job to publish your
          first vacancy.
        </div>
      )}
      {mine.map((j) => {
        const apps = appsFor(j.id);
        return (
          <div className="jrow" key={j.id}>
            <div className="r">
              <div className={"dot c" + colorFor(j.id)} />
              <div className="grow">
                <b>{j.title}</b>
                <br />
                <small>
                  {j.location} · {j.type} · {kes(j.salary)}/mo · posted {j.date}
                </small>
              </div>
              <span className="count">
                {apps.length} applicant{apps.length === 1 ? "" : "s"}
              </span>
              <button
                className="btn ghost sm"
                onClick={() => setOpenId(openId === j.id ? null : j.id)}
                aria-expanded={openId === j.id}
              >
                {openId === j.id ? "Hide" : "View applicants"}
              </button>
            </div>
            {openId === j.id && (
              <div className="apps">
                {apps.length === 0 && (
                  <div style={{ padding: "12px 0 0", color: "#667085" }}>
                    No one has applied yet.
                  </div>
                )}
                {apps.map((a, i) => (
                  <div className="app" key={i}>
                    <div className="av">{initials(a.name)}</div>
                    <div className="info">
                      <b>{a.name}</b>
                      <div className="hd">
                        {a.profile?.headline || "No profile details added"}
                      </div>
                      <small>
                        {[
                          a.profile?.location,
                          years(a.profile?.experience),
                          a.profile?.education,
                        ]
                          .filter(Boolean)
                          .join(" · ") || a.email}
                      </small>
                      {a.profile?.skills?.length > 0 && (
                        <div className="chips">
                          {a.profile.skills.slice(0, 4).map((s) => (
                            <span className="chip plain" key={s}>
                              {s}
                            </span>
                          ))}
                          {a.profile.skills.length > 4 && (
                            <span className="chip plain">
                              +{a.profile.skills.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <button
                      className="btn sm"
                      onClick={() => setViewing({ a, job: j })}
                    >
                      View profile
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {posting && (
        <PostForm onClose={() => setPosting(false)} onSave={onPost} />
      )}
      {viewing && (
        <ApplicantDrawer
          a={viewing.a}
          job={viewing.job}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [tab, setTab] = useState("jobs");
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("kazinet"));
    } catch {
      return null;
    }
  });
  const onAuth = (s) => {
    localStorage.setItem("kazinet", JSON.stringify(s));
    setTab("jobs");
    setSession(s);
  };
  const logout = () => {
    localStorage.removeItem("kazinet");
    setSession(null);
  };

  return (
    <>
      <style>{css}</style>
      {!session ? (
        <Auth onAuth={onAuth} />
      ) : (
        <div className="shell">
          <Nav
            user={session.user}
            onLogout={logout}
            tab={tab}
            setTab={setTab}
          />
          {session.user.role === "employer" ? (
            <Employer user={session.user} token={session.token} />
          ) : (
            <SeekerHome
              user={session.user}
              token={session.token}
              tab={tab}
              setTab={setTab}
            />
          )}
        </div>
      )}
    </>
  );
}
