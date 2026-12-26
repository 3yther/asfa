import * as THREE from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
import {U,noiseTex,terrain} from './common.js'; import {createCut} from './cut.js'; import {createVault} from './vault.js';
import {sky,drawClock,loadPeaks} from './sky.js';
import {ground,blades,plumes,lilies,leaves,mist,wisps,weather,fireflies,birds,burst,SEASON} from './field.js'; import {katana,torii,ronin,tree,TREE} from './props.js';
import {makeBanners,X0,STEP} from './banners.js'; import {stroke} from './brush.js';
import {createAsfa} from './asfa.js';
import {createMorning} from './morning.js';
import {createExpand} from './expand.js';

const $=s=>document.querySelector(s), clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), ease=t=>1-Math.pow(1-t,4);
const send=m=>{try{window.webkit.messageHandlers.ronin.postMessage(m);}catch{window.__sent=(window.__sent||[]).concat(m);}};
window.addEventListener('error',e=>send({type:'log',msg:'error: '+e.message}));
window.addEventListener('unhandledrejection',e=>send({type:'log',msg:'reject: '+e.reason}));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── scene ──
const renderer=new THREE.WebGLRenderer({canvas:$('#scene'),antialias:false,powerPreference:'high-performance'});
renderer.toneMapping=THREE.NoToneMapping;renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1.6,.05,700);
U.uNoise.value=noiseTex();
const hill=new THREE.Group(),tor=torii(),ron=ronin(),oak=tree(),fly=fireflies(),flock=birds(),petals=burst();hill.add(tor,ron,oak);
const duel=createCut(scene,cam,{p:new THREE.Vector3(1.12,terrain(1.12,3.35)+1.5,3.35),q:new THREE.Quaternion().setFromEuler(new THREE.Euler(.06,-.5,.2,'ZYX'))},{ron,tor}),kat=duel.me;
const vault=createVault(scene,cam,send);
let lil;const skyM=sky();scene.add(skyM,ground(),blades(52000,30,5.1,-16,1.25,.42,.98,.0085,4,11),blades(30000,120,-13,-56,1.35,.7,1.5,.035,2,23),plumes(900,36,3.4,-22,1.15,31),lil=lilies(300,32,47),mist(),leaves(150),wisps(),weather(),fly,flock,petals,hill);
// ── the lens ── one scene pass, then a few small ones: glow, shafts of light, and a soft near foreground
const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});
const xr=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false}),small=()=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false}),q1=small(),q2=small(),e1=small(),e2=small(),shT=small();
const VS='varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',quad=(fs,u)=>new FullScreenQuad(new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:fs,depthTest:false,depthWrite:false}));
const pDown=quad(`uniform sampler2D t; uniform vec2 px,uL; uniform float uAs; varying vec2 v; void main(){ vec3 c=vec3(0.); float sky=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px; vec4 s=texture2D(t,v+o); float l=dot(s.rgb,vec3(.3,.6,.1)); c+=s.rgb*smoothstep(.62,1.5,l); sky+=step(.995,s.a)*min(l,2.5); }
  vec2 d=(v-uL)*vec2(uAs,1.); gl_FragColor=vec4(c*.25,sky*.25*exp(-dot(d,d)*11.)); }`,{t:{value:null},px:{value:new THREE.Vector2()},uL:{value:new THREE.Vector2()},uAs:{value:1.6}});
