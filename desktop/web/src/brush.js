// Ink stroke drawn per label, so each one is cut to its own word.
export function stroke(W,H,seed,col){
  let s=seed*7919+13;const r=()=>(s=(s*16807)%2147483647)/2147483647,R=(a,b)=>a+r()*(b-a);let b='';
  const band=(x0,x1,y,th,o)=>{const n=Math.max(6,(x1-x0)/14|0),T=[],B=[];for(let i=0;i<=n;i++){const t=i/n,w=th*(1-.85*t**5)*(t<.06?.7+5*t:1),q=(r()-.5)*th*.35,c=Math.sin(t*2.6)*-H*.035;T.push([x0+(x1-x0)*t,y+c-w/2+q]);B.unshift([x0+(x1-x0)*t,y+c+w/2+q*.5]);}b+=`<path opacity="${o.toFixed(2)}" d="M${T.concat(B).map(p=>p.map(v=>v.toFixed(1))).join('L')}Z"/>`;};
  for(let i=0;i<15;i++){const f=i/14,core=Math.abs(f-.5)<.27;band(W*R(0,core?.02:.08),W*(core?R(.9,.99):R(.6,.97)),H*(.17+.66*f),H*(core?R(.13,.2):R(.04,.11)),core?R(.9,1):R(.3,.75));}
  for(let i=0;i<9;i++)band(W*R(.7,.88),W*R(.93,1),H*R(.2,.8),R(.8,2.4),R(.4,.8));
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="${col}">${b}</svg>`;
}
