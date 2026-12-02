import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=a=>({e:a}),ER=a=>a&&a.e,vE='#VALUE!',nA='#N/A',rF='#REF!',nU='#NUM!',dV='#DIV/0!',nM='#NAME?',cI='#CIRC!',U=Math.trunc;
const nn=a=>typeof a=='number',ns=a=>typeof a=='string',nb=a=>typeof a=='boolean';
const K=(a,b)=>String.fromCharCode(64+a)+b;
const DS=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)+25569*864e5)/864e5);
const CD=s=>{const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const TN=a=>{if(nn(a))return a;if(nb(a))return a?1:0;if(a==null)return 0;if(ER(a))return a;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/.exec(a);if(!m)return E(vE);const n=Number(m[1]);return m[2]?n/100:n};
const TT=a=>ns(a)?a:a==null?'':nb(a)?(a?'TRUE':'FALSE'):String(Number(a.toPrecision(15)));
const TB=a=>{if(nb(a))return a;if(nn(a))return a!==0;if(a==null)return false;const l=a.toLowerCase();if(l=='true')return true;if(l=='false')return false;throw E(vE)};
const RK=a=>nn(a)?0:ns(a)?1:2;
const CM=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=[0,'',false][RK(b)];if(b==null)b=[0,'',false][RK(a)];const r=RK(a)-RK(b);if(r)return r;if(nn(a))return a-b;if(ns(a)){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return(a?1:0)-(b?1:0)};
let CV=()=>null;
const CL=n=>{const o=[];if(n[0]=='r')o.push(CV(n[1],n[2]));else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(CV(c,r));return o};
const LK=(v,cs,ty)=>{let b=-1;for(let i=0;i<cs.length;i++){const c=cs[i];if(c==null||ER(c)||typeof c!=typeof v)continue;const d=CM(c,v);if(ty==0){if(d==0)return i}else if(ty==1){if(d<=0)b=i;else break}else{if(d>=0)b=i;else break}}return b};
const T=x=>{const v=EV(x);if(ER(v))throw v;return v};
const N=x=>{const z=TN(T(x));if(ER(z))throw z;return z};
const RR=n=>{if(n[0]!='r'&&n[0]!='R')throw E(vE)},RC=n=>[n[1],n[2],n[3]??n[1],n[4]??n[2]],AL=(a,l,h)=>{if(a.length<l||a.length>h)throw E(vE)};
let s='',p=0;
const W=()=>{while(s[p]==' ')p++},G=()=>s.slice(p);
const B=(f,o)=>()=>{let l=f();for(;;){W();const c=s[p];if(!o.includes(c))return l;p++;l=['o',c,l,f()]}};
const RF=()=>{const m=/^\$?([A-Za-z])\$?(\d+)/.exec(G());if(!m)return 0;p+=m[0].length;return[m[1].toUpperCase().charCodeAt(0)&31,+m[2]]};
const e5=()=>{W();const c=s[p];if(c=='-'||c=='+'){p++;return['u',c,e5()]}let x=e6();for(;;){W();if(s[p]=='%'){p++;x=['p',x]}else return x}};
const e4=B(e5,'^'),e3=B(e4,'*/'),e2=B(e3,'+-'),e1=B(e2,'&');
const e0=()=>{let l=e1();for(;;){W();const m=/^(<>|<=|>=|=|<|>)/.exec(G());if(!m)return l;p+=m[0].length;l=['o',m[0],l,e1()]}};
const e6=()=>{W();const c=s[p];
if(c=='"'){const m=/^"((?:""|[^"])*)"/.exec(G());p+=m[0].length;return['s',m[1].replaceAll('""','"')]}
if(c=='('){p++;const x=e0();W();if(s[p]==')')p++;return x}
{const m=/^\d+(\.\d+)?/.exec(G());if(m){p+=m[0].length;return['n',+m[0]]}}
if(c=='$'||c>='A'&&c<='z'){const m=RF();
if(m){const C=m[0],R=m[1];W();if(s[p]==':'){p++;const q=RF();return['R',Math.min(C,q[0]),Math.min(R,q[1]),Math.max(C,q[0]),Math.max(R,q[1])]}return['r',C,R]}
const q=/^[A-Za-z]+/.exec(G());if(!q)return['e',nM];p+=q[0].length;const nm=q[0].toUpperCase();W();
if(s[p]=='('){p++;const a=[];W();if(s[p]!=')')for(;;){a.push(e0());W();if(s[p]==','){p++;continue}break}W();if(s[p]==')')p++;return['c',nm,a]}
if(nm=='TRUE')return['b',true];if(nm=='FALSE')return['b',false];return['e',nM]}
return['e',nM]};
function EV(n){const t=n[0];
if(t=='n'||t=='s'||t=='b')return n[1];
if(t=='e')throw E(n[1]);
if(t=='r')return CV(n[1],n[2]);
if(t=='R')throw E(vE);
if(t=='p')return N(n[1])/100;
if(t=='u'){if(n[1]=='+')return T(n[2]);const x=N(n[2]);return x==0?0:-x}
if(t=='o'){const o=n[1];
if(o=='&')return TT(T(n[2]))+TT(T(n[3]));
if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const c=CM(T(n[2]),T(n[3]));return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const a=T(n[2]),b=T(n[3]),x=TN(a);if(ER(x))throw x;const y=TN(b);if(ER(y))throw y;let z;
if(o=='/'){if(y==0)throw E(dV);z=x/y}else if(o=='^'){if(x==0&&y==0)throw E(nU);if(x==0&&y<0)throw E(dV);z=Math.pow(x,y);if(isNaN(z))throw E(nU)}else z={'+':x+y,'-':x-y,'*':x*y}[o];
if(!isFinite(z))throw E(nU);return z}
if(t=='c'){const nm=n[1],a=n[2];
switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{if(!a.length)throw E(vE);const vs=[];for(const x of a){if(x[0]=='r'||x[0]=='R'){for(const v of CL(x)){if(ER(v))throw v;if(nn(v))vs.push(v)}}else vs.push(N(x))}if(nm=='MIN')return vs.length?Math.min(...vs):0;if(nm=='MAX')return vs.length?Math.max(...vs):0;let z=0;for(const v of vs)z+=v;if(!isFinite(z))throw E(nU);if(nm=='AVERAGE'&&!vs.length)throw E(dV);return nm=='SUM'?z:z/vs.length}
case 'COUNT':{if(!a.length)throw E(vE);let k=0;for(const x of a){if(x[0]=='r'||x[0]=='R'){for(const v of CL(x))if(nn(v))k++}else{let v;try{v=EV(x)}catch(e){continue}if(nn(v)||nb(v))k++;else if(ns(v)&&!ER(TN(v)))k++}}return k}
case 'CONCAT':{if(!a.length)throw E(vE);let o='';for(const x of a){if(x[0]=='r'||x[0]=='R'){for(const v of CL(x)){if(ER(v))throw v;o+=TT(v)}}else o+=TT(T(x))}return o}
case 'IF':{AL(a,2,3);return TB(T(a[0]))?EV(a[1]):a.length>2?EV(a[2]):false}
case 'VLOOKUP':{AL(a,3,4);const v=T(a[0]);if(v==null)throw E(nA);RR(a[1]);const cn=N(a[2]);let ap=true;if(a.length>3)ap=TB(T(a[3]));const[c1,r1,c2,r2]=RC(a[1]),w=c2-c1+1,cc=U(cn);if(cc<1)throw E(vE);if(cc>w)throw E(rF);const ix=LK(v,CL(['R',c1,r1,c1,r2]),ap?1:0);if(ix<0)throw E(nA);return CV(c1+cc-1,r1+ix)}
case 'INDEX':{AL(a,2,3);RR(a[0]);const[c1,r1,c2,r2]=RC(a[0]),H=r2-r1+1,Wd=c2-c1+1;let rw,cl;if(a.length==2){const z=N(a[1]);if(H==1&&Wd>1){cl=U(z);rw=1}else{rw=U(z);cl=1}}else{const z=N(a[1]);rw=U(z);cl=U(N(a[2]))}if(rw<1||cl<1)throw E(vE);if(rw>H||cl>Wd)throw E(rF);return CV(c1+cl-1,r1+rw-1)}
case 'MATCH':{AL(a,2,3);const v=T(a[0]);if(v==null)throw E(nA);RR(a[1]);let ty=1;if(a.length>2){const t2=U(N(a[2]));ty=t2>0?1:t2<0?-1:0}const[c1,r1,c2,r2]=RC(a[1]);if(r2-r1+1>1&&c2-c1+1>1)throw E(nA);const ix=LK(v,CL(a[1]),ty);if(ix<0)throw E(nA);return ix+1}
case 'LEFT':case 'RIGHT':{AL(a,1,2);const v=T(a[0]);let z=1;if(a.length>1)z=U(N(a[1]));if(z<0)throw E(vE);const t=TT(v);return nm=='LEFT'?t.slice(0,z):z==0?'':t.slice(-z)}
case 'LEN':{if(a.length!=1)throw E(vE);return TT(T(a[0])).length}
case 'DATE':{if(a.length!=3)throw E(vE);const g=a.map(x=>U(N(x)));if(g[0]<1900||g[0]>9999)throw E(nU);const z=DS(g[0],g[1],g[2]);if(z<61||z>2958465)throw E(nU);return z}
case 'YEAR':case 'MONTH':case 'DAY':{if(a.length!=1)throw E(vE);const s2=Math.floor(N(a[0]));if(s2<61||s2>2958465)throw E(nU);return CD(s2)[nm=='YEAR'?0:nm=='MONTH'?1:2]}
default:throw E(nM)}}
throw E(vE)}
function WB(txt){const C=new Map(),od=[];
for(const ln of txt.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),rf=ln.slice(0,t),ct=ln.slice(t+1);let cl;
if(ct[0]=='='){cl={a:(s=ct.slice(1),p=0,e0())};od.push(rf)}
else if(ct[0]=="'")cl={v:ct.slice(1)};
else if(ct=='TRUE')cl={v:true};else if(ct=='FALSE')cl={v:false};
else cl={v:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};
C.set(rf,cl)}
const mm=new Map(),ig=new Set();
CV=(c,r)=>{const k=K(c,r),cl=C.get(k);if(!cl)return null;if(cl.a===undefined)return cl.v;if(mm.has(k))return mm.get(k);if(ig.has(k))return E(cI);ig.add(k);let v;try{v=EV(cl.a)}catch(e){v=e}ig.delete(k);mm.set(k,v);return v};
const fm=v=>v==null?'0':ER(v)?v.e:nn(v)?String(v):ns(v)?JSON.stringify(v):v?'TRUE':'FALSE';
return od.map(r=>r+'\t'+fm(CV(r.charCodeAt(0)&31,+r.slice(1)))).join('\n')+'\n'}
for(const id of fs.readdirSync(I).sort()){const o=WB(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o)}