const pBlur=quad(`uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec4 c=texture2D(t,v)*.20; c+=(texture2D(t,v+d*1.4)+texture2D(t,v-d*1.4))*.165; c+=(texture2D(t,v+d*3.3)+texture2D(t,v-d*3.3))*.125; c+=(texture2D(t,v+d*5.2)+texture2D(t,v-d*5.2))*.075; c+=(texture2D(t,v+d*7.1)+texture2D(t,v-d*7.1))*.035; gl_FragColor=c; }`,{t:{value:null},d:{value:new THREE.Vector2()}});
const pShaft=quad(`uniform sampler2D t; uniform vec2 uL; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 d=(uL-v)/26.; vec2 p=v+d*h(v*700.); float a=0.,w=1.; for(int i=0;i<26;i++){ a+=texture2D(t,p).a*w; w*=.955; p+=d; } gl_FragColor=vec4(a/14.); }`,{t:{value:null},uL:{value:new THREE.Vector2()}});
const post={on:true},bloom=post;
const GRADE=`uniform sampler2D tDiffuse,tB1,tB2,tSh; uniform vec3 uSh; uniform vec2 uDof; uniform float uT,uFade,uExp,uWet,uHz,uAs; uniform vec3 uTint; uniform vec2 uRon; uniform float uImp; uniform vec4 uCutL,uCutS,uCutC; uniform vec2 uRes; uniform sampler2D tVid,tK,tPl; uniform float uVid,uVa; varying vec2 v;
  vec3 h3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
  // water on the glass: beads that swell and dry, and runners that slip down leaving a trail
  vec3 glass(vec2 uv){ vec2 o=vec2(0.);float s=0.; for(int k=0;k<2;k++){ float N=k==0?15.:27.; vec2 g=uv*vec2(uAs,1.)*N,i=floor(g); vec3 r=h3(i+float(k)*71.); if(r.z>.46*uWet)continue; vec2 cc=((i+.5)/(vec2(uAs,1.)*N)-uRon)*vec2(uAs,1.); if(length(cc*vec2(1.1,.8))<.085)continue; float t=fract(uT*(.05+.07*r.x)+r.y); float R=(.07+.15*r.y)*smoothstep(0.,.12,t)*smoothstep(1.,.6,t); vec2 q=fract(g)-.5-(r.xy-.5)*.5; q.y*=.86; float l=length(q); if(l<R){ float z=l/R; o+=q/R*z*z*.030; s+=(1.-z)*(1.-z)*.045*step(0.,q.y+R*.2)+smoothstep(.7,1.,z)*smoothstep(1.,.92,z)*.022*(q.y>0.?-.8:1.); } }
    vec2 g=uv*vec2(uAs*13.,1.); float c=floor(g.x); vec3 r=h3(vec2(c,9.)); if(r.x<.62*uWet&&abs((c+.5)/(uAs*13.)-uRon.x)>.055){ float y=1.15-fract(uT*(.035+.06*r.y)+r.z)*1.35; y+=.02*sin(uT*1.7+r.z*40.); float x=fract(g.x)-.5-(r.y-.5)*.5-.10*sin(uv.y*23.+r.z*30.); vec2 q=vec2(x/(uAs*13.)*uAs,uv.y-y); float l=length(q*vec2(1.,.72)); float R=.0105; if(l<R){ float z=l/R; o+=q/R*z*z*.034; s+=(1.-z)*.16; } else if(q.y>0.&&q.y<.22&&abs(q.x)<.0034){ float f=1.-q.y/.22; o.x+=q.x*2.2*f; s+=.035*f; } }
    return vec3(o,s); } float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){ vec2 p=v; float sp=0.; vec2 px=vec2(v.x,1.-v.y)*uRes,cd=uCutL.zw,cn=vec2(-cd.y,cd.x); float sd=0.,su=0.;
  // the rift is an arc of a huge circle: sd is the distance across it, su the distance along it
  if(uCutS.x+uCutS.y+uCutC.x>0.){ vec2 cc=uCutL.xy+cn*uCutC.w,q=px-cc; sd=uCutC.w-length(q); su=uCutC.w*atan(dot(q,cd),dot(q,-cn)); }
  float Lz=length(uRes)*(.62-.62*uCutC.z),un=clamp(abs(su)/max(Lz,1.),0.,1.);
  float zipG=uCutS.y*1.7*pow(max(1.-un*un,0.),.75)*(.55+.9*vn(vec2(su*.004+3.,uT*.15)));
  if(uCutS.y>0.){ float side=sign(sd); vec2 o=(cn*side+cd*side*.45)*zipG; p+=vec2(-o.x,o.y)/uRes;
    // space warps near the edges of the tear
    float e=exp(-pow(max(abs(sd)-zipG,0.)/26.,2.)); p+=vec2(cn.x,-cn.y)*side*e*(4.+3.*sin(su*.05+uT*6.))/uRes; } if(uWet>.02){ vec3 w=glass(v); p-=w.xy; sp=w.z; }
  if(uHz>.01){ float b=smoothstep(.36,.44,v.y)*smoothstep(.60,.50,v.y); p.x+=uHz*b*.0007*sin(v.y*210.+uT*5.)*sin(v.x*37.+uT*2.1); p.y+=uHz*b*.0007*sin(v.x*120.-uT*4.); }
  p=clamp(p,.001,.999); vec4 s0=texture2D(tDiffuse,p); vec3 c=s0.rgb;
  // things closer than arm's length fall out of focus, and spill softly over what's behind them
  if(v.y<.5&&uDof.y>0.){ float wt=1.; vec3 acc=c; for(int i=0;i<12;i++){ float fi=float(i)+.5,r=sqrt(fi/12.),a=fi*2.39996+h(v*311.)*6.28; vec4 s=texture2D(tDiffuse,p+vec2(cos(a),sin(a))*r*uDof); float w=smoothstep(.040,.019,s.a)*1.6; acc+=s.rgb*w; wt+=w; } c=acc/wt; }
  c+=texture2D(tB1,p).rgb*.30+texture2D(tB2,p).rgb*.34; c+=uSh*texture2D(tSh,p).r; c*=uTint; c+=sp*(.25+c); vec2 q=v-.5; c*=1.-.75*pow(length(q*vec2(1.,.9))*1.25,2.6); c*=uExp;
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.14); c+=mix(vec3(-.006,.004,.012),vec3(.012,.004,-.01),l);
  // darkness gathering: the light dims and black tendrils spiral in towards the ronin
  if(uCutC.x>0.){ vec2 r=(v-uRon)*vec2(uAs,1.); float rr=length(r),an=atan(r.y,r.x); float tw=vn(vec2(an*2.+rr*14.-uT*2.,rr*10.+uT*3.)); float k=uCutC.x;
    c*=1.-.5*k*smoothstep(.1,.8,rr); float ln=1.-smoothstep(.0,.035,abs(tw-.5)); c=mix(c,vec3(.01,.0,.015),k*ln*smoothstep(.3,.04,rr)*smoothstep(.01,.04,rr)*.9); }
  if(uCutS.x+uCutS.y>0.){ float ad=abs(sd),Lh=length(uRes)*.62,sgn=sd>0.?1.:-1.;
    float jag=(vn(vec2(su*.045,sgn*7.))-.5)*.5+(vn(vec2(su*.21,sgn*3.+11.))-.5)*.22+(h(vec2(floor(su/5.),sgn))-.5)*.08; float gap=zipG>0.?max(zipG*(1.+jag),0.):0.;
    // the void inside the rift: black, with faint violet motes drifting deep inside
    if(ad<gap){ float dpt=ad/max(gap,1.),f1=vn(vec2(su*.012-uT*.6,sd*.05)),f2=vn(vec2(su*.03+uT*.9,sd*.12-uT*.5)),sw=f1*.65+f2*.35;
      vec3 vc=mix(vec3(.004,0.,.012),vec3(.09,.02,.17),pow(sw,2.2))*(1.-.5*(1.-dpt));
      float st=step(.992,h(floor(vec2(su-uT*40.,sd)/1.6)))+.6*step(.996,h(floor(vec2(su-uT*12.,sd+50.)/1.2)));
      vc+=vec3(.75,.65,1.)*st*(.4+.6*dpt); vc+=vec3(.55,.25,1.)*pow(dpt,6.)*.55; c=vc; }
    else if(gap>0.){ float ed=ad-gap; if(ed<10.){ c.r=mix(c.r,c.r*1.2,.5); c.b=mix(c.b,c.b*1.35+.05,.7); c*=.8+.02*ed; }
      float fl=abs(vn(vec2(su*.06,ed*.09-uT*5.+sgn*9.))-.5),fil=(1.-smoothstep(.0,.03,fl))*exp(-ed/18.)*step(.35,vn(vec2(su*.01+uT*.7,sgn)));
      c=mix(c,vec3(.85,.75,1.),fil*.8*min(uCutS.y/10.,1.)); }
    // flakes of darkness drifting out of the rift
    float cell=floor(su/9.),r1=h(vec2(cell,3.1)),r2=h(vec2(cell,7.7)),r3=h(vec2(cell,1.3)); float life=uCutS.z; float off=gap+r1*r1*38.*life+r3*60.*life*life; vec2 dc=vec2(su-(cell+.5)*9.-r2*20.*life,ad-off);
    float sz=(1.3+3.2*r2)*(1.-life*.6); if(r2>.3&&abs(dc.x)+abs(dc.y)*1.4<sz&&life>0.)c=mix(c,vec3(.02,.01,.03),.92);
    // the black crescent tearing across, white-edged, and the burning line it leaves behind
    float front=mix(-Lh,Lh,uCutS.w),du=su-front+Lh*.18; float thick=50.*max(0.,1.-pow(du/(Lh*.22),2.))*step(.001,uCutS.w)*step(uCutS.w,.999);
    float cs=sd-thick*.35; if(abs(cs)<thick*.5){ c=mix(vec3(.01,.0,.02),vec3(1.),smoothstep(thick*.36,thick*.5,abs(cs))); }
    float drawn=step(su,front),g=uCutS.x*drawn; float ed=abs(ad-gap),flk=.75+.25*sin(uT*37.+su*.13); c=mix(c,vec3(1.,.98,1.),clamp(g*exp(-ed*ed/(gap>0.?2.2:1.6))*(gap>0.?flk:1.),0.,1.)); if(ad>=gap)c+=vec3(.7,.6,1.)*g*.22*exp(-ed/30.); }
  // the fight film: everywhere but the clock's digits, which stay live from the real sky
  if(uVid>0.){ float s=uAs/uVa; vec2 q=s>1.?vec2(v.x,.5+(v.y-.5)/s):vec2(.5+(v.x-.5)*s,v.y); vec3 fc=texture2D(tVid,q).rgb,pc=texture2D(tPl,q).rgb,dd=fc-pc; float k=texture2D(tK,v).r,yd=1.-v.y,band=smoothstep(.15,.27,yd)*(1.-smoothstep(.55,.67,yd))*smoothstep(.0,.06,v.x)*(1.-smoothstep(.94,1.,v.x)); float ch=smoothstep(.04,.13,max(max(abs(dd.r),abs(dd.g)),abs(dd.b)));
    // nobody ever stands on the right, so anything dark there is only the clip's own grass
    ch*=1.-smoothstep(.70,.76,v.x)*smoothstep(-.01,-.04,dot(dd,vec3(.3,.55,.15)));
    // low in the grass a real figure is properly dark; anything paler is just the clip's plumes swaying
    ch*=1.-smoothstep(-.01,-.04,dot(dd,vec3(.3,.55,.15)))*smoothstep(.525,.55,yd)*smoothstep(.34,.44,dot(fc,vec3(.3,.55,.15)));
    // only what changed is laid onto the live scene, so its own sky, fog and grass carry on underneath.
    // figures darken what's behind them by the same share as in the clip, so they sit in the live light; sparks and flashes add light
    vec2 e=vec2(1./784.,1./512.); vec3 av=(texture2D(tVid,q+vec2(e.x,0.)).rgb+texture2D(tVid,q-vec2(e.x,0.)).rgb+texture2D(tVid,q+vec2(0.,e.y)).rgb+texture2D(tVid,q-vec2(0.,e.y)).rgb)*.25;
    vec3 fs=clamp(fc+(fc-av)*.9,0.,1.),up=max(fs-pc,0.),dn=clamp(fs/max(pc,vec3(.04)),0.,1.); vec3 fo=clamp(c*dn+up*1.05,0.,1.);
    c=mix(c,fo,uVid*band*ch*(1.-smoothstep(.12,.55,k))); }
  // the impact frame: one stark black-and-white drawing, then one in blood red
  if(uImp>.5){ float l=dot(c,vec3(.3,.6,.1)); float m=smoothstep(.34,.42,l); c=uImp>4.5?mix(vec3(.93,.91,.86),vec3(.012,.014,.02),abs(step(5.5,uImp)-smoothstep(.10,.15,l+.05*(vn(v*vec2(uAs,1.)*90.)-.5)))):uImp>2.5?mix(vec3(.02,.022,.03),vec3(.93,.90,.83),smoothstep(-.05,.05,l-.60-.15*(uImp-3.)+.10*(vn(v*vec2(uAs,1.)*70.)-.5))):uImp<1.5?(1.-c)*vec3(.9,.95,1.08):mix(vec3(.03,0.,.0),vec3(.86,.06,.05),m); }
  c+=(h(v*900.+fract(uT))-.5)*.022; gl_FragColor=vec4(c*uFade,1.); }`;
