// Edite seus dados aqui. Mantenha o prefixo mailto: no e-mail.
const CONFIG = {
  "nome": "Leandro Silva",
  "titulo": "Dados, desenvolvimento e automação",
  "frase": "Crio soluções práticas com dados e tecnologia. Trabalho com integração de sistemas, aplicações e ferramentas que simplificam processos.",
  "email": "mailto:leandrojs1982@gmail.com",
  "github": "https://github.com/leandrojs82",
  "linkedin": "https://www.linkedin.com/in/leandro-silva82/",
  "local": "Contagem, Minas Gerais, Brasil",
  "sobre": [
    "Sou formado em Análise e Desenvolvimento de Sistemas pela Una e atuo com integração e qualidade de dados e desenvolvimento de aplicações.",
    "Na CheckMultas, trabalho com arquivos de sistemas legados, consultas SQL, cargas em PostgreSQL e aplicações Java/Spring. Também mantenho uma rotina de estudos para revisar conhecimentos e explorar novas possibilidades."
  ],
  "stack": [
    "SQL",
    "PostgreSQL",
    "MySQL",
    "Java",
    "Spring Boot",
    "JavaScript",
    "Python",
    "Excel",
    "Git",
    "ETL",
    "Validação de dados",
    "Limpeza de dados",
    "Padronização de dados",
    "SheetJS"
  ],
  "trajetoria": [
    [
      "CheckMultas",
      "Integração e qualidade de dados, validação de registros veiculares e infrações, comparação de relatórios e desenvolvimento Java/Spring em sistemas de gestão de frotas."
    ],
    [
      "Villefort Consulting",
      "Mais de 10 anos de trajetória com suporte, implantação de sistemas e dados, incluindo a implantação de mais de 30 convênios com órgãos públicos e instituições bancárias."
    ]
  ],
  "interesses": [
    [
      "◫",
      "Leitura",
      "Livros, ideias e descobertas que acompanham meu aprendizado."
    ],
    [
      "♞",
      "Xadrez",
      "Um interesse que reúne estratégia, atenção e aprendizado a cada partida."
    ],
    [
      "φ",
      "Filosofia",
      "Um espaço para estudar ideias e refletir sobre diferentes perspectivas."
    ],
    [
      "◉",
      "Fotografia",
      "O estudo da luz, da composição e das histórias presentes em cada imagem."
    ],
    [
      "✳",
      "Arte",
      "Uma forma de conhecer expressões, observar detalhes e ampliar o olhar."
    ]
  ],
  contato: "Aberto a oportunidades remotas como Analista de Dados Jr. ou Programador Jr. em integração de dados, automação e desenvolvimento Java.",
  // Número, complemento e legenda
  numeros: [
    [10, "", "anos de trajetória na Villefort Consulting"],
    [30, "", "convênios implantados com órgãos e instituições"],
    [800, " mil", "veículos nos sistemas de frotas em que atuo"]
  ],
  projetos: [
    {
      nome: "Vehicula · Ferramentas", arte: "frotas",
      url: "https://leandrojs82.github.io/vehicula/",
      descricao: "Converte e valida placas tradicionais e Mercosul em lote. Transforma JSON em CSV, prepara listas para SQL IN e unifica e verifica arquivos para cargas no PostgreSQL.",
      stack: ["JavaScript", "SheetJS"]
    },
    {
      nome: "OmniA — Canivete Suíço Digital", arte: "utilitarios",
      url: "https://omnia-virid-ten.vercel.app/",
      descricao: "29 utilitários para textos, datas, números, senhas, dados de teste, criptografia e Pomodoro. Tudo roda no navegador, com busca por Ctrl+K, favoritos e temas claro e escuro.",
      stack: ["HTML", "CSS", "JavaScript", "Vercel"]
    },
    {
      nome: "PADRONIZA · Portal de Ferramentas", arte: "folha",
      url: "https://leandrojs82.github.io/portal_ferramentas_padroniza/",
      descricao: "Converte arquivos TXT e planilhas de margem da folha de pagamento em CSVs padronizados. Também renomeia arquivos, compara TXT com CSV e ajusta matrículas.",
      stack: ["JavaScript"]
    },
    {
      nome: "TreadmillPro — Treino Inteligente na Esteira", arte: "treino",
      url: "https://leandrojs82.github.io/TreadmillPro/",
      descricao: "Aplicativo 100% offline para treinos intervalados. Escolha um treino pronto ou monte blocos por velocidade, inclinação e ritmo (pace). Inclui tela cheia, avisos sonoros e histórico local.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage"]
    },
    {
      nome: "Desafio Full Stack Semanal", arte: "estudos",
      url: "https://github.com/leandrojs82/Desafio_Full_Stack_Semanal",
      descricao: "10 desafios práticos com funcionalidades, instruções de execução e aprendizados. Os temas incluem QR Code, análise de despesas, APIs Java/Spring, SQL, auditoria de cadastro e relatório de vendas.",
      stack: ["HTML", "CSS", "JavaScript", "Python", "Java", "Spring Boot", "PostgreSQL"]
    }
  ]
};

