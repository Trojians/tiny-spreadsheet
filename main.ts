const fs=require('fs'),A=process.env.MAKEFUN_INPUT_DIR||'/input',B=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2,D0=Date.UTC(1899,11,30),F=isFinite;
function N(v){
 if(typeof v!='string')return v===null?0:typeof v=='boolean'?(v?1:0):v;
 let m=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/.exec(v.trim());
 if(!m)throw{e:'#VALUE!'};
 return Number(m[1])*(m[2]?0.01:1);
}
function T(v){return typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));}
function Bo(v){
 if(typeof v=='boolean')return v;
 if(typeof v=='number')return v!==0;
 if(v===null)return false;
 let s=v.toLowerCase();if(s=='true')return true;if(s=='false')return false;throw{e:'#VALUE!'};
}
function cmp(a,b){
 if(a===null)a=[0,'',false][R(b)];
 if(b===null)b=[0,'',false][R(a)];
 if(R(a)!==R(b))return R(a)<R(b)?-1:1;
 if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();}
 return a<b?-1:a>b?1:0;
}
let S,p;
function rf(m){let q=m[0].replace(/\$/g,'');p+=m[0].length;return[q.charCodeAt(0)-65,+q.slice(1)];}
function pr(){
 let c=S[p];
 if(c=='-'){p++;return[7,'-',pr()];}
 if(c=='('){p++;let x=ex(0);if(S[p]==')')p++;return x;}
 if(c=='"'){let m=/^"((?:""|[^"])*)"/.exec(S.slice(p));p+=m[0].length;return[1,m[1].replace(/""/g,'"')];}
 if(c>='0'&&c<='9'){let m=/^\d+(\.\d*)?/.exec(S.slice(p));p+=m[0].length;return[0,+m[0]];}
 let m=/^\$?[A-P]\$?\d+/.exec(S.slice(p));
 if(m){let a=rf(m);
  if(S[p]==':'){p++;let b=rf(/^\$?[A-P]\$?\d+/.exec(S.slice(p)));return[4,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
  return[3,a[0],a[1],a[0],a[1]];}
 let w='';while(/[A-Z]/.test(S[p]||''))w+=S[p++];
 if(S[p]=='('){p++;let a=[];for(;;){if(S[p]==')')break;a.push(ex(0));if(S[p]==',')p++;}p++;return[6,w,a];}
 if(w=='TRUE')return[2,true];
 if(w=='FALSE')return[2,false];
 return[5,w];
}
function ex(b){
 let x=pr();
 for(;;){
  if(S[p]=='%'){p++;x=[8,0,x];continue;}
  let m=/^(<>|<=|>=|=|<|>|&|\+|-|\*|\/|\^)/.exec(S.slice(p));
  if(!m)break;
  let o=m[0],q=o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:1;
  if(q<b)break;
  p+=o.length;
  x=[9,o,x,ex(q+1)];
 }
 return x;
}
let cl,ky,cy,mm;
const K=(c,r)=>'ABCDEFGHIJKLMNOP'[c]+r;
function cell(k){
 let v=mm[k];
 if(v===undefined){
  let c=cl[k];
  if(!c)v=null;else if(!c.f)v=c.v;else if(cy[k])v={e:'#CIRC!'};else try{v=ev(c.f);}catch(e){v=e;}
  mm[k]=v;
 }
 if(v!==null&&typeof v=='object')throw v;
 return v;
}
function ev(x){
 let k=x[0];
 if(k<3)return x[1];if(k==3)return cell(K(x[1],x[2]));if(k==5)throw{e:'#NAME?'};
 if(k==6)return fn(x[1],x[2]);if(k==7)return -N(ev(x[2]));if(k==8)return N(ev(x[2]))/100;
 return bn(x[1],x[2],x[3]);
}
function bn(o,a,b){
 let x=ev(a),y=ev(b);
 if(o=='&')return T(x)+T(y);
 if(o[0]=='='||o[0]=='<'||o[0]=='>'){let c=cmp(x,y);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}
 let m=N(x),n=N(y);
 if(o=='^'){
  if(m==0){if(n==0)throw{e:'#NUM!'};if(n<0)throw{e:'#DIV/0!'};return 0;}
  let r=Math.pow(m,n);
  if(!F(r))throw{e:'#NUM!'};
  return r;
 }
 if(o=='/'&&n==0)throw{e:'#DIV/0!'};
 return o=='+'?m+n:o=='-'?m-n:o=='*'?m*n:m/n;
}
const rc=t=>t.slice(1);
function ks(t){let G=rc(t),o=[];for(let r=G[1];r<=G[3];r++)for(let c=G[0];c<=G[2];c++)o.push(K(c,r));return o;}
function iv(g){return Math.trunc(N(ev(g)));}
function it(a,f,se){
 for(let g of a){
  if(g[0]==3||g[0]==4)for(let k of ks(g)){let v;try{v=cell(k);}catch(e){if(se)continue;throw e;}f(v,1);}
  else{let v;try{v=ev(g);}catch(e){if(se)continue;throw e;}f(v,0);}
 }
}
function ag(a,mo){
 let s=0,c=0,mn=1/0,mx=-1/0;
 const ad=n=>{s+=n;c++;if(n<mn)mn=n;if(n>mx)mx=n;};
 it(a,(v,r)=>{if(r){if(typeof v=='number')ad(v);}else ad(N(v));},0);
 if(mo==0)return s;if(mo==1)return s/c;return c?(mo==2?mn:mx):0;
}
function ct(a){let c=0;it(a,(v,r)=>{if(r){if(typeof v=='number')c++;}else if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'){try{N(v);c++;}catch(e){}}},1);return c;}
function cc(a){let s='';it(a,v=>{s+=T(v);},0);return s;}
function lk(v,L2,ty){
 let b=-1;
 for(let i=0;i<L2.length;i++){
  let x;try{x=cell(L2[i]);}catch(e){continue;}
  if(x===null||typeof x!=typeof v)continue;
  let c=cmp(x,v);
  if(!ty){if(!c)return i;}
  else if(c<=0)b=i;else break;
 }
 return b;
}
function fn(nm,a){
 let g={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4,CONCAT:5}[nm];
 if(g!==undefined)return g<4?ag(a,g):g==4?ct(a):cc(a);
 switch(nm){
  case 'IF':return Bo(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false;
  case 'VLOOKUP':{
   let v=ev(a[0]);
   let cn=iv(a[2]),ap=true;
   if(a.length==4)ap=Bo(ev(a[3]));
   let G=rc(a[1]);
   if(cn>G[2]-G[0]+1)throw{e:'#REF!'};
   let p=lk(v,ks([4,G[0],G[1],G[0],G[3]]),ap?1:0);
   if(p<0)throw{e:'#N/A'};
   return cell(K(G[0]+cn-1,G[1]+p));
  }
  case 'INDEX':{
   let G=rc(a[0]),h=G[3]-G[1]+1,w=G[2]-G[0]+1,row=1,col=1;
   if(a.length==2){let n=iv(a[1]);if(h==1&&w>1)col=n;else row=n;}
   else{row=iv(a[1]);col=iv(a[2]);}
   if(row<1)throw{e:'#VALUE!'};
   if(row>h)throw{e:'#REF!'};
   return cell(K(G[0]+col-1,G[1]+row-1));
  }
  case 'MATCH':{
   let v=ev(a[0]);
   let ty=1;
   if(a.length==3){let n=iv(a[2]);ty=n<0?-1:n>0?1:0;}
   let G=rc(a[1]);
   let p=lk(v,ks(a[1]),ty);
   if(p<0)throw{e:'#N/A'};
   return p+1;
  }
  case 'LEFT':case 'RIGHT':{
   let s=T(ev(a[0])),n=1;
   if(a.length==2)n=iv(a[1]);
   return nm=='LEFT'?s.slice(0,n):n==0?'':s.slice(-n);
  }
  case 'LEN':return T(ev(a[0])).length;
  case 'DATE':{
   let y=iv(a[0]);
   let s=(Date.UTC(y,iv(a[1])-1,iv(a[2]))-D0)/864e5;
   if(!F(s)||s<61||s>2958465)throw{e:'#NUM!'};
   return s;
  }
  case 'YEAR':case 'MONTH':case 'DAY':{
   let n=Math.floor(N(ev(a[0])));
   let d=new Date(D0+n*864e5);
   return nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
  }
  default:throw{e:'#NAME?'};
 }
}
function rf2(x,o){
 if(x[0]==3){let k=K(x[1],x[2]),d=cl[k];if(d&&d.f)o.push(k);return;}
 if(x[0]==4){for(let k of ks(x)){let d=cl[k];if(d&&d.f)o.push(k);}return;}
 if(x[0]<6)return;
 let c=x[0]==6?x[2]:x[0]==9?[x[2],x[3]]:[x[2]];
 for(let g of c)rf2(g,o);
}
function load(t){
 cl={};ky=[];cy={};mm={};
 for(let ln of t.split(/\r?\n/)){
  if(!ln)continue;
  let tb=ln.indexOf('\t'),r2=ln.slice(0,tb),ct2=ln.slice(tb+1);
  if(ct2[0]=='='){S=ct2.slice(1);p=0;cl[r2]={f:ex(0)};ky.push(r2);}
  else if(ct2[0]=="'")cl[r2]={v:ct2.slice(1)};
  else if(ct2)cl[r2]={v:ct2=='TRUE'?true:ct2=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct2)?+ct2:ct2};
 }
 let eg={};
 for(let k of ky){let o=[];rf2(cl[k].f,o);eg[k]=o;}
 for(let k of ky){let s=new Set(eg[k]);for(let j of s)for(let n of eg[j])s.add(n);if(s.has(k))cy[k]=1;}
}
for(let id of fs.readdirSync(A)){
 load(fs.readFileSync(A+'/'+id+'/workbook.txt','utf8'));
 let o=[];
 for(let k of ky){let v;try{v=cell(k);}catch(e){v=e;}o.push(k+'\t'+(v===null?'0':typeof v=='number'?String(v):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e));}
 fs.mkdirSync(B+'/'+id,{recursive:true});
 fs.writeFileSync(B+'/'+id+'/values.txt',o.join('\n')+'\n');
}