const grade=quad(GRADE,{tDiffuse:{value:null},tB1:{value:null},tB2:{value:null},tSh:{value:null},uSh:{value:new THREE.Vector3()},uDof:{value:new THREE.Vector2()},uT:{value:0},uFade:{value:1},uExp:{value:1.55},uWet:{value:0},uHz:{value:0},uTint:{value:new THREE.Vector3(1,1,1)},uAs:{value:1.6},uRon:{value:new THREE.Vector2(-9,-9)},uImp:{value:0},uCutL:{value:new THREE.Vector4()},uCutS:{value:new THREE.Vector4()},uCutC:{value:new THREE.Vector4()},tVid:{value:null},tK:{value:null},tPl:{value:null},uVid:{value:0},uVa:{value:1.54},uRes:{value:new THREE.Vector2(1,1)}});

let ratio=1.3,W=0,H=0;
function fit(){W=innerWidth;H=innerHeight;if(!W||!H)return;const d=Math.min(devicePixelRatio||1,ratio);renderer.setPixelRatio(d);renderer.setSize(W,H,false);const pw=Math.round(W*d),ph=Math.round(H*d);rt.setSize(pw,ph);xr.setSize(pw,ph);for(const t of [q1,q2,shT])t.setSize(pw>>2,ph>>2);for(const t of [e1,e2])t.setSize(pw>>3,ph>>3);cam.aspect=W/H;cam.fov=FOV=W/H<1.5?49:45;cam.updateProjectionMatrix();}
addEventListener('resize',()=>{fit();layout();});

const xp=createExpand({scene,cam,renderer,ron,kat,lil,stars:vault.group});
// ── state ──
// The game banners are switched off. Set this to true to bring them back.
const GAMES=false;
let FOV=45,data={apps:[],menu:[],games:[],insets:{}},items=[],banners=null,view='home',gi=0,vel=0,camX=0,mx=0,my=0,sx=0,sy=0,introT=1,time=20,paused=false,fps=30,last=0,hotK=-1;
const home=new THREE.Vector3(0,1.42,6),byId=id=>data.apps.find(a=>a.id===id);
const wx={rain:0,snow:0,cloud:0,temp:12,thunder:false};let place={lat:51.51,lon:-.13},preview=null;
// ── the sky follows the real sun ──
// Height of the sun in degrees for this place and moment (NOAA's short formula, good to a fraction of a degree).
function sunHeight(d,lat,lon){const r=Math.PI/180,n=d/864e5+2440587.5-2451545,L=(280.46+.9856474*n)%360,g=(357.528+.9856003*n)%360*r,l=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*r,e=(23.439-4e-7*n)*r,dec=Math.asin(Math.sin(e)*Math.sin(l)),ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))/r,ha=((280.46061837+360.98564736629*n+lon-ra)%360+540)%360-180;
  return {h:Math.asin(Math.sin(lat*r)*Math.sin(dec)+Math.cos(lat*r)*Math.cos(dec)*Math.cos(ha*r))/r,rising:ha<0};}
const col=h=>new THREE.Color(h);
const SKY={night:{moon:0xffe9c8,glow:0x8fa3a6,mist:0x4b6068,zen:0x0b151c,ink:0x0d1519,amb:[1,1,1],exp:1.55,clk:0x7f1219},
  dusk:{moon:0xffb98c,glow:0xa9808c,mist:0x4d5674,zen:0x121a38,ink:0x10131f,amb:[1.05,.98,1.12],exp:1.5,clk:0x3a0a16},
  sunset:{moon:0xff3710,glow:0xf08a52,mist:0x80566a,zen:0x2a2c58,ink:0x1c121a,amb:[1.5,1.0,.84],exp:1.22,clk:0x3d0508},
  dawn:{moon:0xff7444,glow:0xf2a890,mist:0x7c8296,zen:0x2b4a74,ink:0x18181f,amb:[1.4,1.12,1.02],exp:1.22,clk:0x4a0a10},
  gold:{moon:0xffc069,glow:0xeec08c,mist:0x8f8c8c,zen:0x35608a,ink:0x201c1a,amb:[1.9,1.55,1.12],exp:1.15,clk:0x6d1008},
  day:{moon:0xffe7b0,glow:0xb4ccd2,mist:0x769cac,zen:0x1d5a86,ink:0x1c2a2b,amb:[2.1,2.05,1.75],exp:1.02,clk:0x8a1612}};
const P0={moon:col(0xffe9c8),glow:col(0x8fa3a6),mist:col(0x4b6068),zen:col(0x0b151c),ink:col(0x0d1519),amb:new THREE.Color(1,1,1),clk:col(0x7f1219),exp:1.55,sun:0,day:0,warm:0,y:.262,tint:new THREE.Vector3(1,1,1),frost:0,heat:0,wet:0};
// ── seasons, the real moon, and who is out tonight ──
const YEAR=[ // what the wind carries, how much; tree cover and its two colours; grass tint. One row per month.
 [0,.40,0x8e1d12,0xb8461a,0,0xc9b8a4,0xd8cbb8,[1,1,1]],[0,.30,0x8e1d12,0xb8461a,0,0xe2b6bd,0xf1cfd2,[1,1,.98]],[1,.55,0xf2c3cc,0xffe4e6,.55,0xe89aab,0xfbd3d8,[.94,1.08,.90]],[1,1,0xf0b3c0,0xffe0e4,1,0xe68fa4,0xfcd4da,[.80,1.16,.72]],
 [0,.22,0x4f7a2c,0x86a844,1,0x2f4a26,0x5f7c40,[.72,1.22,.60]],[0,.20,0x4f7a2c,0x86a844,1,0x26401f,0x4e6c36,[.70,1.20,.58]],[0,.20,0x4f7a2c,0x86a844,1,0x243c1e,0x4a6633,[.78,1.16,.60]],[0,.24,0x5a7a2c,0x9aa844,1,0x2c4420,0x5f6e34,[.92,1.10,.66]],
 [0,.55,0xa3521a,0xc98a2a,1,0x5f4a20,0x8a6a2c,[1.08,1.02,.74]],[0,1,0x8f1a10,0xd0521a,1,0x5e1a10,0x9c3f18,[1.16,.98,.74]],[0,1,0x8f1210,0xc43a14,.80,0x58140e,0x8f3218,[1.10,.97,.82]],[0,.55,0x8e1d12,0xb8461a,0,0x8c1710,0xb8461a,[1,1,1]]];