const $ = selector => document.querySelector(selector);
const chips = items => '<div class="skills">' + items.map(item => `<span>${item}</span>`).join("") + '</div>';
const [first, ...last] = CONFIG.nome.split(" ");
$("h1 span:first-child").textContent = first;
$("h1 span:last-child").textContent = last.join(" ");
$(".hero h2").textContent = CONFIG.titulo;
$(".hero p").textContent = CONFIG.frase;
$(".facts").innerHTML = CONFIG.numeros.map(([n, unit, label]) =>
  `<div class="fact"><strong><b>${n}</b>${unit}<i>+</i></strong><span>${label}</span></div>`
).join("") + '<a href="#sobre" aria-label="Ir para Sobre mim">↓</a>';
$(".about-copy").innerHTML = CONFIG.sobre.map(p => `<p>${p}</p>`).join("") + chips(CONFIG.stack);
$(".projects").innerHTML = CONFIG.projetos.map(p => `
  <a class="project" href="${p.url}" target="_blank" rel="noopener noreferrer">
    <div class="project-visual" aria-hidden="true">
      <img src="./assets/projetos/${p.arte}.webp" width="1280" height="780" alt="" loading="lazy" decoding="async" draggable="false">
    </div>
    <h3>${p.nome.split(/ · | — /)[0]} ↗</h3>
  </a>`).join("");
$(".experience").innerHTML = CONFIG.trajetoria.map(([name, description]) =>
  `<article><h3>${name}</h3><p>${description}</p></article>`).join("");
$(".interest-list").innerHTML = CONFIG.interesses.map(([icon, name, description]) =>
  `<article><i aria-hidden="true">${icon}</i><h3>${name}</h3><p>${description}</p></article>`).join("");
