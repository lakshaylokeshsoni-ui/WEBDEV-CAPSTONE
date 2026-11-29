import { useState, useEffect } from "react";
import { Routes, Route, Navigate, NavLink, useNavigate } from "react-router-dom";
import { Home, Bell, MessageSquare, Wallet, ShieldCheck, LogOut, Building2, Users, Plus, CheckCircle2, Clock3, AlertCircle, Menu, X, KeyRound } from "lucide-react";
import { api } from "./api";
import { useAuth } from "./context/AuthContext";

function AuthPage() {
  const { login, register, busy } = useAuth(); const nav = useNavigate();
  const [mode, setMode] = useState("login"); const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    flat: ""
  }); const [error, setError] = useState("");
  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      if (mode === "login") {
        await login({
          email: form.email,
          password: form.password
        });
      } else {
        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          flat: form.flat
        });
      }

      nav("/");
    } catch (x) {
      setError(x.message);
    }
  }
  return <div className="auth-wrap"><div className="auth-art"><div className="brand"><span className="brand-icon"><Building2 /></span> SocietyHub</div><div className="art-copy"><span className="eyebrow">YOUR COMMUNITY, CONNECTED</span><h1>Good communities<br /><em>start here.</em></h1><p>One simple place for notices, maintenance, complaints and visitor access.</p><div className="art-stats"><div><b>01</b><small>One community</small></div><div><b>24/7</b><small>Peace of mind</small></div><div><b>100%</b><small>Connected</small></div></div></div><div className="art-orb orb-one" /><div className="art-orb orb-two" /></div><div className="auth-panel"><div className="auth-card"><span className="eyebrow">WELCOME TO SOCIETYHUB</span><h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2><p className="muted">{mode === "login" ? "Sign in to manage your community." : "Join your apartment community today."}</p>{error && <div className="error">{error}</div>}<form onSubmit={submit} className="form-stack">{mode === "register" && (
    <>
      <label>
        Full name
        <input
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={change}
          required
        />
      </label>

      <label>
        Flat / Unit number
        <input
          name="flat"
          placeholder="e.g. A-204"
          value={form.flat}
          onChange={change}
          required
        />
      </label>
    </>
  )}<label>Email address<input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={change} required /></label><label>Password<input name="password" type="password" minLength="8" placeholder="At least 8 characters" value={form.password} onChange={change} required /></label><button className="btn primary full" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button></form><p className="switch">{mode === "login" ? "New to SocietyHub?" : "Already have an account?"} <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create account" : "Sign in"}</button></p><small className="fine">By continuing, you agree to your society's community guidelines.</small></div></div></div>
}