function moonPhase(t){const d=t/864e5+2440587.5-2451545,r=Math.PI/180,g=(357.528+.9856003*d)*r,sl=280.46+.9856474*d+1.915*Math.sin(g)+.02*Math.sin(2*g),M=(134.963+13.064993*d)*r,D=(297.85+12.190749*d)*r,ml=218.316+13.176396*d+6.289*Math.sin(M)+1.274*Math.sin(2*D-M)+.658*Math.sin(2*D)-.186*Math.sin(g)+.214*Math.sin(2*M);const a=((ml-sl)%360+360)%360;return {angle:a,lit:(1-Math.cos(a*r))/2};}
let away=false,flyT=6,flyOn=-1,flyDir=1,ronXY=null;
function season(){const n=new Date(),day=preview?.month!=null?preview.month+.5:n.getMonth()+(n.getDate()-1)/31,a=Math.floor(day+12-.5)%12,b=(a+1)%12,t=(day+12-.5)%1,A=YEAR[a],B=YEAR[b],L=(i)=>A[i]+(B[i]-A[i])*t,Q=(o,i)=>o.copy(col(A[i])).lerp(col(B[i]),t);
  const pet=t<.5?A[0]:B[0],near=t<.5?A:B;SEASON.uPet.value=pet;SEASON.uMuch.value=L(1);SEASON.cA.value.copy(col(near[2]));SEASON.cB.value.copy(col(near[3]));TREE.uLeaf.value=L(4);Q(TREE.cL1.value,5);Q(TREE.cL2.value,6);U.uGreen.value.set(...[0,1,2].map(k=>A[7][k]+(B[7][k]-A[7][k])*t));return day;}
function live(dt){const w=goal?.wx||wx,night=1-P0.day,dry=1-clamp(w.rain*3+w.snow*3,0,1);
  // fireflies need a warm, dry night between late May and early September
  const mo=season(),warm=clamp((w.temp-11)/5,0,1)*clamp((mo-4.4)/.8,0,1)*clamp((8.4-mo)/.8,0,1);fly.material.uniforms.uAmt.value+=(warm*dry*(1-P0.sun)-fly.material.uniforms.uAmt.value)*(1-Math.exp(-dt*.6));fly.visible=fly.material.uniforms.uAmt.value>.01;
  // birds: often around sunrise, now and then by day, never in the dark or the wet
  const b=flock.material.uniforms;if(flyOn<0){flyT-=dt;if(flyT<0){const ok=P0.sun>.5&&dry>.7&&!duel.active;if(ok){flyOn=0;flyDir=Math.random()<.7?1:-1;b.uDir.value=flyDir;flock.userData={y:8.5+Math.random()*5,z:-34-Math.random()*16,v:4.6+Math.random()*1.4};}flyT=(goal?.low?16:45)+Math.random()*(goal?.low?20:60);}}
  else{flyOn+=dt;const f=flock.userData,x=-44+flyOn*f.v;b.uAt.value.set(camX+x*flyDir,f.y+x*.035+Math.sin(flyOn*.5)*.35,f.z);b.uSz.value=1.05;flock.visible=true;if(x>46){flyOn=-1;flock.visible=false;}}
  const q=new THREE.Vector3(ron.position.x,ron.position.y+2.1,ron.position.z);cam.updateMatrixWorld();q.project(cam);ronXY=[(q.x+1)/2*W,(1-q.y)/2*H];grade.material.uniforms.uRon.value.set((q.x+1)/2,(q.y+1)/2+.012);const dx=(mx+1)/2*W-ronXY[0],dy=(my+1)/2*H-ronXY[1];
  ron.userData.update(dt,{away:!duel.active&&(preview?.away??away),wet:w.rain>.05||w.snow>.05,near:duel.active||(moved>0&&time-moved<4&&!document.body.classList.contains('open')),lx:duel.active?0:clamp(dx/W*1.5,-.75,.75),ly:duel.active?0:clamp(dy/H*.5,-.22,.16),lamp:clamp(1-P0.day*1.6,0,1)*(1-P0.warm*.35)});}
let moved=-99,put=false;
// where the cursor touches the field; the faster it moves, the harder it parts the grass
const PT={x:0,z:0,s:0,ok:false},RV=new THREE.Vector3();
function comb(x,y){ if(view!=='home'||document.body.classList.contains('open'))return; RV.set(x/W*2-1,1-y/H*2,.5).unproject(cam).sub(cam.position).normalize(); if(RV.y>-.03){PT.ok=false;return;}
  let h=.3,px=0,pz=0;for(let i=0;i<3;i++){const t=(h-cam.position.y)/RV.y;px=cam.position.x+RV.x*t;pz=cam.position.z+RV.z*t;h=terrain(px,pz)+.35;} if(cam.position.z-pz>22){PT.ok=false;return;}
  if(PT.ok)PT.s=Math.min(1,PT.s+Math.hypot(px-PT.x,pz-PT.z)*.55); PT.x=px;PT.z=pz;PT.ok=true; }const onRonin=(x,y)=>ronXY&&view==='home'&&!document.body.classList.contains('open')&&Math.abs(x-ronXY[0])<H*.045&&Math.abs(y-ronXY[1])<H*.07;
let goal=null,snapSky=true;
function aim(){ // work out where everything should be heading
  const s=preview?.sun!=null?{h:preview.sun,rising:!!preview.rising}:sunHeight(Date.now(),place.lat,place.lon),low=s.rising?'dawn':'sunset';
  const K=[[-11,'night'],[-5,'dusk'],[-.5,low],[3,low],[7,'gold'],[11,'day']];let i=0;while(i<K.length-1&&s.h>K[i+1][0])i++;const a=SKY[K[i][1]],b=SKY[(K[i+1]||K[i])[1]],t=i<K.length-1?clamp((s.h-K[i][0])/(K[i+1][0]-K[i][0]),0,1):0;
  const g={sun:s.h>-4?1:0,exp:a.exp+(b.exp-a.exp)*t,day:clamp((s.h-2)/8,0,1),warm:clamp((s.h+7)/5,0,1)*clamp((11-s.h)/6,0,1),low:s.h>-3&&s.h<7};
  const ph=preview?.phase!=null?{angle:preview.phase,lit:(1-Math.cos(preview.phase*Math.PI/180))/2}:moonPhase(Date.now());U.uPhase.value.set(-Math.cos(ph.angle*Math.PI/180),Math.sin(ph.angle*Math.PI/180));U.uLit.value=.30+.70*ph.lit;
  for(const k of ['moon','glow','mist','zen','ink','clk'])g[k]=col(a[k]).lerp(col(b[k]),t);g.amb=new THREE.Color(...a.amb).lerp(new THREE.Color(...b.amb),t);
  // sun and moon share the place behind the gate: one sinks below the hills before the other climbs
  const Y=[[-11,.262],[-4.01,-.17],[-4,-.17],[-.8,.035],[4,.125],[10,.25],[30,.285]];let j=0;while(j<Y.length-2&&s.h>Y[j+1][0])j++;g.y=Y[j][1]+(Y[j+1][1]-Y[j][1])*clamp((s.h-Y[j][0])/(Y[j+1][0]-Y[j][0]),0,1);
  // cloud greys the light, rain darkens it
  const w0=preview?.wx||wx,w=window.__fightClear?{...w0,rain:0,snow:0,cloud:.3,thunder:false}:w0,gr=c=>{const l=c.r*.3+c.g*.55+c.b*.15;return c.lerp(new THREE.Color(l*.93,l*1.0,l*1.06),clamp(w.cloud,0,1)*(.30+.25*g.day)+.15*w.rain);};for(const k of ['glow','mist','zen'])gr(g[k]);g.zen.lerp(g.mist,w.cloud*.35*g.day);g.exp*=1-.12*w.rain*(.4+.6*g.day)-.05*w.cloud*g.day;g.amb.multiplyScalar(1-.16*w.cloud*g.day-.12*w.rain*g.day);
  g.frost=clamp((3.5-w.temp)/4,0,1);g.heat=clamp((w.temp-23)/8,0,1);g.wet=clamp(w.rain*1.15,0,1);g.tint=new THREE.Vector3(1+.07*g.heat-.05*g.frost,1+.015*g.heat,1-.10*g.heat+.06*g.frost);g.wx=w;goal=g;}
