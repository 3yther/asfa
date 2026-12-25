// A black hole, drawn by following light. Each pixel sends a ray that is bent step by step the way a Schwarzschild black hole
// bends it, so the far side of the disk folds up over the shadow and the thin photon ring appear by themselves.
// Units: the horizon has radius 1. Plain WebGL 2, no libraries. Shared by the Cosmos screen and Mission Control.
const VS = `#version 300 es
in vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;

const TRACE = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform vec2 uRes,uMid; uniform float uT,uFov,uGlow,uFall; uniform vec3 uEye; uniform mat3 uCam; uniform sampler2D uN; uniform int uSteps;
const float IN=2.35,OUT=11.5,PI=3.14159265;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
vec3 h3(vec3 p){ p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))); return fract(sin(p)*43758.5453); }
float tx(vec2 q,float l){ return textureLod(uN,q,l).r; }
// colour of a glowing gas at temperature t (thousands of kelvin)
vec3 heat(float t){ vec3 c=vec3(1.,clamp(.39*log(t*10.)-.63,0.,1.),t<1.9?0.:clamp(.543*log(t*10.-10.)-1.196,0.,1.)); if(t>6.6){ float k=t*10.-60.; c.r=clamp(1.293*pow(k,-.1332),0.,1.); c.g=clamp(1.13*pow(k,-.0755),0.,1.); c.b=1.; } return c*c; }

// One layer of the disk's gas. Hair-fine along the orbit, because neighbouring rings slide past each other.
float gas(float r,float a,float ph,float l){ float w=1.55*pow(r,-1.5),b=(a+w*ph)/(2.*PI); vec2 q=vec2(b,r*.052);
  float big=tx(q*vec2(2.,1.)+.13,l),mid=tx(vec2(b*3.,r*.21)+.41,l),fine=tx(vec2(b*5.+.2*big,r*.74)+.77,l),hair=tx(vec2(b*7.,r*2.3+mid*.06)+.29,l);
  float rid=1.-abs(2.*hair-1.); return (.25+1.5*big*big)*(.45+.95*mid)*(.4+.75*fine)*(.55+.75*rid*rid); }
vec4 disk(vec3 h,vec3 d,float far){ float r=length(h.xz); if(r<IN||r>OUT)return vec4(0.); float a=atan(h.z,h.x),l=clamp(log2(far*.05)+.2,0.,3.);
  // the gas is stretched for one long breath, then handed over to a fresh copy, so it never winds itself into a smear
  const float P=26.; float t1=mod(uT,P),t2=mod(uT+P*.5,P),k=abs(t1/P*2.-1.); float g=mix(gas(r,a,t1-P*.5,l),gas(r,a+2.1,t2-P*.5,l),k);
  float edge=smoothstep(IN,IN+.42,r)*smoothstep(OUT,OUT-5.5,r); float lanes=.62+.38*smoothstep(.25,.7,tx(vec2(.31,r*.115),0.)); g*=lanes;
  // the side coming towards us is brighter and bluer; light climbing out from near the hole is dimmer and redder
  float sp=sqrt(.5/(r-1.)); vec3 u=normalize(vec3(-h.z,0.,h.x))*sp; float dop=sqrt(max(1.-sp*sp,.02))/(1.+dot(u,d)),s=dop*sqrt(max(1.-1./r,.02));
  float tmp=pow(IN/r,.62); vec3 c=heat(clamp((1.95+3.5*tmp)*mix(1.,s,.85),1.2,11.)); float e=pow(tmp,2.6)*pow(s,2.9)*pow(g,1.35)*edge*3.1;
  return vec4(c*e,clamp(g*edge*1.35,0.,.94)); }

vec3 stars(vec3 d){ vec3 c=vec3(0.); for(int i=0;i<3;i++){ float s=float(i)*46.+38.; vec3 q=d*s,id=floor(q),f=fract(q)-.5,r=h3(id+float(i)*17.); float on=step(.955-.012*float(i),r.x),m=pow(r.y,7.)*3.2+.16; vec3 o2=(r-.5)*.55; float x=dot(f-o2,f-o2);
    c+=on*m*(exp(-x*330.)*1.8+exp(-x*46.)*.12*m)*mix(vec3(1.,.77,.56),vec3(.66,.8,1.),r.z)*(.86+.14*sin(uT*(.6+r.z*1.7)+r.x*90.)); } return c; }
vec3 sky(vec3 d){ vec3 n=normalize(vec3(.32,.86,-.36)); float b=dot(d,n); vec3 t=normalize(cross(n,vec3(0.,0.,1.))),w=cross(n,t); vec2 q=vec2(atan(dot(d,t),dot(d,w))/(2.*PI),b*.5);
  float f1=tx(q*vec2(2.,1.4),0.),f2=tx(q*vec2(5.,4.1)+.3,0.),f3=tx(q*vec2(13.,11.)+.6,0.),cl=.5*f1+.3*f2+.2*f3; float band=exp(-b*b*11.),dust=smoothstep(.42,.66,.45*f2+.35*f1+.2*f3)*exp(-b*b*46.);
  vec3 c=mix(vec3(.012,.024,.05),vec3(.20,.16,.15),band*cl)*band*cl*1.5; c+=vec3(.022,.010,.030)*smoothstep(.5,.85,f1)*exp(-b*b*5.); c*=1.-.82*dust; return c+stars(d)*(1.+1.3*band)*(1.-.6*dust)+vec3(.0016,.0024,.0045); }

void main(){ vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y-uMid; vec3 d=normalize(uCam*vec3(p*uFov,1.)),x=uEye,col=vec3(0.); float left=1.; vec3 L=cross(x,d); float h2=dot(L,L); bool gone=false;
  // skip the empty stretch before the ray gets anywhere near
  float b=dot(x,d),c0=dot(x,x)-15.*15.,q0=b*b-c0; vec3 nr=x-d*b; float m=length(nr); if(q0<0.){ d=normalize(d-nr/m*(2./m)); o=vec4(sky(d),1.); return; }
  // the bending that happens outside the traced region, so its edge doesn't show in the sky
  float ue=sqrt(max(0.,1.-m*m/225.)); vec3 rest=-nr/m*(2./m)*(1.-1.5*ue+.5*ue*ue*ue); if(c0>0.)x+=d*(-b-sqrt(q0));
  for(int i=0;i<uSteps;i++){ float r2=dot(x,x),r=sqrt(r2); if(r<1.01){ gone=true; break; } if(r>15.5&&dot(x,d)>0.)break;
    float ds=clamp(.13*(r-.82),.03,1.05); ds*=mix(1.,.42,smoothstep(1.6,.1,abs(x.y))*step(r,OUT+1.));
    // bend: a = -3/2 h^2 x / r^5, taken at the middle of the step
    vec3 a1=-1.5*h2*x/(r2*r2*r),xm=x+d*ds*.5+a1*ds*ds*.125; float rm=length(xm); vec3 dm=d+(-1.5*h2*xm/(rm*rm*rm*rm*rm))*ds,xn=x+.5*(d+dm)*ds;
    if(x.y*xn.y<0.){ float k=x.y/(x.y-xn.y); vec4 g=disk(mix(x,xn,k),normalize(mix(d,dm,k)),length(x-uEye)+4.); col+=left*g.rgb; left*=1.-g.a; if(left<.02)break; }
    // thin glowing haze above and below the disk
    float rr=length(xm.xz),hz=exp(-xm.y*xm.y/(.02*rr*rr))*smoothstep(IN,IN+1.4,rr)*exp(-(rr-IN)*.42); col+=left*hz*ds*vec3(1.,.52,.22)*.055;
    x=xn; d=dm; }
  if(!gone)col+=left*sky(normalize(d+rest));
  // light that nearly closed the circle: the photon ring
  col+=left*vec3(1.,.86,.66)*.48*exp(-pow((sqrt(h2)-2.63)*24.,2.));
  o=vec4(max(col,0.)*uGlow,1.); }`;

