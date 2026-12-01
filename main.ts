import fs from'node:fs';let S,P,CL,CY,MM,RL,Z,Y;
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',
X=v=>v&&v.e,G=v=>v&&v.g,N=v=>v===+v,Mn=Math.min,Mx=Math.max,
V={e:'#VALUE!'},D={e:'#DIV/0!'},U={e:'#NUM!'},A={e:'#N/A'},R={e:'#REF!'},M={e:'#NAME?'},C={e:'#CIRC!'},
cn=a=>[...a].reduce((n,c)=>n*26+(c.charCodeAt(0)&31),0),
num=v=>{if(X(v)||G(v))return X(v)?v:V;if(typeof v!='string')return v===null?0:+v;let t=v.trim(),p=t.endsWith('%');if(p)t=t.slice(0,-1);const x=+t;return/^$|[^0-9.eE+-]/.test(t)||isNaN(x)?V:p?x/100:x},
txt=v=>v===null?'':N(v)?+v.toPrecision(15)+'':typeof v=='boolean'?(v?'TRUE':'FALSE'):v,
bl=v=>{if(X(v)||G(v))return X(v)?v:V;if(typeof v=='string')return{true:true,false:false}[v.toLowerCase()]??V;return!!v},
rk=v=>N(v)?0:2-(typeof v=='string'),ad=(v,w)=>v===null?(N(w)?0:typeof w=='string'?'':false):v,
cmp=(a,b)=>{a=ad(a,b);b=ad(b,a);const x=rk(a),y=rk(b);if(x-y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)},
cell=p=>{const k=p.join(','),v=MM[k];if(v!==undefined)return v;const c=CL[k];return MM[k]=c?c.f?CY[k]?C:c.a():c.v:null},
rng=(a,b)=>{const g=[];for(let r=Mn(a[1],b[1]);r<=Mx(a[1],b[1]);r++){const w=[];for(let c=Mn(a[0],b[0]);c<=Mx(a[0],b[0]);c++)w.push(cell([c,r]));g.push(w)}return{g}},
B=(o,l,r)=>()=>{const a=l(),b=r();if(X(a)||X(b))return X(a)?a:b;if(G(a)||G(b))return V;if(o=='&')return txt(a)+txt(b);if(!'+-*/^'.includes(o)){const c=cmp(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'<=':c<=0,'>':c>0,'>=':c>=0}[o]}const x=num(a),y=num(b);if(X(x)||X(y))return X(x)?x:y;const s=o=='/'?y==0?D:x/y:o=='^'?x==0?(y==0?U:y<0?D:0):x**y:o=='+'?x+y:o=='-'?x-y:x*y;return X(s)?s:!isFinite(s)?U:s},
UN=(o,x)=>()=>{const v=num(x());if(X(v))return v;return o=='%'?v/100:o=='-'?-v:v},
an=(a,i)=>{const n=num(a[i]());if(X(n))return n;return n|0},
tab=a=>a.R?a().g:a.r?[[a()]]:null,agg=(f,a)=>{if(!a.length)return V;let s=0,n=0,lo=1/0,hi=-1/0;const add=v=>{n++;s+=v;lo=Mn(lo,v);hi=Mx(hi,v)};for(const x of a){const cs=tab(x);if(cs){for(const v of cs.flat()){if(X(v)&&!(f==4&&v===C))return v;if(N(v))add(f==4?1:v)}continue}const v=x();if(X(v)){if(f==4&&v===C)continue;return v}if(v===null&&f==4)continue;const m=num(v);if(X(m)){if(f==4)continue;return m}add(f==4?1:m)}return f==4?n:f==2?n?lo:0:f==3?n?hi:0:f==1?n?isFinite(s)?s/n:U:D:isFinite(s)?s:U},
sc=(v,k,ty)=>{let b=-1;for(let i=0;i<v.length;i++){const c=v[i];if(c===null||X(c)||rk(c)!=rk(k))continue;const q=cmp(c,k);if(!ty){if(!q)return i}else if(q*ty>0)break;else b=i}return b},
lu=(a,mt)=>{if(a.length<3-mt||a.length>4-mt)return V;let k=a[0]();if(X(k)||G(k))return X(k)?k:V;if(k===null)k=0;const g=tab(a[1]);if(!g)return V;if(mt){if(g[1]&&g[0].length>1)return A;const v=g.length==1?g[0]:g.map(r=>r[0]);const ty=a.length==3?an(a,2):1;if(X(ty))return ty;if(ty*ty>1)return A;const i=sc(v,k,ty);return i<0?A:i+1}const c=an(a,2);if(X(c))return c;if(c<1||c>g[0].length)return c<1?V:R;const ap=a.length==4?bl(a[3]()):true;if(X(ap))return ap;const i=sc(g.map(r=>r[0]),k,ap?1:0);return i<0?A:g[i][c-1]},
ix=a=>{if(a.length<2||a.length>3)return V;const g=tab(a[0]);if(!g)return V;const r=an(a,1);if(X(r))return r;const c=a.length==3?an(a,2):1;if(X(c))return c;const w=g[r-1];return w&&c-1 in w?w[c-1]:R},
lr=(a,r)=>{if(a.length<1||a.length>2)return V;const v=a[0]();if(X(v))return v;if(G(v))return V;const s=txt(v),n=a.length==2?an(a,1):1;if(X(n))return n;if(n<0)return V;return r?s.slice(0,n):s.slice(s.length-n)},
yd=(a,w)=>{if(a.length!=1)return V;const s=an(a,0);if(X(s))return s;if(s<61||s>2958465)return U;const t=new Date((s-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][w]},
cc=a=>{if(!a.length)return V;let s='';for(const x of a){const vs=tab(x)?.flat()||[x()];for(const v of vs){if(X(v))return v;s+=txt(v)}}return s},
iff=a=>{if(a.length<2||a.length>3)return V;const b=bl(a[0]());if(X(b))return b;return b?a[1]():a[2]?a[2]():false},
ln=a=>{if(a.length!=1)return V;const v=a[0]();if(X(v))return v;if(G(v))return V;return txt(v).length},
dt=a=>{if(a.length!=3)return V;const q=[0,1,2].map(i=>an(a,i)),e=q.find(X);if(e)return e;const dy=Date.UTC(q[0],q[1]-1,q[2])/864e5,s=dy+25568+(dy>=-25508);return q[0]<100||!(s>=61&&s<=2958465)?U:s},
FN={SUM:a=>agg(0,a),AVERAGE:a=>agg(1,a),MIN:a=>agg(2,a),MAX:a=>agg(3,a),COUNT:a=>agg(4,a),CONCAT:cc,IF:iff,VLOOKUP:a=>lu(a,0),MATCH:a=>lu(a,1),INDEX:ix,LEFT:a=>lr(a,1),RIGHT:a=>lr(a,0),LEN:ln,DATE:dt,YEAR:a=>yd(a,0),MONTH:a=>yd(a,1),DAY:a=>yd(a,2)};
const sk=()=>{while(S[P]==' ')P++},OP=[/^(<>|<=|>=|[=<>])/,/^&/,/^[-+]/,/^[*\/]/,/^\^/,/(?!)/],
PP=(p)=>{let l=p==5?P5():PP(p+1);for(;;){sk();const o=S.slice(P).match(OP[p]);if(!o)break;P+=o[0].length;l=B(o[0],l,PP(p+1))}return l},
P5=()=>{sk();if(/[-+]/.test(S[P])){const o=S[P++];return UN(o,P5())}let a=P7();for(;sk(),S[P]=='%';P++)a=UN('%',a);return a},
RF=()=>{const m=S.slice(P).match(/^\$?([A-Za-z]+)\$?(\d+)/);if(!m)return 0;P+=m[0].length;return[cn(m[1]),+m[2]]},
P7=()=>{sk();const c=S[P];if(c=='"'){const m=S.slice(P).match(/^"((?:[^"]|"")*)"/);if(!m)return()=>V;P+=m[0].length;return()=>m[1].replace(/""/g,'"')}
const m=S.slice(P).match(/^[\d.]+(?:[eE][+-]?\d+)?/);if(m){P+=m[0].length;const v=+m[0];return()=>v==v?isFinite(v)?v:U:V}
if(c=='('){P++;const e=PP(0);sk();return S[P]==')'?(P++,e):()=>V}
if(c&&/[A-Za-z$]/.test(c)){const r0=RF();if(r0){RL.push(r0.join(','));sk();if(S[P]==':'){P++;sk();const r1=RF();if(!r1)return()=>V;RL.push(['R',r0,r1]);return(Y=()=>rng(r0,r1),Y.R=1,Y)}return(Y=()=>cell(r0),Y.r=1,Y)}
const w=S.slice(P).match(/^[A-Za-z][\w.]*/)?.[0];if(!w)return()=>V;P+=w.length;const u=w.toUpperCase();sk();
if(S[P]=='('){P++;const a=[];sk();if(S[P]!=')')do{a.push(PP(0));sk()}while(S[P]==','&&P++);sk();return S[P]==')'?(P++,FN[u]?()=>FN[u](a):()=>M):()=>V}
if(u=='TRUE')return()=>true;if(u=='FALSE')return()=>false;return()=>M}return()=>V},ed=k=>{const o=[];for(const x of CL[k].r){if(typeof x=='string')o.push(x);else{const[a,b]=x.slice(1);for(let r=Mn(a[1],b[1]);r<=Mx(a[1],b[1]);r++)for(let c=Mn(a[0],b[0]);c<=Mx(a[0],b[0]);c++)o.push(c+','+r)}}return o.filter(x=>CL[x]?.f)},
fmt=v=>v===null?'0':X(v)?v.e:N(v)?''+v:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
for(const id of fs.readdirSync(I).sort()){const ls=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');CL={};const ord=[];
for(const l of ls){const[ref,ct]=l.split('\t');if(ct===undefined)continue;const m=ref.match(/\$?([A-Za-z]+)\$?(\d+)/),p=[cn(m[1]),+m[2]];
const cl=ct[0]=='='?{f:1,a:(S=ct.slice(1),P=0,RL=[],Z=PP(0),sk(),P<S.length?()=>V:Z),r:RL}:ct[0]=="'"?{v:ct.slice(1)}:ct=='TRUE'?{v:true}:ct=='FALSE'?{v:false}:/^-?\d+(\.\d+)?$/.test(ct)?{v:isFinite(+ct)?+ct:U}:{v:ct||null};
if(cl.f)ord.push([ref,p]);CL[p.join(',')]=cl}CY={};MM={};for(const k in CL){const c=CL[k];if(!c.f)continue;const s=new Set([k]),q=ed(k);while(q.length){const x=q.pop();if(x==k){CY[k]=1;break}if(!s.has(x))s.add(x),q.push(...ed(x))}}
let out='';for(const[ref,p]of ord)out+=ref+'\t'+fmt(cell(p))+'\n';fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