let boltAt=0,bolt=0;
let fightWas=false;
function weatherStep(dt){ if(!!window.__fightClear!==fightWas){fightWas=!!window.__fightClear;aim();} if(!goal)aim();const k=snapSky?1:1-Math.exp(-dt*.9);snapSky=false;
  for(const n of ['moon','glow','mist','zen','ink','clk','amb'])P0[n].lerp(goal[n],k);for(const n of ['exp','sun','day','warm','frost','heat','wet'])P0[n]+=(goal[n]-P0[n])*k;P0.y+=(goal.y-P0.y)*k;P0.tint.lerp(goal.tint,k);
  U.cMoon.value.copy(P0.moon);U.cGlow.value.copy(P0.glow);U.cMist.value.copy(P0.mist);U.cZen.value.copy(P0.zen);U.cInk.value.copy(P0.ink);U.cClk.value.copy(P0.clk);U.uAmb.value.copy(P0.amb);
  U.uSun.value=P0.sun;U.uDay.value=P0.day;U.uWarm.value=P0.warm;U.uFrost.value=P0.frost;U.uHeat.value=P0.heat;U.uMoon.value.set(.118,P0.y,-1).normalize();
  const w=goal.wx;U.uRain.value+=(w.rain-U.uRain.value)*k;U.uSnow.value+=(w.snow-U.uSnow.value)*k;U.uCloud.value+=(w.cloud-U.uCloud.value)*k;
  if(w.thunder&&!still){if(time>boltAt){if(boltAt)bolt=1;boltAt=time+5+Math.random()*13;}bolt*=Math.exp(-dt*5);U.uFlash.value=bolt*(.55+.45*Math.sin(time*47));}else U.uFlash.value=0;U.uFlash.value+=duel.flash;
  const q=grade.material.uniforms;q.uExp.value=P0.exp*(1-.24*duel.dim);q.uWet.value=P0.wet;q.uHz.value=P0.heat;q.uTint.value.copy(P0.tint);q.uAs.value=cam.aspect;}
setInterval(aim,20000);
const at=g=>{if(!items.length)return X0;const a=clamp(Math.floor(g),0,items.length-1),b=Math.min(a+1,items.length-1);return items[a].x+(items[b].x-items[a].x)*(g-a);};
function step(dt){
  const ws=duel.tick(dt);vault.tick(dt,time,duel.active);dt*=ws;duel.world(dt);petals.visible=duel.age>=0;petals.material.uniforms.uAge.value=duel.age;petals.material.uniforms.uFrom.value.copy(duel.from);
  // by day, the first clash puts up the birds
  if(duel.hits===1&&!put&&flyOn<0&&P0.sun>.5&&U.uRain.value<.1){flyDir=1;flock.material.uniforms.uDir.value=1;flock.userData={y:9.5,z:-40,v:10};flyOn=1.1;}put=duel.hits>0;grade.material.uniforms.uImp.value=duel.impact>2?3+P0.day:duel.impact;{const g=grade.material.uniforms;g.uCutL.value.copy(duel.L);g.uCutS.value.copy(duel.S);g.uCutC.value.copy(duel.C);g.uRes.value.set(innerWidth,innerHeight);}
  xp.tick(dt);if(xp.active)grade.material.uniforms.uImp.value=xp.impact();time+=dt;U.uTime.value=time;grade.material.uniforms.uT.value=time;
  weatherStep(dt);PT.s*=Math.exp(-dt*1.5);const up=U.uPtr.value,pk=1-Math.exp(-dt*14);up.x+=(PT.x-up.x)*pk;up.y+=(PT.z-up.y)*pk;up.z=still?0:PT.s;
  const k=1-Math.exp(-dt*3.2);{const fc=duel.filmOn,kk=fc?Math.max(k,1-Math.exp(-dt*4)):k;sx+=((fc?0:mx)-sx)*kk;sy+=((fc?0:my)-sy)*kk;}
  const tx=view==='games'?at(gi)-1.25:0;camX+=(tx-camX)*(1-Math.exp(-dt*(view==='games'&&camX>X0-4?5.5:2.6)));if(Math.abs(tx-camX)<.0005)camX=tx;
  if(introT<1)introT=Math.min(1,introT+dt/3.4);const e=ease(introT),n=clamp(camX/8,0,1);
  const z=home.z-n*.35;
  cam.position.set(camX+sx*.16+(1-e)*.95,home.y+sy*-.07+(1-e)*.35+Math.sin(time*.35)*.012,z-(1-e)*1.75);
  if(duel.active)cam.position.add(duel.camOff);
  cam.rotation.set(THREE.MathUtils.degToRad(5.6+(1-e)*7)-sy*.012+n*.03,-sx*.022,(1-e)*.05,'YXZ');
  {const z=duel.zoom;U.uZoom.value=window.__noclock?1:z;if(z>0){const d=duel.look.clone().sub(cam.position);cam.rotation.x+=(Math.atan2(d.y,Math.hypot(d.x,d.z))-cam.rotation.x)*z;cam.rotation.y+=(Math.atan2(-d.x,-d.z)-cam.rotation.y)*z;}const f=FOV*(1-(window.__zk||.6)*z);if(Math.abs(cam.fov-f)>1e-4){cam.fov=f;cam.updateProjectionMatrix();}}
  xp.camera();U.uCam.value.copy(cam.position);U.uHillX.value=5+camX*.86;U.uLow.value=n;
  const hx=U.uHillX.value;tor.position.set(hx-2.6,terrain(hx-2.6,-41)-.15,-41);tor.rotation.y=.34;ron.position.set(hx+2.7,terrain(hx+2.7,-37.5)+.25,-37.5);ron.scale.setScalar(1.35);oak.position.set(hx-11.2,terrain(hx-11.2,-42)-.2,-42);oak.scale.setScalar(1.16);live(dt);
  kat.visible=camX<6&&duel.shown&&!window.__noclock;ron.visible=!window.__noronin;ghost(!filmReady?1:duel.hideRonin?0:duel.ronA);if(banners){banners.visible=camX>2.5;banners.children.forEach((g,i)=>{const h=g.userData.u.uHot;h.value+=((view==='games'&&(i===hotK||(hotK<0&&i===Math.round(gi)))?1:0)-h.value)*(1-Math.exp(-dt*8));});}
}
// The live ronin and the one in the clip share a pose, so they simply melt into each other. Blending uses a constant
// opacity, which leaves the depth kept in the alpha channel alone. His lantern stays live throughout.
let ghostA=1;const ghosts=[];
function ghost(a){ if(a===ghostA)return; if(!ghosts.length)ron.traverse(o=>{if(o.isMesh&&!o.userData.lamp){const m=o.material;ghosts.push([o,m,o.renderOrder,{blending:m.blending,blendSrc:m.blendSrc,blendDst:m.blendDst,blendSrcAlpha:m.blendSrcAlpha,blendDstAlpha:m.blendDstAlpha}]);}});
  for(const [o,m,r,b] of ghosts){ o.layers.set(a>0?0:31); if(a>=1){Object.assign(m,b);o.renderOrder=r;}
    else{const glow=b.blendDst===THREE.OneFactor;Object.assign(m,{blending:THREE.CustomBlending,blendSrc:THREE.ConstantAlphaFactor,blendDst:glow?THREE.OneFactor:THREE.OneMinusConstantAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,blendAlpha:a});o.renderOrder=Math.max(r,1);} }
  ghostA=a; }
