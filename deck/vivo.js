/* Vivo — animações das aulas da prof.ª Lais: código que se digita, cenas com roteiro, pacotes que voam, quizzes.
   Usar depois do deck.js. Tudo que uma cena agenda é cancelado sozinho quando o slide sai da tela. */
(() => {
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const palco = () => document.getElementById("stage");

  /* ---------- realce de sintaxe ---------- */
  const PAL = {
    py: "def return if elif else for while in is not and or import from as try except with None True False class pass global",
    js: "const let var function return if else for of in new import from",
    java: "public class static void String new return if else int",
    cs: "using var new return if else int string",
    php: "echo function return if else foreach as",
    sql: "SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE AND OR"
  };
  function tokens(cod, ling = "py") {
    const kw = new Set((PAL[ling] || PAL.py).split(" "));
    const com = ling === "py" ? "#.*" : ling === "sql" ? "--.*" : "\\/\\/.*";
    const re = new RegExp(`(${com})|("(?:[^"\\n])*"?|'(?:[^'\\n])*'?)|(\\d+(?:\\.\\d+)?)|(@?[A-Za-z_À-ÿ$][\\wÀ-ÿ$]*)|([\\s\\S])`, "g");
    const saida = []; let m;
    while ((m = re.exec(cod))) {
      const depois = cod.slice(re.lastIndex);
      const cl = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : m[4] ? (kw.has(m[4]) ? "k" : m[4][0] === "@" ? "d" : /^\s*\(/.test(depois) ? "f" : "") : "";
      saida.push([cl, m[0]]);
    }
    return saida;
  }
  function pinta(toks, n = Infinity) {
    let h = "";
    for (const [cl, t] of toks) {
      if (n <= 0) break;
      const p = esc(t.slice(0, n)); n -= t.length;
      h += cl ? `<span class="${cl}">${p}</span>` : p;
    }
    return h;
  }
  const realca = (cod, ling) => pinta(tokens(cod, ling));

  /* ---------- contexto de cena ---------- */
  const vivos = new Set();
  function contexto(slide) {
    let on = true, filho = null; const ts = new Set(), is = new Set(), limpa = [];
    const c = {
      slide, get vivo() { return on; },
      $: q => slide.querySelector(q), $$: q => [...slide.querySelectorAll(q)],
      depois(ms, f) { if (!on) return; const t = setTimeout(() => { ts.delete(t); f(); }, ms); ts.add(t); },
      espera: ms => new Promise(ok => c.depois(ms, ok)),
      cada(ms, f) { const t = setInterval(f, ms); is.add(t); },
      quadro(f) { let u = performance.now(); const l = t => { if (!on) return; f(Math.min(.05, (t - u) / 1000), t); u = t; requestAnimationFrame(l); }; requestAnimationFrame(l); },
      aoFim: f => limpa.push(f),
      nova() { filho?.fim(); return (filho = contexto(slide)); },
      fim() { if (!on) return; on = false; filho?.fim(); ts.forEach(clearTimeout); is.forEach(clearInterval); limpa.forEach(f => f()); vivos.delete(c); },
      digita: (el, cod, o) => digita(c, el, cod, o),
      voa: (el, de, para, o) => voa(c, el, de, para, o)
    };
    vivos.add(c); return c;
  }
  function cena(id, fn) { Deck.on(id, { entra(s) { const c = contexto(s); c.raiz = true; Promise.resolve(fn(c)).catch(e => console.error("cena " + id, e)); } }); }
  addEventListener("deck:entra", e => vivos.forEach(c => { if (c.slide !== e.detail.slide) c.fim(); }));
  /* reentrar no mesmo slide (visão geral) encerra a cena anterior */
  const on0 = Deck.on;
  Deck.on = (id, g) => { const ent = g.entra; if (ent) g.entra = s => { vivos.forEach(c => { if (c.slide === s && c.raiz) c.fim(); }); ent(s); }; on0(id, g); };

  /* ---------- digitar: letra por letra, com cursor e ritmo de gente. Clicar no código completa na hora ---------- */
  function digita(c, el, cod, { ling = "py", vel = 42, simples = false } = {}) {
    const toks = simples ? [["", cod]] : tokens(cod, ling);
    const vez = (el._vez = (el._vez || 0) + 1);
    let n = 0; el.classList.add("digitando"); el.dataset.semClique = "";
    return new Promise(ok => {
      const acaba = () => { el.innerHTML = pinta(toks); el.classList.remove("digitando"); delete el.dataset.semClique; el.onclick = null; ok(); };
      el.onclick = e => { e.stopPropagation(); if (el._vez === vez && c.vivo) n = cod.length; };
      const bate = () => {
        if (el._vez !== vez) return;
        if (n >= cod.length) return acaba();
        const ch = cod[n++];
        while (ch === " " && cod[n] === " ") n++;            /* recuo sai de uma vez, como no Tab */
        el.innerHTML = pinta(toks, n) + '<i class="caret"></i>';
        el.scrollTop = el.scrollHeight;
        c.depois(ch === "\n" ? vel * 4 : vel * (.55 + Math.random() * .9), bate);
      };
      bate();
    });
  }

  /* ---------- voar de um elemento até outro ---------- */
  function ponto(alvo) {
    if (Array.isArray(alvo)) return alvo;
    const p = palco().getBoundingClientRect(), k = p.width / Deck.W, r = alvo.getBoundingClientRect();
    return [(r.left + r.width / 2 - p.left) / k, (r.top + r.height / 2 - p.top) / k];
  }
  async function voa(c, el, de, para, { dur = 900, arco = 90, fica = false } = {}) {
    if (typeof el === "string") { const d = document.createElement("div"); d.className = "pacote"; d.innerHTML = el; el = d; }
    if (!el.isConnected) { c.slide.append(el); c.aoFim(() => el.remove()); }
    const [x1, y1] = ponto(de), [x2, y2] = ponto(para), mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - arco * 2, q = [];
    for (let i = 0; i <= 16; i++) { const t = i / 16, u = 1 - t;
      q.push({ transform: `translate(${u * u * x1 + 2 * u * t * mx + t * t * x2}px, ${u * u * y1 + 2 * u * t * my + t * t * y2}px) translate(-50%,-50%) scale(${t < .1 ? .5 + t * 5 : 1})` }); }
    el.style.left = el.style.top = "0";
    el.animate(q, { duration: dur, easing: "cubic-bezier(.45,.05,.35,1)", fill: "both" });
    await c.espera(dur); if (!fica) el.remove(); return el;
  }

  /* ---------- confete, balanço e quiz ---------- */
  function confete(x, y) {
    if (x?.getBoundingClientRect) { const r = x.getBoundingClientRect(); y = r.top + r.height / 2; x = r.left + r.width / 2; }
    const cores = ["#D7141D", "#0A8A94", "#C26A00", "#111214", "#128A4A"];
    for (let k = 0; k < 40; k++) {
      const i = document.createElement("i"); i.className = "confete"; i.style.cssText = `background:${cores[k % 5]};left:${x}px;top:${y}px`;
      document.body.append(i);
      const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260;
      i.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 260}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }],
        { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => i.remove();
    }
  }
  const treme = el => el.animate([{ transform: "translateX(-10px)" }, { transform: "translateX(10px)" }, { transform: "none" }], { duration: 260, iterations: 2 });
  const pula = el => el.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 380, easing: "cubic-bezier(.3,1.4,.5,1)" });
  function ligaQuiz(q, aoResponder) {
    [...q.querySelectorAll(".op")].forEach((op, n) => op.onclick = e => {
      e.stopPropagation();
      if (q.classList.contains("resolvido")) return;
      if (n === +q.dataset.certa) {
        op.classList.add("certo"); q.classList.add("resolvido"); confete(op);
        if (q.dataset.explica) document.querySelector(q.dataset.explica)?.classList.add("ve");
        aoResponder?.(true, op);
      } else { op.classList.add("errado"); setTimeout(() => op.classList.remove("errado"), 700); aoResponder?.(false, op); }
    });
  }
  function resetaQuiz(slide) {
    slide.querySelectorAll(".quiz").forEach(q => { q.classList.remove("resolvido"); q.querySelectorAll(".op").forEach(o => o.classList.remove("certo", "errado")); });
    slide.querySelectorAll(".explica").forEach(e => e.classList.remove("ve"));
  }
  const toque = (el, f) => (el.onclick = e => { e.stopPropagation(); f(e); });

  /* ===== peças comuns (aula 02 em diante) ===== */
  const um = (s, r = document) => r.querySelector(s), todos = (s, r = document) => [...r.querySelectorAll(s)];
  const pac = (t, cl = "") => { const d = document.createElement("div"); d.className = "pacote " + cl; d.innerHTML = t; return d; };
  /* cena que recebe o número do passo (setas / passador). Os passos vêm de <i data-passos="4"> */
  function passos(id, fn) {
    let c; cena(id, x => { c = x; });
    addEventListener("deck:passo", e => { if (e.detail.slide.id === id && c?.vivo && c.p !== e.detail.passo) { const antes = c.p ?? -1; c.p = e.detail.passo; fn(c, c.p, antes); } });
  }
  todos("[data-passos]").forEach(e => { e.style.display = "none"; for (let i = 1; i <= +e.dataset.passos; i++) e.insertAdjacentHTML("beforeend", `<i data-s="${i}"></i>`); });
  const FIG = {
    cel: '<svg viewBox="0 0 60 100"><rect x="2" y="2" width="56" height="96" rx="11" fill="#111214"/><rect x="8" y="12" width="44" height="72" rx="3" fill="#BFE3E5"/><rect x="14" y="22" width="32" height="7" rx="3" fill="#0A8A94"/><rect x="14" y="36" width="22" height="6" rx="3" fill="#fff"/><rect x="14" y="62" width="32" height="13" rx="4" fill="#D7141D"/><circle cx="30" cy="91" r="3.4" fill="#fff"/></svg>',
    srv: '<svg viewBox="0 0 84 100"><rect width="84" height="100" rx="9" fill="#111214"/>' + [8, 38, 68].map(y => `<rect x="8" y="${y}" width="68" height="24" rx="4" fill="#3A3F46"/><circle cx="66" cy="${y + 12}" r="4" fill="#4BE08A"/><circle cx="54" cy="${y + 12}" r="4" fill="#FFB84D"/><path d="M16 ${y + 12}h24" stroke="#8A948F" stroke-width="4" stroke-linecap="round"/>`).join("") + "</svg>",
    cabeca: '<g><path d="M26 -2q16 6 10 13l-12 3z" fill="#B97A52"/><circle r="31" fill="#C98B62"/><path d="M-31 6a31 31 0 0 1 56 -25q-16 9 -36 6q2 14 -8 22q-8 3 -12 -3z" fill="#2A1B14"/><circle cx="-6" cy="6" r="6" fill="#B97A52"/><g class="olhos"><circle cx="9" cy="-1" r="3.6" fill="#111"/><circle cx="23" cy="-1" r="3.2" fill="#111"/></g><path d="M8 15q9 7 17 -1" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/></g>'
  };
  FIG.chef = `<g class="vira"><g class="perna a"><path d="M-9 110v48h16" stroke="#C9CCC5" stroke-width="15" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g><g class="perna b"><path d="M9 110v48h16" stroke="#E8EAE3" stroke-width="15" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g><g class="corpo"><rect x="-34" y="32" width="68" height="92" rx="24" fill="#fff"/><path d="M-12 36q14 14 34 2l-6 16h-20z" fill="#D7141D"/>${FIG.cabeca}<path d="M-32 -14l62 -6v-16a19 19 0 0 0 -10 -33 24 24 0 0 0 -40 2 20 20 0 0 0 -14 34z" fill="#fff"/><g class="bracoC"><path d="M0 62l26 22 34 -14" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62" cy="69" r="9" fill="#C98B62"/></g></g></g>`;
  todos("[data-fig]").forEach(e => { e.innerHTML = FIG[e.dataset.fig]; });

  /* quiz com dois personagens trocando mensagens */
  function dupla(id, ida, volta) { let c; const s = document.getElementById(id);
    ligaQuiz(um(".quiz", s), async ok => { if (!ok) return; const r = c.nova(), a = um(".a", s), b = um(".b", s);
      for (let i = 0; i < 3; i++) { await r.voa(ida, a, b, { dur: 1000, arco: 50 }); pula(b); await r.espera(350); await r.voa(pac(volta, "volta"), b, a, { dur: 1000, arco: 50 }); pula(a); await r.espera(500); } });
    cena(id, x => { c = x; resetaQuiz(s); }); }
  /* quiz com uma cena própria depois do acerto: antes(c, caixa) monta, depois(c, caixa) anima */
  function quizCena(id, antes, depois) { let c; const s = document.getElementById(id), cx = um(".cena", s); ligaQuiz(um(".quiz", s), ok => ok && depois(c.nova(), cx)); cena(id, x => { c = x; resetaQuiz(s); antes(c, cx); }); }

  /* quiz final: precisa do bloco #final padrão */
  function quizFinal(Q, msg) {
    const $ = id => document.getElementById(id); let i, pts, c;
    async function mostra() { const [p, ops, certa] = Q[i], q = $("fQ"), r = c.nova(); $("fN").textContent = i + 1; $("fBar").style.width = i / Q.length * 100 + "%"; $("fProx").style.visibility = "hidden"; q.className = "quiz"; q.dataset.certa = certa;
      q.innerHTML = ops.map((o, k) => `<button class="op pop" style="--d:${500 + k * 130}"><span class="l">${"ABCD"[k]}</span><span>${esc(o)}</span></button>`).join(""); let errou = false;
      ligaQuiz(q, ok => { if (ok) { if (!errou) { pts++; pula($("fPts")); } $("fPts").textContent = pts; $("fProx").style.visibility = ""; } else errou = true; });
      await r.digita($("fP"), p, { simples: true, vel: 24 }); }
    function fim() { ["fP", "fQ"].forEach(id => ($(id).style.display = "none")); um("#final .rodape").style.display = "none"; $("fBar").style.width = "100%"; $("fRes").style.display = "block"; $("fNota").textContent = pts + "/" + Q.length; pula($("fNota"));
      $("fMsg").textContent = pts === Q.length ? msg : pts >= Q.length / 2 ? "Mandou bem! Revise o que errou 💪" : "Errar faz parte. Bora revisar juntos 🤝"; for (let k = 0; k < 4; k++) c.depois(k * 200, () => confete(innerWidth * (.2 + .2 * k), innerHeight / 3)); }
    function zera() { i = pts = 0; $("fPts").textContent = 0; $("fRes").style.display = "none"; ["fP", "fQ"].forEach(id => ($(id).style.display = "")); um("#final .rodape").style.display = ""; mostra(); }
    toque($("fProx"), () => { i++; i < Q.length ? mostra() : fim(); }); toque($("fDe"), zera); cena("final", x => { c = x; zera(); });
  }

  /* terminal em que se digita. aoRodar(comando, terminal) decide a resposta */
  function terminal(el, aoRodar) {
    el.classList.add("tm"); el.dataset.semClique = ""; el.innerHTML = '<div class="log"></div><div class="lin"><span class="pr"></span><input spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Linha de comando"></div>';
    const log = um(".log", el), pr = um(".pr", el), I = um("input", el);
    const t = { el, I, ocupado: false,
      escreve(h, cl = "") { log.insertAdjacentHTML("beforeend", `<div class="${cl}">${h}</div>`); while (log.children.length > 60) log.firstChild.remove(); el.scrollTop = el.scrollHeight; return log.lastChild; },
      prompt(h) { pr.innerHTML = h; el.scrollTop = el.scrollHeight; }, limpa() { log.innerHTML = ""; I.value = ""; t.ocupa(false); },
      ocupa(v) { t.ocupado = v; um(".lin", el).style.visibility = v ? "hidden" : ""; el.scrollTop = el.scrollHeight; },
      async roda(cmd) { if (t.ocupado) return; t.escreve(`<span class="pr">${pr.innerHTML}</span>${esc(cmd)}`); I.value = ""; await aoRodar(cmd, t); el.scrollTop = el.scrollHeight; },
      async digita(c, cmd, vel = 45) { if (t.ocupado) return; I.value = ""; for (const ch of cmd) { I.value += ch; await c.espera(vel * (.6 + Math.random() * .8)); } await c.espera(260); return t.roda(cmd); } };
    I.addEventListener("keydown", e => { if (e.key === "Enter") t.roda(I.value); if (e.ctrlKey && e.key.toLowerCase() === "c" && I.selectionStart === I.selectionEnd) { e.preventDefault(); t.roda("^C"); } });
    el.addEventListener("click", () => { if (!String(getSelection())) I.focus({ preventScroll: true }); });
    return t;
  }

  /* computador de mentira: pastas, venv, pip e python. st = shellNovo({...}) */
  const shellNovo = (base, extra = {}) => ({ base, path: [], fs: {}, pc: new Set(), venvs: {}, ativa: "", rodando: false, ...extra });
  const shellCwd = st => st.base + st.path.map(p => "\\" + p).join(""), shellDir = st => st.path.reduce((d, p) => d[p], st.fs);
  const shellPrompt = st => st.rodando ? "" : (st.ativa ? `<span class="v">(${st.ativa.split("\\").pop()})</span> ` : "") + `<span class="p">${shellCwd(st)}&gt;</span>`;
  const DEPS = { flask: ["flask-3.1.0", "jinja2", "werkzeug", "click"], requests: ["requests-2.32.3", "urllib3"], "python-dotenv": ["python-dotenv-1.0.1"], fdb: ["fdb-2.0.2"], bcrypt: ["bcrypt"], pyjwt: ["pyjwt"], pillow: ["pillow"], matplotlib: ["matplotlib"] };
  function shell(st, linha) {
    const s = linha.trim().replace(/\s+/g, " "), [cmd0, ...a] = s.split(" "), cmd = cmd0.toLowerCase(), arg = a.join(" "), dir = shellDir(st), R = (out, dica = "", ok = true, cl = "") => ({ out, dica, ok, cl: ok ? cl : "e", cmd });
    if (st.rodando) { if (s === "^C") { st.rodando = false; return R("^C", "<kbd>Ctrl + C</kbd> desligou o servidor. O terminal voltou a ser seu."); } return R("", "O servidor está <b>ocupando o terminal</b>. Para digitar de novo, aperte <kbd>Ctrl + C</kbd>.", false); }
    if (!s || s === "^C") return R("");
    const env = () => st.ativa ? st.venvs[st.ativa] : st.pc;
    if (cmd === "mkdir" || cmd === "md") { if (!arg) return R("A sintaxe do comando está incorreta.", "Faltou o <b>nome</b> da pasta: <code>mkdir nome</code>", false); if (/[<>:"|?*\\/]/.test(arg)) return R("A sintaxe do nome do arquivo, do nome do diretório ou do rótulo do volume está incorreta.", "Use só letras, números e tracinho no nome.", false);
      if (dir[arg]) return R(`Já existe uma subpasta ou um arquivo ${esc(arg)}.`, "A pasta <b>já existe</b>. Não precisa criar de novo.", false); dir[arg] = {}; return R("", "<code>mkdir</code> = <b>make directory</b>: criou a pasta."); }
    if (cmd === "cd" || cmd === "cd..") { const d = cmd === "cd.." ? ".." : arg; if (!d) return R(shellCwd(st), "Mostrou <b>onde você está</b>."); if (d === "..") { if (!st.path.length) return R("", "Aqui já é o começo do treino.", false); st.path.pop(); return R("", "<code>cd ..</code> <b>volta</b> uma pasta."); }
      if (typeof dir[d] !== "object" || dir[d].arq) return R("O sistema não pode encontrar o caminho especificado.", "Não dá para <b>entrar</b> numa pasta que <b>não existe</b> aqui. Primeiro <code>mkdir</code>!", false); st.path.push(d); st.aoEntrar?.(st, d); return R("", "<code>cd</code> = <b>change directory</b>: agora estamos <b>dentro</b> da pasta. Repare no caminho mudando. 👀"); }
    if (cmd === "dir" || cmd === "ls") { if (cmd === "ls") return R("'ls' não é reconhecido como um comando interno\nou externo, um programa operável ou um arquivo em lotes.", "<code>ls</code> é do Linux e do Mac. Aqui no Prompt do Windows é <code>dir</code>.", false); const n = Object.keys(dir); return R(n.length ? n.map(k => (typeof dir[k] === "object" && !dir[k].arq ? "&lt;DIR&gt;  " : "       ") + esc(k)).join("\n") : "Arquivo não encontrado", n.length ? "<code>dir</code> mostra <b>o que tem</b> nesta pasta." : "A pasta está <b>vazia</b>."); }
    if (cmd === "cls") return { ...R("", "Tela limpa! ✨"), limpa: true };
    if (/^(\.\\)?\.?venv\\scripts\\activate(\.bat)?$/i.test(s)) { const n = s.replace(/^\.\\(?=\.?venv)/i, "").split("\\")[0].toLowerCase(), k = shellCwd(st) + "\\" + n; if (!st.venvs[k]) return R(`O sistema não pode encontrar o caminho especificado.`, "Não existe venv para ligar aqui! Crie com <code>python -m venv venv</code>.", false); st.ativa = k; return R("", "Venv <b>ligada</b>! Viu o <b>(venv)</b> no começo da linha? É o sinal de que estamos dentro da caixinha."); }
    if (cmd === "deactivate" && st.ativa) { st.ativa = ""; return R("", "Venv <b>desligada</b>."); }
    if (cmd === "pip") {
      if (a[0] === "freeze") { const l = [...env()].join("\n"); if (/^freeze ?> ?requirements\.txt$/.test(arg)) { dir["requirements.txt"] = [...env()]; Object.defineProperty(dir["requirements.txt"], "arq", { value: true }); return env().size ? R("", "<code>pip freeze</code> lista o que está instalado e o <code>&gt;</code> salva no <b>requirements.txt</b>. É a “lista de compras” do projeto.") : R("", "O arquivo foi criado <b>vazio</b>: ainda não há bibliotecas instaladas aqui.", false); } return R(l, "A lista do que está instalado."); }
      if (a[0] === "install") { if (!a[1]) return R('ERROR: You must give at least one requirement to install (see "pip help install")', "Faltou dizer <b>qual</b> biblioteca: <code>pip install flask</code>", false);
        const nomes = a[1] === "-r" ? null : a.slice(1).map(x => x.toLowerCase()); if (!nomes) return dir[a[2]] ? R("Successfully installed " + dir[a[2]].join(" "), "Instalou tudo da lista de uma vez!") : R(`ERROR: Could not open requirements file: [Errno 2] No such file or directory: '${esc(a[2] || "")}'`, "A lista não está nesta pasta.", false);
        const ruim = nomes.find(n => !DEPS[n]); if (ruim) return R(`ERROR: Could not find a version that satisfies the requirement ${esc(ruim)} (from versions: none)\nERROR: No matching distribution found for ${esc(ruim)}`, "O pip não achou esse nome. Confira se <b>digitou certo</b>.", false);
        if (nomes.every(n => [...env()].some(p => p.startsWith(n)))) return R("Requirement already satisfied: " + nomes.join(", "), "Já estava instalado. Tudo certo!");
        nomes.forEach(n => env().add(DEPS[n][0])); const p = { ...R("Successfully installed " + nomes.flatMap(n => DEPS[n]).join(" "), st.ativa ? "O <b>pip</b> baixou da internet e guardou <b>dentro da venv</b>. 📦" : "Instalou, mas <b>fora da venv</b>: foi para o computador todo. Ligue a venv antes do <code>pip install</code>.", true, "g"), baixa: nomes[0] }; if (!st.ativa && st.querVenv) p.aviso = true; return p; } }
    if (cmd === "python" || cmd === "py") {
      if (arg === "--version" || arg === "-V") return R("Python 3.12.4", "É a <b>versão</b> do Python que está instalada."); 
      const v = arg.match(/^-m venv (\.?venv)$/i); if (v) { const k = shellCwd(st) + "\\" + v[1].toLowerCase(); if (st.querVenv && !st.path.length) return R("", "Cuidado: aqui você ainda está <b>fora</b> da pasta do projeto. Entre com <code>cd</code> primeiro.", false); st.venvs[k] ||= new Set(); dir[v[1].toLowerCase()] ||= {}; Object.defineProperty(dir[v[1].toLowerCase()], "caixa", { value: k, configurable: true }); return R("", "Criou a <b>venv</b>: uma “caixinha” só deste projeto, para guardar as bibliotecas dele."); }
      if (/\.py$/.test(arg)) { if (!dir[arg]) return R(`python: can't open file '${esc(shellCwd(st) + "\\" + arg)}': [Errno 2] No such file or directory`, "O Python não achou esse arquivo <b>nesta pasta</b>. Você está na pasta certa?", false);
        if (![...env()].some(p => p.startsWith("flask"))) return R(`Traceback (most recent call last):\n  File "${esc(shellCwd(st) + "\\" + arg)}", line 1, in &lt;module&gt;\n    from flask import Flask\nModuleNotFoundError: No module named 'flask'`, "O Python não achou o Flask. " + (st.ativa || !st.querVenv ? "Falta o <code>pip install flask</code>." : "A venv está <b>desligada</b> ou o Flask não foi instalado."), false);
        st.rodando = true; return { ...R(" * Serving Flask app 'app'\n * Debug mode: on\n * Running on http://127.0.0.1:5000\nPress CTRL+C to quit", "🎉 <b>Servidor no ar!</b> Abra <code>http://127.0.0.1:5000</code> no navegador. Para desligar: <kbd>Ctrl + C</kbd>.", true, "g"), ligou: true }; } }
    return R(`'${esc(cmd0)}' não é reconhecido como um comando interno\nou externo, um programa operável ou um arquivo em lotes.`, "O terminal não conhece essa palavra. Confira <b>letra por letra</b>: ele é bem exigente!", false);
  }
  /* roda no terminal com a barra de download do pip */
  async function shellMostra(c, t, st, cmd) {
    const r = shell(st, cmd);
    if (r.limpa) t.limpa();
    if (r.baixa) { t.ocupa(true); t.escreve("Collecting " + r.baixa); const b = t.escreve('  <span class="bar"></span> <span class="c"></span>'); for (let i = 1; i <= 20; i++) { b.children[0].style.width = i * 14 + "px"; b.children[1].textContent = i * 5 + "%"; await c.espera(55); } t.ocupa(false); }
    if (r.out) t.escreve(r.out, r.cl); t.prompt(shellPrompt(st)); return r;
  }
  /* desenha as pastas; o que é novo entra com animação */
  function arvore(el, st, raiz) {
    const vistos = (el._v ||= new Set()), agora = new Set(), aqui = st.path.join("/");
    const item = (id, ic, nome, dentro = "", cl = "") => { agora.add(id); return `<div class="${vistos.has(id) ? "" : "novo"} ${cl}"><span>${ic} ${esc(nome)}</span></div>${dentro ? `<div class="f">${dentro}</div>` : ""}`; };
    const varre = (d, p) => Object.keys(d).map(k => { const id = p + "/" + k, v = d[k]; if (typeof v !== "object" || v.arq) return item(id, k.endsWith(".txt") ? "📝" : "📄", k);
      if (v.caixa) return item(id, st.ativa === v.caixa ? "🟢" : "📦", k + (st.ativa === v.caixa ? " (ligada)" : ""), [...st.venvs[v.caixa]].map(x => item(id + x, "🧩", x)).join("")); return item(id, aqui === id.slice(1) ? "📂" : "📁", k, varre(v, id), aqui === id.slice(1) ? "aqui" : ""); }).join("");
    el.classList.add("arv"); el.innerHTML = item("raiz", "💻", raiz, varre(st.fs, ""), aqui === "" ? "aqui" : ""); el._v = agora;
  }
  window.Vivo = { cena, realca, tokens, confete, treme, pula, ligaQuiz, resetaQuiz, toque, ponto, esc, um, todos, pac, passos, FIG, dupla, quizCena, quizFinal, terminal, shell, shellNovo, shellPrompt, shellMostra, arvore };
})();