$("#contato p").textContent = CONFIG.contato;
for (const key of ["email", "github", "linkedin"]) $("#"+key).href = CONFIG[key];
$("small").textContent = `© ${new Date().getFullYear()} ${CONFIG.nome} · ${CONFIG.local}`;

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
// A distância até o projeto ativo determina a posição de cada cartão no leque.
function setupCarousel() {
  const list = $(".projects");
  const slides = [...list.children];
  const count = $(".carousel-count");
  const controls = $(".carousel-controls");
  controls.hidden = slides.length < 2;

  let current;
  const format = n => String(n).padStart(2, "0");

  const picker = $(".project-picker");
  const choices = CONFIG.projetos.map((project, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", project.nome);
    button.setAttribute("aria-controls", list.id);
    button.innerHTML = `<span class="sample ${project.arte}">${format(i+1)}</span>
      <span class="short-name">${project.nome.split(/ · | — /)[0]}</span>`;
    button.addEventListener("click", () => move(i-current));
    picker.append(button);
    return button;
  });
  const nextButton = controls.querySelector('[data-step="1"]');

  function select(i) {
    if (current === i) return;
    current = i;
    count.innerHTML = `<strong>${format(i+1)}</strong> / ${format(slides.length)}`;
    choices.forEach((button, index) => button.setAttribute("aria-pressed", index === i));
    const next = CONFIG.projetos[(i+1) % slides.length];
    nextButton.dataset.preview = next.nome;
    nextButton.setAttribute("aria-label", "Próximo projeto, " + next.nome);
    slides.forEach((slide, index) => {
      let offset = (index - i + slides.length) % slides.length;
      if (offset > slides.length / 2) offset -= slides.length;
      slide.dataset.offset = offset;
      slide.hidden = Math.abs(offset) > 2;
      slide.tabIndex = index === i ? 0 : -1;
      slide.setAttribute("aria-label", (offset ? "Destacar " : "Abrir ") + CONFIG.projetos[index].nome);
    });
    const project = CONFIG.projetos[i];
    $(".project-body").innerHTML = `
      <h3>${project.nome}</h3>
      <p>${project.descricao}</p>${chips(project.stack)}
      <a class="textlink" href="${project.url}" target="_blank" rel="noopener noreferrer">Conhecer a aplicação ↗</a>`;
    if (list.contains(document.activeElement)) slides[i].focus({preventScroll:true});
  }

  function move(step) {
    select((current + step + slides.length) % slides.length);
  }

  controls.querySelectorAll("[data-step]").forEach(button => {
    button.addEventListener("click", () => move(Number(button.dataset.step)));
  });
  $(".carousel").addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
    if (picker.contains(event.target)) choices[current].focus({preventScroll:true});
  });
  // Arrastar gira o leque. Um clique lateral destaca o projeto antes de abrir.
  let drag, suppressClick = false;
  list.addEventListener("dragstart", event => event.preventDefault());
  list.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    drag = {id:event.pointerId, start:event.clientX};
  });
  list.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId || (event.pointerType === "mouse" && !event.buttons)) return;
    const dx = event.clientX - drag.start;
    if (Math.abs(dx) < 8 && !suppressClick) return;
    suppressClick = true;
    list.setPointerCapture(event.pointerId);
    if (!reduced.matches) list.style.setProperty("--drag", Math.max(-65,Math.min(65,dx*.4))+"px");
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    const dx = drag.start - event.clientX;
    drag = null;
    list.style.removeProperty("--drag");
    if (event.type === "pointerup" && suppressClick && Math.abs(dx)>35) move(Math.sign(dx));
  }
  list.addEventListener("pointerup", release);
  list.addEventListener("pointercancel", release);
  list.addEventListener("click", event => {
    const slide = event.target.closest(".project");
    if (!slide) return;
    if (suppressClick && event.detail) {
      event.preventDefault();
    } else if (slide.dataset.offset !== "0") {
      event.preventDefault();
      select(slides.indexOf(slide));
    }
  });
  select(0);
}
setupCarousel();
const mouse = matchMedia("(hover: hover) and (pointer: fine)");
const words = ["Dados", "Automação", "Desenvolvimento", "SQL", "Java"];
$(".marquee").innerHTML = ("<div>" + words.map(w => w + " <i>•</i> ").join("") + "</div>").repeat(4);

