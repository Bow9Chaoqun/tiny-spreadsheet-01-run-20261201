import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>[4,c],N=v=>[0,v||0];
const[DV,VL,RF,NM,NA,NU]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!'].map(E),fi=isFinite,th=e=>{throw e;};
const tn=([t,x])=>{if(t!==1)return t===0?x:t===2?x?1:0:0;const s=x.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i.test(s))th(VL);const n=parseFloat(s)*(s.at(-1)==='%'?.01:1);if(!fi(n))th(NU);return n||0;};
const tt=([t,x])=>t===1?x:t===3?'':t===2?x?'TRUE':'FALSE':+x.toPrecision(15)+'';
const tb=([t,x])=>t===2?x:t===0?x!==0:t===3?false:/^true$/i.test(x)?true:/^false$/i.test(x)?false:th(VL);
const cm=(a,b)=>{const d=(x,y)=>x[0]===3?[y[0],y[0]===1?'':false]:x;a=d(a,b);b=d(b,a);const[p,x]=a,[q,y]=b;if(p!==q)return p<q?-1:1;const u=p===1?x.toLowerCase():x,w=q===1?y.toLowerCase():y;return u<w?-1:u>w?1:0;};
const EP=-2209161600000;
const rf=w=>{const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m&&+m[2]&&+m[2]<1000?[m[1].charCodeAt(0)&31,+m[2]]:null;};
const ps=s=>{const T=[];for(const m of s.matchAll(/(\d+\.?\d*)|"((?:[^"]|"")*)"|([\w$]+)|(<=|>=|<>|.)/g)){const[,a,b,c,d]=m;d!==' '&&T.push(a!=null?[0,+a]:b!=null?[1,b.replace(/""/g,'"')]:c!=null?['w',c]:['o',d]);}
let p=0;const nx=()=>T[p++],io=v=>T[p]&&T[p][0]==='o'&&T[p][1]===v;
const PR={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':6};
const ex=m=>{let l=io('-')||io('+')?['u',nx()[1],ex(6)]:pr(),t,q;while((t=T[p])&&(q=PR[t[1][0]])>=m)l=(nx(),t[1]==='%'?['p',l]:['o',t[1],l,ex(q+1)]);return l;};
const pr=()=>{const t=nx();if(!t)return VL;if(t[0]<2)return t;if(t[0]==='o'){const e=ex(0);nx();return e;}const u=t[1].toUpperCase();if(io('(')){nx();const a=[];while(!io(')'))a.push(ex(0)),io(',')&&nx();nx();return['f',u,a];}if(u==='TRUE'||u==='FALSE')return[2,u==='TRUE'];const r=rf(t[1]);if(!r)return NM;if(io(':')){nx();const r2=rf((nx()||[])[1]);return r2?['g',Math.min(r[0],r2[0]),Math.min(r[1],r2[1]),Math.max(r[0],r2[0]),Math.max(r[1],r2[1])]:RF;}return['r',r[0],r[1]];};
return ex(0);};
const rb=text=>{const C={},od=[],eg={},cy={},mm={};
for(const line of text.split('\n')){const[ref,s]=line.split('\t');if(s===undefined)continue;const k=(ref.charCodeAt(0)&31)*1000+ +ref.slice(1);
C[k]=s[0]==='='?ps(s.slice(1)):s[0]==="'"?[1,s.slice(1)]:s==='TRUE'||s==='FALSE'?[2,s[0]==='T']:/^-?\d+(\.\d+)?$/.test(s)?fi(+s)?N(+s):NU:[1,s];if(s[0]==='=')od.push([ref,k]);}
const fk=od.map(([,k])=>k);
const wk=(n,es)=>{const[t,a,b,c,d]=n;if(t==='r')es.push(a*1000+b);else if(t==='g'){for(let x=a;x<=c;x++)for(let y=b;y<=d;y++)es.push(x*1000+y);}else n.forEach(x=>Array.isArray(x)&&wk(x,es));};
for(const k of fk)wk(C[k],eg[k]=[]);
for(const k of fk){const sn={};const go=x=>x===k||!sn[x]&&(sn[x]=1,(eg[x]||[]).some(go));eg[k].some(go)&&(cy[k]=1);}
const cv=(c,r)=>{const k=c*1000+r,ce=C[k];if(!ce)return[3];if(cy[k])return E('#CIRC!');if(mm[k])return mm[k];try{return mm[k]=ev(ce);}catch(e){return mm[k]=e[0]===4?e:VL;}};
const ir=([t])=>'rg'.includes(t),dm=([t,a,b,c,d])=>t==='r'?[1,1]:[d-b+1,c-a+1];
const rv=([t,a,b,c,d])=>{const[h,w]=dm([t,a,b,c,d]),o=[];for(let i=0;i<h*w;i++)o.push(cv(a+i%w,b+(i/w|0)));return o;};
const ev=([t,a,b,c])=>{if(t<5){if(t===0&&!fi(a))th(NU);if(t===4)th([t,a]);return[t,a];}
if(t==='r'){const v=cv(a,b);return v[0]===4?th(v):v;}
if(t==='g')th(VL);
if(t==='p')return N(tn(ev(a))/100);
if(t==='u')return a==='+'?ev(b):N(-tn(ev(b)));
if(t==='o'){
if(a==='&')return[1,tt(ev(b))+tt(ev(c))];
if('=<>'.includes(a[0])){const q=cm(ev(b),ev(c));return[2,{'=':q===0,'<>':q!==0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[a]];}
const x=tn(ev(b)),y=tn(ev(c));
const z={'+':x+y,'-':x-y,'*':x*y}[a]??(a==='/'?(y===0?th(DV):x/y):x?Math.pow(x,y):y===0?th(NU):y<0?th(DV):0);
return fi(z)?N(z):th(NU);}
const L=b.length,ia=x=>Math.trunc(tn(ev(x))),ds=s=>s<61||s>2958465?th(NU):s;let ns,k,vl,v,col,ty,h,w,f,l,i,r,ts,nn,y,m,d,s,o;
switch(a){
case'SUM':case'AVERAGE':case'MIN':case'MAX':if(!L)th(VL);ns=[];
for(const x of b)if(ir(x))for(const[t,v]of rv(x))t===4?th([t,v]):t===0&&ns.push(v);else ns.push(tn(ev(x)));
if(a[0]==='M')return N(ns.length?Math[a[1]==='I'?'min':'max'](...ns):0);
s=ns.reduce((x,y)=>x+y,0);return fi(s)?N(a==='SUM'?s:ns.length?s/ns.length:th(DV)):th(NU);
case'COUNT':if(!L)th(VL);k=0;
for(const x of b)if(ir(x))for(const[t]of rv(x))t===0&&k++;else try{v=ev(x);v[0]===1?tn(v):0;k+=v[0]<3;}catch(e){}return N(k);
case'IF':return L<2||L>3?th(VL):tb(ev(b[0]))?ev(b[1]):L===3?ev(b[2]):[2,false];
case'VLOOKUP':case'MATCH':vl=a[0]==='V';if(L<(vl?3:2)||L>(vl?4:3))th(VL);
v=ev(b[0]);if(v[0]===3)th(NA);if(!ir(b[1]))th(VL);
col=vl?ia(b[2]):0;ty=vl?L===4&&!tb(ev(b[3]))?0:1:L===3?Math.sign(ia(b[2])):1;
[h,w]=dm(b[1]);if(vl?(col<1?th(VL):col>w&&th(RF)):h>1&&w>1&&th(NA));
f=rv(b[1]);l=vl?f.filter((_,j)=>j%w===0):f;i=-1;
for(const[j,[ct,cx]]of l.entries()){if(ct>2||ct!==v[0])continue;const d=cm([ct,cx],v);if(ty>0?d>0:ty<0?d<0:d!==0){if(ty)break;continue;}i=j;if(!ty)break;}
if(i<0)th(NA);if(!vl)return N(i+1);r=f[i*w+col-1];return r[0]===4?th(r):r;
case'INDEX':if(L<2||L>3||!ir(b[0]))th(VL);[h,w]=dm(b[0]);r=ia(b[1]);k=L===3?ia(b[2]):1;
if(L!==3&&h===1&&w>1){k=r;r=1;}
if(r<1||k<1)th(VL);if(r>h||k>w)th(RF);v=rv(b[0])[(r-1)*w+k-1];return v[0]===4?th(v):v;
case'CONCAT':if(!L)th(VL);o='';
for(const x of b)for(const v of ir(x)?rv(x):[ev(x)])o+=v[0]===4?th(v):tt(v);return[1,o];
case'LEFT':case'RIGHT':if(L<1||L>2)th(VL);ts=tt(ev(b[0]));nn=L===2?ia(b[1]):1;
return nn<0?th(VL):[1,a[0]==='L'?ts.slice(0,nn):nn===0?'':ts.slice(-nn)];
case'LEN':return L===1?N(tt(ev(b[0])).length):th(VL);
case'DATE':if(L!==3)th(VL);[y,m,d]=b.map(ia);
if(y<1900||y>9999)th(NU);return N(ds((Date.UTC(y,m-1,d)-EP)/864e5));
case'YEAR':case'MONTH':case'DAY':if(L!==1)th(VL);k=new Date(EP+ds(Math.floor(tn(ev(b[0]))))*864e5);
return N(a[0]==='Y'?k.getUTCFullYear():a[0]==='M'?k.getUTCMonth()+1:k.getUTCDate());
default:th(NM);}};
const fm=([t,x])=>t===0?x+'':t===1?JSON.stringify(x):t===2?x?'TRUE':'FALSE':t===4?x:'0';
return od.map(([ref,k])=>ref+'\t'+fm(cv((k/1000)|0,k%1000))+'\n').join('');};
for(const id of fs.readdirSync(I))try{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',rb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}catch(e){}
