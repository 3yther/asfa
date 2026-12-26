import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {VRMLoaderPlugin,VRMUtils} from '@pixiv/three-vrm';
import {demonMask} from './mask.js';
const W=1800,H=1000,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setPixelRatio(1);document.body.appendChild(r.domElement);
r.setClearColor(0x2a3138);r.outputColorSpace=THREE.SRGBColorSpace;
const cam=new THREE.PerspectiveCamera(20,W/H,.1,100);
const scene=new THREE.Scene();scene.add(new THREE.AmbientLight(0xffffff,.6));const L=new THREE.DirectionalLight(0xffffff,2.2);L.position.set(.6,1.2,1.5);scene.add(L);
window.load=async(file,tex)=>{const ld=new GLTFLoader();ld.register(p=>new VRMLoaderPlugin(p));const g=await ld.loadAsync('chars/'+file);const vrm=g.userData.vrm;VRMUtils.rotateVRM0(vrm);
  if(tex){const t=await new THREE.TextureLoader().loadAsync('chars/'+tex);t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;vrm.scene.traverse(o=>{if(o.material){for(const m of [].concat(o.material)){if(/Tops/.test(m.name)){m.map=t;if(m.uniforms?.map)m.uniforms.map.value=t;if(m.shadeMultiplyTexture!==undefined)m.shadeMultiplyTexture=t;m.needsUpdate=true;}}}});}
  const h=vrm.humanoid;h.getNormalizedBoneNode('leftUpperArm').rotation.z=-1.2;h.getNormalizedBoneNode('rightUpperArm').rotation.z=1.2;h.getNormalizedBoneNode('leftLowerArm').rotation.z=-.15;h.getNormalizedBoneNode('rightLowerArm').rotation.z=.15;
  window.vrms=(window.vrms||[]);const copies=[];
  for(let i=0;i<4;i++){const c=i===0?vrm:null;}
  if(/Challenger/.test(file)){const m=demonMask();m.position.set(0,window.MY??.032,window.MZ??.02);h.getNormalizedBoneNode('head').add(m);}
  vrm.update(0);return vrm;};
window.shot=async(file,tex)=>{const vrm=await window.load(file,tex);scene.add(vrm.scene);const out=[];
  for(const [yaw,cp,tg,fov] of [[0,[0,1.0,6],[0,.85,0],22],[Math.PI/2,[0,1.0,6],[0,.85,0],22],[Math.PI,[0,1.0,6],[0,.85,0],22],[-.4,[0,1.5,1.25],[0,1.47,0],22]]){
    vrm.scene.rotation.y=yaw;vrm.update(1/30);cam.position.set(...cp);cam.lookAt(...tg);cam.fov=fov;cam.updateProjectionMatrix();r.render(scene,cam);out.push(r.domElement.toDataURL('image/jpeg',.9));}
  scene.remove(vrm.scene);return out;};
