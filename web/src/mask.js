// The challenger's half-mask: a white demon mask over the upper face, red markings, two short horns.
import * as THREE from 'three';
export function demonMask(){
  const cv=document.createElement('canvas');cv.width=512;cv.height=256;const x=cv.getContext('2d');
  x.fillStyle='#ece6da';x.fillRect(0,0,512,256);
  // red brush markings sweeping up from the eyes
  x.strokeStyle='#b3141b';x.lineCap='round';
  for(const s of [-1,1]){const cx=256+s*80;x.lineWidth=14;x.beginPath();x.moveTo(cx-s*10,150);x.quadraticCurveTo(cx+s*40,90,cx+s*70,40);x.stroke();x.lineWidth=7;x.beginPath();x.moveTo(cx+s*30,175);x.quadraticCurveTo(cx+s*70,150,cx+s*95,110);x.stroke();}
  x.lineWidth=9;x.beginPath();x.moveTo(256,30);x.lineTo(256,95);x.stroke();
  // almond eye holes, cut through
  x.globalCompositeOperation='destination-out';
  for(const s of [-1,1]){x.save();x.translate(256+s*78,148);x.rotate(s*-.22);x.beginPath();x.ellipse(0,0,46,19,0,0,Math.PI*2);x.fill();x.restore();}
  x.globalCompositeOperation='source-over';
  // dark rims round the holes
  x.strokeStyle='#1a1214';x.lineWidth=6;for(const s of [-1,1]){x.save();x.translate(256+s*78,148);x.rotate(s*-.22);x.beginPath();x.ellipse(0,0,49,22,0,0,Math.PI*2);x.stroke();x.restore();}
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;
  const g=new THREE.Group();
  const face=new THREE.Mesh(new THREE.SphereGeometry(.112,40,20,Math.PI/2-1.15,2.3,.62,1.05),new THREE.MeshToonMaterial({map:tex,alphaTest:.5,side:THREE.DoubleSide}));
  // the sphere's u runs the other way round the face; mirror it so markings read correctly
  face.scale.x=-1;g.add(face);
  const hm=new THREE.MeshToonMaterial({color:0xe9e0c8});
  for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.ConeGeometry(.016,.075,10),hm);h.position.set(s*.045,.095,.075);h.rotation.set(.35,0,-s*.35);g.add(h);}
  return g;
}
