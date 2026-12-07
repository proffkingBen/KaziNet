import { useState, useEffect, useCallback } from "react";

/* ---------- styles ---------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Inter:wght@400;500;600&display=swap');
:root{--ink:#111318;--paper:#f6f7f9;--line:#e3e6ec;--muted:#6b7280;--teal:#0f766e;--sun:#fca311}
*{box-sizing:border-box}
body{margin:0;background:#dfe3ec;color:var(--ink);font-family:Inter,system-ui,sans-serif}
h1,h2,h3{font-family:'Bricolage Grotesque',Inter,sans-serif;margin:0}
button{font:inherit;cursor:pointer}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--sun);outline-offset:1px}
.shell{max-width:1180px;margin:20px auto;background:#fff;border-radius:22px;overflow:hidden;min-height:calc(100vh - 40px)}
.nav{background:var(--ink);color:#fff;padding:16px 28px;display:flex;align-items:center;gap:20px}
.logo{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:22px}
.logo span{color:#5eead4}
.nav .sp{flex:1}
.who{font-size:14px;color:#cbd0da}
.pill{border:1px solid #3a3f4b;background:transparent;color:#fff;border-radius:99px;padding:7px 14px;font-size:13px}
.searchbar{background:var(--ink);padding:0 28px 22px;display:flex;gap:12px;flex-wrap:wrap}
.searchbar input,.searchbar select{background:#1d2028;border:1px solid #2c303b;color:#fff;border-radius:10px;padding:12px 14px;font:inherit;min-width:160px}
.searchbar input{flex:1;min-width:220px}
.body{display:grid;grid-template-columns:240px 1fr;gap:28px;padding:28px}
.side h3{font-size:16px;margin:0 0 10px}
.side .grp{margin-bottom:22px}
.side .gl{font-size:12px;color:var(--muted);margin-bottom:8px}
.chk{display:flex;gap:8px;align-items:center;font-size:14px;margin:7px 0}
.chk input{accent-color:var(--ink);width:16px;height:16px}
.promo{background:var(--ink);color:#fff;border-radius:16px;padding:20px;margin-bottom:24px}
.promo h3{font-size:20px;margin-bottom:12px}
.promo button{width:100%;border:0;background:#7dd3fc;border-radius:99px;padding:10px;font-weight:600}
.head{display:flex;align-items:center;gap:12px;margin-bottom:18px}
.head h2{font-size:28px}
.count{border:1px solid var(--line);border-radius:99px;padding:3px 12px;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
.jc{border:1px solid var(--line);border-radius:18px;padding:8px;background:#fff}
.jc .top{border-radius:12px;padding:14px;min-height:190px;display:flex;flex-direction:column}
.jc .date{background:#fff;border-radius:99px;font-size:12px;padding:4px 10px;align-self:flex-start;font-weight:500}
.jc .co{font-size:13px;margin-top:16px}
.jc .row{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.jc h3{font-size:19px;line-height:1.2;margin-top:2px}
.badge{width:36px;height:36px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:700;flex:none}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:12px}
.tag{border:1px solid rgba(0,0,0,.2);border-radius:99px;font-size:11px;padding:3px 9px;background:rgba(255,255,255,.4)}
.jc .foot{display:flex;justify-content:space-between;align-items:center;padding:10px 8px 4px}
.jc .pay{font-weight:700;font-size:15px}
.jc .loc{font-size:12px;color:var(--muted)}
.dk{background:var(--ink);color:#fff;border:0;border-radius:10px;padding:9px 18px;font-weight:500}
.c0{background:#fdd9c2}.c1{background:#c8f0e1}.c2{background:#dccffa}.c3{background:#cfe6fb}.c4{background:#fbd3e6}.c5{background:#dde1ea}
.empty{padding:40px;text-align:center;color:var(--muted);border:2px dashed var(--line);border-radius:16px}
.scrim{position:fixed;inset:0;background:rgba(17,19,24,.55);display:grid;place-items:center;padding:20px;z-index:10}
.modal{background:#fff;border-radius:20px;max-width:560px;width:100%;max-height:90vh;overflow:auto;padding:8px}
.modal .top{border-radius:14px;padding:22px}
.modal .in{padding:18px 16px 14px}
.modal h2{font-size:26px;margin-top:6px}
.modal p{line-height:1.6;color:#374151}
.kv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.kv div{background:var(--paper);border-radius:10px;padding:10px 12px;font-size:13px}
.kv b{display:block;font-size:15px;margin-top:2px}
label{display:block;font-weight:500;font-size:14px;margin:12px 0 6px}
.f{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:9px;font:inherit;background:#fff}
.btn{border:0;background:var(--ink);color:#fff;border-radius:10px;padding:12px 20px;font-weight:500}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}
.err{color:#b42318;font-size:14px;margin-top:10px}
.ok{color:var(--teal);font-weight:600}
.auth{max-width:440px;margin:60px auto;padding:0 20px}
.auth .logo{color:var(--ink);font-size:30px}.auth .logo span{color:var(--teal)}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}
.seg button{border:2px solid var(--line);background:#fff;border-radius:12px;padding:14px;text-align:left}
.seg button.on{border-color:var(--teal);background:#effaf8}
.seg small{display:block;color:var(--muted);margin-top:2px}
.link{background:none;border:0;color:var(--teal);padding:0}
.dash{padding:28px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;margin:18px 0 28px}
.stat{border-radius:16px;padding:18px}
.stat b{display:block;font-family:'Bricolage Grotesque',sans-serif;font-size:36px}
.jrow{border:1px solid var(--line);border-radius:14px;margin-bottom:12px;overflow:hidden}
.jrow .r{display:flex;align-items:center;gap:14px;padding:14px 16px;flex-wrap:wrap}
.jrow .dot{width:12px;height:36px;border-radius:6px}
.jrow .grow{flex:1;min-width:160px}
.jrow .grow small{color:var(--muted)}
.apps{background:var(--paper);padding:6px 16px 14px}
.app{display:flex;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:14px}
.app:last-child{border:0}
.av{width:34px;height:34px;border-radius:50%;background:var(--teal);color:#fff;display:grid;place-items:center;font-weight:600;flex:none}
.app small{color:var(--muted);display:block}
@media(max-width:820px){.body{grid-template-columns:1fr}.shell{margin:0;border-radius:0}}
`;

/* ---------- sample data ---------- */
const TYPES = ["Full time", "Part time", "Contract", "Internship"];
const LEVELS = ["Entry level", "Mid level", "Senior level"];
const LOCATIONS = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Eldoret",
  "Remote",
];