function Protected({ children }) { const { user } = useAuth(); return user ? children : <Navigate to="/auth" replace />; }
function Shell({ children }) {
  const { user, logout } = useAuth(); const [open, setOpen] = useState(false);
  const links = [
  ["/", Home, "Overview"],
  ["/notices", Bell, "Notices"],
  ["/complaints", MessageSquare, "Complaints"],
  ["/dues", Wallet, "Maintenance dues"],
  ["/visitors", ShieldCheck, "Visitor passes"],
  ...(user.role === "admin"
    ? [["/guards", Users, "Create Guard"]]
    : [])
];
  return <div className="app-shell"><aside className={`sidebar ${open ? "show" : ""}`}><div className="brand"><span className="brand-icon"><Building2 /></span> SocietyHub</div><div className="side-label">WORKSPACE</div><nav>{links.map(([to, Icon, label]) => <NavLink end={to === "/"} to={to} key={to} onClick={() => setOpen(false)}><Icon size={18} />{label}</NavLink>)}</nav><div className="side-bottom"><div className="help-card"><div className="help-icon"><ShieldCheck /></div><b>Community first</b><p>Making everyday society life simpler.</p></div><button className="logout" onClick={logout}><LogOut size={17} /> Sign out</button></div></aside>{open && <div className="scrim" onClick={() => setOpen(false)} />}<main className="main-area"><header className="topbar"><button className="mobile-menu" onClick={() => setOpen(!open)}><Menu /></button><div><span className="crumb">SOCIETY / <b>{user.role.toUpperCase()}</b></span><h3>Community workspace</h3></div><div className="profile"><div className="avatar">{user.name?.[0]?.toUpperCase()}</div><div><b>{user.name}</b><small>{user.role}{user.flat ? ` · ${user.flat}` : ""}</small></div></div></header><div className="page-content">{children}</div></main></div>
}
function PageHead({ eyebrow, title, desc, children }) { return <div className="page-head"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>{children}</div>; }
function Stat({ icon: Icon, label, value, note, tone = "violet" }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20} /></div><div className="stat-label">{label}</div><strong>{value}</strong><small>{note}</small></div>; }
function Empty({ text }) { return <div className="empty"><div className="empty-icon"><Building2 /></div><b>Nothing here yet</b><span>{text}</span></div>; }
function Dashboard() {
  const { user } = useAuth(); const [data, setData] = useState({ notices: [], complaints: [], dues: [], visitors: [], stats: {} }); const [err, setErr] = useState("");
  useEffect(() => { Promise.all([api("/notices"), api("/complaints"), api("/dues"), api("/visitors")]).then(([notices, complaints, dues, visitors]) => setData({ notices, complaints, dues, visitors })).catch(e => setErr(e.message)); }, []);
  const pending = data.dues.filter(x => x.status === "Pending").length, unresolved = data.complaints.filter(x => x.status !== "Resolved").length;
  return <><PageHead eyebrow="YOUR SOCIETY AT A GLANCE" title={`Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"}, ${user.name.split(" ")[0]} 👋`} desc="Here's what's happening in your community today." /><div className="welcome-banner"><div><span className="eyebrow light">SOCIETYHUB COMMUNITY</span><h2>A better way to live<br />together.</h2><p>Stay informed, stay connected, feel at home.</p></div><div className="banner-graphic"><div className="building b1" /><div className="building b2" /><div className="building b3" /></div></div>{err && <div className="error">{err}</div>}<div className="stats-grid"><Stat icon={Bell} label="Latest notices" value={data.notices.length} note="Community updates" /><Stat icon={MessageSquare} label="Open complaints" value={unresolved} note="Need attention" tone="orange" /><Stat icon={Wallet} label="Pending dues" value={pending} note="Maintenance records" tone="pink" /><Stat icon={ShieldCheck} label="Visitor passes" value={data.visitors.length} note="Passes created" tone="green" /></div><div className="content-grid"><section className="panel"><div className="panel-head"><div><span className="eyebrow">STAY IN THE LOOP</span><h3>Latest notices</h3></div><NavLink to="/notices">View all ↗</NavLink></div>{data.notices.slice(0, 4).map(n => <div className="notice-row" key={n._id}><div className="notice-mark"><Bell size={17} /></div><div><b>{n.title}</b><p>{n.body}</p><small>{new Date(n.createdAt).toLocaleDateString()}</small></div><span className={`pill ${n.priority}`}>{n.priority}</span></div>)}{!data.notices.length && <Empty text="New society notices will appear here." />}</section><section className="panel"><div className="panel-head"><div><span className="eyebrow">QUICK OVERVIEW</span><h3>Recent activity</h3></div></div><div className="activity-list"><div><span className="activity-dot violet-dot" /><div><b>{data.complaints.length} complaints recorded</b><small>Track issues from submission to resolution</small></div></div><div><span className="activity-dot orange-dot" /><div><b>{pending} dues pending</b><small>Check your maintenance records</small></div></div><div><span className="activity-dot green-dot" /><div><b>{data.visitors.length} visitor passes</b><small>Visitor access activity</small></div></div></div><div className="tip-card"><KeyRound size={19} /><div><b>Visitor access made simple</b><p>Create a one-time pass code for your guest. It expires automatically.</p><NavLink to="/visitors">Create a pass →</NavLink></div></div></section></div></>;
}
function Notices() {
  const { user } = useAuth(); const [items, setItems] = useState([]), [form, setForm] = useState({ title: "", body: "", priority: "normal" }), [error, setError] = useState("");
  const load = () => api("/notices").then(setItems).catch(e => setError(e.message)); useEffect(() => { load(); }, []);
  async function submit(e) { e.preventDefault(); try { await api("/notices", { method: "POST", body: JSON.stringify(form) }); setForm({ title: "", body: "", priority: "normal" }); load(); } catch (e) { setError(e.message); } }
  async function remove(id) { try { await api(`/notices/${id}`, { method: "DELETE" }); load(); } catch (e) { setError(e.message); } }
  return <><PageHead eyebrow="COMMUNITY BULLETIN" title="Notices" desc="Important updates and announcements from your society." />{user.role === "admin" && <form className="panel form-panel" onSubmit={submit}><h3><Plus size={18} /> Publish a notice</h3><div className="two-fields"><label>Title<input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Notice title" /></label><label>Priority<select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}><option value="normal">Normal</option><option value="important">Important</option><option value="urgent">Urgent</option></select></label></div><label>Message<textarea required rows="3" value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} placeholder="Write your announcement…" /></label><button className="btn primary">Publish notice</button></form>}{error && <div className="error">{error}</div>}<div className="notice-grid">{items.map(n => <article className="notice-card" key={n._id}><div className="notice-card-top"><span className="notice-mark"><Bell size={18} /></span><span className={`pill ${n.priority}`}>{n.priority}</span></div><h3>{n.title}</h3><p>{n.body}</p><div className="card-foot"><span>{new Date(n.createdAt).toLocaleString()}</span>{user.role === "admin" && <button className="text-danger" onClick={() => remove(n._id)}>Delete</button>}</div></article>)}</div>{!items.length && <Empty text="No notices have been published yet." />}</>;
}
function Complaints() {
  const { user } = useAuth(); const [items, setItems] = useState([]), [form, setForm] = useState({ subject: "", description: "", category: "Plumbing" }), [error, setError] = useState("");
  const load = () => api("/complaints").then(setItems).catch(e => setError(e.message)); useEffect(() => { load(); }, []);
  async function submit(e) { e.preventDefault(); try { await api("/complaints", { method: "POST", body: JSON.stringify(form) }); setForm({ subject: "", description: "", category: "Plumbing" }); load(); } catch (e) { setError(e.message); } }
  async function update(id, status) { try { await api(`/complaints/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }); load(); } catch (e) { setError(e.message); } }
  return <><PageHead eyebrow="RESIDENT SUPPORT" title="Complaints" desc="Raise an issue and follow its progress until it's resolved." />{user.role === "resident" && <form className="panel form-panel" onSubmit={submit}><h3><Plus size={18} /> Raise a complaint</h3><div className="two-fields"><label>Subject<input required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="What needs attention?" /></label><label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{["Plumbing", "Electrical", "Housekeeping", "Security", "Other"].map(x => <option>{x}</option>)}</select></label></div><label>Description<textarea required rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe the issue…" /></label><button className="btn primary">Submit complaint</button></form>}{error && <div className="error">{error}</div>}<div className="panel table-panel"><div className="panel-head"><div><span className="eyebrow">ISSUE TRACKER</span><h3>{user.role === "resident" ? "Your complaints" : "All complaints"}</h3></div><span className="count-tag">{items.length} total</span></div>{items.length ? <div className="table-scroll"><table><thead><tr><th>Issue</th>{user.role !== "resident" && <th>Resident / Flat</th>}<th>Category</th><th>Submitted</th><th>Status</th>{user.role === "admin" && <th>Update</th>}</tr></thead><tbody>{items.map(x => <tr key={x._id}><td><b>{x.subject}</b><small className="cell-sub">{x.description}</small></td>{user.role !== "resident" && <td>{x.resident?.name}<small className="cell-sub">{x.flat}</small></td>}<td>{x.category}</td><td>{new Date(x.createdAt).toLocaleDateString()}</td><td><span className={`status ${x.status.toLowerCase().replace(" ", "-")}`}>{x.status}</span></td>{user.role === "admin" && <td><select className="compact-select" value={x.status} onChange={e => update(x._id, e.target.value)}>{["Pending", "In Progress", "Resolved"].map(s => <option>{s}</option>)}</select></td>}</tr>)}</tbody></table></div> : <Empty text="Complaints submitted by residents will appear here." />}</div></>;
}
function Dues() {
  const { user } = useAuth(); const [items, setItems] = useState([]), [form, setForm] = useState({ month: new Date().toISOString().slice(0, 7), amount: "" }), [error, setError] = useState("");
  const load = () => api("/dues").then(setItems).catch(e => setError(e.message)); useEffect(() => { load(); }, []);
  async function generate(e) { e.preventDefault(); try { const r = await api("/dues/generate", { method: "POST", body: JSON.stringify(form) }); setError(r.message); load(); } catch (e) { setError(e.message); } }
  async function pay(id) { try { await api(`/dues/${id}/pay`, { method: "PATCH" }); load(); } catch (e) { setError(e.message); } }
  const total = items.reduce((s, x) => s + x.amount, 0), pending = items.filter(x => x.status === "Pending").reduce((s, x) => s + x.amount, 0);
  return <><PageHead eyebrow="MAINTENANCE & BILLING" title="Maintenance dues" desc="A clear view of monthly contributions and payment status." /><div className="stats-grid two-stats"><Stat icon={Wallet} label="Total listed" value={`₹${total.toLocaleString("en-IN")}`} note={`${items.length} records`} /><Stat icon={Clock3} label="Pending amount" value={`₹${pending.toLocaleString("en-IN")}`} note={`${items.filter(x => x.status === "Pending").length} pending`} tone="orange" /></div>{user.role === "admin" && <form className="panel form-panel inline-form" onSubmit={generate}><div><h3>Generate monthly dues</h3><p className="muted">Creates one due record for each resident. Existing records are skipped.</p></div><label>Month<input type="month" required value={form.month} onChange={e => setForm({ ...form, month: e.target.value })} /></label><label>Amount (₹)<input type="number" min="1" required value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="e.g. 2500" /></label><button className="btn primary">Generate dues</button></form>}{error && <div className="notice-info">{error}</div>}<div className="panel table-panel"><div className="panel-head"><div><span className="eyebrow">PAYMENT OVERVIEW</span><h3>{user.role === "resident" ? "Your payment history" : "Pending dues list"}</h3></div></div>{items.length ? <div className="table-scroll"><table><thead><tr><th>Month</th>{user.role !== "resident" && <th>Resident / Flat</th>}<th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>{items.map(x => <tr key={x._id}><td><b>{x.month}</b></td>{user.role !== "resident" && <td>{x.resident?.name}<small className="cell-sub">{x.flat}</small></td>}<td>₹{x.amount.toLocaleString("en-IN")}</td><td><span className={`status ${x.status.toLowerCase()}`}>{x.status}</span></td><td>{x.status === "Pending" && <button className="btn small-btn" onClick={() => pay(x._id)}>{user.role === "resident" ? "Mark paid" : "Mark paid"}</button>}{x.status === "Paid" && <span className="muted">Completed</span>}</td></tr>)}</tbody></table></div> : <Empty text="No maintenance dues have been generated yet." />}</div></>;
}
function Visitors() {
  const { user } = useAuth(); const [items, setItems] = useState([]), [form, setForm] = useState({ visitorName: "", purpose: "Personal visit", validityHours: 4 }), [code, setCode] = useState(""), [verify, setVerify] = useState(""), [result, setResult] = useState(null), [error, setError] = useState("");
  const load = () => api("/visitors").then(setItems).catch(e => setError(e.message)); useEffect(() => { load(); }, []);
  async function create(e) { e.preventDefault(); try { const r = await api("/visitors", { method: "POST", body: JSON.stringify(form) }); setCode(r.code); setForm({ visitorName: "", purpose: "Personal visit", validityHours: 4 }); load(); } catch (e) { setError(e.message); } }
  async function check(e) { e.preventDefault(); setResult(null); try { const r = await api("/visitors/verify", { method: "POST", body: JSON.stringify({ code: verify }) }); setResult(r); setVerify(""); load(); } catch (e) { setResult({ valid: false, message: e.message }); } }
  return <><PageHead eyebrow="GUEST ACCESS" title="Visitor passes" desc="Secure, time-limited visitor access for a smoother gate experience." /><div className="content-grid visitor-grid">{user.role === "resident" && <form className="panel form-panel" onSubmit={create}><h3><ShieldCheck size={19} /> Create a visitor pass</h3><label>Visitor name<input required value={form.visitorName} onChange={e => setForm({ ...form, visitorName: e.target.value })} placeholder="Guest's full name" /></label><label>Purpose<input value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} /></label><label>Valid for<select value={form.validityHours} onChange={e => setForm({ ...form, validityHours: Number(e.target.value) })}><option value={1}>1 hour</option><option value={4}>4 hours</option><option value={8}>8 hours</option><option value={12}>12 hours</option><option value={24}>24 hours</option></select></label><button className="btn primary full">Generate one-time pass</button>{code && <div className="pass-code"><small>SHARE THIS ONE-TIME CODE WITH YOUR GUEST</small><strong>{code}</strong><span>It can be used once before expiry.</span><button type="button" className="copy-btn" onClick={() => navigator.clipboard?.writeText(code)}>Copy code</button></div>}</form>}{user.role === "guard" && <form className="panel form-panel verify-panel" onSubmit={check}><div className="verify-symbol"><ShieldCheck size={28} /></div><span className="eyebrow">GATE SECURITY</span><h3>Verify visitor pass</h3><p className="muted">Enter the one-time code shared by the resident.</p><label>Visitor pass code<input className="code-input" value={verify} onChange={e => setVerify(e.target.value.toUpperCase())} placeholder="e.g. A1B2C3D4" maxLength="8" required /></label><button className="btn primary full">Verify & allow entry</button>{result && <div className={result.valid ? "success" : "error"}>{result.message}{result.valid && <p>{result.visitorName} · {result.resident} · {result.flat}</p>}</div>}</form>}<section className="panel table-panel"><div className="panel-head"><div><span className="eyebrow">PASS ACTIVITY</span><h3>{user.role === "resident" ? "Your visitor passes" : "Recent visitor passes"}</h3></div></div>{items.length ? <div className="pass-list">{items.map(x => <div className="pass-row" key={x._id}><div className="notice-mark"><Users size={18} /></div><div className="pass-info"><b>{x.visitorName}</b><small>{user.role !== "resident" ? `${x.resident?.name || ""} · ${x.resident?.flat || ""} · ` : ""}{x.purpose}</small><small>Expires {new Date(x.expiresAt).toLocaleString()}</small></div><span className={`status ${x.usedAt ? "resolved" : new Date(x.expiresAt) < new Date() ? "pending" : "in-progress"}`}>{x.usedAt ? "Used" : new Date(x.expiresAt) < new Date() ? "Expired" : "Active"}</span></div>)}</div> : <Empty text="Visitor passes will appear here." />}</section></div>{error && <div className="error">{error}</div>}</>;
}


function Guards() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function change(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      const data = await api("/auth/create-guard", {
        method: "POST",
        body: JSON.stringify(form)
      });

      setSuccess(
        `${data.message}: ${data.user.name} (${data.user.email})`
      );

      setForm({
        name: "",
        email: "",
        password: ""
      });
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHead
        eyebrow="SECURITY MANAGEMENT"
        title="Create Guard Account"
        desc="Add security guards to your society and give them secure login access."
      />

      <div className="panel form-panel" style={{ maxWidth: "650px" }}>
        <h3>
          <Users size={19} /> New Guard Details
        </h3>

        {success && <div className="success">{success}</div>}
        {error && <div className="error">{error}</div>}

        <form className="form-stack" onSubmit={submit}>
          <label>
            Guard full name
            <input
              name="name"
              value={form.name}
              onChange={change}
              placeholder="Enter guard name"
              required
            />
          </label>

          <label>
            Email address
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={change}
              placeholder="guard@example.com"
              required
            />
          </label>

          <label>
            Temporary password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={change}
              placeholder="Minimum 8 characters"
              minLength={8}
              required
            />
          </label>

          <button
            className="btn primary"
            disabled={busy}
            type="submit"
          >
            {busy ? "Creating account..." : "Create Guard Account"}
          </button>
        </form>
      </div>
    </>
  );
}



function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route
        path="/auth"
        element={user ? <Navigate to="/" replace /> : <AuthPage />}
      />

      <Route
        path="*"
        element={
          <Protected>
            <Shell>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/notices" element={<Notices />} />
                <Route path="/complaints" element={<Complaints />} />
                <Route path="/dues" element={<Dues />} />
                <Route path="/visitors" element={<Visitors />} />

                <Route
                  path="/guards"
                  element={
                    user?.role === "admin"
                      ? <Guards />
                      : <Navigate to="/" replace />
                  }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Shell>
          </Protected>
        }
      />
    </Routes>
  );
}

export default App;