const LV=new THREE.Vector3();
let vidTex=null,kRT=null,plTex=null,filmReady=false;const cc0=new THREE.Color();
function draw(){ const g=grade.material.uniforms; renderer.setRenderTarget(rt);renderer.render(scene,cam);const src=xp.active?xr:rt;if(xp.active)xp.render(rt,xr);
  if(post.on){ LV.copy(U.uMoon.value).multiplyScalar(300).add(cam.position).project(cam);const lx=LV.x*.5+.5,ly=LV.y*.5+.5;
    const run=(p,to)=>{renderer.setRenderTarget(to);p.render(renderer);};
    pDown.material.uniforms.t.value=src.texture;pDown.material.uniforms.px.value.set(1/rt.width,1/rt.height);pDown.material.uniforms.uL.value.set(lx,ly);pDown.material.uniforms.uAs.value=cam.aspect;run(pDown,q1);
    const B=pBlur.material.uniforms;B.t.value=q1.texture;B.d.value.set(1/q1.width,0);run(pBlur,q2);B.t.value=q2.texture;B.d.value.set(0,1/q1.height);run(pBlur,q1);
    B.t.value=q1.texture;B.d.value.set(1/e1.width,0);run(pBlur,e1);B.t.value=e1.texture;B.d.value.set(0,1/e1.height);run(pBlur,e2);
    pShaft.material.uniforms.t.value=q1.texture;pShaft.material.uniforms.uL.value.set(lx,ly);run(pShaft,shT);
    // shafts: strong from a clear sun, gentle from the moon, gone under heavy cloud
    const k=(P0.sun>.5?.20+.40*P0.warm:.13*U.uLit.value)*(1-.85*U.uCloud.value);const cm=U.cMoon.value;g.uSh.value.set(cm.r*k,cm.g*k,cm.b*k);g.uDof.value.set(.0085/cam.aspect,.0085);
    g.tB1.value=q1.texture;g.tB2.value=e2.texture;g.tSh.value=shT.texture;
  } else {g.uSh.value.set(0,0,0);g.uDof.value.set(0,0);g.tB1.value=g.tB2.value=g.tSh.value=black;}
  if(duel.filmOn&&!vidTex){vidTex=new THREE.VideoTexture(duel.vid);vidTex.colorSpace=THREE.NoColorSpace;}
  // the clip only takes over once its texture really holds frames, so there's never an empty, black frame
  filmReady=!!(vidTex&&vidTex.version>2&&duel.filmOn);duel.texReady=filmReady;const fa=filmReady?duel.filmA:0;g.uVid.value=fa;
  if(fa>0){ if(!kRT){kRT=new THREE.WebGLRenderTarget(Math.ceil(rt.width/2),Math.ceil(rt.height/2));}
    if(kRT.width!==Math.ceil(rt.width/2))kRT.setSize(Math.ceil(rt.width/2),Math.ceil(rt.height/2));
    const v=duel.vid;if(v.videoWidth)g.uVa.value=v.videoWidth/v.videoHeight;
    // the clock's digits alone, from the sky, so they stay on top of the film
    skyM.material.uniforms.uKOnly.value=1;renderer.getClearColor(cc0);const ca=renderer.getClearAlpha();renderer.setClearColor(0,1);renderer.setRenderTarget(kRT);renderer.clear();renderer.render(skyM,cam);renderer.setClearColor(cc0,ca);skyM.material.uniforms.uKOnly.value=0;
    g.tVid.value=vidTex;g.tK.value=kRT.texture;const pl=duel.plate;if(pl&&(!plTex||plTex.image!==pl)){plTex?.dispose();plTex=new THREE.CanvasTexture(pl);plTex.colorSpace=THREE.NoColorSpace;}g.tPl.value=plTex; }
  g.tDiffuse.value=src.texture;renderer.setRenderTarget(null);grade.render(renderer);if(xp.active)xp.top(W,H); }
const black=new THREE.DataTexture(new Uint8Array(4),1,1);black.needsUpdate=true;
let frames=0,fpsT=0,next=0,cap=1.3;
const PACE=[];window.__pace=PACE;
function loop(t){requestAnimationFrame(loop);PACE.push(-t);if(paused||!W||asfa.gate.busy||xp.rest)return;const F=xp.active?120:fps;if(t<next-5)return;next=Math.max(next+1000/F,t);const dt=Math.min(.1,(t-last)/1000);last=t;const c0=performance.now();step(dt);const c1=performance.now();draw();PACE.push(t,c1-c0,performance.now()-c1);if(PACE.length>4000)PACE.length=0;
  frames++;if(t-fpsT>2000){window.__fps=frames/(t-fpsT)*1000;frames=0;fpsT=t;}}

// ── interface ──
function label(el,text,seed,light){el.innerHTML='';const s=document.createElement('span');s.className='ink-stroke';const a=document.createElement('span');a.className='lbl';a.textContent=text;const b=a.cloneNode(true);b.className='lbl over';b.ariaHidden='true';el.append(s,a,b);el._s=seed;}
function paint(el){const l=el.querySelector('.lbl');if(!l)return;const f=parseFloat(getComputedStyle(el).fontSize),w=Math.round(l.offsetWidth+f*1.7),h=Math.round(f*1.95),s=el.querySelector('.ink-stroke');s.style.cssText=`width:${w}px;height:${h}px;left:${-f*.75}px;top:${(el.offsetHeight-h)/2}px`;s.innerHTML=stroke(w,h,el._s,el.classList.contains('red')?'#a8171b':'#f3eee2');}
function layout(){document.querySelectorAll('.ink').forEach(paint);}
function btn(text,seed,fn,cls=''){const b=document.createElement('button');b.className='ink '+cls;label(b,text,seed);b.onclick=fn;return b;}
function slash(x,y){if(still)return;const s=$('#cut');s.style.setProperty('--x',x+'px');s.style.setProperty('--y',y+'px');s.classList.remove('go');void s.offsetWidth;s.classList.add('go');}
function launch(id,x,y){slash(x??W/2,y??H/2);setTimeout(()=>send({type:'launch',id}),still?0:170);}
const asfa=createAsfa({send,still,expand:xp,warm:()=>xp.prepare(step,draw),snap:()=>{draw();const c=document.createElement('canvas'),q=renderer.domElement;c.width=q.width;c.height=q.height;c.getContext('2d').drawImage(q,0,0);return c;}});
const asfaBtn=()=>{const b=btn('ASFA',45,()=>asfa.enter(),'red');b.addEventListener('pointerenter',asfa.warm);return b;};setTimeout(asfa.warm,9000);
const morning=createMorning({open:p=>asfa.enter(p)});
function build(){
  const m=$('#menu');m.innerHTML='';data.menu.map(byId).filter(Boolean).slice(0,8).forEach((a,i)=>m.append(btn(a.name,i+3,e=>launch(a.id,e.clientX||undefined,e.clientY||undefined))));
  const f=$('#foot');f.innerHTML='';{if(GAMES)f.append(btn('Games',41,()=>go('games'),'red'));f.append(btn('All apps',42,()=>scroll(true),'red'),btn('Notes',44,()=>vault.panel(true),'red'),asfaBtn(),btn('Power',43,()=>power(true),'red'));}
  const pw=$('#power');pw.innerHTML='';[['Lock','lock'],['Sleep','sleep'],['Restart','restart'],['Shut down','shutdown']].forEach(([t,a],i)=>pw.append(btn(t,61+i,()=>{power(false);send({type:'power',action:a});},'red')));pw.append(btn('Cancel',66,()=>power(false)));
  const r=document.documentElement.style,i=data.insets||{};for(const k of ['top','bottom','left','right'])r.setProperty('--'+k,(i[k]||0)+'px');
  layout();
}
function power(on){document.body.classList.toggle('power',on);layout();(on?$('#power'):$('#foot')).firstElementChild?.focus({preventScroll:true});document.activeElement?.blur();}
function music(m){const s=$('#song');document.body.classList.toggle('music',!!m);if(!m)return;const t=m.name||'Nothing playing';if($('#title').textContent!==t){$('#title').textContent=t;s.classList.remove('swap');void s.offsetWidth;s.classList.add('swap');}$('#artist').textContent=m.artist||m.app||'';s.classList.toggle('paused',!m.playing);controls(!!m.playing);}
function status(m){const b=[];if(m.place)place=m.place;if(m.weather){b.push(`${Math.round(m.weather.temp)}° ${m.weather.text}`);const w=m.weather;Object.assign(wx,{rain:w.rain,snow:w.snow,cloud:w.cloud,temp:w.temp,thunder:!!w.thunder});}aim();if(m.battery!=null)b.push(`Battery ${m.battery}%${m.charging?', charging':''}`);$('#wx').innerHTML='';b.forEach(t=>{const p=document.createElement('p');p.textContent=t;$('#wx').append(p);});}
let gen=0;
async function setGames(){if(!GAMES)return;const g=++gen;const gn=data.genres||{};items=data.games.map(byId).filter(Boolean).map(a=>({...a,genre:gn[a.id]||'Other'})).sort((a,b)=>a.genre.localeCompare(b.genre));items.push({name:'Add a game',add:true});let px=X0;items.forEach((a,i)=>{if(i)px+=STEP+(a.genre!==items[i-1].genre?.75:0);a.x=px;});const b=await makeBanners(items);if(g!==gen)return;if(banners){scene.remove(banners);banners.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.uniforms?.uT?.value?.dispose();o.material.dispose();}});}banners=b;scene.add(b);gi=clamp(gi,0,items.length-1);caption();}
let shown=-9;
function caption(){const k=clamp(Math.round(gi),0,items.length-1);if(k===shown&&$('#gname').dataset.n===items[k]?.name)return;shown=k;const it=items[k];if(!it)return;const n=$('#gname');n.dataset.n=it.name;n.textContent=it.name;n.classList.remove('in');void n.offsetWidth;n.classList.add('in');$('#gcount').textContent=it.add?'Choose what hangs here':`${it.genre}, ${k+1} of ${items.length-1}`;label($('#gplay'),it.add?'Choose a game':'Play '+it.name,77);paint($('#gplay'));}
function go(v){if(v===view||(v==='games'&&!GAMES))return;view=v;document.body.dataset.view=v;hotK=-1;if(v==='games'){shown=-9;caption();layout();}}
function play(k,x,y){const it=items[k];if(!it)return;it.add?send({type:'settings'}):launch(it.id,x,y);}
$('#gplay').onclick=e=>play(Math.round(gi),e.clientX||undefined,e.clientY||undefined);$('#gback').onclick=()=>go('home');
label($('#gback'),'Back',88);

