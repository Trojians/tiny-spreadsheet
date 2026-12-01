import{mkdirSync as K,readdirSync as J,readFileSync as U,writeFileSync as W,chmodSync as H}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const VE={e:'#VALUE!'},NA={e:'#N/A'},RF={e:'#REF!'},DV={e:'#DIV/0!'},NM={e:'#NUM!'},NP={e:'#NAME?'},CI={e:'#CIRC!'},isE=v=>v?.e,fl=Math.floor,TT='TRUE',FF='FALSE';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const CL=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){
let t=[],R=[],m,i=0;TOK.lastIndex=0;
while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[1,m[3].replaceAll('$','')]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]]);
const op=v=>t[i]?.[0]===3&&t[i][1]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]?.[0]===3&&o.includes(t[i][1])){let p=t[i++][1];a=['b',p,a,n()]}return a};
const prim=()=>{
let x=t[i++];
if(!x)throw 0;
if(x[0]===0)return['l',x[1]];
if(x[0]===1){let p=x[1].split(':').map(CL),a=p[0],b=p[1]||a,n=['r',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),p[1]?0:1];R.push(n);return n}
if(x[0]===2){
if(op('(')){i++;let a=[];while(!op(')')){a.push(cm());if(op(','))i++}i++;return['f',x[1],a]}
if(x[1]===TT||x[1]===FF)return['l',x[1]===TT];
return['u',x[1]]}
if(x[1]!=='(')throw 0;
let e=cm();i++;return e};
const un=()=>op('-')||op('+')?['g',t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'<>=<>>=<=');
return[cm(),R]}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const CO=s=>s[0]==="'"?s.slice(1):s===TT?true:s===FF?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function run(tx){
let at={},fm=[];
for(let ln of tx.split('\n')){
if(!ln)continue;
let t=ln.indexOf('\t'),s=ln.slice(t+1),[c,r]=CL(ln.slice(0,t)),f=s[0]==='=';
let x={c,r,f,a:null,q:null};
if(f){[x.a,x.q]=parse(s.slice(1));fm.push(x)}else x.v=CO(s);
at[r*32+c]=x}
const rf=x=>x.q.flatMap(n=>fm.filter(y=>y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4]));
let cc=new Set();
for(let x of fm){let sn=new Set(),st=rf(x);while(st.length){let y=st.pop();if(y===x){cc.add(x);break}if(sn.has(y))continue;sn.add(y);st.push(...rf(y))}}
const get=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return CI;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const fn=x=>isFinite(x)?x:NM;
const tN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:VE)(NT.exec(v));
const nT=n=>''+ +n.toPrecision(15);
const tT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?TT:FF):nT(v);
const tB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())===TT||v===FF?v===TT:VE;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);let x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const cl=n=>{let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(get(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;let o=od(x,v);if(!t){if(o===0)return k}else if(o*t<=0)f=k;else break}return f};
const nm=a=>{let o=[];for(let n of a)for(let v of n[0]==='r'?cl(n):[ev(n)]){let x=n[0]==='r'?v:tN(v);if(isE(x))return x;if(typeof x=='number')o.push(x)}return o};
const sm=x=>x.reduce((s,y)=>s+y,0);
const nA=a=>{let v=tN(ev(a));return isE(v)?v:Math.trunc(v)};
const sd=(a,l)=>{if(!a.length||a.length>2)return VE;let t=tT(ev(a[0]));if(isE(t))return t;let n=a.length===2?nA(a[1]):1;if(isE(n))return n;if(n<0)return VE;return l?t.slice(0,n):t.slice(t.length-n)};
const pt=(a,k)=>{if(a.length!==1)return VE;let n=tN(ev(a[0]));if(isE(n))return n;n=fl(n);if(n<61||n>2958465)return NM;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ex=(a,h)=>{let x=nm(a);if(isE(x))return x;return x.reduce((m,y)=>h?y>m?y:m:y<m?y:m,x[0]??0)};
const ar=(a,l,h)=>a.length<l||a.length>h;
const G=f=>a=>{let x=nm(a);return isE(x)?x:f(x)};
const F={
SUM:G(x=>fn(sm(x))),
AVERAGE:G(x=>x.length===0?DV:fn(sm(x)/x.length)),
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(let x of a){let r=x[0]==='r';for(let v of r?cl(x):[ev(x)])n+=typeof v=='number'||!r&&(typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))}return n},
IF:a=>{if(ar(a,2,3))return VE;let c=tB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ar(a,3,4))return VE;let v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;let q=a[1];if(q[0]!=='r')return VE;let c=nA(a[2]);if(isE(c))return c;let p=a.length===4?tB(ev(a[3])):true;if(isE(p))return p;if(c<1)return VE;if(c>q[3]-q[1]+1)return RF;let k=lk(v,cl([,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return get(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ar(a,2,3))return VE;let q=a[0];if(q[0]!=='r')return VE;let r=nA(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=nA(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ar(a,2,3))return VE;let v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;let q=a[1];if(q[0]!=='r')return VE;let t=1;if(a.length===3){t=nA(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NA;let k=lk(v,cl(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a)for(let v of x[0]==='r'?cl(x):[ev(x)]){let t=tT(v);if(isE(t))return t;s+=t}return s},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(a.length!==1)return VE;let t=tT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(ar(a,3,3))return VE;let p=[];for(let x of a){let v=nA(x);if(isE(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return NM;let mo=p[0]*12+p[1]-1,yy=fl(mo/12),d=new Date(0);d.setUTCFullYear(yy,mo-yy*12,1);let s=d/864e5+p[2]-1+25569;return s>=61&&s<=2958465?s:NM},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return n[5]?get(n[1],n[2]):VE;
case 'u':return NP;
case 'g':{let v=ev(n[2]);if(n[1]==='+')return v;let x=tN(v);return isE(x)?x:-x}
case 'p':{let x=tN(ev(n[1]));return isE(x)?x:x/100}
case 'f':{let f=F[n[1]];return f?f(n[2]):NP}
case 'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){
if(o==='&'){let s=tT(a),t=tT(b);return isE(s)?s:isE(t)?t:s+t}
if('<>=<>>=<='.includes(o)){if(isE(a))return a;if(isE(b))return b;let r=od(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
let x=tN(a);if(isE(x))return x;
let y=tN(b);if(isE(y))return y;
if(o==='^'&&x===0&&y<=0)return y?DV:NM;
let p=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?(y===0?DV:x/y):x**y;
return p.e?p:fn(p)}
const fv=v=>isE(v)?v.e:typeof v=='boolean'?(v?TT:FF):typeof v=='string'?JSON.stringify(v):String(v??0);
let out='';
for(let x of fm)out+=String.fromCharCode(64+x.c)+x.r+'\t'+fv(get(x.c,x.r))+'\n';
return out}
for(let id of J(I).sort()){
let d=O+'/'+id;K(d,{recursive:true});H(d,0o755);
let f=d+'/values.txt';W(f,run(U(I+'/'+id+'/workbook.txt','utf8')));H(f,0o644)}
