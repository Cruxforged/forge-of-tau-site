const Sky = (() => {
  const LOOKS = {
    "Mercury": [1, "#4a4038", "#d8c0a0"], "Venus": [1, "#7a4a22", "#f0b878"], "Earth": [2, "#164a66", "#8b9a6c"], "Mars": [1, "#6b2f1e", "#e8a070"],
    "Phobos": [1, "#4a3a34", "#c89a7c"], "Deimos": [1, "#5a1c1a", "#e0764a"], "Ceres": [1, "#4c4a3a", "#c8c090"], "Jupiter": [4, "#8a5a3c", "#f0d9b8"],
    "Europa": [1, "#3a5f7a", "#e4f0f4"], "Saturn": [4, "#8a6f3c", "#f0e0a8"], "Uranus": [4, "#23606e", "#a6e0de"], "Neptune": [4, "#24448a", "#8fb8f0"],
    "Pluto": [1, "#4a4456", "#d0c4d8"], "Sedna": [1, "#5a2a22", "#d8a890"], "Eris": [1, "#4a3a34", "#c8a898"], "Lua": [1, "#59636e", "#e4e4de"],
    "Kuva Fortress": [1, "#5c2a2a", "#f0a08a"], "Void": [4, "#6a5a3a", "#f4ecd0"], "Zariman": [3, "#6d5a35", "#e8d6a0"], "Duviri": [4, "#8a5a4a", "#f0d9a8"],
    "Sanctum": [3, "#4a3a5c", "#c8b0e8"], "Hollvania": [3, "#2c4a3c", "#a8d8a0"], "Space": [4, "#2a3a5c", "#a8b8e0"],
    "Perita": [2, "#4a4230", "#b8a888"], "Fornax": [2, "#24405a", "#c0a890"]
  };
  const NAMES = Object.keys(LOOKS);
  const FIGURES = ["Deimos", "Duviri", "Kuva Fortress", "Void", "Zariman", "Space", "Hollvania"], DRAWN = ["Sanctum"];
  const AIR = ["Venus", "Earth", "Jupiter", "Saturn", "Uranus", "Neptune", "Perita", "Fornax"];
  const ALIASES = [[/cetus|eidolon|plains/i, "Earth"], [/orb vallis|fortuna|profit/i, "Venus"], [/cambion|necralisk|isolation|deimos/i, "Deimos"], [/cavia|sanctum|albrecht|archimedea/i, "Sanctum"], [/h[oö]llvania|1999|hex/i, "Hollvania"], [/chrysalith|zariman/i, "Zariman"], [/duviri|circuit/i, "Duviri"], [/kuva/i, "Kuva Fortress"], [/proxima|veil/i, "Space"]];
  const NOISE = `precision highp float;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
`;
  const BACK = NOISE + `uniform vec2 res;uniform float t;uniform vec3 b;
void main(){vec2 u=gl_FragCoord.xy/res;vec2 q=(gl_FragCoord.xy-.5*res)/res.y*1.5;
float w=fbm(vec3(q,t*.012)),c=fbm(vec3(q+w*1.5,t*.016+4.));vec3 a=vec3(.045,.15,.185);
vec3 col=mix(a*.62,a*1.2,smoothstep(.25,.75,c));
float g=1./(1.+dot(u-vec2(.16,.8),u-vec2(.16,.8))*14.);col+=b*(.22*g+.08*smoothstep(.45,.85,w)*(.3+g));
gl_FragColor=vec4(col+(h(vec3(gl_FragCoord.xy,1.))-.5)*.012,1.);}`;
  const BALL = NOISE + `uniform vec2 res;uniform float t,type,seed,pic,air,ring;uniform vec3 a,b;uniform sampler2D map;
void main(){float k=ring>.5?2.4:1.26;vec2 p=(gl_FragCoord.xy/res*2.-1.)*k;float d=length(p),e=smoothstep(1.,1.-2.4*k/res.x,d);vec3 L=normalize(vec3(-.75,.55,.5));vec3 m=vec3(p,sqrt(max(0.,1.-d*d)));float an=t*.09+seed;mat3 R=mat3(cos(an),0,sin(an),0,1,0,-sin(an),0,cos(an));vec3 q=R*m,nn=m;float f;
if(pic>.5)f=0.;
else if(type<1.5)f=fbm(q*2.4+seed+fbm(q*3.+seed)*1.4);
else if(type<2.5){f=smoothstep(.44,.56,fbm(q*2.1+seed))*.75+fbm(q*7.)*.2;f=mix(f,1.5,smoothstep(.52,.7,fbm(q*vec3(2.6,5.,2.6)+t*.02+9.))*.8);}
else if(type<3.5){vec3 z=floor(q*3.2+.5);nn=normalize(mix(m,normalize(z*R+.001),.55));f=.35+.6*h(z+seed);}
else f=fbm(vec3(q.x*1.2,q.y*7.+fbm(q*2.5+seed)*3.,q.z*1.2)+seed);
vec3 c=mix(a,b,smoothstep(.2,.75,f));if(type>1.5&&type<2.5)c=mix(c,vec3(.95),clamp(f-1.,0.,.5)*1.6);
if(pic>.5){float w=ring>.5?.39:.2;vec3 v=vec3(m.x*cos(w)-m.y*sin(w),m.x*sin(w)+m.y*cos(w),m.z);c=texture2D(map,vec2(atan(v.x,v.z)/6.2832-t*.008+seed*.13,.5-asin(clamp(v.y,-1.,1.))/3.1416)).rgb*1.12;}
float li=dot(nn,L);c*=.14+1.2*smoothstep(-.18,.85,li);c+=mix(b,vec3(1.),.3)*pow(1.-m.z,3.)*(.12+.75*smoothstep(-.3,.6,li))*air;
float at=(1.-e)*exp(-(d-1.)*12.)*smoothstep(-.4,.8,dot(normalize(vec3(p,0.)),L))*smoothstep(1.26,1.1,d);
at*=air;vec4 o=vec4(c*e+b*at*.5,e+at*.15);
if(ring>.5){vec3 N=normalize(vec3(.35,.86,.34));vec3 X=vec3(p,-(N.x*p.x+N.y*p.y)/N.z);float r=length(X);
float q2=smoothstep(1.28,1.32,r)*smoothstep(2.02,1.98,r)*(.35+.65*n(vec3(r*26.,2.,5.)))*(1.-.85*smoothstep(.02,.0,abs(r-1.74)));
float dark=dot(X,L)<0.&&length(cross(X,L))<1.?.18:1.;if(d<1.&&X.z<m.z)q2=0.;q2*=.9;
o=mix(o,vec4(b*(.45+.4*n(vec3(r*11.,7.,1.)))*dark,1.),q2);}
gl_FragColor=o;}`;
  const VERTEX = "attribute vec2 q;void main(){gl_Position=vec4(q,0,1);}";
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

  function planetOf(places) {
    const place = [].concat(places || [])[0] || "", inside = (String(place).match(/\(([^()]*)\)\s*$/) || [])[1];
    for (const text of [inside, place]) {
      if (!text) continue;
      const alias = ALIASES.find(([re]) => re.test(text));
      if (alias) return alias[1];
      const name = NAMES.find(n => text === n || text.startsWith(n + " ") || text.endsWith(" " + n));
      if (name) return name;
    }
    return "Void";
  }
  const globe = (name, cls = "") => {
    const [, a, b] = LOOKS[name] || LOOKS.Void;
    return `<span class="globe ${cls}" style="--a:${a};--b:${b}" aria-hidden="true"><canvas data-planet="${name}"${cls === "still" ? ' data-still="1"' : ""}></canvas></span>`;
  };

  function painter(canvas, shader) {
    const gl = canvas.getContext("webgl", {alpha: true, premultipliedAlpha: true, powerPreference: "low-power"});
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [kind, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, shader]]) {
      const s = gl.createShader(kind);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const q = gl.getAttribLocation(program, "q"), at = {};
    gl.enableVertexAttribArray(q);
    gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    const load = image => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      if (!image) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3));
      else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
      gl.generateMipmap(gl.TEXTURE_2D);
      return texture;
    };
    const blank = load(null);
    const draw = (w, h, values, texture) => {
      if (gl.isContextLost()) return false;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(at.res ??= gl.getUniformLocation(program, "res"), w, h);
      gl.bindTexture(gl.TEXTURE_2D, texture || blank);
      for (const k in values) {
        const l = at[k] ??= gl.getUniformLocation(program, k);
        Array.isArray(values[k]) ? gl.uniform3fv(l, values[k]) : gl.uniform1f(l, values[k]);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    };
    return Object.assign(draw, {load});
  }

  let back = null, ball = null, off = null, goal = rgb("#f0bf69"), glow = goal, calm = null, looping = false;
  let skyAt = 0, bigAt = 0, smallAt = 0;
  const time = () => calm.matches ? 20 : performance.now() / 1000;

  const images = new Map();
  function imageOf(name) {
    if (document.documentElement.hasAttribute("data-snapshot") || DRAWN.includes(name) || !Object.hasOwn(LOOKS, name)) return null;
    if (!images.has(name)) {
      const image = new Image(), entry = {image, ready: false, texture: null};
      images.set(name, entry);
      image.onload = () => { entry.ready = true; planets(); };
      image.src = `/planets/${name.toLowerCase().replace(/ /g, "")}.webp?v=3`;
    }
    return images.get(name).ready ? images.get(name) : null;
  }

  function planets(large) {
    if (!ball) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    for (const canvas of document.querySelectorAll("canvas[data-planet]")) {
      const drawn = canvas.dataset.still && canvas._drawn;
      if (drawn && (drawn === 2 || !imageOf(canvas.dataset.planet))) continue;
      const box = canvas.getBoundingClientRect(), size = Math.round(box.width * dpr);
      if (!size || box.bottom < 0 || box.top > innerHeight || large && box.width < 160 && canvas._drawn) continue;
      const name = canvas.dataset.planet, [type, a, b] = LOOKS[name] || LOOKS.Void;
      const found = imageOf(name), figure = found && FIGURES.includes(name);
      if (found && !figure) found.texture ??= ball.load(found.image);
      if (!figure && !ball(size, size, {t: time(), type, seed: NAMES.indexOf(name) * 3 + 1, a: rgb(a), b: rgb(b), pic: found ? 1 : 0, air: !found || AIR.includes(name) ? 1 : .25, ring: name === "Saturn" ? 1 : 0}, found && found.texture)) return;
      if (canvas.width !== size) canvas.width = canvas.height = size;
      const c = canvas.getContext("2d");
      c.clearRect(0, 0, size, size);
      if (figure) {
        const side = size * .77, lift = Math.sin(time() * .7) * size * .012;
        c.imageSmoothingQuality = "high";
        c.drawImage(found.image, (size - side) / 2, (size - side) / 2 + lift, side, side);
      } else c.drawImage(off, 0, 0);
      canvas._drawn = found ? 2 : 1;
    }
  }
  function sky() {
    if (!back) return;
    glow = glow.map((v, i) => v + (goal[i] - v) * (calm.matches ? 1 : .2));
    back(Math.ceil(innerWidth / 3), Math.ceil(innerHeight / 3), {t: time(), b: glow});
  }
  function frame(now) {
    looping = !calm.matches && !!back;
    if (!looping) return;
    if (now - skyAt >= 95) { skyAt = now; sky(); }
    if (now - bigAt >= 45) {
      const all = now - smallAt >= 130;
      bigAt = now;
      if (all) smallAt = now;
      planets(!all);
    }
    requestAnimationFrame(frame);
  }
  function wake() {
    sky();
    planets();
    if (!looping && !calm.matches && back) { looping = true; requestAnimationFrame(frame); }
  }
  function build() {
    try {
      back = painter(document.getElementById("sky"), BACK);
      ball = painter(off, BALL);
      for (const entry of images.values()) entry.texture = null;
    } catch (e) { back = null; }
    if (!back || !ball) back = ball = null;
    document.body.classList.toggle("flat", !back);
    if (back) wake();
  }
  function start() {
    calm = matchMedia("(prefers-reduced-motion:reduce)");
    off = document.createElement("canvas");
    for (const canvas of [document.getElementById("sky"), off]) {
      canvas.addEventListener("webglcontextlost", e => {
        e.preventDefault();
        back = ball = null;
        document.body.classList.add("flat");
      });
      canvas.addEventListener("webglcontextrestored", build);
    }
    calm.onchange = wake;
    addEventListener("resize", () => { sky(); planets(); });
    addEventListener("scroll", () => { if (calm.matches) planets(); }, {passive: true});
    build();
  }
  function tint(color) {
    if (!/^#[0-9a-f]{6}$/i.test(color || "")) return;
    goal = rgb(color);
    if (back && calm.matches) sky();
  }
  return {start, tint, planets, planetOf, globe, LOOKS};
})();

if (typeof module !== "undefined") module.exports = Sky;