// all-apps scroll
let sel=0,list=[];
// Unrolling: the bound scroll drops in, its tie slips off, then both rolls wind outwards, thinning as paper leaves them.
let roll=0,rollRun=0;const ra=document.querySelector('.rod.a'),rb=document.querySelector('.rod.b');
function poseScroll(u,drop,tie){roll=u;const R=$('#roll'),w=R.offsetWidth,thick=74-34*Math.max(0,u),half=thick/2+(w/2-thick/2)*u,L=w/2-half,o=(half*1.0).toFixed(1);
  R.style.visibility=drop>=1?'hidden':'visible';R.style.transform=`translateY(${(-drop*46).toFixed(1)}vh) rotate(${(drop*-7).toFixed(2)}deg)`;R.style.opacity=clamp((1-drop)*3,0,1);
  $('#sheet').style.clipPath=$('#under').style.clipPath=`inset(-60px ${L.toFixed(1)}px)`;for(const [e,x,d] of [[ra,L-thick/2,-1],[rb,w-L-thick/2,1]]){e.style.setProperty('--x',x.toFixed(1)+'px');e.style.setProperty('--w',thick.toFixed(1)+'px');e.style.setProperty('--o',(d*o)+'px');e.style.setProperty('--c',(.35+.65*(1-u)).toFixed(2));}
  const t=$('#tie').style;t.opacity=u>.02?0:clamp((1-tie)*2,0,1);t.transform=`translateY(${(tie*70).toFixed(1)}px) rotate(${(tie*24).toFixed(1)}deg) scaleX(${(1+tie*.35).toFixed(2)})`;}
function animScroll(on,quick){const id=++rollRun,t0=performance.now(),from=roll,inOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,hid=$('#roll').style.visibility!=='visible';
  if(still){poseScroll(on?1:0,on?0:1,1);return;}
  const a=on&&hid?(quick?120:330):0,b=on&&hid?(quick?60:210):0,c=on?(quick?420:900)*(1-from*.6):520*Math.max(.3,from),e=on?0:260;
  const f=now=>{if(id!==rollRun)return;const t=Math.max(0,now-t0);
    if(on){if(t<a)poseScroll(0,Math.pow(1-t/a,3)*.999,0);else if(t<a+b)poseScroll(0,0,(t-a)/b);else{const k=clamp((t-a-b)/c,0,1);poseScroll(from+(1-from)*(1-Math.pow(1-k,3.4)+Math.sin(k*Math.PI)*.0),0,1);if(k>=1)return;}}
    else{const k=clamp(t/c,0,1);if(k<1)poseScroll(from*(1-inOut(k)),0,1);else{const m=clamp((t-c)/e,0,1);poseScroll(0,m*m,m<1?0:1);if(m>=1)return;}}
    requestAnimationFrame(f);};f(t0);}
addEventListener('resize',()=>{if(document.body.classList.contains('open'))poseScroll(1,0,1);});
function scroll(on,q=''){const was=document.body.classList.contains('open');document.body.classList.toggle('open',on);if(on){$('#find').value=q;filter();}if(on!==was)animScroll(on,!!q);on?$('#find').focus({preventScroll:true}):$('#find').blur();}
// music: written in the same hand as the menu, with ink-brush controls
let playing=null;const mb=(t,seed,a)=>btn(t,seed,()=>send({type:'music',action:a}));
function controls(on){if(on===playing)return;playing=on;const c=$('#sc');c.innerHTML='';c.append(mb('Back',71,'previous'),mb(on?'Pause':'Play',72,'toggle'),mb('Next',73,'next'));c.querySelectorAll('.ink').forEach(paint);}
function filter(){const q=$('#find').value.trim().toLowerCase();list=data.apps.filter(a=>a.name.toLowerCase().includes(q)).sort((a,b)=>q?(b.name.toLowerCase().startsWith(q)-a.name.toLowerCase().startsWith(q)||a.name.localeCompare(b.name)):a.name.localeCompare(b.name));sel=0;
  const g=$('#grid');g.innerHTML='';list.forEach((a,i)=>{const b=document.createElement('button');b.className='app';const im=a.icon?Object.assign(new Image(),{src:a.icon,alt:'',loading:'lazy'}):Object.assign(document.createElement('i'),{textContent:a.name[0]});const s=document.createElement('span');s.textContent=a.name;b.append(im,s);b.onclick=e=>{scroll(false);launch(a.id,e.clientX||undefined,e.clientY||undefined);};g.append(b);});
  $('#none').hidden=!!list.length;mark();}