const DOWN = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uA; uniform vec2 uPx; uniform float uCut;
vec3 s(vec2 q){ return texture(uA,v+q*uPx).rgb; } void main(){ vec3 a=s(vec2(0.))*.125+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625+(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125;
  if(uCut>0.){ a=min(a,vec3(14.)); float l=max(a.r,max(a.g,a.b)); a*=max(l-uCut,0.)/max(l,1e-4); } o=vec4(a,1.); }`;
const UP = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uA,uB; uniform vec2 uPx; uniform float uK;
void main(){ vec3 a=vec3(0.); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)a+=texture(uA,v+vec2(i,j)*uPx).rgb*(i==0?2.:1.)*(j==0?2.:1.); o=vec4(a/16.*uK+texture(uB,v).rgb,1.); }`;
const SHOW = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D uA,uB; uniform vec2 uRes,uMid; uniform float uT,uFall,uDim;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); } float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 c=vec2(uMid.x*uRes.y/uRes.x,uMid.y)+.5,q=v-c; float f=uFall*uFall; vec3 a=vec3(0.); 
  if(f>.001){ for(int i=0;i<12;i++){ float k=(float(i)+h(v+uT))/12.; a+=texture(uA,c+q*(1.-k*.42*f)).rgb; } a/=12.; } else a=texture(uA,v).rgb;
  a+=texture(uB,v).rgb*.075; a*=1.+f*1.4; a=film(a*1.12); a=pow(a,vec3(.4545)); vec2 e=(v-.5)*vec2(1.,.86); a*=1.-.62*dot(e,e); a+=(h(v*uRes+fract(uT)*91.)-.5)*.018; o=vec4(a*(1.-uDim),1.); }`;

export function createHole(canvas, opt = {}) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null; gl.getExtension('OES_texture_float_linear');
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
  const prog = f => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const k = gl.getActiveUniform(p, i).name; u[k] = gl.getUniformLocation(p, k); } return { p, u }; };
  const P = { trace: prog(TRACE), down: prog(DOWN), up: prog(UP), show: prog(SHOW) };
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  // smooth tiling noise, with mip levels so distant gas stays calm
  const N = 512, d = new Uint8Array(N * N * 4), lat = {}; let s = 9; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; const fr = [8, 16, 32, 64, 128]; fr.forEach(f => lat[f] = Float32Array.from({ length: f * f }, rnd));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0, a = .5, w = 0; for (const f of fr) { const u = x / N * f, t = y / N * f, i = u | 0, j = t | 0, L = lat[f]; let p = u - i, q = t - j; p = p * p * (3 - 2 * p); q = q * q * (3 - 2 * q); const g = (m, n) => L[(n % f) * f + m % f]; v += a * ((g(i, j) * (1 - p) + g(i + 1, j) * p) * (1 - q) + (g(i, j + 1) * (1 - p) + g(i + 1, j + 1) * p) * q); w += a; a *= .55; } v = Math.max(0, Math.min(1, (v / w - .5) * 2.1 + .5)); const o = (y * N + x) * 4; d[o] = d[o + 1] = d[o + 2] = v * 255; d[o + 3] = 255; }
  const nt = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, nt); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const buf = () => { const t = gl.createTexture(), f = gl.createFramebuffer(); return { t, f, w: 0, h: 0 }; };
  const fit = (b, w, h) => { if (b.w === w && b.h === h) return; b.w = w; b.h = h; gl.bindTexture(gl.TEXTURE_2D, b.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, b.t, 0); };
  const main = buf(), dn = Array.from({ length: 6 }, buf), up = Array.from({ length: 5 }, buf);
  const pass = (p, to, w, h, set, ...tex) => { gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to); gl.viewport(0, 0, w, h); tex.forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u[n], i); }); set(p.u); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  // the view: where the hole sits on screen, how far away we are, how high above the disk
  const V = { mid: [0, 0], dist: 21, tilt: .13, turn: 0, roll: -.16, fov: .92, glow: 1, fall: 0, dim: 0, steps: 170, ...opt }; let q = opt.quality || .72;
  let W = 0, H = 0; function size() { const r = Math.min(devicePixelRatio || 1, 1.5); W = Math.round(canvas.clientWidth * r); H = Math.round(canvas.clientHeight * r); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } }
  function basis() { const ct = Math.cos(V.tilt), e = [Math.sin(V.turn) * ct * V.dist, Math.sin(V.tilt) * V.dist, -Math.cos(V.turn) * ct * V.dist], n = a => { const l = Math.hypot(...a); return a.map(v => v / l); }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const f = n(e.map(v => -v)); let r = n(x([0, 1, 0], f)), u = x(f, r); const c = Math.cos(V.roll), k = Math.sin(V.roll), R = r.map((v, i) => v * c + u[i] * k), U = u.map((v, i) => v * c - r[i] * k); return { e, R, U, f }; }
  function draw(t) { size(); if (!W || !H) return; const w = Math.max(2, Math.round(W * q)), h = Math.max(2, Math.round(H * q)), B = basis(); fit(main, w, h);
    pass(P.trace, main.f, w, h, u => { gl.uniform2f(u.uRes, w, h); gl.uniform2f(u.uMid, ...V.mid); gl.uniform1f(u.uT, t); gl.uniform1f(u.uFov, V.fov); gl.uniform1f(u.uGlow, V.glow); gl.uniform3f(u.uEye, ...B.e); gl.uniformMatrix3fv(u.uCam, false, [...B.R, ...B.U, ...B.f]); gl.uniform1i(u.uSteps, V.steps); }, ['uN', nt]);
    let a = main; dn.forEach((b, i) => { fit(b, Math.max(1, w >> (i + 1)), Math.max(1, h >> (i + 1))); const src = a; pass(P.down, b.f, b.w, b.h, u => { gl.uniform2f(u.uPx, 1 / src.w, 1 / src.h); gl.uniform1f(u.uCut, i ? 0 : .55); }, ['uA', src.t]); a = b; });
    for (let i = 4; i >= 0; i--) { const b = up[i], src = a; fit(b, dn[i].w, dn[i].h); pass(P.up, b.f, b.w, b.h, u => { gl.uniform2f(u.uPx, 1 / src.w, 1 / src.h); gl.uniform1f(u.uK, .95); }, ['uA', src.t], ['uB', dn[i].t]); a = b; }
    pass(P.show, null, W, H, u => { gl.uniform2f(u.uRes, W, H); gl.uniform2f(u.uMid, ...V.mid); gl.uniform1f(u.uT, t); gl.uniform1f(u.uFall, V.fall); gl.uniform1f(u.uDim, V.dim); }, ['uA', main.t], ['uB', a.t]); }
  // a point in the disk's own space (x, y, z, horizon = 1) to page pixels, and how far away it is
  function project(p) { const B = basis(), d = p.map((v, i) => v - B.e[i]), g = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], z = g(d, B.f), X = g(d, B.R) / z / V.fov + V.mid[0], Y = g(d, B.U) / z / V.fov + V.mid[1], w = canvas.clientWidth, h = canvas.clientHeight; return [w / 2 + X * h, h / 2 - Y * h, z]; }
  // keep it smooth: give up a little sharpness when frames run long, take it back when there's room
  let slow = 0, fast = 0; function pace(ms) { if (ms > 24) { if (++slow > 12 && q > .4) { q = Math.max(.4, q - .07); slow = 0; } fast = 0; } else if (ms < 17.5) { slow = 0; if (++fast > 240 && q < (opt.quality || .72)) { q += .04; fast = 0; } } else slow = fast = 0; }
  return { V, draw, project, pace, get quality() { return q; } };
}