// A leitura e os links independem das bibliotecas de movimento.
document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    const scroll = window.Lenis && new Lenis({lerp: .12, anchors:true});
    const frame = time => scroll.raf(time * 1000);
    if (scroll) {
      scroll.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(frame);
    }
    gsap.from(".fact b", {innerText:0, snap:{innerText:1}, duration:1.15, scrollTrigger:{trigger:".facts",start:"top 98%",once:true}, ease:"power2.out"});
    document.querySelectorAll(".section").forEach(section => {
      const trigger = {trigger:section, start:"top 94%", once:true};
      gsap.from(section.querySelector("h2 span"), {yPercent:115,duration:.8,scrollTrigger:trigger});
      gsap.from(section.children[1], {y:24,opacity:0,duration:.65,scrollTrigger:trigger});
    });
    document.querySelectorAll(".project-visual img").forEach(el => {
      gsap.fromTo(el, {yPercent:-1.2}, {yPercent:1.2,ease:"none",scrollTrigger:{trigger:el.parentElement,scrub:true}});
    });
    return () => {
      gsap.ticker.remove(frame);
      scroll?.destroy();
    };
  });
});

const cursor = document.createElement("div");
cursor.className = "cursor";
cursor.setAttribute("aria-hidden", "true");
document.body.append(cursor);
document.addEventListener("pointermove", event => {
  if (!mouse.matches || reduced.matches || event.pointerType !== "mouse") return;
  cursor.style.transform = `translate(${event.clientX}px,${event.clientY}px)`;
  cursor.classList.toggle("ver", !!event.target.closest(".project"));
  cursor.classList.toggle("slide", !!event.target.closest('.project[data-offset="0"] .project-visual'));
});
document.documentElement.addEventListener("pointerleave", () => cursor.style.transform = "");
document.querySelectorAll(".button").forEach(button => {
  button.addEventListener("pointermove", e => {
    if (!mouse.matches || reduced.matches) return;
    const rect = button.getBoundingClientRect();
    button.style.translate = `${(e.clientX-rect.left-rect.width/2)*.13}px ${(e.clientY-rect.top-rect.height/2)*.25}px`;
  });
  button.addEventListener("pointerleave", () => button.style.translate = "");
});

