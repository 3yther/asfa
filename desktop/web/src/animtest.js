import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {FBXLoader} from './vendor/FBXLoader.js';
import {VRMLoaderPlugin,VRMUtils} from '@pixiv/three-vrm';
import {retargetAnimation} from 'vrm-mixamo-retarget';
import {katana} from './props.js';
import {U,noiseTex} from './common.js';
U.uNoise.value=noiseTex();
const W=600,H=700,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setPixelRatio(1);document.body.appendChild(r.domElement);
r.setClearColor(0x2a3138);r.outputColorSpace=THREE.SRGBColorSpace;
const cam=new THREE.PerspectiveCamera(30,W/H,.1,100);const scene=new THREE.Scene();scene.add(new THREE.AmbientLight(0xffffff,.7));const L=new THREE.DirectionalLight(0xffffff,2);L.position.set(1,2,2);scene.add(L);
let vrm,mixer,sword;
window.init=async(file,tex)=>{const ld=new GLTFLoader();ld.register(p=>new VRMLoaderPlugin(p));const g=await ld.loadAsync('chars/'+file);vrm=g.userData.vrm;VRMUtils.rotateVRM0(vrm);scene.add(vrm.scene);
  if(tex){const t=await new THREE.TextureLoader().loadAsync('chars/'+tex);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;vrm.scene.traverse(o=>{for(const m of [].concat(o.material||[]))if(/Tops/.test(m.name)){m.map=t;m.needsUpdate=true;}});}
  sword=new THREE.Group();const k=katana();k.scale.multiplyScalar(window.KS??.36);sword.add(k);vrm.humanoid.getRawBoneNode('rightHand').add(sword);
  mixer=new THREE.AnimationMixer(vrm.scene);return true;};
window.setSword=(p,e)=>{sword.position.set(...p);sword.rotation.set(...e);};
window.frames=async(anim,times,yaw=-.7)=>{const fbx=await new FBXLoader().loadAsync('chars/anims/'+anim+'.fbx');const clip=retargetAnimation(fbx,vrm);mixer.stopAllAction();const a=mixer.clipAction(clip);a.reset().play();const out=[];
  vrm.scene.rotation.y=yaw;
  for(const t of times){mixer.setTime(t*clip.duration);vrm.update(0);vrm.scene.updateMatrixWorld(true);const hp=new THREE.Vector3();vrm.humanoid.getRawBoneNode('hips').getWorldPosition(hp);
    cam.position.set(hp.x,1.1,hp.z+4.2);cam.lookAt(hp.x,.95,hp.z);r.render(scene,cam);out.push(r.domElement.toDataURL('image/jpeg',.85));}
  return {d:clip.duration,out};};
window.handShots=async(anim,t,cands,ks)=>{const fbx=await new FBXLoader().loadAsync('chars/anims/'+anim+'.fbx');const clip=retargetAnimation(fbx,vrm);mixer.stopAllAction();mixer.clipAction(clip).reset().play();
  mixer.setTime(t*clip.duration);vrm.scene.rotation.y=-.7;vrm.update(0);const out=[];
  for(const [p,e] of cands){sword.position.set(...p);sword.rotation.set(...e);sword.children[0].scale.setScalar(ks);vrm.scene.updateMatrixWorld(true);const hp=new THREE.Vector3();vrm.humanoid.getRawBoneNode('chest').getWorldPosition(hp);
    cam.position.set(hp.x+.3,hp.y+.1,hp.z+2.6);cam.lookAt(hp.x,hp.y-.1,hp.z);r.render(scene,cam);out.push(r.domElement.toDataURL('image/jpeg',.85));}
  return out;};
