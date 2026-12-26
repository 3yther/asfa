// The duel's two swordsmen: VRoid characters driven by Mixamo's motion-captured sword moves.
// Each fighter follows a list of moves on a timeline and a path across the hill, with short cross-fades between moves.
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {FBXLoader} from './vendor/FBXLoader.js';
import {VRMLoaderPlugin,VRMUtils} from '@pixiv/three-vrm';
import {retargetAnimation} from 'vrm-mixamo-retarget';
import {demonMask} from './mask.js';

export const MOVES=['idle','block','block2','impact','impact2','slash2','slash4','slash5','slide','jump','jumpattack','crouch','death'];
export const SCALE=2.4;                       // a 1.7 m character stands as tall as the ronin on the hill
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const EASE={io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out:t=>1-Math.pow(1-t,3),hard:t=>1-Math.pow(1-t,6),in:t=>t*t*t,lin:t=>t};

// depth goes into alpha for every opaque surface (the lens uses it for focus), so the characters must write it too
function depthAlpha(m){const prev=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{prev&&prev.call(m,s,r);s.fragmentShader=s.fragmentShader.replace(/}\s*$/,' gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.); }');};m.customProgramCacheKey=()=>'ronin-da-'+m.type+(m.isOutline?'o':'');m.fog=true;m.needsUpdate=true;}

export async function loadCast(base='chars/'){
  const ld=new GLTFLoader();ld.register(p=>new VRMLoaderPlugin(p));
  const fl=new FBXLoader(),buf={},tx=new THREE.TextureLoader();
  await Promise.all(MOVES.map(async k=>{buf[k]=await (await fetch(base+'anims/'+k+'.fbx')).arrayBuffer();}));
  async function make(file,tex,mask){
    const g=await ld.loadAsync(base+file),vrm=g.userData.vrm;VRMUtils.rotateVRM0(vrm);
    const t=await tx.loadAsync(base+tex);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;
    vrm.scene.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;o.castShadow=o.receiveShadow=false;
      for(const m of [].concat(o.material)){if(/Tops/.test(m.name)){m.map=t;if('shadeMultiplyTexture' in m)m.shadeMultiplyTexture=t;}depthAlpha(m);}});
    if(mask){const mk=demonMask();mk.position.set(0,.032,.02);mk.traverse(o=>o.material&&depthAlpha(o.material));vrm.humanoid.getNormalizedBoneNode('head').add(mk);}
    const root=new THREE.Group();root.add(vrm.scene);root.scale.setScalar(SCALE);root.visible=false;
    const mixer=new THREE.AnimationMixer(vrm.scene),act={},dur={},restY=vrm.humanoid.getNormalizedBoneNode('hips').position.y;
    // each character gets its own parse of every move: converting one edits the data in place
    const fbx={};for(const k of MOVES)fbx[k]=fl.parse(buf[k],base+'anims/');
    for(const k of MOVES){const clip=retargetAnimation(fbx[k],vrm);if(!clip)continue;
      // keep the hips' rise and fall but not their travel: the choreography moves the body across the hill
      for(const tr of clip.tracks)if(/\.position$/.test(tr.name)){const v=tr.values,x0=v[0],z0=v[2];const ref=fbx.idleY??(fbx.idleY=v[1]);for(let i=0;i<v.length;i+=3){v[i]=x0;v[i+2]=z0;v[i+1]=restY*v[i+1]/ref;}}
      const a=mixer.clipAction(clip);a.play();a.paused=true;a.setEffectiveWeight(0);act[k]=a;dur[k]=clip.duration;}
    const hand=vrm.humanoid.getRawBoneNode('rightHand');
    let moves=[],path=[];
    const F={root,vrm,hand,dur,
      plan(m,p){moves=m;path=p;},
      // m: [start, move, from (s), to (s or null: to the end), speed]
      update(t,dt){
        let i=0;while(i<moves.length-1&&t>=moves[i+1][0])i++;
        for(const k in act)act[k].setEffectiveWeight(0);
        const at=(j)=>{const [s,k,f,to,sp]=moves[j];const x=f+(t-s)*(sp??1);if(to===-1)return [k,((x%dur[k])+dur[k])%dur[k]];const end=to??dur[k];return [k,clamp(x,Math.min(f,end),Math.max(f,end))];};
        const fade=i>0?clamp((t-moves[i][0])/.14,0,1):1;
        const [k,tt]=at(i);act[k].time=tt;act[k].setEffectiveWeight(fade);
        if(fade<1){const [k2,t2]=at(i-1);if(k2!==k){act[k2].time=t2;act[k2].setEffectiveWeight(1-fade);}else act[k].setEffectiveWeight(1);}
        mixer.update(0);
        // path across the hill: {t,x,z,yaw,up,arc,e}
        let j=0;while(j<path.length-2&&t>path[j+1].t)j++;const a=path[j],b=path[j+1]||a,s=clamp((t-a.t)/Math.max(1e-4,b.t-a.t),0,1),e=EASE[b.e||'io'](s);
        const L=(n,d=0)=>(a[n]??d)+((b[n]??d)-(a[n]??d))*e;
        root.position.set(L('x'),L('y')+(b.arc||0)*Math.sin(Math.PI*s),L('z'));root.rotation.y=L('yaw');
        vrm.update(dt);}};
    return F;}
  const [A,B]=await Promise.all([make('Ronin.vrm','tops_ronin.png',false),make('Challenger.vrm','tops_rival.png',true)]);
  return {A,B};
}