const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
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
const initials = (s) =>
  s
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ---------- small parts ---------- */
function Nav({ user, onLogout }) {
  return (
    <header className="nav">
      <div className="logo">
        Kazi<span>Net</span>
      </div>
      <div className="sp" />
      <span className="who">
        {user.name} · {user.role === "employer" ? "Employer" : "Job seeker"}
      </span>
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
      <p style={{ color: "#6b7280", margin: "4px 0 20px" }}>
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

function JobCard({ job, onOpen }) {
  return (
    <article className="jc">
      <div className={"top c" + (job.id % 6)}>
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
        <button className="dk" onClick={() => onOpen(job)}>
          Details
        </button>
      </div>
    </article>
  );
}

function JobModal({ job, user, applied, onApply, onClose }) {
  const [note, setNote] = useState("");
  return (
    <div className="scrim" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-label={job.title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={"top c" + (job.id % 6)}>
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
              <p className="ok">You applied to this job.</p>
            ) : (
              <>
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
                  <button className="btn" onClick={() => onApply(job, note)}>
                    Apply now
                  </button>
                  <button className="btn ghost" onClick={onClose}>
                    Close
                  </button>
                </div>
              </>
            ))}
          {(user.role !== "seeker" || applied) && (
            <button className="btn ghost" onClick={onClose}>
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- seeker ---------- */
function Seeker({ user, token }) {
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
              style={{ width: "100%", accentColor: "#111318" }}
              aria-label="Minimum salary"
            />
          </div>
        </aside>
        <section>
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
                <JobCard key={j.id} job={j} onOpen={setOpen} />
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
          applied={applied(open)}
          onClose={() => setOpen(null)}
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
          <div className="kv" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <label>Location</label>
              <select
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
              <label>Job type</label>
              <select className="f" value={f.type} onChange={set("type")}>
                {TYPES.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Experience</label>
              <select className="f" value={f.level} onChange={set("level")}>
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label>Salary (KES / month)</label>
              <input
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

function Employer({ user, token }) {
  const [posting, setPosting] = useState(false);
  const [openId, setOpenId] = useState(null);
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
      <div className="head" style={{ justifyContent: "space-between" }}>
        <div>
          <h2>Hello, {user.name}</h2>
          <div style={{ color: "#6b7280" }}>
            Here is how your hiring is going.
          </div>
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
          <b>{mine.filter((j) => appsFor(j.id).length === 0).length}</b>Jobs
          awaiting applicants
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
              <div className={"dot c" + (j.id % 6)} />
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
                className="btn ghost"
                onClick={() => setOpenId(openId === j.id ? null : j.id)}
              >
                {openId === j.id ? "Hide" : "View applicants"}
              </button>
            </div>
            {openId === j.id && (
              <div className="apps">
                {apps.length === 0 && (
                  <div style={{ padding: "12px 0", color: "#6b7280" }}>
                    No one has applied yet.
                  </div>
                )}
                {apps.map((a, i) => (
                  <div className="app" key={i}>
                    <div className="av">{initials(a.name)}</div>
                    <div>
                      <b>{a.name}</b>
                      <small>{a.email}</small>
                      {a.note && <div>{a.note}</div>}
                    </div>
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
    </div>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("kazinet"));
    } catch {
      return null;
    }
  });
  const onAuth = (s) => {
    localStorage.setItem("kazinet", JSON.stringify(s));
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
          <Nav user={session.user} onLogout={logout} />
          {session.user.role === "employer" ? (
            <Employer user={session.user} token={session.token} />
          ) : (
            <Seeker user={session.user} token={session.token} />
          )}
        </div>
      )}
    </>
  );
}
