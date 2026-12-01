import fs from'node:fs';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const e=v=>v&&typeof v=='object';
const f=x=>{if(!Number.isFinite(x))throw U;return x};
const P=Date.UTC(1899,11,30)/864e5;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const K=s=>{let o=[],a=0;for(;a<s.length;){if(/^\s*$/.test(s.slice(a)))break;T.lastIndex=a;let m=T.exec(s);if(!m)throw SyntaxError();a=T.lastIndex;o.push(m[1]?['n',+m[1]]:m[2]?['n',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]])}return o};
let RR=[];
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const G=s=>{RR=[];let t=K(s),i=0;const o=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;
const u=()=>{if(o('-')||o('+'))return['u',t[i++][1],u()];let a=p();while(o('%')){i++;a=['p',a]}return a};
const p=()=>{let x=t[i++];if(!x)throw SyntaxError();
if(x[0]=='n')return x;
if(x[0]=='r'){let a=x[1].split(':'),y;if(a.length==1)y=['r',a[0].charCodeAt(0)-64,+a[0].slice(1)];else{let b=a[0],c=a[1],d=b.charCodeAt(0)-64,g=c.charCodeAt(0)-64,h=+b.slice(1),j=+c.slice(1);y=['g',Math.min(d,g),Math.min(h,j),Math.max(d,g),Math.max(h,j)]}RR.push(y);return y}
if(x[0]=='w'){if(o('(')){i++;let g=[];if(!o(')')){g.push(y(1));while(o(',')){i++;g.push(y(1))}}if(!o(')'))throw SyntaxError();i++;return['f',x[1],g]}return x[1]=='TRUE'?['n',true]:x[1]=='FALSE'?['n',false]:['m',x[1]]}
if(x[1]=='('){let z=y(1);if(!o(')'))throw SyntaxError();i++;return z}
throw SyntaxError()};
const y=m=>{let a=u();for(;;){let x=t[i];if(!x||x[0]!='o'||(Q[x[1]]??0)<m)break;let k=x[1];i++;a=['b',k,a,y(Q[k]+1)]}return a};
let z=y(1);if(t[i])throw SyntaxError();return z};
const M=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=>{if(!m)throw V;return m[2]?+m[1]/100:+m[1]})(M.exec(v));
const s=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const b=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:(()=>{throw V})())(v.toUpperCase());
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const N0=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const O=(a,b)=>{a=N0(a,b);b=N0(b,a);let x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const Y=(a,b)=>a!==null&&b!==null&&!e(a)&&!e(b)&&k(a)==k(b);
const S=cs=>{let at=[];for(let x of cs){let q=x.content[0]=='=';at[x.r*32+x.c]={f:q,a:q?G(x.content.slice(1)):null,d:q?RR:null,v:q?undefined:(c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c)(x.content)}}
let fs=at.filter(x=>x&&x.f);
for(let x of fs){let o=[];for(let q of x.d){if(q[0]=='r'){let y=at[q[2]*32+q[1]];if(y&&y.f)o.push(y)}else for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){let y=at[r*32+c];if(y&&y.f)o.push(y)}}x.p=o}
let ci=new Set();
for(let x of fs){let d=x.p.slice(),w=new Set(),h=0;for(;d.length;){let u=d.pop();if(u==x){h=1;break}if(w.has(u))continue;w.add(u);for(let z of u.p)d.push(z)}if(h)ci.add(x)}
const cv=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))throw C;if(x.v===undefined){try{x.v=E(x.a)}catch(v){if(!e(v))throw v;x.v=v}if(x.v===null)x.v=0}if(e(x.v))throw x.v;return x.v};
const c0=(c,r)=>{try{return cv(c,r)}catch(v){if(e(v))return v;throw v}};
const rc=t=>t[0]=='g'?[t[1],t[2],t[3],t[4]]:t[0]=='r'?[t[1],t[2],t[1],t[2]]:null;
const co=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(c0(c,r));return o};
const nn=a=>{let o=[];for(let x of a){let q=rc(x);if(q){for(let v of co(q)){if(e(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(n(E(x)))}return o};
const lk=(v,l,t)=>{let z=-1;for(let i=0;i<l.length;i++){let x=l[i];if(!Y(x,v))continue;let o=O(x,v);if(t==0){if(o==0)return i}else if(t==1?o<=0:o>=0)z=i;else break}return z};
const wh=v=>Math.trunc(v);
const ok=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>{if(!ok(a,1,2))throw V;let t=s(E(a[0]));let m=a.length==2?wh(n(E(a[1]))):1;if(m<0)throw V;return l?t.slice(0,m):m==0?'':t.slice(-m)};
const pt=(a,k)=>{if(!ok(a,1,1))throw V;let m=Math.floor(n(E(a[0])));if(m<61||m>2958465)throw U;let t=new Date((m+P)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const ag=(a,k)=>{let x=nn(a);if(k==1&&!x.length)throw D;if(k<2){let s=0;for(let v of x)s+=v;return k?f(s/x.length):f(s)}return x.length?(k==2?Math.min(...x):Math.max(...x)):0};
const F={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let m=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))if(typeof v=='number')m++;continue}let v;try{v=E(x)}catch(z){if(e(z))continue;throw z}if(typeof v=='number')m++;else if(typeof v=='boolean'||typeof v=='string'&&M.test(v))m++}return m},
IF:a=>{if(!ok(a,2,3))throw V;return b(E(a[0]))?E(a[1]):a.length==3?E(a[2]):false},
VLOOKUP:a=>{if(!ok(a,3,4))throw V;let v=E(a[0]);if(v===null)throw A;let q=rc(a[1]);if(!q)throw V;let c=wh(n(E(a[2])));let p=a.length==4?b(E(a[3])):true;if(c<1)throw V;if(c>q[2]-q[0]+1)throw R;let k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw A;return cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ok(a,2,3))throw V;let q=rc(a[0]);if(!q)throw V;let r=wh(n(E(a[1])));let c=1;if(a.length==3)c=wh(n(E(a[2])));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)throw V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw R;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ok(a,2,3))throw V;let v=E(a[0]);if(v===null)throw A;let q=rc(a[1]);if(!q)throw V;let t=1;if(a.length==3)t=Math.sign(wh(n(E(a[2]))));if(q[1]!=q[3]&&q[0]!=q[2])throw A;let k=lk(v,co(q),t);if(k<0)throw A;return k+1},
CONCAT:a=>{let o='';for(let x of a){let q=rc(x);for(let v of q?co(q):[E(x)]){if(e(v))throw v;o+=s(v)}}return o},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{if(!ok(a,1,1))throw V;return s(E(a[0])).length},
DATE:a=>{if(!ok(a,3,3))throw V;let p=[];for(let x of a)p.push(wh(n(E(x))));let[y,m,d]=p;if(y<1900||y>9999)throw U;let o=y*12+m-1,z=Math.floor(o/12),t=new Date(0);t.setUTCFullYear(z,o-z*12,1);let w=(Number.isFinite(t.getTime())?Math.floor(t.getTime()/864e5):NaN)+d-1-P;if(!Number.isFinite(w)||w<61||w>2958465)throw U;return w},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function E(t){switch(t[0]){
case'n':return t[1];
case'r':return cv(t[1],t[2]);
case'g':throw V;
case'm':throw N;
case'u':{let v=E(t[2]);if(t[1]=='+')return v;let x=n(v);return x==0?0:-x}
case'p':return n(E(t[1]))/100;
case'f':{if(!Object.hasOwn(F,t[1]))throw N;return F[t[1]](t[2])}
case'b':return B(t[1],E(t[2]),E(t[3]))}}
function B(o,a,b){if(o=='&')return s(a)+s(b);
if('+-*/^'.includes(o)){let x=n(a),y=n(b);
if(o=='/'){if(y==0)throw D;return f(x/y)}
if(o=='^'){if(x==0){if(y==0)throw U;if(y<0)throw D;return 0}let p=Math.pow(x,y);if(Number.isNaN(p))throw U;return f(p)}
return f(o=='+'?x+y:o=='-'?x-y:x*y)}
let z=O(a,b);return o=='='?z==0:o=='<>'?z!=0:o[0]=='<'?(o[1]?z<=0:z<0):o[1]?z>=0:z>0}
return c0};
const w=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v==0?0:v);
const L=t=>{let cs=[];for(let l of t.split('\n')){if(!l)continue;let x=l.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(l.slice(0,x));if(x<0||!m)throw SyntaxError();cs.push({ref:m[0],c:m[1].charCodeAt(0)-64,r:+m[2],content:l.slice(x+1)})}let q=S(cs);return cs.filter(x=>x.content[0]=='=').map(x=>[x.ref,w(q(x.c,x.r))])};
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:J='/output'}=process.env;
for(let d of fs.readdirSync(I).sort()){let o=L(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')).map(([r,v])=>r+'\t'+v+'\n').join('');fs.mkdirSync(J+'/'+d,{recursive:true});fs.writeFileSync(J+'/'+d+'/values.txt',o)}
