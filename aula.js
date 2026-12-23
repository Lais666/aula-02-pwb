(() => {
  const { cena, realca, confete, treme, pula, toque, esc, um, todos, pac, passos, FIG, dupla, quizCena, quizFinal, terminal, shell, shellNovo, shellPrompt, shellMostra, arvore } = Vivo;
  const $ = id => document.getElementById(id);
  const diz = (id, t) => { $(id).innerHTML = "<span>" + t + "</span>"; };
  const APP = 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef inicio():\n    return "Olá, servidor!"\n\napp.run(debug=True)';

  /* ===== peças da cozinha, desenhadas a partir do chão (y = 0) ===== */
  const P = {
    fogao: '<rect x="-110" y="-120" width="220" height="120" rx="10" fill="#5B6067"/><rect x="-80" y="-78" width="160" height="60" rx="8" fill="#23262A"/><circle cx="-70" cy="-99" r="10" fill="#D7141D"/><circle cx="-38" cy="-99" r="10" fill="#C9CCC5"/><rect x="-46" y="-166" width="92" height="44" rx="8" fill="#C9CCC5"/><rect x="46" y="-154" width="42" height="9" rx="4" fill="#C9CCC5"/><text x="0" y="-30" font-size="46" text-anchor="middle">🐍</text>',
    bancada: '<rect x="-130" y="-104" width="260" height="18" rx="8" fill="#C99A5B"/><rect x="-112" y="-86" width="16" height="86" fill="#8A5A34"/><rect x="96" y="-86" width="16" height="86" fill="#8A5A34"/><rect x="-66" y="-196" width="132" height="86" rx="8" fill="#111214"/><rect x="-58" y="-188" width="116" height="70" rx="3" fill="#2B3A55"/><path d="M-46 -172h42M-46 -158h70M-34 -144h48M-34 -130h30" stroke="#C3E88D" stroke-width="6" stroke-linecap="round"/><path d="M-86 -104h172l-14 -8h-144z" fill="#4A5058"/>',
    inter: '<rect x="-84" y="-216" width="168" height="126" rx="14" fill="#C9CCC5"/><rect x="-70" y="-202" width="140" height="78" rx="6" fill="#0B0C0E"/><text x="-60" y="-172" font-size="20" font-family="JetBrains Mono" font-weight="700" fill="#7EE2A0">&gt; python</text><rect x="-60" y="-160" width="12" height="20" fill="#7EE2A0"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></rect><circle cx="-46" cy="-106" r="8" fill="#D7141D"/><circle cx="-20" cy="-106" r="8" fill="#128A4A"/><rect x="-8" y="-90" width="16" height="90" fill="#8A948F"/><rect x="-46" y="-10" width="92" height="10" rx="4" fill="#8A948F"/>',
    desp: '<rect x="-96" y="-236" width="192" height="236" rx="8" fill="#8A5A34"/><g fill="#4A2F1B"><rect x="-84" y="-224" width="168" height="62"/><rect x="-84" y="-152" width="168" height="62"/><rect x="-84" y="-80" width="168" height="68"/></g><g font-size="40" text-anchor="middle"><text x="-50" y="-176">📦</text><text x="0" y="-176">📦</text><text x="50" y="-176">📦</text><text x="-50" y="-104">📦</text><text x="0" y="-104">📦</text><text x="50" y="-104">📦</text><text x="-50" y="-28">📦</text><text x="0" y="-28">📦</text><text x="50" y="-28">📦</text></g>',
    luz: x => `<g transform="translate(${x} 0)"><path class="foco" d="M-40 62L-190 420H190L40 62z" fill="#FFE9A8" opacity=".5"/><path d="M0 0v42" stroke="#5B6067" stroke-width="5"/><path d="M-38 66a38 28 0 0 1 76 0z" fill="#FFC978"/></g>`
  };

  /* ===== 1. capa: a cozinha se monta sozinha ===== */
  $("cpS").innerHTML = `${P.luz(320)}<rect y="610" width="640" height="90" fill="#8A948F" opacity=".35"/>
    <g transform="translate(320 190)"><g class="cai"><rect x="-150" y="-50" width="300" height="84" rx="14" fill="#D7141D"/><text y="14" font-size="54" font-family="Anton" fill="#fff" text-anchor="middle">SERVIDOR</text></g></g>
    <g transform="translate(505 610)"><g class="cai">${P.desp}</g></g><g transform="translate(330 610) scale(.86)"><g class="cai">${P.bancada}</g></g><g transform="translate(135 610)"><g class="cai">${P.fogao}</g></g>
    <g transform="translate(236 451)"><g id="cpC" class="chef" style="opacity:0">${FIG.chef}</g></g>`;
  cena("capa", async c => {
    const s = $("cpS"), ps = todos(".cai", s), ch = $("cpC"); s.classList.remove("luz"); ps.forEach(p => p.classList.remove("ve")); ch.getAnimations().forEach(a => a.cancel()); ch.style.opacity = 0; ch.classList.remove("anda");
    await c.espera(700); for (const i of [3, 2, 1, 0]) { ps[i].classList.add("ve"); await c.espera(520); }
    await c.espera(250); s.classList.add("luz"); ch.style.opacity = 1; ch.classList.add("anda"); ch.animate([{ transform: "translateX(-330px)" }, { transform: "none" }], { duration: 1500, easing: "ease-out" }); await c.espera(1500); ch.classList.remove("anda");
  });

  /* ===== 2. revisão ===== */
  dupla("revisao", "📝 pedido", "🍽️ prato");

  /* ===== 3. comanda ===== */
  cena("roteiro", async c => {
    const L = [["Ambiente", "o que é e o que precisa ter"], ["Terminal", "falar com o computador por texto"], ["Bibliotecas", "pip e a lista de compras"], ["1º servidor", "Flask rodando no seu PC!"]], el = $("cmd"); el.innerHTML = ""; el.style.transform = "translateY(-440px)"; await c.espera(500);
    for (const [i, [t, d]] of L.entries()) { const y = -440 + (i + 1) * 110; el.animate([{ transform: el.style.transform }, { transform: `translateY(${y}px)` }], { duration: 420, easing: "steps(9)" }); el.style.transform = `translateY(${y}px)`; el.insertAdjacentHTML("beforeend", `<div><span class="n">${i + 1}</span><span><b></b><small></small></span></div>`); const u = el.lastChild; await c.digita(um("b", u), t, { simples: true, vel: 34 }); um("small", u).textContent = d; await c.espera(260); }
  });

  /* ===== 4. ambiente ===== */
  (() => {
    const X = [185, 525, 885, 1225], pe = [P.fogao, P.bancada, P.inter, P.desp];
    $("amS").innerHTML = `<rect width="1408" height="430" rx="24" fill="#1D2024" id="amB" style="transition:fill 1s"/><path d="M0 356h1408v50a24 24 0 0 1 -24 24h-1360a24 24 0 0 1 -24 -24z" fill="#8A948F" opacity=".4"/>${P.luz(355)}${P.luz(1055)}` +
      pe.map((h, i) => `<g class="est" transform="translate(${X[i]} 358)"><rect class="som" x="-110" y="-216" width="220" height="210" rx="14" fill="none" stroke="#6B7178" stroke-width="4" stroke-dasharray="12 12"/><text class="som" y="-84" font-size="70" text-anchor="middle" fill="#6B7178" font-family="Anton">?</text><g class="cai">${h}</g></g>`).join("") + `<g id="amChef" class="chef" style="transform:translate(-90px,199px)">${FIG.chef}</g>`;
    const T = ["Esta cozinha está <b>vazia</b> e no escuro. O que falta para conseguir cozinhar? Aperte <b>→</b>", "<b>Linguagem (Python)</b>: é o “fogão”. É quem faz o código funcionar.", "<b>Editor / IDE (DEV CODE)</b>: é a bancada onde você escreve.", "<b>Terminal</b>: é por onde você dá ordens por texto.", "<b>Bibliotecas</b>: ingredientes prontos que você “compra”. Cozinha montada: o ambiente está pronto! 🎉"];
    const pos = [-90, 350, 700, 1055, 1055];
    passos("ambiente", async (c, p, antes) => { const r = c.nova(), ch = $("amChef"), vai = pos[p], de = antes < 0 ? vai : pos[antes];
      todos(".est").forEach((e, i) => e.classList.toggle("ve", i < p)); todos(".amb .cai").forEach((e, i) => e.classList.toggle("ve", i < p)); todos(".amb .plq").forEach((e, i) => e.classList.toggle("ve", i < p));
      $("amS").classList.toggle("luz", p === 4); $("amB").style.fill = p === 4 ? "#E0F3F4" : ""; diz("amF", T[p]); um(".vira", ch).style.transform = `scaleX(${vai < de ? -1 : 1})`;
      if (vai !== de) { ch.classList.add("anda"); ch.style.transform = `translate(${vai}px,199px)`; await r.espera(1300); ch.classList.remove("anda"); } else ch.style.transform = `translate(${vai}px,199px)`;
      if (p) um(".vira", ch).style.transform = p === 4 ? "scaleX(1)" : "scaleX(-1)"; if (p === 4) { await r.espera(300); confete($("amB")); } });
  })();

  /* ===== 5. instalação ===== */
  (() => {
    let c, at, st; const bs = todos("#instala .chk"), J = $("inJ");
    const marca = i => { bs[i].classList.add("feito"); st.f.add(i); $("inB").style.width = st.f.size * 25 + "%"; if (st.f.size === 4) { confete(bs[i]); diz("inF", "🏆 <b>100%!</b> Ambiente instalado. Agora faça igual no seu computador."); } };
    const barra = async (r, t) => { J.innerHTML = `<div class="inst"><h3>${t}</h3><div class="barrinha"><i></i></div><span></span></div>`; const b = um(".barrinha i", J), s = um(".inst > span", J); for (let i = 0; i <= 100; i += 4) { b.style.width = i + "%"; s.textContent = i + "%"; await r.espera(45 + Math.random() * 40); } };
    const T = [
      r => { $("inT").textContent = "Python 3.12 Setup"; diz("inF", "Este é o instalador do Python. Tem <b>uma pegadinha</b> nesta tela. Quem achou?");
        J.innerHTML = '<div class="inst"><h3>Install Python 3.12</h3><button class="btn ps1">⬇ Install Now</button><span>Clique para instalar.</span><label><input type="checkbox">Add python.exe to PATH</label></div>';
        toque(um(".btn", J), async () => { st.path = um("input", J).checked; await barra(r, "Instalando o Python…"); st.py = true; J.innerHTML = '<div class="inst"><h3>Setup was successful</h3><div class="gr">🐍</div></div>';
          if (st.path) { marca(0); if (st.f.size < 4) diz("inF", "Perfeito! Com o <b>PATH</b> marcado, o terminal sabe onde o Python mora. Vá ao item 2."); } else { bs[0].classList.remove("feito"); st.f.delete(0); $("inB").style.width = st.f.size * 25 + "%"; diz("inF", "Instalou… mas a caixinha <b>PATH</b> ficou desmarcada. 😬 Vá ao item 2 e veja no que dá!"); } }); },
      async r => { $("inT").textContent = "Prompt de Comando"; J.innerHTML = '<div class="tm" style="position:absolute;inset:0"><pre class="cd" style="padding:0"></pre></div>'; const p = um("pre", J); diz("inF", "Perguntando para o computador: <b>qual Python você tem?</b>"); await r.digita(p, "C:\\> python --version", { simples: true, vel: 60 }); await r.espera(500);
        if (st.py && st.path) { p.innerHTML += '\n<span class="g">Python 3.12.4</span>\n\nC:\\&gt;<i class="caret"></i>'; marca(1); if (st.f.size < 4) diz("inF", "Respondeu a versão: o Python está <b>instalado e encontrado</b>. ✅"); }
        else { p.innerHTML += '\n<span class="e">\'python\' não é reconhecido como um comando\ninterno ou externo, um programa operável ou\num arquivo em lotes.</span>\n\nC:\\&gt;<i class="caret"></i>'; treme(J); diz("inF", st.py ? "O Python está lá, mas o terminal <b>não sabe onde</b>. Volte ao item 1 e marque <b>Add python.exe to PATH</b>." : "Ainda não tem Python neste computador. Faça o <b>item 1</b> primeiro!"); } },
      r => { $("inT").textContent = "DEV-CODE-Setup.exe"; diz("inF", "Instalador do nosso editor: é só <b>avançar, avançar…</b>"); const p = ["Bem-vindo ao DEV CODE", "Onde instalar? (pode deixar como está)"]; let i = 0; const tela = () => { J.innerHTML = `<div class="inst"><h3>${p[i]}</h3><div class="gr">${["👩‍💻", "📁"][i]}</div><button class="btn">Avançar ▶</button></div>`; toque(um(".btn", J), async () => { if (++i < p.length) return tela(); await barra(r, "Instalando o DEV CODE…"); J.innerHTML = '<div class="inst"><h3>Pronto! DEV CODE instalado.</h3><div class="gr">🎉</div></div>'; marca(2); if (st.f.size < 4) diz("inF", "A <b>bancada</b> chegou! Falta conectar sua conta."); }); }; tela(); },
      r => { $("inT").textContent = "DEV CODE · Conta"; diz("inF", "A conta GitHub guarda seus projetos <b>na nuvem</b>: dá para continuar em casa."); J.innerHTML = '<div class="inst"><h3>Conectar com o GitHub</h3><div class="gr"><span>💻</span> <span style="opacity:.25">☁️</span></div><button class="btn sec">Entrar com GitHub</button></div>';
        toque(um(".btn", J), async () => { um(".btn", J).innerHTML = '<i class="gira-ic"></i> conectando…'; await r.espera(900); const [a, b] = todos(".gr span", J); b.style.opacity = 1; for (const x of ["📄", "📁", "📄"]) await r.voa(pac(x, "puro"), a, b, { dur: 520, arco: 40 }); um(".btn", J).textContent = "✓ Conectado"; um(".btn", J).style.background = "var(--ok)"; marca(3); if (st.f.size < 4) diz("inF", "Conectado! Seus projetos agora têm <b>cópia na nuvem</b>. ☁️"); }); }];
    const abre = i => { at = i; bs.forEach((b, k) => b.classList.toggle("on", k === i)); um("#instala .jan").animate([{ scale: .96, opacity: .5 }, { scale: 1, opacity: 1 }], { duration: 300 }); T[i](c.nova()); };
    bs.forEach((b, i) => toque(b, () => abre(i)));
    cena("instala", x => { c = x; st = { f: new Set() }; bs.forEach(b => b.classList.remove("feito")); $("inB").style.width = 0; abre(0); });
  })();

  /* ===== 6. DEV CODE ===== */
  (() => {
    let c, vistos; const arqs = ["📁 meu-servidor", " ├ app.py", " ├ requirements.txt", " └ .venv"], I = [["Explorador", "Mostra as <b>pastas e arquivos</b> do projeto. É a sua despensa."], ["Editor", "Onde você <b>escreve o código</b>. No DEV CODE, sem colar e sem IA!"], ["Terminal", "Onde você <b>dá comandos</b>: instalar bibliotecas e rodar o servidor."], ["Ferramentas", "Atalhos para <b>Cliente de API</b>, <b>Banco de Dados</b> e <b>GitHub</b>. Vamos usar muito!"]];
    const A = [async r => { $("idE").innerHTML = ""; for (const a of arqs) { $("idE").insertAdjacentHTML("beforeend", `<span class="n">${a.replace(/^ /, "&nbsp;")}</span>`); await r.espera(380); } },
      r => r.digita($("idC"), 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef inicio():\n    return "Olá!"', { vel: 38 }),
      async r => { await r.digita($("idT"), "> python app.py", { simples: true, vel: 60 }); await r.espera(400); $("idT").innerHTML += '\n<span style="color:#7EE2A0"> * Running on http://127.0.0.1:5000</span>'; },
      async r => { $("idP").innerHTML = ""; for (const t of ["📁 Arquivos", "☁️ GitHub", "🗄️ Banco de Dados", "💬 Cliente de API"]) { $("idP").insertAdjacentHTML("beforeend", `<div>${t}</div>`); await r.espera(280); } }];
    const bs = todos("#ide .hs");
    bs.forEach(b => toque(b, async () => { const i = +b.dataset.i, r = c.nova(); $("idP").innerHTML = ""; bs.forEach(x => x.classList.toggle("on", x === b)); b.classList.add("visto"); vistos.add(i); $("iT").textContent = I[i][0]; $("iP").innerHTML = I[i][1]; $("iT").parentElement.animate([{ transform: "translateX(40px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 400, easing: "ease-out" });
      $("iC").textContent = vistos.size === 4 ? "🏆 4/4: você conhece o DEV CODE!" : vistos.size + "/4 descobertos"; if (vistos.size === 4 && !vistos.festa) { vistos.festa = 1; confete($("iC")); } await A[i](r); }));
    cena("ide", x => { c = x; vistos = new Set(); ["idE", "idC", "idT", "idP"].forEach(i => { $(i).innerHTML = ""; }); bs.forEach(b => b.classList.remove("on", "visto")); $("iC").textContent = "0/4 descobertos"; $("iT").textContent = "Está desligado!"; $("iP").innerHTML = "Clique nos números para <b>acordar</b> cada parte do DEV CODE."; });
  })();

  /* ===== quizzes com terminal ===== */
  const tq = (id, ini, cmd, out) => quizCena(id, (c, x) => { um("pre", x).innerHTML = ini; }, async (r, x) => { const p = um("pre", x); p.innerHTML += (ini.endsWith("&gt; ") ? "" : "\n\n&gt; ") + "<span></span>"; await r.digita(p.lastChild, cmd, { simples: true, vel: 60 }); await r.espera(400); for (const l of out) { p.innerHTML += "\n" + l; await r.espera(500); } });
  tq("quiz1", "&gt; ", "pip install flask", ["Collecting flask…", '<span class="g">Successfully installed flask ✓</span>']);
  tq("quizm2", '&gt; python app.py\n<span class="er">ModuleNotFoundError:\nNo module named \'flask\'</span>', "pip install flask", ['<span class="g">Successfully installed flask ✓</span>', "&gt; python app.py", '<span class="g"> * Running on 127.0.0.1:5000</span>']);
  tq("quiz2", "&gt; ", "pip install requests", ["Collecting requests…", '<span class="g">Successfully installed requests ✓</span>']);

  /* ===== 8. terminal livre ===== */
  (() => {
    let c, st; const t = terminal($("tT"), async cmd => { const r = await shellMostra(c, t, st, cmd); if (r.dica) diz("tF", (r.ok ? "✅ " : "⚠️ ") + r.dica); if (!r.ok) treme($("tT")); arvore($("tA"), st, "aulas"); });
    todos("#tC .esc").forEach(b => toque(b, () => t.digita(c.nova(), b.dataset.c)));
    cena("terminal", x => { c = x; st = shellNovo("C:\\aulas"); t.limpa(); t.prompt(shellPrompt(st)); $("tA")._v = new Set(); arvore($("tA"), st, "aulas"); diz("tF", "Venha digitar! Ou clique nos comandos. Repare: a pasta aparece <b>nos dois lados</b>."); });
  })();

  /* ===== 9. terminal de treino ===== */
  (() => {
    const M = [["mkdir biblioteca", "cria a pasta", s => s.fs.biblioteca], ["cd biblioteca", "entra na pasta", s => s.entrou], ["python -m venv venv", "cria a venv", s => s.fs.biblioteca?.venv], ["venv\\Scripts\\activate", "liga a venv", s => s.ligou], ["pip install flask", "instala o Flask", s => Object.values(s.venvs).some(v => [...v].some(p => p.startsWith("flask")))], ["pip freeze > requirements.txt", "anota as bibliotecas", s => s.fs.biblioteca?.["requirements.txt"]?.length], ["python app.py", "liga o servidor", s => s.subiu]];
    let c, st; const t = terminal($("ttT"), async cmd => { const r = await shellMostra(c, t, st, cmd); if (st.ativa) st.ligou = true; if (r.ligou) { st.subiu = true; confete($("ttX")); }
      const pulou = r.ok && st.path.length && /requirements/.test(cmd) && !st.ativa; if (r.dica) diz("ttX", (r.ok && !r.aviso && !pulou ? "✅ " : "⚠️ ") + r.dica); if (!r.ok) treme($("ttT")); desenha(); });
    function desenha() { arvore($("ttA"), st, "aluno"); $("ttC").innerHTML = M.map((m, i) => `<button class="esc ${m[2](st) ? "ok" : ""}" data-i="${i}">${m[2](st) ? "✔ " : ""}${esc(m[0])} <small>${m[1]}</small></button>`).join("") + '<button class="esc" data-i="c">Ctrl + C</button><button class="esc" data-i="r">↺ recomeçar</button>';
      todos("#ttC .esc").forEach(b => toque(b, () => { const i = b.dataset.i; if (i === "r") return ini(); if (i === "c") return t.roda("^C"); t.digita(c.nova(), M[i][0], 38); })); }
    function ini() { c.nova(); st = shellNovo("C:\\Users\\aluno", { querVenv: true, aoEntrar: (s, d) => { if (d === "biblioteca") { s.entrou = true; s.fs.biblioteca["app.py"] ||= 1; } } }); t.limpa(); t.escreve("# Digite ou clique, na ordem que achar certa. Errou? O terminal explica. 😉", "c"); t.prompt(shellPrompt(st)); $("ttA")._v = new Set(); diz("ttX", "Monte um projeto do zero: <b>pasta → venv → Flask → servidor</b>. Quem começa? 👇"); desenha(); }
    cena("treino", x => { c = x; ini(); });
  })();

  /* ===== 10. impacto ===== */
  cena("impacto", c => { let t = 0, rec = 0; const F = ["🌱", "🌿", "🌾"]; c.quadro(dt => { t += dt; const a = Math.min(1, t / 14), b = Math.min(1, Math.max(0, t - 1.2) / 1.6); if (a === 1 && (rec += dt) > 3) { t = rec = 0; } $("imB").style.width = a * 100 + "%"; $("imE").style.width = b * 100 + "%"; $("imA").textContent = F[Math.min(2, Math.floor(a * 3))]; $("imC").textContent = `plantar: ${Math.round(a * 120)} dias…`; $("imD").textContent = b === 1 ? "🎂" : "🛒"; $("imG").textContent = b === 1 ? "bolo pronto!" : "comprar a farinha"; }); });

  /* ===== 11. mercado ===== */
  (() => {
    const B = [["flask", "🧰"], ["requests", "🌐"], ["pillow", "🖼️"], ["matplotlib", "📊"], ["fdb", "🗄️"], ["bcrypt", "🔐"]]; let c, tem;
    $("mkS").innerHTML = B.map(b => `<div data-n="${b[0]}"><span>${b[1]}</span>${b[0]}</div>`).join("");
    const X = i => 26 + i * 153, car = $("mkC"); const anda = async (r, x, vira) => { car.classList.add("anda"); car.style.transform = `translateX(${x}px) scaleX(${vira ? -1 : 1})`; await r.espera(1100); car.classList.remove("anda"); };
    todos("#mkP .esc").forEach(b => toque(b, async () => { const n = b.dataset.b, i = B.findIndex(x => x[0] === n), r = c.nova(), cx = todos("#mkS div")[i]; todos("#mkP .esc").forEach(x => x.classList.toggle("on", x === b)); todos("#mkS div").forEach(x => x.classList.remove("alvo"));
      await r.voa("pip install " + n, b, car, { dur: 800, arco: 20 }); cx.classList.add("alvo"); await anda(r, X(i) + 20); await r.voa(pac("📦", "puro"), cx, car, { dur: 500, arco: 30 }); cx.classList.remove("alvo"); await anda(r, 900); await r.voa(pac("📦", "puro"), car, um("#mkH div"), { dur: 600, arco: 30 });
      if (!tem.has(n)) { tem.add(n); um("#mkH div").insertAdjacentHTML("beforeend", `<span>✓ ${n}</span>`); } else pula($("mkH")); await anda(r, 40, true); car.style.transform = "translateX(40px)"; }));
    cena("mercado", x => { c = x; tem = new Set(); um("#mkH div").innerHTML = ""; car.classList.remove("anda"); car.style.transform = "translateX(40px)"; todos(".alvo,#mkP .on").forEach(e => e.classList.remove("alvo", "on")); });
  })();

  /* ===== 12. pip install ===== */
  (() => {
    const D = [["werkzeug", "cuida das requisições", 120, 270], ["jinja2", "monta páginas HTML", 520, 270], ["click", "comandos no terminal", 190, 410], ["itsdangerous", "segurança", 450, 410]]; let c, st; const t = terminal($("pT"), async () => {}); t.I.readOnly = true;
    async function roda() { const r = c.nova(); $("bPip").textContent = "instalando…"; todos("#pG .cxa").forEach(e => e.remove()); um("#pG svg").innerHTML = ""; t.limpa(); t.prompt('<span class="p">C:\\meu-servidor&gt;</span>'); diz("pF", "Um comando só. Vamos ver <b>quantas caixas</b> chegam…");
      await t.digita(r, "pip install flask", 70); t.ocupa(true); const linha = async (n, ms) => { t.escreve("Collecting " + n); const b = t.escreve('  <span class="bar"></span> <span class="c"></span>'); for (let i = 1; i <= 20; i++) { b.children[0].style.width = i * 13 + "px"; b.children[1].textContent = i * 5 + "%"; await r.espera(ms); } };
      const cx = (n, d, x, y, cl = "") => $("pG").insertAdjacentHTML("beforeend", `<div class="cxa ${cl}" style="left:${x}px;top:${y}px">${n}<small>${d}</small></div>`);
      await linha("flask", 45); cx("flask", "o kit do servidor", 320, 75, "p"); await r.espera(700); diz("pF", "Chegou o <b>Flask</b>! Mas o Flask também precisa de outras caixas: são as <b>dependências</b> dele.");
      for (const [n, d, x, y] of D) { um("#pG svg").insertAdjacentHTML("beforeend", `<path d="M320 110L${x} ${y}" stroke="#D7141D" stroke-width="5" stroke-dasharray="12 9" pathLength="200"/>`); um("#pG svg").lastChild.animate([{ opacity: 0 }, { opacity: 1 }], 400); await linha(n, 18); cx(n, d, x, y); await r.espera(380); }
      t.escreve("Successfully installed flask ✓", "g"); t.ocupa(false); $("bPip").textContent = "↺ de novo"; diz("pF", "O pip traz o Flask <b>e</b> o que o Flask precisa. Você pediu <b>1</b> e ele resolveu <b>5</b>! 🎉"); confete($("pG")); }
    toque($("bPip"), roda); cena("pip", async x => { c = x; todos("#pG .cxa").forEach(e => e.remove()); um("#pG svg").innerHTML = ""; t.limpa(); t.prompt('<span class="p">C:\\meu-servidor&gt;</span>'); $("bPip").textContent = "▶ Instalar"; diz("pF", "O que acontece quando a gente aperta Enter?"); await x.espera(1200); roda(); });
  })();

  /* ===== 13. requirements e venv ===== */
  (() => {
    let c; const el = $("rq"), abas = todos("#req .abas .esc"), pj = (id, n, q, x, w = 640) => `<div class="pj" id="${id}" style="left:${x}px;width:${w}px"><h3>${n}</h3><span>precisa do <b>${q}</b></span><div class="st">💤</div></div>`, bl = v => `<div class="bl">📦 ${v}</div>`;
    const bom = (id, s, v) => { const e = $(id); e.className = "pj " + (v ? "bom" : "mau"); um(".st", e).textContent = s; v ? pula(e) : treme(e); };
    const F = [async r => { el.innerHTML = '<div class="lst"><h3>📝 requirements.txt</h3><pre></pre></div><div class="ed pcs"><div class="aba"><i></i><i></i><i></i><b>PC do colega</b></div><div></div></div>'; diz("rqF", "O <b>requirements.txt</b> é a lista de compras do projeto: uma biblioteca por linha."); const t = terminal(um(".pcs > div:last-child", el), async () => {}); t.I.readOnly = true; t.prompt('<span class="p">C:\\projeto&gt;</span>');
        await r.espera(500); await r.digita(um(".lst pre", el), "flask\nrequests\npython-dotenv", { simples: true, vel: 65 }); await r.espera(700); diz("rqF", "Um colega pega o projeto. Ele não precisa adivinhar nada: a <b>lista vai junto</b>."); await r.voa("📝 requirements.txt", um(".lst", el), um(".pcs", el), { dur: 1200, arco: 60 });
        await t.digita(r, "pip install -r requirements.txt", 45); t.ocupa(true); for (const n of ["flask", "requests", "python-dotenv"]) { const l = t.escreve("Collecting " + n + " "); for (let i = 0; i < 8; i++) { l.textContent += "."; await r.espera(80); } l.innerHTML += ' <span class="g">✓</span>'; }
        t.escreve("Successfully installed! 🎉", "g"); diz("rqF", "Com <code>pip install -r requirements.txt</code>, instala <b>tudo de uma vez</b>."); },
      async r => { el.innerHTML = pj("rA", "🛍️ Loja antiga", "flask 2", 0) + pj("rB", "📚 Biblioteca", "flask 3", 768) + '<div class="est1" id="rE" style="left:304px;width:800px">Uma despensa só, para o PC inteiro</div>'; diz("rqF", "Dois projetos no mesmo computador, dividindo a <b>mesma despensa</b>. Vai dar certo?"); await r.espera(1500);
        $("rE").innerHTML = bl("flask 2"); await r.espera(700); bom("rA", "😀", true); await r.espera(1500); diz("rqF", "Agora a Biblioteca instala o <b>flask 3</b>… e ele entra <b>no lugar</b> do flask 2."); await r.espera(1300); $("rE").innerHTML = bl("flask 3"); await r.espera(600); bom("rB", "😀", true); await r.espera(700); bom("rA", "💥", false); diz("rqF", "💥 A Loja <b>quebrou</b>! Um projeto bagunçou o outro. Como resolver?"); },
      async r => { const e = (i, n, q, x) => pj(i, n, q, x).replace("</div></div>", '</div><div class="est1">🏠 venv dele</div></div>'); el.innerHTML = e("rA", "🛍️ Loja antiga", "flask 2", 0) + e("rB", "📚 Biblioteca", "flask 3", 768); todos(".pj", el).forEach(p => (p.style.height = "230px")); diz("rqF", "<b>venv (ambiente virtual)</b>: cada projeto ganha a <b>sua própria cozinha</b>."); await r.espera(1300);
        um("#rA .est1").innerHTML = bl("flask 2"); await r.espera(700); bom("rA", "😀", true); await r.espera(700); um("#rB .est1").innerHTML = bl("flask 3"); await r.espera(700); bom("rB", "😀", true); await r.espera(900); diz("rqF", "Os ingredientes de um <b>não bagunçam</b> o outro. ✨ No DEV CODE, o projeto Python já vem com a <code>.venv</code> pronta. Menos trabalho!"); confete($("rq")); }];
    const vai = i => { abas.forEach((b, k) => b.classList.toggle("on", k === i)); F[i](c.nova()); }; abas.forEach((b, i) => toque(b, () => vai(i))); passos("req", (x, p) => { c = x; vai(p); });
  })();

  /* ===== 15. Flask ===== */
  (() => {
    const L = [["👂", "ouvir a porta"], ["📨", "ler o pedido"], ["🧭", "achar a rota"], ["📦", "montar a resposta"], ["🐞", "mostrar os erros"], ["✍️", "o SEU código", 1]], solto = [[10, 30, -9], [350, 10, 7], [60, 150, 6], [360, 130, -8], [20, 285, -5], [340, 290, 5]], kit = [[806, 140], [1094, 140], [806, 232], [1094, 232], [806, 324], [1094, 324]], K = $("fk");
    L.forEach(([e, t, m], i) => K.insertAdjacentHTML("beforeend", `<div class="pec ${m ? "meu" : ""}"><span>${e}</span>${t}</div>`)); K.insertAdjacentHTML("beforeend", '<div class="mundo" id="fkM"></div>'); const ps = todos(".pec", K);
    const T = ["Um servidor precisa de <b>muitas peças</b>. Fazer uma por uma dá um trabalhão!", "<b>Framework</b>: um kit com as peças principais já montadas. Você só completa com o <b>seu código</b>.", "<b>Flask é leve</b>: poucas linhas e já temos um servidor funcionando.", "<b>Usado de verdade</b>: empresas usam Flask para criar APIs e sites. Olha os pedidos chegando! 🌍"];
    passos("flask", async (c, p) => { const r = c.nova(); diz("fkF", T[p]); $("fkM").innerHTML = "";
      const la = i => { const [x, y] = kit[i]; ps[i].style.transform = `translate(${x}px,${y}px)`; }, fora = i => { const [x, y, a] = solto[i]; ps[i].style.transform = `translate(${x}px,${y}px) rotate(${a}deg)`; };
      if (!p) { ps.forEach((e, i) => fora(i)); r.cada(1300, () => { const i = Math.random() * 6 | 0; ps[i].animate([{ rotate: "0deg" }, { rotate: "5deg" }, { rotate: "-5deg" }, { rotate: "0deg" }], 420); }); return; }
      if (p === 1) { for (let i = 0; i < 5; i++) { la(i); await r.espera(280); } await r.espera(700); la(5); await r.espera(800); pula($("fkK")); confete($("fkK")); return; }
      ps.forEach((e, i) => la(i));
      if (p === 2) { $("fkM").innerHTML = '<div class="ed" style="height:400px"><div class="aba"><i></i><i></i><i></i><b>app.py · só 8 linhas</b></div><pre class="cd" style="font-size:22px"></pre></div>'; await r.digita(um("pre", $("fkM")), APP, { vel: 22 }); }
      else { const G = ["📱", "💻", "🏦", "🛒", "🎮", "🚗"]; $("fkM").innerHTML = G.map((g, i) => `<span style="left:${40 + (i % 2) * 190}px;top:${10 + (i / 2 | 0) * 130}px">${g}</span>`).join(""); const s = todos("#fkM span"); for (let i = 0; r.vivo; i++) { const o = s[i * 5 % 6]; await r.voa(pac("pedido"), o, $("fkK"), { dur: 800, arco: 40 }); await r.voa(pac("✓", "volta"), $("fkK"), o, { dur: 700, arco: 40 }); pula(o); } } });
  })();

  /* ===== 16. código linha a linha, com a cozinha ao lado ===== */
  (() => {
    $("cV").innerHTML = `<svg viewBox="0 0 614 440">${P.luz(300)}<rect y="380" width="614" height="60" fill="#8A948F" opacity=".4"/>
      <g class="it" data-l="1"><rect x="40" y="270" width="150" height="110" rx="10" fill="#D9A566"/><path d="M40 300h150" stroke="#8A5A34" stroke-width="6"/><text x="115" y="350" font-size="34" font-weight="800" text-anchor="middle" font-family="Inter">flask</text></g>
      <g class="it" data-l="2"><rect x="180" y="24" width="250" height="66" rx="12" fill="#D7141D"/><text x="305" y="72" font-size="40" font-family="Anton" fill="#fff" text-anchor="middle">RESTAURANTE</text></g>
      <g class="it" data-l="3"><rect x="500" y="130" width="92" height="250" rx="6" fill="#8A5A34"/><rect x="514" y="160" width="64" height="64" rx="8" fill="#fff"/><text x="546" y="208" font-size="46" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">/</text></g>
      <g class="it" data-l="4"><g transform="translate(300 215)" class="chef">${FIG.chef}</g></g>
      <g class="it" data-l="5"><ellipse cx="405" cy="282" rx="46" ry="9" fill="#C9CCC5"/><text x="380" y="276" font-size="50">🍽️</text><rect x="300" y="108" width="196" height="50" rx="14" fill="#fff" stroke="#111" stroke-width="3"/><text x="398" y="141" font-size="21" font-weight="700" text-anchor="middle" font-family="Inter" fill="#111">Olá, servidor!</text></g>
      <g class="it" data-l="6"><rect x="205" y="394" width="204" height="40" rx="10" fill="#128A4A"/><text x="307" y="423" font-size="27" font-weight="800" fill="#fff" text-anchor="middle" font-family="Inter">● ABERTO</text></g></svg>`;
    const E = [[0, "Quem lê em voz alta? Depois aperte <b>→</b> para entender uma linha de cada vez."], [0, "Pega o <b>Flask</b> da caixa de bibliotecas que instalamos."], [1, 'Cria o nosso <b>app</b>: o servidor em si. Pense: "abri o restaurante".'], [3, '<b>@app.route("/")</b>: quando alguém visitar o endereço principal…'], [4, "…execute esta <b>função</b> chamada inicio. É o cozinheiro desse pedido."], [5, "<b>return</b>: é a <b>resposta</b> que o servidor manda de volta. (4 espaços antes!)"], [7, "<b>app.run()</b>: liga o servidor! O debug=True mostra os erros de um jeito amigável."]];
    passos("codigo", async (c, p) => { const r = c.nova(); diz("cF", E[p][1]); $("cM").style.opacity = p ? 1 : 0; $("cM").style.transform = `translateY(${E[p][0] * 44}px)`; todos("#cV .it").forEach(e => e.classList.toggle("ve", +e.dataset.l <= p)); $("cV").classList.toggle("luz", p === 6); um("#cV svg").classList.toggle("luz", p === 6);
      if (!p) { $("cC").textContent = ""; await r.espera(700); await r.digita($("cC"), APP, { vel: 55 }); } else { $("cC")._vez = ($("cC")._vez || 0) + 1; $("cC").classList.remove("digitando"); $("cC").onclick = null; delete $("cC").dataset.semClique; $("cC").innerHTML = realca(APP); if (p === 6) { await r.espera(500); confete($("cV")); } } });
  })();

  /* ===== 17. localhost e porta ===== */
  (() => {
    let c, host = "127.0.0.1"; const ap = p => um(`.ap[data-p="${p}"]`), h = () => um("#lhU .h"), pt = () => um("#lhU .pt");
    const foco = p => todos(".ap").forEach(x => { x.classList.remove("abre"); x.classList.toggle("on", x.dataset.p === p); x.classList.toggle("apaga", !!p && x.dataset.p !== p); });
    const nome = n => { host = n; h().textContent = n; todos("#lhC [data-h]").forEach(b => b.classList.toggle("on", b.dataset.h === n)); };
    const zoom = q => { h().classList.toggle("z", q === "h"); pt().classList.toggle("z", q === "p"); };
    async function bate(p) { const r = c.nova(), d = ap(p); foco(p); zoom("p"); pt().textContent = p; diz("lhF", `O navegador vai até a casa <b>${host}</b> e bate na porta <b>${p}</b>…`);
      await r.voa(pac("✉️", "puro"), $("lhE"), um(".po", d), { dur: 1200, arco: 70 }); await r.espera(150);
      if (p === "8000") { treme(d); diz("lhF", "🕸️ <b>Porta 8000: ninguém mora aqui.</b> Nenhum programa está ligado nesta porta, então ninguém atende. O navegador diz que não conseguiu conectar."); return; }
      d.classList.add("abre"); await r.espera(800);
      if (p === "5000") { await r.voa(pac("📦 Olá, servidor!", "volta"), um(".po", d), $("lhE"), { dur: 1200, arco: 70 }); diz("lhF", "🧑‍🍳 <b>Porta 5000: aqui mora o Flask</b>, o seu servidor. Ele abriu e respondeu! É esta porta que usamos hoje. 🎉"); return; }
      await r.voa(pac("❓"), um(".po", d), $("lhE"), { dur: 1000, arco: 70 }); diz("lhF", "🗄️ <b>Porta 3050: aqui mora o Firebird</b>, o banco de dados. Ele guarda as informações e não fala com o navegador. Quem vai bater nesta porta é o <b>Flask</b>, mais para a frente no curso."); await r.espera(700);
      const f = ap("5000"); f.classList.remove("apaga"); f.classList.add("abre"); await r.espera(500); await r.voa(pac("busca os livros"), um(".po", f), um(".po", d), { dur: 1100, arco: 50 }); await r.voa(pac("📚", "volta"), um(".po", d), um(".po", f), { dur: 1100, arco: 50 }); }
    async function amigo() { const r = c.nova(); foco(); zoom("h"); pt().textContent = "5000"; diz("lhF", "O amigo digita o <b>mesmo endereço</b> na casa dele…"); await r.voa(pac("✉️", "puro"), $("lhA"), um(".muro"), { dur: 900, arco: 40 }); treme(um(".muro")); diz("lhF", "🔒 <b>Só você vê!</b> 127.0.0.1 quer dizer “este computador”, então o pedido do amigo procura no computador <b>dele</b>. Publicar para todos fica para outra aula."); }
    todos("#localhost .ap").forEach(b => toque(b, () => bate(b.dataset.p)));
    todos("#lhC .esc").forEach(b => toque(b, () => { if (b.dataset.am) return amigo(); c.nova(); nome(b.dataset.h); foco(); zoom("h"); pula(um(".predio > b")); diz("lhF", "🏠 <b>127.0.0.1</b> e <b>localhost</b> são a <b>mesma casa</b>: um é o número, o outro é o apelido. Agora bata em uma porta!"); }));
    passos("localhost", (x, p) => { c = x; c.nova(); nome("127.0.0.1"); pt().textContent = "5000"; foco(); zoom(p === 1 ? "h" : "");
      if (p === 0) diz("lhF", "Seu computador é um <b>prédio</b>. Cada programa que atende pedidos mora atrás de uma <b>porta numerada</b>. Clique em uma porta ou aperte <b>→</b>");
      if (p === 1) { diz("lhF", "🏠 <b>127.0.0.1 = localhost</b>: “minha própria casa”. O servidor está no <b>SEU</b> computador."); pula(um(".predio > b")); }
      if (p === 2) bate("5000"); if (p === 3) bate("3050"); if (p === 4) bate("8000"); if (p === 5) amigo(); });
  })();

  /* ===== 18. navegador × servidor ===== */
  (() => {
    const E = todos("#nsC .esc"); let c, on, txt, log, hora = () => new Date().toTimeString().slice(0, 8);
    const pinta = () => { $("nsL").innerHTML = log.slice(-9).join("\n"); $("nsOn").textContent = on ? "■ Ctrl + C (desligar)" : "▶ Ligar"; $("nsOn").classList.toggle("off", on); }, pag = (h, er) => { $("nsP").className = "bd" + (er ? " err" : ""); $("nsP").innerHTML = h; };
    async function abre(u) { const r = c.nova(), m = u.trim().replace(/^https?:\/\//i, "").match(/^([^:\/\s]+)(?::(\d+))?(\/\S*)?$/); $("nsU").value = u; pag('<i class="gira-ic"></i>', true);
      const local = m && /^(localhost|127\.0\.0\.1)$/i.test(m[1]), porta = m?.[2] || "80", rota = m?.[3] || "/"; if (!local) { pag("<h1>🏠 Só endereços do seu computador</h1>Neste treino vale <b>127.0.0.1</b> ou <b>localhost</b>.", true); diz("nsX", "Confira se digitou <b>localhost</b> ou <b>127.0.0.1</b> certinho."); return; }
      await r.voa("GET " + esc(rota.slice(0, 18)), $("nsU"), $("nsL"), { dur: 850, arco: 30 });
      if (!on || porta !== "5000") { await r.espera(400); pag(`<h1>😕 Não é possível acessar esse site</h1>A conexão com ${esc(m[1])} foi recusada.<small>ERR_CONNECTION_REFUSED</small>`, true);
        diz("nsX", porta !== "5000" ? `Ninguém está “ouvindo” na porta <b>${porta}</b>. O Flask está na <b>5000</b>. Endereço certo, porta errada = ninguém atende.` : "O servidor está <b>desligado</b>. Ninguém responde! Ligue de novo no botão do terminal."); return; }
      const ok = rota === "/"; log.push(`127.0.0.1 - - [${hora()}] "<span class="y">GET ${esc(rota.slice(0, 24))} HTTP/1.1</span>" <span class="${ok ? "g" : "r"}">${ok ? 200 : 404}</span> -`); pinta(); await r.espera(400);
      await r.voa(pac(ok ? "200 📦" : "404 🤷", ok ? "volta" : ""), $("nsL"), $("nsP"), { dur: 850, arco: 30 });
      if (ok) { pag(esc(txt)); diz("nsX", 'Funcionou! O Flask achou a rota <code>@app.route("/")</code> e devolveu <b>“' + esc(txt) + '”</b>. Agora <b>mude o texto do return</b> e abra de novo!'); }
      else { pag("<h1>Not Found</h1>The requested URL was not found on the server.", true); diz("nsX", `O servidor está ligado, mas <b>não existe</b> a rota <code>${esc(rota.slice(0, 24))}</code> no nosso app (só tem <code>/</code>). Resultado: <b>404</b>.`); } }
    $("nsN").onsubmit = e => { e.preventDefault(); if (c?.vivo) abre($("nsU").value); }; E.forEach(b => toque(b, () => abre(b.textContent)));
    toque($("nsOn"), () => { c.nova(); on = !on; log.push(on ? ' * Running on <span class="g">http://127.0.0.1:5000</span>' : '<span class="r">^C</span>'); pinta(); diz("nsX", on ? "Servidor <b>ligado</b>. Pode testar!" : "<kbd>Ctrl + C</kbd>: o servidor <b>parou</b>. Tente abrir um endereço agora…"); });
    $("nsT").addEventListener("change", () => { txt = $("nsT").value; if (on) { log.push(' * Detected change in \'app.py\', reloading'); pinta(); diz("nsX", "O <b>debug=True</b> percebeu a mudança e recarregou sozinho. Abra a página de novo para ver!"); } });
    $("nsT").addEventListener("keydown", e => { if (e.key === "Enter") $("nsT").blur(); });
    cena("navsrv", x => { c = x; on = true; txt = $("nsT").value = "Olá, servidor!"; $("nsU").value = "127.0.0.1:5000/"; log = [' * Running on <span class="g">http://127.0.0.1:5000</span>', " * Debug mode: on"]; pinta(); pag("Clique em <b>Ir</b> ☝️", true); diz("nsX", "À esquerda, o <b>navegador</b> (cliente). À direita, o <b>terminal</b> com o seu <code>app.py</code> (servidor)."); });
  })();

  /* ===== 19. prática ===== */
  (() => {
    const L = $("paL"), li = todos(".ps li"); let cx;
    const F = [r => { $("paT").textContent = "DEV CODE"; L.innerHTML = '<div class="cxd" style="text-align:center"><span style="font-size:110px;line-height:1.2">👩‍💻</span>Todo mundo com o DEV CODE aberto?<br>Aperte → para o passo 1.</div>'; },
      async r => { $("paT").textContent = "DEV CODE · Tela Inicial"; L.innerHTML = '<div class="cxd">Novo projeto Python<div class="cp"></div><div class="bot">Criar</div></div>'; await r.espera(600); await r.digita(um(".cp", L), "meu-servidor", { simples: true, vel: 90 }); await r.espera(400); pula(um(".bot", L)); await r.espera(500); um(".bot", L).textContent = "✓ Projeto criado"; um(".bot", L).style.background = "var(--ok)"; },
      async r => { $("paT").textContent = "DEV CODE · Terminal"; L.innerHTML = "<div></div>"; const t = terminal(L.firstChild, async () => {}); t.I.readOnly = true; t.el.style.fontSize = "24px"; t.prompt('<span class="p">C:\\meu-servidor&gt;</span>'); await r.espera(500); await t.digita(r, "pip install flask", 80); t.ocupa(true); t.escreve("Collecting flask"); const b = t.escreve('  <span class="bar"></span> <span class="c"></span>'); for (let i = 1; i <= 25; i++) { b.children[0].style.width = i * 14 + "px"; b.children[1].textContent = i * 4 + "%"; await r.espera(60); } t.escreve("Successfully installed flask ✓", "g"); },
      async r => { $("paT").textContent = "DEV CODE · app.py"; L.innerHTML = '<pre class="cd"></pre>'; await r.espera(400); await r.digita(L.firstChild, APP, { vel: 60 }); },
      async r => { $("paT").textContent = "DEV CODE · ▶ Rodar"; L.innerHTML = '<div class="cxd">Antes de rodar: o que vai aparecer no navegador?<div class="opc">inicio</div><div class="opc">Olá, servidor!</div><div class="opc">True</div></div><pre class="cd"></pre>'; await r.espera(2600); const o = todos(".opc", L)[1]; o.classList.add("ok"); pula(o); await r.espera(900); um(".cxd", L).remove(); await r.digita(L.firstChild, "> python app.py", { simples: true, vel: 50 }); L.firstChild.innerHTML += '\n<span class="s"> * Running on http://127.0.0.1:5000</span>'; },
      async r => { $("paT").textContent = "Navegador"; L.innerHTML = '<div class="nav"><div></div><div></div></div>'; const [a, b] = todos(".nav > div", L); await r.espera(500); await r.digita(a, "127.0.0.1:5000", { simples: true, vel: 90 }); b.innerHTML = '<i class="gira-ic"></i>'; await r.espera(700); b.textContent = "Olá, servidor! 🎉"; confete(b); }];
    const vai = i => { li.forEach((e, k) => e.classList.toggle("on", k === i - 1)); F[i](cx.nova()); }; li.forEach((e, k) => toque(e, () => vai(k + 1))); passos("pratica", (c, p) => { cx = c; vai(p); });
  })();

  /* ===== 20. laboratório do erro ===== */
  (() => {
    const run = ' * Running on http://127.0.0.1:', E = [
      { cmd: "python app.py", erro: "'python' não é reconhecido como um comando interno\nou externo, um programa operável ou um arquivo em lotes.", d: "<b>Sem PATH.</b> O terminal não sabe onde o Python mora. O que faltou na instalação?", fix: ["# reinstalei com Add Python to PATH ✓", "python --version"], ok: "Python 3.12.4", f: 'Reinstale o Python marcando <b>"Add Python to PATH"</b> e <b>feche e abra</b> o terminal.' },
      { cmd: "python app.py", erro: "Traceback (most recent call last):\n  File \"app.py\", line 1, in <module>\n    from flask import Flask\nModuleNotFoundError: No module named 'flask'", linha: 0, d: "<b>Faltou instalar.</b> Leia a <b>última linha</b>: ela sempre conta o problema.", fix: ["pip install flask", "python app.py"], ok: run + 5000, f: "Rode <code>pip install flask</code> no terminal do projeto e tente de novo." },
      { cmd: "python app.py", sem: true, erro: "  File \"app.py\", line 6\n    return \"Olá, servidor!\"\n    ^^^^^^\nIndentationError: expected an indented block after\nfunction definition on line 5", linha: 5, d: "<b>Espaço faltando.</b> O erro até diz a linha: <b>line 6</b>. O que tem de estranho nela?", fix: ["python app.py"], ok: run + 5000, f: "A linha do <code>return</code> precisa de <b>4 espaços</b> antes. Python liga pra isso!" },
      { cmd: "python app.py", erro: "Address already in use\nPort 5000 is in use by another program.", linha: 7, d: "<b>Porta ocupada.</b> Já tem um servidor rodando na 5000. Alguém esqueceu ligado!", porta: true, fix: ["python app.py"], ok: run + 5001, f: "Pare o antigo com <kbd>Ctrl + C</kbd> ou troque a porta: <code>app.run(port=5001)</code>." }];
    let c, at; const bs = todos(".erl .esc");
    const code = (e, novo) => { let l = APP.split("\n"); if (e.sem && !novo) l[5] = l[5].trim(); if (e.porta && novo) l[7] = "app.run(port=5001)"; $("erC").innerHTML = l.map((x, i) => { const h = realca(x) || " "; return i === e.linha ? `<span class="${novo ? "posto" : "falta"}">${h}</span>` : h; }).join("\n"); };
    async function erra(i) { at = i; const r = c.nova(), e = E[i], o = $("erO"); bs.forEach((b, k) => b.classList.toggle("on", k === i)); $("erB").disabled = true; $("erC").innerHTML = realca(e.sem ? APP.replace("    return", "return") : APP); o.innerHTML = ""; diz("erF", "Rodando…"); await r.espera(500); await r.digita(o, "> " + e.cmd, { simples: true, vel: 60 }); await r.espera(500); o.innerHTML += `\n<span class="erro">${esc(e.erro)}</span>`; treme(o); if (e.linha !== undefined) code(e); await r.espera(500); diz("erF", "🔎 " + e.d); $("erB").disabled = false; }
    toque($("erB"), async () => { const r = c.nova(), e = E[at], o = $("erO"); $("erB").disabled = true; if (e.linha !== undefined) { code(e, true); } diz("erF", "🔧 " + e.f); await r.espera(700); o.innerHTML = ""; for (const x of e.fix) { o.insertAdjacentHTML("beforeend", "<div></div>"); await r.digita(o.lastChild, (x[0] === "#" ? "" : "> ") + x, { simples: true, vel: 50 }); await r.espera(450); } o.insertAdjacentHTML("beforeend", `<div>${e.ok}</div>`); confete(o); });
    bs.forEach((b, i) => toque(b, () => erra(i))); cena("erros", async x => { c = x; $("erC").textContent = $("erO").textContent = ""; await x.espera(400); erra(0); });
  })();

  /* ===== 21. quiz final ===== */
  quizFinal([["O que o pip faz?", ["Desenha telas", "Instala bibliotecas", "Desliga o PC", "Cria sites sozinho"], 1], ["Em 127.0.0.1:5000, o 5000 é…", ["A senha", "A porta", "O ano", "A velocidade"], 1], ["Pra que serve o requirements.txt?", ["Lista as bibliotecas do projeto", "Guarda senhas", "É o código do servidor", "Apaga a .venv"], 0], ["Deu ModuleNotFoundError: 'flask'. O que fazer?", ["Formatar o PC", "pip install flask", "Mudar a cor do tema", "Apagar o app.py"], 1], ["Qual linha LIGA o servidor Flask?", ["from flask import Flask", '@app.route("/")', "app.run()", 'return "Olá"'], 2]], "Perfeito! Ambiente dominado 🏆");

  /* ===== 22. fim ===== */
  cena("fim", async c => { await c.espera(2600); while (c.vivo) { await c.voa("GET /", $("fzA"), $("fzB"), { dur: 1200, arco: 50 }); pula($("fzB")); await c.espera(350); await c.voa(pac("Olá, servidor! 🎉", "volta"), $("fzB"), $("fzA"), { dur: 1200, arco: 50 }); pula($("fzA")); await c.espera(900); } });
})();
