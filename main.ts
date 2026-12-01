import fs from'node:fs';
const V=['#VALUE!'],D=['#DIV/0!'],R=['#REF!'],N=['#NAME?'],A=['#N/A'],U=['#NUM!'],C=['#CIRC!'];
const e=v=>v&&typeof v=='object';
const f=x=>{if(!isFinite(x))throw U;return x};
const T=/\s*(?:(\d+(?:\.\d+)?)|"([^"]*)"|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const K=s=>{let o=[],a=0;for(;a<s.length;){T.lastIndex=a;let m=T.exec(s);if(!m)break;a=T.lastIndex;o.push(m[1]?['n',+m[1]]:m[2]!=null?['n',m[2]]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4]]:['o',m[5]])}return o};
const Y=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const G=s=>{let t=K(s),i=0;const o=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;const cl=()=>{if(!o(')'))throw SyntaxError();i++};
const u=()=>{if(o('-')||o('+'))return['u',t[i++][1],u()];let a=p();for(;o('%');i++)a=['p',a];return a};
const p=()=>{let x=t[i++];if(!x)throw SyntaxError();if(x[0]=='n')return x;
if(x[0]=='r'){let a=x[1].split(':');if(a.length==1)return['r',...Y(a[0])];let b=Y(a[0]),c=Y(a[1]);return['g',b[0],b[1],c[0],c[1]]}
if(x[0]=='w'){if(o('(')){i++;let g=[];if(!o(')')){g.push(y(1));while(o(',')){i++;g.push(y(1))}}cl();return['f',x[1],g]}return x[1]=='TRUE'?['n',true]:x[1]=='FALSE'?['n',false]:['m',x[1]]}
if(x[1]=='('){let z=y(1);cl();return z}throw SyntaxError()};
const y=m=>{let a=u();for(;;){let x=t[i];if(!x||x[0]!='o'||(Q[x[1]]??0)<m)break;i++;a=['b',x[1],a,y(Q[x[1]]+1)]}return a};
let z=y(1);if(t[i])throw SyntaxError();return z};
const M=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=>{if(!m)throw V;return m[2]?+m[1]/100:+m[1]})(M.exec(v));
const s=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const b=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!=0:{TRUE:true,FALSE:false}[v.toUpperCase()]??(()=>{throw V})();
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const N0=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const O=(a,b)=>{a=N0(a,b);b=N0(b,a);let x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const S=cs=>{let at=[];for(let x of cs){let q=x[3][0]=='=';at[x[2]*32+x[1]]=[q,q?G(x[3].slice(1)):null,q?null:(c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:c==+c?+c:c)(x[3])]}
let vs=new Set();const cv=(c,r)=>{let j=r*32+c,x=at[j];if(!x||!x[0])return x?x[2]:null;if(x[2]!==null){if(e(x[2]))throw x[2];return x[2]}if(vs.has(j))throw C;vs.add(j);try{let v=E(x[1]);x[2]=v===null?0:v}catch(v){if(!e(v))throw v;x[2]=v}finally{vs.delete(j)}if(e(x[2]))throw x[2];return x[2]};
const c0=(c,r)=>{try{return cv(c,r)}catch(v){if(e(v))return v;throw v}};
const rc=t=>t[0]=='g'?t.slice(1):t[0]=='r'?[t[1],t[2],t[1],t[2]]:null;
const co=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){if(vs.has(r*32+c))throw C;o.push(c0(c,r))}return o};
const lk=(v,l,t)=>{let z=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x===null||e(x)||k(x)!=k(v))continue;let o=O(x,v);if(t==0){if(o==0)return i}else if(t==1?o<=0:o>=0)z=i;else break}return z};
const wn=v=>n(v)|0;const ok=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!ok(a,1,2))throw V;let t=s(E(a[0]));let m=a.length==2?wn(E(a[1])):1;if(m<0)throw V;return l?t.slice(0,m):m==0?'':t.slice(-m)};
const pt=(a,k)=>{if(!ok(a,1,1))throw V;let m=wn(E(a[0]));if(m<61||m>2958465)throw U;let t=new Date((m-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const ag=(a,k)=>{let x=[];for(let z of a){let q=rc(z);if(q){for(let v of co(q)){if(e(v))throw v;if(typeof v=='number')x.push(v)}}else x.push(n(E(z)))}if(k==1&&!x.length)throw D;if(k<2){let s=x.reduce((p,q)=>p+q,0);return k?f(s/x.length):f(s)}return x.length?(k==2?Math.min(...x):Math.max(...x)):0};
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let m=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))if(typeof v=='number')m++;continue}let v;try{v=E(x)}catch(z){if(e(z))continue;throw z}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&M.test(v))m++}return m},
IF:a=>{if(!ok(a,2,3))throw V;return b(E(a[0]))?E(a[1]):a.length==3?E(a[2]):false},
VLOOKUP:a=>{if(!ok(a,3,4))throw V;let v=E(a[0]);if(v===null)throw A;let q=rc(a[1]);if(!q)throw V;let c=wn(E(a[2]));let p=a.length==4?b(E(a[3])):true;if(c<1)throw V;if(c>q[2]-q[0]+1)throw R;let k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw A;return cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ok(a,2,3))throw V;let q=rc(a[0]);if(!q)throw V;let r=wn(E(a[1]));let c=1;if(a.length==3)c=wn(E(a[2]));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw R;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ok(a,2,3))throw V;let v=E(a[0]);if(v===null)throw A;let q=rc(a[1]);if(!q)throw V;let t=1;if(a.length==3)t=Math.sign(wn(E(a[2])));if(q[1]!=q[3]&&q[0]!=q[2])throw A;let k=lk(v,co(q),t);if(k<0)throw A;return k+1},
CONCAT:a=>{let o='';for(let x of a){let q=rc(x);for(let v of q?co(q):[E(x)]){if(e(v))throw v;o+=s(v)}}return o},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!ok(a,1,1))throw V;return s(E(a[0])).length},
DATE:a=>{if(!ok(a,3,3))throw V;let y=wn(E(a[0])),m=wn(E(a[1])),d=wn(E(a[2]));if(y<1900||y>9999)throw U;let o=y*12+m-1,z=(o/12)|0,w=Math.floor(Date.UTC(z,o-z*12,1)/864e5)+25569+d-1;if(w<61||w>2958465)throw U;return w},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function E(t){switch(t[0]){case'n':return t[1];case'r':return cv(t[1],t[2]);case'g':throw V;case'm':throw N;case'u':{let v=E(t[2]);if(t[1]=='+')return v;return-n(v)}case'p':return n(E(t[1]))/100;case'f':{let g=F[t[1]];if(!g)throw N;return g(t[2])}case'b':return B(t[1],E(t[2]),E(t[3]))}}
function B(o,a,b){if(o=='&')return s(a)+s(b);if('+-*/^'.includes(o)){let x=n(a),y=n(b);
if(o=='/'){if(y==0)throw D;return f(x/y)}
if(o=='^'){if(x==0){if(y==0)throw U;if(y<0)throw D;return 0}let p=x**y;if(p!=p)throw U;return f(p)}
return f(o=='+'?x+y:o=='-'?x-y:x*y)}
let z=O(a,b);return{'=':z==0,'<>':z!=0,'<':z<0,'>':z>0,'<=':z<=0,'>=':z>=0}[o]}return c0};
const w=v=>e(v)?v[0]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
const L=t=>{let cs=[];for(let l of t.split('\n'))if(l){let a=l.split('\t');cs.push([a[0],...Y(a[0]),a[1]])}let q=S(cs);return cs.filter(x=>x[3][0]=='=').map(x=>x[0]+'\t'+w(q(x[1],x[2]))+'\n').join('')};
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:J='/output'}=process.env;
for(let d of fs.readdirSync(I)){let i=I+'/'+d,p=J+'/'+d;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',L(fs.readFileSync(i+'/workbook.txt','utf8')))}