function mark(){[...$('#grid').children].forEach((c,i)=>{c.classList.toggle('sel',i===sel);if(i===sel)c.scrollIntoView({block:'nearest'});});}
$('#find').oninput=filter;$('#shade').onclick=()=>scroll(false);$('#close').onclick=()=>scroll(false);
addEventListener('keydown',e=>{
  if(document.body.classList.contains('open')){const cols=Math.max(1,getComputedStyle($('#grid')).gridTemplateColumns.split(' ').length);const mv={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols}[e.key];
    if(e.key==='Escape')scroll(false);else if(mv&&list.length){e.preventDefault();sel=clamp(sel+mv,0,list.length-1);mark();}else if(e.key==='Enter'&&list[sel]&&e.target.id!=='close'){e.preventDefault();const a=list[sel];scroll(false);launch(a.id);}return;}
  if(e.metaKey||e.ctrlKey)return;
  if(document.body.classList.contains('power')&&e.key==='Escape'){power(false);return;}
  if(view==='games'){if(e.key==='ArrowRight')snap(Math.round(gi)+1);else if(e.key==='ArrowLeft')snap(Math.round(gi)-1);else if(e.key==='Escape')go('home');else if(e.key==='Enter'&&e.target.tagName!=='BUTTON')play(Math.round(gi));else if(/^[a-z0-9]$/i.test(e.key)){e.preventDefault();scroll(true,e.key);}return;}
  if(e.key==='ArrowRight')go('games');else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const b=[...document.querySelectorAll('#menu button,#foot button,#power button')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden'),i=b.indexOf(document.activeElement);b[(i+(e.key==='ArrowDown'?1:-1)+b.length)%b.length]?.focus();}
  else if(/^[a-z0-9]$/i.test(e.key)){e.preventDefault();scroll(true,e.key);}
});
let snapT;function snap(k){gi=clamp(k,0,items.length-1);caption();}
let pull=0,hold=0,wAt=0,wMag=0;
addEventListener('wheel',e=>{if(document.body.classList.contains('open'))return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  // After a view change, ignore the rest of that flick: its momentum fades, so a pause or a fresh push starts a new one.
  const now=performance.now(),gap=now-wAt,up=Math.abs(d)>wMag*1.6+12;wAt=now;wMag=Math.abs(d);if(hold){if(gap<130&&!(up&&now-hold>350))return;hold=0;}
  if(view==='home'){if(!GAMES)return;pull=d>0?pull+d:0;if(pull>60){pull=0;gi=0;go('games');hold=now;}return;}
  if(gi<=0&&d<0){pull+=d;if(pull<-160){pull=0;go('home');hold=now;}return;}pull=0;
  gi=clamp(gi+clamp(d,-70,70)*.0024,0,items.length-1);caption();clearTimeout(snapT);snapT=setTimeout(()=>snap(Math.round(gi)),170);},{passive:true});
const ray=new THREE.Raycaster();
function pick(x,y){if(view!=='games'||!banners)return -1;ray.setFromCamera(new THREE.Vector2(x/W*2-1,1-y/H*2),cam);const h=ray.intersectObjects(banners.children.map(g=>g.userData.hit))[0];return h?h.object.userData.k:-1;}
// Hover is driven here rather than by :hover, because a desktop window is often not the key window.
let hotEl=null;
function move(x,y){mx=x/W*2-1;my=y/H*2-1;moved=time;comb(x,y);const t=document.elementFromPoint(x,y),el=t&&t.closest&&t.closest('.ink,.app');if(el!==hotEl){hotEl?.classList.remove('hot');hotEl=el;el?.classList.add('hot');}
  hotK=el||document.body.classList.contains('open')?-1:pick(x,y);const vs=view==='home'&&!el?vault.move(x,y):vault.move(-1e5,-1e5);const c=el||hotK>=0||vs||onRonin(x,y)||(!duel.active&&view==='home'&&duel.hit(x,y,W,H))?'pointer':'';if(document.body.style.cursor!==c)document.body.style.cursor=c;}
addEventListener('pointermove',e=>move(e.clientX,e.clientY));
$('#scene').addEventListener('click',e=>{if(view==='home'&&!still&&!document.body.classList.contains('open')&&duel.hit(e.clientX,e.clientY,W,H)){duel.start();return;}if(view==='home'&&vault.click(e.clientX,e.clientY))return;if(onRonin(e.clientX,e.clientY)){ron.userData.bow();return;}const k=pick(e.clientX,e.clientY);if(k>=0)play(k,e.clientX,e.clientY);});
addEventListener('contextmenu',e=>e.preventDefault());

function clock(){const d=new Date();const tt=d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});$('#time').textContent=tt;drawClock(tt);$('#date').textContent=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});setTimeout(clock,(60-d.getSeconds())*1000+30);}
function intro(){go('home');scroll(false);if(still){introT=1;document.body.classList.add('ready');return;}introT=0;camX=0;document.body.classList.remove('ready','cutting');const i=$('#intro');i.style.display='block';void i.offsetWidth;document.body.classList.add('cutting');setTimeout(()=>document.body.classList.add('ready'),1500);setTimeout(()=>{i.style.display='none';document.body.classList.remove('cutting');},2300);}

window.ronin={async receive(m){
  if(m.type==='asfaClosed'){asfa.back();return;}
  if(m.type==='morning'){morning.receive(m);return;}
  if(m.type==='vault'||m.type==='noteText'){vault.receive(m);return;}
  if(m.type==='init'){const first=!data.apps.length;data=m;build();await setGames();if(first)m.intro?intro():($('#intro').style.display='none',document.body.classList.add('ready'));}
  else if(m.type==='insets'){data.insets=m.insets;build();}
  else if(m.type==='pause'){paused=m.on;if(!paused){last=performance.now()-40;fpsT=performance.now();frames=0;}}
  else if(m.type==='power'){fps=m.low?24:30;ratio=m.low?Math.min(1,cap):cap;fit();}
  else if(m.type==='status')status(m);else if(m.type==='away')away=m.on;else if(m.type==='preview'){preview=m.look;flyOn=-1;flyT=4;flock.visible=false;aim();$('#pv').textContent=m.label?`Preview: ${m.label}`:'';}else if(m.type==='music')music(m.track);else if(m.type==='intro')intro();else if(m.type==='move')move(m.x,m.y);else if(m.type==='home'){scroll(false);go('home');}
 },xp,go,snap,scroll,poseScroll,duel,vault,asfa,morning,post,grade,pace(){const r=PACE.filter(v=>v<0).map(v=>-v),d=[];for(let i=1;i<r.length;i++)d.push(r[i]-r[i-1]);const f=[];for(let i=0;i<PACE.length;i++)if(PACE[i]>0&&PACE[i]>1000){f.push([PACE[i],PACE[i+1],PACE[i+2]]);i+=2;}const fi=[];for(let i=1;i<f.length;i++)fi.push(f[i][0]-f[i-1][0]);const q=(a,p)=>{a=[...a].sort((x,y)=>x-y);return +(a[Math.floor(a.length*p)]||0).toFixed(1)};return JSON.stringify({raf:[q(d,.5),q(d,.95)],frame:[q(fi,.5),q(fi,.9),q(fi,.99)],step:[q(f.map(x=>x[1]),.5),q(f.map(x=>x[1]),.95)],draw:[q(f.map(x=>x[2]),.5),q(f.map(x=>x[2]),.95)],n:fi.length});},sunHeight,moonPhase,bow(){ron.userData.bow();},ron:()=>({...ron.userData.S,xy:ronXY}),flyNow(){flyOn=5.5;flyDir=1;flock.material.uniforms.uDir.value=1;flock.userData={y:10,z:-38,v:5};},step,draw,bench(){const gl=renderer.getContext(),px=new Uint8Array(4),names=['sky','ground','nearGrass','farGrass','plumes','lilies','mist','leaves','wisps','weather','hill','katana'],kids=scene.children.slice(0,12);paused=true;
  const ms=(n=14)=>{const f=()=>{step(.01);draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);};f();f();const t=performance.now();for(let i=0;i<n;i++)f();return +((performance.now()-t)/n).toFixed(1);};
  const r={all:ms()};kids.forEach((k,i)=>{k.visible=false;r['-'+names[i]]=ms(8);k.visible=true;});post.on=false;r['-lens']=ms(8);post.on=true;const o=ratio;for(const q of [1,.8]){ratio=q;fit();r['ratio'+q]=ms(8);}ratio=o;fit();r.allAgain=ms();paused=false;return JSON.stringify(r);},set introT(v){introT=v;},set paused(v){paused=v;},info:()=>({fps:window.__fps,w:W,h:H,view,ratio,games:items.length,apps:data.apps.length,calls:renderer.info.render.calls})};
(async()=>{fit();document.body.dataset.view='home';await Promise.all([document.fonts.load('40px Yuji'),loadPeaks().catch(e=>send({type:'log',msg:''+e}))]);clock();step(.001);if(!window.__test){draw();requestAnimationFrame(loop);}send({type:'ready'});})();