// Metal líquido. A superfície e seus reflexos são calculados na placa gráfica.
async function sculpture() {
  const host = $(".hero-art");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {alpha:true, antialias:true});
  if (!context) return;
  const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js");
  const renderer = new THREE.WebGLRenderer({canvas,context,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-2,2,2,-2,.1,20);
  camera.position.z = 6;
  const clock = {value:0};
  // A grade é enrolada em uma curva fechada. A espessura varia ao longo da volta.
  const metal = new THREE.Mesh(
    new THREE.PlaneGeometry(1,1,240,64),
    new THREE.ShaderMaterial({
      uniforms:{clock},
      side:THREE.DoubleSide,
      vertexShader: `
        uniform float clock;
        varying vec3 normalView;
        varying vec3 point;
        vec3 surface(float u, float v){
          float t=clock*.52;
          float a=cos(u), b=sin(u);
          vec3 center=vec3(1.32*a-.18*sin(2.*u),
            .49*b+.21*a-.04*cos(3.*u)+.225*sin(3.*u+.2*sin(t)),
            .29*sin(2.*u+t*.6));
          float r=.15+.218*a*a+.033*sin(4.*u+t);
          float twist=2.*u+.4*sin(t);
          float width=cos(v)*r;
          float depth=sin(v)*r*1.36;
          float radial=width*cos(twist)-depth*sin(twist);
          return center+vec3(a*radial,b*radial,width*sin(twist)+depth*cos(twist));
        }
        void main(){
          vec2 angle=uv*6.2831853;
          float u=angle.x,v=angle.y;
          vec3 p=surface(u,v);
          vec3 du=surface(u+.002,v)-surface(u-.002,v);
          vec3 dv=surface(u,v+.002)-surface(u,v-.002);
          normalView=normalMatrix*normalize(cross(du,dv));
          point=(modelViewMatrix*vec4(p,1.)).xyz;
          gl_Position=projectionMatrix*vec4(point,1.);
        }`,
      fragmentShader: `
        varying vec3 normalView;
        varying vec3 point;
        float panel(float d,float w,float blur){
          return 1.-smoothstep(w,w+blur,abs(d));
        }
        void main(){
          vec3 N=normalize(normalView);
          vec3 R=reflect(vec3(0.,0.,-1.),N);
          // Refletores de estúdio, faixas de luz branca e azul-cobalto.
          float h=R.y+.24*R.x+.2*sin(3.*R.x+point.x*2.)+.14*point.y;
          float side=R.x-.33*R.z+.2*point.x;
          vec3 silver=vec3(.94,.96,1.);
          vec3 blue=vec3(.005,.13,1.);
          vec3 c=vec3(.012,.016,.032)+silver*(.08+.08*R.z)*(.5+.5*R.y);
          c+=silver*(panel(h-.68,.06,.095)*.9+panel(h-.42,.012,.024)*.65);
          c+=silver*panel(side+.57,.036,.21)*(.46+.46*R.y);
          c+=silver*panel(h+.82,.02,.065)*.94;
          c+=blue*panel(h+.38,.14,.34)*(.98+.28*R.x);
          c+=vec3(.05,.34,1.)*panel(h+.25,.012,.046);
          c+=blue*panel(side-.82,.04,.16)*(.54-.42*R.y);
          c+=silver*panel(side-.33,.014,.045)*max(0.,R.y);
          c+=vec3(.66,.78,1.)*pow(1.-abs(N.z),4.);
          // Reserve contraste atrás das letras brancas.
          c*=1.-.54*smoothstep(.48,1.,abs(point.x))*(1.-smoothstep(.2,.5,abs(point.y)));
          gl_FragColor=vec4(c,1.);
        }`
    })
  );
  metal.frustumCulled=false;
  scene.add(metal);
  let x=0, y=0, visible=false, request, previous=0, time=0;
  function draw(now=0) {
    if (!reduced.matches && visible) request=requestAnimationFrame(draw);
    if (now && now-previous<32) return;
    if (now) {
      time += Math.min(now-previous,60)/1000;
      previous=now;
    }
    clock.value=time;
    metal.rotation.x += (.15*Math.sin(time*.56) + y - metal.rotation.x)*.09;
    metal.rotation.y += (.12*Math.sin(time*.48) + x - metal.rotation.y)*.09;
    metal.rotation.z = .032*Math.sin(time*.38);
    renderer.render(scene,camera);
  }
  function update() {
    cancelAnimationFrame(request);
    const w=host.clientWidth, h=host.clientHeight;
    const scale=2.06/w;
    Object.assign(camera,{left:-w*scale,right:w*scale,top:h*scale,bottom:-h*scale});
    camera.updateProjectionMatrix();
    renderer.setSize(w,h);
    draw();
  }
  $(".hero").addEventListener("pointermove", e => {
    if (mouse.matches && !reduced.matches) {
      x=(e.clientX/innerWidth-.5)*.48;
      y=(e.clientY/innerHeight-.5)*.38;
    }
  });
  $(".hero").addEventListener("pointerleave", () => x=y=0);
  host.addEventListener("pointerdown", e => {
    if (!reduced.matches) host.setPointerCapture(e.pointerId);
  });
  host.addEventListener("pointermove", e => {
    if (!host.hasPointerCapture(e.pointerId) || reduced.matches) return;
    e.stopPropagation();
    const rect=host.getBoundingClientRect();
    x=((e.clientX-rect.left)/rect.width-.5)*1.6;
    y=((e.clientY-rect.top)/rect.height-.5)*1.4;
  });
  host.addEventListener("lostpointercapture", () => x=y=0);
  canvas.addEventListener("webglcontextlost", () => {
    visible=false;
    cancelAnimationFrame(request);
    canvas.remove();
  });
  update();
  host.append(canvas);
  new ResizeObserver(update).observe(host);
  new IntersectionObserver(([entry]) => {
    visible=entry.isIntersecting;
    update();
  }).observe(host);
  reduced.addEventListener("change",update);
}
sculpture().catch(() => console.warn("Arte em gradiente ativa. WebGL ou Three.js indisponível."));
