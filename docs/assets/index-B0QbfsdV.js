const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./manual-Bg8Jgp8I.js","./gicon-CJIDznX-.js","./career-B9d_smcR.js","./players-CFO2HpRx.js","./offers-zM0o5LeD.js","./cutil-C_u1suxm.js","./career-CLVQYBDU.js","./info-BhLDtLOO.js","./practice-CA2LR4X5.js","./const-Bi5ZZ5T1.js","./ground-CBtxdQ8y.js","./ball3d-D4HbHeIm.js","./gesture-DxaYezlU.js","./ball-CzzQuWf5.js","./practice-CmwzyDSH.css","./matchview-F5zyCAtJ.js","./kits-DHljjCB4.js","./engine-DLQqVHqa.js","./team-D94gFnoS.js","./watch-8pa3OMA1.js","./msound-BzhpVuH-.js","./setup-BkINCVXT.js","./play-DjO0tjWq.js","./controls-Dfqv0A-q.js","./overlay-DBlrWYET.js","./tutorial-CI993E7J.js","./live-Brnu8wlu.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const G0="modulepreload",W0=function(n,t){return new URL(n,t).href},Sh={},Pt=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=l(e.map(h=>{if(h=W0(h,i),h in Sh)return;Sh[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(i)for(let g=a.length-1;g>=0;g--){const _=a[g];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":G0,u||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((g,_)=>{p.addEventListener("load",g),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},X0=()=>navigator.standalone===!0||"standalone"in navigator&&!!window.matchMedia?.("(display-mode: standalone), (display-mode: fullscreen)").matches;function Eo(){const n=innerWidth;let t=innerHeight;if(X0()&&t>n){const e=Math.max(screen.width,screen.height);e>t&&e-t<=80&&(t=e)}return{w:n,h:t}}let Za=innerHeight;function q0(){if(Za-innerHeight<=4)return!1;for(const n of["stage","ui"]){const t=document.getElementById(n);t&&(t.style.display="none",t.offsetHeight,t.style.display="")}return!0}function $0(){const n=()=>{Za=Math.max(Za,innerHeight),document.documentElement.style.setProperty("--app-h",Eo().h+"px")},t=()=>{(scrollX||scrollY)&&scrollTo(0,0),q0(),n()};return n(),addEventListener("resize",n),addEventListener("orientationchange",()=>{Za=0,setTimeout(n,250)}),addEventListener("focusout",e=>{e.target?.matches?.("input, textarea")&&(setTimeout(t,140),setTimeout(t,500))}),window.visualViewport?.addEventListener("resize",()=>{document.activeElement?.matches?.("input, textarea")||setTimeout(t,140)}),n}const Lc="160",Y0=0,bh=1,K0=2,sd=1,rd=2,Kn=3,Pi=0,Je=1,He=2,Ai=0,Ks=1,Xl=2,wh=3,Eh=4,j0=5,$i=100,Q0=101,Z0=102,Th=103,Ah=104,J0=200,tm=201,em=202,nm=203,ql=204,$l=205,im=206,sm=207,rm=208,am=209,om=210,lm=211,cm=212,hm=213,um=214,fm=0,dm=1,pm=2,so=3,mm=4,gm=5,_m=6,vm=7,ad=0,xm=1,ym=2,Li=0,Mm=1,Sm=2,bm=3,od=4,wm=5,Em=6,Lh="attached",Tm="detached",ld=300,ir=301,sr=302,Yl=303,Kl=304,To=306,ro=1e3,An=1001,jl=1002,Ne=1003,Rh=1004,Go=1005,an=1006,Am=1007,Hr=1008,Ri=1009,Lm=1010,Rm=1011,Rc=1012,cd=1013,Mi=1014,ii=1015,Vr=1016,hd=1017,ud=1018,ns=1020,Cm=1021,gn=1023,Pm=1024,Im=1025,is=1026,rr=1027,Dm=1028,fd=1029,Um=1030,dd=1031,pd=1033,Wo=33776,Xo=33777,qo=33778,$o=33779,Ch=35840,Ph=35841,Ih=35842,Dh=35843,md=36196,Uh=37492,Nh=37496,Oh=37808,Fh=37809,kh=37810,Bh=37811,zh=37812,Hh=37813,Vh=37814,Gh=37815,Wh=37816,Xh=37817,qh=37818,$h=37819,Yh=37820,Kh=37821,Yo=36492,jh=36494,Qh=36495,Nm=36283,Zh=36284,Jh=36285,tu=36286,ao=2300,oo=2301,Ko=2302,eu=2400,nu=2401,iu=2402,Om=2500,gb=0,_b=1,vb=2,gd=3e3,ss=3001,Fm=3200,km=3201,_d=0,Bm=1,on="",Ie="srgb",oi="srgb-linear",Cc="display-p3",Ao="display-p3-linear",lo="linear",he="srgb",co="rec709",ho="p3",ps=7680,su=519,zm=512,Hm=513,Vm=514,vd=515,Gm=516,Wm=517,Xm=518,qm=519,Ql=35044,ru="300 es",Zl=1035,si=2e3,uo=2001;class hr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let au=1234567;const Ir=Math.PI/180,ar=180/Math.PI;function _n(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function Pc(n,t){return(n%t+t)%t}function $m(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ym(n,t,e){return n!==t?(e-n)/(t-n):0}function Dr(n,t,e){return(1-e)*n+e*t}function Km(n,t,e,i){return Dr(n,t,1-Math.exp(-e*i))}function jm(n,t=1){return t-Math.abs(Pc(n,t*2)-t)}function Qm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Jm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function tg(n,t){return n+Math.random()*(t-n)}function eg(n){return n*(.5-Math.random())}function ng(n){n!==void 0&&(au=n);let t=au+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ig(n){return n*Ir}function sg(n){return n*ar}function Jl(n){return(n&n-1)===0&&n!==0}function rg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ag(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const xb={DEG2RAD:Ir,RAD2DEG:ar,generateUUID:_n,clamp:De,euclideanModulo:Pc,mapLinear:$m,inverseLerp:Ym,lerp:Dr,damp:Km,pingpong:jm,smoothstep:Qm,smootherstep:Zm,randInt:Jm,randFloat:tg,randFloatSpread:eg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:Jl,ceilPowerOfTwo:rg,floorPowerOfTwo:fo,setQuaternionFromProperEuler:ag,normalize:ee,denormalize:Nn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,s,r,a,o,c,l){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],y=s[1],v=s[4],S=s[7],A=s[2],M=s[5],T=s[8];return r[0]=a*_+o*y+c*A,r[3]=a*m+o*v+c*M,r[6]=a*d+o*S+c*T,r[1]=l*_+h*y+u*A,r[4]=l*m+h*v+u*M,r[7]=l*d+h*S+u*T,r[2]=f*_+p*y+g*A,r[5]=f*m+p*v+g*M,r[8]=f*d+p*S+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new Xt;function xd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function og(){const n=Gr("canvas");return n.style.display="block",n}const ou={};function Ur(n){n in ou||(ou[n]=!0,console.warn(n))}const lu=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cu=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),aa={[oi]:{transfer:lo,primaries:co,toReference:n=>n,fromReference:n=>n},[Ie]:{transfer:he,primaries:co,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ao]:{transfer:lo,primaries:ho,toReference:n=>n.applyMatrix3(cu),fromReference:n=>n.applyMatrix3(lu)},[Cc]:{transfer:he,primaries:ho,toReference:n=>n.convertSRGBToLinear().applyMatrix3(cu),fromReference:n=>n.applyMatrix3(lu).convertLinearToSRGB()}},lg=new Set([oi,Ao]),ie={enabled:!0,_workingColorSpace:oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!lg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=aa[t].toReference,s=aa[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return aa[n].primaries},getTransfer:function(n){return n===on?lo:aa[n].transfer}};function js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ms;class yd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=Gr("canvas")),ms.width=t.width,ms.height=t.height;const i=ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=js(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(js(e[i]/255)*255):e[i]=js(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cg=0;class Md{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=_n(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zo(s[a].image)):r.push(Zo(s[a]))}else r=Zo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Zo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hg=0;class Ge extends hr{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,i=An,s=An,r=an,a=Hr,o=gn,c=Ri,l=Ge.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=_n(),this.name="",this.source=new Md(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ss?Ie:on),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ro:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ro:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ie?ss:gd}set encoding(t){Ur("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ss?Ie:on}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=ld;Ge.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,i=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,S=(p+1)/2,A=(d+1)/2,M=(h+f)/4,T=(u+_)/4,C=(g+m)/4;return v>S&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=T/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=C/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ug extends hr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(Ur("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ss?Ie:on),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ge(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Md(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends ug{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Sd extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fg extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class be{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-o;const d=c*f+l*p+h*g+u*_,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const A=Math.sqrt(v),M=Math.atan2(A,d*y);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A}const S=o*y;if(c=c*m+f*S,l=l*m+p*S,h=h*m+g*S,u=u*m+_*S,m===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-o*p,t[e+2]=l*g+h*p+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jo=new I,hu=new be;class li{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),la.subVectors(this.max,_r),gs.subVectors(t.a,_r),_s.subVectors(t.b,_r),vs.subVectors(t.c,_r),hi.subVectors(_s,gs),ui.subVectors(vs,_s),Fi.subVectors(gs,vs);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Fi.z,Fi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Fi.z,0,-Fi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Fi.y,Fi.x,0];return!tl(e,gs,_s,vs,la)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,gs,_s,vs,la))?!1:(ca.crossVectors(hi,ui),e=[ca.x,ca.y,ca.z],tl(e,gs,_s,vs,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vn=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,oa=new li,gs=new I,_s=new I,vs=new I,hi=new I,ui=new I,Fi=new I,_r=new I,la=new I,ca=new I,ki=new I;function tl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ki.fromArray(n,r);const o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=t.dot(ki),l=e.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const dg=new li,vr=new I,el=new I;class Ln{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):dg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(el)),this.expandByPoint(vr.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new I,nl=new I,ha=new I,fi=new I,il=new I,ua=new I,sl=new I;class Qr{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nl.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(nl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=fi.dot(this.direction),c=-fi.dot(ha),l=fi.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nl).addScaledVector(ha,f),p}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,i,s,r){il.subVectors(e,t),ua.subVectors(i,t),sl.crossVectors(il,ua);let a=this.direction.dot(sl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,t);const c=o*this.direction.dot(ua.crossVectors(fi,ua));if(c<0)return null;const l=o*this.direction.dot(il.cross(fi));if(l<0||c+l>a)return null;const h=-o*fi.dot(sl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,i,s,r,a,o,c,l,h,u,f,p,g,_,m){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,p,g,_,m)}set(t,e,i,s,r,a,o,c,l,h,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,i){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),di.crossVectors(i,nn),di.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),di.crossVectors(i,nn)),di.normalize(),fa.crossVectors(nn,di),s[0]=di.x,s[4]=fa.x,s[8]=nn.x,s[1]=di.y,s[5]=fa.y,s[9]=nn.y,s[2]=di.z,s[6]=fa.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],y=i[3],v=i[7],S=i[11],A=i[15],M=s[0],T=s[4],C=s[8],x=s[12],b=s[1],U=s[5],F=s[9],D=s[13],E=s[2],P=s[6],N=s[10],k=s[14],W=s[3],G=s[7],X=s[11],$=s[15];return r[0]=a*M+o*b+c*E+l*W,r[4]=a*T+o*U+c*P+l*G,r[8]=a*C+o*F+c*N+l*X,r[12]=a*x+o*D+c*k+l*$,r[1]=h*M+u*b+f*E+p*W,r[5]=h*T+u*U+f*P+p*G,r[9]=h*C+u*F+f*N+p*X,r[13]=h*x+u*D+f*k+p*$,r[2]=g*M+_*b+m*E+d*W,r[6]=g*T+_*U+m*P+d*G,r[10]=g*C+_*F+m*N+d*X,r[14]=g*x+_*D+m*k+d*$,r[3]=y*M+v*b+S*E+A*W,r[7]=y*T+v*U+S*P+A*G,r[11]=y*C+v*F+S*N+A*X,r[15]=y*x+v*D+S*k+A*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*p-i*c*p)+_*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+i*a*p+r*o*h-i*l*h)+d*(-s*o*h-e*c*u+e*o*f+s*a*u-i*a*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],y=u*m*l-_*f*l+_*c*p-o*m*p-u*c*d+o*f*d,v=g*f*l-h*m*l-g*c*p+a*m*p+h*c*d-a*f*d,S=h*_*l-g*u*l+g*o*p-a*_*p-h*o*d+a*u*d,A=g*u*c-h*_*c-g*o*f+a*_*f+h*o*m-a*u*m,M=e*y+i*v+s*S+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return t[0]=y*T,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*T,t[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*d+i*c*d)*T,t[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*p-i*c*p)*T,t[4]=v*T,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*T,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*T,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*p+e*c*p)*T,t[8]=S*T,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*T,t[10]=(a*_*r-g*o*r+g*i*l-e*_*l-a*i*d+e*o*d)*T,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*p-e*o*p)*T,t[12]=A*T,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*T,t[14]=(g*o*s-a*_*s-g*i*c+e*_*c+a*i*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*f+e*o*f)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,_=a*h,m=a*u,d=o*u,y=c*l,v=c*h,S=c*u,A=i.x,M=i.y,T=i.z;return s[0]=(1-(_+d))*A,s[1]=(p+S)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(f+d))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*T,s[9]=(m-y)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=xs.set(s[0],s[1],s[2]).length();const a=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);const l=1/r,h=1/a,u=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=si){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let p,g;if(o===si)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===uo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=si){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*l,p=(i+s)*h;let g,_;if(o===si)g=(a+r)*u,_=-2*u;else if(o===uo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xs=new I,yn=new $t,pg=new I(0,0,0),mg=new I(1,1,1),di=new I,fa=new I,nn=new I,uu=new $t,fu=new be;class Lo{constructor(t=0,e=0,i=0,s=Lo.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lo.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gg=0;const du=new I,ys=new be,Wn=new $t,da=new I,xr=new I,_g=new I,vg=new be,pu=new I(1,0,0),mu=new I(0,1,0),gu=new I(0,0,1),xg={type:"added"},yg={type:"removed"};class _e extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new I,e=new Lo,i=new be,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(xr,da,this.up):Wn.lookAt(da,xr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(Wn),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(xg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yg)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}_e.DEFAULT_UP=new I(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new I,Xn=new I,rl=new I,qn=new I,Ms=new I,Ss=new I,_u=new I,al=new I,ol=new I,ll=new I;let pa=!1;class pn{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mn.subVectors(s,e),Xn.subVectors(i,e),rl.subVectors(t,e);const a=Mn.dot(Mn),o=Mn.dot(Xn),c=Mn.dot(rl),l=Xn.dot(Xn),h=Xn.dot(rl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getUV(t,e,i,s,r,a,o,c){return pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pa=!0),this.getInterpolation(t,e,i,s,r,a,o,c)}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static isFrontFacing(t,e,i,s){return Mn.subVectors(i,e),Xn.subVectors(t,e),Mn.cross(Xn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Mn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return pa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pa=!0),pn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ms.subVectors(s,i),Ss.subVectors(r,i),al.subVectors(t,i);const c=Ms.dot(al),l=Ss.dot(al);if(c<=0&&l<=0)return e.copy(i);ol.subVectors(t,s);const h=Ms.dot(ol),u=Ss.dot(ol);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Ms,a);ll.subVectors(t,r);const p=Ms.dot(ll),g=Ss.dot(ll);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Ss,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return _u.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(_u,o);const d=1/(m+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ht{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Pc(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=cl(a,r,t+1/3),this.g=cl(a,r,t),this.b=cl(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const i=bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ie.fromWorkingColorSpace(ke.copy(this),t),Math.round(De(ke.r*255,0,255))*65536+Math.round(De(ke.g*255,0,255))*256+Math.round(De(ke.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(ke.copy(this),e);const i=ke.r,s=ke.g,r=ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ie){ie.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,i=ke.g,s=ke.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(ma);const i=Dr(pi.h,ma.h,e),s=Dr(pi.s,ma.s,e),r=Dr(pi.l,ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Ht;Ht.NAMES=bd;let Mg=0;class Ui extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=Ks,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=$l,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ql&&(i.blendSrc=this.blendSrc),this.blendDst!==$l&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==so&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Sn extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new I,ga=new ut;class ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ql,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ql&&(t.usage=this.usage),t}}class Dc extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class wd extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Sg=0;const hn=new $t,hl=new _e,bs=new I,sn=new li,yr=new li,Ce=new I;class Ue extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?wd:Dc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return hl.lookAt(t),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(sn.min,yr.min),sn.expandByPoint(Ce),Ce.addVectors(sn.max,yr.max),sn.expandByPoint(Ce)):(sn.expandByPoint(yr.min),sn.expandByPoint(yr.max))}sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ce.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(t,l),Ce.add(bs)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*o),4));const c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<o;b++)l[b]=new I,h[b]=new I;const u=new I,f=new I,p=new I,g=new ut,_=new ut,m=new ut,d=new I,y=new I;function v(b,U,F){u.fromArray(s,b*3),f.fromArray(s,U*3),p.fromArray(s,F*3),g.fromArray(a,b*2),_.fromArray(a,U*2),m.fromArray(a,F*2),f.sub(u),p.sub(u),_.sub(g),m.sub(g);const D=1/(_.x*m.y-m.x*_.y);isFinite(D)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(D),y.copy(p).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(D),l[b].add(d),l[U].add(d),l[F].add(d),h[b].add(y),h[U].add(y),h[F].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let b=0,U=S.length;b<U;++b){const F=S[b],D=F.start,E=F.count;for(let P=D,N=D+E;P<N;P+=3)v(i[P+0],i[P+1],i[P+2])}const A=new I,M=new I,T=new I,C=new I;function x(b){T.fromArray(r,b*3),C.copy(T);const U=l[b];A.copy(U),A.sub(T.multiplyScalar(T.dot(U))).normalize(),M.crossVectors(C,U);const D=M.dot(h[b])<0?-1:1;c[b*4]=A.x,c[b*4+1]=A.y,c[b*4+2]=A.z,c[b*4+3]=D}for(let b=0,U=S.length;b<U;++b){const F=S[b],D=F.start,E=F.count;for(let P=D,N=D+E;P<N;P+=3)x(i[P+0]),x(i[P+1]),x(i[P+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vu=new $t,Bi=new Qr,_a=new Ln,xu=new I,ws=new I,Es=new I,Ts=new I,ul=new I,va=new I,xa=new ut,ya=new ut,Ma=new ut,yu=new I,Mu=new I,Su=new I,Sa=new I,ba=new I;class le extends _e{constructor(t=new Ue,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ul.fromBufferAttribute(u,t),a?va.addScaledVector(ul,h):va.addScaledVector(ul.sub(e),h))}e.add(va)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(_a.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(_a,xu)===null||Bi.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(vu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(vu),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,A=v;S<A;S+=3){const M=o.getX(S),T=o.getX(S+1),C=o.getX(S+2);s=wa(this,d,t,i,l,h,u,M,T,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const y=o.getX(m),v=o.getX(m+1),S=o.getX(m+2);s=wa(this,a,t,i,l,h,u,y,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,A=v;S<A;S+=3){const M=S,T=S+1,C=S+2;s=wa(this,d,t,i,l,h,u,M,T,C),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const y=m,v=m+1,S=m+2;s=wa(this,a,t,i,l,h,u,y,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function bg(n,t,e,i,s,r,a,o){let c;if(t.side===Je?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Pi,o),c===null)return null;ba.copy(o),ba.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:n}}function wa(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,ws),n.getVertexPosition(c,Es),n.getVertexPosition(l,Ts);const h=bg(n,t,e,i,ws,Es,Ts,Sa);if(h){s&&(xa.fromBufferAttribute(s,o),ya.fromBufferAttribute(s,c),Ma.fromBufferAttribute(s,l),h.uv=pn.getInterpolation(Sa,ws,Es,Ts,xa,ya,Ma,new ut)),r&&(xa.fromBufferAttribute(r,o),ya.fromBufferAttribute(r,c),Ma.fromBufferAttribute(r,l),h.uv1=pn.getInterpolation(Sa,ws,Es,Ts,xa,ya,Ma,new ut),h.uv2=h.uv1),a&&(yu.fromBufferAttribute(a,o),Mu.fromBufferAttribute(a,c),Su.fromBufferAttribute(a,l),h.normal=pn.getInterpolation(Sa,ws,Es,Ts,yu,Mu,Su,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};pn.getNormal(ws,Es,Ts,u.normal),h.face=u}return h}class Zr extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,d,y,v,S,A,M,T,C,x){const b=S/T,U=A/C,F=S/2,D=A/2,E=M/2,P=T+1,N=C+1;let k=0,W=0;const G=new I;for(let X=0;X<N;X++){const $=X*U-D;for(let rt=0;rt<P;rt++){const z=rt*b-F;G[_]=z*y,G[m]=$*v,G[d]=E,l.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[d]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(rt/T),u.push(1-X/C),k+=1}}for(let X=0;X<C;X++)for(let $=0;$<T;$++){const rt=f+$+P*X,z=f+$+P*(X+1),j=f+($+1)+P*(X+1),J=f+($+1)+P*X;c.push(rt,z,J),c.push(z,j,J),W+=6}o.addGroup(p,W,x),p+=W,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function or(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){const t={};for(let e=0;e<n.length;e++){const i=or(n[e]);for(const s in i)t[s]=i[s]}return t}function wg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ed(n){return n.getRenderTarget()===null?n.outputColorSpace:ie.workingColorSpace}const Eg={clone:or,merge:Ye};var Tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fs extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tg,this.fragmentShader=Ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Td extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Ve extends Td{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const As=-90,Ls=1;class Lg extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ve(As,Ls,t,e);s.layers=this.layers,this.add(s);const r=new Ve(As,Ls,t,e);r.layers=this.layers,this.add(r);const a=new Ve(As,Ls,t,e);a.layers=this.layers,this.add(a);const o=new Ve(As,Ls,t,e);o.layers=this.layers,this.add(o);const c=new Ve(As,Ls,t,e);c.layers=this.layers,this.add(c);const l=new Ve(As,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ad extends Ge{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ir,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rg extends us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Ur("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ss?Ie:on),this.texture=new Ad(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zr(5,5,5),r=new fs({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Ai});r.uniforms.tEquirect.value=e;const a=new le(s,r),o=e.minFilter;return e.minFilter===Hr&&(e.minFilter=an),new Lg(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const fl=new I,Cg=new I,Pg=new Xt;class Wi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=fl.subVectors(i,e).cross(Cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Pg.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Ln,Ea=new I;class Uc{constructor(t=new Wi,e=new Wi,i=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],y=s[13],v=s[14],S=s[15];if(i[0].setComponents(c-r,f-l,m-p,S-d).normalize(),i[1].setComponents(c+r,f+l,m+p,S+d).normalize(),i[2].setComponents(c+a,f+h,m+g,S+y).normalize(),i[3].setComponents(c-a,f-h,m-g,S-y).normalize(),i[4].setComponents(c-o,f-u,m-_,S-v).normalize(),e===si)i[5].setComponents(c+o,f+u,m+_,S+v).normalize();else if(e===uo)i[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ld(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ig(n,t){const e=t.isWebGL2,i=new WeakMap;function s(l,h){const u=l.array,f=l.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=n.SHORT;else if(u instanceof Uint32Array)_=n.UNSIGNED_INT;else if(u instanceof Int32Array)_=n.INT;else if(u instanceof Int8Array)_=n.BYTE;else if(u instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){const f=h.array,p=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,l),p.count===-1&&g.length===0&&n.bufferSubData(u,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){const d=g[_];e?n.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}class En extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const y=d*f-a;for(let v=0;v<l;v++){const S=v*u-r;g.push(S,-y,0),_.push(0,0,1),m.push(v/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){const v=y+l*d,S=y+l*(d+1),A=y+1+l*(d+1),M=y+1+l*d;p.push(v,S,M),p.push(S,A,M)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.widthSegments,t.heightSegments)}}var Dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$g=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,n1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,i1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,s1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,u1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,M1=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,S1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,T1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,D1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,G1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,K1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,__=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,B_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,z_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,H_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Q_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,J_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,iv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,hv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zt={alphahash_fragment:Dg,alphahash_pars_fragment:Ug,alphamap_fragment:Ng,alphamap_pars_fragment:Og,alphatest_fragment:Fg,alphatest_pars_fragment:kg,aomap_fragment:Bg,aomap_pars_fragment:zg,batching_pars_vertex:Hg,batching_vertex:Vg,begin_vertex:Gg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:Kg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:t1,color_vertex:e1,common:n1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:a1,emissivemap_fragment:o1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:h1,envmap_fragment:u1,envmap_common_pars_fragment:f1,envmap_pars_fragment:d1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:T1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:_1,fog_fragment:v1,fog_pars_fragment:x1,gradientmap_pars_fragment:y1,lightmap_fragment:M1,lightmap_pars_fragment:S1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:w1,lights_pars_begin:E1,lights_toon_fragment:A1,lights_toon_pars_fragment:L1,lights_phong_fragment:R1,lights_phong_pars_fragment:C1,lights_physical_fragment:P1,lights_physical_pars_fragment:I1,lights_fragment_begin:D1,lights_fragment_maps:U1,lights_fragment_end:N1,logdepthbuf_fragment:O1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:k1,logdepthbuf_vertex:B1,map_fragment:z1,map_pars_fragment:H1,map_particle_fragment:V1,map_particle_pars_fragment:G1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphcolor_vertex:q1,morphnormal_vertex:$1,morphtarget_pars_vertex:Y1,morphtarget_vertex:K1,normal_fragment_begin:j1,normal_fragment_maps:Q1,normal_pars_fragment:Z1,normal_pars_vertex:J1,normal_vertex:t_,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:a_,packing:o_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:__,skinbase_vertex:v_,skinning_pars_vertex:x_,skinning_vertex:y_,skinnormal_vertex:M_,specularmap_fragment:S_,specularmap_pars_fragment:b_,tonemapping_fragment:w_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:A_,uv_pars_fragment:L_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:P_,background_vert:I_,background_frag:D_,backgroundCube_vert:U_,backgroundCube_frag:N_,cube_vert:O_,cube_frag:F_,depth_vert:k_,depth_frag:B_,distanceRGBA_vert:z_,distanceRGBA_frag:H_,equirect_vert:V_,equirect_frag:G_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:q_,meshbasic_frag:$_,meshlambert_vert:Y_,meshlambert_frag:K_,meshmatcap_vert:j_,meshmatcap_frag:Q_,meshnormal_vert:Z_,meshnormal_frag:J_,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:av,points_frag:ov,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},ot={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Un={basic:{uniforms:Ye([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ye([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ye([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ye([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ye([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ye([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ye([ot.points,ot.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ye([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ye([ot.common,ot.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ye([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ye([ot.sprite,ot.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ye([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ye([ot.lights,ot.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Un.physical={uniforms:Ye([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Ta={r:0,b:0,g:0};function fv(n,t,e,i,s,r,a){const o=new Ht(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(m,d){let y=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?_(o,c):v&&v.isColor&&(_(v,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===To)?(h===void 0&&(h=new le(new Zr(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:or(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ie.getTransfer(v.colorSpace)!==he,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new En(2,2),new fs({name:"BackgroundMaterial",uniforms:or(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,d){m.getRGB(Ta,Ed(n)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),c=d,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(o,c)},render:g}}function dv(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=m(null);let l=c,h=!1;function u(E,P,N,k,W){let G=!1;if(a){const X=_(k,N,P);l!==X&&(l=X,p(l.object)),G=d(E,k,N,W),G&&y(E,k,N,W)}else{const X=P.wireframe===!0;(l.geometry!==k.id||l.program!==N.id||l.wireframe!==X)&&(l.geometry=k.id,l.program=N.id,l.wireframe=X,G=!0)}W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,C(E,P,N,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(E){return i.isWebGL2?n.bindVertexArray(E):r.bindVertexArrayOES(E)}function g(E){return i.isWebGL2?n.deleteVertexArray(E):r.deleteVertexArrayOES(E)}function _(E,P,N){const k=N.wireframe===!0;let W=o[E.id];W===void 0&&(W={},o[E.id]=W);let G=W[P.id];G===void 0&&(G={},W[P.id]=G);let X=G[k];return X===void 0&&(X=m(f()),G[k]=X),X}function m(E){const P=[],N=[],k=[];for(let W=0;W<s;W++)P[W]=0,N[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:k,object:E,attributes:{},index:null}}function d(E,P,N,k){const W=l.attributes,G=P.attributes;let X=0;const $=N.getAttributes();for(const rt in $)if($[rt].location>=0){const j=W[rt];let J=G[rt];if(J===void 0&&(rt==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),rt==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),j===void 0||j.attribute!==J||J&&j.data!==J.data)return!0;X++}return l.attributesNum!==X||l.index!==k}function y(E,P,N,k){const W={},G=P.attributes;let X=0;const $=N.getAttributes();for(const rt in $)if($[rt].location>=0){let j=G[rt];j===void 0&&(rt==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),rt==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));const J={};J.attribute=j,j&&j.data&&(J.data=j.data),W[rt]=J,X++}l.attributes=W,l.attributesNum=X,l.index=k}function v(){const E=l.newAttributes;for(let P=0,N=E.length;P<N;P++)E[P]=0}function S(E){A(E,0)}function A(E,P){const N=l.newAttributes,k=l.enabledAttributes,W=l.attributeDivisors;N[E]=1,k[E]===0&&(n.enableVertexAttribArray(E),k[E]=1),W[E]!==P&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](E,P),W[E]=P)}function M(){const E=l.newAttributes,P=l.enabledAttributes;for(let N=0,k=P.length;N<k;N++)P[N]!==E[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function T(E,P,N,k,W,G,X){X===!0?n.vertexAttribIPointer(E,P,N,W,G):n.vertexAttribPointer(E,P,N,k,W,G)}function C(E,P,N,k){if(i.isWebGL2===!1&&(E.isInstancedMesh||k.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const W=k.attributes,G=N.getAttributes(),X=P.defaultAttributeValues;for(const $ in G){const rt=G[$];if(rt.location>=0){let z=W[$];if(z===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),z!==void 0){const j=z.normalized,J=z.itemSize,Q=e.get(z);if(Q===void 0)continue;const tt=Q.buffer,xt=Q.type,yt=Q.bytesPerElement,gt=i.isWebGL2===!0&&(xt===n.INT||xt===n.UNSIGNED_INT||z.gpuType===cd);if(z.isInterleavedBufferAttribute){const Dt=z.data,V=Dt.stride,Jt=z.offset;if(Dt.isInstancedInterleavedBuffer){for(let _t=0;_t<rt.locationSize;_t++)A(rt.location+_t,Dt.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let _t=0;_t<rt.locationSize;_t++)S(rt.location+_t);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let _t=0;_t<rt.locationSize;_t++)T(rt.location+_t,J/rt.locationSize,xt,j,V*yt,(Jt+J/rt.locationSize*_t)*yt,gt)}else{if(z.isInstancedBufferAttribute){for(let Dt=0;Dt<rt.locationSize;Dt++)A(rt.location+Dt,z.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Dt=0;Dt<rt.locationSize;Dt++)S(rt.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Dt=0;Dt<rt.locationSize;Dt++)T(rt.location+Dt,J/rt.locationSize,xt,j,J*yt,J/rt.locationSize*Dt*yt,gt)}}else if(X!==void 0){const j=X[$];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(rt.location,j);break;case 3:n.vertexAttrib3fv(rt.location,j);break;case 4:n.vertexAttrib4fv(rt.location,j);break;default:n.vertexAttrib1fv(rt.location,j)}}}}M()}function x(){F();for(const E in o){const P=o[E];for(const N in P){const k=P[N];for(const W in k)g(k[W].object),delete k[W];delete P[N]}delete o[E]}}function b(E){if(o[E.id]===void 0)return;const P=o[E.id];for(const N in P){const k=P[N];for(const W in k)g(k[W].object),delete k[W];delete P[N]}delete o[E.id]}function U(E){for(const P in o){const N=o[P];if(N[E.id]===void 0)continue;const k=N[E.id];for(const W in k)g(k[W].object),delete k[W];delete N[E.id]}}function F(){D(),h=!0,l!==c&&(l=c,p(l.object))}function D(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:F,resetDefaultState:D,dispose:x,releaseStatesOfGeometry:b,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:S,disableUnusedAttributes:M}}function pv(n,t,e,i){const s=i.isWebGL2;let r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function mv(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,S=a||t.has("OES_texture_float"),A=v&&S,M=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:A,maxSamples:M}}function gv(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Wi,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:i,v=y*4;let S=d.clippingState||null;c.value=S,S=h(g,f,v,p);for(let A=0;A!==v;++A)S[A]=e[A];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,S=p;v!==_;++v,S+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function _v(n){let t=new WeakMap;function e(a,o){return o===Yl?a.mapping=ir:o===Kl&&(a.mapping=sr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Yl||o===Kl)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Rg(c.height/2);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Rd extends Td{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gs=4,bu=[.125,.215,.35,.446,.526,.582],Yi=20,dl=new Rd,wu=new Ht;let pl=null,ml=0,gl=0;const Xi=(1+Math.sqrt(5))/2,Rs=1/Xi,Eu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Xi,Rs),new I(0,Xi,-Rs),new I(Rs,0,Xi),new I(-Rs,0,Xi),new I(Xi,Rs,0),new I(-Xi,Rs,0)];class tc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pl,ml,gl),t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:Vr,format:gn,colorSpace:oi,depthBuffer:!1},s=Tu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=xv(r,t,e)}return s}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,dl)}_sceneToCubeUV(t,e,i,s){const o=new Ve(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(wu),h.toneMapping=Li,h.autoClear=!1;const p=new Sn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new le(new Zr,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(wu),_=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):y===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const v=this._cubeSize;Aa(s,y*v,d>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Aa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,dl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Eu[(s-1)%Eu.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new le(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const d=[];let y=0;for(let T=0;T<Yi;++T){const C=T/_,x=Math.exp(-C*C/2);d.push(x),T===0?y+=x:T<m&&(y+=2*x)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const S=this._sizeLods[s],A=3*S*(s>v-Gs?s-v+Gs:0),M=4*(this._cubeSize-S);Aa(e,A,M,3*S,2*S),c.setRenderTarget(e),c.render(u,dl)}}function vv(n){const t=[],e=[],i=[];let s=n;const r=n-Gs+1+bu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Gs?c=bu[a-n+Gs-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,y=new Float32Array(_*g*p),v=new Float32Array(m*g*p),S=new Float32Array(d*g*p);for(let M=0;M<p;M++){const T=M%3*2/3-1,C=M>2?0:-1,x=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(x,_*g*M),v.set(f,m*g*M);const b=[M,M,M,M,M,M];S.set(b,d*g*M)}const A=new Ue;A.setAttribute("position",new ln(y,_)),A.setAttribute("uv",new ln(v,m)),A.setAttribute("faceIndex",new ln(S,d)),t.push(A),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Tu(n,t,e){const i=new us(n,t,e);return i.texture.mapping=To,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Aa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function xv(n,t,e){const i=new Float32Array(Yi),s=new I(0,1,0);return new fs({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Au(){return new fs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Lu(){return new fs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Nc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Yl||c===Kl,h=c===ir||c===sr;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new tc(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new tc(n));const f=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Mv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sv(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let v=0,S=y.length;v<S;v+=3){const A=y[v+0],M=y[v+1],T=y[v+2];f.push(A,M,M,T,T,A)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,S=y.length/3-1;v<S;v+=3){const A=v+0,M=v+1,T=v+2;f.push(A,M,M,T,T,A)}}else return;const m=new(xd(f)?wd:Dc)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function bv(n,t,e,i){const s=i.isWebGL2;let r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,g){n.drawElements(r,g,o,p*c),e.update(g,r,1)}function u(p,g,_){if(_===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,o,p*c,_),e.update(g,r,_)}function f(p,g,_){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<_;d++)this.render(p[d]/c,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,_);let d=0;for(let y=0;y<_;y++)d+=g[y];e.update(d,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function wv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ev(n,t){return n[0]-t[0]}function Tv(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Av(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,a=new se,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){const f=l.morphTargetInfluences;if(t.isWebGL2===!0){const p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0;let _=r.get(h);if(_===void 0||_.count!==g){let E=function(){F.dispose(),r.delete(h),h.removeEventListener("dispose",E)};_!==void 0&&_.texture.dispose();const y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],T=h.morphAttributes.color||[];let C=0;y===!0&&(C=1),v===!0&&(C=2),S===!0&&(C=3);let x=h.attributes.position.count*C,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const U=new Float32Array(x*b*4*g),F=new Sd(U,x,b,g);F.type=ii,F.needsUpdate=!0;const D=C*4;for(let P=0;P<g;P++){const N=A[P],k=M[P],W=T[P],G=x*b*4*P;for(let X=0;X<N.count;X++){const $=X*D;y===!0&&(a.fromBufferAttribute(N,X),U[G+$+0]=a.x,U[G+$+1]=a.y,U[G+$+2]=a.z,U[G+$+3]=0),v===!0&&(a.fromBufferAttribute(k,X),U[G+$+4]=a.x,U[G+$+5]=a.y,U[G+$+6]=a.z,U[G+$+7]=0),S===!0&&(a.fromBufferAttribute(W,X),U[G+$+8]=a.x,U[G+$+9]=a.y,U[G+$+10]=a.z,U[G+$+11]=W.itemSize===4?a.w:1)}}_={count:g,texture:F,size:new ut(x,b)},r.set(h,_),h.addEventListener("dispose",E)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];const d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",d),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{const p=f===void 0?0:f.length;let g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let v=0;v<p;v++)g[v]=[v,0];i[h.id]=g}for(let v=0;v<p;v++){const S=g[v];S[0]=v,S[1]=f[v]}g.sort(Tv);for(let v=0;v<8;v++)v<p&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Ev);const _=h.morphAttributes.position,m=h.morphAttributes.normal;let d=0;for(let v=0;v<8;v++){const S=o[v],A=S[0],M=S[1];A!==Number.MAX_SAFE_INTEGER&&M?(_&&h.getAttribute("morphTarget"+v)!==_[A]&&h.setAttribute("morphTarget"+v,_[A]),m&&h.getAttribute("morphNormal"+v)!==m[A]&&h.setAttribute("morphNormal"+v,m[A]),s[v]=M,d+=M):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}const y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function Lv(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Cd extends Ge{constructor(t,e,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:is,h!==is&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===is&&(i=Mi),i===void 0&&h===rr&&(i=ns),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ne,this.minFilter=c!==void 0?c:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Pd=new Ge,Id=new Cd(1,1);Id.compareFunction=vd;const Dd=new Sd,Ud=new fg,Nd=new Ad,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Du=new Float32Array(4);function ur(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Te(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ae(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ro(n,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2fv(this.addr,t),Ae(e,t)}}function Pv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;n.uniform3fv(this.addr,t),Ae(e,t)}}function Iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4fv(this.addr,t),Ae(e,t)}}function Dv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;Du.set(i),n.uniformMatrix2fv(this.addr,!1,Du),Ae(e,i)}}function Uv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;Iu.set(i),n.uniformMatrix3fv(this.addr,!1,Iu),Ae(e,i)}}function Nv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;Pu.set(i),n.uniformMatrix4fv(this.addr,!1,Pu),Ae(e,i)}}function Ov(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2iv(this.addr,t),Ae(e,t)}}function kv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3iv(this.addr,t),Ae(e,t)}}function Bv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4iv(this.addr,t),Ae(e,t)}}function zv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2uiv(this.addr,t),Ae(e,t)}}function Vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3uiv(this.addr,t),Ae(e,t)}}function Gv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4uiv(this.addr,t),Ae(e,t)}}function Wv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Id:Pd;e.setTexture2D(t||r,s)}function Xv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ud,s)}function qv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Nd,s)}function $v(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dd,s)}function Yv(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return Ov;case 35667:case 35671:return Fv;case 35668:case 35672:return kv;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return Hv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return $v}}function Kv(n,t){n.uniform1fv(this.addr,t)}function jv(n,t){const e=ur(t,this.size,2);n.uniform2fv(this.addr,e)}function Qv(n,t){const e=ur(t,this.size,3);n.uniform3fv(this.addr,e)}function Zv(n,t){const e=ur(t,this.size,4);n.uniform4fv(this.addr,e)}function Jv(n,t){const e=ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tx(n,t){const e=ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ex(n,t){const e=ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nx(n,t){n.uniform1iv(this.addr,t)}function ix(n,t){n.uniform2iv(this.addr,t)}function sx(n,t){n.uniform3iv(this.addr,t)}function rx(n,t){n.uniform4iv(this.addr,t)}function ax(n,t){n.uniform1uiv(this.addr,t)}function ox(n,t){n.uniform2uiv(this.addr,t)}function lx(n,t){n.uniform3uiv(this.addr,t)}function cx(n,t){n.uniform4uiv(this.addr,t)}function hx(n,t,e){const i=this.cache,s=t.length,r=Ro(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pd,r[a])}function ux(n,t,e){const i=this.cache,s=t.length,r=Ro(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ud,r[a])}function fx(n,t,e){const i=this.cache,s=t.length,r=Ro(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nd,r[a])}function dx(n,t,e){const i=this.cache,s=t.length,r=Ro(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dd,r[a])}function px(n){switch(n){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return Zv;case 35674:return Jv;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}class mx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}}class gx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}}class _x{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function Uu(n,t){n.seq.push(t),n.map[t.id]=t}function vx(n,t,e){const i=n.name,s=i.length;for(_l.lastIndex=0;;){const r=_l.exec(i),a=_l.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Uu(e,l===void 0?new mx(o,n,t):new gx(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new _x(o),Uu(e,u)),e=u}}}class Ja{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);vx(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Nu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const xx=37297;let yx=0;function Mx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Sx(n){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(n);let i;switch(t===e?i="":t===ho&&e===co?i="LinearDisplayP3ToLinearSRGB":t===co&&e===ho&&(i="LinearSRGBToLinearDisplayP3"),n){case oi:case Ao:return[i,"LinearTransferOETF"];case Ie:case Cc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ou(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Mx(n.getShaderSource(t),a)}else return s}function bx(n,t){const e=Sx(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function wx(n,t){let e;switch(t){case Mm:e="Linear";break;case Sm:e="Reinhard";break;case bm:e="OptimizedCineon";break;case od:e="ACESFilmic";break;case Em:e="AgX";break;case wm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ex(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ws).join(`
`)}function Tx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ws).join(`
`)}function Ax(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Lx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ws(n){return n!==""}function Fu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ku(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(n){return n.replace(Rx,Px)}const Cx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Px(n,t){let e=zt[t];if(e===void 0){const i=Cx.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}const Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(n){return n.replace(Ix,Dx)}function Dx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ux(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Nx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ox(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===sr&&(t="ENVMAP_MODE_REFRACTION"),t}function Fx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ad:t="ENVMAP_BLENDING_MULTIPLY";break;case xm:t="ENVMAP_BLENDING_MIX";break;case ym:t="ENVMAP_BLENDING_ADD";break}return t}function kx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Bx(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Ux(e),l=Nx(e),h=Ox(e),u=Fx(e),f=kx(e),p=e.isWebGL2?"":Ex(e),g=Tx(e),_=Ax(r),m=s.createProgram();let d,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ws).join(`
`),d.length>0&&(d+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ws).join(`
`),y.length>0&&(y+=`
`)):(d=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),y=[p,zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?zt.tonemapping_pars_fragment:"",e.toneMapping!==Li?wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),a=ec(a),a=Fu(a,e),a=ku(a,e),o=ec(o),o=Fu(o,e),o=ku(o,e),a=Bu(a),o=Bu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const S=v+d+a,A=v+y+o,M=Nu(s,s.VERTEX_SHADER,S),T=Nu(s,s.FRAGMENT_SHADER,A);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function C(F){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(m).trim(),E=s.getShaderInfoLog(M).trim(),P=s.getShaderInfoLog(T).trim();let N=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,T);else{const W=Ou(s,M,"vertex"),G=Ou(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+D+`
`+W+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(E===""||P==="")&&(k=!1);k&&(F.diagnostics={runnable:N,programLog:D,vertexShader:{log:E,prefix:d},fragmentShader:{log:P,prefix:y}})}s.deleteShader(M),s.deleteShader(T),x=new Ja(s,m),b=Lx(s,m)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,xx)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}let zx=0;class Hx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Vx(t),e.set(t,i)),i}}class Vx{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}}function Gx(n,t,e,i,s,r,a){const o=new Ic,c=new Hx,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function m(x,b,U,F,D){const E=F.fog,P=D.geometry,N=x.isMeshStandardMaterial?F.environment:null,k=(x.isMeshStandardMaterial?e:t).get(x.envMap||N),W=k&&k.mapping===To?k.image.height:null,G=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const X=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=X!==void 0?X.length:0;let rt=0;P.morphAttributes.position!==void 0&&(rt=1),P.morphAttributes.normal!==void 0&&(rt=2),P.morphAttributes.color!==void 0&&(rt=3);let z,j,J,Q;if(G){const We=Un[G];z=We.vertexShader,j=We.fragmentShader}else z=x.vertexShader,j=x.fragmentShader,c.update(x),J=c.getVertexShaderID(x),Q=c.getFragmentShaderID(x);const tt=n.getRenderTarget(),xt=D.isInstancedMesh===!0,yt=D.isBatchedMesh===!0,gt=!!x.map,Dt=!!x.matcap,V=!!k,Jt=!!x.aoMap,_t=!!x.lightMap,bt=!!x.bumpMap,vt=!!x.normalMap,ce=!!x.displacementMap,Tt=!!x.emissiveMap,R=!!x.metalnessMap,w=!!x.roughnessMap,B=x.anisotropy>0,nt=x.clearcoat>0,et=x.iridescence>0,it=x.sheen>0,mt=x.transmission>0,lt=B&&!!x.anisotropyMap,ft=nt&&!!x.clearcoatMap,Et=nt&&!!x.clearcoatNormalMap,wt=nt&&!!x.clearcoatRoughnessMap,st=et&&!!x.iridescenceMap,qt=et&&!!x.iridescenceThicknessMap,Ut=it&&!!x.sheenColorMap,At=it&&!!x.sheenRoughnessMap,St=!!x.specularMap,pt=!!x.specularColorMap,Ot=!!x.specularIntensityMap,Zt=mt&&!!x.transmissionMap,ue=mt&&!!x.thicknessMap,Gt=!!x.gradientMap,at=!!x.alphaMap,O=x.alphaTest>0,ct=!!x.alphaHash,ht=!!x.extensions,It=!!P.attributes.uv1,Lt=!!P.attributes.uv2,re=!!P.attributes.uv3;let ae=Li;return x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ae=n.toneMapping),{isWebGL2:h,shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:z,fragmentShader:j,defines:x.defines,customVertexShaderID:J,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:yt,instancing:xt,instancingColor:xt&&D.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:oi,map:gt,matcap:Dt,envMap:V,envMapMode:V&&k.mapping,envMapCubeUVHeight:W,aoMap:Jt,lightMap:_t,bumpMap:bt,normalMap:vt,displacementMap:f&&ce,emissiveMap:Tt,normalMapObjectSpace:vt&&x.normalMapType===Bm,normalMapTangentSpace:vt&&x.normalMapType===_d,metalnessMap:R,roughnessMap:w,anisotropy:B,anisotropyMap:lt,clearcoat:nt,clearcoatMap:ft,clearcoatNormalMap:Et,clearcoatRoughnessMap:wt,iridescence:et,iridescenceMap:st,iridescenceThicknessMap:qt,sheen:it,sheenColorMap:Ut,sheenRoughnessMap:At,specularMap:St,specularColorMap:pt,specularIntensityMap:Ot,transmission:mt,transmissionMap:Zt,thicknessMap:ue,gradientMap:Gt,opaque:x.transparent===!1&&x.blending===Ks,alphaMap:at,alphaTest:O,alphaHash:ct,combine:x.combine,mapUv:gt&&_(x.map.channel),aoMapUv:Jt&&_(x.aoMap.channel),lightMapUv:_t&&_(x.lightMap.channel),bumpMapUv:bt&&_(x.bumpMap.channel),normalMapUv:vt&&_(x.normalMap.channel),displacementMapUv:ce&&_(x.displacementMap.channel),emissiveMapUv:Tt&&_(x.emissiveMap.channel),metalnessMapUv:R&&_(x.metalnessMap.channel),roughnessMapUv:w&&_(x.roughnessMap.channel),anisotropyMapUv:lt&&_(x.anisotropyMap.channel),clearcoatMapUv:ft&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(x.sheenRoughnessMap.channel),specularMapUv:St&&_(x.specularMap.channel),specularColorMapUv:pt&&_(x.specularColorMap.channel),specularIntensityMapUv:Ot&&_(x.specularIntensityMap.channel),transmissionMapUv:Zt&&_(x.transmissionMap.channel),thicknessMapUv:ue&&_(x.thicknessMap.channel),alphaMapUv:at&&_(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(vt||B),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:It,vertexUv2s:Lt,vertexUv3s:re,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(gt||at),fog:!!E,useFog:x.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:D.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,useLegacyLights:n._useLegacyLights,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===He,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ht&&x.extensions.derivatives===!0,extensionFragDepth:ht&&x.extensions.fragDepth===!0,extensionDrawBuffers:ht&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&x.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function d(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)b.push(U),b.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(y(b,x),v(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function v(x,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function S(x){const b=g[x.type];let U;if(b){const F=Un[b];U=Eg.clone(F.uniforms)}else U=x.uniforms;return U}function A(x,b){let U;for(let F=0,D=l.length;F<D;F++){const E=l[F];if(E.cacheKey===b){U=E,++U.usedTimes;break}}return U===void 0&&(U=new Bx(n,b,x,r),l.push(U)),U}function M(x){if(--x.usedTimes===0){const b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),x.destroy()}}function T(x){c.remove(x)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:C}}function Wx(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Xx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Xx),i.length>1&&i.sort(f||Hu),s.length>1&&s.sort(f||Hu)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function qx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Vu,n.set(i,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function $x(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ht};break;case"SpotLight":e={position:new I,direction:new I,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Yx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Kx=0;function jx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qx(n,t){const e=new $x,i=Yx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);const r=new I,a=new $t,o=new $t;function c(h,u){let f=0,p=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let _=0,m=0,d=0,y=0,v=0,S=0,A=0,M=0,T=0,C=0,x=0;h.sort(jx);const b=u===!0?Math.PI:1;for(let F=0,D=h.length;F<D;F++){const E=h[F],P=E.color,N=E.intensity,k=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=P.r*N*b,p+=P.g*N*b,g+=P.b*N*b;else if(E.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(E.sh.coefficients[G],N);x++}else if(E.isDirectionalLight){const G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity*b),E.castShadow){const X=E.shadow,$=i.get(E);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,s.directionalShadow[_]=$,s.directionalShadowMap[_]=W,s.directionalShadowMatrix[_]=E.shadow.matrix,S++}s.directional[_]=G,_++}else if(E.isSpotLight){const G=e.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(P).multiplyScalar(N*b),G.distance=k,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,s.spot[d]=G;const X=E.shadow;if(E.map&&(s.spotLightMap[T]=E.map,T++,X.updateMatrices(E),E.castShadow&&C++),s.spotLightMatrix[d]=X.matrix,E.castShadow){const $=i.get(E);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,s.spotShadow[d]=$,s.spotShadowMap[d]=W,M++}d++}else if(E.isRectAreaLight){const G=e.get(E);G.color.copy(P).multiplyScalar(N),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),s.rectArea[y]=G,y++}else if(E.isPointLight){const G=e.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity*b),G.distance=E.distance,G.decay=E.decay,E.castShadow){const X=E.shadow,$=i.get(E);$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,s.pointShadow[m]=$,s.pointShadowMap[m]=W,s.pointShadowMatrix[m]=E.shadow.matrix,A++}s.point[m]=G,m++}else if(E.isHemisphereLight){const G=e.get(E);G.skyColor.copy(E.color).multiplyScalar(N*b),G.groundColor.copy(E.groundColor).multiplyScalar(N*b),s.hemi[v]=G,v++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;const U=s.hash;(U.directionalLength!==_||U.pointLength!==m||U.spotLength!==d||U.rectAreaLength!==y||U.hemiLength!==v||U.numDirectionalShadows!==S||U.numPointShadows!==A||U.numSpotShadows!==M||U.numSpotMaps!==T||U.numLightProbes!==x)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=M+T-C,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=x,U.directionalLength=_,U.pointLength=m,U.spotLength=d,U.rectAreaLength=y,U.hemiLength=v,U.numDirectionalShadows=S,U.numPointShadows=A,U.numSpotShadows=M,U.numSpotMaps=T,U.numLightProbes=x,s.version=Kx++)}function l(h,u){let f=0,p=0,g=0,_=0,m=0;const d=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){const S=h[y];if(S.isDirectionalLight){const A=s.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(S.isSpotLight){const A=s.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),g++}else if(S.isRectAreaLight){const A=s.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),o.identity(),a.copy(S.matrixWorld),a.premultiply(d),o.extractRotation(a),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const A=s.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const A=s.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function Gu(n,t){const e=new Qx(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Zx(n,t){let e=new WeakMap;function i(r,a=0){const o=e.get(r);let c;return o===void 0?(c=new Gu(n,t),e.set(r,[c])):a>=o.length?(c=new Gu(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}class Jx extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ty extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iy(n,t,e){let i=new Uc;const s=new ut,r=new ut,a=new se,o=new Jx({depthPacking:km}),c=new ty,l={},h=e.maxTextureSize,u={[Pi]:Je,[Je]:Pi,[He]:He},f=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:ey,fragmentShader:ny}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let d=this.type;this.render=function(M,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const x=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ai),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=d!==Kn&&this.type===Kn,E=d===Kn&&this.type!==Kn;for(let P=0,N=M.length;P<N;P++){const k=M[P],W=k.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const G=W.getFrameExtents();if(s.multiply(G),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,W.mapSize.y=r.y)),W.map===null||D===!0||E===!0){const $=this.type!==Kn?{minFilter:Ne,magFilter:Ne}:{};W.map!==null&&W.map.dispose(),W.map=new us(s.x,s.y,$),W.map.texture.name=k.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const X=W.getViewportCount();for(let $=0;$<X;$++){const rt=W.getViewport($);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),F.viewport(a),W.updateMatrices(k,$),i=W.getFrustum(),S(T,C,W.camera,k,this.type)}W.isPointLightShadow!==!0&&this.type===Kn&&y(W,C),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(x,b,U)};function y(M,T){const C=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new us(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,C,f,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,C,p,_,null)}function v(M,T,C,x){let b=null;const U=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)b=U;else if(b=C.isPointLight===!0?c:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=b.uuid,D=T.uuid;let E=l[F];E===void 0&&(E={},l[F]=E);let P=E[D];P===void 0&&(P=b.clone(),E[D]=P,T.addEventListener("dispose",A)),b=P}if(b.visible=T.visible,b.wireframe=T.wireframe,x===Kn?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=n.properties.get(b);F.light=C}return b}function S(M,T,C,x,b){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Kn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);const D=t.update(M),E=M.material;if(Array.isArray(E)){const P=D.groups;for(let N=0,k=P.length;N<k;N++){const W=P[N],G=E[W.materialIndex];if(G&&G.visible){const X=v(M,G,x,b);M.onBeforeShadow(n,M,T,C,D,X,W),n.renderBufferDirect(C,null,D,X,M,W),M.onAfterShadow(n,M,T,C,D,X,W)}}}else if(E.visible){const P=v(M,E,x,b);M.onBeforeShadow(n,M,T,C,D,P,null),n.renderBufferDirect(C,null,D,P,M,null),M.onAfterShadow(n,M,T,C,D,P,null)}}const F=M.children;for(let D=0,E=F.length;D<E;D++)S(F[D],T,C,x,b)}function A(M){M.target.removeEventListener("dispose",A);for(const C in l){const x=l[C],b=M.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}function sy(n,t,e){const i=e.isWebGL2;function s(){let O=!1;const ct=new se;let ht=null;const It=new se(0,0,0,0);return{setMask:function(Lt){ht!==Lt&&!O&&(n.colorMask(Lt,Lt,Lt,Lt),ht=Lt)},setLocked:function(Lt){O=Lt},setClear:function(Lt,re,ae,Le,We){We===!0&&(Lt*=Le,re*=Le,ae*=Le),ct.set(Lt,re,ae,Le),It.equals(ct)===!1&&(n.clearColor(Lt,re,ae,Le),It.copy(ct))},reset:function(){O=!1,ht=null,It.set(-1,0,0,0)}}}function r(){let O=!1,ct=null,ht=null,It=null;return{setTest:function(Lt){Lt?yt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Lt){ct!==Lt&&!O&&(n.depthMask(Lt),ct=Lt)},setFunc:function(Lt){if(ht!==Lt){switch(Lt){case fm:n.depthFunc(n.NEVER);break;case dm:n.depthFunc(n.ALWAYS);break;case pm:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case mm:n.depthFunc(n.EQUAL);break;case gm:n.depthFunc(n.GEQUAL);break;case _m:n.depthFunc(n.GREATER);break;case vm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Lt}},setLocked:function(Lt){O=Lt},setClear:function(Lt){It!==Lt&&(n.clearDepth(Lt),It=Lt)},reset:function(){O=!1,ct=null,ht=null,It=null}}}function a(){let O=!1,ct=null,ht=null,It=null,Lt=null,re=null,ae=null,Le=null,We=null;return{setTest:function(oe){O||(oe?yt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(oe){ct!==oe&&!O&&(n.stencilMask(oe),ct=oe)},setFunc:function(oe,Xe,Rn){(ht!==oe||It!==Xe||Lt!==Rn)&&(n.stencilFunc(oe,Xe,Rn),ht=oe,It=Xe,Lt=Rn)},setOp:function(oe,Xe,Rn){(re!==oe||ae!==Xe||Le!==Rn)&&(n.stencilOp(oe,Xe,Rn),re=oe,ae=Xe,Le=Rn)},setLocked:function(oe){O=oe},setClear:function(oe){We!==oe&&(n.clearStencil(oe),We=oe)},reset:function(){O=!1,ct=null,ht=null,It=null,Lt=null,re=null,ae=null,Le=null,We=null}}}const o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap;let f={},p={},g=new WeakMap,_=[],m=null,d=!1,y=null,v=null,S=null,A=null,M=null,T=null,C=null,x=new Ht(0,0,0),b=0,U=!1,F=null,D=null,E=null,P=null,N=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,G=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=G>=2);let $=null,rt={};const z=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),J=new se().fromArray(z),Q=new se().fromArray(j);function tt(O,ct,ht,It){const Lt=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<ht;ae++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(ct,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(ct+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return re}const xt={};xt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(xt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),yt(n.DEPTH_TEST),c.setFunc(so),Tt(!1),R(bh),yt(n.CULL_FACE),vt(Ai);function yt(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function gt(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function Dt(O,ct){return p[O]!==ct?(n.bindFramebuffer(O,ct),p[O]=ct,i&&(O===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ct),O===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ct)),!0):!1}function V(O,ct){let ht=_,It=!1;if(O)if(ht=g.get(ct),ht===void 0&&(ht=[],g.set(ct,ht)),O.isWebGLMultipleRenderTargets){const Lt=O.texture;if(ht.length!==Lt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let re=0,ae=Lt.length;re<ae;re++)ht[re]=n.COLOR_ATTACHMENT0+re;ht.length=Lt.length,It=!0}}else ht[0]!==n.COLOR_ATTACHMENT0&&(ht[0]=n.COLOR_ATTACHMENT0,It=!0);else ht[0]!==n.BACK&&(ht[0]=n.BACK,It=!0);It&&(e.isWebGL2?n.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function Jt(O){return m!==O?(n.useProgram(O),m=O,!0):!1}const _t={[$i]:n.FUNC_ADD,[Q0]:n.FUNC_SUBTRACT,[Z0]:n.FUNC_REVERSE_SUBTRACT};if(i)_t[Th]=n.MIN,_t[Ah]=n.MAX;else{const O=t.get("EXT_blend_minmax");O!==null&&(_t[Th]=O.MIN_EXT,_t[Ah]=O.MAX_EXT)}const bt={[J0]:n.ZERO,[tm]:n.ONE,[em]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[om]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[$l]:n.ONE_MINUS_SRC_ALPHA,[am]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[um]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(O,ct,ht,It,Lt,re,ae,Le,We,oe){if(O===Ai){d===!0&&(gt(n.BLEND),d=!1);return}if(d===!1&&(yt(n.BLEND),d=!0),O!==j0){if(O!==y||oe!==U){if((v!==$i||M!==$i)&&(n.blendEquation(n.FUNC_ADD),v=$i,M=$i),oe)switch(O){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xl:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,A=null,T=null,C=null,x.set(0,0,0),b=0,y=O,U=oe}return}Lt=Lt||ct,re=re||ht,ae=ae||It,(ct!==v||Lt!==M)&&(n.blendEquationSeparate(_t[ct],_t[Lt]),v=ct,M=Lt),(ht!==S||It!==A||re!==T||ae!==C)&&(n.blendFuncSeparate(bt[ht],bt[It],bt[re],bt[ae]),S=ht,A=It,T=re,C=ae),(Le.equals(x)===!1||We!==b)&&(n.blendColor(Le.r,Le.g,Le.b,We),x.copy(Le),b=We),y=O,U=!1}function ce(O,ct){O.side===He?gt(n.CULL_FACE):yt(n.CULL_FACE);let ht=O.side===Je;ct&&(ht=!ht),Tt(ht),O.blending===Ks&&O.transparent===!1?vt(Ai):vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),o.setMask(O.colorWrite);const It=O.stencilWrite;l.setTest(It),It&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),B(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(O){F!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),F=O)}function R(O){O!==Y0?(yt(n.CULL_FACE),O!==D&&(O===bh?n.cullFace(n.BACK):O===K0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),D=O}function w(O){O!==E&&(W&&n.lineWidth(O),E=O)}function B(O,ct,ht){O?(yt(n.POLYGON_OFFSET_FILL),(P!==ct||N!==ht)&&(n.polygonOffset(ct,ht),P=ct,N=ht)):gt(n.POLYGON_OFFSET_FILL)}function nt(O){O?yt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function et(O){O===void 0&&(O=n.TEXTURE0+k-1),$!==O&&(n.activeTexture(O),$=O)}function it(O,ct,ht){ht===void 0&&($===null?ht=n.TEXTURE0+k-1:ht=$);let It=rt[ht];It===void 0&&(It={type:void 0,texture:void 0},rt[ht]=It),(It.type!==O||It.texture!==ct)&&($!==ht&&(n.activeTexture(ht),$=ht),n.bindTexture(O,ct||xt[O]),It.type=O,It.texture=ct)}function mt(){const O=rt[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(O){J.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function Zt(O){Q.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Q.copy(O))}function ue(O,ct){let ht=u.get(ct);ht===void 0&&(ht=new WeakMap,u.set(ct,ht));let It=ht.get(O);It===void 0&&(It=n.getUniformBlockIndex(ct,O.name),ht.set(O,It))}function Gt(O,ct){const It=u.get(ct).get(O);h.get(ct)!==It&&(n.uniformBlockBinding(ct,It,O.__bindingPointIndex),h.set(ct,It))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},$=null,rt={},p={},g=new WeakMap,_=[],m=null,d=!1,y=null,v=null,S=null,A=null,M=null,T=null,C=null,x=new Ht(0,0,0),b=0,U=!1,F=null,D=null,E=null,P=null,N=null,J.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:yt,disable:gt,bindFramebuffer:Dt,drawBuffers:V,useProgram:Jt,setBlending:vt,setMaterial:ce,setFlipSided:Tt,setCullFace:R,setLineWidth:w,setPolygonOffset:B,setScissorTest:nt,activeTexture:et,bindTexture:it,unbindTexture:mt,compressedTexImage2D:lt,compressedTexImage3D:ft,texImage2D:St,texImage3D:pt,updateUBOMapping:ue,uniformBlockBinding:Gt,texStorage2D:Ut,texStorage3D:At,texSubImage2D:Et,texSubImage3D:wt,compressedTexSubImage2D:st,compressedTexSubImage3D:qt,scissor:Ot,viewport:Zt,reset:at}}function ry(n,t,e,i,s,r,a){const o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):Gr("canvas")}function _(R,w,B,nt){let et=1;if((R.width>nt||R.height>nt)&&(et=nt/Math.max(R.width,R.height)),et<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const it=w?fo:Math.floor,mt=it(et*R.width),lt=it(et*R.height);u===void 0&&(u=g(mt,lt));const ft=B?g(mt,lt):u;return ft.width=mt,ft.height=lt,ft.getContext("2d").drawImage(R,0,0,mt,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+mt+"x"+lt+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return Jl(R.width)&&Jl(R.height)}function d(R){return o?!1:R.wrapS!==An||R.wrapT!==An||R.minFilter!==Ne&&R.minFilter!==an}function y(R,w){return R.generateMipmaps&&w&&R.minFilter!==Ne&&R.minFilter!==an}function v(R){n.generateMipmap(R)}function S(R,w,B,nt,et=!1){if(o===!1)return w;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it=w;if(w===n.RED&&(B===n.FLOAT&&(it=n.R32F),B===n.HALF_FLOAT&&(it=n.R16F),B===n.UNSIGNED_BYTE&&(it=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(it=n.R8UI),B===n.UNSIGNED_SHORT&&(it=n.R16UI),B===n.UNSIGNED_INT&&(it=n.R32UI),B===n.BYTE&&(it=n.R8I),B===n.SHORT&&(it=n.R16I),B===n.INT&&(it=n.R32I)),w===n.RG&&(B===n.FLOAT&&(it=n.RG32F),B===n.HALF_FLOAT&&(it=n.RG16F),B===n.UNSIGNED_BYTE&&(it=n.RG8)),w===n.RGBA){const mt=et?lo:ie.getTransfer(nt);B===n.FLOAT&&(it=n.RGBA32F),B===n.HALF_FLOAT&&(it=n.RGBA16F),B===n.UNSIGNED_BYTE&&(it=mt===he?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function A(R,w,B){return y(R,B)===!0||R.isFramebufferTexture&&R.minFilter!==Ne&&R.minFilter!==an?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function M(R){return R===Ne||R===Rh||R===Go?n.NEAREST:n.LINEAR}function T(R){const w=R.target;w.removeEventListener("dispose",T),x(w),w.isVideoTexture&&h.delete(w)}function C(R){const w=R.target;w.removeEventListener("dispose",C),U(w)}function x(R){const w=i.get(R);if(w.__webglInit===void 0)return;const B=R.source,nt=f.get(B);if(nt){const et=nt[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(R),Object.keys(nt).length===0&&f.delete(B)}i.remove(R)}function b(R){const w=i.get(R);n.deleteTexture(w.__webglTexture);const B=R.source,nt=f.get(B);delete nt[w.__cacheKey],a.memory.textures--}function U(R){const w=R.texture,B=i.get(R),nt=i.get(w);if(nt.__webglTexture!==void 0&&(n.deleteTexture(nt.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(B.__webglFramebuffer[et]))for(let it=0;it<B.__webglFramebuffer[et].length;it++)n.deleteFramebuffer(B.__webglFramebuffer[et][it]);else n.deleteFramebuffer(B.__webglFramebuffer[et]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[et])}else{if(Array.isArray(B.__webglFramebuffer))for(let et=0;et<B.__webglFramebuffer.length;et++)n.deleteFramebuffer(B.__webglFramebuffer[et]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let et=0;et<B.__webglColorRenderbuffer.length;et++)B.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[et]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let et=0,it=w.length;et<it;et++){const mt=i.get(w[et]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(w[et])}i.remove(w),i.remove(R)}let F=0;function D(){F=0}function E(){const R=F;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),F+=1,R}function P(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function N(R,w){const B=i.get(R);if(R.isVideoTexture&&ce(R),R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){const nt=R.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,R,w);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function k(R,w){const B=i.get(R);if(R.version>0&&B.__version!==R.version){J(B,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function W(R,w){const B=i.get(R);if(R.version>0&&B.__version!==R.version){J(B,R,w);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function G(R,w){const B=i.get(R);if(R.version>0&&B.__version!==R.version){Q(B,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}const X={[ro]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},$={[Ne]:n.NEAREST,[Rh]:n.NEAREST_MIPMAP_NEAREST,[Go]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Am]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},rt={[zm]:n.NEVER,[qm]:n.ALWAYS,[Hm]:n.LESS,[vd]:n.LEQUAL,[Vm]:n.EQUAL,[Xm]:n.GEQUAL,[Gm]:n.GREATER,[Wm]:n.NOTEQUAL};function z(R,w,B){if(B?(n.texParameteri(R,n.TEXTURE_WRAP_S,X[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,X[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,X[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,$[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,$[w.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==An||w.wrapT!==An)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,M(w.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,M(w.minFilter)),w.minFilter!==Ne&&w.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const nt=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Ne||w.minFilter!==Go&&w.minFilter!==Hr||w.type===ii&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===Vr&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function j(R,w){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));const nt=w.source;let et=f.get(nt);et===void 0&&(et={},f.set(nt,et));const it=P(w);if(it!==R.__cacheKey){et[it]===void 0&&(et[it]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),et[it].usedTimes++;const mt=et[R.__cacheKey];mt!==void 0&&(et[R.__cacheKey].usedTimes--,mt.usedTimes===0&&b(w)),R.__cacheKey=it,R.__webglTexture=et[it].texture}return B}function J(R,w,B){let nt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=n.TEXTURE_3D);const et=j(R,w),it=w.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+B);const mt=i.get(it);if(it.version!==mt.__version||et===!0){e.activeTexture(n.TEXTURE0+B);const lt=ie.getPrimaries(ie.workingColorSpace),ft=w.colorSpace===on?null:ie.getPrimaries(w.colorSpace),Et=w.colorSpace===on||lt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const wt=d(w)&&m(w.image)===!1;let st=_(w.image,wt,!1,s.maxTextureSize);st=Tt(w,st);const qt=m(st)||o,Ut=r.convert(w.format,w.colorSpace);let At=r.convert(w.type),St=S(w.internalFormat,Ut,At,w.colorSpace,w.isVideoTexture);z(nt,w,qt);let pt;const Ot=w.mipmaps,Zt=o&&w.isVideoTexture!==!0&&St!==md,ue=mt.__version===void 0||et===!0,Gt=A(w,st,qt);if(w.isDepthTexture)St=n.DEPTH_COMPONENT,o?w.type===ii?St=n.DEPTH_COMPONENT32F:w.type===Mi?St=n.DEPTH_COMPONENT24:w.type===ns?St=n.DEPTH24_STENCIL8:St=n.DEPTH_COMPONENT16:w.type===ii&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===is&&St===n.DEPTH_COMPONENT&&w.type!==Rc&&w.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Mi,At=r.convert(w.type)),w.format===rr&&St===n.DEPTH_COMPONENT&&(St=n.DEPTH_STENCIL,w.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ns,At=r.convert(w.type))),ue&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,St,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,St,st.width,st.height,0,Ut,At,null));else if(w.isDataTexture)if(Ot.length>0&&qt){Zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Gt,St,Ot[0].width,Ot[0].height);for(let at=0,O=Ot.length;at<O;at++)pt=Ot[at],Zt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,pt.width,pt.height,Ut,At,pt.data):e.texImage2D(n.TEXTURE_2D,at,St,pt.width,pt.height,0,Ut,At,pt.data);w.generateMipmaps=!1}else Zt?(ue&&e.texStorage2D(n.TEXTURE_2D,Gt,St,st.width,st.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,Ut,At,st.data)):e.texImage2D(n.TEXTURE_2D,0,St,st.width,st.height,0,Ut,At,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,St,Ot[0].width,Ot[0].height,st.depth);for(let at=0,O=Ot.length;at<O;at++)pt=Ot[at],w.format!==gn?Ut!==null?Zt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,st.depth,Ut,pt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,St,pt.width,pt.height,st.depth,0,pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,st.depth,Ut,At,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,St,pt.width,pt.height,st.depth,0,Ut,At,pt.data)}else{Zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Gt,St,Ot[0].width,Ot[0].height);for(let at=0,O=Ot.length;at<O;at++)pt=Ot[at],w.format!==gn?Ut!==null?Zt?e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,pt.width,pt.height,Ut,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,St,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,pt.width,pt.height,Ut,At,pt.data):e.texImage2D(n.TEXTURE_2D,at,St,pt.width,pt.height,0,Ut,At,pt.data)}else if(w.isDataArrayTexture)Zt?(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,St,st.width,st.height,st.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Ut,At,st.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,st.width,st.height,st.depth,0,Ut,At,st.data);else if(w.isData3DTexture)Zt?(ue&&e.texStorage3D(n.TEXTURE_3D,Gt,St,st.width,st.height,st.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Ut,At,st.data)):e.texImage3D(n.TEXTURE_3D,0,St,st.width,st.height,st.depth,0,Ut,At,st.data);else if(w.isFramebufferTexture){if(ue)if(Zt)e.texStorage2D(n.TEXTURE_2D,Gt,St,st.width,st.height);else{let at=st.width,O=st.height;for(let ct=0;ct<Gt;ct++)e.texImage2D(n.TEXTURE_2D,ct,St,at,O,0,Ut,At,null),at>>=1,O>>=1}}else if(Ot.length>0&&qt){Zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Gt,St,Ot[0].width,Ot[0].height);for(let at=0,O=Ot.length;at<O;at++)pt=Ot[at],Zt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,Ut,At,pt):e.texImage2D(n.TEXTURE_2D,at,St,Ut,At,pt);w.generateMipmaps=!1}else Zt?(ue&&e.texStorage2D(n.TEXTURE_2D,Gt,St,st.width,st.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,At,st)):e.texImage2D(n.TEXTURE_2D,0,St,Ut,At,st);y(w,qt)&&v(nt),mt.__version=it.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Q(R,w,B){if(w.image.length!==6)return;const nt=j(R,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);const it=i.get(et);if(et.version!==it.__version||nt===!0){e.activeTexture(n.TEXTURE0+B);const mt=ie.getPrimaries(ie.workingColorSpace),lt=w.colorSpace===on?null:ie.getPrimaries(w.colorSpace),ft=w.colorSpace===on||mt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Et=w.isCompressedTexture||w.image[0].isCompressedTexture,wt=w.image[0]&&w.image[0].isDataTexture,st=[];for(let at=0;at<6;at++)!Et&&!wt?st[at]=_(w.image[at],!1,!0,s.maxCubemapSize):st[at]=wt?w.image[at].image:w.image[at],st[at]=Tt(w,st[at]);const qt=st[0],Ut=m(qt)||o,At=r.convert(w.format,w.colorSpace),St=r.convert(w.type),pt=S(w.internalFormat,At,St,w.colorSpace),Ot=o&&w.isVideoTexture!==!0,Zt=it.__version===void 0||nt===!0;let ue=A(w,qt,Ut);z(n.TEXTURE_CUBE_MAP,w,Ut);let Gt;if(Et){Ot&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,pt,qt.width,qt.height);for(let at=0;at<6;at++){Gt=st[at].mipmaps;for(let O=0;O<Gt.length;O++){const ct=Gt[O];w.format!==gn?At!==null?Ot?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O,0,0,ct.width,ct.height,At,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O,pt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O,0,0,ct.width,ct.height,At,St,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O,pt,ct.width,ct.height,0,At,St,ct.data)}}}else{Gt=w.mipmaps,Ot&&Zt&&(Gt.length>0&&ue++,e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,pt,st[0].width,st[0].height));for(let at=0;at<6;at++)if(wt){Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,st[at].width,st[at].height,At,St,st[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,pt,st[at].width,st[at].height,0,At,St,st[at].data);for(let O=0;O<Gt.length;O++){const ht=Gt[O].image[at].image;Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O+1,0,0,ht.width,ht.height,At,St,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O+1,pt,ht.width,ht.height,0,At,St,ht.data)}}else{Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,At,St,st[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,pt,At,St,st[at]);for(let O=0;O<Gt.length;O++){const ct=Gt[O];Ot?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O+1,0,0,At,St,ct.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,O+1,pt,At,St,ct.image[at])}}}y(w,Ut)&&v(n.TEXTURE_CUBE_MAP),it.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function tt(R,w,B,nt,et,it){const mt=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),ft=S(B.internalFormat,mt,lt,B.colorSpace);if(!i.get(w).__hasExternalTextures){const wt=Math.max(1,w.width>>it),st=Math.max(1,w.height>>it);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,it,ft,wt,st,w.depth,0,mt,lt,null):e.texImage2D(et,it,ft,wt,st,0,mt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,i.get(B).__webglTexture,0,bt(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,i.get(B).__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(R,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let nt=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(B||vt(w)){const et=w.depthTexture;et&&et.isDepthTexture&&(et.type===ii?nt=n.DEPTH_COMPONENT32F:et.type===Mi&&(nt=n.DEPTH_COMPONENT24));const it=bt(w);vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,nt,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,it,nt,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){const nt=bt(w);B&&vt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,w.width,w.height):vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{const nt=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let et=0;et<nt.length;et++){const it=nt[et],mt=r.convert(it.format,it.colorSpace),lt=r.convert(it.type),ft=S(it.internalFormat,mt,lt,it.colorSpace),Et=bt(w);B&&vt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,ft,w.width,w.height):vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,ft,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ft,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);const nt=i.get(w.depthTexture).__webglTexture,et=bt(w);if(w.depthTexture.format===is)vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(w.depthTexture.format===rr)vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function gt(R){const w=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");yt(w.__webglFramebuffer,R)}else if(B){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]=n.createRenderbuffer(),xt(w.__webglDepthbuffer[nt],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),xt(w.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(R,w,B){const nt=i.get(R);w!==void 0&&tt(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&gt(R)}function V(R){const w=R.texture,B=i.get(R),nt=i.get(w);R.addEventListener("dispose",C),R.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=w.version,a.memory.textures++);const et=R.isWebGLCubeRenderTarget===!0,it=R.isWebGLMultipleRenderTargets===!0,mt=m(R)||o;if(et){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(o&&w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let ft=0;ft<w.mipmaps.length;ft++)B.__webglFramebuffer[lt][ft]=n.createFramebuffer()}else B.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)B.__webglFramebuffer[lt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(it)if(s.drawBuffers){const lt=R.texture;for(let ft=0,Et=lt.length;ft<Et;ft++){const wt=i.get(lt[ft]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&vt(R)===!1){const lt=it?w:[w];B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<lt.length;ft++){const Et=lt[ft];B.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);const wt=r.convert(Et.format,Et.colorSpace),st=r.convert(Et.type),qt=S(Et.internalFormat,wt,st,Et.colorSpace,R.isXRRenderTarget===!0),Ut=bt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,qt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),z(n.TEXTURE_CUBE_MAP,w,mt);for(let lt=0;lt<6;lt++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)tt(B.__webglFramebuffer[lt][ft],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else tt(B.__webglFramebuffer[lt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(w,mt)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){const lt=R.texture;for(let ft=0,Et=lt.length;ft<Et;ft++){const wt=lt[ft],st=i.get(wt);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),z(n.TEXTURE_2D,wt,mt),tt(B.__webglFramebuffer,R,wt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),y(wt,mt)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,nt.__webglTexture),z(lt,w,mt),o&&w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)tt(B.__webglFramebuffer[ft],R,w,n.COLOR_ATTACHMENT0,lt,ft);else tt(B.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,lt,0);y(w,mt)&&v(lt),e.unbindTexture()}R.depthBuffer&&gt(R)}function Jt(R){const w=m(R)||o,B=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let nt=0,et=B.length;nt<et;nt++){const it=B[nt];if(y(it,w)){const mt=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,lt=i.get(it).__webglTexture;e.bindTexture(mt,lt),v(mt),e.unbindTexture()}}}function _t(R){if(o&&R.samples>0&&vt(R)===!1){const w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],B=R.width,nt=R.height;let et=n.COLOR_BUFFER_BIT;const it=[],mt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(R),ft=R.isWebGLMultipleRenderTargets===!0;if(ft)for(let Et=0;Et<w.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){it.push(n.COLOR_ATTACHMENT0+Et),R.depthBuffer&&it.push(mt);const wt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(wt===!1&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ft&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[Et]),wt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[mt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[mt])),ft){const st=i.get(w[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,B,nt,0,0,B,nt,et,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<w.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,lt.__webglColorRenderbuffer[Et]);const wt=i.get(w[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function bt(R){return Math.min(s.maxSamples,R.samples)}function vt(R){const w=i.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Tt(R,w){const B=R.colorSpace,nt=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Zl||B!==oi&&B!==on&&(ie.getTransfer(B)===he?o===!1?t.has("EXT_sRGB")===!0&&nt===gn?(R.format=Zl,R.minFilter=an,R.generateMipmaps=!1):w=yd.sRGBToLinear(w):(nt!==gn||et!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}this.allocateTextureUnit=E,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Dt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=vt}function ay(n,t,e){const i=e.isWebGL2;function s(r,a=on){let o;const c=ie.getTransfer(a);if(r===Ri)return n.UNSIGNED_BYTE;if(r===hd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ud)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Lm)return n.BYTE;if(r===Rm)return n.SHORT;if(r===Rc)return n.UNSIGNED_SHORT;if(r===cd)return n.INT;if(r===Mi)return n.UNSIGNED_INT;if(r===ii)return n.FLOAT;if(r===Vr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Cm)return n.ALPHA;if(r===gn)return n.RGBA;if(r===Pm)return n.LUMINANCE;if(r===Im)return n.LUMINANCE_ALPHA;if(r===is)return n.DEPTH_COMPONENT;if(r===rr)return n.DEPTH_STENCIL;if(r===Zl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Dm)return n.RED;if(r===fd)return n.RED_INTEGER;if(r===Um)return n.RG;if(r===dd)return n.RG_INTEGER;if(r===pd)return n.RGBA_INTEGER;if(r===Wo||r===Xo||r===qo||r===$o)if(c===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Wo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Wo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$o)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ch||r===Ph||r===Ih||r===Dh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ch)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ph)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ih)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===md)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Uh||r===Nh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Uh)return c===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Nh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Oh||r===Fh||r===kh||r===Bh||r===zh||r===Hh||r===Vh||r===Gh||r===Wh||r===Xh||r===qh||r===$h||r===Yh||r===Kh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Oh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===zh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$h)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Yh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Kh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Yo||r===jh||r===Qh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Yo)return c===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Nm||r===Zh||r===Jh||r===tu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Yo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Zh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===tu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ns?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class oy extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qi extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ly={type:"move"};class vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ly)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class cy extends hr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const _=e.getContextAttributes();let m=null,d=null;const y=[],v=[],S=new ut;let A=null;const M=new Ve;M.layers.enable(1),M.viewport=new se;const T=new Ve;T.layers.enable(2),T.viewport=new se;const C=[M,T],x=new oy;x.layers.enable(1),x.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let j=y[z];return j===void 0&&(j=new vl,y[z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(z){let j=y[z];return j===void 0&&(j=new vl,y[z]=j),j.getGripSpace()},this.getHand=function(z){let j=y[z];return j===void 0&&(j=new vl,y[z]=j),j.getHandSpace()};function F(z){const j=v.indexOf(z.inputSource);if(j===-1)return;const J=y[j];J!==void 0&&(J.update(z.inputSource,z.frame,l||a),J.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",E);for(let z=0;z<y.length;z++){const j=v[z];j!==null&&(v[z]=null,y[z].disconnect(j))}b=null,U=null,t.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",E),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const j={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new us(p.framebufferWidth,p.framebufferHeight,{format:gn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let j=null,J=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=_.stencil?rr:is,J=_.stencil?ns:Mi);const tt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new us(f.textureWidth,f.textureHeight,{format:gn,type:Ri,depthTexture:new Cd(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const xt=t.properties.get(d);xt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function E(z){for(let j=0;j<z.removed.length;j++){const J=z.removed[j],Q=v.indexOf(J);Q>=0&&(v[Q]=null,y[Q].disconnect(J))}for(let j=0;j<z.added.length;j++){const J=z.added[j];let Q=v.indexOf(J);if(Q===-1){for(let xt=0;xt<y.length;xt++)if(xt>=v.length){v.push(J),Q=xt;break}else if(v[xt]===null){v[xt]=J,Q=xt;break}if(Q===-1)break}const tt=y[Q];tt&&tt.connect(J)}}const P=new I,N=new I;function k(z,j,J){P.setFromMatrixPosition(j.matrixWorld),N.setFromMatrixPosition(J.matrixWorld);const Q=P.distanceTo(N),tt=j.projectionMatrix.elements,xt=J.projectionMatrix.elements,yt=tt[14]/(tt[10]-1),gt=tt[14]/(tt[10]+1),Dt=(tt[9]+1)/tt[5],V=(tt[9]-1)/tt[5],Jt=(tt[8]-1)/tt[0],_t=(xt[8]+1)/xt[0],bt=yt*Jt,vt=yt*_t,ce=Q/(-Jt+_t),Tt=ce*-Jt;j.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Tt),z.translateZ(ce),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();const R=yt+ce,w=gt+ce,B=bt-Tt,nt=vt+(Q-Tt),et=Dt*gt/w*R,it=V*gt/w*R;z.projectionMatrix.makePerspective(B,nt,et,it,R,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function W(z,j){j===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(j.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;x.near=T.near=M.near=z.near,x.far=T.far=M.far=z.far,(b!==x.near||U!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,U=x.far);const j=z.parent,J=x.cameras;W(x,j);for(let Q=0;Q<J.length;Q++)W(J[Q],j);J.length===2?k(x,M,T):x.projectionMatrix.copy(M.projectionMatrix),G(z,x,j)};function G(z,j,J){J===null?z.matrix.copy(j.matrixWorld):(z.matrix.copy(J.matrixWorld),z.matrix.invert(),z.matrix.multiply(j.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ar*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)};let X=null;function $(z,j){if(h=j.getViewerPose(l||a),g=j,h!==null){const J=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let Q=!1;J.length!==x.cameras.length&&(x.cameras.length=0,Q=!0);for(let tt=0;tt<J.length;tt++){const xt=J[tt];let yt=null;if(p!==null)yt=p.getViewport(xt);else{const Dt=u.getViewSubImage(f,xt);yt=Dt.viewport,tt===0&&(t.setRenderTargetTextures(d,Dt.colorTexture,f.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(d))}let gt=C[tt];gt===void 0&&(gt=new Ve,gt.layers.enable(tt),gt.viewport=new se,C[tt]=gt),gt.matrix.fromArray(xt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(xt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(yt.x,yt.y,yt.width,yt.height),tt===0&&(x.matrix.copy(gt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Q===!0&&x.cameras.push(gt)}}for(let J=0;J<y.length;J++){const Q=v[J],tt=y[J];Q!==null&&tt!==void 0&&tt.update(Q,j,l||a)}X&&X(z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const rt=new Ld;rt.setAnimationLoop($),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}}function hy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Ed(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,v,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,y,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Je&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Je&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Je&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,t,e,i){let s={},r={},a=[];const o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,v){const S=v.program;i.uniformBlockBinding(y,S)}function l(y,v){let S=s[y.id];S===void 0&&(g(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",m));const A=v.program;i.updateUBOMapping(y,A);const M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){const v=u();y.__bindingPointIndex=v;const S=n.createBuffer(),A=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,A,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=s[y.id],S=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,T=S.length;M<T;M++){const C=Array.isArray(S[M])?S[M]:[S[M]];for(let x=0,b=C.length;x<b;x++){const U=C[x];if(p(U,M,x,A)===!0){const F=U.__offset,D=Array.isArray(U.value)?U.value:[U.value];let E=0;for(let P=0;P<D.length;P++){const N=D[P],k=_(N);typeof N=="number"||typeof N=="boolean"?(U.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,F+E,U.__data)):N.isMatrix3?(U.__data[0]=N.elements[0],U.__data[1]=N.elements[1],U.__data[2]=N.elements[2],U.__data[3]=0,U.__data[4]=N.elements[3],U.__data[5]=N.elements[4],U.__data[6]=N.elements[5],U.__data[7]=0,U.__data[8]=N.elements[6],U.__data[9]=N.elements[7],U.__data[10]=N.elements[8],U.__data[11]=0):(N.toArray(U.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,S,A){const M=y.value,T=v+"_"+S;if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:A[T]=M.clone(),!0;{const C=A[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[T]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(y){const v=y.uniforms;let S=0;const A=16;for(let T=0,C=v.length;T<C;T++){const x=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,U=x.length;b<U;b++){const F=x[b],D=Array.isArray(F.value)?F.value:[F.value];for(let E=0,P=D.length;E<P;E++){const N=D[E],k=_(N),W=S%A;W!==0&&A-W<k.boundary&&(S+=A-W),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=k.storage}}}const M=S%A;return M>0&&(S+=A-M),y.__size=S,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}class Od{constructor(t={}){const{canvas:e=og(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;const p=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const d=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this._useLegacyLights=!1,this.toneMapping=Li,this.toneMappingExposure=1;const v=this;let S=!1,A=0,M=0,T=null,C=-1,x=null;const b=new se,U=new se;let F=null;const D=new Ht(0);let E=0,P=e.width,N=e.height,k=1,W=null,G=null;const X=new se(0,0,P,N),$=new se(0,0,P,N);let rt=!1;const z=new Uc;let j=!1,J=!1,Q=null;const tt=new $t,xt=new ut,yt=new I,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Dt(){return T===null?k:1}let V=i;function Jt(L,H){for(let Y=0;Y<L.length;Y++){const K=L[Y],q=e.getContext(K,H);if(q!==null)return q}return null}try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",ct,!1),V===null){const H=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&H.shift(),V=Jt(H,L),V===null)throw Jt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let _t,bt,vt,ce,Tt,R,w,B,nt,et,it,mt,lt,ft,Et,wt,st,qt,Ut,At,St,pt,Ot,Zt;function ue(){_t=new Mv(V),bt=new mv(V,_t,t),_t.init(bt),pt=new ay(V,_t,bt),vt=new sy(V,_t,bt),ce=new wv(V),Tt=new Wx,R=new ry(V,_t,vt,Tt,bt,pt,ce),w=new _v(v),B=new yv(v),nt=new Ig(V,bt),Ot=new dv(V,_t,nt,bt),et=new Sv(V,nt,ce,Ot),it=new Lv(V,et,nt,ce),Ut=new Av(V,bt,R),wt=new gv(Tt),mt=new Gx(v,w,B,_t,bt,Ot,wt),lt=new hy(v,Tt),ft=new qx,Et=new Zx(_t,bt),qt=new fv(v,w,B,vt,it,f,c),st=new iy(v,it,bt),Zt=new uy(V,ce,bt,vt),At=new pv(V,_t,ce,bt),St=new bv(V,_t,ce,bt),ce.programs=mt.programs,v.capabilities=bt,v.extensions=_t,v.properties=Tt,v.renderLists=ft,v.shadowMap=st,v.state=vt,v.info=ce}ue();const Gt=new cy(v,V);this.xr=Gt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const L=_t.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=_t.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(P,N,!1))},this.getSize=function(L){return L.set(P,N)},this.setSize=function(L,H,Y=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=L,N=H,e.width=Math.floor(L*k),e.height=Math.floor(H*k),Y===!0&&(e.style.width=L+"px",e.style.height=H+"px"),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(P*k,N*k).floor()},this.setDrawingBufferSize=function(L,H,Y){P=L,N=H,k=Y,e.width=Math.floor(L*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,L,H)},this.getCurrentViewport=function(L){return L.copy(b)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,H,Y,K){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,H,Y,K),vt.viewport(b.copy(X).multiplyScalar(k).floor())},this.getScissor=function(L){return L.copy($)},this.setScissor=function(L,H,Y,K){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,H,Y,K),vt.scissor(U.copy($).multiplyScalar(k).floor())},this.getScissorTest=function(){return rt},this.setScissorTest=function(L){vt.setScissorTest(rt=L)},this.setOpaqueSort=function(L){W=L},this.setTransparentSort=function(L){G=L},this.getClearColor=function(L){return L.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(L=!0,H=!0,Y=!0){let K=0;if(L){let q=!1;if(T!==null){const dt=T.texture.format;q=dt===pd||dt===dd||dt===fd}if(q){const dt=T.texture.type,Mt=dt===Ri||dt===Mi||dt===Rc||dt===ns||dt===hd||dt===ud,Rt=qt.getClearColor(),Nt=qt.getClearAlpha(),Vt=Rt.r,Ft=Rt.g,kt=Rt.b;Mt?(p[0]=Vt,p[1]=Ft,p[2]=kt,p[3]=Nt,V.clearBufferuiv(V.COLOR,0,p)):(g[0]=Vt,g[1]=Ft,g[2]=kt,g[3]=Nt,V.clearBufferiv(V.COLOR,0,g))}else K|=V.COLOR_BUFFER_BIT}H&&(K|=V.DEPTH_BUFFER_BIT),Y&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Et.dispose(),Tt.dispose(),w.dispose(),B.dispose(),it.dispose(),Ot.dispose(),Zt.dispose(),mt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",We),Gt.removeEventListener("sessionend",oe),Q&&(Q.dispose(),Q=null),Xe.stop()};function at(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const L=ce.autoReset,H=st.enabled,Y=st.autoUpdate,K=st.needsUpdate,q=st.type;ue(),ce.autoReset=L,st.enabled=H,st.autoUpdate=Y,st.needsUpdate=K,st.type=q}function ct(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ht(L){const H=L.target;H.removeEventListener("dispose",ht),It(H)}function It(L){Lt(L),Tt.remove(L)}function Lt(L){const H=Tt.get(L).programs;H!==void 0&&(H.forEach(function(Y){mt.releaseProgram(Y)}),L.isShaderMaterial&&mt.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,Y,K,q,dt){H===null&&(H=gt);const Mt=q.isMesh&&q.matrixWorld.determinant()<0,Rt=B0(L,H,Y,K,q);vt.setMaterial(K,Mt);let Nt=Y.index,Vt=1;if(K.wireframe===!0){if(Nt=et.getWireframeAttribute(Y),Nt===void 0)return;Vt=2}const Ft=Y.drawRange,kt=Y.attributes.position;let Me=Ft.start*Vt,en=(Ft.start+Ft.count)*Vt;dt!==null&&(Me=Math.max(Me,dt.start*Vt),en=Math.min(en,(dt.start+dt.count)*Vt)),Nt!==null?(Me=Math.max(Me,0),en=Math.min(en,Nt.count)):kt!=null&&(Me=Math.max(Me,0),en=Math.min(en,kt.count));const Re=en-Me;if(Re<0||Re===1/0)return;Ot.setup(q,K,Rt,Y,Nt);let Hn,de=At;if(Nt!==null&&(Hn=nt.get(Nt),de=St,de.setIndex(Hn)),q.isMesh)K.wireframe===!0?(vt.setLineWidth(K.wireframeLinewidth*Dt()),de.setMode(V.LINES)):de.setMode(V.TRIANGLES);else if(q.isLine){let Wt=K.linewidth;Wt===void 0&&(Wt=1),vt.setLineWidth(Wt*Dt()),q.isLineSegments?de.setMode(V.LINES):q.isLineLoop?de.setMode(V.LINE_LOOP):de.setMode(V.LINE_STRIP)}else q.isPoints?de.setMode(V.POINTS):q.isSprite&&de.setMode(V.TRIANGLES);if(q.isBatchedMesh)de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)de.renderInstances(Me,Re,q.count);else if(Y.isInstancedBufferGeometry){const Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Bo=Math.min(Y.instanceCount,Wt);de.renderInstances(Me,Re,Bo)}else de.render(Me,Re)};function re(L,H,Y){L.transparent===!0&&L.side===He&&L.forceSinglePass===!1?(L.side=Je,L.needsUpdate=!0,ra(L,H,Y),L.side=Pi,L.needsUpdate=!0,ra(L,H,Y),L.side=He):ra(L,H,Y)}this.compile=function(L,H,Y=null){Y===null&&(Y=L),m=Et.get(Y),m.init(),y.push(m),Y.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),L!==Y&&L.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(v._useLegacyLights);const K=new Set;return L.traverse(function(q){const dt=q.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){const Rt=dt[Mt];re(Rt,Y,q),K.add(Rt)}else re(dt,Y,q),K.add(dt)}),y.pop(),m=null,K},this.compileAsync=function(L,H,Y=null){const K=this.compile(L,H,Y);return new Promise(q=>{function dt(){if(K.forEach(function(Mt){Tt.get(Mt).currentProgram.isReady()&&K.delete(Mt)}),K.size===0){q(L);return}setTimeout(dt,10)}_t.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ae=null;function Le(L){ae&&ae(L)}function We(){Xe.stop()}function oe(){Xe.start()}const Xe=new Ld;Xe.setAnimationLoop(Le),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(L){ae=L,Gt.setAnimationLoop(L),L===null?Xe.stop():Xe.start()},Gt.addEventListener("sessionstart",We),Gt.addEventListener("sessionend",oe),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(H),H=Gt.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,H,T),m=Et.get(L,y.length),m.init(),y.push(m),tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z.setFromProjectionMatrix(tt),J=this.localClippingEnabled,j=wt.init(this.clippingPlanes,J),_=ft.get(L,d.length),_.init(),d.push(_),Rn(L,H,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(W,G),this.info.render.frame++,j===!0&&wt.beginShadows();const Y=m.state.shadowsArray;if(st.render(Y,L,H),j===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),qt.render(_,L),m.setupLights(v._useLegacyLights),H.isArrayCamera){const K=H.cameras;for(let q=0,dt=K.length;q<dt;q++){const Mt=K[q];gh(_,L,Mt,Mt.viewport)}}else gh(_,L,H);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(v,L,H),Ot.resetDefaultState(),C=-1,x=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function Rn(L,H,Y,K){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||z.intersectsSprite(L)){K&&yt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(tt);const Mt=it.update(L),Rt=L.material;Rt.visible&&_.push(L,Mt,Rt,Y,yt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||z.intersectsObject(L))){const Mt=it.update(L),Rt=L.material;if(K&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),yt.copy(L.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),yt.copy(Mt.boundingSphere.center)),yt.applyMatrix4(L.matrixWorld).applyMatrix4(tt)),Array.isArray(Rt)){const Nt=Mt.groups;for(let Vt=0,Ft=Nt.length;Vt<Ft;Vt++){const kt=Nt[Vt],Me=Rt[kt.materialIndex];Me&&Me.visible&&_.push(L,Mt,Me,Y,yt.z,kt)}}else Rt.visible&&_.push(L,Mt,Rt,Y,yt.z,null)}}const dt=L.children;for(let Mt=0,Rt=dt.length;Mt<Rt;Mt++)Rn(dt[Mt],H,Y,K)}function gh(L,H,Y,K){const q=L.opaque,dt=L.transmissive,Mt=L.transparent;m.setupLightsView(Y),j===!0&&wt.setGlobalState(v.clippingPlanes,Y),dt.length>0&&k0(q,dt,H,Y),K&&vt.viewport(b.copy(K)),q.length>0&&sa(q,H,Y),dt.length>0&&sa(dt,H,Y),Mt.length>0&&sa(Mt,H,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function k0(L,H,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;const dt=bt.isWebGL2;Q===null&&(Q=new us(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")?Vr:Ri,minFilter:Hr,samples:dt?4:0})),v.getDrawingBufferSize(xt),dt?Q.setSize(xt.x,xt.y):Q.setSize(fo(xt.x),fo(xt.y));const Mt=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor(D),E=v.getClearAlpha(),E<1&&v.setClearColor(16777215,.5),v.clear();const Rt=v.toneMapping;v.toneMapping=Li,sa(L,Y,K),R.updateMultisampleRenderTarget(Q),R.updateRenderTargetMipmap(Q);let Nt=!1;for(let Vt=0,Ft=H.length;Vt<Ft;Vt++){const kt=H[Vt],Me=kt.object,en=kt.geometry,Re=kt.material,Hn=kt.group;if(Re.side===He&&Me.layers.test(K.layers)){const de=Re.side;Re.side=Je,Re.needsUpdate=!0,_h(Me,Y,K,en,Re,Hn),Re.side=de,Re.needsUpdate=!0,Nt=!0}}Nt===!0&&(R.updateMultisampleRenderTarget(Q),R.updateRenderTargetMipmap(Q)),v.setRenderTarget(Mt),v.setClearColor(D,E),v.toneMapping=Rt}function sa(L,H,Y){const K=H.isScene===!0?H.overrideMaterial:null;for(let q=0,dt=L.length;q<dt;q++){const Mt=L[q],Rt=Mt.object,Nt=Mt.geometry,Vt=K===null?Mt.material:K,Ft=Mt.group;Rt.layers.test(Y.layers)&&_h(Rt,H,Y,Nt,Vt,Ft)}}function _h(L,H,Y,K,q,dt){L.onBeforeRender(v,H,Y,K,q,dt),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(v,H,Y,K,L,dt),q.transparent===!0&&q.side===He&&q.forceSinglePass===!1?(q.side=Je,q.needsUpdate=!0,v.renderBufferDirect(Y,H,K,q,L,dt),q.side=Pi,q.needsUpdate=!0,v.renderBufferDirect(Y,H,K,q,L,dt),q.side=He):v.renderBufferDirect(Y,H,K,q,L,dt),L.onAfterRender(v,H,Y,K,q,dt)}function ra(L,H,Y){H.isScene!==!0&&(H=gt);const K=Tt.get(L),q=m.state.lights,dt=m.state.shadowsArray,Mt=q.state.version,Rt=mt.getParameters(L,q.state,dt,H,Y),Nt=mt.getProgramCacheKey(Rt);let Vt=K.programs;K.environment=L.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(L.isMeshStandardMaterial?B:w).get(L.envMap||K.environment),Vt===void 0&&(L.addEventListener("dispose",ht),Vt=new Map,K.programs=Vt);let Ft=Vt.get(Nt);if(Ft!==void 0){if(K.currentProgram===Ft&&K.lightsStateVersion===Mt)return xh(L,Rt),Ft}else Rt.uniforms=mt.getUniforms(L),L.onBuild(Y,Rt,v),L.onBeforeCompile(Rt,v),Ft=mt.acquireProgram(Rt,Nt),Vt.set(Nt,Ft),K.uniforms=Rt.uniforms;const kt=K.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(kt.clippingPlanes=wt.uniform),xh(L,Rt),K.needsLights=H0(L),K.lightsStateVersion=Mt,K.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.lightProbe.value=q.state.probe,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.directionalShadowMap.value=q.state.directionalShadowMap,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotShadowMap.value=q.state.spotShadowMap,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMap.value=q.state.pointShadowMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Ft,K.uniformsList=null,Ft}function vh(L){if(L.uniformsList===null){const H=L.currentProgram.getUniforms();L.uniformsList=Ja.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function xh(L,H){const Y=Tt.get(L);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function B0(L,H,Y,K,q){H.isScene!==!0&&(H=gt),R.resetTextureUnits();const dt=H.fog,Mt=K.isMeshStandardMaterial?H.environment:null,Rt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:oi,Nt=(K.isMeshStandardMaterial?B:w).get(K.envMap||Mt),Vt=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ft=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),kt=!!Y.morphAttributes.position,Me=!!Y.morphAttributes.normal,en=!!Y.morphAttributes.color;let Re=Li;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Re=v.toneMapping);const Hn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,de=Hn!==void 0?Hn.length:0,Wt=Tt.get(K),Bo=m.state.lights;if(j===!0&&(J===!0||L!==x)){const cn=L===x&&K.id===C;wt.setState(K,L,cn)}let ve=!1;K.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Bo.state.version||Wt.outputColorSpace!==Rt||q.isBatchedMesh&&Wt.batching===!1||!q.isBatchedMesh&&Wt.batching===!0||q.isInstancedMesh&&Wt.instancing===!1||!q.isInstancedMesh&&Wt.instancing===!0||q.isSkinnedMesh&&Wt.skinning===!1||!q.isSkinnedMesh&&Wt.skinning===!0||q.isInstancedMesh&&Wt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Wt.instancingColor===!1&&q.instanceColor!==null||Wt.envMap!==Nt||K.fog===!0&&Wt.fog!==dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==wt.numPlanes||Wt.numIntersection!==wt.numIntersection)||Wt.vertexAlphas!==Vt||Wt.vertexTangents!==Ft||Wt.morphTargets!==kt||Wt.morphNormals!==Me||Wt.morphColors!==en||Wt.toneMapping!==Re||bt.isWebGL2===!0&&Wt.morphTargetsCount!==de)&&(ve=!0):(ve=!0,Wt.__version=K.version);let Ni=Wt.currentProgram;ve===!0&&(Ni=ra(K,H,q));let yh=!1,gr=!1,zo=!1;const Oe=Ni.getUniforms(),Oi=Wt.uniforms;if(vt.useProgram(Ni.program)&&(yh=!0,gr=!0,zo=!0),K.id!==C&&(C=K.id,gr=!0),yh||x!==L){Oe.setValue(V,"projectionMatrix",L.projectionMatrix),Oe.setValue(V,"viewMatrix",L.matrixWorldInverse);const cn=Oe.map.cameraPosition;cn!==void 0&&cn.setValue(V,yt.setFromMatrixPosition(L.matrixWorld)),bt.logarithmicDepthBuffer&&Oe.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Oe.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),x!==L&&(x=L,gr=!0,zo=!0)}if(q.isSkinnedMesh){Oe.setOptional(V,q,"bindMatrix"),Oe.setOptional(V,q,"bindMatrixInverse");const cn=q.skeleton;cn&&(bt.floatVertexTextures?(cn.boneTexture===null&&cn.computeBoneTexture(),Oe.setValue(V,"boneTexture",cn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Oe.setOptional(V,q,"batchingTexture"),Oe.setValue(V,"batchingTexture",q._matricesTexture,R));const Ho=Y.morphAttributes;if((Ho.position!==void 0||Ho.normal!==void 0||Ho.color!==void 0&&bt.isWebGL2===!0)&&Ut.update(q,Y,Ni),(gr||Wt.receiveShadow!==q.receiveShadow)&&(Wt.receiveShadow=q.receiveShadow,Oe.setValue(V,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Oi.envMap.value=Nt,Oi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),gr&&(Oe.setValue(V,"toneMappingExposure",v.toneMappingExposure),Wt.needsLights&&z0(Oi,zo),dt&&K.fog===!0&&lt.refreshFogUniforms(Oi,dt),lt.refreshMaterialUniforms(Oi,K,k,N,Q),Ja.upload(V,vh(Wt),Oi,R)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ja.upload(V,vh(Wt),Oi,R),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Oe.setValue(V,"center",q.center),Oe.setValue(V,"modelViewMatrix",q.modelViewMatrix),Oe.setValue(V,"normalMatrix",q.normalMatrix),Oe.setValue(V,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const cn=K.uniformsGroups;for(let Vo=0,V0=cn.length;Vo<V0;Vo++)if(bt.isWebGL2){const Mh=cn[Vo];Zt.update(Mh,Ni),Zt.bind(Mh,Ni)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ni}function z0(L,H){L.ambientLightColor.needsUpdate=H,L.lightProbe.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function H0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,H,Y){Tt.get(L.texture).__webglTexture=H,Tt.get(L.depthTexture).__webglTexture=Y;const K=Tt.get(L);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,H){const Y=Tt.get(L);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,Y=0){T=L,A=H,M=Y;let K=!0,q=null,dt=!1,Mt=!1;if(L){const Nt=Tt.get(L);Nt.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(V.FRAMEBUFFER,null),K=!1):Nt.__webglFramebuffer===void 0?R.setupRenderTarget(L):Nt.__hasExternalTextures&&R.rebindTextures(L,Tt.get(L.texture).__webglTexture,Tt.get(L.depthTexture).__webglTexture);const Vt=L.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const Ft=Tt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ft[H])?q=Ft[H][Y]:q=Ft[H],dt=!0):bt.isWebGL2&&L.samples>0&&R.useMultisampledRTT(L)===!1?q=Tt.get(L).__webglMultisampledFramebuffer:Array.isArray(Ft)?q=Ft[Y]:q=Ft,b.copy(L.viewport),U.copy(L.scissor),F=L.scissorTest}else b.copy(X).multiplyScalar(k).floor(),U.copy($).multiplyScalar(k).floor(),F=rt;if(vt.bindFramebuffer(V.FRAMEBUFFER,q)&&bt.drawBuffers&&K&&vt.drawBuffers(L,q),vt.viewport(b),vt.scissor(U),vt.setScissorTest(F),dt){const Nt=Tt.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Nt.__webglTexture,Y)}else if(Mt){const Nt=Tt.get(L.texture),Vt=H||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.__webglTexture,Y||0,Vt)}C=-1},this.readRenderTargetPixels=function(L,H,Y,K,q,dt,Mt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Tt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){vt.bindFramebuffer(V.FRAMEBUFFER,Rt);try{const Nt=L.texture,Vt=Nt.format,Ft=Nt.type;if(Vt!==gn&&pt.convert(Vt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const kt=Ft===Vr&&(_t.has("EXT_color_buffer_half_float")||bt.isWebGL2&&_t.has("EXT_color_buffer_float"));if(Ft!==Ri&&pt.convert(Ft)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ft===ii&&(bt.isWebGL2||_t.has("OES_texture_float")||_t.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-K&&Y>=0&&Y<=L.height-q&&V.readPixels(H,Y,K,q,pt.convert(Vt),pt.convert(Ft),dt)}finally{const Nt=T!==null?Tt.get(T).__webglFramebuffer:null;vt.bindFramebuffer(V.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(L,H,Y=0){const K=Math.pow(2,-Y),q=Math.floor(H.image.width*K),dt=Math.floor(H.image.height*K);R.setTexture2D(H,0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,L.x,L.y,q,dt),vt.unbindTexture()},this.copyTextureToTexture=function(L,H,Y,K=0){const q=H.image.width,dt=H.image.height,Mt=pt.convert(Y.format),Rt=pt.convert(Y.type);R.setTexture2D(Y,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment),H.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,K,L.x,L.y,q,dt,Mt,Rt,H.image.data):H.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,K,L.x,L.y,H.mipmaps[0].width,H.mipmaps[0].height,Mt,H.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,K,L.x,L.y,Mt,Rt,H.image),K===0&&Y.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(L,H,Y,K,q=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const dt=L.max.x-L.min.x+1,Mt=L.max.y-L.min.y+1,Rt=L.max.z-L.min.z+1,Nt=pt.convert(K.format),Vt=pt.convert(K.type);let Ft;if(K.isData3DTexture)R.setTexture3D(K,0),Ft=V.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)R.setTexture2DArray(K,0),Ft=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const kt=V.getParameter(V.UNPACK_ROW_LENGTH),Me=V.getParameter(V.UNPACK_IMAGE_HEIGHT),en=V.getParameter(V.UNPACK_SKIP_PIXELS),Re=V.getParameter(V.UNPACK_SKIP_ROWS),Hn=V.getParameter(V.UNPACK_SKIP_IMAGES),de=Y.isCompressedTexture?Y.mipmaps[q]:Y.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,de.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,de.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,L.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,L.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,L.min.z),Y.isDataTexture||Y.isData3DTexture?V.texSubImage3D(Ft,q,H.x,H.y,H.z,dt,Mt,Rt,Nt,Vt,de.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(Ft,q,H.x,H.y,H.z,dt,Mt,Rt,Nt,de.data)):V.texSubImage3D(Ft,q,H.x,H.y,H.z,dt,Mt,Rt,Nt,Vt,de),V.pixelStorei(V.UNPACK_ROW_LENGTH,kt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Me),V.pixelStorei(V.UNPACK_SKIP_PIXELS,en),V.pixelStorei(V.UNPACK_SKIP_ROWS,Re),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Hn),q===0&&K.generateMipmaps&&V.generateMipmap(Ft),vt.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?R.setTextureCube(L,0):L.isData3DTexture?R.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?R.setTexture2DArray(L,0):R.setTexture2D(L,0),vt.unbindTexture()},this.resetState=function(){A=0,M=0,T=null,vt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Cc?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===Ao?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ie?ss:gd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ss?Ie:oi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class fy extends Od{}fy.prototype.isWebGL1Renderer=!0;class Oc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=i}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fc extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class dy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ql,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new I;class po{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new po(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fd extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cs;const Mr=new I,Ps=new I,Is=new I,Ds=new ut,Sr=new ut,kd=new $t,La=new I,br=new I,Ra=new I,Wu=new ut,xl=new ut,Xu=new ut;class py extends _e{constructor(t=new Fd){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new dy(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new po(i,3,0,!1)),Cs.setAttribute("uv",new po(i,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Is.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Ca(La.set(-.5,-.5,0),Is,a,Ps,s,r),Ca(br.set(.5,-.5,0),Is,a,Ps,s,r),Ca(Ra.set(.5,.5,0),Is,a,Ps,s,r),Wu.set(0,0),xl.set(1,0),Xu.set(1,1);let o=t.ray.intersectTriangle(La,br,Ra,!1,Mr);if(o===null&&(Ca(br.set(-.5,.5,0),Is,a,Ps,s,r),xl.set(0,1),o=t.ray.intersectTriangle(La,Ra,br,!1,Mr),o===null))return;const c=t.ray.origin.distanceTo(Mr);c<t.near||c>t.far||e.push({distance:c,point:Mr.clone(),uv:pn.getInterpolation(Mr,La,br,Ra,Wu,xl,Xu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ca(n,t,e,i,s,r){Ds.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Sr.x=r*Ds.x-s*Ds.y,Sr.y=s*Ds.x+r*Ds.y):Sr.copy(Ds),n.copy(t),n.x+=Sr.x,n.y+=Sr.y,n.applyMatrix4(kd)}const qu=new I,$u=new se,Yu=new se,my=new I,Ku=new $t,Pa=new I,yl=new Ln,ju=new $t,Ml=new Qr;class gy extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lh,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(s),t.ray.intersectsSphere(yl)!==!1&&(ju.copy(s).invert(),Ml.copy(t.ray).applyMatrix4(ju),!(this.boundingBox!==null&&Ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ml)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;$u.fromBufferAttribute(s.attributes.skinIndex,t),Yu.fromBufferAttribute(s.attributes.skinWeight,t),qu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Yu.getComponent(r);if(a!==0){const o=$u.getComponent(r);Ku.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(my.copy(qu).applyMatrix4(Ku),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Bd extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class _y extends Ge{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ne,h=Ne,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qu=new $t,vy=new $t;class kc{constructor(t=[],e=[]){this.uuid=_n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:vy;Qu.multiplyMatrices(o,e[r]),Qu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new kc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new _y(e,t,t,gn,ii);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Bd),this.bones.push(a),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=i[s];t.boneInverses.push(o.toArray())}return t}}class Zu extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Us=new $t,Ju=new $t,Ia=[],tf=new li,xy=new $t,wr=new le,Er=new Ln;class yb extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zu(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xy)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),tf.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(tf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Er.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Ju.multiplyMatrices(i,Us),wr.matrixWorld=Ju,wr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){const c=Ia[a];c.instanceId=r,c.object=this,e.push(c)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zu(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class yy extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ef=new I,nf=new I,sf=new $t,Sl=new Qr,Da=new Ln;class zd extends _e{constructor(t=new Ue,e=new yy){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ef.fromBufferAttribute(e,s-1),nf.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ef.distanceTo(nf);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;sf.copy(s).invert(),Sl.copy(t.ray).applyMatrix4(sf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,h=new I,u=new I,f=new I,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const d=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let v=d,S=y-1;v<S;v+=p){const A=g.getX(v),M=g.getX(v+1);if(l.fromBufferAttribute(m,A),h.fromBufferAttribute(m,M),Sl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const C=t.ray.origin.distanceTo(f);C<t.near||C>t.far||e.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let v=d,S=y-1;v<S;v+=p){if(l.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),Sl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const M=t.ray.origin.distanceTo(f);M<t.near||M>t.far||e.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const rf=new I,af=new I;class Mb extends zd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rf.fromBufferAttribute(e,s),af.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rf.distanceTo(af);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sb extends zd{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Hd extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const of=new $t,nc=new Qr,Ua=new Ln,Na=new I;class My extends _e{constructor(t=new Ue,e=new Hd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;of.copy(s).invert(),nc.copy(t.ray).applyMatrix4(of);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const m=l.getX(g);Na.fromBufferAttribute(u,m),lf(Na,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Na.fromBufferAttribute(u,g),lf(Na,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function lf(n,t,e,i,s,r,a){const o=nc.distanceSqToPoint(n);if(o<e){const c=new I;nc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}class Vd extends Ge{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,s=[],r=[],a=[],o=new I,c=new $t;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(De(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(De(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bc extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){const i=e||new ut,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sy extends Bc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Oa=new I,bl=new zc,wl=new zc,El=new zc;class by extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),l=Oa);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),bl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),wl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),El.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),wl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),El.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(bl.calc(c),wl.calc(c),El.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cf(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function wy(n,t){const e=1-n;return e*e*t}function Ey(n,t){return 2*(1-n)*n*t}function Ty(n,t){return n*n*t}function Nr(n,t,e,i){return wy(n,t)+Ey(n,e)+Ty(n,i)}function Ay(n,t){const e=1-n;return e*e*e*t}function Ly(n,t){const e=1-n;return 3*e*e*n*t}function Ry(n,t){return 3*(1-n)*n*n*t}function Cy(n,t){return n*n*n*t}function Or(n,t,e,i,s){return Ay(n,t)+Ly(n,e)+Ry(n,i)+Cy(n,s)}class Gd extends Bn{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Py extends Bn{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y),Or(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wd extends Bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iy extends Bn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xd extends Bn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dy extends Bn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y),Nr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qd extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(cf(o,c.x,l.x,h.x,u.x),cf(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var hf=Object.freeze({__proto__:null,ArcCurve:Sy,CatmullRomCurve3:by,CubicBezierCurve:Gd,CubicBezierCurve3:Py,EllipseCurve:Bc,LineCurve:Wd,LineCurve3:Iy,QuadraticBezierCurve:Xd,QuadraticBezierCurve3:Dy,SplineCurve:qd});class Uy extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hf[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new hf[s.type]().fromJSON(s))}return this}}class uf extends Uy{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Wd(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Xd(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new Gd(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new qd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new Bc(t,e,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class $d extends Ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $d(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wr extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let d=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function y(){const S=new I,A=new I;let M=0;const T=(e-t)/i;for(let C=0;C<=r;C++){const x=[],b=C/r,U=b*(e-t)+t;for(let F=0;F<=s;F++){const D=F/s,E=D*c+o,P=Math.sin(E),N=Math.cos(E);A.x=U*P,A.y=-b*i+m,A.z=U*N,u.push(A.x,A.y,A.z),S.set(P,T,N).normalize(),f.push(S.x,S.y,S.z),p.push(D,1-b),x.push(g++)}_.push(x)}for(let C=0;C<s;C++)for(let x=0;x<r;x++){const b=_[x][C],U=_[x+1][C],F=_[x+1][C+1],D=_[x][C+1];h.push(b,U,D),h.push(U,F,D),M+=6}l.addGroup(d,M,0),d+=M}function v(S){const A=g,M=new ut,T=new I;let C=0;const x=S===!0?t:e,b=S===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;const U=g;for(let F=0;F<=s;F++){const E=F/s*c+o,P=Math.cos(E),N=Math.sin(E);T.x=x*N,T.y=m*b,T.z=x*P,u.push(T.x,T.y,T.z),f.push(0,b,0),M.x=P*.5+.5,M.y=N*.5*b+.5,p.push(M.x,M.y),g++}for(let F=0;F<s;F++){const D=A+F,E=U+F;S===!0?h.push(E,E+1,D):h.push(E+1,E,D),C+=3}l.addGroup(d,C,S===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hc extends Wr{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Hc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yd extends uf{constructor(t){super(t),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new uf().fromJSON(s))}return this}}const Ny={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Kd(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,p;if(i&&(r=zy(n,t,r,e)),n.length>80*e){o=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Xr(r,a,e,o,c,p,0),a}};function Kd(n,t,e,i,s){let r,a;if(s===Qy(n,t,e,i)>0)for(r=t;r<e;r+=i)a=ff(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=ff(r,n[r],n[r+1],a);return a&&Co(a,a.next)&&($r(a),a=a.next),a}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Co(e,e.next)||ge(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Xy(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Fy(n,i,s,r):Oy(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),$r(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=ky(ds(n),t,e),Xr(n,t,e,i,s,r,2)):a===2&&By(n,t,e,i,s,r):Xr(ds(n),t,e,i,s,r,1);break}}}function Oy(n){const t=n.prev,e=n,i=n.next;if(ge(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Xs(s,o,r,c,a,l,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fy(n,t,e,i){const s=n.prev,r=n,a=n.next;if(ge(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=ic(p,g,t,e,i),y=ic(_,m,t,e,i);let v=n.prevZ,S=n.nextZ;for(;v&&v.z>=d&&S&&S.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Xs(o,h,c,u,l,f,v.x,v.y)&&ge(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Xs(o,h,c,u,l,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Xs(o,h,c,u,l,f,v.x,v.y)&&ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=y;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Xs(o,h,c,u,l,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ky(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Co(s,r)&&jd(s,i,i.next,r)&&qr(s,r)&&qr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),$r(i),$r(i.next),i=n=r),i=i.next}while(i!==n);return ds(i)}function By(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yy(a,o)){let c=Qd(a,o);a=ds(a,a.next),c=ds(c,c.next),Xr(a,t,e,i,s,r,0),Xr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function zy(n,t,e,i){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Kd(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push($y(l));for(s.sort(Hy),r=0;r<s.length;r++)e=Vy(s[r],e);return e}function Hy(n,t){return n.x-t.x}function Vy(n,t){const e=Gy(n,t);if(!e)return t;const i=Qd(e,n);return ds(i,i.next),ds(e,e.next)}function Gy(n,t){let e=t,i=-1/0,s;const r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Xs(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),qr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Wy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Wy(n,t){return ge(n.prev,n,t.prev)<0&&ge(t.next,n,n.next)<0}function Xy(n,t,e,i){let s=n;do s.z===0&&(s.z=ic(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qy(s)}function qy(n){let t,e,i,s,r,a,o,c,l=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(a>1);return n}function ic(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $y(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Yy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ky(n,t)&&(qr(n,t)&&qr(t,n)&&jy(n,t)&&(ge(n.prev,n,t.prev)||ge(n,t.prev,t))||Co(n,t)&&ge(n.prev,n,n.next)>0&&ge(t.prev,t,t.next)>0)}function ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Co(n,t){return n.x===t.x&&n.y===t.y}function jd(n,t,e,i){const s=ka(ge(n,t,e)),r=ka(ge(n,t,i)),a=ka(ge(e,i,n)),o=ka(ge(e,i,t));return!!(s!==r&&a!==o||s===0&&Fa(n,e,t)||r===0&&Fa(n,i,t)||a===0&&Fa(e,n,i)||o===0&&Fa(e,t,i))}function Fa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ka(n){return n>0?1:n<0?-1:0}function Ky(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&jd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qr(n,t){return ge(n.prev,n,n.next)<0?ge(n,t,n.next)>=0&&ge(n,n.prev,t)>=0:ge(n,t,n.prev)<0||ge(n,n.next,t)<0}function jy(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qd(n,t){const e=new sc(n.i,n.x,n.y),i=new sc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ff(n,t,e,i){const s=new sc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $r(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qy(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Fr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Fr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];df(t),pf(i,t);let a=t.length;e.forEach(df);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,pf(i,e[c]);const o=Ny.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function df(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Vc extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,p=new I,g=new ut;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const d=r+m/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let d=0;d<i;d++){const y=d+m,v=y,S=y+i+1,A=y+i+2,M=y+1;o.push(v,S,M),o.push(S,A,M)}}this.setIndex(o),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Gc extends Ue{constructor(t=new Yd([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let p=f.shape;const g=f.holes;Fr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const y=g[m];Fr.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=Fr.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const y=g[m];p=p.concat(y)}for(let m=0,d=p.length;m<d;m++){const y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,d=_.length;m<d;m++){const y=_[m],v=y[0]+u,S=y[1]+u,A=y[2]+u;i.push(v,S,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Zy(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}return new Gc(i,t.curveSegments)}}function Zy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Wc extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,f=new I,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const y=[],v=d/i;let S=0;d===0&&a===0?S=.5/e:d===i&&c===Math.PI&&(S=-.5/e);for(let A=0;A<=e;A++){const M=A/e;u.x=-t*Math.cos(s+M*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+M*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(M+S,1-v),y.push(l++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){const v=h[d][y+1],S=h[d][y],A=h[d+1][y],M=h[d+1][y+1];(d!==0||a>0)&&p.push(v,S,M),(d!==i-1||c<Math.PI)&&p.push(S,A,M)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zn extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bb extends Zn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Ba(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function t2(n){function t(s,r){return n[s]-n[r]}const e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function mf(n,t,e){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=n[o+c]}return s}function Zd(n,t,e,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=n[s++];while(r!==void 0)}class Po{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){const o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){const o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class e2 extends Po{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,i){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nu:r=t,o=2*e-i;break;case iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nu:a=t,c=2*i-e;break;case iu:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}const l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,S=p*m-p*_;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+y*a[l+A]+v*a[c+A]+S*a[u+A];return r}}class n2 extends Po{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class i2 extends Po{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class zn{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ba(e,this.TimeBufferType),this.values=Ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ba(t.times,Array),values:Ba(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new i2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new n2(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new e2(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Jy(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{const u=o*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){const _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=oo;class fr extends zn{}fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=ao;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Jd extends zn{}Jd.prototype.ValueTypeName="color";class mo extends zn{}mo.prototype.ValueTypeName="number";class s2 extends Po{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e);let l=t*o;for(let h=l+o;l!==h;l+=4)be.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Jr extends zn{InterpolantFactoryMethodLinear(t){return new s2(this.times,this.values,this.getValueSize(),t)}}Jr.prototype.ValueTypeName="quaternion";Jr.prototype.DefaultInterpolation=oo;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;class dr extends zn{}dr.prototype.ValueTypeName="string";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=ao;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class go extends zn{}go.prototype.ValueTypeName="vector";class wb{constructor(t,e=-1,i,s=Om){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=_n(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(a2(i[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=i.length;r!==a;++r)e.push(zn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(t,e,i,s){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=t2(c);c=mf(c,1,h),l=mf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new mo(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,i));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(u,f,p,g,_){if(p.length!==0){const m=[],d=[];Zd(p,m,d,g),m.length!==0&&_.push(new u(f,m,d))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)p[f[g].morphTargets[_]]=-1;for(const _ in p){const m=[],d=[];for(let y=0;y!==f[g].morphTargets.length;++y){const v=f[g];m.push(v.time),d.push(v.morphTarget===_?1:0)}s.push(new mo(".morphTargetInfluence["+_+"]",m,d))}c=p.length*a}else{const p=".bones["+e[u].name+"]";i(go,p+".position",f,"pos",s),i(Jr,p+".quaternion",f,"rot",s),i(go,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,s=t.length;i!==s;++i){const r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function r2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mo;case"vector":case"vector2":case"vector3":case"vector4":return go;case"color":return Jd;case"quaternion":return Jr;case"bool":case"boolean":return fr;case"string":return dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function a2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=r2(n.type);if(n.times===void 0){const e=[],i=[];Zd(n.keys,e,i,"value"),n.times=e,n.values=i}return t.parse!==void 0?t.parse(n):new t(n.name,n.times,n.values,n.interpolation)}const Si={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class o2{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const l2=new o2;class ta{constructor(t){this.manager=t!==void 0?t:l2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ta.DEFAULT_MATERIAL_NAME="__DEFAULT";const $n={};class c2 extends Error{constructor(t,e){super(t),this.response=e}}class Eb extends ta{constructor(t){super(t)}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Si.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if($n[t]!==void 0){$n[t].push({onLoad:e,onProgress:i,onError:s});return}$n[t]=[],$n[t].push({onLoad:e,onProgress:i,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=$n[t],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),p=f?parseInt(f):0,g=p!==0;let _=0;const m=new ReadableStream({start(d){y();function y(){u.read().then(({done:v,value:S})=>{if(v)d.close();else{_+=S.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let M=0,T=h.length;M<T;M++){const C=h[M];C.onProgress&&C.onProgress(A)}d.enqueue(S),y()}})}}});return new Response(m)}else throw new c2(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Si.add(t,l);const h=$n[t];delete $n[t];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{const h=$n[t];if(h===void 0)throw this.manager.itemError(t),l;delete $n[t];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class h2 extends ta{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Si.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Gr("img");function c(){h(),Si.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Tb extends ta{constructor(t){super(t)}load(t,e,i,s){const r=new Ge,a=new h2(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Io extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class tp extends Io{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tl=new $t,gf=new I,_f=new I;class Xc{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class u2 extends Xc{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=ar*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ab extends Io{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new u2}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const vf=new $t,Tr=new I,Al=new I;class f2 extends Xc{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Tr),Al.copy(i.position),Al.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Al),i.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),vf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vf)}}class Lb extends Io{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new f2}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class d2 extends Xc{constructor(){super(new Rd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bi extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new d2}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Rb{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,s=t.length;i<s;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Cb extends ta{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Si.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Si.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Si.add(t,c),r.manager.itemStart(t)}}const qc="\\[\\]\\.:\\/",p2=new RegExp("["+qc+"]","g"),$c="[^"+qc+"]",m2="[^"+qc.replace("\\.","")+"]",g2=/((?:WC+[\/:])*)/.source.replace("WC",$c),_2=/(WCOD+)?/.source.replace("WCOD",m2),v2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),x2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),y2=new RegExp("^"+g2+_2+v2+x2+"$"),M2=["material","materials","bones","map"];class S2{constructor(t,e,i){const s=i||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class ne{constructor(t,e,i){this.path=e,this.parsedPath=i||ne.parseTrackName(e),this.node=ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new ne.Composite(t,e,i):new ne(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p2,"")}static parseTrackName(t){const e=y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);M2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ne.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[s];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ne.Composite=S2;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Pb{constructor(t,e,i=0,s=1/0){this.ray=new Qr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return rc(t,this,i,e),i.sort(xf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rc(t[s],this,i,e);return i.sort(xf),i}}function xf(n,t){return n.distance-t.distance}function rc(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)rc(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);const ep="legend-road.settings.v1",np={quality:"auto",volume:70,muted:!1,control:"standard",slow:"normal",matchMin:4,difficulty:"normal",installHintClosed:!1,tutorial:null};let to={...np};try{const n=JSON.parse(localStorage.getItem(ep)||"{}");(n.ver??1)<2&&n.matchMin===3&&(n.matchMin=4),to={...np,...n,ver:2}}catch{}const yf=new Set,Kt={get:n=>to[n],set(n,t){to[n]=t;try{localStorage.setItem(ep,JSON.stringify(to))}catch{}yf.forEach(e=>e(n,t))},onChange:n=>yf.add(n)};let ac=12345;const ip=n=>{ac=n},me=()=>(ac=ac*16807%2147483647)/2147483647,xe=(n,t)=>{const e=document.createElement("canvas");return e.width=n,e.height=t,e};let sp=1;const b2=n=>{sp=n};function Ke(n,t){const e=new Vd(n);return e.colorSpace=Ie,e.anisotropy=sp,t&&(e.wrapS=e.wrapT=ro),e}const w2={high:{dpr:2,shadow:!0},mid:{dpr:1.5,shadow:!0},low:{dpr:1,shadow:!1}};class E2{constructor(t){this.renderer=new Od({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=od,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.type=rd,b2(Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),this.scene=null,this.camera=null,this.update=null,this.level=Kt.get("quality")==="auto"?"high":Kt.get("quality"),this.fps=0,this._frames=[],this._autoChecked=0,this.apply(),addEventListener("resize",()=>this.resize()),Kt.onChange((e,i)=>{e==="quality"&&(this.level=i==="auto"?"high":i,this._autoChecked=0,this.apply())}),document.addEventListener("visibilitychange",()=>{document.hidden||(this._last=performance.now())}),this._last=performance.now(),this.renderer.setAnimationLoop(e=>this.tick(e))}apply(){const t=w2[this.level];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.shadowMap.enabled!==t.shadow&&(this.renderer.shadowMap.enabled=t.shadow,this.scene?.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),this.resize()}resize(){const{w:t,h:e}=Eo();this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}show(t,e,i){this.scene=t,this.camera=e,this.update=i,this.scene.traverse(s=>{s.material&&(s.material.needsUpdate=!0)}),this.resize()}frame(t){return this.update?.(t,0),this.resize(),this.renderer.render(this.scene,this.camera),this.renderer.domElement}clear(){this.scene=null,this.camera=null,this.update=null}tick(t){if(document.hidden||!this.scene||this.paused)return;const e=this.sheets;if(e&&(performance.now()<e.movingUntil||e.open>0&&(this._skip=!this._skip)))return;const i=Math.min(.05,(t-this._last)/1e3);this._last=t,this._frames.push(i),this._frames.length>60&&this._frames.shift(),this.fps=this._frames.length/this._frames.reduce((s,r)=>s+r,1e-4),this.update?.(i,t/1e3),this.renderer.render(this.scene,this.camera),Kt.get("quality")==="auto"&&this._frames.length===60&&t-this._autoChecked>2e3&&(this._autoChecked=t,this.fps<40&&this.level!=="low"&&(this.level=this.level==="high"?"mid":"low",this._frames=[],this.apply()))}}const T2={W:68,L:105},oc={night:{sky:["#0a1630","#142a52","#27406e"],fog:[660002,90,300],hemi:[13623551,2375724,1.25],sun:[16777215,2.1],fill:.7,lamps:1},"night-cloud":{sky:["#0b1220","#18233a","#2a3650"],fog:[922658,80,280],hemi:[13622514,2375724,1.2],sun:[16777215,2],fill:.7,lamps:1},"night-rain":{sky:["#070b14","#101828","#1e2a40"],fog:[1317930,45,210],hemi:[12635878,2243114,1.1],sun:[16054271,1.9],fill:.6,lamps:1,wet:1},"night-snow":{sky:["#0d1322","#1d2638","#36415a"],fog:[2765380,40,200],hemi:[14673652,3820100,1.35],sun:[16054271,1.9],fill:.7,lamps:1},sun:{sky:["#2f6fc4","#6ea6e4","#c4dcf2"],fog:[11848678,140,420],hemi:[14872319,3955248,1.15],sun:[16773336,2.7],fill:.45,lamps:0},cloud:{sky:["#6f7b8a","#9aa4b1","#c3c9d1"],fog:[11186876,110,360],hemi:[15265267,3952692,1.6],sun:[15922424,1],fill:.55,lamps:0,soft:1},rain:{sky:["#465060","#646e7c","#868f9b"],fog:[7239556,50,240],hemi:[13818598,3426350,1.45],sun:[15659768,.8],fill:.5,lamps:.55,soft:1,wet:1},snow:{sky:["#8c96a3","#b6bec8","#dde1e6"],fog:[13488857,45,220],hemi:[15791096,5925472,1.7],sun:[16054010,.9],fill:.55,lamps:.55,soft:1}},A2=(n,t)=>n?t&&t!=="sun"?`night-${t}`:"night":t&&oc[t]?t:"sun";function rp(n,t={}){const e=t.quality||"high",i=oc[A2(t.night!==!1,t.weather)]||oc.night,s=t.homeColors||["#d0111f","#a80d18","#e8323c"],r=e==="low"?10:20,{W:a,L:o}=T2;{const A=xe(8,512),M=A.getContext("2d"),T=M.createLinearGradient(0,0,0,512);T.addColorStop(0,i.sky[0]),T.addColorStop(.5,i.sky[1]),T.addColorStop(1,i.sky[2]),M.fillStyle=T,M.fillRect(0,0,8,512),n.background=Ke(A),n.fog=new Oc(i.fog[0],i.fog[1],i.fog[2])}{const A=xe(a*r,o*r),M=A.getContext("2d");for(let z=0;z<20;z++)M.fillStyle=z%2?"#2c8440":"#34964a",M.fillRect(0,z*o*r/20,a*r,o*r/20+1);const T=e==="low"?2e4:9e4;for(let z=0;z<T;z++)M.fillStyle=me()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.07)",M.fillRect(me()*a*r,me()*o*r,2,4);M.strokeStyle="rgba(255,255,255,0.95)",M.fillStyle="rgba(255,255,255,0.95)";const C=.12*r,x=C/2;M.lineWidth=C;const b=a*r/2,U=o*r/2,F=z=>b+z*r,D=z=>{M.beginPath(),z.forEach(([j,J],Q)=>Q?M.lineTo(j,J):M.moveTo(j,J)),M.stroke()},E=(z,j)=>{M.beginPath(),M.arc(z,j,.11*r,0,7),M.fill()};M.strokeRect(x,x,a*r-C,o*r-C),D([[0,U],[a*r,U]]),M.beginPath(),M.arc(b,U,9.15*r-x,0,7),M.stroke(),E(b,U);for(const[z,j,J]of[[0,0,0],[a*r,0,Math.PI/2],[a*r,o*r,Math.PI],[0,o*r,-Math.PI/2]])M.beginPath(),M.arc(z,j,1*r-x,J,J+Math.PI/2),M.stroke();const P=Math.asin((5.5*r-x)/(9.15*r-x));for(const z of[!0,!1]){const j=z?1:-1,J=z?0:o*r,Q=tt=>J+j*tt*r;D([[F(-20.16)+x,Q(0)],[F(-20.16)+x,Q(16.5)-j*x],[F(20.16)-x,Q(16.5)-j*x],[F(20.16)-x,Q(0)]]),D([[F(-9.16)+x,Q(0)],[F(-9.16)+x,Q(5.5)-j*x],[F(9.16)-x,Q(5.5)-j*x],[F(9.16)-x,Q(0)]]),E(b,Q(11)),M.beginPath(),M.arc(b,Q(11),9.15*r-x,z?P:Math.PI+P,z?Math.PI-P:-P),M.stroke()}const N=i.wet?{color:12897732,roughness:.5,metalness:.05}:{roughness:.92},k=new le(new En(a,o).rotateX(-Math.PI/2),new Zn({map:Ke(A),...N}));k.position.y=.01,k.receiveShadow=!0,n.add(k);const W=xe(256,256),G=W.getContext("2d");G.fillStyle="#2a7f3d",G.fillRect(0,0,256,256);for(let z=0;z<4e3;z++)G.fillStyle=me()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.08)",G.fillRect(me()*256,me()*256,2,4);const X=Ke(W,!0);X.repeat.set(14,18);const $=new le(new En(84,122).rotateX(-Math.PI/2),new Zn({map:X,...i.wet?{color:12897732,roughness:.55}:{roughness:.95}}));if($.receiveShadow=!0,n.add($),e!=="low"){const z=xe(256,256),j=z.getContext("2d");for(let tt=0;tt<2600;tt++)j.fillStyle=me()<.5?"rgba(210,255,170,0.16)":"rgba(0,40,10,0.2)",j.fillRect(me()*256,me()*256,1.5,5+me()*5);const J=Ke(z,!0);J.repeat.set(40,60);const Q=new le(new En(84,122).rotateX(-Math.PI/2),new Sn({map:J,transparent:!0,depthWrite:!1}));Q.position.y=.02,n.add(Q)}const rt=new le(new En(400,400).rotateX(-Math.PI/2),new Zn({color:2764602,roughness:1}));rt.position.y=-.02,n.add(rt)}const c={},l=(A,M)=>{const T=new Qi,C=new Zn({color:16777215,roughness:.4});for(const D of[-3.72,3.72]){const E=new le(new Wr(.06,.06,2.5,12),C);E.position.set(D,1.25,0),E.castShadow=!0,T.add(E)}const x=new le(new Wr(.06,.06,7.56,12).rotateZ(Math.PI/2),C);x.position.y=2.5,x.castShadow=!0,T.add(x);const b=xe(128,128),U=b.getContext("2d");U.strokeStyle="rgba(255,255,255,0.75)",U.lineWidth=3;for(let D=0;D<=128;D+=16)U.beginPath(),U.moveTo(D,0),U.lineTo(D,128),U.moveTo(0,D),U.lineTo(128,D),U.stroke();const F=(D,E,P,N,k,W,G)=>{const X=Ke(b,!0);X.repeat.set(D*2.2,E*2.2);const $=new le(new En(D,E),new Sn({map:X,transparent:!0,side:He,depthWrite:!1}));(c[A<0?"-":"+"]||=[]).push($.material),$.rotation.set(P,N,0),$.position.set(k,W,G),T.add($)};F(7.44,2.5,0,0,0,1.25,-2*M),F(7.44,2,Math.PI/2,0,0,2.5,-1*M),F(2,2.5,0,Math.PI/2,-3.72,1.25,-1*M),F(2,2.5,0,Math.PI/2,3.72,1.25,-1*M),T.position.z=A-Math.sign(A)*.06,n.add(T)};l(-o/2,1),l(o/2,-1);const h=44,u=62,f=18,p=10,g=A=>{const M=[],T=[[h-f,-44,-Math.PI/2],[h-f,u-f,0],[-26,u-f,Math.PI/2],[-26,-44,Math.PI]];for(const[C,x,b]of T)for(let U=0;U<=p;U++){const F=b+U/p*Math.PI/2;M.push([C+Math.cos(F)*(f+A),x+Math.sin(F)*(f+A)])}return M.push(M[0]),M},_=(A,M,T,C,x,b,U)=>{const F=g(A),D=g(T),E=g((A+T)/2),P=[],N=[],k=[];let W=0;for(let $=0;$<F.length;$++)if($&&(W+=Math.hypot(E[$][0]-E[$-1][0],E[$][1]-E[$-1][1])),P.push(F[$][0],M,F[$][1],D[$][0],C,D[$][1]),N.push(W/b,0,W/b,U),$){const rt=$*2;k.push(rt-2,rt-1,rt,rt,rt-1,rt+1)}const G=new Ue;G.setAttribute("position",new te(P,3)),G.setAttribute("uv",new te(N,2)),G.setIndex(k),G.computeVertexNormals();const X=new le(G,x);return n.add(X),X};{const A=xe(512,512),M=A.getContext("2d");M.fillStyle="#141a26",M.fillRect(0,0,512,512);const T=[...s,...s,"#f2f2f2","#16161a","#c9a227"],C=["#e8c4a0","#d9a77f","#f0d2b4","#b98562"];for(let X=0;X<26;X++)for(let $=0;$<37;$++){if(me()<.07)continue;const rt=$*14+X%2*7+me()*3,z=X*20+4;M.fillStyle=T[me()*T.length|0],M.fillRect(rt,z+7,11,12),M.fillStyle=C[me()*4|0],M.beginPath(),M.arc(rt+5.5,z+4,4,0,7),M.fill(),me()<.5&&(M.fillStyle="#1a1512",M.beginPath(),M.arc(rt+5.5,z+2.5,4,Math.PI,0),M.fill())}const x=X=>{const $=Ke(A,!0);return $.repeat.set(1,X),new Sn({map:$,side:He,color:10263708})},b=new Zn({color:1053983,roughness:.9,side:He});_(0,0,0,2.2,b,20,1),_(0,2.2,15,10.5,x(1.4),19,1),_(15,10.5,15,13.5,b,20,1),_(15.5,13.5,38,34,x(2.4),19,1),_(38,34,38,38,b,20,1);const U=xe(256,64),F=U.getContext("2d");F.fillStyle="#3b4658",F.fillRect(0,0,256,64),F.fillStyle="#566379",F.fillRect(0,0,10,64),F.fillRect(128,0,10,64),F.fillStyle="#4a566b",F.fillRect(0,28,256,5),_(21,40,39,37.5,new Sn({map:Ke(U,!0),side:He}),12,1);const D=xe(1024,32),E=D.getContext("2d");E.fillStyle="#b3121f",E.fillRect(0,0,1024,32),E.fillStyle="#fff",E.font="bold 22px sans-serif";for(let X=0;X<4;X++)E.fillText("LEGEND ROAD   ★   WE ARE ONE   ★",20+X*520,24);_(14.9,11.2,14.9,12.6,new Sn({map:Ke(D,!0),side:He}),60,1),_(21,39.7,22.6,39.5,new Sn({color:i.lamps?16777215:10134450,side:He,fog:!1}),20,1);const P=xe(128,128),N=P.getContext("2d"),k=N.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(.2,"rgba(225,235,255,0.55)"),k.addColorStop(1,"rgba(200,220,255,0)"),N.fillStyle=k,N.fillRect(0,0,128,128);const W=Ke(P),G=g(21.5);for(let X=0;X<G.length-1&&i.lamps;X++){const $=new py(new Fd({map:W,blending:Xl,depthWrite:!1,fog:!1,opacity:.9*i.lamps}));$.position.set(G[X][0],39.3,G[X][1]),$.scale.setScalar(X%2?9:16),n.add($)}}{const A=xe(2048,64),M=A.getContext("2d"),T=["LEGEND ROAD","SOI SPORTS","YUTY DRINK","NIGHT GAME TV","KICKOFF BANK","J CAREER"],C=["#0d2d6b","#ffffff","#111111","#0b6b3a","#ffffff","#7a0d17"],x=["#ffffff","#b3121f","#f5c451","#ffffff","#0d2d6b","#ffffff"];M.font="bold 40px sans-serif",M.textBaseline="middle",M.textAlign="center";for(let U=0;U<6;U++)M.fillStyle=C[U],M.fillRect(U*341.4,0,342,64),M.fillStyle=x[U],M.fillText(T[U],U*341.4+170,34);const b=(U,F,D,E)=>{const P=Ke(A,!0);P.repeat.set(U/60,1);const N=new le(new En(U,1),new Sn({map:P}));N.position.set(F,.5,D),N.rotation.y=E,n.add(N)};b(60,0,-o/2-5.5,0),b(60,0,o/2+5.5,Math.PI),b(100,-a/2-4.5,0,Math.PI/2),b(100,a/2+4.5,0,-Math.PI/2)}n.add(new tp(i.hemi[0],i.hemi[1],i.hemi[2]));const m=new bi(i.sun[0],i.sun[1]);m.castShadow=e!=="low",m.shadow.mapSize.set(e==="high"?2048:1024,e==="high"?2048:1024),Object.assign(m.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:200}),m.shadow.bias=-5e-4,m.shadow.radius=i.soft?6:3,n.add(m,m.target);const d=new bi(14674175,i.fill);d.position.set(40,50,-30),n.add(d);const y=t.night===!1?(A,M)=>{m.position.set(A-22,85,M+18),m.target.position.set(A,0,M)}:(A,M)=>{m.position.set(A-28,70,M+34),m.target.position.set(A,0,M)};y(0,0);const v=t.weather==="rain"||t.weather==="snow"?L2(n,t.weather,e,t.night!==!1):null;return{aimLight:y,setNet:(A,M)=>{for(const T of c[A]||[])T.opacity!==M&&(T.opacity=M)},fx:v?(A,M)=>v(A,M):null}}function L2(n,t,e,i){const s=t==="rain",r=(s?{high:2200,mid:1400,low:700}:{high:1600,mid:1e3,low:500})[e]||1400,a=24,o=20,c=xe(32,64),l=c.getContext("2d");if(s){const v=l.createLinearGradient(0,0,0,64);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.55,"rgba(255,255,255,0.9)"),v.addColorStop(1,"rgba(255,255,255,0.2)"),l.strokeStyle=v,l.lineWidth=2.2,l.beginPath(),l.moveTo(18,0),l.lineTo(14,64),l.stroke()}else{const v=l.createRadialGradient(16,32,0,16,32,12);v.addColorStop(0,"rgba(255,255,255,1)"),v.addColorStop(.5,"rgba(255,255,255,0.7)"),v.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=v,l.fillRect(0,0,32,64)}const h=Ke(c),u=new Float32Array(r*3),f=new Float32Array(r);for(let v=0;v<r;v++)u[v*3]=(me()*2-1)*a,u[v*3+1]=me()*o,u[v*3+2]=(me()*2-1)*a,f[v]=me()*6.28;const p=new Ue;p.setAttribute("position",new ln(u,3));const g=new Hd({map:h,size:s?.55:.3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,opacity:s?i?.58:.5:.95,color:s?i?13162224:14673647:16777215}),_=new My(p,g);_.frustumCulled=!1,n.add(_);const m=s?13:1.3,d=s?1.4:.3;let y=0;return(v,S)=>{y+=v;const A=S.position.x,M=S.position.z;for(let T=0;T<r;T++){const C=T*3;let x=u[C]+d*v+(s?0:Math.sin(y*1.3+f[T])*.5*v),b=u[C+1]-m*v*(s?1:.7+.3*Math.sin(f[T])),U=u[C+2];b<0&&(b+=o),x-A>a?x-=2*a:x-A<-a&&(x+=2*a),U-M>a?U-=2*a:U-M<-a&&(U+=2*a),u[C]=x,u[C+1]=b,u[C+2]=U}p.attributes.position.needsUpdate=!0}}function ap(n){const t=new bi(16770767,0),e=new bi(15265535,0);return n.add(t,t.target,e,e.target),(i,s=0,r=0)=>{t.intensity=i?1.15:0,t.position.set(s+2.6,2.6,r-2),t.target.position.set(s,1.55,r),e.intensity=i?.45:0,e.position.set(s-2.4,1.9,r-2.4),e.target.position.set(s,1.6,r)}}const _o=[["hips",-1,0,.96,0],["spine",0,0,.12,0],["chest",1,0,.17,0],["neck",2,0,.27,0],["head",3,0,.075,0],["armL",2,-.18,.215,0],["foreL",5,0,-.3,0],["handL",6,0,-.265,0],["armR",2,.18,.215,0],["foreR",8,0,-.3,0],["handR",9,0,-.265,0],["legL",0,-.092,-.045,0],["shinL",11,0,-.42,0],["footL",12,0,-.415,0],["legR",0,.092,-.045,0],["shinR",14,0,-.42,0],["footR",15,0,-.415,0]],R2=Object.fromEntries(_o.map((n,t)=>[n[0],t])),Do=["skin","hair","shorts","socks","boots","sleeve","cuff","upperArm","forearm","hand","shortsTrim","sockTrim","ear","bootSole","bootAccent","spare"],C2=Object.fromEntries(Do.map((n,t)=>[n,t])),rs=[.875,1.535],Jn=[1.572,1.803],qi=8/1024,P2=n=>{const t=C2[n];return[(t%8+.5)/8,t<8?.1875:.0625]};class I2{constructor(){this.pos=[],this.uv=[],this.si=[],this.sw=[],this.idx=[]}vert(t,e,i){this.pos.push(t[0],t[1],t[2]),this.uv.push(e[0],e[1]);const s=i.slice(0,4),r=s.reduce((a,o)=>a+o[1],0);for(let a=0;a<4;a++)this.si.push(s[a]?R2[s[a][0]]:0),this.sw.push(s[a]?s[a][1]/r:0);return this.pos.length/3-1}ring(t,e,i,s,r,a){const o=this.pos.length/3,c=t.x||0,l=t.y,h=t.z||0,u=t.e||1,f=t.rf??t.rz??t.r,p=t.rb??t.rz??t.r,g=t.rx??t.r,_=t.rxf??g;for(let m=0;m<=i;m++){const d=s+m/i*Math.PI*2,y=-Math.sin(d),v=-Math.cos(d),S=Math.sign(y)*Math.abs(y)**u,A=Math.sign(v)*Math.abs(v)**u,M=S*(v<0?g+(_-g)*-v:g),T=A*(v<0?f:p),C=[c+r[0]*M+a[0]*T,l+r[1]*M+a[1]*T,h+r[2]*M+a[2]*T],x=e.pal?P2(e.pal):[e.wrap[0]+(e.wrap[1]-e.wrap[0])*(m/i),e.v];this.vert(C,x,typeof t.w=="function"?t.w(y,v):t.w)}return o}tube(t,e,i={}){const s=i.a0||0,r=i.U||[1,0,0],a=i.V||[0,0,1],o=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],c=t[0],l=t[t.length-1],h=[(l.x||0)-(c.x||0),l.y-c.y,(l.z||0)-(c.z||0)],u=h[0]*o[0]+h[1]*o[1]+h[2]*o[2]<0,f=g=>g.pal||"wrap";let p=null;t.forEach((g,_)=>{const m=this.ring(g,g,e,s,r,a);p!==null&&this.band(p,m,e,u),p=m;const d=t[_+1];if(d&&f(d)!==f(g)){const y=this.ring(d,g,e,s,r,a);this.band(p,y,e,u),p=null}})}band(t,e,i,s){for(let r=0;r<i;r++){const a=t+r,o=t+r+1,c=e+r,l=e+r+1;s?this.idx.push(a,o,c,o,l,c):this.idx.push(a,c,o,o,c,l)}}blob(t,e,i,s,r=8,a=5){const o=[];for(let c=0;c<=a;c++){const l=Math.PI*c/a,h=Math.max(.02,Math.sin(l));o.push({x:t[0],y:t[1]+e[1]*Math.cos(l),z:t[2],rx:e[0]*h,rz:e[2]*h,w:i,pal:s})}this.tube(o,r)}geometry(){const t=new Ue;t.setAttribute("position",new te(this.pos,3)),t.setAttribute("uv",new te(this.uv,2)),t.setAttribute("skinIndex",new Dc(this.si,4)),t.setAttribute("skinWeight",new te(this.sw,4)),t.setIndex(this.idx),t.computeVertexNormals();const e=t.attributes.normal,i=new Map;for(let s=0;s<e.count;s++){const r=`${Math.round(this.pos[s*3]*2e3)},${Math.round(this.pos[s*3+1]*2e3)},${Math.round(this.pos[s*3+2]*2e3)}`;let a=i.get(r);a||i.set(r,a={n:[0,0,0],ids:[]}),a.n[0]+=e.getX(s),a.n[1]+=e.getY(s),a.n[2]+=e.getZ(s),a.ids.push(s)}for(const s of i.values()){const r=Math.hypot(...s.n)||1;for(const a of s.ids)e.setXYZ(a,s.n[0]/r,s.n[1]/r,s.n[2]/r)}return t.boundingSphere=new Ln(new I(0,.9,0),1.5),t.boundingBox=new li(new I(-1.2,-.3,-1.2),new I(1.2,2.2,1.2)),t}}const Ll=new Map;function D2(n="short"){if(Ll.has(n))return Ll.get(n);const t=new I2,e=l=>.5+qi+(.5-qi)*(l-rs[0])/(rs[1]-rs[0]),i=l=>.25+qi+(.25-2*qi)*(l-Jn[0])/(Jn[1]-Jn[0]),s=(l,h,u,f,p,g=0)=>({y:l,rx:h,rf:u,rb:f,z:g,w:p,wrap:[0,1],v:e(l),e:.92});t.tube([s(.875,.186,.124,.13,[["hips",1]]),s(.93,.18,.118,.124,[["hips",.85],["spine",.15]]),s(.99,.166,.107,.11,[["hips",.6],["spine",.4]]),s(1.06,.153,.1,.102,[["hips",.25],["spine",.75]]),s(1.14,.156,.104,.102,[["spine",.7],["chest",.3]]),s(1.24,.168,.113,.106,[["spine",.25],["chest",.75]],-.004),s(1.33,.178,.121,.11,[["chest",1]],-.006),s(1.41,.18,.116,.11,[["chest",1]],-.004),s(1.462,.17,.1,.102,[["chest",1]]),s(1.5,.128,.082,.09,[["chest",.85],["neck",.15]],.004),s(1.535,.073,.069,.075,[["chest",.5],["neck",.5]],.006)],20,{a0:-Math.PI/2});const r=l=>(h,u)=>{const f=Math.max(0,u);return[["head",l+(1-l)*(1-f)],["neck",(1-l)*f]]},a=(l,h,u,f,p,g,_)=>({y:l,rx:h,rxf:u,rf:f,rb:p,z:g,w:_,pal:"skin"}),o=(l,h,u,f,p,g,_=[["head",1]])=>({y:l,rx:h,rxf:u,rf:f,rb:p,z:g,w:_,wrap:[qi,.5-qi],v:i(l)});t.tube([a(1.5,.07,.07,.06,.068,.008,[["chest",.6],["neck",.4]]),a(1.53,.064,.064,.056,.064,.008,[["chest",.25],["neck",.75]]),a(1.556,.058,.058,.052,.06,.006,[["neck",1]]),a(1.566,.06,.034,.072,.062,0,r(.45)),o(1.572,.062,.026,.088,.064,-.002,r(.6)),o(1.588,.066,.03,.092,.068,-.002,r(.75)),o(1.606,.068,.04,.09,.074,-.002,r(.9)),o(1.632,.07,.058,.09,.086,-.002),o(1.668,.074,.074,.093,.094,0),o(1.706,.077,.077,.096,.1,.004),o(1.744,.074,.074,.092,.1,.006),o(1.776,.06,.06,.074,.084,.008),o(1.795,.036,.036,.044,.052,.008),o(1.803,.004,.004,.004,.004,.008)],16,{a0:Math.PI}),t.blob([0,1.666,-.0945],[.009,.017,.011],[["head",1]],"skin",6,4);for(const l of[-1,1])t.blob([l*.077,1.684,.012],[.009,.026,.015],[["head",1]],"ear",6,4);{const l={short:{off:.008,top:.008,max:1.62},buzz:{off:.003,top:0,max:1.6},volume:{off:.012,top:.032,max:1.64}}[n]||{},h=.62,u=[0,Math.cos(h),Math.sin(h)],f=[0,-Math.sin(h),Math.cos(h)],p=[0,1.7,.006],g=[],_=9;for(let m=0;m<=_;m++){const d=Math.max(.03,l.max*m/_),y=m===_,v=y?0:l.off,S=(.104+v+l.top*Math.cos(d)**2)*Math.cos(d),A=Math.sin(d);g.push({x:0,y:p[1]+u[1]*S,z:p[2]+u[2]*S,rx:(.077+v)*A,rf:(.098+v)*A,rb:(.1+v)*A,w:[["head",1]],pal:"hair"})}t.tube(g,16,{U:[1,0,0],V:f})}for(const l of[-1,1]){const h=l<0,u=h?"armL":"armR",f=h?"foreL":"foreR",p=h?"handL":"handR",g=h?"legL":"legR",_=h?"shinL":"shinR",m=h?"footL":"footR",d=l*.18;t.tube([{x:d-l*.03,y:1.499,r:.012,w:[["chest",.7],[u,.3]],pal:"sleeve"},{x:d-l*.012,y:1.491,r:.036,w:[["chest",.5],[u,.5]],pal:"sleeve"},{x:d,y:1.468,r:.053,w:[["chest",.25],[u,.75]],pal:"sleeve"},{x:d+l*.003,y:1.43,r:.058,w:[[u,1]],pal:"sleeve"},{x:d+l*.003,y:1.37,r:.056,w:[[u,1]],pal:"sleeve"},{x:d,y:1.31,r:.054,w:[[u,1]],pal:"cuff"},{x:d,y:1.295,r:.054,w:[[u,1]],pal:"upperArm"},{x:d,y:1.292,r:.049,w:[[u,1]],pal:"upperArm"},{x:d,y:1.24,r:.048,w:[[u,1]],pal:"upperArm"},{x:d,y:1.195,r:.043,w:[[u,.8],[f,.2]],pal:"upperArm"},{x:d,y:1.165,r:.04,w:[[u,.5],[f,.5]],pal:"forearm"},{x:d,y:1.135,r:.042,w:[[u,.2],[f,.8]],pal:"forearm"},{x:d,y:1.08,r:.044,w:[[f,1]],pal:"forearm"},{x:d,y:.99,r:.036,w:[[f,1]],pal:"forearm"},{x:d,y:.915,rx:.026,rz:.029,w:[[f,.7],[p,.3]],pal:"hand"},{x:d,y:.885,rx:.019,rz:.036,w:[[p,1]],pal:"hand"},{x:d,y:.84,rx:.018,rz:.043,w:[[p,1]],pal:"hand"},{x:d-l*.004,y:.79,rx:.015,rz:.038,z:-.004,w:[[p,1]],pal:"hand"},{x:d-l*.008,y:.745,rx:.011,rz:.026,z:-.008,w:[[p,1]],pal:"hand"},{x:d-l*.01,y:.728,rx:.003,rz:.006,z:-.01,w:[[p,1]],pal:"hand"}],10);const y=l*.092;t.tube([{x:y*.92,y:.93,rx:.078,rz:.092,w:[["hips",.7],[g,.3]],pal:"shorts"},{x:y,y:.86,rx:.085,rz:.1,w:[["hips",.4],[g,.6]],pal:"shorts"},{x:y,y:.78,rx:.09,rz:.1,w:[[g,1]],pal:"shorts"},{x:y,y:.68,rx:.087,rz:.095,w:[[g,1]],pal:"shortsTrim"},{x:y,y:.662,rx:.087,rz:.095,w:[[g,1]],pal:"skin"},{x:y,y:.658,rx:.071,rz:.079,w:[[g,1]],pal:"skin"},{x:y,y:.59,rx:.064,rz:.071,w:[[g,1]],pal:"skin"},{x:y,y:.535,rx:.056,rz:.061,w:[[g,.8],[_,.2]],pal:"skin"},{x:y,y:.495,rx:.053,rz:.057,z:-.003,w:[[g,.5],[_,.5]],pal:"skin"},{x:y,y:.458,rx:.049,rz:.052,w:[[g,.2],[_,.8]],pal:"sockTrim"},{x:y,y:.425,rx:.05,rz:.053,w:[[_,1]],pal:"socks"},{x:y,y:.35,rx:.054,rf:.052,rb:.064,w:[[_,1]],pal:"socks"},{x:y,y:.25,rx:.045,rf:.046,rb:.05,w:[[_,1]],pal:"socks"},{x:y,y:.15,rx:.036,rz:.039,w:[[_,1]],pal:"socks"},{x:y,y:.1,rx:.034,rz:.038,w:[[_,.7],[m,.3]],pal:"socks"},{x:y,y:.07,rx:.034,rz:.04,w:[[_,.4],[m,.6]],pal:"socks"}],12);const v=(S,A,M,T,C)=>({x:y,y:A,z:S,rx:M,rf:C,rb:T,w:[[m,1]],pal:"boots",e:.8});t.tube([v(.074,.04,.01,.016,.014),v(.066,.046,.028,.04,.038),v(.04,.052,.037,.052,.052),v(0,.056,.041,.054,.056),v(-.05,.048,.045,.046,.048),v(-.11,.036,.047,.032,.036),v(-.16,.029,.041,.022,.029),v(-.188,.024,.026,.014,.022),v(-.198,.02,.006,.004,.006)],10,{U:[1,0,0],V:[0,1,0]})}t.tube([{y:1,rx:.146,rz:.096,w:[["hips",.6],["spine",.4]],pal:"shorts"},{y:.93,rx:.164,rz:.104,w:[["hips",1]],pal:"shorts"},{y:.87,rx:.16,rz:.098,w:l=>[["hips",.6],[l<0?"legL":"legR",.4]],pal:"shorts"},{y:.83,rx:.11,rz:.08,w:l=>[["hips",.6],[l<0?"legL":"legR",.4]],pal:"shorts"},{y:.808,rx:.045,rz:.055,w:[["hips",1]],pal:"shorts"},{y:.802,rx:.004,rz:.004,w:[["hips",1]],pal:"shorts"}],16);const c=t.geometry();return Ll.set(n,c),c}function U2(){const n=_o.map(([t,,e,i,s])=>{const r=new Bd;return r.name=t,r.position.set(e,i,s),r});return _o.forEach(([,t],e)=>{t>=0&&n[t].add(n[e])}),{list:n,by:Object.fromEntries(n.map(t=>[t.name,t]))}}const vo=[{id:"short",name:"ショート",scalp:"full",strands:"straight"},{id:"volume",name:"アップバング",scalp:"full",strands:"straight"},{id:"fade",name:"フェード",scalp:"fade",strands:"straight"},{id:"twoblock",name:"ツーブロック",scalp:"fade",strands:"straight"},{id:"mash",name:"マッシュ",scalp:"full",strands:"straight"},{id:"curly",name:"パーマ",scalp:"full",strands:"curly"},{id:"mohawk",name:"ソフトモヒカン",scalp:"full",strands:"straight"},{id:"buzz",name:"ぼうず",scalp:"buzz",strands:null},{id:"fringe",name:"前髪おろし",scalp:"full",strands:"straight"},{id:"center",name:"センターパート",scalp:"part",strands:"straight"}],Rl=[{id:"black",name:"黒",hex:"#2a2a30"},{id:"darkbrown",name:"こげ茶",hex:"#3d2b20"},{id:"brown",name:"茶",hex:"#553a24"},{id:"lightbrown",name:"明るい茶",hex:"#86603a"},{id:"blond",name:"金",hex:"#cfae6c"},{id:"ash",name:"アッシュ",hex:"#a39c92"},{id:"red",name:"赤茶",hex:"#74301f"}],lc=[{id:"a",name:"標準"},{id:"b",name:"シャープ",parts:{nose_high:.6,lip_thick:-.25,eye_tilt:.1,brow_angle:.3}},{id:"c",name:"やわらか",parts:{eye_round:.4,nose_bulb:.4,lip_thick:.3,brow_low:-.5}},{id:"d",name:"がっしり",parts:{nose_broad:.5,nose_bulb:.3,mouth_wide:.4,brow_low:.5}},{id:"e",name:"彫りが深い",parts:{brow_low:.8,nose_high:.5}},{id:"f",name:"厚いくちびる",parts:{lip_thick:.8,nose_bulb:.5}},{id:"g",name:"切れ長",parts:{eye_narrow:.35,eye_tilt:.12}},{id:"h",name:"童顔",parts:{eye_round:.5,nose_long:-.4,mouth_low:-.2,brow_low:-.4}},{id:"i",name:"面長",parts:{nose_long:.3,mouth_low:.15,eye_narrow:.15}},{id:"j",name:"たれ目",parts:{eye_tilt:-.4,brow_angle:-.4,eye_round:.3}},{id:"k",name:"大人顔",parts:{brow_low:.6,nose_high:.4,lip_thick:-.3}},{id:"l",name:"くっきり",parts:{eye_round:.5,nose_bulb:.5,lip_thick:.5,brow_low:.4}}],N2=[{id:"eye_narrow",name:"切れ長・一重寄り",min:0,max:1},{id:"eye_round",name:"ぱっちり・二重寄り",min:0,max:.8},{id:"eye_tilt",name:"ツリ目（−でタレ目）",min:-1,max:1},{id:"eye_wide",name:"目の横幅",min:-1,max:1},{id:"eye_apart",name:"目の間隔",min:-1,max:1},{id:"nose_high",name:"細く高い鼻すじ",min:0,max:1},{id:"nose_broad",name:"太い鼻すじ",min:-.7,max:.8},{id:"nose_bulb",name:"団子鼻",min:-.5,max:.7},{id:"nose_long",name:"鼻の長さ",min:-.5,max:.5},{id:"lip_thick",name:"くちびるの厚さ",min:-.45,max:.8},{id:"mouth_wide",name:"口の横幅",min:-.3,max:1},{id:"mouth_low",name:"人中の長さ",min:-.3,max:.5},{id:"brow_low",name:"目とまゆの近さ",min:-1,max:1},{id:"brow_angle",name:"眉頭が下がる（−で八の字）",min:-1,max:1}],op=["straight","arch","down"],lp=["m","straight","round"],O2=[{id:"seikan",name:"精悍・彫り深",look:{faceShape:{k:.6,d:.25},skin:"#d49a6e",hair:"#2a2a30",hairStyle:"mohawk",hairline:"straight",parts:{brow_low:.3,eye_round:.15,nose_high:.7,nose_long:-.1,nose_bulb:-.2,lip_thick:-.2,mouth_wide:.15,mouth_low:-.1},brow:{shape:"straight",thick:1,dens:.66,dy:.5}}},{id:"doogan",name:"童顔・丸み",look:{faceShape:{h:.7,c:.4},skin:"#ebbb92",hair:"#3d2b20",hairStyle:"short",hairline:"round",parts:{eye_round:.4,eye_wide:.2,eye_apart:.15,nose_long:-.2,nose_bulb:.1,mouth_low:-.2,lip_thick:.1,mouth_wide:.1,brow_low:-.3},brow:{shape:"arch",thick:0,dens:.72,dy:1}}},{id:"sharp",name:"シャープ・面長",look:{faceShape:{i:.7,b:.4},skin:"#f0caa4",hair:"#2a2a30",hairStyle:"center",hairline:"straight",parts:{eye_round:.25,eye_wide:.3,nose_high:.5,nose_long:.2,mouth_low:.05,lip_thick:-.15,brow_low:.15,brow_angle:.15},brow:{shape:"straight",thick:0,dens:.8,dy:0}}},{id:"wild",name:"ワイルド・ごつい",look:{faceShape:{d:.8,k:.2},skin:"#e2ad82",hair:"#2a2a30",hairStyle:"volume",hairline:"m",parts:{nose_bulb:.45,nose_broad:.5,mouth_wide:.45,lip_thick:.15,eye_round:.1,brow_low:.2,brow_angle:.1},brow:{shape:"straight",thick:1,dens:.72,dy:0}}}],eo=[{id:"as",name:"アジア",mix:{}},{id:"eu",name:"欧米",mix:{eu:1}},{id:"af",name:"アフリカ",mix:{af:1}},{id:"la",name:"南米",mix:{eu:.6,af:.35}},{id:"heu",name:"欧米ミックス",mix:{eu:.55},ui:!1},{id:"haf",name:"アフリカミックス",mix:{af:.6},ui:!1}],Mf=[{id:"brown",name:"茶",hex:"#6a4428"},{id:"dark",name:"こげ茶",hex:"#3d2616"},{id:"hazel",name:"ヘーゼル",hex:"#7b6131"},{id:"green",name:"緑",hex:"#56703f"},{id:"blue",name:"青",hex:"#4a7199"},{id:"gray",name:"灰",hex:"#6c7b85"}],F2={e:{eu:.72},f:{af:.72}};function Ib(n){const t=n?.faceShape,e=t&&typeof t=="object"?{...t}:t&&t!=="a"?{[t]:1}:{},i=(s,r)=>{e[s]=(e[s]||0)+r};if(typeof t=="string"){for(const[r,a]of Object.entries(lc.find(o=>o.id===t)?.parts||{}))i(r,a);const s=eo.find(r=>r.id===n?.race);if(s&&s.id!=="as"){for(const[r,a]of Object.entries(F2[t]||{}))i(r,-a);for(const[r,a]of Object.entries(s.mix))i(r,a)}}for(const[s,r]of Object.entries(n?.parts||{}))i(s,r);for(const s of N2)s.id in e&&(e[s.id]=Math.max(s.min,Math.min(s.max,e[s.id])));for(const s of Object.keys(e))e[s]=Math.round(e[s]*1e3)/1e3,e[s]||delete e[s];return e}function Sf(n,t="as"){const e=l=>Math.round(l*10)/10,i=l=>e((n()*2-1)*l),s=(l,h)=>{let u=n()*h.reduce((f,p)=>f+p,0);for(let f=0;f<l.length;f++)if(u-=h[f],u<0)return l[f];return l[0]},r={},a=n(),o=n();a<.1?r.eye_narrow=e(.2+.3*n()):a<.78&&(r.eye_round=e(.2+.5*n())),o<.35?r.nose_high=e(.3+.7*n()):o<.65&&(r.nose_broad=e(.2+.6*n())),r.nose_bulb=n()<.5?e(.15+.55*n()):e(-.4*n()),Object.assign(r,{eye_tilt:i(.25),eye_wide:i(.8),eye_apart:i(.7),nose_long:i(.45),lip_thick:e(-.4+.9*n()),mouth_wide:e(-.15+.9*n()),mouth_low:i(.3),brow_low:i(.9),brow_angle:e(-.25+.9*n())});for(const l of Object.keys(r))r[l]||delete r[l];const c={shape:s(op,[5,4,1]),thick:n()<.5?1:0,dens:e(.7+.3*n()),dy:i(2)};return{parts:r,brow:c,hairline:s([null,...lp],[2,3,3,3])}}const Ns=[{id:"light",name:"明るい",hex:"#f0caa4"},{id:"fair",name:"やや明るい",hex:"#ebbb92"},{id:"medium",name:"ふつう",hex:"#e2ad82"},{id:"tan",name:"日焼け",hex:"#d49a6e"},{id:"brown",name:"褐色",hex:"#a9744f"},{id:"dark",name:"濃い",hex:"#7c4f35"}],k2=n=>vo.find(t=>t.id===n)||vo[0],B2={kr:["大韓民国","韓国","朝鮮","中国","台湾"],br:["ブラジル"],eu:["オーストラリア","スペイン","セルビア","スウェーデン","ドイツ","デンマーク","イスラエル","カナダ","ポーランド","ポルトガル","オランダ","クロアチア","ベルギー","イタリア","フランス","アメリカ","イングランド","スコットランド","ノルウェー","フィンランド","スイス","オーストリア","チェコ","スロベニア","ボスニア","モンテネグロ","ギリシャ","ニュージーランド","アルゼンチン","ウルグアイ","ロシア","ウクライナ","ハンガリー","ルーマニア","ブルガリア","アイルランド"],af:["コートジボワール","ナイジェリア","ジャマイカ","ガーナ","カメルーン","セネガル","コンゴ","ケニア","マリ","ギニア","ハイチ"],la:["コロンビア","ペルー","パラグアイ","ベネズエラ","エクアドル","メキシコ","コスタリカ","ボリビア","チリ"],me:["チュニジア","シリア","イラン","イラク","トルコ","モロッコ","アルジェリア","エジプト","ヨルダン","レバノン"],sea:["フィリピン","マレーシア","タイ","ベトナム","インドネシア","シンガポール","ミャンマー","カンボジア"]};function Db(n){const t=n?.birthplace||"";if(!t)return null;if(/(都|道|府|県)$/.test(t))return/[\u30A1-\u30FA]/.test(n.name||"")?"mix":"jp";for(const[e,i]of Object.entries(B2))if(i.some(s=>t.startsWith(s)))return e;return"mix"}const z2={jp:{skin:[3,9,12,5,0,0],face:[15,11,10,9,2,0,13,9,10,8,8,5],hair:[44,24,12,6,4,3,1]},kr:{skin:[4,10,11,4,0,0],face:[15,12,9,9,1,0,16,8,12,7,8,3],hair:[50,24,10,6,4,4,1]},mix:{skin:[1,2,3,4,6,6],face:[8,7,6,9,13,18,5,5,6,5,7,11],hair:[44,26,10,3,2,0,1],race:[3,0,1,0,3,6]},br:{skin:[2,3,4,5,5,4],face:[7,6,6,9,14,14,3,5,6,5,10,15],hair:[30,26,12,6,4,1,1],race:[0,4,2.5,3.5,0,0]},eu:{skin:[12,8,3,1,.4,.4],face:[9,11,6,10,26,1,3,5,9,5,11,4],hair:[8,18,18,14,12,2,4],race:[0,1,0,0,0,0]},af:{skin:[0,0,0,0,3,10],face:[4,3,4,8,4,38,2,4,4,3,8,18],hair:[60,20,4,0,1,0,0],race:[0,0,1,0,0,0]},la:{skin:[1,3,5,5,2,1],face:[8,7,7,10,14,7,4,6,6,6,9,16],hair:[34,28,12,4,2,1,1],race:[0,3,1,6,0,0]},me:{skin:[2,5,6,4,1,0],face:[8,9,6,10,24,3,4,4,8,4,12,8],hair:[42,30,10,2,0,1,1],race:[0,1,0,0,0,0]},sea:{skin:[0,1,5,7,2,0],face:[11,8,10,9,3,3,8,10,6,8,6,18],hair:[56,26,8,2,1,1,0]}},bf={eu:[30,14,18,12,20,6],heu:[40,20,18,8,10,4],la:[44,34,14,4,3,1],af:[30,70,0,0,0,0],haf:[36,64,0,0,0,0]};function cp(n,t={},e=null){const i=(u,f)=>{let p=n()*f.reduce((g,_)=>g+_,0);for(let g=0;g<u.length;g++)if(p-=f[g],p<0)return u[g];return u[0]},s=z2[e];if(s){const u=i(Ns,s.skin),f=Ns.indexOf(u),p=s.face.map((v,S)=>S===5?v*(f>=4?1.6:f<=1?.3:1):S===11?v*(f>=3?1.3:f===0?.6:1):S===4?v*(f<=2?1.15:f>=5?.5:1):v),g=s.race?i(eo,s.race.map((v,S)=>v*(eo[S].mix.af?f>=4?1.6:f<=1?.15:f===2?.5:1:eo[S].mix.eu?f<=2?1.3:f>=5?.25:f===4?.6:1:f>=4?.4:1))).id:"as";g!=="as"&&(p[6]*=.15);const _=i(lc,p).id,m=i(Rl,f>=4?[70,24,4,0,1,0,0]:s.hair),d=i(vo,f>=4?[4,2,8,2,0,8,3,8,1,2]:[16,15,10,15,12,4,9,7,6,6]),y={faceShape:_,skin:u.hex,hair:m.hex,hairStyle:d.id};return g!=="as"&&(y.race=g,y.eyeColor=i(Mf,bf[g]).hex),{...y,...Sf(n,g),...t}}const r=i(lc,[14,11,10,9,5,5,11,8,9,7,6,5]).id,a=r==="e"||r==="f",o=r==="f"?i(Ns,[0,0,1,3,10,10]):r==="e"?i(Ns,[8,8,5,4,2,0]):r==="l"?i(Ns,[1,4,9,10,4,1]):i(Ns,[3,8,12,7,1,0]),c=a?i(Rl,[8,6,5,3,3,1,1]):i(Rl,[40,22,12,6,5,3,2]),l=i(vo,r==="f"?[4,2,8,2,0,8,3,8,1,2]:[16,15,10,15,12,4,9,7,6,6]),h={faceShape:r,skin:o.hex,hair:c.hex,hairStyle:l.id};return a&&n()<.55&&(h.race=r==="e"?"eu":"af",h.eyeColor=i(Mf,bf[h.race]).hex),{...h,...Sf(n,h.race),...t}}const hp=(n,t=700)=>`${t} ${n}px Oswald, "Arial Narrow", "Helvetica Neue", sans-serif`,wf=n=>{const t=parseInt(n.slice(1),16);return[t>>16&255,t>>8&255,t&255]},$e=(n,t,e)=>{const i=wf(n),s=wf(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")},Cl=new WeakMap;function H2(n){if(Cl.has(n))return Cl.get(n);const t=xe(n.width,n.height),e=t.getContext("2d");return e.fillStyle="#808080",e.fillRect(0,0,t.width,t.height),e.drawImage(n,0,0),Cl.set(n,t),t}const Ef=new WeakMap;function Pl(n,t,e,i=-1){let s=Ef.get(n);s||Ef.set(n,s=new Map);const r=t+"x"+e+":"+i;if(s.has(r))return s.get(r);const a=xe(t,e),o=a.getContext("2d");o.drawImage(n,0,0,t,e);const c=o.getImageData(0,0,t,e),l=c.data;for(let h=0;h<l.length;h+=4){const u=(i>=0?l[h+i]:l[h]*.3+l[h+1]*.59+l[h+2]*.11)*(l[h+3]/255);l[h]=l[h+1]=l[h+2]=255,l[h+3]=u}return o.putImageData(c,0,0),s.set(r,a),a}function Tf(n,t){const e=n.width,i=n.getContext("2d"),s=e,r=e/2,a=t.shirt,o=t.shirt2||t.trim,c=t.trim,l=t.ink||"#ffffff",h=qi*e,u=C=>(r-h)*(1-(C-rs[0])/(rs[1]-rs[0]));if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e,e),i.fillStyle=a,i.fillRect(0,0,s,r),t.pattern==="stripes"){i.fillStyle=o;const C=12;for(let x=0;x<C;x+=2)i.fillRect((x+.5)*s/C,0,s/C,r)}if(t.pattern==="hoops"){i.fillStyle=o;const C=(r-u(1.44))/7;for(let x=0;x<7;x+=2)i.fillRect(0,u(1.44)+C*x,s,C)}t.pattern==="yoke"&&(i.fillStyle=o,i.fillRect(0,0,s,u(1.4))),t.pattern==="band"&&(i.fillStyle=o,i.fillRect(0,u(1.36),s,u(1.24)-u(1.36))),i.fillStyle=c;for(const C of[0,.5,1])i.fillRect(C*s-s*.006,u(1.4),s*.012,r);i.fillRect(0,0,s,u(1.515));for(const C of[0,.5,1]){const x=i.createLinearGradient((C-.11)*s,0,(C+.11)*s,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,"rgba(0,0,0,0.2)"),x.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=x,i.fillRect((C-.11)*s,u(1.44),.22*s,r)}{const C=i.createLinearGradient(0,0,0,r);C.addColorStop(0,"rgba(255,255,255,0.07)"),C.addColorStop(.45,"rgba(0,0,0,0)"),C.addColorStop(1,"rgba(0,0,0,0.13)"),i.fillStyle=C,i.fillRect(0,0,s,r)}const f=(C,x,b,U,F={})=>{const D=u(b-U/2),E=D-u(b+U/2),P=Math.max(8,Math.round(E/.72));i.save(),i.font=hp(P),i.textAlign="left",i.textBaseline="alphabetic";const N=F.spacing&&"letterSpacing"in i?P*F.spacing:0;N&&(i.letterSpacing=`${N}px`);const k=i.measureText(C),W=k.actualBoundingBoxAscent||P*.72,G=Math.max(0,k.actualBoundingBoxDescent||0),X=Math.max(1,k.width-N),$=E/Math.max(1,W+G),rt=Math.min(1.2*$,F.maxW?F.maxW*s/X:1/0);i.translate(x,D-G*$),i.scale(rt,$),(t.pattern==="stripes"||t.pattern==="hoops"||F.outline)&&(i.lineJoin="round",i.lineWidth=P*.16,i.strokeStyle=F.outline||a,i.strokeText(C,-X/2,0)),i.fillStyle=l,i.fillText(C,-X/2,0),i.restore()};t.num!=null&&(f(String(t.num),.75*s,1.25,.19,{maxW:.2}),f(String(t.num),.25*s,1.275,.085,{maxW:.08})),t.name&&f(t.name,.75*s,1.4,.046,{spacing:.1,maxW:.22});{const C=.312*s,x=u(1.385),b=s*.011;i.fillStyle=l,i.beginPath(),i.moveTo(C-b,x-b),i.lineTo(C+b,x-b),i.lineTo(C+b,x+b*.3),i.lineTo(C,x+b*1.3),i.lineTo(C-b,x+b*.3),i.closePath(),i.fill()}const p=0,g=e/2,_=e/2,m=e/4,d=p+_/2,y=C=>g+h+(m-2*h)*(1-(C-Jn[0])/(Jn[1]-Jn[0])),v=C=>d+C/(Math.PI*2)*(_-2*h);i.fillStyle=t.skin,i.fillRect(p,g,_,m);const S=(C,x)=>{C&&(i.save(),i.globalCompositeOperation=x,i.drawImage(C,p,g,_,m),i.restore())};if(t.headDetail&&(i.save(),i.globalAlpha=t.detailAlpha??.5,i.globalCompositeOperation="soft-light",i.drawImage(t.headDetail,p,g,_,m),i.restore()),t.face)if(S(t.face,"source-over"),t.brows){const C=t.brow,x=C&&(C.thick?t.browsThick:t.browsThin),b=x?Math.max(0,op.indexOf(C.shape)):-1,U=Pl(x||t.brows,_,m,b),F=xe(_,m),D=F.getContext("2d");D.fillStyle=t.browColor||$e(t.hair||"#1c1612","#17110c",.42),D.fillRect(0,0,_,m),D.globalCompositeOperation="destination-in",D.drawImage(U,0,0);const E=x?-((C.dy||0)/1e3)*(m-2*h)/(Jn[1]-Jn[0]):0;i.save(),x&&(i.globalAlpha=Math.max(.3,Math.min(1,C.dens??1))),i.drawImage(F,p,g+E),i.restore()}else{const C=_/256;for(const x of[-1,1])i.strokeStyle=t.browColor||$e(t.hair||"#1c1612","#120c08",.35),i.lineWidth=2.6*C,i.lineCap="round",i.beginPath(),i.moveTo(v(x*.19),y(1.7)),i.quadraticCurveTo(v(x*.4),y(1.706),v(x*.62),y(1.698)),i.stroke()}else{const C=_/256;for(const x of[-1,1]){const b=v(x*.415),U=y(1.703);i.fillStyle="#f4efe9",i.beginPath(),i.ellipse(b,U,5*C,2.2*C,0,0,7),i.fill(),i.fillStyle="#2a1a12",i.beginPath(),i.arc(b,U,2.1*C,0,7),i.fill(),i.strokeStyle=$e(t.skin,"#1a0f0a",.7),i.lineWidth=1.3*C,i.lineCap="round",i.beginPath(),i.moveTo(b-5.4*C,U-1.4*C),i.quadraticCurveTo(b,U-3.6*C,b+5.4*C,U-1.4*C),i.stroke(),i.strokeStyle=$e(t.hair,"#120c08",.3),i.lineWidth=2.6*C,i.beginPath(),i.moveTo(v(x*.19),y(1.722)),i.quadraticCurveTo(v(x*.42),y(1.731),v(x*.66),y(1.722)),i.stroke()}i.strokeStyle=$e(t.skin,"#5a1f1a",.55),i.lineWidth=1.6*C,i.beginPath(),i.moveTo(v(-.21),y(1.628)),i.quadraticCurveTo(v(0),y(1.624),v(.21),y(1.628)),i.stroke()}if(S(t.beard,"source-over"),t.scalp){const C=Pl(t.scalp,_,m),x=xe(_,m),b=x.getContext("2d");b.fillStyle=t.hair,b.fillRect(0,0,_,m),b.globalCompositeOperation="destination-in",b.drawImage(C,0,0),i.drawImage(x,p,g);const U=t.hairlineImg&&lp.indexOf(t.hairline);if(U>=0){const F=Pl(t.hairlineImg,_,m,U),D=xe(_,m),E=D.getContext("2d");E.fillStyle=t.hairStyle==="buzz"?$e(t.hair,t.skin,.2):t.hair,E.fillRect(0,0,_,m),E.globalCompositeOperation="destination-in",E.drawImage(F,0,0),i.save(),i.globalAlpha=t.hairStyle==="buzz"?.8:1,i.drawImage(D,p,g),i.restore()}}else{const C=[[0,1.758],[.45,1.757],[.8,1.748],[1,1.722],[1.12,1.69],[1.2,1.668],[1.34,1.664],[1.42,1.7],[1.62,1.712],[1.86,1.69],[2.1,1.655],[2.5,1.632],[Math.PI,1.628]];i.fillStyle=t.hairStyle==="buzz"?$e(t.hair,t.skin,.28):t.hair,i.beginPath(),i.moveTo(p,g);for(let x=C.length-1;x>=0;x--)i.lineTo(v(-C[x][0]),y(C[x][1]));for(let x=1;x<C.length;x++)i.lineTo(v(C[x][0]),y(C[x][1]));i.lineTo(p+_,g),i.closePath(),i.fill()}{const C=e/2,x=e/2,b=e/4,U=e/4,F=t.hairStyle==="buzz"?$e(t.hair,t.skin,.28):t.hair;i.fillStyle=F,i.fillRect(C,x,b,U),t.hairStrands&&(i.save(),i.globalCompositeOperation="soft-light",i.drawImage(H2(t.hairStrands),C,x,b,U),i.restore());const D=e*.75;if(t.eyes)i.drawImage(t.eyes,D,x,b,U);else{const E=D+b/2,P=x+U/2,N=b*.42,k=b*dp,W=i.createRadialGradient(E,P,k,E,P,N*1.05);W.addColorStop(0,"#efebe6"),W.addColorStop(.6,"#ddd5ce"),W.addColorStop(1,"#b89d94"),i.fillStyle=W,i.fillRect(D,x,b,U);const G=$e(t.eyeColor||"#6a4428","#140a05",.3),X=i.createRadialGradient(E,P,k*.3,E,P,k);X.addColorStop(0,$e(G,"#9a6a44",.14)),X.addColorStop(.55,G),X.addColorStop(.8,$e(G,"#120a06",.5)),X.addColorStop(.93,"#0c0705"),X.addColorStop(1,"#0a0604"),i.fillStyle=X,i.beginPath(),i.arc(E,P,k,0,7),i.fill(),i.fillStyle="#070403",i.beginPath(),i.arc(E,P,k*.36,0,7),i.fill();const $=b*.42/15.1,rt=j=>P-(3.2*(1-Math.pow(Math.min(1,Math.abs(j)/(10.5*$)),2.2))-.75)*$,z=j=>{i.beginPath(),i.moveTo(D,x);for(let J=0;J<=64;J++){const Q=D+b*J/64;i.lineTo(Q,rt(Q-E)+j)}i.lineTo(D+b,x),i.closePath(),i.fill()};i.fillStyle="rgba(40,22,14,0.09)";for(let j=6;j>=1;j--)z(j*.32*$);i.fillStyle="rgba(24,14,10,0.5)",z(.12*$),i.fillStyle="rgba(22,13,9,0.96)",z(0),i.fillStyle="#ffffff",i.beginPath(),i.arc(E+Qs[0]*k,P+Qs[1]*k,Qs[2]*k,0,7),i.fill(),i.fillStyle="rgba(255,255,255,0.40)",i.beginPath(),i.ellipse(E+k*.34,P+k*.4,k*.16,k*.08,-.4,0,7),i.fill()}}const A=!!t.gk,M=t.sleeve||a,T={skin:t.skin,hair:t.hairStyle==="buzz"?$e(t.hair,t.skin,.28):t.hair,shorts:t.shorts,socks:t.socks,boots:t.boots||"#f2f2f2",sleeve:M,cuff:c,upperArm:A||t.longSleeve?M:t.skin,forearm:A||t.longSleeve?M:t.skin,hand:A?t.glove||"#f4f4f4":t.skin,shortsTrim:t.shortsTrim||t.shorts,sockTrim:t.sockTrim||t.socks,ear:$e(t.skin,"#7a3b2a",.12),bootSole:t.bootSole||$e(t.boots||"#f2f2f2","#1a1a1a",.55),bootAccent:t.bootAccent||$e(t.boots||"#f2f2f2","#1a1a1a",.25),spare:"#808080"};return Do.forEach((C,x)=>{i.fillStyle=T[C]||"#ff00ff",i.fillRect(x%8*e/8,(x<8?.75:.875)*e,e/8,e/8)}),n}let up=typeof document>"u"||!document.fonts?Promise.resolve():document.fonts.load(hp(64)).catch(()=>{}),fp=!1;up.then(()=>{fp=!0});const Qs=[-.3,-.24,.22],dp=.205,Hi={shirt:.74,head:.56,hairtex:.5,eyes:.06,skin:.58,hair:.5,shorts:.68,socks:.9,boots:.32,sleeve:.74,cuff:.74,upperArm:.58,forearm:.58,hand:.6,shortsTrim:.68,sockTrim:.9,ear:.56,bootSole:.7,bootAccent:.4,spare:.8},V2=new Set(["skin","upperArm","forearm","hand","ear"]),Af=new Map;function G2({flipY:n=!0,gk:t=!1,longSleeve:e=!1,face:i=null}={}){let s=Af.get(i||"none");s||Af.set(i||"none",s=new Map);const r=`${n}|${t}|${e}`;if(s.has(r))return s.get(r);const a=i?1024:256,o=xe(a,a),c=o.getContext("2d"),l=(p,g,_,m,d,y=0)=>{c.fillStyle=`rgb(${Math.round(y*255)},${Math.round(p*255)},0)`,c.fillRect(g,_,m,d)};l(Hi.shirt,0,0,a,a/2),l(Hi.head,0,a/2,a/2,a/4,1),l(Hi.hairtex,a/2,a/2,a/4,a/4),l(Hi.eyes,a*.75,a/2,a/4,a/4,.45);{const p=a/4,g=p*dp;c.fillStyle=`rgb(0,${Math.round(Hi.eyes*255)},255)`,c.beginPath(),c.arc(a*.75+p/2+Qs[0]*g,a/2+p/2+Qs[1]*g,Qs[2]*g,0,7),c.fill()}if(i){const p=a/2,g=a/4,_=xe(p,g),m=_.getContext("2d");m.drawImage(i,0,0,p,g);const d=m.getImageData(0,0,p,g),y=d.data;for(let v=0;v<y.length;v+=4)y[v+1]=y[v],y[v]=255,y[v+2]=0,y[v+3]=255;c.putImageData(d,0,a/2)}const h=p=>(t||e)&&(p==="upperArm"||p==="forearm")||t&&p==="hand",u=p=>(t||e)&&(p==="upperArm"||p==="forearm")?Hi.sleeve:t&&p==="hand"?.8:Hi[p];Do.forEach((p,g)=>l(u(p),g%8*a/8,(g<8?.75:.875)*a,a/8,a/8,V2.has(p)&&!h(p)));const f=new Vd(o);return f.flipY=n,f.colorSpace=on,f.generateMipmaps=!1,f.minFilter=an,s.set(r,f),f}function W2(n,t=512){const e=xe(t,t);Tf(e,n);const i=Ke(e);return fp||up.then(()=>{Tf(e,n),i.needsUpdate=!0}),i}const Lf=[new I(0,-.08,.066),new I(0,-.08,-.11),new I(0,-.058,-.196)],Ar=new I(0,-.07,-.153),Rf=[["hips",new I(0,-.08,0)],["chest",new I(0,0,0)],["head",new I(0,.08,0)],["handL",new I(0,-.08,0)],["handR",new I(0,-.08,0)]],za=new be,Cf=new be,Ha=new be,Pe=new be,Pf=new be,Zi=new be,Ki=new be,_i=new be,Va=new be,pe=new I,Vi=new I,mi=new I,Gi=new I,Il=new I,Dl=new I,Os=new I,Cn=new I,If=new I,Ga=new I,Wa=new I,X2=22*Math.PI/180;function Zs(n,t,e){if(!n)return;const i=Math.min(1,Math.abs(n.dot(t))),s=2*Math.acos(i);s>e&&s>1e-5&&(Pf.copy(t),t.slerpQuaternions(n,Pf,e/s))}function q2(n,t,e,i,s,r,a){const o=n.hips,c=n["leg"+t],l=n["shin"+t],h=n["foot"+t];if(!o||!c||!l||!h)return;c.getWorldPosition(Vi),l.getWorldPosition(mi),h.getWorldPosition(Gi),Il.set(Gi.x+e,Gi.y,Gi.z+i);const u=Vi.distanceTo(mi),f=mi.distanceTo(Gi);if(u<.05||f<.05)return;Dl.subVectors(Il,Vi);const p=Dl.length(),g=Math.abs(u-f)+.02,_=u+f-.005,m=Math.max(g,Math.min(_,p));if(p<1e-4)return;Os.copy(Dl).multiplyScalar(1/p);const d=Math.max(-1,Math.min(1,(u*u+m*m-f*f)/(2*u*m))),y=Math.sqrt(Math.max(0,1-d*d));o.getWorldQuaternion(Zi),Cn.subVectors(mi,Vi),Cn.addScaledVector(Os,-Cn.dot(Os)),Cn.lengthSq()<.001&&(Cn.set(0,0,-1).applyQuaternion(Zi),Cn.addScaledVector(Os,-Cn.dot(Os))),!(Cn.lengthSq()<1e-6)&&(Cn.normalize(),If.copy(Vi).addScaledVector(Os,u*d).addScaledVector(Cn,u*y),Ga.subVectors(mi,Vi).normalize(),Wa.subVectors(If,Vi).normalize(),Va.setFromUnitVectors(Ga,Wa),_i.copy(Zi).invert(),Pe.copy(_i).multiply(Va).multiply(Zi).multiply(c.quaternion).normalize(),Zs(r?.["leg"+t],Pe,a),c.quaternion.copy(Pe),c.updateMatrixWorld(!0),l.getWorldPosition(mi),h.getWorldPosition(Gi),Ga.subVectors(Gi,mi).normalize(),Wa.subVectors(Il,mi).normalize(),Va.setFromUnitVectors(Ga,Wa),c.getWorldQuaternion(Ki),_i.copy(Ki).invert(),Pe.copy(_i).multiply(Va).multiply(Ki).multiply(l.quaternion).normalize(),Zs(r?.["shin"+t],Pe,a),l.quaternion.copy(Pe),l.updateMatrixWorld(!0),s&&(l.getWorldQuaternion(Ki),_i.copy(Ki).invert(),Pe.copy(_i).multiply(s).normalize(),Zs(r?.["foot"+t],Pe,a),h.quaternion.copy(Pe),h.updateMatrixWorld(!0)))}const Xa=new Map,Df=n=>{const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function $2(n){const t=n.fps||30,e=n.frames||n.root?.length||1,i=Math.max(1/t,(e-1)/t),s=n.root||[],r=n.contact?.L||[],a=n.contact?.R||[],o={};for(const[d,y]of Object.entries(n.rot||{})){const v=new Array(y.length);for(let S=0;S<y.length;S++){const A=y[S];v[S]=new be(A[0],A[1],A[2],A[3]).normalize()}o[d]=v}const c=new Array(e),l=new Array(e),h=new Float32Array(e);c[0]=[0,0],l[0]=[0,0];let u=0,f=0,p=0,g=0;for(let d=0;d<e;d++){const y=r[d]===1||a[d]===1;if(h[d]=!y&&(s[d]?.[1]??0)>.3?1:0,d>0){const v=(s[d]?.[0]??0)-(s[d-1]?.[0]??0),S=(s[d]?.[2]??0)-(s[d-1]?.[2]??0),A=r[d-1]===1||a[d-1]===1;y||A?(u+=v,f+=S):(p+=v,g+=S),c[d]=[u,f],l[d]=[p,g]}}const _=new Float32Array(e);for(let d=0;d<e;d++){let y=0,v=0;for(let S=-3;S<=3;S++){const A=Math.max(0,Math.min(e-1,d+S));y+=h[A],v++}_[d]=y/v}const m=[];for(const[d,y]of Object.entries(n.events||{}))typeof y=="number"&&Number.isFinite(y)&&m.push({name:d,sec:y});return m.sort((d,y)=>d.sec-y.sec),{id:n.id||"",fps:t,frames:e,dur:i,loop:!!n.loop,root:s,groundDelta:c,airDelta:l,airSmooth:_,rot:o,boneNames:Object.keys(o),contact:{L:r,R:a},events:m,eventsMap:n.events||{}}}const pp=new Map,mp=n=>pp.get(n)||null;function Y2(n){if(Xa.has(n))return Xa.get(n);const t=typeof document<"u"&&document.baseURI?document.baseURI:"http://localhost/",e=new URL(`motions/${n}.json`,t),i=fetch(e).then(s=>{if(!s.ok)throw new Error(`loadClip(${n}): ${s.status}`);return s.json()}).then($2).then(s=>(pp.set(n,s),s)).catch(s=>{throw Xa.delete(n),s});return Xa.set(n,i),i}async function K2(n){const t={};return await Promise.all(n.map(e=>Y2(e).then(i=>{t[e]=i}).catch(()=>{t[e]=null}))),t}function j2(n){let t=n.userData._clipState;return t||(t={active:null,lastQuats:null,lastHipsY:null,lastWorldDelta:[0,0]},n.userData._clipState=t),t}function gp(n){const t=n.userData?.bones;if(!t)return null;const e={};for(const[i,s]of Object.entries(t))e[i]=s.quaternion.clone();return e}function Q2(n,t,e={}){if(!n||!t)return null;const i=j2(n),s=Math.max(0,Math.min(t.dur,e.from??0)),r=Math.max(.05,e.rate??1),a=Math.max(0,e.blendIn??.1),o=Math.max(0,e.blendOut??.15),c=e.rootScale||[1,1,1],l=[c[0]??1,c[1]??1,c[2]??1],h=Math.max(0,e.hold??0),u=e.root!==!1,f=e.lock!==!1,p=!!e.auto,g=!!(i.active&&!i.active.done&&i.lastQuats),_=g?i.lastQuats:gp(n),m=g?i.lastHipsY:n.userData?.bones?.hips?.position.y??null,d=new Set;for(const S of t.events)S.sec<s-1e-4&&d.add(S.name);const y={clip:t,t:s,from:s,dur:t.dur,hold:h,elapsed:0,rate:r,blendIn:a,blendOut:o,rootScale:l,onEvent:e.onEvent||null,done:!1,fired:d,fromPose:_,fromHipsY:m,chained:g,prevL:null,prevR:null,prevFootQL:null,prevFootQR:null,worldDeltaX:0,worldDeltaZ:0,useRoot:u,lock:f,auto:p,fadeAt:null,fadeDur:0};i.active=y;const v={get t(){return y.t},get dur(){return y.dur},get done(){return y.done},get worldDelta(){return{x:y.worldDeltaX,z:y.worldDeltaZ}},stop(){y.done=!0,i.active===y&&(i.active=null)}};return y.handle=v,v}function _p(n){const t=n?.userData?._clipState;if(!t)return;t.active&&(t.active.done=!0),t.active=null,t.lastQuats=null,t.lastHipsY=null;const e=n.userData?.bones?.hips;e&&(e.position.x=0,e.position.z=0)}function Uf(n,t=.12){const e=n?.userData?._clipState?.active;if(!(!e||e.done)){if(t<=.001){_p(n);return}e.fadeAt==null&&(e.fadeAt=e.elapsed,e.fadeDur=t)}}function Z2(n){const t=n?.userData?._clipState?.active;return!!(t&&!t.done)}function Ub(n,t=0){n?.userData?._clipState?.active?.auto||Yc(n,t)}function J2(n,t=0){n?.userData?._clipState?.active?.auto&&Yc(n,t)}function Yc(n,t=0){const e=n?.userData?._clipState,i=n?.userData?.bones;if(!e||!e.active||!i)return;const s=e.active,r=s.clip,a=s.dur+s.hold,o=Math.max(0,t);s.elapsed+=o*s.rate;const c=s.t,l=s.from+s.elapsed;r.loop?s.t=(l%s.dur+s.dur)%s.dur:s.t=Math.min(s.dur,l);for(const B of r.events)if(!s.fired.has(B.name)&&s.t>=B.sec-1e-4&&c<=B.sec+.15&&(s.fired.add(B.name),s.onEvent?.(B.name,s.t),e.active!==s||s.done)){e.active&&e.active!==s&&Yc(n,0);return}const h=a-l,u=s.fadeAt!=null?1-(s.elapsed-s.fadeAt)/Math.max(.001,s.fadeDur*s.rate):1;if(!r.loop&&h<=0||u<=0){s.done=!0,e.active=null;const B=i.hips;B&&(B.position.x=0,B.position.z=0);return}const f=Math.max(0,Math.min(r.frames-1,s.t*r.fps)),p=Math.floor(f),g=Math.min(r.frames-1,p+1),_=f-p,m=s.blendIn>1e-4?Math.max(0,Math.min(1,s.elapsed/s.blendIn)):1,d=Math.min(!r.loop&&s.blendOut>1e-4&&h<s.blendOut?Df(h/s.blendOut):1,Df(u)),y=s.chained&&s.blendIn>1e-4&&s.elapsed<s.blendIn&&s.fromPose,v=Math.max(.001,o*30),S=X2*v,A=e.lastQuats||s.fromPose;for(let B=0;B<r.boneNames.length;B++){const nt=r.boneNames[B],et=i[nt];if(!et)continue;const it=r.rot[nt];if(za.copy(it[p]),Cf.copy(it[g]),Ha.slerpQuaternions(za,Cf,_),y&&s.fromPose[nt])Pe.slerpQuaternions(s.fromPose[nt],Ha,m),d<1&&Pe.slerp(et.quaternion,1-d);else{const mt=m*d;mt>=.999?Pe.copy(Ha):Pe.slerpQuaternions(et.quaternion,Ha,mt)}A?.[nt]&&Zs(A[nt],Pe,S),et.quaternion.copy(Pe)}const M=i.hips,T=r.frames-1,C=r.root[0]||[0,.9,0],x=r.root[p]||C,b=r.root[g]||x,U=x[1]+(b[1]-x[1])*_,F=r.groundDelta[p],D=r.groundDelta[g],E=r.airDelta[p],P=r.airDelta[g],N=F[0]+(D[0]-F[0])*_,k=F[1]+(D[1]-F[1])*_,W=E[0]+(P[0]-E[0])*_,G=E[1]+(P[1]-E[1])*_,X=(r.root[T]?.[0]??0)-C[0],$=(r.root[T]?.[2]??0)-C[2],rt=r.groundDelta[T][0],z=r.groundDelta[T][1],j=r.airDelta[T][0],J=r.airDelta[T][1];let Q,tt;if(Math.abs(j)>.25){const B=(X*s.rootScale[0]-rt)/j;Q=N+W*B}else Q=(N+W)*s.rootScale[0];if(Math.abs(J)>.25){const B=($*s.rootScale[2]-z)/J;tt=k+G*B}else tt=(k+G)*s.rootScale[2];s.useRoot||(Q=0,tt=0);const xt=n.rotation.y,yt=Math.cos(xt),gt=Math.sin(xt),Dt=s.chained?1:m,V=(Q*yt+tt*gt)*Dt,Jt=(-Q*gt+tt*yt)*Dt;s.worldDeltaX=V,s.worldDeltaZ=Jt,M.position.x=0,M.position.z=0;const _t=r.airSmooth[p]+(r.airSmooth[g]-r.airSmooth[p])*_;let bt=U;s.rootScale[1]!==1&&(bt=.25+Math.max(0,U-.25)*(1+(s.rootScale[1]-1)*_t));const vt=M.position.y;if(y&&s.fromHipsY!==null){const B=s.fromHipsY+(bt-s.fromHipsY)*m;M.position.y=B*d+vt*(1-d)}else{const B=m*d;M.position.y=vt+(bt-vt)*B}const ce=n.children[0]?.scale?.y||1;n.position.x+=V,n.position.z+=Jt;const Tt=(r.contact.L?.[p]||0)===1,R=(r.contact.R?.[p]||0)===1;if(Tt||(s.prevL=null,s.prevFootQL=null),R||(s.prevR=null,s.prevFootQR=null),s.lock&&(Tt&&i.footL||R&&i.footR)){n.updateMatrixWorld(!0);const B=2.5*Math.PI/180*v;for(const wt of["L","R"]){const st=wt==="L"?Tt:R,qt=wt==="L"?s.prevFootQL:s.prevFootQR,Ut=i["foot"+wt],At=i["shin"+wt];!st||!qt||!Ut||!At||(Ut.getWorldQuaternion(Zi),Zs(qt,Zi,B),At.getWorldQuaternion(Ki),_i.copy(Ki).invert(),Pe.copy(_i).multiply(Zi).normalize(),A?.["foot"+wt]&&Zs(A["foot"+wt],Pe,S),Ut.quaternion.copy(Pe))}n.updateMatrixWorld(!0);let nt=0,et=0,it=0,mt=0;Tt&&i.footL&&(pe.copy(Ar).applyMatrix4(i.footL.matrixWorld),nt=pe.x,et=pe.z),R&&i.footR&&(pe.copy(Ar).applyMatrix4(i.footR.matrixWorld),it=pe.x,mt=pe.z);let lt=0,ft=0;Tt&&!R&&s.prevL?(lt=s.prevL[0]-nt,ft=s.prevL[1]-et):R&&!Tt&&s.prevR?(lt=s.prevR[0]-it,ft=s.prevR[1]-mt):Tt&&R&&s.prevL&&s.prevR&&(lt=(s.prevL[0]-nt+(s.prevR[0]-it))*.5,ft=(s.prevL[1]-et+(s.prevR[1]-mt))*.5),(lt||ft)&&(n.position.x+=lt,n.position.z+=ft,s.worldDeltaX+=lt,s.worldDeltaZ+=ft,n.updateMatrixWorld(!0));const Et=.0045*v;for(const wt of["L","R"]){const st=wt==="L"?Tt:R,qt=wt==="L"?s.prevL:s.prevR,Ut=i["foot"+wt];if(!st||!qt||!Ut)continue;pe.copy(Ar).applyMatrix4(Ut.matrixWorld);const At=pe.x-qt[0],St=pe.z-qt[1],pt=Math.hypot(At,St);if(pt>Et){const Ot=Et/pt,Zt=qt[0]+At*Ot-pe.x,ue=qt[1]+St*Ot-pe.z;Ut.getWorldQuaternion(za),q2(i,wt,Zt,ue,za,A,S)}}}n.updateMatrixWorld(!0);let w=1/0;for(const B of["L","R"]){const nt=i["foot"+B];if(nt)for(let et=0;et<Lf.length;et++)pe.copy(Lf[et]).applyMatrix4(nt.matrixWorld),pe.y<w&&(w=pe.y)}for(let B=0;B<Rf.length;B++){const[nt,et]=Rf[B],it=i[nt];it&&(pe.copy(et).applyMatrix4(it.matrixWorld),pe.y<w&&(w=pe.y))}w<0&&(M.position.y+=(-w+.001)/Math.max(.5,ce),n.updateMatrixWorld(!0)),Tt&&i.footL&&(pe.copy(Ar).applyMatrix4(i.footL.matrixWorld),s.prevL=[pe.x,pe.z],s.prevFootQL||(s.prevFootQL=new be),i.footL.getWorldQuaternion(s.prevFootQL)),R&&i.footR&&(pe.copy(Ar).applyMatrix4(i.footR.matrixWorld),s.prevR=[pe.x,pe.z],s.prevFootQR||(s.prevFootQR=new be),i.footR.getWorldQuaternion(s.prevFootQR)),e.lastQuats=gp(n),e.lastHipsY=M.position.y,e.lastWorldDelta=[s.worldDeltaX,s.worldDeltaZ]}const Nf=new $t,Fs=new I,vp=["hipsRx","hipsRy","hipsRz","spineRx","spineRy","spineRz","chestRx","chestRy","chestRz","neckRx","neckRy","headRx","headRy","armLx","armLy","armLz","foreL","armRx","armRy","armRz","foreR","legLx","legLy","legLz","shinL","footL","flatL","legRx","legRy","legRz","shinR","footR","flatR"],Z=Object.fromEntries(vp.map((n,t)=>[n,t])),ks=vp.length,tM=[["armLx","armRx"],["armLy","armRy"],["armLz","armRz"],["foreL","foreR"],["legLx","legRx"],["legLy","legRy"],["legLz","legRz"],["shinL","shinR"],["footL","footR"],["flatL","flatR"]],eM=["hipsRy","hipsRz","spineRy","spineRz","chestRy","chestRz","neckRy","headRy"],Qn=Math.PI*2,xi=(n,t,e)=>Math.max(t,Math.min(e,n)),Be=(n,t,e)=>{const i=xi((e-n)/(t-n),0,1);return i*i*(3-2*i)},Qe=(n,t,e)=>n+(t-n)*e,qa=[.9,3.2,6,8.6],Ul={thA:[.34,.46,.62,.7],thO:[.02,.12,.22,.28],knS:[1,1.35,1.8,2.1],knT:[.12,.3,.38,.44],lean:[.03,.1,.17,.25],arA:[.3,.55,.85,1.05],elb:[.35,1.25,1.5,1.55],pY:[.07,.1,.14,.17],air:[0,.015,.03,.04],heel:[1,.6,.2,0],fs:[0,.26,.35,.4],ft:[1.12,1,.97,.95]};function nM(n,t){let e=0;for(;e<2&&n>qa[e+1];)e++;const i=xi((n-qa[e])/(qa[e+1]-qa[e]),0,1);for(const s in Ul)t[s]=Qe(Ul[s][e],Ul[s][e+1],i);return t}const cc=n=>1.25+.37*n,no=n=>(n%Qn+Qn)%Qn/Math.PI,hc=(n,t)=>n>=t.fs&&n<=t.ft;function Of(n,t,e,i,s){const r=no(e);if(hc(r,i)){const a=(r-i.fs)/(i.ft-i.fs);n[Z["leg"+t+"x"]]=i.thO+i.thA*Math.cos(Math.PI*r),n[Z["shin"+t]]=.5*i.knT+.5*i.knT*Math.sin(Math.PI*a)+s,n[Z["flat"+t]]=1,n[Z["foot"+t]]=.3*i.heel*(1-Be(0,.18,a))-.7*Be(.6,1,a)}else{const a=(r>i.ft?r-i.ft:r+2-i.ft)/(2+i.fs-i.ft),o=1-Be(0,.2,a),c=Be(.78,1,a),l=r>i.ft?r:r+2,h=l+.16*Math.sin(Math.PI*xi((l-i.ft)/(2-i.ft),0,1));n[Z["leg"+t+"x"]]=i.thO+i.thA*Math.cos(Math.PI*h),n[Z["shin"+t]]=.5*i.knT+i.knS*Math.sin(Math.PI*a**.72)+s*c,n[Z["flat"+t]]=o+c,n[Z["foot"+t]]=-.7*o-.35*(1-o)*(1-c)+.3*i.heel*c}}const Ff=(n,t)=>{if(t<=0||t>=n.length-1)return 0;const e=n[t][0]-n[t-1][0],i=n[t+1][0]-n[t][0],s=(n[t][1]-n[t-1][1])/e,r=(n[t+1][1]-n[t][1])/i;if(s*r<=0)return 0;const a=2*i+e,o=i+2*e;return(a+o)/(a/s+o/r)},iM=(n,t)=>{const e=t.length;if(n<=t[0][0])return t[0][1];if(n>=t[e-1][0])return t[e-1][1];let i=1;for(;t[i][0]<n;)i++;const[s,r]=t[i-1],[a,o]=t[i],c=a-s,l=(n-s)/c,h=l*l,u=h*l;return(2*u-3*h+1)*r+(u-2*h+l)*c*Ff(t,i-1)+(-2*u+3*h)*o+(u-h)*c*Ff(t,i)},sM={shot:n=>({dur:.92,hit:.33,gate:1.45,ground:[[.05,"air",.025],[.13,"L"],[.45,"air",.045*n],[.6,"R"],[.76,"both"]],k:{legRx:[[0,.2],[.08,-.35],[.13,-.55],[.22,-.65-.2*n],[.28,-.1],[.33,.5],[.44,.85+.75*n],[.52,1.1],[.6,.32],[.76,.1],[.92,.15]],shinR:[[0,.3],[.08,.5],[.13,1],[.22,1.5+.45*n],[.28,1.75],[.33,1.1],[.44,.4],[.52,.55],[.6,.35],[.76,.45],[.92,.3]],footR:[[0,0],[.08,-.5],[.22,-.6],[.28,-.55],[.33,-.25],[.38,-.4],[.44,-.55],[.52,-.3],[.6,.12],[.7,0]],flatR:[[.56,0],[.62,1]],legRz:[[0,.03],[.22,.12],[.33,.02],[.44,-.1],[.6,.03]],legRy:[[0,0],[.22,.15],[.33,.05],[.6,0]],legLx:[[0,.45],[.08,.55],[.13,.42],[.22,.25],[.33,.05],[.44,-.15],[.52,-.4],[.6,-.35],[.76,.25],[.92,.1]],shinL:[[0,.9],[.08,.35],[.13,.15],[.22,.38],[.33,.38],[.44,.3],[.52,.9],[.6,1],[.76,1.2],[.92,.4]],footL:[[0,-.2],[.08,.15],[.13,.1],[.18,0],[.38,0],[.5,-.45],[.6,-.5],[.76,-.2],[.92,0]],flatL:[[.11,0],[.17,1],[.38,1],[.48,0]],legLz:[[0,.05]],legLy:[[0,.12]],hipsRy:[[0,-.05],[.13,-.2],[.22,-.35*n],[.28,-.05],[.33,.18],[.44,.42*n],[.6,.2],[.92,0]],hipsRx:[[0,0],[.13,.04],[.22,.02],[.33,-.05],[.44,-.03],[.92,0]],hipsRz:[[0,0],[.22,.06],[.33,.08],[.6,0],[.92,0]],spineRx:[[0,-.05],[.13,.04],[.22,.05],[.33,-.07],[.44,-.03],[.6,-.06],[.92,-.04]],chestRx:[[0,-.05],[.13,.03],[.22,.04],[.33,-.05],[.44,-.02],[.6,-.05],[.92,-.04]],spineRy:[[0,0],[.22,-.06],[.33,.04],[.44,.08],[.6,.03],[.92,0]],chestRy:[[0,0],[.22,-.12],[.33,.08],[.44,.15],[.6,.05],[.92,0]],spineRz:[[0,0],[.22,-.06],[.33,-.08],[.6,0],[.92,0]],chestRz:[[0,0],[.22,-.05],[.33,-.04],[.6,0]],neckRx:[[0,.1],[.13,-.15],[.22,-.25],[.33,-.32],[.44,-.18],[.6,.05],[.92,.1]],headRx:[[0,.04],[.22,-.1],[.33,-.12],[.5,0],[.92,.04]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.13,-.1],[.22,-.2],[.33,.15],[.44,-.35],[.6,-.2],[.76,.2],[.92,0]],armLz:[[0,.2],[.13,.8],[.22,1.3],[.33,.95],[.44,.6],[.6,.45],[.92,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.13,.6],[.22,.35],[.33,.5],[.44,.7],[.6,.9],[.92,1]],armRx:[[0,.3],[.13,-.2],[.22,-.45],[.33,-.25],[.44,.35],[.6,.25],[.76,-.2],[.92,0]],armRz:[[0,.15],[.22,.35],[.33,.3],[.44,.25],[.92,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.22,.5],[.33,.55],[.44,.8],[.92,1]]}}),pass:n=>({dur:.66,hit:.24,gate:1.45,ground:[[.04,"air",.015],[.11,"L"],[.4,"both"]],k:{legRx:[[0,.2],[.06,-.15],[.11,-.3],[.18,-.3-.15*n],[.24,.2],[.34,.3+.25*n],[.48,.2],[.66,.15]],shinR:[[0,.3],[.06,.5],[.11,.6],[.18,.62],[.24,.56],[.34,.45],[.48,.38],[.66,.3]],footR:[[0,0],[.11,.1],[.18,.2],[.34,.2],[.44,.05],[.66,0]],flatR:[[.36,0],[.42,1]],legRy:[[0,.05],[.11,.3],[.18,.95],[.3,1],[.4,.85],[.5,.2],[.66,.05]],legRz:[[0,.03],[.18,.15],[.24,.12],[.34,.06],[.5,.03]],legLx:[[0,.45],[.06,.5],[.11,.35],[.18,.18],[.24,.05],[.34,-.05],[.48,-.15],[.66,.05]],shinL:[[0,.9],[.06,.3],[.11,.18],[.18,.3],[.24,.3],[.34,.28],[.48,.4],[.66,.3]],footL:[[0,-.2],[.06,.12],[.11,.1],[.16,0],[.4,0],[.48,-.2],[.66,0]],flatL:[[.09,0],[.15,1]],legLz:[[0,.04]],legLy:[[0,.1]],hipsRy:[[0,-.03],[.11,-.1],[.18,-.18],[.24,.05],[.34,.2],[.5,.08],[.66,0]],hipsRx:[[0,0],[.24,-.05],[.66,0]],hipsRz:[[0,0],[.24,.05],[.66,0]],spineRx:[[0,-.05],[.24,-.08],[.66,-.03]],chestRx:[[0,-.05],[.24,-.07],[.66,-.03]],spineRy:[[0,0],[.18,-.04],[.34,.06],[.66,0]],chestRy:[[0,0],[.18,-.06],[.34,.08],[.66,0]],spineRz:[[0,0]],chestRz:[[0,0]],neckRx:[[0,.08],[.11,-.15],[.24,-.3],[.4,-.05],[.66,.06]],headRx:[[0,.03],[.24,-.1],[.4,0],[.66,.03]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.11,0],[.18,.1],[.34,-.2],[.66,0]],armLz:[[0,.2],[.11,.45],[.18,.6],[.34,.45],[.66,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.18,.5],[.66,.9]],armRx:[[0,.3],[.11,-.1],[.18,-.25],[.34,.2],[.66,0]],armRz:[[0,.15],[.18,.35],[.34,.25],[.66,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.18,.55],[.66,.9]]}})},kf=[[0,-.08,.066],[0,-.08,-.11],[0,-.058,-.196]],vi={id:"run_jog",t0:19/30,in:[1.2,2],out:[4.5,5.1],on:!0},Bf=new be,zf=new be;function rM(){const n=mp(vi.id);if(!n)return null;if(n._sm)return n._sm;const t=n.frames,e={};for(const[i,s]of Object.entries(n.rot)){const r=new Array(t);for(let a=0;a<t;a++){const o=s[(a-1+t)%t],c=s[a],l=s[(a+1)%t],h=o.dot(c)<0?-1:1,u=l.dot(c)<0?-1:1,f=new be(.25*h*o.x+.5*c.x+.25*u*l.x,.25*h*o.y+.5*c.y+.25*u*l.y,.25*h*o.z+.5*c.z+.25*u*l.z,.25*h*o.w+.5*c.w+.25*u*l.w);r[a]=f.normalize()}e[i]=r}return n._sm={rot:e,n:t,fps:n.fps,dur:t/n.fps,names:Object.keys(e)}}class xp{constructor(t,e){this.root=t,this.B=e,this.p=new Float32Array(ks),this.q=new Float32Array(ks),this.g={},this.phase=0,this.t=Math.random()*10,this.v=0,this.vs=0,this.acc=0,this.turn=0,this.yaw=t.rotation.y;const i=e.hips.position.y,s=-e.legL.position.y,r=-e.shinL.position.y,a=-e.footL.position.y;this.dim={hy:i,L1:r,L2:a,base:i-s-r-a+s},this.mode="move",this.jw=0,this.gw=0,this.k=null,this.kw=0,this.kc=0,this.wc=0,this.runMo=vi.on,this.onKick=null,this.y=i,this.yT=i,this._slide=new I,this.lock=null,this.yA=i;for(const o of["armL","armR","legL","legR"])e[o].rotation.order="XZY";e.hips.rotation.order="YXZ"}play(t,e={}){const i=typeof t=="string"?mp(t):t;return!i||!this.root.userData?.bones?null:Q2(this.root,i,{...e,auto:!0})}get playing(){return Z2(this.root)}stopClip(t=0){t>0?Uf(this.root,t):_p(this.root)}kick({type:t="shot",foot:e="R",power:i=1}={}){const s=sM[t](xi(i,.3,1)),r=e==="L";let a=0;if(this.vs>1.2){const o=no(this.phase+(r?Math.PI:0)),c=s.gate-.1,l=s.gate+.3;(o<c||o>l)&&(a=((s.gate-o)%2+2)%2*Math.PI/(Qn*this.vs/cc(this.vs))),a>.35&&(a=0)}return this.k={t:-a,d:s,left:r,done:!1,seg:-1},this.lock=null,Uf(this.root,.1),a+s.hit}get slide(){return this._slide}instep(t="R",e=new I){return this.root.updateMatrixWorld(!0),e.set(0,-.045,-.1).applyMatrix4(this.B["foot"+t].matrixWorld)}get kicking(){return!!this.k}update(t,e=0){this.pose(t,e),J2(this.root,t)}pose(t,e=0){const i=this.p,s=this.B;if(t>0){this.acc+=((e-this.v)/t-this.acc)*Math.min(1,t*6);let D=this.root.rotation.y-this.yaw;D=Math.atan2(Math.sin(D),Math.cos(D)),this.turn+=(xi(D/t,-6,6)-this.turn)*Math.min(1,t*5)}this.yaw=this.root.rotation.y,this.v=e,this.t+=t,this.vs+=(e-this.vs)*Math.min(1,t*8);const r=this.vs,a=this.t;this.phase+=Qn*e*t/cc(Math.max(e,.6));const o=this.phase,c=Math.cos(o),l=Math.sin(o),h=Be(2,9,-this.acc)*Be(.5,3,r+1),u=Be(2,7,this.acc),f=Be(.15,1.1,r),p=Be(1.6,5,r),g=nM(r,this.g);g.thA*=1-.3*h,g.thO+=.07*u,i.fill(0),Of(i,"L",o,g,.3*h),Of(i,"R",o+Math.PI,g,.3*h);const _=g.lean+.16*u-.2*h;i[Z.hipsRx]=-.3*_,i[Z.spineRx]=-.35*_,i[Z.chestRx]=-.35*_,i[Z.neckRx]=.4*_,i[Z.headRx]=.2*_,i[Z.hipsRy]=-g.pY*c,i[Z.spineRy]=.9*g.pY*c,i[Z.chestRy]=.9*g.pY*c,i[Z.hipsRz]=-.035*l,i[Z.spineRz]=.025*l;const m=-g.arA*c,d=g.arA*c,y=.45+.3*Be(4,8,r);if(i[Z.armLx]=(m>0?m*y:m)-.1*p,i[Z.armRx]=(d>0?d*y:d)-.1*p,i[Z.foreL]=g.elb*(1+.28*(m/g.arA)),i[Z.foreR]=g.elb*(1+.28*(d/g.arA)),i[Z.armLz]=i[Z.armRz]=.13+.05*p+.3*h,i[Z.armLy]=.3*p*Math.max(0,m),i[Z.armRy]=.3*p*Math.max(0,d),f<1){const D=this.q,E=Math.sin(a*1.7),P=Math.sin(a*.43);D.fill(0),D[Z.legLx]=.05+.01*P,D[Z.legRx]=-.02-.01*P,D[Z.shinL]=.1,D[Z.shinR]=.05,D[Z.flatL]=D[Z.flatR]=1,D[Z.legLz]=D[Z.legRz]=.035,D[Z.legLy]=D[Z.legRy]=.12,D[Z.hipsRz]=.015*P,D[Z.spineRz]=-.012*P,D[Z.chestRx]=.012*E,D[Z.spineRx]=-.02,D[Z.neckRy]=.1*Math.sin(a*.31),D[Z.headRy]=.08*Math.sin(a*.31),D[Z.armLx]=.04,D[Z.armRx]=-.02,D[Z.armLz]=D[Z.armRz]=.14+.012*E,D[Z.foreL]=.24,D[Z.foreR]=.2,D[Z.armLy]=D[Z.armRy]=.25;for(let N=0;N<ks;N++)i[N]=Qe(D[N],i[N],f)}this.jw+=((this.mode==="jockey"?1:0)-this.jw)*Math.min(1,t*7+(t===0?1:0)),this.gw+=((this.mode==="gk"?1:0)-this.gw)*Math.min(1,t*7+(t===0?1:0));const v=Math.max(this.jw,this.gw);if(v>.001){const D=this.q,E=this.gw/(this.jw+this.gw),P=Math.sin(a*3.1)*.03,N=.5*f;D.fill(0),D[Z.legLx]=.58+P+N*.3*c,D[Z.legRx]=.5+P-N*.3*c,D[Z.shinL]=.95+2*P+N*.3*Math.max(0,-l),D[Z.shinR]=.85+2*P+N*.3*Math.max(0,l),D[Z.flatL]=D[Z.flatR]=1,D[Z.legLz]=D[Z.legRz]=Qe(.26,.34,E),D[Z.legLy]=D[Z.legRy]=.2,D[Z.hipsRx]=-.12,D[Z.spineRx]=-.2,D[Z.chestRx]=-.14,D[Z.neckRx]=.3,D[Z.headRx]=.12,D[Z.armLx]=Qe(.2,.55,E),D[Z.armRx]=Qe(.3,.55,E),D[Z.armLz]=Qe(.55,.5,E),D[Z.armRz]=Qe(.5,.5,E),D[Z.foreL]=Qe(.95,1,E),D[Z.foreR]=Qe(1,1,E),D[Z.armLy]=D[Z.armRy]=Qe(.2,-.2,E);for(let k=0;k<ks;k++)i[k]=Qe(i[k],D[k],v)}if(this.kw=0,this.k&&(this.k.t+=t)>0){const D=this.k,E=D.d,P=this.q;!D.done&&D.t>=E.hit&&(D.done=!0,this.onKick?.(D));const N=Be(0,.09,D.t)*(1-Be(E.dur-.2,E.dur,D.t));this.kw=N;for(let k=0;k<ks;k++)P[k]=i[k];for(const k in E.k)P[Z[k]]=iM(D.t,E.k[k]);if(D.left){for(const[k,W]of tM){const G=P[Z[k]];P[Z[k]]=P[Z[W]],P[Z[W]]=G}for(const k of eM)P[Z[k]]=-P[Z[k]]}for(let k=0;k<ks;k++)i[k]=Qe(i[k],P[k],N);D.t>=E.dur&&(this.k=null)}const S=xi(this.turn*r*.035,-.32,.32);s.hips.rotation.set(i[Z.hipsRx],i[Z.hipsRy],i[Z.hipsRz]+S),s.spine.rotation.set(i[Z.spineRx],i[Z.spineRy],i[Z.spineRz]),s.chest.rotation.set(i[Z.chestRx],i[Z.chestRy],i[Z.chestRz]-S*.4),s.neck.rotation.set(i[Z.neckRx],i[Z.neckRy],-S*.4),s.head.rotation.set(i[Z.headRx],i[Z.headRy],0),s.armL.rotation.set(i[Z.armLx],-i[Z.armLy],-i[Z.armLz]),s.armR.rotation.set(i[Z.armRx],i[Z.armRy],i[Z.armRz]),s.foreL.rotation.x=i[Z.foreL],s.foreR.rotation.x=i[Z.foreR],s.legL.rotation.set(i[Z.legLx],i[Z.legLy],-i[Z.legLz]),s.legR.rotation.set(i[Z.legRx],-i[Z.legRy],i[Z.legRz]),s.shinL.rotation.x=-i[Z.shinL],s.shinR.rotation.x=-i[Z.shinR],s.footL.rotation.x=i[Z.flatL]*(i[Z.shinL]-i[Z.legLx]-i[Z.hipsRx])+i[Z.footL],s.footR.rotation.x=i[Z.flatR]*(i[Z.shinR]-i[Z.legRx]-i[Z.hipsRx])+i[Z.footR];const A=this.k?this.k.t<this.k.d.dur-.2?1:1-Be(this.k.d.dur-.2,this.k.d.dur,this.k.t):0;this.kc=A>this.kc?Math.min(A,this.kc+t/.15):A;const M=this.runMo?Be(vi.in[0],vi.in[1],r)*(1-Be(vi.out[0],vi.out[1],r))*(1-v)*(1-Math.max(this.kw,this.kc)):0;if(this.wc=M,M>.002){const D=rM();if(D){const E=(o%Qn+Qn)%Qn/Qn,P=(vi.t0+E*D.dur)*D.fps%D.n,N=Math.floor(P),k=(N+1)%D.n,W=P-N;for(const G of D.names){const X=s[G];X&&(Bf.copy(D.rot[G][N]).slerp(D.rot[G][k],W),X.quaternion.slerp(Bf,M))}S&&(zf.setFromAxisAngle(Fs.set(0,0,1),S*M),s.hips.quaternion.multiply(zf))}else this.wc=0}const T=this.plant();let C=T;this._slide.set(0,0,0);const x=this.k&&this.k.t>0?this.groundMode():null;if(x){const D=this.k;if(x.side)this.y=C=this.plant(x.side),s.hips.position.y=C,this.footLock(x.side,x.i);else if(x.air){D.seg!==x.i&&(D.seg=x.i,this.yA=this.y);const E=xi((D.t-x.t0)/(x.t1-x.t0),0,1),P=x.next?this.plant(x.next):T;this.y=C=Math.max(T,Qe(this.yA,P,Be(0,1,E))+x.hop*Math.sin(Math.PI*E)),this.lock=null}else this.lock=null,this.y=t>0?Math.max(T,this.y+(T-this.y)*Math.min(1,t*20)):T;x.side&&(D.seg=x.i),s.hips.position.y=this.y,this.yT=this.y;return}this.lock=null;const b=no(o),U=no(o+Math.PI);if(this.wc<.5&&f>.5&&v<.5&&!(this.k&&this.k.t>0)&&!hc(b,g)&&!hc(U,g)){const D=b>g.ft&&b<1+g.fs?b:U,E=xi((D-g.ft)/(1+g.fs-g.ft),0,1),P=g.thO+g.thA*Math.cos(Math.PI*g.fs)+i[Z.hipsRx],N=this.dim.base+this.dim.L1*Math.cos(P)+this.dim.L2*Math.cos(P-.5*g.knT);C=Math.max(T,Qe(this.yT,N,E)+g.air*Math.sin(Math.PI*E))}else this.yT=T;this.y=t>0?Math.max(T,this.y+(C-this.y)*Math.min(1,t*30)):C,s.hips.position.y=this.y}groundMode(){const t=this.k,e=t.d.ground,i=h=>t.left&&(h==="L"||h==="R")?h==="L"?"R":"L":h;let s=-1;for(let h=0;h<e.length;h++)t.t>=e[h][0]&&(s=h);if(s<0)return null;const[r,a,o=0]=e[s],c=e[s+1]?.[0]??t.d.dur,l=e[s+1]?.[1];return a==="both"?{i:s,both:!0}:a==="air"?{i:s,air:!0,t0:r,t1:c,hop:o,next:l==="L"||l==="R"?i(l):null}:{i:s,side:i(a)}}footLock(t,e){this.root.updateMatrixWorld(!0),Fs.set(...kf[1]).applyMatrix4(this.B["foot"+t].matrixWorld),!this.lock||this.lock.seg!==e?this.lock={seg:e,side:t,x:Fs.x,z:Fs.z}:this._slide.set(Fs.x-this.lock.x,0,Fs.z-this.lock.z)}plant(t){const e=this.B;let i=9;e.hips.position.y=this.dim.hy,e.hips.updateMatrix();for(const s of t?[t]:["L","R"]){const r=e["leg"+s],a=e["shin"+s],o=e["foot"+s];r.updateMatrix(),a.updateMatrix(),o.updateMatrix(),Nf.multiplyMatrices(e.hips.matrix,r.matrix).multiply(a.matrix).multiply(o.matrix);const c=Nf.elements;for(const[l,h,u]of kf)i=Math.min(i,c[1]*l+c[5]*h+c[9]*u+c[13])}return this.dim.hy-i}}const aM=Object.freeze(Object.defineProperty({__proto__:null,Anim:xp,RUN_MO:vi,preloadMotions:K2,stride:cc},Symbol.toStringTag,{value:"Module"}));let Nl=null;function oM(){if(!Nl){const t=xe(64,64),e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(0,0,0,0.55)"),i.addColorStop(.6,"rgba(0,0,0,0.22)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),Nl=Ke(t)}const n=new le(new En(1.1,.8).rotateX(-Math.PI/2),new Sn({map:Nl,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.6}));return n.position.y=.022,n.renderOrder=1,n}function yp(n){const t=new Qi,{list:e,by:i}=U2(),s=new Zn({map:W2(n,n.res||256),roughness:1,roughnessMap:G2({gk:!!n.gk,longSleeve:!!n.longSleeve}),metalness:0,envMapIntensity:n.envIntensity??.45});n.envMap&&(s.envMap=n.envMap);const r=new gy(D2(n.hairStyle||"short"),s);r.add(i.hips),r.bind(new kc(e)),r.castShadow=!0,r.frustumCulled=!0,r.boundingSphere=new Ln(new I(0,.9,0),1.5);const a=(n.height||1.8)/1.8,o=a*(n.build||1);r.scale.set(o,a,o),t.add(r,oM()),t.position.set(n.x||0,0,n.z||0);const c=new xp(t,i);return t.userData={anim:c,bones:i,mesh:r},c.update(0,0),t}const On={white:{shirt:"#f4f6fa",trim:"#8f0f24",sleeve:"#8f0f24",shorts:"#f4f6fa",shortsTrim:"#8f0f24",socks:"#8f0f24",sockTrim:"#f4f6fa",ink:"#8f0f24"},red:{shirt:"#d0111f",trim:"#1a1a1e",shorts:"#f4f4f4",shortsTrim:"#d0111f",socks:"#1a1a1e",sockTrim:"#d0111f",ink:"#ffffff"},keeper:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1},keeper2:{shirt:"#2e7d32",trim:"#0f2a12",shorts:"#2e7d32",socks:"#2e7d32",ink:"#f4f6fa",gk:1}},uc="./models/";let bn=null;const rn=n=>new Promise((t,e)=>{const i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error(n)),i.src=uc+n});async function Mp(){if(bn)return bn;const{loadPlayerModel:n,playerFromGLTF:t}=await Pt(async()=>{const{loadPlayerModel:d,playerFromGLTF:y}=await import("./gltfPlayer-CTYtvHwC.js");return{loadPlayerModel:d,playerFromGLTF:y}},[],import.meta.url),[e,i,s,r,a,o,c,l,h,u,f,p,g,_,m]=await Promise.all([n(uc+"player.glb"),n(uc+"player_hi.glb").catch(()=>null),rn("face_01.png"),rn("head_detail.png"),rn("brows.png").catch(()=>null),rn("face_rough.png").catch(()=>null),rn("scalp_full.png"),rn("scalp_fade.png"),rn("scalp_buzz.png"),rn("scalp_part.png").catch(()=>null),rn("hair_strands.png"),rn("hair_strands_curly.png"),rn("brows_thin.png").catch(()=>null),rn("brows_thick.png").catch(()=>null),rn("hairline.png").catch(()=>null)]);return bn={game:e,hi:i||e,make:t,images:{face:s,headDetail:r,brows:a,faceRough:o,browsThin:g,browsThick:_,hairlineImg:m},scalp:{full:c,fade:l,buzz:h,part:u||c},strands:{straight:f,curly:p}},bn}function Sp(n,t="game"){if(!bn)return yp(n);const e=k2(n.hairStyle);return bn.make(t==="hi"?bn.hi:bn.game,{res:t==="far"?512:1024,...n,hairStyle:e.id,...bn.images,scalp:bn.scalp[e.scalp],hairStrands:e.strands?bn.strands[e.strands]:null,lod:t==="far"})}const lM=Object.freeze(Object.defineProperty({__proto__:null,loadModels:Mp,spawnPlayer:Sp},Symbol.toStringTag,{value:"Module"})),fc=()=>{const{w:n,h:t}=Eo();return n/t},Ol=13172526,Fl=(n,t=.95)=>new Sn({color:n,transparent:!0,opacity:t,depthWrite:!1,fog:!1,side:He,toneMapped:!1});function ji(n,t,e,i,s,r={},a="far"){const o=Sp({...t,num:e,x:i,z:s,...cp(me),boots:["#e9e9e9","#f5c451","#30d5c8","#111111"][me()*4|0],height:1.72+me()*.16,build:.96+me()*.09,...r},a);return n.add(o),o}const kr=(n,t,e)=>{n.rotation.y=Math.atan2(-0,-e)};function bp(n){const t=xe(128,64),e=t.getContext("2d");e.fillStyle="#fafafa",e.fillRect(0,0,128,64),e.fillStyle="#1b1b1f";for(let s=0;s<9;s++)e.beginPath(),e.arc(s*37%128,10+s*23%50,7,0,7),e.fill();const i=new le(new Wc(.11,20,14),new Zn({map:Ke(t),roughness:.4}));return i.castShadow=!0,n.add(i),i}function cM(n){const t=new Qi,e=new le(new Vc(.7,.8,48).rotateX(-Math.PI/2),Fl(Ol));e.position.y=.05,t.add(e);const i=new Yd,s=.5;i.moveTo(0,s),i.lineTo(s,-s*.35),i.lineTo(s*.45,-s*.35),i.lineTo(0,s*.25),i.lineTo(-s*.45,-s*.35),i.lineTo(-s,-s*.35),i.closePath();const r=new le(new Gc(i).rotateX(-Math.PI/2),Fl(Ol));r.position.set(0,.06,-1.35),t.add(r);const a=new le(new Hc(.12,.22,3).rotateX(Math.PI),Fl(Ol));return a.position.y=2.2,t.add(a),t.renderOrder=5,n.add(t),t}const $a=(n,t)=>Math.atan2(-n,-t);function kl(n,t,e,i=7){let s=t-n.rotation.y;s=Math.atan2(Math.sin(s),Math.cos(s)),n.rotation.y+=s*Math.min(1,e*i)}const dc={name:"YUTY",skin:"#e2ad82",hair:"#2a2a30",hairStyle:"short",faceShape:"a",boots:"#f2f2f2",height:1.8,build:1,res:1024};function hM(n){ip(12345);const t=new Fc,e=rp(t,{quality:n});let i=ji(t,On.white,30,0,6,{...dc,res:2048},"hi");kr(i,0,-1);const s=bp(t);s.position.set(.42,.11,5.72),e.aimLight(0,0);const r=ap(t),a=new Ve(66,fc(),.3,600);let o="title",c=0,l=0,h=null,u={top:0,bottom:.4},f=-1;const p=1e3,g=(_,m)=>{i.userData.anim.update(_,0),a.aspect=fc(),r(o!=="title",0,6);const d=Math.round(p/a.aspect);if(o==="title"){const v=Math.max(.05,u.bottom-u.top),S=(u.top+u.bottom)/2;let A=Math.min(30,2/(.84*v*2*Math.tan(50*Math.PI/360)));if(f>=0){f+=_;const C=Math.min(1,f/1.2);A*=1+.3*(1-C)**3,C>=1&&(f=-1)}const M=Math.sin(m*.11)*.35,T=Math.sin(m*.07)*.05;a.fov=50,a.position.set(.2+M,.78+T,6+A),a.lookAt(.08+M*.3,.96,6),a.setViewOffset(p,d,0,Math.round((.5-S)*d),p,d)}else{l+=_*.25,c+=(Math.sin(l)*.5-c)*Math.min(1,_*2);const[y,v,S]=o==="face"?[.42,1.66,26]:o==="feet"?[.62,.1,28]:[2.05,.98,30],A=Math.max(.2,u.bottom-u.top-.06),M=y/(.86*A*2*Math.tan(S*Math.PI/360));a.fov=S,a.position.set(Math.sin(c)*M,v+(o==="face"?.02:o==="feet"?.45:.12),6-Math.cos(c)*M),a.lookAt(0,v,6);const T=(u.top+u.bottom)/2+.02;a.setViewOffset(p,d,0,Math.round((.5-T)*d),p,d)}a.updateProjectionMatrix()};return g(0,0),{scene:t,camera:a,update:g,view(_,m){o=_,m&&(u=m),s.visible=_!=="feet",_==="title"?s.position.set(.42,.11,5.72):s.position.set(.3,.11,5.45)},intro(){f=0},setMe(_){const m=JSON.stringify(_);m!==h&&(h=m,t.remove(i),i=ji(t,On.white,30,0,6,{...dc,..._,res:2048},"hi"),kr(i,0,-1))}}}function uM(n,t,e){ip(777);const i=new Fc,s=rp(i,{quality:n}),r=ji(i,On.white,30,0,10,dc,"game"),a=bp(i),o=cM(i),c=[[-21,-8],[20,-4],[3,-16],[-9,18],[10,22],[-24,26],[24,28],[0,34],[-6,40],[6,40]].map(([E,P],N)=>ji(i,On.white,[11,7,9,8,6,3,2,4,5,14][N],E,P)),l=[[-3,-8],[-7,-28],[7,-29],[-19,-24],[19,-22],[-11,-14],[11,-12],[0,-2],[-15,4],[15,6]].map(([E,P],N)=>ji(i,On.red,[6,4,5,2,3,8,14,10,7,11][N],E,P)),h=ji(i,On.keeper,1,0,-50.5,{height:1.88});kr(h,0,1),h.userData.anim.mode="gk";const u=ji(i,On.keeper2,1,0,50,{height:1.88});kr(u,0,-1);const f=new Ve(70,fc(),.3,600),p=new I,g=new I,_=[...c,...l],m=_.map(E=>({x:E.position.x,z:E.position.z,v:0})),d=6.6,y=45.5,v=9.8,S=E=>{const P=1-Math.min(1,Math.max(0,(E-26)/18))**2;return{x:Math.sin(E*.09)*6*P-2,z:10-E}};let A,M,T,C,x,b;const U=new I,F=()=>{A=0,M=0,T="run",C=0,x=null,b=null,U.set(0,0,0),p.set(0,0,0),g.set(0,0,0),_.forEach((P,N)=>{P.position.set(m[N].x,0,m[N].z),m[N].v=0});const E=S(0);r.position.set(E.x,0,E.z),kr(r,0,-1)};F();const D=E=>{const P=r.userData.anim;T==="run"?(M=Math.min(d,M+5.5*E),A>=y&&(T="shoot",b={t:0,hit:P.kick({type:"shot",foot:"R",power:1}),from:a.position.clone()})):T==="shoot"?M=Math.max(2.4,M-7*E):(M=Math.max(0,M-8*E),C+=E,C>3.4&&F()),A+=M*E;const N=S(A),k=S(A+.5),W=k.x-N.x,G=k.z-N.z,X=Math.hypot(W,G)||1,$=W/X,rt=G/X;if(N.x+=U.x,N.z+=U.z,r.position.x=N.x,r.position.z=N.z,kl(r,$a(W,G),E,9),P.update(E,M),(P.slide.x||P.slide.z)&&(U.x-=P.slide.x,U.z-=P.slide.z,N.x-=P.slide.x,N.z-=P.slide.z,r.position.x=N.x,r.position.z=N.z),T==="run"){const J=A%2.9/2.9,Q=.6+.95*Math.sin(Math.min(1,J*1.4)*Math.PI/2)-.3*J;a.position.set(N.x+$*Q-rt*.12,.11,N.z+rt*Q+$*.12),a.rotation.x-=M*E/.11}else if(T==="shoot"){b.t+=E;const J=P.lock,Q=b.hit-b.t;if(J&&J.side==="L"){const tt=r.rotation.y,xt=-Math.sin(tt),yt=-Math.cos(tt),gt=Math.cos(tt),Dt=-Math.sin(tt),V=J.x+xt*.18+gt*.2,Jt=J.z+yt*.18+Dt*.2,_t=Q>E?E/Q:1;a.position.x+=(V-a.position.x)*_t,a.position.z+=(Jt-a.position.z)*_t}else a.position.x+=$*M*.9*E,a.position.z+=rt*M*.9*E;if(a.rotation.x-=M*E/.11,b.t>=b.hit){const gt=Math.hypot(2.9-a.position.x,-52.9-a.position.z)/27;x=new I((2.9-a.position.x)/gt,(1.75-.11)/gt+.5*v*gt,(-52.9-a.position.z)/gt),T="after",e?.("shot")}}else x&&(x.y-=v*E,a.position.addScaledVector(x,E),a.rotation.x-=20*E,a.position.z<-53.9&&!b.in&&(b.in=!0,x.set(x.x*.08,0,0),e?.("goal")),a.position.y<.11&&(a.position.y=.11,x.y=Math.abs(x.y)*.35,x.x*=.8,x.z*=.8));o.position.set(N.x,0,N.z),o.rotation.y=r.rotation.y,o.children[1].visible=T==="run",_.forEach((J,Q)=>{const tt=m[Q],xt=Q>=c.length,yt=tt.x+(N.x-tt.x)*(xt?.18:.05),gt=tt.z+(xt?-A*.35:-A*.6),Dt=yt-J.position.x,V=gt-J.position.z,Jt=Math.hypot(Dt,V),_t=Jt<.25?0:Math.min(xt?4.6:5.6,Jt*1.7);tt.v+=Math.max(-7*E,Math.min(4.5*E,_t-tt.v)),Jt>.01&&(J.position.x+=Dt/Jt*tt.v*E,J.position.z+=V/Jt*tt.v*E);const bt=Math.hypot(N.x-J.position.x,N.z-J.position.z);kl(J,tt.v>1.2?$a(Dt,V):$a(a.position.x-J.position.x,a.position.z-J.position.z),E,6),J.userData.anim.mode=xt&&bt<13&&tt.v<2.6?"jockey":"move",J.userData.anim.update(E,tt.v)}),h.position.x+=(Math.max(-2.5,Math.min(2.5,a.position.x*.25))-h.position.x)*Math.min(1,E*2),kl(h,$a(a.position.x-h.position.x,a.position.z-h.position.z),E,5),h.userData.anim.update(E,.4),u.userData.anim.update(E,0);const z=new I(N.x+.35,3.4,N.z+6.5);p.lengthSq()===0?p.copy(z):p.lerp(z,Math.min(1,E*3.5));const j=new I(N.x*.9,1.7,N.z-32);g.lengthSq()===0?g.copy(j):g.lerp(j,Math.min(1,E*2.5)),f.position.copy(p),f.lookAt(g),s.aimLight(N.x,N.z-12),t?.({me:[N.x,N.z],ball:[a.position.x,a.position.z],mates:c.map(J=>[J.position.x,J.position.z]),opps:[...l,h].map(J=>[J.position.x,J.position.z])})};return D(0),{scene:i,camera:f,update:D,reset:F}}const Bl=()=>{const{w:n,h:t}=Eo();return n/t};function fM(){const n=new Fc;n.background=new Ht(1713976);const t=xe(512,512),e=t.getContext("2d");e.fillStyle="#2f8a45",e.fillRect(0,0,512,512),e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=3,e.strokeRect(0,0,512,512);const i=Ke(t,!0);i.repeat.set(40,40);const s=new le(new En(40,40).rotateX(-Math.PI/2),new Zn({map:i,roughness:.95}));s.receiveShadow=!0,n.add(s),n.add(new tp(13623551,2375724,1.25));const r=new bi(16777215,2.1);r.position.set(-5.6,14,6.8),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:40}),r.shadow.bias=-5e-4,n.add(r,r.target);const a=new bi(14674175,.7);a.position.set(40,50,-30),n.add(a);const o=new bi(16773602,0),c=new bi(13623551,0);o.position.set(-3,4.5,-5),c.position.set(4,3,6),n.add(o,c);const l=ap(n),h=new Ve(30,Bl(),.2,100);let u=null,f=0,p=null,g=!1;const _={scene:n,camera:h,async look({env:m=!1,closeup:d=!1,create:y=!1}={}){if(l(y,0,0),m&&!p){const{RoomEnvironment:v}=await Pt(async()=>{const{RoomEnvironment:A}=await import("./RoomEnvironment-BvQGtxzs.js");return{RoomEnvironment:A}},[],import.meta.url),S=new tc(window.__LR.stage.renderer);p=S.fromScene(new v,.04).texture,S.dispose()}_.env=m?p:null,o.intensity=d?2.2:0,c.intensity=d?1.4:0,r.intensity=d?.9:2.1},spawn(m={}){return u&&n.remove(u),u=yp({...On[m.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,...m}),n.add(u),_.player=u,u},view(m="side",d=6.2,y=.95,v=30,S=0){const A=(u?u.position.x:0)+S,M=u?u.position.z:0;if(h.fov=v,m==="game"){h.fov=70,h.position.set(A+.35,3.4,M+6.5),h.lookAt(A,1.7,M-26),h.aspect=Bl(),h.updateProjectionMatrix();return}const T={side:[1,0],back:[0,1],front:[0,-1],q:[.55,.84],qf:[.6,-.8],qfl:[-.6,-.8],left:[-1,0],qb:[-.6,.8]}[m];h.position.set(A+T[0]*d,y+d*.08,M+T[1]*d),h.lookAt(A,y,M),h.aspect=Bl(),h.updateProjectionMatrix()},async motions(m){const{preloadMotions:d}=await Pt(async()=>{const{preloadMotions:y}=await Promise.resolve().then(()=>aM);return{preloadMotions:y}},void 0,import.meta.url);return d(m)},img(m){return new Promise((d,y)=>{const v=new Image;v.onload=()=>d(v),v.onerror=y,v.src=m})},async spawnGLB(m,d={}){const{loadPlayerModel:y,playerFromGLTF:v}=await Pt(async()=>{const{loadPlayerModel:A,playerFromGLTF:M}=await import("./gltfPlayer-CTYtvHwC.js");return{loadPlayerModel:A,playerFromGLTF:M}},[],import.meta.url),S=await y(m);return u&&n.remove(u),u=v(S,{...On[d.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,envMap:_.env,...d}),n.add(u),_.player=u,u},async spawnModel(m={},d="game"){const{loadModels:y,spawnPlayer:v}=await Pt(async()=>{const{loadModels:S,spawnPlayer:A}=await Promise.resolve().then(()=>lM);return{loadModels:S,spawnPlayer:A}},void 0,import.meta.url);return await y(),u&&n.remove(u),u=v({...On[m.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#17130f",boots:"#f2f2f2",res:1024,envMap:_.env,...m},d),n.add(u),_.player=u,u},speed(m){f=m},move(m=!0){g=m},update(m){const d=u.userData.anim;if(!g){d.update(m,f);return}const y=u.position.x,v=u.position.z;u.position.z-=f*m,d.update(m,f),u.position.sub(d.slide),h.position.x+=u.position.x-y,h.position.z+=u.position.z-v}};return _.spawn(),_.view(),_}const Ee=(n,t=document)=>t.querySelector(n),Kc=()=>Ee("#ui");function Yt(n){const t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild}let Hf=0;function vn(n){let t=Ee("#toast");t||(t=Yt('<div id="toast" role="status" aria-live="polite"></div>'),document.body.append(t)),t.textContent=n,t.classList.add("show"),clearTimeout(Hf),Hf=setTimeout(()=>t.classList.remove("show"),2400)}const as={open:0,movingUntil:0};function Vf(n){as.open=Math.max(0,as.open+n),as.movingUntil=performance.now()+340}function pr(n,t,e){const i=Yt(`<div class="sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-label="${n}">
    <div class="sheet-head"><h2>${n}</h2><button class="icon-btn" data-close aria-label="閉じる">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="sheet-body"></div></div></div>`);Ee(".sheet-body",i).append(t);let s=!1;const r=()=>{s||(s=!0,Vf(-1),i.classList.remove("open"),setTimeout(()=>i.remove(),320),e?.())};return i.addEventListener("click",a=>{(a.target===i||a.target.closest("[data-close]"))&&r()}),document.body.append(i),Vf(1),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add("open"))),r}function zs(n,t,e,i){const s=Yt(`<div class="seg" role="radiogroup" aria-label="${n}"></div>`);for(const[r,a]of t){const o=Yt(`<button role="radio" aria-checked="${r===e}">${a}</button>`);o.addEventListener("click",()=>{s.querySelectorAll("button").forEach(c=>c.setAttribute("aria-checked","false")),o.setAttribute("aria-checked","true"),i(r)}),s.append(o)}return s}function xo(n,t,e="はい",i=!1,s="やめる"){return new Promise(r=>{let a=!1;const o=Yt(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere">${t}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn" data-close>${s}</button><button class="btn primary"${i?' style="background:#ff8a7a"':""}>${e}</button></div></div>`);o.querySelector(".primary").addEventListener("click",()=>{a=!0,c()});const c=pr(n,o,()=>r(a))})}const dM=Object.freeze(Object.defineProperty({__proto__:null,$:Ee,ask:xo,h:Yt,segmented:zs,sheet:pr,sheets:as,toast:vn,ui:Kc},Symbol.toStringTag,{value:"Module"})),wp={bed:"bed.mp3",bed_hot:"bed_hot.mp3",cheer_j:"cheer_j.mp3",cheer:"cheer_b.mp3",roar:"roar.mp3",ooh:"ooh.mp3",groan:"groan.mp3",swell:"swell.mp3",kick:"kick.mp3",kick_soft:"kick_soft.mp3",post:"post.mp3",whistle_short:"whistle_short.mp3",whistle_long:"whistle_long.mp3",slow:"slow.mp3"};for(const n of["bed","roar","ooh","cheer"])wp[`away_${n}`]=`away_${n}.mp3`;const Ep=n=>`away_${n}`,zl={swell:{pri:1,duck:.8},ooh:{pri:2,duck:.7},groan:{pri:2,duck:.7},cheer:{pri:2,duck:.75},roar:{pri:3,duck:.5}},Gf={ooh:{pri:2,duck:.6},cheer:{pri:2,duck:.7},roar:{pri:3,duck:.35}};let Ct=null,gi=null,wi=null,Js=null,Ei=null,Ti=null,ti=null,ri=null,Tn=null,tr=null,Pr=null,Lr=null,os=null,Ji=null,ts=null,ei=null,pc=null,Dn=null,Pn=null,Hs=0,In=null,Ya=!1;const Hl={},Ka={},Yn=new Set;function Wf(){return Kt.get("muted")?0:Kt.get("volume")/100}function ls(n){return Hl[n]?Promise.resolve(Hl[n]):(Ka[n]||(Ka[n]=fetch(new URL(`audio/${wp[n]}`,document.baseURI)).then(t=>t.arrayBuffer()).then(t=>Ct.decodeAudioData(t)).then(t=>Hl[n]=t).catch(t=>{throw delete Ka[n],t})),Ka[n])}const wn=()=>Ct.currentTime,fe=(n,t,e,i=wn())=>{n.cancelScheduledValues(i),n.setTargetAtTime(t,i,e)},Tp=n=>[Math.cos(n*Math.PI/2),Math.sin(n*Math.PI/2)];function io(){if(Pr)return;Pr=Ct.createGain(),Pr.connect(gi),tr=Ct.createGain(),tr.connect(Pr),Tn=Ct.createBiquadFilter(),Tn.type="lowpass",Tn.frequency.value=18e3,Tn.Q.value=.5,Tn.connect(tr),ri=Ct.createGain(),ri.gain.value=0,ri.connect(Tn),ti=Ct.createGain(),ti.connect(ri),Ti=Ct.createGain(),Ti.connect(ti),wi=Ct.createGain(),Js=Ct.createGain();const[n,t]=Tp(Hs);wi.gain.value=n,Js.gain.value=t,wi.connect(Ti),Js.connect(Ti),Ei=Ct.createGain(),Ei.gain.value=0,Ei.connect(ti)}async function pM(){return Lr||(Lr=Promise.all([ls("bed"),ls("bed_hot"),ls("cheer_j")]).then(([n,t,e])=>{const i=wn()+.05;for(const[s,r]of[[n,wi],[t,Js],[e,Ei]]){const a=Ct.createBufferSource();a.buffer=s,a.loop=!0,a.connect(r),a.start(i)}return!0}).catch(n=>{throw Lr=null,n}),Lr)}function Xf(){io(),!ei&&(ei=Ct.createGain(),ei.connect(ri),ts=Ct.createStereoPanner?Ct.createStereoPanner():null,ts&&ts.connect(ei),pc=ts||ei,Ji=Ct.createGain(),Ji.connect(pc),os=Ct.createGain(),os.gain.value=0,os.connect(Ji))}function mM(){const n=Ep("bed");if(Dn&&Dn.name===n)return Dn.p;if(Dn?.src)try{Dn.src.stop()}catch{}const t={name:n,src:null};return t.p=ls(n).then(e=>{if(Dn!==t)return!1;const i=Ct.createBufferSource();return i.buffer=e,i.loop=!0,i.connect(os),i.start(wn()+.05),t.src=i,!0}).catch(e=>{throw Dn===t&&(Dn=null),e}),Dn=t,t.p}function qf(n,t=.08){if(n)try{fe(n.g.gain,0,t),n.src.stop(wn()+t*6)}catch{}}const tn={get ready(){return!!Ct&&Ct.state==="running"},async unlock(){if(!Ct){const n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ct=new n,gi=Ct.createGain(),gi.gain.value=Wf(),gi.connect(Ct.destination),Kt.onChange(t=>{(t==="volume"||t==="muted")&&gi&&fe(gi.gain,Wf(),.05)})}Ct.state!=="running"&&await Ct.resume()},async crowdBed(n=1){Ct&&(io(),fe(Pr.gain,1,.05),fe(ri.gain,n,.6),await pM())},heat(n,t){if(n=Math.max(0,Math.min(1,n)),!wi||Math.abs(n-Hs)<.01)return;t??=n>Hs?.6:1.4,Hs=n;const[e,i]=Tp(n);fe(wi.gain,e,t),fe(Js.gain,i,t)},get heatNow(){return Hs},layer(n,t=.7){Ei&&fe(Ei.gain,Math.max(0,n),t)},hush(n){if(!ti)return;const t=wn();fe(ti.gain,.6,.5,t),ti.gain.setTargetAtTime(1,t+n,.8)},async react(n,t=1,e={}){if(!Ct||!(t>.01)||!zl[n])return;io();const i=zl[n];if(!e.layer&&In&&i.pri<In.pri&&wn()<In.end-.6)return;const s=await ls(n),r=Math.max(0,Math.min(s.duration-.2,e.offset||0)),a=s.duration-r,o=Ct.createBufferSource(),c=Ct.createGain(),l=wn(),h=e.fade??(r>0?.04:.01);o.buffer=s,o.connect(c),c.connect(Tn),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(t,l+h),o.start(l,r);const u={name:n,pri:i.pri,src:o,g:c,end:l+a};if(Yn.add(u),o.onended=()=>{Yn.delete(u),In===u&&(In=null)},e.layer||(In&&qf(In,n==="roar"?.05:.1),In=u),e.layer)return u;const f=1-(1-i.duck)*Math.min(1,t);fe(Ti.gain,f,.08,l);const p=n==="roar"?Math.max(l+.5,l+a-2.6):Math.max(l+.2,l+a-.6);return Ti.gain.setTargetAtTime(1,p,n==="roar"?.7:.25),u},away(n={}){if(!Ct)return;Xf();const t=n.tau??.8;n.bed!=null&&(fe(os.gain,Math.max(0,n.bed),t),n.bed>0&&mM().catch(()=>{})),n.pan!=null&&ts&&fe(ts.pan,Math.max(-1,Math.min(1,n.pan)),.3),n.all!=null&&fe(ei.gain,Math.max(0,n.all),.3)},async awayReact(n,t=1){if(!Ct||!(t>.01)||!Gf[n])return;Xf();const e=Gf[n];if(Pn&&e.pri<Pn.pri&&wn()<Pn.end-.6)return;const i=await ls(Ep(n)),s=Ct.createBufferSource(),r=Ct.createGain(),a=wn(),o=i.duration;s.buffer=i,s.connect(r),r.connect(pc),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(t,a+.01),s.start(a);const c={name:n,pri:e.pri,src:s,g:r,end:a+o};return Yn.add(c),s.onended=()=>{Yn.delete(c),Pn===c&&(Pn=null)},Pn&&qf(Pn,.1),Pn=c,fe(Ji.gain,1-(1-e.duck)*Math.min(1,t),.08,a),Ji.gain.setTargetAtTime(1,Math.max(a+.3,a+o-(n==="roar"?2:.6)),n==="roar"?.7:.25),c},async play(n,t=.8,e=1){if(!Ct||!(t>.01))return;if(zl[n])return this.react(n,t);const i=await ls(n),s=Ct.createBufferSource(),r=Ct.createGain();r.gain.value=t,s.buffer=i,s.playbackRate.value=e,s.connect(r),r.connect(gi),s.start();const a={src:s,g:r};Yn.add(a),s.onended=()=>Yn.delete(a)},muffle(n,t={}){Ct&&(io(),n&&!Ya&&t.doon!==!1&&this.play("slow",.7),Ya=!!n,fe(Tn.frequency,n?420:18e3,n?.05:t.fast?.04:.2),fe(tr.gain,n?.45:1,n?.08:t.fast?.05:.2))},get muffled(){return Ya},quiet(){if(Ct){ri&&fe(ri.gain,0,.15),Tn&&(fe(Tn.frequency,18e3,.1),fe(tr.gain,1,.1),fe(Ti.gain,1,.1),fe(ti.gain,1,.1),fe(Ei.gain,0,.1)),ei&&(fe(os.gain,0,.1),fe(Ji.gain,1,.1)),Ya=!1;for(const n of Yn)try{fe(n.g.gain,0,.08),n.src.stop(wn()+.4)}catch{}Yn.clear(),In=null,Pn=null,this.heat(0,.3)}},debug(){if(!Ct||!wi)return null;const n=ei?{awayBed:os.gain.value,awayDuck:Ji.gain.value,awayPan:ts?.pan.value??0,awayAll:ei.gain.value,awayCur:Pn?.name??null,awayFile:Dn?.name??null}:{};return{t:wn(),heat:Hs,bed:wi.gain.value,hot:Js.gain.value,layer:Ei.gain.value,duck:Ti.gain.value,mood:ti.gain.value,level:ri.gain.value,lp:Tn.frequency.value,slow:tr.gain.value,cur:In?.name??null,live:Yn.size,...n}},tap(){if(!Ct)return null;const n=Ct.createMediaStreamDestination();return gi.connect(n),n.stream},suspend(){Ct&&Ct.state==="running"&&Ct.suspend()},resume(){Ct&&Ct.state==="suspended"&&Ct.resume()}};document.addEventListener("visibilitychange",()=>document.hidden?tn.suspend():tn.resume());const Ap=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,gM=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let qs=null,jn=null,mc=null;const $f="legend-road.lastVersion",Yr={version:"開発版",canInstall:()=>!!qs,async checkUpdate(){if(!jn)return"unsupported";if(jn.waiting)return mc?.(jn.waiting),"found";try{await jn.update()}catch{return"offline"}const n=jn.installing||jn.waiting;return n?(n.state!=="installed"&&await new Promise(t=>{n.addEventListener("statechange",()=>{(n.state==="installed"||n.state==="redundant")&&t()}),setTimeout(t,2e4)}),jn.waiting?(mc?.(jn.waiting),"found"):"latest"):"latest"}};function _M(n){if(!n||n===Yr.version)return;Yr.version=n;let t=null;try{t=localStorage.getItem($f),localStorage.setItem($f,n)}catch{}t&&t!==n&&vn("新しい版になりました"),dispatchEvent(new CustomEvent("lr:version",{detail:n}))}function vM(n){if(addEventListener("beforeinstallprompt",e=>{e.preventDefault(),qs=e}),!("serviceWorker"in navigator))return;let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t&&location.reload()}),navigator.serviceWorker.addEventListener("message",e=>{e.data?.type==="VERSION"&&_M(e.data.version)}),navigator.serviceWorker.register("./sw.js").then(e=>{jn=e;const i=mc=a=>n(()=>{t=!0,a.postMessage("SKIP_WAITING")});e.waiting&&navigator.serviceWorker.controller&&i(e.waiting),e.addEventListener("updatefound",()=>{const a=e.installing;a?.addEventListener("statechange",()=>{a.state==="installed"&&navigator.serviceWorker.controller&&i(a)})});const s=()=>e.update().catch(()=>{});document.addEventListener("visibilitychange",()=>{document.hidden||s()}),setInterval(s,1800*1e3);const r=()=>navigator.serviceWorker.controller?.postMessage("VERSION");r(),navigator.serviceWorker.ready.then(r),navigator.serviceWorker.addEventListener("controllerchange",()=>{t||r()})}).catch(()=>{})}function xM(){return Ap()||Kt.get("installHintClosed")?null:qs?{text:"ホーム画面に追加すると、全画面で遊べます",action:"ホーム画面に追加",run:async()=>{qs.prompt(),await qs.userChoice,qs=null}}:gM()?{text:"Safariの共有ボタン（□に↑）→「ホーム画面に追加」で、全画面で遊べます",action:null}:/Android/.test(navigator.userAgent)?{text:"Chromeの右上「︙」→「ホーム画面に追加」で、全画面で遊べます",action:null}:null}function yM(){Kt.set("installHintClosed",!0),vn("設定からいつでも見られます")}const MM=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-6 -4 452 204" aria-hidden="true">
  <defs>
    <linearGradient id="lg-shine-g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0" /><stop offset="0.5" stop-color="#ffd76a" stop-opacity="0.9" /><stop offset="1" stop-color="#fff" stop-opacity="0" />
    </linearGradient>
    <clipPath id="lg-clip"><use href="#lg-legend" xlink:href="#lg-legend" /><use href="#lg-road" xlink:href="#lg-road" /></clipPath>
  </defs>
  <g class="lg-wing lg-wl">
    <path d="M133.4 95.9 L126.6 94.1 L120 92.2 L113.6 90.1 L107.2 87.8 L101 85.4 L94.9 82.7 L88.9 79.9 L83 76.8 L77.2 73.6 L71.6 70.2 L66 66.6 L60.6 62.7 L55.3 58.7 L50 54.5 L44.9 50 L39.9 45.4 L34.9 40.6 L30.1 35.5 L25.3 30.3 L20.5 24.9 L15.7 19.3 L10 14 L10 14 L11.7 21.6 L14.6 28.6 L17.9 35.3 L21.4 41.9 L25.2 48.2 L29.3 54.4 L33.5 60.4 L38 66.2 L42.7 71.8 L47.7 77.2 L52.8 82.5 L58.1 87.6 L63.7 92.5 L69.4 97.2 L75.4 101.8 L81.6 106.1 L87.9 110.3 L94.5 114.3 L101.2 118 L108.2 121.6 L115.3 125 L122.6 128.1Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M130.1 105.5 L123.2 103.4 L116.5 101 L109.9 98.5 L103.4 95.8 L97.1 92.8 L90.9 89.7 L84.8 86.4 L78.9 83 L73.2 79.3 L67.6 75.4 L62.1 71.3 L56.7 67.1 L51.5 62.6 L46.4 58 L41.5 53.1 L36.7 48.1 L32 42.8 L27.5 37.4 L23.1 31.8 L18.7 26 L14.5 20 L10 14 L10 14 L12.3 21.3 L15.4 28.1 L18.9 34.6 L22.6 41 L26.6 47.1 L30.8 53.1 L35.1 58.9 L39.7 64.5 L44.5 70 L49.5 75.2 L54.6 80.3 L60 85.2 L65.6 89.9 L71.3 94.4 L77.3 98.7 L83.4 102.9 L89.7 106.8 L96.3 110.6 L103 114.1 L109.8 117.5 L116.9 120.6 L124.1 123.6Z" fill="#f2f5fa" />
    <path d="M133.3 114.3 L126.8 113.5 L120.4 112.4 L114.1 111.2 L107.8 109.9 L101.6 108.4 L95.4 106.7 L89.3 104.9 L83.3 102.9 L77.3 100.8 L71.3 98.5 L65.4 96.1 L59.6 93.5 L53.8 90.7 L48 87.8 L42.3 84.7 L36.6 81.5 L31 78.1 L25.3 74.6 L19.7 70.9 L14.1 67.1 L8.4 63.3 L2 60 L2 60 L5.4 66.4 L9.7 72 L14.2 77.3 L18.9 82.4 L23.8 87.3 L28.8 92 L34 96.6 L39.3 101 L44.8 105.2 L50.3 109.3 L56 113.2 L61.9 117 L67.8 120.6 L73.9 124 L80.1 127.3 L86.4 130.4 L92.8 133.4 L99.4 136.2 L106 138.8 L112.8 141.2 L119.7 143.5 L126.7 145.7Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M131.3 123.7 L124.7 122.5 L118.1 121.1 L111.7 119.5 L105.3 117.8 L99 115.9 L92.7 113.8 L86.5 111.6 L80.4 109.3 L74.4 106.7 L68.5 104.1 L62.6 101.2 L56.8 98.2 L51.1 95.1 L45.4 91.8 L39.8 88.3 L34.3 84.6 L28.8 80.9 L23.4 76.9 L18.1 72.8 L12.8 68.6 L7.5 64.2 L2 60 L2 60 L5.8 66 L10.3 71.3 L15 76.4 L19.8 81.3 L24.8 86 L29.9 90.5 L35.2 94.9 L40.5 99.1 L46 103.2 L51.6 107.1 L57.3 110.8 L63.2 114.4 L69.1 117.8 L75.2 121.1 L81.4 124.2 L87.7 127.1 L94 129.9 L100.5 132.5 L107.2 134.9 L113.9 137.2 L120.7 139.3 L127.6 141.3Z" fill="#f2f5fa" />
    <path d="M134.1 133.2 L128.3 132.8 L122.5 132.3 L116.8 131.7 L111.1 131 L105.4 130.2 L99.7 129.3 L94 128.2 L88.4 127.1 L82.8 125.8 L77.2 124.4 L71.6 123 L66 121.4 L60.5 119.7 L55 117.8 L49.4 115.9 L43.9 113.9 L38.4 111.8 L32.9 109.6 L27.4 107.3 L21.8 105 L16.2 102.7 L10 101 L10 101 L14 106 L18.6 110.2 L23.4 114.1 L28.3 117.8 L33.3 121.4 L38.3 124.8 L43.5 128.1 L48.8 131.3 L54.1 134.3 L59.5 137.2 L65 140 L70.6 142.7 L76.2 145.3 L81.9 147.7 L87.7 150 L93.5 152.2 L99.4 154.3 L105.4 156.2 L111.4 158.1 L117.5 159.8 L123.6 161.4 L129.9 162.8Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M132.9 142.1 L126.9 141.4 L121 140.5 L115.2 139.6 L109.4 138.6 L103.6 137.4 L97.8 136.1 L92.1 134.8 L86.4 133.3 L80.8 131.6 L75.2 129.9 L69.6 128.1 L64.1 126.1 L58.6 124.1 L53.1 121.9 L47.7 119.6 L42.2 117.2 L36.9 114.7 L31.5 112.1 L26.2 109.3 L20.8 106.5 L15.5 103.7 L10 101 L10 101 L14.3 105.6 L19 109.5 L23.9 113.2 L28.9 116.7 L34 120.1 L39.1 123.3 L44.4 126.4 L49.6 129.4 L55 132.3 L60.4 135 L65.9 137.6 L71.5 140.2 L77.1 142.5 L82.8 144.8 L88.5 147 L94.4 149 L100.2 150.9 L106.2 152.7 L112.1 154.4 L118.2 155.9 L124.3 157.4 L130.5 158.7Z" fill="#f2f5fa" />
    <path d="M135.2 153.1 L130.5 153 L125.8 152.9 L121.1 152.8 L116.4 152.5 L111.7 152.2 L107.1 151.8 L102.4 151.3 L97.7 150.8 L93.1 150.1 L88.4 149.5 L83.8 148.7 L79.2 147.8 L74.5 146.9 L69.9 145.9 L65.3 144.9 L60.6 143.8 L56 142.6 L51.3 141.4 L46.6 140.1 L41.9 138.8 L37.2 137.6 L32 137 L32 137 L35.6 140.7 L39.7 143.6 L43.9 146.4 L48.1 148.9 L52.5 151.4 L56.8 153.7 L61.3 155.9 L65.8 158.1 L70.3 160.1 L74.9 162.1 L79.5 163.9 L84.1 165.7 L88.8 167.4 L93.5 169 L98.3 170.6 L103.1 172 L108 173.4 L112.9 174.7 L117.8 175.9 L122.8 177 L127.8 178 L132.8 178.9Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M134.5 160.8 L129.7 160.5 L124.9 160.1 L120.1 159.7 L115.3 159.2 L110.6 158.6 L105.9 157.9 L101.2 157.1 L96.5 156.3 L91.8 155.3 L87.1 154.3 L82.5 153.3 L77.9 152.1 L73.3 150.9 L68.7 149.6 L64.1 148.2 L59.5 146.7 L54.9 145.2 L50.4 143.6 L45.8 142 L41.3 140.3 L36.7 138.5 L32 137 L32 137 L35.9 140.3 L40 143 L44.3 145.5 L48.6 147.9 L53 150.1 L57.4 152.3 L61.8 154.4 L66.3 156.4 L70.9 158.3 L75.5 160.1 L80.1 161.8 L84.7 163.4 L89.4 165 L94.1 166.5 L98.9 167.9 L103.7 169.2 L108.5 170.4 L113.4 171.6 L118.3 172.6 L123.2 173.6 L128.2 174.5 L133.2 175.3Z" fill="#f2f5fa" />
    <path d="M133.2 175.3 L128.2 174.5 L123.2 173.6 L118.3 172.6 L113.4 171.6 L108.5 170.4 L103.7 169.2 L98.9 167.9 L94.1 166.5 L89.4 165 L84.7 163.4 L80.1 161.8 L75.5 160.1 L70.9 158.3 L66.3 156.4 L61.8 154.4 L57.4 152.3 L53 150.1 L48.6 147.9 L44.3 145.5 L40 143 L35.9 140.3 L32 137 L32 137 L35.7 140.6 L39.8 143.5 L44 146.2 L48.2 148.7 L52.6 151.1 L57 153.4 L61.4 155.6 L65.9 157.7 L70.4 159.7 L75 161.6 L79.6 163.5 L84.2 165.2 L88.9 166.9 L93.7 168.5 L98.4 170 L103.3 171.4 L108.1 172.7 L113 174 L117.9 175.2 L122.9 176.2 L127.9 177.3 L132.9 178.2Z" fill="#c8ff2e" />
  </g>
  <g class="lg-wing lg-wr">
    <path d="M306.6 95.9 L313.4 94.1 L320 92.2 L326.4 90.1 L332.8 87.8 L339 85.4 L345.1 82.7 L351.1 79.9 L357 76.8 L362.8 73.6 L368.4 70.2 L374 66.6 L379.4 62.7 L384.7 58.7 L390 54.5 L395.1 50 L400.1 45.4 L405.1 40.6 L409.9 35.5 L414.7 30.3 L419.5 24.9 L424.3 19.3 L430 14 L430 14 L428.3 21.6 L425.4 28.6 L422.1 35.3 L418.6 41.9 L414.8 48.2 L410.7 54.4 L406.5 60.4 L402 66.2 L397.3 71.8 L392.3 77.2 L387.2 82.5 L381.9 87.6 L376.3 92.5 L370.6 97.2 L364.6 101.8 L358.4 106.1 L352.1 110.3 L345.5 114.3 L338.8 118 L331.8 121.6 L324.7 125 L317.4 128.1Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M309.9 105.5 L316.8 103.4 L323.5 101 L330.1 98.5 L336.6 95.8 L342.9 92.8 L349.1 89.7 L355.2 86.4 L361.1 83 L366.8 79.3 L372.4 75.4 L377.9 71.3 L383.3 67.1 L388.5 62.6 L393.6 58 L398.5 53.1 L403.3 48.1 L408 42.8 L412.5 37.4 L416.9 31.8 L421.3 26 L425.5 20 L430 14 L430 14 L427.7 21.3 L424.6 28.1 L421.1 34.6 L417.4 41 L413.4 47.1 L409.2 53.1 L404.9 58.9 L400.3 64.5 L395.5 70 L390.5 75.2 L385.4 80.3 L380 85.2 L374.4 89.9 L368.7 94.4 L362.7 98.7 L356.6 102.9 L350.3 106.8 L343.7 110.6 L337 114.1 L330.2 117.5 L323.1 120.6 L315.9 123.6Z" fill="#f2f5fa" />
    <path d="M306.7 114.3 L313.2 113.5 L319.6 112.4 L325.9 111.2 L332.2 109.9 L338.4 108.4 L344.6 106.7 L350.7 104.9 L356.7 102.9 L362.7 100.8 L368.7 98.5 L374.6 96.1 L380.4 93.5 L386.2 90.7 L392 87.8 L397.7 84.7 L403.4 81.5 L409 78.1 L414.7 74.6 L420.3 70.9 L425.9 67.1 L431.6 63.3 L438 60 L438 60 L434.6 66.4 L430.3 72 L425.8 77.3 L421.1 82.4 L416.2 87.3 L411.2 92 L406 96.6 L400.7 101 L395.2 105.2 L389.7 109.3 L384 113.2 L378.1 117 L372.2 120.6 L366.1 124 L359.9 127.3 L353.6 130.4 L347.2 133.4 L340.6 136.2 L334 138.8 L327.2 141.2 L320.3 143.5 L313.3 145.7Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M308.7 123.7 L315.3 122.5 L321.9 121.1 L328.3 119.5 L334.7 117.8 L341 115.9 L347.3 113.8 L353.5 111.6 L359.6 109.3 L365.6 106.7 L371.5 104.1 L377.4 101.2 L383.2 98.2 L388.9 95.1 L394.6 91.8 L400.2 88.3 L405.7 84.6 L411.2 80.9 L416.6 76.9 L421.9 72.8 L427.2 68.6 L432.5 64.2 L438 60 L438 60 L434.2 66 L429.7 71.3 L425 76.4 L420.2 81.3 L415.2 86 L410.1 90.5 L404.8 94.9 L399.5 99.1 L394 103.2 L388.4 107.1 L382.7 110.8 L376.8 114.4 L370.9 117.8 L364.8 121.1 L358.6 124.2 L352.3 127.1 L346 129.9 L339.5 132.5 L332.8 134.9 L326.1 137.2 L319.3 139.3 L312.4 141.3Z" fill="#f2f5fa" />
    <path d="M305.9 133.2 L311.7 132.8 L317.5 132.3 L323.2 131.7 L328.9 131 L334.6 130.2 L340.3 129.3 L346 128.2 L351.6 127.1 L357.2 125.8 L362.8 124.4 L368.4 123 L374 121.4 L379.5 119.7 L385 117.8 L390.6 115.9 L396.1 113.9 L401.6 111.8 L407.1 109.6 L412.6 107.3 L418.2 105 L423.8 102.7 L430 101 L430 101 L426 106 L421.4 110.2 L416.6 114.1 L411.7 117.8 L406.7 121.4 L401.7 124.8 L396.5 128.1 L391.2 131.3 L385.9 134.3 L380.5 137.2 L375 140 L369.4 142.7 L363.8 145.3 L358.1 147.7 L352.3 150 L346.5 152.2 L340.6 154.3 L334.6 156.2 L328.6 158.1 L322.5 159.8 L316.4 161.4 L310.1 162.8Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M307.1 142.1 L313.1 141.4 L319 140.5 L324.8 139.6 L330.6 138.6 L336.4 137.4 L342.2 136.1 L347.9 134.8 L353.6 133.3 L359.2 131.6 L364.8 129.9 L370.4 128.1 L375.9 126.1 L381.4 124.1 L386.9 121.9 L392.3 119.6 L397.8 117.2 L403.1 114.7 L408.5 112.1 L413.8 109.3 L419.2 106.5 L424.5 103.7 L430 101 L430 101 L425.7 105.6 L421 109.5 L416.1 113.2 L411.1 116.7 L406 120.1 L400.9 123.3 L395.6 126.4 L390.4 129.4 L385 132.3 L379.6 135 L374.1 137.6 L368.5 140.2 L362.9 142.5 L357.2 144.8 L351.5 147 L345.6 149 L339.8 150.9 L333.8 152.7 L327.9 154.4 L321.8 155.9 L315.7 157.4 L309.5 158.7Z" fill="#f2f5fa" />
    <path d="M304.8 153.1 L309.5 153 L314.2 152.9 L318.9 152.8 L323.6 152.5 L328.3 152.2 L332.9 151.8 L337.6 151.3 L342.3 150.8 L346.9 150.1 L351.6 149.5 L356.2 148.7 L360.8 147.8 L365.5 146.9 L370.1 145.9 L374.7 144.9 L379.4 143.8 L384 142.6 L388.7 141.4 L393.4 140.1 L398.1 138.8 L402.8 137.6 L408 137 L408 137 L404.4 140.7 L400.3 143.6 L396.1 146.4 L391.9 148.9 L387.5 151.4 L383.2 153.7 L378.7 155.9 L374.2 158.1 L369.7 160.1 L365.1 162.1 L360.5 163.9 L355.9 165.7 L351.2 167.4 L346.5 169 L341.7 170.6 L336.9 172 L332 173.4 L327.1 174.7 L322.2 175.9 L317.2 177 L312.2 178 L307.2 178.9Z" fill="#f5c451" stroke="#070b14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke" />
    <path d="M305.5 160.8 L310.3 160.5 L315.1 160.1 L319.9 159.7 L324.7 159.2 L329.4 158.6 L334.1 157.9 L338.8 157.1 L343.5 156.3 L348.2 155.3 L352.9 154.3 L357.5 153.3 L362.1 152.1 L366.7 150.9 L371.3 149.6 L375.9 148.2 L380.5 146.7 L385.1 145.2 L389.6 143.6 L394.2 142 L398.7 140.3 L403.3 138.5 L408 137 L408 137 L404.1 140.3 L400 143 L395.7 145.5 L391.4 147.9 L387 150.1 L382.6 152.3 L378.2 154.4 L373.7 156.4 L369.1 158.3 L364.5 160.1 L359.9 161.8 L355.3 163.4 L350.6 165 L345.9 166.5 L341.1 167.9 L336.3 169.2 L331.5 170.4 L326.6 171.6 L321.7 172.6 L316.8 173.6 L311.8 174.5 L306.8 175.3Z" fill="#f2f5fa" />
    <path d="M306.8 175.3 L311.8 174.5 L316.8 173.6 L321.7 172.6 L326.6 171.6 L331.5 170.4 L336.3 169.2 L341.1 167.9 L345.9 166.5 L350.6 165 L355.3 163.4 L359.9 161.8 L364.5 160.1 L369.1 158.3 L373.7 156.4 L378.2 154.4 L382.6 152.3 L387 150.1 L391.4 147.9 L395.7 145.5 L400 143 L404.1 140.3 L408 137 L408 137 L404.3 140.6 L400.2 143.5 L396 146.2 L391.8 148.7 L387.4 151.1 L383 153.4 L378.6 155.6 L374.1 157.7 L369.6 159.7 L365 161.6 L360.4 163.5 L355.8 165.2 L351.1 166.9 L346.3 168.5 L341.6 170 L336.7 171.4 L331.9 172.7 L327 174 L322.1 175.2 L317.1 176.2 L312.1 177.3 L307.1 178.2Z" fill="#c8ff2e" />
  </g>
  <g class="lg-word">
    <path d="M96.27 104V35.96H111.3V93.84H126.93V104Z M133.48 104V35.96H164.06V46.21H148.52V63.09H160.36V73.51H148.52V93.84H164.22V104Z M188.75 105.01Q181.7 105.01 177.62 102.07Q173.55 99.13 171.83 93.79Q170.1 88.46 170.1 81.49V58.64Q170.1 51.42 171.95 46.12Q173.8 40.83 178.29 37.93Q182.79 35.04 190.52 35.04Q198.08 35.04 202.4 37.56Q206.73 40.08 208.58 44.53Q210.42 48.98 210.42 54.94V59.31H195.72V53.77Q195.72 51.58 195.43 49.74Q195.14 47.89 194.09 46.75Q193.04 45.62 190.68 45.62Q188.25 45.62 187.16 46.92Q186.06 48.22 185.77 50.16Q185.48 52.09 185.48 54.19V85.69Q185.48 87.96 185.94 89.93Q186.4 91.9 187.62 93.12Q188.84 94.34 191.1 94.34Q193.46 94.34 194.72 93.08Q195.98 91.82 196.48 89.8Q196.98 87.79 196.98 85.52V77.54H190.85V68.72H210.51V104H200.6L199.76 98.37Q198.41 101.23 195.81 103.12Q193.2 105.01 188.75 105.01Z M219.92 104V35.96H250.49V46.21H234.95V63.09H246.8V73.51H234.95V93.84H250.66V104Z M257.46 104V35.96H268.05L281.99 68.72V35.96H294.42V104H284.26L270.32 68.72V104Z M304.59 104V35.96H321.81Q330.71 35.96 335.67 38.19Q340.62 40.41 342.64 45.16Q344.66 49.9 344.66 57.46V82.16Q344.66 89.8 342.64 94.63Q340.62 99.46 335.71 101.73Q330.8 104 321.98 104ZM319.62 93.58H321.98Q325.42 93.58 326.93 92.58Q328.44 91.57 328.82 89.55Q329.2 87.54 329.2 84.51V54.86Q329.2 51.84 328.74 49.99Q328.28 48.14 326.76 47.3Q325.25 46.46 321.89 46.46H319.62Z" fill="#f2f5fa" stroke="#070b14" stroke-width="4" stroke-linejoin="round" paint-order="stroke" id="lg-legend" /><path d="M128.36 180V111.96H147.09Q153.98 111.96 159.02 113.47Q164.06 114.98 166.87 118.89Q169.68 122.8 169.68 129.94Q169.68 134.14 169.01 137.41Q168.34 140.69 166.53 143.08Q164.73 145.48 161.37 147.07L170.69 180H155.15L147.68 149.51H143.39V180ZM143.39 140.86H147.59Q150.78 140.86 152.55 139.72Q154.31 138.59 155.03 136.45Q155.74 134.3 155.74 131.28Q155.74 126.91 154.14 124.48Q152.55 122.04 148.26 122.04H143.39Z M197.57 181.01Q189.93 181.01 185.48 178.32Q181.02 175.63 179.09 170.59Q177.16 165.55 177.16 158.58V133.3Q177.16 126.24 179.09 121.28Q181.02 116.33 185.48 113.68Q189.93 111.04 197.57 111.04Q205.3 111.04 209.79 113.68Q214.29 116.33 216.22 121.28Q218.15 126.24 218.15 133.3V158.58Q218.15 165.55 216.22 170.59Q214.29 175.63 209.79 178.32Q205.3 181.01 197.57 181.01ZM197.57 170.34Q199.92 170.34 201.02 169.16Q202.11 167.99 202.44 166.14Q202.78 164.29 202.78 162.36V129.6Q202.78 127.58 202.44 125.78Q202.11 123.97 201.02 122.8Q199.92 121.62 197.57 121.62Q195.39 121.62 194.3 122.8Q193.2 123.97 192.87 125.78Q192.53 127.58 192.53 129.6V162.36Q192.53 164.29 192.83 166.14Q193.12 167.99 194.17 169.16Q195.22 170.34 197.57 170.34Z M222.94 180 235.79 111.96H252.93L265.61 180H251.75L249.48 165.64H239.49L237.14 180ZM240.83 156.65H248.06L244.44 130.1Z M272.5 180V111.96H289.72Q298.62 111.96 303.58 114.19Q308.54 116.41 310.55 121.16Q312.57 125.9 312.57 133.46V158.16Q312.57 165.8 310.55 170.63Q308.54 175.46 303.62 177.73Q298.71 180 289.89 180ZM287.54 169.58H289.89Q293.33 169.58 294.84 168.58Q296.36 167.57 296.73 165.55Q297.11 163.54 297.11 160.51V130.86Q297.11 127.84 296.65 125.99Q296.19 124.14 294.68 123.3Q293.16 122.46 289.8 122.46H287.54Z" fill="#f2f5fa" stroke="#070b14" stroke-width="4" stroke-linejoin="round" paint-order="stroke" id="lg-road" /><g clip-path="url(#lg-clip)"><g class="lg-shine"><rect x="175.0" y="20" width="90" height="170" fill="url(#lg-shine-g)" transform="skewX(-18)" /></g></g>
  </g>
  <g class="lg-kick">
    <path d="M150.66 22.3V20.74Q151.14 20.74 151.46 20.68Q151.77 20.62 151.94 20.46Q152.12 20.3 152.19 20Q152.27 19.69 152.27 19.21V9.85H154.47V19.3Q154.47 20.32 154.23 20.99Q153.99 21.66 153.4 21.98Q152.81 22.3 151.73 22.3Z M159.67 22V12.14Q159.58 12.19 159.31 12.28Q159.05 12.37 158.74 12.45Q158.42 12.54 158.16 12.61Q157.9 12.69 157.79 12.73V11.19Q158 11.11 158.32 10.98Q158.63 10.84 158.98 10.67Q159.34 10.5 159.64 10.29Q159.95 10.08 160.15 9.85H161.74V22Z M174.96 22.16Q173.63 22.16 172.87 21.64Q172.11 21.11 171.81 20.21Q171.51 19.3 171.51 18.12V13.78Q171.51 12.54 171.81 11.62Q172.11 10.71 172.87 10.21Q173.63 9.71 174.96 9.71Q176.22 9.71 176.93 10.14Q177.65 10.57 177.95 11.37Q178.25 12.16 178.25 13.21V14.23H176.12V13.18Q176.12 12.67 176.06 12.25Q176.01 11.83 175.78 11.58Q175.55 11.34 174.98 11.34Q174.41 11.34 174.14 11.6Q173.88 11.86 173.81 12.3Q173.73 12.75 173.73 13.3V18.58Q173.73 19.24 173.84 19.67Q173.94 20.09 174.22 20.31Q174.5 20.53 174.98 20.53Q175.53 20.53 175.76 20.27Q176 20 176.06 19.57Q176.12 19.14 176.12 18.59V17.5H178.25V18.48Q178.25 19.55 177.96 20.39Q177.68 21.22 176.96 21.69Q176.25 22.16 174.96 22.16Z M181.18 22 183.61 9.85H185.98L188.41 22H186.35L185.87 19.2H183.76L183.26 22ZM183.98 17.79H185.63L184.81 12.69Z M191.62 22V9.85H194.53Q195.76 9.85 196.61 10.14Q197.46 10.44 197.9 11.14Q198.34 11.85 198.34 13.06Q198.34 13.79 198.21 14.38Q198.07 14.96 197.75 15.38Q197.43 15.79 196.86 16.02L198.55 22H196.33L194.86 16.44H193.84V22ZM193.84 15.04H194.53Q195.18 15.04 195.56 14.85Q195.94 14.66 196.11 14.25Q196.27 13.84 196.27 13.2Q196.27 12.28 195.93 11.82Q195.6 11.37 194.65 11.37H193.84Z M202.04 22V9.85H207.14V11.41H204.26V14.91H206.52V16.45H204.26V20.47H207.17V22Z M210.46 22V9.85H215.56V11.41H212.68V14.91H214.94V16.45H212.68V20.47H215.59V22Z M218.88 22V9.85H221.79Q223.02 9.85 223.86 10.14Q224.71 10.44 225.15 11.14Q225.6 11.85 225.6 13.06Q225.6 13.79 225.46 14.38Q225.33 14.96 225 15.38Q224.68 15.79 224.11 16.02L225.81 22H223.59L222.12 16.44H221.1V22ZM221.1 15.04H221.79Q222.43 15.04 222.81 14.85Q223.2 14.66 223.36 14.25Q223.53 13.84 223.53 13.2Q223.53 12.28 223.19 11.82Q222.85 11.37 221.91 11.37H221.1Z M234.91 22 235.12 9.85H237.41L239.14 18.27L240.94 9.85H243.16L243.38 22H241.73L241.55 13.55L239.83 22H238.49L236.74 13.53L236.57 22Z M250.48 22.16Q249.19 22.16 248.43 21.68Q247.66 21.2 247.33 20.3Q247 19.41 247 18.18V13.63Q247 12.4 247.33 11.52Q247.66 10.64 248.43 10.18Q249.19 9.71 250.48 9.71Q251.8 9.71 252.56 10.18Q253.32 10.64 253.65 11.52Q253.99 12.4 253.99 13.63V18.19Q253.99 19.41 253.65 20.3Q253.32 21.19 252.56 21.68Q251.8 22.16 250.48 22.16ZM250.48 20.53Q251.04 20.53 251.3 20.29Q251.56 20.05 251.65 19.63Q251.74 19.21 251.74 18.71V13.12Q251.74 12.61 251.65 12.21Q251.56 11.8 251.3 11.57Q251.04 11.34 250.48 11.34Q249.96 11.34 249.69 11.57Q249.42 11.8 249.33 12.21Q249.24 12.61 249.24 13.12V18.71Q249.24 19.21 249.32 19.63Q249.4 20.05 249.67 20.29Q249.94 20.53 250.48 20.53Z M257.63 22V9.85H260.49Q261.98 9.85 262.81 10.25Q263.64 10.66 264 11.5Q264.35 12.34 264.35 13.63V18.07Q264.35 19.39 264 20.27Q263.64 21.14 262.82 21.57Q262.01 22 260.58 22ZM259.85 20.45H260.52Q261.29 20.45 261.62 20.18Q261.95 19.91 262.02 19.4Q262.1 18.88 262.1 18.13V13.48Q262.1 12.75 261.99 12.3Q261.89 11.85 261.56 11.64Q261.23 11.43 260.49 11.43H259.85Z M267.98 22V9.85H273.08V11.41H270.2V14.91H272.47V16.45H270.2V20.47H273.11V22Z" fill="#f5c451" /><path d="M286 9.5 L287.9 14 L292.7 14.3 L289 17.5 L290.1 22.2 L286 19.6 L281.9 22.2 L283 17.5 L279.3 14.3 L284.1 14Z" fill="#f5c451" />
  </g>
</svg>`,SM='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',bM='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',wM='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z"/></svg>',EM='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M10.3 3h3.4l.5 2.4 1.7 1 2.3-.8 1.7 2.9-1.8 1.6v2l1.8 1.6-1.7 2.9-2.3-.8-1.7 1-.5 2.4h-3.4l-.5-2.4-1.7-1-2.3.8-1.7-2.9 1.8-1.6v-2L4.1 8.5l1.7-2.9 2.3.8 1.7-1z"/><circle cx="12" cy="12" r="2.8"/></svg>';let Yf=!1;function TM({onCameraTest:n,onPlay:t,onTutorial:e,onNew:i,onContinue:s,latest:r,scene:a}){const o=Kc();o.innerHTML="";const c=!Yf;Yf=!0;const l=Yt(`<section class="screen title ${c?"intro":"again"}" aria-label="タイトル">
    <div class="title-shade" aria-hidden="true"></div>
    <header class="title-top">
      <button class="icon-btn" id="mute" aria-label="音のオン・オフ"></button>
    </header>
    <div class="title-logo">
      <h1 aria-label="LEGEND ROAD">${MM}</h1>
      <p class="tagline"><span>J1で、伝説になれ。</span></p>
    </div>
    <div class="title-open" aria-hidden="true"></div>
    <div class="install" hidden></div>
    <div class="title-menu">
      <button class="btn primary" id="new">新しく始める<span>選手を作ってJ1へ</span></button>
      <button class="btn" id="cont" disabled>続きから<span>セーブデータはまだありません</span></button>
      <div class="row">
        <button class="btn small" id="play">試合をする</button>
        <button class="btn small" id="cam">試合を見る</button>
        <button class="btn small ib gold" id="hall">${wM}殿堂</button>
        <button class="btn small ib" id="set">${EM}設定</button>
      </div>
    </div>
    <p class="ver"></p>
  </section>`);o.append(l);const h=Ee(".title-open",l),u=Ee(".title-menu",l),f=Ee(".install",l),p=()=>{if(!l.isConnected||!a)return;const T=l.getBoundingClientRect().height||1,C=h.getBoundingClientRect(),x=(f.hidden?u:f).getBoundingClientRect();a.view("title",{top:C.top/T,bottom:Math.max(C.top+1,x.top)/T})};p(),c&&a?.intro?.();const g=new ResizeObserver(p);g.observe(l),g.observe(h);const _=new MutationObserver(()=>{l.isConnected||(g.disconnect(),_.disconnect())});_.observe(o,{childList:!0});const m=Ee("#mute",l),d=()=>{m.innerHTML=Kt.get("muted")?bM:SM};d(),m.addEventListener("click",T=>{T.stopPropagation(),Kt.set("muted",!Kt.get("muted")),d()});const y=async()=>{await tn.unlock(),l.removeEventListener("pointerdown",y)};l.addEventListener("pointerdown",y),Ee("#new",l).addEventListener("click",()=>i());const v=Ee("#cont",l);r?.then(T=>{!T||!v.isConnected||(v.disabled=!1,Ee("span",v).textContent=`${T.name}・総合${T.ovr}・${T.phase==="offers"?"入団先を選ぶところ":T.phase==="seasonEnd"?"シーズン終了":`第${T.round}節`}`)}),v.addEventListener("click",()=>s()),Ee("#cam",l).addEventListener("click",()=>n()),Ee("#play",l).addEventListener("click",()=>{const T=Yt(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all">練習試合で、<wbr>操作する選手を選ぶ</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn primary" data-pos="CF">FW<span>点を取る</span></button><button class="btn" data-pos="GK">GK<span>ゴールを守る</span></button></div>
      <p class="set-label" style="margin:20px 0 8px">操作を練習する（チュートリアル）</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn small" data-tut="CF">FWの操作</button><button class="btn small" data-tut="GK">GKの操作</button></div>
      <button class="btn small" data-man style="width:100%;margin-top:10px">操作方法を見る</button></div>`);let C=null,x=null;T.querySelectorAll("[data-pos]").forEach(U=>U.addEventListener("click",()=>{C=U.dataset.pos,b()})),T.querySelectorAll("[data-tut]").forEach(U=>U.addEventListener("click",()=>{x=U.dataset.tut,b()})),T.querySelector("[data-man]").addEventListener("click",()=>Pt(()=>import("./manual-Bg8Jgp8I.js"),__vite__mapDeps([0,1]),import.meta.url).then(U=>U.openManual()));const b=pr("試合をする",T,()=>{C?t?.(C):x&&e?.(x)})}),Ee("#set",l).addEventListener("click",()=>AM()),Ee("#hall",l).addEventListener("click",()=>Pt(()=>import("./hall-cPhhPf6_.js"),[],import.meta.url).then(T=>T.openHall()));const S=Ee(".ver",l),A=()=>{S.textContent=`v0.2 試作 ・ 2026-12-19 ・ ${Ap()?"ホーム画面から起動中":"ブラウザで表示中"} ・ ${Yr.version}`};A(),addEventListener("lr:version",A);const M=xM();if(M){if(f.hidden=!1,f.append(Yt(`<p>${M.text}</p>`)),M.action){const C=Yt(`<button class="btn small primary">${M.action}</button>`);C.addEventListener("click",M.run),f.append(C)}const T=Yt('<button class="icon-btn" aria-label="案内を閉じる"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>');T.addEventListener("click",()=>{f.hidden=!0,yM(),p()}),f.append(T),p()}}function AM(){const n=Yt('<div class="settings"></div>'),t=(y,v,S)=>{const A=Yt(`<div class="set-row"><p class="set-label">${y}</p></div>`);A.append(v),S&&A.append(Yt(`<p class="set-note">${S}</p>`)),n.append(A)};t("画質",zs("画質",[["auto","自動"],["high","高"],["mid","中"],["low","低"]],Kt.get("quality"),y=>Kt.set("quality",y)),"自動は、動きが重いときに画質を下げます");const e=Yt(`<input type="range" min="0" max="100" step="5" value="${Kt.get("volume")}" aria-label="音量">`);e.addEventListener("input",()=>Kt.set("volume",+e.value)),t("音量",e),t("操作の型",zs("操作の型",[["standard","スタンダード（両手）"],["easy","かんたん（片手）"]],Kt.get("control"),y=>Kt.set("control",y)),"スタンダードは左下のスティックで動く。<wbr>かんたんは行きたい所をタップで動き、<wbr>なぞるとドリブル。<wbr>次の試合から効きます"),t("試合時間（前半・後半それぞれ）",zs("試合時間",[[2,"2分"],[3,"3分"],[4,"4分"],[5,"5分"]],Kt.get("matchMin"),y=>Kt.set("matchMin",y)),"おすすめは4分。<wbr>短いほどシュートやチャンスの数も減ります。<wbr>いまは「試合を見る」に効きます"),t("難易度",zs("難易度",[["easy","やさしい"],["normal","ふつう"],["hard","むずかしい"]],Kt.get("difficulty"),y=>Kt.set("difficulty",y)),"相手の反応の速さ・寄せ・マークの強さが変わります（能力は変わりません）。<wbr>3Dで遊ぶ試合から効きます"),t("スローの強さ",zs("スローの強さ",[["off","なし"],["soft","控えめ"],["normal","標準"]],Kt.get("slow"),y=>Kt.set("slow",y)),"なぞるときと、1対1の勝負どころ（縦へ・中へを選ぶ）でゆっくりになります。<wbr>「なし」でも選ぶ時間はあります");const i=Yt('<button class="btn small" style="width:100%">エディットを開く</button>');i.addEventListener("click",()=>Pt(()=>import("./edit-DhHBAWgl.js"),[],import.meta.url).then(y=>y.openEdit())),t("エディット",i,"選手名・クラブ名・利き足を直す。<wbr>まとめて架空の名前にもできます");const s=Yt('<button class="btn small" style="width:100%">セーブをファイルに書き出す</button>');s.addEventListener("click",()=>Pt(()=>Promise.resolve().then(()=>ab),void 0,import.meta.url).then(y=>y.pickSlot("export"))),t("セーブの書き出し",s,"端末を変えるとき・バックアップに");const r=Yt('<button class="btn small" style="width:100%">遊び方を見る</button>');r.addEventListener("click",()=>Pt(()=>import("./howto-Cvh-uEJt.js"),[],import.meta.url).then(y=>y.openHowto())),t("遊び方",r);const a=Yt('<button class="btn small" style="width:100%">操作方法を見る</button>');a.addEventListener("click",()=>Pt(()=>import("./manual-Bg8Jgp8I.js"),__vite__mapDeps([0,1]),import.meta.url).then(y=>y.openManual())),t("試合の操作",a,"チュートリアルは、<wbr>タイトルの「試合をする」から<wbr>もう一度できます");const o=Yt('<button class="btn small">ホーム画面への追加の案内をもう一度出す</button>');o.addEventListener("click",()=>{Kt.set("installHintClosed",!1),vn("タイトルに戻ると表示されます")}),t("ホーム画面に追加",o);const c=Yt(`<div class="ver-row"><p>いまの版：<b>${Yr.version}</b><br>2026-12-19 に作成</p><button class="btn small">更新を確かめる</button></div>`),l=Ee("button",c);l.addEventListener("click",async()=>{l.disabled=!0,l.textContent="確かめています…";const y=await Yr.checkUpdate();l.disabled=!1,l.textContent="更新を確かめる",vn({found:"新しい版があります。上の「更新する」を押してください",latest:"いまの版が最新です",offline:"つながっていないので確かめられません",unsupported:"開発中の画面では確かめられません"}[y])}),t("アプリの版",c),t("クレジット",Yt(`<p class="set-note" style="line-height:1.7">観客の声（アウェイ席も）と試合の音：<wbr>Freesound の録音（CC0）<wbr>— itmightgetloud（Sound Of Sankt Pauli）、Luisa_Sanchez、bittermelonheart、Anthousai、<span style="white-space:nowrap">Rosa-Orenes256</span>、<span style="white-space:nowrap">Chaos-Kid</span><br>
    ゴールのあとの手拍子まじりの歓声：<wbr>作者が J1 の観客席で撮った録音<br>
    選手の動き：<wbr>The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.<br>
    選手の体：<wbr>MakeHuman／MPFB2 の素体（CC0）<br>
    タイトルのロゴとアプリのアイコン：<wbr>画像生成 AI（Google Gemini・Nano Banana 3）で作った案をもとに作成。<wbr>文字は Oswald（SIL Open Font License 1.1）</p>`));const h=getComputedStyle(document.documentElement),u=y=>Math.round(parseFloat(y)||0),f=Yt('<div style="position:fixed;left:0;right:0;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none"></div>');document.body.append(f);const p=f.getBoundingClientRect();f.remove();const g=window.visualViewport,_=y=>{const v=Yt(`<div style="position:absolute;left:0;top:0;width:1px;height:100${y};visibility:hidden;pointer-events:none"></div>`);document.body.append(v);const S=Math.round(v.getBoundingClientRect().height);return v.remove(),S},m=["fullscreen","standalone","minimal-ui","browser"].find(y=>matchMedia(`(display-mode: ${y})`).matches)||"?",d=[`${navigator.standalone?"ホーム画面アプリ":"ブラウザ"}（${m}）`,`画面 ${screen.width}×${screen.height}`,`表示 ${innerWidth}×${innerHeight}`,g?`vv ${Math.round(g.width)}×${Math.round(g.height)}+${Math.round(g.offsetTop)}`:"",`app-h ${u(h.getPropertyValue("--app-h"))}`,`安全域 上${Math.round(p.top)} 下${Math.round(innerHeight-p.bottom)}`,`dpr ${devicePixelRatio}`,`vh ${_("vh")} lvh ${_("lvh")} svh ${_("svh")} dvh ${_("dvh")}`,`client ${document.documentElement.clientHeight}`,`ui ${Math.round(document.getElementById("ui").getBoundingClientRect().height)}`].filter(Boolean);t("画面の情報",Yt(`<p class="set-note" style="font-family:var(--num)">${d.map(y=>`<span style="white-space:nowrap">${y}</span>`).join("・<wbr>")}</p>`),"下が切れるときは、<wbr>この行が見える状態で<wbr>スクリーンショットを送ってください。"),pr("設定",n)}function LM({onBack:n,onRestart:t}){const e=Kc();e.innerHTML="";const i=Yt(`<section class="screen camtest" aria-label="試合カメラの試作">
    <div class="score"><span class="bar" style="background:#E60012"></span><span>浦和</span><span class="sc">0 - 0</span><span>鹿島</span><span class="bar" style="background:#F4F6FA"></span><span class="clock">12'</span></div>
    <button class="icon-btn back" aria-label="タイトルに戻る"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="fps" aria-live="off"></p>
    <div class="nameplate"><p><b>30</b> ゆうてぃー <span>OMF</span></p><div class="stam"><i></i></div></div>
    <p class="note"><span class="tag">試作</span>タップで最初から</p>
  </section>`);e.append(i),tn.crowdBed(.45),Ee(".back",i).addEventListener("click",u=>{u.stopPropagation(),n()}),i.addEventListener("click",()=>t());const s=Ee(".minimap",i),r=s.getContext("2d"),a=s.width,o=s.height,c=([u,f])=>[a/2+u/68*(a-8),o/2+f/105*(o-8)],l=(u,f,p)=>{const[g,_]=c(u);r.fillStyle=f,r.beginPath(),r.arc(g,_,p,0,7),r.fill()},h=Ee(".fps",i);return{minimap(u){r.clearRect(0,0,a,o),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=1.5,r.strokeRect(4,4,a-8,o-8),r.beginPath(),r.moveTo(4,o/2),r.lineTo(a-4,o/2),r.stroke(),r.strokeRect(a/2-24,4,48,26),r.strokeRect(a/2-24,o-30,48,26),u.mates.forEach(f=>l(f,"#F4F6FA",3.2)),u.opps.forEach(f=>l(f,"#E60012",3.2)),l(u.ball,"#FFFFFF",2),l(u.me,"#C8FF2E",4.6)},event(u){u==="shot"&&tn.play("swell",.5),u==="goal"&&tn.play("roar",.9)},fps(u,f){h.textContent=`${Math.round(u)} fps ・ 画質 ${{high:"高",mid:"中",low:"低"}[f]}`}}}const Lp=[{id:"kashima",name:"鹿島アントラーズ",short:"鹿島",hometown:"茨城県鹿嶋市など",colors:["#B0122C","#1B2A4A"],adj:1.05,style:"バランス",formation:"4-4-2",roster:"ok",strength:74.8},{id:"mito",name:"水戸ホーリーホック",short:"水戸",hometown:"茨城県水戸市など",colors:["#1C3F94","#FFFFFF"],adj:-1.55,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:69.9},{id:"urawa",name:"浦和レッズ",short:"浦和",hometown:"埼玉県さいたま市",colors:["#E60012","#111111"],adj:-.16,style:"バランス",formation:"4-2-3-1",roster:"ok",strength:72.6},{id:"chiba",name:"ジェフユナイテッド千葉",short:"千葉",hometown:"千葉県千葉市・市原市",colors:["#FFD400","#00733E"],adj:-1.35,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:71.1},{id:"kashiwa",name:"柏レイソル",short:"柏",hometown:"千葉県柏市",colors:["#FFE100","#111111"],adj:2.17,style:"ポゼッション",formation:"3-4-2-1",roster:"ok",strength:75.9},{id:"ftokyo",name:"FC東京",short:"FC東京",hometown:"東京都",colors:["#1B3C8D","#D7000F"],adj:2.21,style:"バランス",formation:"4-4-2",roster:"ok",strength:75.3},{id:"tokyov",name:"東京ヴェルディ",short:"東京V",hometown:"東京都",colors:["#00874A","#FFFFFF"],adj:-1.23,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:70.4},{id:"machida",name:"FC町田ゼルビア",short:"町田",hometown:"東京都町田市",colors:["#0B3B8C","#C9A227"],adj:2.13,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"kawasakif",name:"川崎フロンターレ",short:"川崎F",hometown:"神奈川県川崎市",colors:["#2B8ACD","#111111"],adj:.88,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:73.8},{id:"yokohamafm",name:"横浜F・マリノス",short:"横浜FM",hometown:"神奈川県横浜市など",colors:["#0050A0","#E60012"],adj:.29,style:"ポゼッション",formation:"4-3-3",roster:"ok",strength:72.1},{id:"shimizu",name:"清水エスパルス",short:"清水",hometown:"静岡県静岡市",colors:["#F39800","#14284B"],adj:-.88,style:"バランス",formation:"3-4-2-1",roster:"ok",strength:71.2},{id:"nagoya",name:"名古屋グランパス",short:"名古屋",hometown:"愛知県名古屋市など",colors:["#D7000F","#F5B800"],adj:-.4,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.3},{id:"kyoto",name:"京都サンガF.C.",short:"京都",hometown:"京都府京都市など",colors:["#5B2C83","#FFFFFF"],adj:-.22,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:72.1},{id:"gosaka",name:"ガンバ大阪",short:"G大阪",hometown:"大阪府吹田市など",colors:["#0050A0","#111111"],adj:-.57,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:71.9},{id:"cosaka",name:"セレッソ大阪",short:"C大阪",hometown:"大阪府大阪市など",colors:["#E4007F","#14284B"],adj:-.55,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:72.1},{id:"kobe",name:"ヴィッセル神戸",short:"神戸",hometown:"兵庫県神戸市",colors:["#8B0026","#111111"],adj:1.88,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:74.9},{id:"okayama",name:"ファジアーノ岡山",short:"岡山",hometown:"岡山県岡山市など",colors:["#A6192E","#14284B"],adj:-.2,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.1},{id:"hiroshima",name:"サンフレッチェ広島",short:"広島",hometown:"広島県広島市",colors:["#5C2D91","#FFFFFF"],adj:1.72,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"fukuoka",name:"アビスパ福岡",short:"福岡",hometown:"福岡県福岡市",colors:["#00205B","#B5B5B5"],adj:-2.45,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:69.4},{id:"nagasaki",name:"V・ファーレン長崎",short:"長崎",hometown:"長崎県長崎市など",colors:["#F08300","#004EA2"],adj:-2.24,style:"バランス",formation:"4-4-2",roster:"ok",strength:69.9}],jc=Object.freeze(Object.defineProperty({__proto__:null,default:Lp},Symbol.toStringTag,{value:"Module"})),RM={青山:"AOYAMA",赤井:"AKAI",秋元:"AKIMOTO",浅野:"ASANO",天野:"AMANO",荒木:"ARAKI",有村:"ARIMURA",飯田:"IIDA",池上:"IKEGAMI",石原:"ISHIHARA",泉:"IZUMI",市川:"ICHIKAWA",今井:"IMAI",岩崎:"IWASAKI",上田:"UEDA",内田:"UCHIDA",大石:"OISHI",大野:"ONO",岡本:"OKAMOTO",小野寺:"ONODERA",尾崎:"OZAKI",片山:"KATAYAMA",金子:"KANEKO",川島:"KAWASHIMA",菊地:"KIKUCHI",北村:"KITAMURA",工藤:"KUDO",久保田:"KUBOTA",栗原:"KURIHARA",小島:"KOJIMA",小松:"KOMATSU",酒井:"SAKAI",桜井:"SAKURAI",島田:"SHIMADA",白石:"SHIRAISHI",杉山:"SUGIYAMA",関:"SEKI",高木:"TAKAGI",竹内:"TAKEUCHI",田村:"TAMURA",千葉:"CHIBA",辻:"TSUJI",土屋:"TSUCHIYA",寺田:"TERADA",徳永:"TOKUNAGA",中川:"NAKAGAWA",中野:"NAKANO",永井:"NAGAI",西田:"NISHIDA",野口:"NOGUCHI",橋口:"HASHIGUCHI",服部:"HATTORI",浜田:"HAMADA",原:"HARA",平野:"HIRANO",福田:"FUKUDA",藤井:"FUJII",古川:"FURUKAWA",星野:"HOSHINO",堀:"HORI",前川:"MAEKAWA",松井:"MATSUI",丸山:"MARUYAMA",三浦:"MIURA",水野:"MIZUNO",宮本:"MIYAMOTO",村田:"MURATA",望月:"MOCHIZUKI",森田:"MORITA",安田:"YASUDA",矢野:"YANO",柳:"YANAGI",山内:"YAMAUCHI",横山:"YOKOYAMA",吉川:"YOSHIKAWA",若林:"WAKABAYASHI",和田:"WADA",渡部:"WATANABE",大塚:"OTSUKA",川口:"KAWAGUCHI",佐藤:"SATO",鈴木:"SUZUKI",高橋:"TAKAHASHI",田中:"TANAKA",伊藤:"ITO",渡辺:"WATANABE",山本:"YAMAMOTO",中村:"NAKAMURA",小林:"KOBAYASHI",加藤:"KATO",吉田:"YOSHIDA",山田:"YAMADA",佐々木:"SASAKI",山口:"YAMAGUCHI",松本:"MATSUMOTO",井上:"INOUE",木村:"KIMURA",林:"HAYASHI",斎藤:"SAITO",清水:"SHIMIZU",山崎:"YAMAZAKI",森:"MORI",池田:"IKEDA",橋本:"HASHIMOTO",阿部:"ABE",石川:"ISHIKAWA",山下:"YAMASHITA",中島:"NAKAJIMA",石井:"ISHII",小川:"OGAWA",前田:"MAEDA",岡田:"OKADA",長谷川:"HASEGAWA",藤田:"FUJITA",後藤:"GOTO",近藤:"KONDO",村上:"MURAKAMI",遠藤:"ENDO",青木:"AOKI",坂本:"SAKAMOTO"},CM={晃:"Akira",旭:"Asahi",篤:"Atsushi",彩斗:"Ayato",一真:"Kazuma",岳:"Gaku",和真:"Kazuma",奏:"Kanade",叶夢:"Kanamu",克也:"Katsuya",寛太:"Kanta",公平:"Kohei",航大:"Kodai",康介:"Kosuke",恒:"Hisashi",湊斗:"Minato",朔:"Saku",聡:"Satoshi",志門:"Shimon",修平:"Shuhei",俊:"Shun",翔吾:"Shogo",新:"Arata",仁:"Jin",翼:"Tsubasa",惺:"Sei",蒼真:"Soma",大悟:"Daigo",大地:"Daichi",拓真:"Takuma",健:"Ken",尚吾:"Shogo",剛:"Tsuyoshi",哲平:"Teppei",透:"Toru",直也:"Naoya",永遠:"Towa",昇:"Noboru",一颯:"Issa",颯:"Hayate",春樹:"Haruki",光希:"Koki",秀人:"Hideto",大河:"Taiga",博:"Hiroshi",風太:"Futa",誠:"Makoto",雅:"Masashi",学:"Manabu",湊:"Minato",稔:"Minoru",保:"Tamotsu",康平:"Kohei",勇気:"Yuki",悠人:"Yuto",雄大:"Yudai",佑:"Tasuku",洋平:"Yohei",頼:"Rai",凌太:"Ryota",大輝:"Daiki",颯太:"Sota",蓮:"Ren",陸:"Riku",悠真:"Yuma",大和:"Yamato",陽翔:"Haruto",海斗:"Kaito",翔太:"Shota",拓海:"Takumi",健太:"Kenta",優斗:"Yuto",亮:"Ryo",駿:"Shun",輝:"Hikaru",隼人:"Hayato",涼介:"Ryosuke",直樹:"Naoki",航:"Wataru",光:"Hikaru",樹:"Itsuki",慎也:"Shinya",和也:"Kazuya",晴:"Haru",凌:"Ryo",奏太:"Sota",大翔:"Hiroto",悠斗:"Yuto",蒼:"Ao",瑛太:"Eita",遼:"Ryo",圭:"Kei",匠:"Takumi",琉生:"Ryusei",快:"Kai",迅:"Jin",凪:"Nagi",泰成:"Taisei"},Rr={アドリアン:"ADRIAN",アンドレ:"ANDRE",イゴール:"IGOR",ヴィトール:"VITOR",エドゥ:"EDU",エリック:"ERIC",カイオ:"CAIO",ギリェルメ:"GUILHERME",クレベル:"KLEBER",ジョアン:"JOAO",セルジオ:"SERGIO",ダニーロ:"DANILO",ティアゴ:"TIAGO",ネルソン:"NELSON",ファビオ:"FABIO",フェリペ:"FELIPE",ブルーノ:"BRUNO",ヘナン:"RENAN",マルコス:"MARCOS",ラウル:"RAUL",アウベス:"ALVES",アラウージョ:"ARAUJO",カルドーゾ:"CARDOSO",コスタ:"COSTA",ゴメス:"GOMES",サントス:"SANTOS",シウバ:"SILVA",ソウザ:"SOUZA","ダ ロシャ":"DA ROCHA",ディアス:"DIAS",ナシメント:"NASCIMENTO",ネヴェス:"NEVES",バローゾ:"BARROSO",フェレイラ:"FERREIRA",ペレイラ:"PEREIRA",メロ:"MELO",モラエス:"MORAES",ヒベイロ:"RIBEIRO",ロペス:"LOPES",ヴィエイラ:"VIEIRA"},PM={ア:"A",イ:"I",ウ:"U",エ:"E",オ:"O",カ:"KA",キ:"KI",ク:"KU",ケ:"KE",コ:"KO",サ:"SA",シ:"SHI",ス:"SU",セ:"SE",ソ:"SO",タ:"TA",チ:"CHI",ツ:"TSU",テ:"TE",ト:"TO",ナ:"NA",ニ:"NI",ヌ:"NU",ネ:"NE",ノ:"NO",ハ:"HA",ヒ:"HI",フ:"FU",ヘ:"HE",ホ:"HO",マ:"MA",ミ:"MI",ム:"MU",メ:"ME",モ:"MO",ヤ:"YA",ユ:"YU",ヨ:"YO",ラ:"RA",リ:"RI",ル:"RU",レ:"RE",ロ:"RO",ワ:"WA",ヲ:"O",ン:"N",ガ:"GA",ギ:"GI",グ:"GU",ゲ:"GE",ゴ:"GO",ザ:"ZA",ジ:"JI",ズ:"ZU",ゼ:"ZE",ゾ:"ZO",ダ:"DA",ヂ:"JI",ヅ:"ZU",デ:"DE",ド:"DO",バ:"BA",ビ:"BI",ブ:"BU",ベ:"BE",ボ:"BO",パ:"PA",ピ:"PI",プ:"PU",ペ:"PE",ポ:"PO",ヴ:"VU",ァ:"A",ィ:"I",ゥ:"U",ェ:"E",ォ:"O"},IM={キャ:"KYA",キュ:"KYU",キョ:"KYO",シャ:"SHA",シュ:"SHU",ショ:"SHO",シェ:"SHE",チャ:"CHA",チュ:"CHU",チョ:"CHO",チェ:"CHE",ニャ:"NYA",ニュ:"NYU",ニョ:"NYO",ヒャ:"HYA",ヒュ:"HYU",ヒョ:"HYO",ミャ:"MYA",ミュ:"MYU",ミョ:"MYO",リャ:"RYA",リュ:"RYU",リョ:"RYO",ギャ:"GYA",ギュ:"GYU",ギョ:"GYO",ジャ:"JA",ジュ:"JU",ジョ:"JO",ジェ:"JE",ビャ:"BYA",ビュ:"BYU",ビョ:"BYO",ピャ:"PYA",ピュ:"PYU",ピョ:"PYO",ファ:"FA",フィ:"FI",フェ:"FE",フォ:"FO",ティ:"TI",ディ:"DI",デュ:"DYU",トゥ:"TU",ドゥ:"DU",ウィ:"WI",ウェ:"WE",ウォ:"WO",ヴァ:"VA",ヴィ:"VI",ヴェ:"VE",ヴォ:"VO",ツァ:"TSA",イェ:"YE"};function ja(n){const t=String(n).replace(/[ぁ-ゖ]/g,a=>String.fromCharCode(a.charCodeAt(0)+96));let e="",i=0,s=!1,r=!1;for(;i<t.length;){const a=t.slice(i,i+2),o=t[i];let c=IM[a];if(c?i+=2:(c=PM[o],i+=1),o==="ッ"){s=!0;continue}if(o!=="ー"){if(c==null){if(/[\s・＝=]/.test(o)){e+=" ",r=!1;continue}return null}r&&/^[BMP]/.test(c)&&(e=e.slice(0,-1)+"M"),s&&(e+=c.startsWith("CH")?"T":c[0],s=!1),e+=c,r=o==="ン"}}return e.replace(/OU/g,"O").replace(/OO/g,"O").replace(/UU/g,"U").trim()}function yo(n){const t=String(n||"").trim().replace(/\s+/g," ");if(!t)return null;if(Rr[t.split(" ").slice(1).join(" ")]||Rr[t.split(" ")[0]]){const[o,...c]=t.split(" "),l=c.join(" "),h=Rr[l]||ja(l)||Rr[o];return h?{back:h,ini:(Rr[o]||ja(o)||"")[0]||""}:null}const[e,...i]=t.split(" "),s=i.join(" "),r=RM[e]||ja(e);if(!r)return null;const a=CM[s]||(s?ja(s):"")||"";return{back:r.replace(/[^A-Z .'-]/g,""),ini:a?a[0].toUpperCase():""}}const DM=n=>Cp(n?.back).trim()||yo([n?.last,n?.first].filter(Boolean).join(" "))?.back||"",Rp=(n,t="")=>{const e=String(n||"").split(" ").filter(Boolean),i=e.find(s=>!/^[A-Z][A-Z'.-]*$/.test(s));return i?i[0].toUpperCase():t&&e.length>1&&e.join(" ")!==t?e[0][0]:""},Cp=n=>String(n||"").replace(/[Ａ-Ｚａ-ｚ．－　]/g,t=>t==="　"?" ":String.fromCharCode(t.charCodeAt(0)-65248)).toUpperCase().replace(/[^A-Z .\-]/g,"").replace(/\s+/g," ").slice(0,15);function Pp(n){const t=new Map;for(const e of n){if(e.back0==null&&(e.back0=e.back||"",e.ini=e.ini??Rp(e.en,e.back)),e.backFixed){e.back=e.back0;continue}const i=`${e.club}|${e.back0||""}`;t.has(i)||t.set(i,[]),t.get(i).push(e)}for(const[,e]of t){if(e.length<2||!e[0].back0){for(const s of e)s.back=s.back0||"";continue}const i=new Map;for(const s of e){const r=s.ini||"";i.has(r)||i.set(r,[]),i.get(r).push(s)}for(const[s,r]of i)r.sort((a,o)=>(a.num??99)-(o.num??99)),r.forEach((a,o)=>{a.back=s&&!(r.length>1&&o===0)?`${s}.${a.back0}`:a.back0})}return n}const Ip="legend-road.edit.v1",gc=()=>({fictPlayers:!1,fictClubs:!1,noBack:!1,clubs:{},players:{}});let Vs=null;function ea(){if(Vs)return Vs;try{Vs={...gc(),...JSON.parse(localStorage.getItem(Ip)||"{}")}}catch{Vs=gc()}return Vs}const Dp=new Set,UM=n=>Dp.add(n);function Up(n){Vs=n;try{localStorage.setItem(Ip,JSON.stringify(n))}catch{}Dp.forEach(t=>t(n))}const NM=()=>Up(gc()),OM=(n=ea())=>n.fictPlayers||n.fictClubs||n.noBack||Object.keys(n.clubs).length>0||Object.keys(n.players).length>0,FM=(n=ea())=>!n.noBack,Np={kashima:["鹿嶋FC","鹿嶋"],mito:["水戸ユナイテッド","水戸"],urawa:["さいたまシティ","さいたま"],chiba:["千葉SC","千葉"],kashiwa:["柏FC","柏"],ftokyo:["東京シティ","東京C"],tokyov:["東京SC","東京S"],machida:["町田ユナイテッド","町田"],kawasakif:["川崎SC","川崎"],yokohamafm:["横浜ベイFC","横浜"],shimizu:["清水FC","清水"],nagoya:["名古屋シティ","名古屋"],kyoto:["京都FC","京都"],gosaka:["吹田ユナイテッド","吹田"],cosaka:["大阪シティ","大阪"],kobe:["神戸FC","神戸"],okayama:["岡山SC","岡山"],hiroshima:["広島FC","広島"],fukuoka:["福岡ユナイテッド","福岡"],nagasaki:["長崎FC","長崎"]},_c=["青山","赤井","秋元","浅野","天野","荒木","有村","飯田","池上","石原","泉","市川","今井","岩崎","上田","内田","大石","大野","岡本","小野寺","尾崎","片山","金子","川島","菊地","北村","工藤","久保田","栗原","小島","小松","酒井","桜井","島田","白石","杉山","関","高木","竹内","田村","千葉","辻","土屋","寺田","徳永","中川","中野","永井","西田","野口","橋口","服部","浜田","原","平野","福田","藤井","古川","星野","堀","前川","松井","丸山","三浦","水野","宮本","村田","望月","森田","安田","矢野","柳","山内","横山","吉川","若林","和田","渡部","大塚","川口"],vc=["晃","旭","篤","彩斗","一真","岳","和真","奏","叶夢","克也","寛太","公平","航大","康介","恒","湊斗","朔","聡","志門","修平","俊","翔吾","新","仁","翼","惺","蒼真","大悟","大地","拓真","健","尚吾","剛","哲平","透","直也","永遠","昇","一颯","颯","春樹","光希","秀人","大河","博","風太","誠","雅","学","湊","稔","保","康平","勇気","悠人","雄大","佑","洋平","頼","凌太"],xc=["アドリアン","アンドレ","イゴール","ヴィトール","エドゥ","エリック","カイオ","ギリェルメ","クレベル","ジョアン","セルジオ","ダニーロ","ティアゴ","ネルソン","ファビオ","フェリペ","ブルーノ","ヘナン","マルコス","ラウル"],kM=()=>({FAM:_c,GIV:vc,KF:xc,KL:yc}),yc=["アウベス","アラウージョ","カルドーゾ","コスタ","ゴメス","サントス","シウバ","ソウザ","ダ ロシャ","ディアス","ナシメント","ネヴェス","バローゾ","フェレイラ","ペレイラ","メロ","モラエス","ヒベイロ","ロペス","ヴィエイラ"],BM=n=>{let t=2166136261;for(const e of n)t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0};function Op(n,t=""){const e=BM(n);return/^[゠-ヿ\s・＝=]+$/.test(t)?`${xc[e%xc.length]} ${yc[(e>>>8)%yc.length]}`:`${_c[e%_c.length]} ${vc[(e>>>8)%vc.length]}`}function Fp(n,t=ea()){return n.map(e=>{const i=t.fictClubs&&Np[e.id],s=t.clubs[e.id]||{};return{...e,name:s.name||(i?i[0]:e.name),short:s.short||(i?i[1]:e.short),realName:e.name}})}function zM(n,t=ea()){return Pp(n.map(e=>{const i=t.players[e.id]||{},s=!i.name&&t.fictPlayers?Op(e.id,e.name):null,r=Cp(i.back).trim(),a=r?null:i.name||s?yo(i.name||s):null,o=r||(a?a.back:i.name||s?"":e.back||""),c=r?"":a?a.ini:Rp(e.en,e.back);return{...e,name:i.name||s||e.name,foot:i.foot||e.foot,realName:e.name,back0:o,ini:c,backFixed:!!r}}))}const Qc=Object.freeze(Object.defineProperty({__proto__:null,FICT_CLUBS:Np,FICT_NAMES:kM,backsOn:FM,editClubs:Fp,editPlayers:zM,fictName:Op,isEdited:OM,loadEdit:ea,onEdit:UM,resetEdit:NM,saveEdit:Up},Symbol.toStringTag,{value:"Module"}));function HM(n=Date.now()){let t=n>>>0;const e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.state=()=>t,e}const mn=(n,t,e)=>t+Math.floor(n()*(e-t+1)),ze=(n,t)=>n()<t;function dn(n){let t=0;for(;t===0;)t=n();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n())}function kn(n,t){if(t<=0)return 0;const e=Math.exp(-t);let i=0,s=1;do i++,s*=n();while(s>e);return i-1}function Fn(n,t){return t[Math.floor(n()*t.length)]}function Mo(n,t,e){let i=0;const s=t.map(a=>{const o=Math.max(0,e(a));return i+=o,o});if(i<=0)return null;let r=n()*i;for(let a=0;a<t.length;a++)if(r-=s[a],r<0)return t[a];return t[t.length-1]}function Ci(n,t){const e=t.slice();for(let i=e.length-1;i>0;i--){const s=Math.floor(n()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}const jt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ii=["spd","acc","sta","phy","jmp","drb","ctl","spa","lpa","sht","pow","hed","crv","def","tkl","off","cmp"],mr=["gkr","gkc","gko","gkp","gkk"],VM=[...Ii,...mr],GM={spd:"スピード",acc:"加速",sta:"スタミナ",phy:"フィジカル",jmp:"ジャンプ",drb:"ドリブル",ctl:"ボールコントロール",spa:"ショートパス",lpa:"ロングパス",sht:"シュート",pow:"キック力",hed:"ヘディング",crv:"カーブ",def:"守備意識",tkl:"ボール奪取",off:"攻撃センス",cmp:"落ち着き",gkr:"GK反応",gkc:"GKキャッチ",gko:"GK飛び出し",gkp:"GKポジショニング",gkk:"GKキック"},Nb=[["体",["spd","acc","sta","phy","jmp"]],["技術",["drb","ctl","spa","lpa","crv"]],["攻撃",["sht","pow","hed","off","cmp"]],["守備",["def","tkl"]],["GK",mr]],Ob=[{id:"GK",name:"ゴールキーパー",line:"GK"},{id:"CB",name:"センターバック",line:"DF"},{id:"SB",name:"サイドバック",line:"DF"},{id:"DMF",name:"守備的MF",line:"MF"},{id:"CMF",name:"セントラルMF",line:"MF"},{id:"OMF",name:"攻撃的MF",line:"MF"},{id:"WG",name:"ウイング",line:"FW"},{id:"CF",name:"センターフォワード",line:"FW"}],kp=n=>n==="GK"?"GK":["CB","SB"].includes(n)?"DF":["DMF","CMF","OMF"].includes(n)?"MF":"FW",So={CB:{spd:-6,acc:-6,sta:0,phy:6,jmp:6,drb:-14,ctl:-8,spa:-4,lpa:-2,sht:-20,pow:-4,hed:6,crv:-14,def:8,tkl:8,off:-16,cmp:0},SB:{spd:4,acc:4,sta:6,phy:-2,jmp:-4,drb:-4,ctl:-2,spa:0,lpa:0,sht:-14,pow:-4,hed:-6,crv:0,def:4,tkl:4,off:-2,cmp:-2},DMF:{spd:-4,acc:-4,sta:6,phy:4,jmp:0,drb:-6,ctl:0,spa:4,lpa:4,sht:-8,pow:0,hed:-2,crv:-4,def:6,tkl:6,off:-4,cmp:2},CMF:{spd:-2,acc:0,sta:6,phy:0,jmp:-4,drb:-2,ctl:2,spa:6,lpa:4,sht:-4,pow:0,hed:-6,crv:0,def:0,tkl:0,off:2,cmp:2},OMF:{spd:2,acc:4,sta:0,phy:-6,jmp:-8,drb:6,ctl:6,spa:4,lpa:0,sht:0,pow:-2,hed:-10,crv:4,def:-14,tkl:-12,off:6,cmp:0},WG:{spd:8,acc:8,sta:0,phy:-6,jmp:-8,drb:6,ctl:2,spa:-2,lpa:-6,sht:2,pow:0,hed:-10,crv:2,def:-18,tkl:-16,off:6,cmp:-2},SS:{spd:2,acc:4,sta:-2,phy:-2,jmp:-4,drb:4,ctl:4,spa:0,lpa:-6,sht:4,pow:0,hed:-4,crv:0,def:-18,tkl:-16,off:8,cmp:2},CF:{spd:-2,acc:-2,sta:-4,phy:6,jmp:4,drb:-4,ctl:0,spa:-6,lpa:-10,sht:6,pow:6,hed:6,crv:-6,def:-20,tkl:-18,off:8,cmp:4}},Mc={gkr:3,gkc:1,gko:-2,gkp:2,gkk:-6,jmp:-6,cmp:-4},Br={gkr:2,gkc:1.6,gko:1.2,gkp:1.6,gkk:.6,jmp:.4,cmp:.6},bo=Object.fromEntries(Object.entries(So).map(([n,t])=>[n,Object.fromEntries(Ii.map(e=>[e,jt(1+t[e]/10,.15,1.9)]))]));function Uo(n,t){let e=0,i=0;if(t==="GK")for(const s in Br)e+=Br[s]*(n[s]-Mc[s]),i+=Br[s];else{const s=So[t]||So.CMF,r=bo[t]||bo.CMF;for(const a of Ii)e+=r[a]*(n[a]-s[a]),i+=r[a]}return Math.round(e/i)}function Fb(n,t){if(t==="GK")return(Br[n]||0)/Object.values(Br).reduce((i,s)=>i+s,0);const e=bo[t]||bo.CMF;return(e[n]||0)/Ii.reduce((i,s)=>i+e[s],0)}function Bp(n,t,e){const i={};if(n==="GK"){for(const s of Ii)i[s]=jt(t-28,20,70);for(const s in Mc)i[s]=t+Mc[s];i.jmp+=Math.round((e-186)*.5),i.gkr+=Math.round((e-186)*.25),i.gkc+=Math.round((e-186)*.25)}else{for(const s of Ii)i[s]=t+So[n][s];i.hed+=Math.round((e-178)*.5),i.jmp+=Math.round((e-178)*.5),i.spd-=Math.round((e-178)*.25),i.acc-=Math.round((e-178)*.25);for(const s of mr)i[s]=jt(t-34,15,45)}for(const s of VM)i[s]=jt(i[s],10,99);return i}const kb=n=>n==="GK"?[...mr,"jmp","cmp","lpa","spd","phy"]:Ii,WM=[4,6,10,20,40],XM=n=>WM[n<60?0:n<70?1:n<80?2:n<90?3:4],qM=new Set([...mr,"jmp","cmp"]),$M=(n,t,e)=>XM(t)*(e==="GK"&&qM.has(n)?2:1),zp=n=>n<=23?1.2:n<=29?1:n<=32?.8:n<=34?.5:.3,Hp=[{id:"cut",name:"キレのある切り返し",need:{drb:80},apps:30,desc:"1対1で中へ切り返すとき、相手を置き去りにしやすい"},{id:"trap",name:"吸いつくトラップ",need:{ctl:80},apps:30,desc:"速いパスや浮き球も、足元にぴたりと止める"},{id:"through",name:"一本のスルーパス",need:{spa:80,off:70},apps:40,desc:"DFのあいだを通すパスが通りやすい"},{id:"cross",name:"ピンポイントクロス",need:{lpa:78,crv:75},apps:40,desc:"クロスが味方の頭に合いやすい"},{id:"curl",name:"コントロールショット",need:{crv:80,sht:75},apps:40,desc:"巻いて隅へ打つシュートが枠に飛びやすい"},{id:"middle",name:"ミドルシュート",need:{pow:80,sht:72},apps:40,desc:"エリアの外からのシュートが強く、ぶれにくい"},{id:"header",name:"打点の高いヘッド",need:{hed:80,jmp:75},apps:40,desc:"競り合いで頭ひとつ高く跳べる"},{id:"runner",name:"裏への抜け出し",need:{off:80,spd:75},apps:40,desc:"DFの背後へ飛び出すタイミングがよい"},{id:"finish",name:"冷静なフィニッシュ",need:{cmp:80,sht:75},apps:60,desc:"GKと1対1でも慌てない"},{id:"slide",name:"スライディング",need:{tkl:80},apps:30,desc:"遠いボールにも足が届き、ファウルになりにくい"},{id:"read",name:"読みの鋭い守備",need:{def:80,cmp:70},apps:60,desc:"パスコースを先に切れる"},{id:"engine",name:"無尽蔵のスタミナ",need:{sta:85},apps:60,desc:"終盤になっても足が止まらない"},{id:"reflex",name:"反応セーブ",need:{gkr:80},apps:30,gk:!0,desc:"至近距離のシュートに手が届く"},{id:"high",name:"ハイボールに強い",need:{gkc:78,gko:75},apps:40,gk:!0,desc:"クロスやCKを前に出てつかみ取る"},{id:"feed",name:"正確なフィード",need:{gkk:80},apps:40,gk:!0,desc:"ゴールキックやスローで、前の味方へ一気につなぐ"}],YM=(n,t)=>t==="GK"==!!n.gk,Bb=n=>Hp.find(t=>t.id===n),KM=n=>Hp.filter(t=>YM(t,n)),zb=n=>[...Object.entries(n.need).map(([t,e])=>`${GM[t]}${e}`),`出場${n.apps}試合`].join("・");function Hb(n,t){const e=Object.entries(t.need).map(([i,s])=>Math.min(1,(n.attrs[i]??0)/s));return e.push(Math.min(1,n.career.apps/t.apps)),e.reduce((i,s)=>i*s,1)}const jM=(n,t)=>Object.entries(t.need).every(([e,i])=>(n.attrs[e]??0)>=i)&&n.career.apps>=t.apps;function Vp(n,t){const e=n.me;e.skills||=[];const i=KM(e.pos).filter(s=>!e.skills.includes(s.id)&&jM(e,s));for(const s of i)e.skills.push(s.id),t?.(n,`スキル「${s.name}」を覚えました`);return i}const Bt={clubs:[],cup:[],players:[],base:[],byClub:new Map,byId:new Map,clubById:new Map};function QM({clubs:n,players:t,cup:e=[]}){Bt.clubs=n,Bt.cup=e.map(i=>({...i,short:i.short||i.name,fict:!0})),Bt.base=t,Bt.clubById=new Map([...n.map(i=>[i.id,i]),...Bt.cup.map(i=>[i.id,i])]),es(null)}function es(n){const t=n?.p||{},e=[];for(const s of Bt.base){const r=t[s.id];if(!r){e.push({...s});continue}if(r.x)continue;const a=(r.o??s.ovr)-s.ovr,o={};for(const c in s.attrs)o[c]=Math.max(1,Math.min(99,Math.round(s.attrs[c]+a)));e.push({...s,club:r.c??s.club,num:r.n??s.num,age:r.a??s.age,ovr:r.o??s.ovr,pot:r.t??s.pot,attrs:o,_s:r.s})}const i=[];for(const s of Bt.base)t[s.id]?.x&&i.push({...s,retired:!0});for(const s of n?.add||[]){const r=Wp(s),a=t[r.id]||{},o=(a.o??r.ovr)-r.ovr,c={};for(const l in r.attrs)c[l]=Math.max(1,Math.min(99,Math.round(r.attrs[l]+o)));(a.x?i:e).push({...r,club:a.c??r.club,num:a.n??r.num,age:a.a??r.age,ovr:a.o??r.ovr,pot:a.t??r.pot,attrs:c,_s:a.s,retired:!!a.x})}Pp(e),Bt.players=e,Bt.byClub=new Map(Bt.clubs.map(s=>[s.id,[]])),Bt.byId=new Map;for(const s of e)Bt.byClub.get(s.club)?.push(s),Bt.byId.set(s.id,s);for(const s of i)Bt.byId.set(s.id,s);for(const[,s]of Bt.byClub){const r=Math.max(1,...s.map(a=>a.min_cur+.35*a.min_old));for(const a of s)a.share=a._s??(a.min_cur+.35*a.min_old)/r}}const Zc=[...Ii,...mr],Gp=n=>({id:n.id,c:n.club,n:n.num,nm:n.name,p:n.pos_detail,f:n.foot==="左"?"L":"R",a:n.age,h:n.height,o:n.ovr,t:n.pot,at:Zc.map(t=>n.attrs[t]??0),y:n.rookie});function Wp(n){if(n.attrs){const i=yo(n.name)||{back:"",ini:""};return{...n,back0:i.back,ini:i.ini}}const t={};Zc.forEach((i,s)=>{n.at[s]&&(t[i]=n.at[s])});const e=yo(n.nm)||{back:"",ini:""};return{back0:e.back,ini:e.ini,id:n.id,club:n.c,num:n.n,name:n.nm,pos:kp(n.p),pos_detail:n.p,foot:n.f==="L"?"左":"右",age:n.a,born:"",birthplace:"",height:n.h,weight:n.h-106,hg:!1,apps:0,goals:0,min_cur:0,min_old:0,ovr:n.o,pot:n.t,attrs:t,rookie:n.y}}const Se=n=>Bt.clubById.get(n),Ze=n=>Bt.byClub.get(n)||[],er=n=>Bt.byId.get(n),Kr=n=>!Se(n)?.fict,Xp=Object.freeze(Object.defineProperty({__proto__:null,D:Bt,RKEYS:Zc,applyWorld:es,club:Se,isJ1:Kr,packRookie:Gp,player:er,rookie:Wp,roster:Ze,setData:QM},Symbol.toStringTag,{value:"Module"})),ai=.045,cs=1.38,hs=1.13,Jc=1.5;function ZM(n,t){if(!Bt.byClub.has(n))return Bt.clubById.get(n)?.strength??60;const e=Ze(n).map(s=>s.ovr);t&&t.club===n&&e.push(t.ovr),e.sort((s,r)=>r-s);const i=e.slice(0,14);return i.reduce((s,r)=>s+r,0)/i.length}function JM(n,t,e){const i=t-e+dn(n)*Jc;return[kn(n,cs*Math.exp(ai*i)),kn(n,hs*Math.exp(-ai*i))]}const qp={GK:0,CB:.05,SB:.035,DMF:.045,CMF:.075,OMF:.12,WG:.14,SS:.17,CF:.24},$p={GK:.01,CB:.03,SB:.09,DMF:.06,CMF:.11,OMF:.19,WG:.17,SS:.13,CF:.1},Yp=n=>Math.exp(((n.sht+n.off+n.cmp)/3-72)/15),Sc=n=>Math.exp(((n.spa+n.crv+n.off)/3-70)/16),Kf=n=>.08+n.share;function bc(n,t,e,i=null){const s=Ze(t).filter(a=>a.id!==i),r=[];for(let a=0;a<e;a++){const o=Mo(n,s,l=>(qp[l.pos_detail]??.05)*Yp(l.attrs)*Kf(l)),c=n()<.72?Mo(n,s.filter(l=>l!==o),l=>($p[l.pos_detail]??.05)*Sc(l.attrs)*Kf(l)):null;r.push({s:o?.id??null,a:c?.id??null})}return r}function ni(n,t,e,i=1){if(!t)return;const s=n[t]||=[0,0];s[e]+=i}function No(n){const t=new Map(Bt.clubs.map(i=>[i.id,{id:i.id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0,form:[]}]));for(const i of n){if(i.hg==null)continue;const s=t.get(i.h),r=t.get(i.a);s.p++,r.p++,s.gf+=i.hg,s.ga+=i.ag,r.gf+=i.ag,r.ga+=i.hg,i.hg>i.ag?(s.w++,r.l++,s.pts+=3,s.form.push("W"),r.form.push("L")):i.hg<i.ag?(r.w++,s.l++,r.pts+=3,s.form.push("L"),r.form.push("W")):(s.d++,r.d++,s.pts++,r.pts++,s.form.push("D"),r.form.push("D"))}const e=Bt.clubs.map(i=>i.id);return[...t.values()].sort((i,s)=>s.pts-i.pts||s.gf-s.ga-(i.gf-i.ga)||s.gf-i.gf||e.indexOf(i.id)-e.indexOf(s.id)).map((i,s)=>({...i,rank:s+1,gd:i.gf-i.ga,form:i.form.slice(-5)}))}function wc(n,t,e=20){return Object.entries(n).filter(([,i])=>i[t]>0).sort(([i,s],[r,a])=>a[t]-s[t]||a[1-t]-s[1-t]||(i<r?-1:1)).slice(0,e).map(([i,s])=>({id:i,g:s[0],a:s[1]}))}const th=(n,t)=>Math.round(360*1.08**(n-50)*(t<=20?.8:1)/10)*10,jf=n=>n>=1e4?`${(n/1e4).toFixed(n%1e4?1:0)}億円`:`${n.toLocaleString()}万円`;function tS(n,t,e){if(t==="me"){const a=n.me,o=a.season,c=e.find(h=>h.id===a.club).rank,l=jr(o)??6;return o.g+.7*o.a+a.ovr*.12+(21-c)*.08+(l-6.3)*6*Math.min(1,o.apps/34)+o.apps/38*2}const i=er(t),s=n.stats[t]||[0,0],r=e.find(a=>a.id===i.club)?.rank??20;return s[0]+.7*s[1]+i.ovr*.12+(21-r)*.08+i.share*2}function eS(n){const t=No(n.fixtures),e=n.me,i=e.season,s=(_,m=.55)=>_==="me"?i.apps>=20:(er(_)?.share??0)>=m,r=[...Bt.players.map(_=>_.id),"me"],a=new Map(r.map(_=>[_,tS(n,_,t)])),o=_=>_.sort((m,d)=>a.get(d)-a.get(m))[0]??null,c=_=>_==="me"?e.pos:er(_).pos_detail,l=_=>_==="me"?e.age:er(_).age,h=_=>{const m=c(_);return m==="GK"?"GK":["CB","SB"].includes(m)?"DF":["DMF","CMF","OMF"].includes(m)?"MF":"FW"},u=r.filter(_=>s(_)),f=[];for(const[_,m]of[["GK",1],["DF",4],["MF",4],["FW",2]])f.push(...u.filter(d=>h(d)===_).sort((d,y)=>a.get(y)-a.get(d)).slice(0,m));const p={year:n.year,champion:t[0].id,mvp:o(u.filter(_=>_==="me"?i.apps>=25:!0)),scorer:wc({...n.stats},0,1)[0]||null,assist:wc({...n.stats},1,1)[0]||null,best11:f,young:o(r.filter(_=>l(_)<=21&&s(_,.3)&&(_!=="me"||i.apps>=15)))},g=[];t[0].id===e.club&&i.apps>0&&g.push({name:"J1優勝",title:!0}),p.mvp==="me"&&g.push({name:"最優秀選手（MVP）"}),p.scorer?.id==="me"&&g.push({name:`得点王（${p.scorer.g}ゴール）`}),p.assist?.id==="me"&&g.push({name:`アシスト王（${p.assist.a}アシスト）`}),f.includes("me")&&g.push({name:"ベストイレブン"}),p.young==="me"&&g.push({name:"ベストヤングプレーヤー"});for(const _ of g)e.awards.push({year:n.year,..._});return p.mine=g.map(_=>_.name),p}function eh(n,t){const e=n.me,i=n.log.filter(o=>o.rating!=null).slice(-10),s=i.length?i.reduce((o,c)=>o+c.rating,0)/i.length:6,r=e.season.apps+0,a=[];return lr(n,o=>{for(const c of Bt.clubs){if(c.id===e.club)continue;const h=(e.ovr-(c.strength-5+Math.max(0,c.strength-72)*.6))*.45+(s-6.3)*2.5+Math.min(r,20)/20*1.2+(e.wantMove?1.2:0)-(e.age>=32?(e.age-31)*.5:0),u=1/(1+Math.exp(-h))*(t==="winter"?.12:.22)*(e.wantMove?1.8:1);ze(o,u)&&a.push(c.id)}return Ci(o,a).slice(0,3).map(c=>Oo(o,n,c,"transfer"))})}function Oo(n,t,e,i){const s=t.me,r=new Set(Ze(e).map(l=>l.num)),a=[];for(let l=2;l<=50&&a.length<8;l++)!r.has(l)&&!(s.pos!=="GK"&&[1,21,31,41].includes(l))&&a.push(l);const o=i==="loan"?0:mn(n,s.age>=31?1:2,s.age>=31?2:4),c=Math.round(th(s.ovr,s.age)*(i==="loan"?1:1.05+n()*.35)/10)*10;return{club:e,kind:i,years:o,salary:c,nums:a,outlook:ko(e,{...s,trust:40,cond:3}),strength:+Se(e).strength.toFixed(1)}}function nS(n){const t=n.me;return t.season.apps>=6||t.age>24?null:lr(n,e=>{const s=Bt.clubs.filter(r=>r.id!==t.club&&r.strength<Se(t.club).strength).map(r=>r.id).filter(r=>["start","bench"].includes(ko(r,{...t,trust:45,cond:3})));return s.length?Oo(e,n,Fn(e,s),"loan"):null})}function iS(n){const t=eh(n,"winter"),e=nS(n);e&&n.pending.push({type:"loan",offers:[e]}),t.length&&n.pending.push({type:"transfer",window:"winter",offers:t}),(e||t.length)&&Qt(n,e?"クラブから期限付き移籍を打診されました":`${t.length}つのクラブから移籍のオファーが届きました`)}function sS(n){const t=n.me,e=No(n.fixtures),i=e.slice(0,2).map(a=>a.id);if(t.history.push({year:n.year,club:t.club,num:t.num,age:t.age,ovr:t.ovr,apps:t.season.apps,starts:t.season.starts,g:t.season.g,a:t.season.a,avg:jr(t.season),capps:t.cup.apps,cg:t.cup.g,rank:e.find(a=>a.id===t.club).rank,awards:n.lastAwards?.mine||[]}),t.peak=Math.max(t.peak||0,t.ovr),t.loan&&(Qt(n,`期限付き移籍を終えて、${Se(t.loan.from).short}に戻りました`),t.club=t.loan.from,t.num=t.loan.num,t.loan=null,t.trust=45),t.age++,lr(n,a=>{const o=(c,l,h)=>{for(const u of c)t.attrs[u]!=null&&(t.attrs[u]=Math.max(20,t.attrs[u]-mn(a,l,h)))};t.age>=31&&t.age<33&&o(["spd","acc"],1,2),t.age>=33&&t.age<35&&(o(["spd","acc","sta"],3,6),o(["jmp","phy"],1,3)),t.age>=35&&(o(["spd","acc","sta"],5,8),o(["jmp","phy"],2,4),o(Object.keys(t.attrs).filter(c=>!["spd","acc","sta","jmp","phy"].includes(c)),0,2)),cS(n,a)}),t.ovr=Uo(t.attrs,t.pos),n.seeds=i,n.year++,t.contract.years--,n.pending=[],t.age>=40){n.pending.push({type:"retire",forced:!0}),n.phase="offseason";return}t.age>=33&&(t.ovr<=(t.peak||t.ovr)-4||t.ovr<64)&&n.pending.push({type:"retire",forced:!1});const s=eh(n,"summer");if(t.contract.years<=0){const a=t.trust>=40||t.ovr>=Se(t.club).strength-3;a?n.pending.push({type:"renew",years:t.age>=31?1:3,salary:Math.round(th(t.ovr,t.age)/10)*10}):(s.length||s.push(...lr(n,o=>{const c=[...Bt.clubs].sort((l,h)=>l.strength-h.strength).slice(0,8).map(l=>l.id).filter(l=>l!==t.club);return[Oo(o,n,Fn(o,c),"transfer")]})),Qt(n,`${Se(t.club).short}との契約が満了。契約は更新されませんでした`)),s.length&&n.pending.push({type:"transfer",window:"summer",offers:s,must:!a})}else s.length&&n.pending.push({type:"transfer",window:"summer",offers:s});if((jr(t.season)??0)>=6.7&&t.season.apps>=20&&t.num>11){const a=new Set(Ze(t.club).map(l=>l.num)),c=({GK:[1],CB:[3,4,5,2],SB:[2,5,3,6],DMF:[6,8,7,5],CMF:[8,7,6,10],OMF:[10,7,8,11],WG:[7,11,10,9],CF:[9,11,10,7]}[t.pos]||[10,7]).filter(l=>!a.has(l)&&l<t.num);c.length&&n.pending.push({type:"number",nums:c})}t.wantMove=!1,n.phase="offseason",Qt(n,`オフシーズン。${t.age}歳になりました（${n.year%100}/${(n.year+1)%100}シーズンへ）`)}function rS(n,t,e){const i=n.pending[t],s=n.me;if(i){if(n.pending.splice(t,1),i.type==="retire"){if(e||i.forced)return jp(n);Qt(n,"現役を続けることにしました");return}if(i.type==="renew"){if(e)s.contract={years:i.years,salary:i.salary},Qt(n,`${Se(s.club).short}と契約を更新しました（${i.years}年・${jf(i.salary)}）`);else{s.contract.years=0;const r=eh(n,"summer");r.length||r.push(...lr(n,a=>[Oo(a,n,Fn(a,Bt.clubs.filter(o=>o.id!==s.club)).id,"transfer")])),n.pending.unshift({type:"transfer",window:"summer",offers:r,must:!0})}return}if(i.type==="number"){e&&(Qt(n,`背番号を${s.num}から${e}に変えました`),s.num=e);return}if(i.type==="transfer"||i.type==="loan"){if(e==null){if(i.must){n.pending.unshift(i);return}Qt(n,i.type==="loan"?"期限付き移籍の打診を断りました":"オファーを断り、残ることにしました");return}const r=i.offers[e.i];i.type==="loan"?(s.loan={from:s.club,num:s.num},Qt(n,`${Se(r.club).name}へ期限付き移籍しました（シーズン終了まで）`)):(s.contract={years:r.years,salary:r.salary},Qt(n,`${Se(r.club).name}へ移籍しました（${r.years}年・${jf(r.salary)}）`)),s.club=r.club,s.num=e.num??r.nums[0],s.trust=35,s.wantMove=!1,n.pending=n.pending.filter(a=>a.type!=="number"&&a.type!=="transfer"&&a.type!=="renew")}}}function aS(n){if(n.pending.length||n.phase!=="offseason")return!1;const t=n.me;return t.trust=Math.round(t.trust*.6+20),t.cond=3,t.inj=0,t.susp=0,t.suspC=0,t.seasonStartOvr=t.ovr,sh(n,n.seeds||[]),Qt(n,`${n.year%100}/${(n.year+1)%100}シーズンがはじまります`),!0}function Kp(n){const t=n.career,e=jr(t)??6,i=n.awards.reduce((a,o)=>a+(o.title?o.name.startsWith("J1")?30:15:o.name.startsWith("最優秀")?30:o.name.startsWith("得点王")?18:o.name.startsWith("アシスト王")?12:o.name.startsWith("ベストイレブン")?10:o.name.startsWith("ベストヤング")?8:o.name.startsWith("月間")?3:0),0),s=Math.round(t.apps*.6+t.g*2.5+t.a*1.8+Math.max(0,e-6.2)*Math.min(t.apps,300)*.5+i+Math.max(0,(n.peak||n.ovr)-70)*4),r=s>=700?"S":s>=450?"A":s>=260?"B":s>=120?"C":"D";return{pts:s,grade:r}}function jp(n){const t=n.me,e=Kp(t);n.hall={name:_0(t),pos:t.pos,age:t.age,clubs:[...new Set(t.history.map(i=>i.club))],career:t.career,awards:t.awards,peak:t.peak||t.ovr,seasons:t.history.length,...e,at:Date.now(),look:t.look},n.phase="retired",n.pending=[],Qt(n,`${t.age}歳で現役を引退しました。レジェンド度 ${e.grade}`)}const oS=["佐藤","鈴木","高橋","田中","伊藤","渡辺","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上","木村","林","斎藤","清水","山崎","森","池田","橋本","阿部","石川","山下","中島","石井","小川","前田","岡田","長谷川","藤田","後藤","近藤","村上","遠藤","青木","坂本"],lS=["大輝","颯太","蓮","陸","湊","悠真","大和","陽翔","海斗","翔太","拓海","健太","優斗","亮","駿","輝","隼人","涼介","直樹","航","光","樹","慎也","和也","晴","凌","奏太","大翔","悠斗","蒼","瑛太","遼","圭","匠","琉生","快","迅","凪","旭","泰成"],Vl={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},Gl={GK:3,CB:5,SB:4,CM:6,AM:4,WG:3,CF:3},Qf={GK:1,CB:2.5,SB:2,CM:2.5,AM:1.2,WG:1.3,CF:1.5};function cS(n,t){const e=n.world||(n.world={p:{},add:[]}),i=o=>e.p[o.id]||={};e.add=e.add.filter(o=>!e.p[o.id]?.x||(delete e.p[o.id],!1));for(const o in e.p)e.p[o].x&&(e.p[o]={x:1});if(!e.size){e.size={};for(const o of Bt.base)e.size[o.club]=(e.size[o.club]||0)+1}for(const o of Bt.players){const c=i(o),l=o.age+1;let h=o.ovr,u=o.pot;l<=23?(h+=Math.round((u-h)*.3+dn(t)*1.2),u+=o.share>=.5?1:o.share<.15?-1:0,t()<.04&&(u+=4)):l<=28?h+=Math.round(Math.max(0,u-h)*.4+dn(t)*.9):l<=30?h+=Math.round(dn(t)*.8):l<=32?h-=Math.round(1+Math.abs(dn(t))*.8):h-=mn(t,1,3),c.a=l,c.o=jt(h,40,88),c.t=jt(Math.max(u,c.o),c.o,94)}for(const o of Bt.players){const c=i(o),l=c.a,h=c.o,u=l>=37?.85:l>=35?.45:l>=33?.15+(h<66?.25:0):l>=28&&h<56?.35:0;ze(t,u)&&(c.x=1)}const s=Bt.players.filter(o=>!i(o).x&&i(o).a<=28&&i(o).o>=78&&ze(t,.04+(i(o).o-78)*.03));for(const o of s)i(o).x=1,Qt(n,`${o.name}（${Se(o.club).short}）が海外のクラブへ移籍`);es(e);const r=(o,c)=>Ze(o).filter(l=>Vl[l.pos_detail]===c).length;for(const o of Bt.clubs){const c=Ci(t,Ze(o.id).filter(l=>l.share<.5||t()<.08)).slice(0,mn(t,2,4));for(const l of c){const h=Vl[l.pos_detail],u=Mo(t,Bt.clubs.filter(g=>g.id!==o.id),g=>Math.max(.2,Gl[h]+1-r(g.id,h))*(l.ovr>=74?Math.exp((g.strength-72)/3):1));if(!u)continue;const f=new Set(Ze(u.id).map(g=>g.num));let p=l.num;for(;f.has(p);)p=mn(t,13,49);Object.assign(i(l),{c:u.id,n:p})}}es(e);let a=e.add.length;for(const o of Bt.clubs){const c=Object.entries(Gl).flatMap(([l,h])=>Array(Math.max(0,h-r(o.id,l))).fill(l));for(;Ze(o.id).length+c.length<Math.max(30,e.size[o.id]);)c.push(Fn(t,["CB","CM","AM","WG","CF","SB","GK"]));for(const l of c){const h={GK:"GK",CB:"CB",SB:"SB",CM:Fn(t,["DMF","CMF"]),AM:Fn(t,["OMF","SS"]),WG:"WG",CF:"CF"}[l],u=t()<.6?18:22,f=jt(Math.round((u===18?54:60)+dn(t)*3),46,68),p=Math.round((h==="GK"?186:h==="CB"?183:176)+dn(t)*4),g=Bp(h==="SS"?"OMF":h,f,p),_={};for(const v in g)_[v]=jt(g[v]+Math.round(dn(t)*2),10,95);const m=new Set(Ze(o.id).map(v=>v.num));let d=mn(t,24,49);for(;m.has(d);)d=mn(t,13,60);const y=`n-${++a}`;e.add.push(Gp({id:y,club:o.id,num:d,name:`${Fn(t,oS)} ${Fn(t,lS)}`,pos_detail:h,foot:t()<.25?"左":"右",age:u,height:p,ovr:Uo(_,h==="SS"?"OMF":h),pot:jt(f+mn(t,6,20),f,92),attrs:_,rookie:n.year+1})),Ze(o.id).push({pos_detail:h,num:d})}}es(e);for(const o of Bt.clubs)for(const c of Object.keys(Gl))Ze(o.id).filter(h=>Vl[h.pos_detail]===c).sort((h,u)=>u.ovr-h.ovr).forEach((h,u)=>{const f=u<Qf[c]?.85-u*.05:u<Qf[c]+1.5?.45:.12;i(h).s=+(.5*f+.5*Math.min(h.share,.9)).toFixed(2)});es(e)}const nh=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,na=n=>{const[t,e,i]=n.split("-").map(Number);return new Date(t,e-1,i)},nr=(n,t)=>{const e=na(n);return e.setDate(e.getDate()+t),nh(e)},hS=["日","月","火","水","木","金","土"],Vb=n=>{const t=na(n);return`${t.getMonth()+1}月${t.getDate()}日（${hS[t.getDay()]}）`},Gb=n=>{const t=na(n);return`${t.getFullYear()}.${String(t.getMonth()+1).padStart(2,"0")}.${String(t.getDate()).padStart(2,"0")}`};function Zf(n,t,e){const i=new Date(n,t-1,e);for(;i.getDay()!==6;)i.setDate(i.getDate()+1);return nh(i)}function uS(n,t,e){const i=Ci(e,n),s=i.length,r=[];for(let h=0;h<s-1;h++){const u=[];for(let f=0;f<s/2;f++){const p=i[f],g=i[s-1-f];u.push(f===0?h%2?[g,p]:[p,g]:f%2?[g,p]:[p,g])}r.push(u),i.splice(1,0,i.pop())}const a=Ci(e,r.map((h,u)=>u)),o=Zf(t,8,3),c=Zf(t+1,2,3),l=[];return a.forEach((h,u)=>r[h].forEach(([f,p])=>l.push({r:u+1,date:nr(o,7*u),h:f,a:p}))),a.forEach((h,u)=>r[h].forEach(([f,p])=>l.push({r:u+20,date:nr(c,7*u),h:p,a:f}))),l}const Jf={levain:{name:"ルヴァンカップ"},emperor:{name:"天皇杯"}},un=(n,t,e,i)=>{const s=new Date(n,t-1,1);for(;s.getDay()!==e;)s.setDate(s.getDate()+1);return s.setDate(s.getDate()+7*(i-1)),nh(s)},fn=3;function fS(n,t,e){const i=Bt.clubs.map(o=>o.id),s=[...Bt.cup].sort((o,c)=>c.strength-o.strength).map(o=>o.id),r={name:Jf.levain.name,seeds:e,stages:[{name:"1回戦",dates:[un(t,9,fn,2)]},{name:"2回戦",dates:[un(t,9,fn,4)]},{name:"3回戦",dates:[un(t,10,fn,2)]},{name:"準々決勝",dates:[un(t,11,fn,1),un(t,11,fn,2)],prime:!0},{name:"準決勝",dates:[un(t+1,3,fn,1),un(t+1,3,fn,3)],prime:!0},{name:"決勝",dates:[un(t+1,5,fn,1)],final:!0,venue:"国立競技場"}]};r.stages[0].ties=Ec(n,[...i.filter(o=>!e.includes(o)),...s.slice(0,30)],r.stages[0]);const a={name:Jf.emperor.name,stages:[{name:"2回戦",dates:[un(t,8,fn,4)]},{name:"3回戦",dates:[un(t,9,fn,3)]},{name:"ラウンド16",dates:[un(t,12,fn,2)]},{name:"準々決勝",dates:[un(t,12,fn,4)]},{name:"準決勝",dates:[`${t}-12-27`]},{name:"決勝",dates:[`${t+1}-01-01`],final:!0,venue:"国立競技場"}]};return a.stages[0].ties=Ec(n,[...i,...s.slice(0,44)],a.stages[0]),{levain:r,emperor:a}}function Ec(n,t,e){const i=Ci(n,t.filter(Kr)),s=Ci(n,t.filter(o=>!Kr(o))),r=[];for(;i.length&&s.length;)r.push([s.pop(),i.pop()]);const a=Ci(n,[...i,...s]);for(;a.length>1;)r.push([a.pop(),a.pop()]);return r.map(([o,c])=>({a:o,b:c,w:null,legs:e.dates.map((l,h)=>({h:h%2?c:o,a:h%2?o:c,date:l,hg:null,ag:null}))}))}const $s=(n,t)=>Kr(n)?t(n):Se(n).strength;function dS(n,t,e,i){const s=$s(t.h,i)-$s(t.a,i)+dn(n)*Jc,r=e.final?(cs+hs)/2:cs,a=e.final?(cs+hs)/2:hs;t.hg=kn(n,r*Math.exp(ai*s)),t.ag=kn(n,a*Math.exp(-ai*s))}function Qp(n,t,e,i){if(t.w||t.legs.some(o=>o.hg==null))return;const s=o=>t.legs.reduce((c,l)=>c+(l.h===o?l.hg:l.a===o?l.ag:0),0);let r=s(t.a),a=s(t.b);if(r===a){const o=t.legs[t.legs.length-1],c=$s(o.h,i)-$s(o.a,i),l=kn(n,.36*Math.exp(ai*c)),h=kn(n,.3*Math.exp(-ai*c));if(t.et=[l,h],o.hg+=l,o.ag+=h,r=s(t.a),a=s(t.b),r===a){const u=.5+Math.max(-.1,Math.min(.1,($s(t.a,i)-$s(t.b,i))*.008)),f=n()<u;t.pk=f?[5,4]:[4,5],t.w=f?t.a:t.b;return}}t.w=r>a?t.a:t.b}function Zp(n,t){for(let e=0;e<t.stages.length-1;e++){const i=t.stages[e],s=t.stages[e+1];if(!i.ties||s.ties||i.ties.some(a=>!a.w))continue;const r=i.ties.map(a=>a.w);s.prime&&t.seeds&&e===2&&r.push(...t.seeds),s.ties=Ec(n,r,s)}}const td={GK:{fwd:8,key:.03,drb:.05,sht:0,tkl:.3,air:.5,foul:.1},CB:{fwd:16,key:.08,drb:.3,sht:.5,tkl:1.8,air:2.2,foul:1},SB:{fwd:14,key:.45,drb:1.2,sht:.4,tkl:1.6,air:.8,foul:.9},DMF:{fwd:20,key:.3,drb:.5,sht:.6,tkl:1.9,air:1.1,foul:1.2},CMF:{fwd:22,key:.55,drb:.9,sht:1,tkl:1.3,air:.6,foul:.9},OMF:{fwd:16,key:.85,drb:2,sht:1.7,tkl:.7,air:.4,foul:.7},WG:{fwd:10,key:.8,drb:2.8,sht:1.9,tkl:.6,air:.4,foul:.6},SS:{fwd:10,key:.75,drb:2,sht:2.2,tkl:.4,air:.7,foul:.7},CF:{fwd:7,key:.45,drb:1.2,sht:2.5,tkl:.3,air:2,foul:1}},Qa=(n,t=68,e=.005)=>jt(1+(n-t)*e,.6,1.4),Bs=(n,t,e)=>{let i=0;for(let s=0;s<t;s++)n()<e&&i++;return i},pS={goal:1,winner:.3,assist:.6,key:.2,fwdOk:.03,fwdNg:-.05,drbOk:.15,drbNg:-.1,onT:.1,offT:-.05,bigMiss:-.3,tkl:.15,air:.05,foul:-.1,yellow:-.3,red:-1.5,error:-.6,save:.25,bigSave:.5,conceded:-.3,avoidable:-.6,cleanGK:.5,cleanDF:.3,win:.2,loss:-.2},mS={goal:"ゴール",winner:"決勝点",assist:"アシスト",key:"決定機を作るパス",fwdOk:"前へのパス成功",fwdNg:"前へのパス失敗",drbOk:"ドリブル突破",drbNg:"ドリブルでロスト",onT:"枠内シュート",offT:"枠外シュート",bigMiss:"決定機を外す",tkl:"タックル・インターセプト",air:"空中戦の勝利",foul:"ファウル",yellow:"警告",red:"退場",error:"失点に直結するミス",save:"セーブ",bigSave:"決定的なセーブ",conceded:"失点",avoidable:"防げた失点",cleanGK:"無失点（GK）",cleanDF:"無失点（DF）",win:"チームの勝ち",loss:"チームの負け"};function gS(n,{me:t,fx:e,myStr:i,oppStr:s,role:r,trust:a,neutral:o=!1}){const c=e.h===t.club,l=c?e.a:e.h;let h=null,u=null;r==="start"?(h=0,u=90,t.pos!=="GK"&&ze(n,t.pos==="CB"?.1:.3)&&(u=mn(n,60,84))):r==="bench"&&ze(n,t.pos==="GK"?.03:jt(.45+(a-40)*.006,.3,.8))&&(h=t.pos==="GK"?mn(n,30,80):mn(n,56,82),u=90);const f=h==null?0:u-h,p=f/90*jt(t.ovr-i,0,16)*.55,g=(c?i+p-s:s-i-p)+dn(n)*Jc,_=o?(cs+hs)/2:cs,m=o?(cs+hs)/2:hs;let d=kn(n,_*Math.exp(ai*g)),y=kn(n,m*Math.exp(-ai*g));const v=c?d:y;let S=c?y:d;const A=f/90,M=t.attrs,T=td[t.pos]||td.CMF,C={},x=(Q,tt=1)=>{tt>0&&(C[Q]=(C[Q]||0)+tt)};let b=0;if(t.pos==="GK"&&f>0){const Q=(M.gkr+M.gkc+M.gkp)/3;for(let tt=0;tt<S;tt++)ze(n,jt((Q-74)*.01,0,.22)*A)&&b++}b&&(S-=b,c?y=S:d=S);const U=Q=>Array.from({length:Q},()=>mn(n,1,90)).sort((tt,xt)=>tt-xt),F=Q=>h!=null&&Q>h&&Q<=u,D=(qp[t.pos]??.05)*Yp(M)*Qa(t.cond*10+35,65,.004),E=($p[t.pos]??.05)*Sc(M)/.72,P=[],N=U(v),k=U(S),W=bc(n,t.club,v,"me"),G=bc(n,l,S);N.forEach((Q,tt)=>{let xt=W[tt].s,yt=W[tt].a;F(Q)&&ze(n,jt(D,0,.6))?(xt="me",yt==="me"&&(yt=null)):F(Q)&&yt&&ze(n,jt(E,0,.45))&&(yt="me"),P.push({m:Q,side:"my",s:xt,a:yt})}),k.forEach((Q,tt)=>P.push({m:Q,side:"opp",s:G[tt].s,a:G[tt].a})),P.sort((Q,tt)=>Q.m-tt.m);const X=P.filter(Q=>Q.s==="me").length,$=P.filter(Q=>Q.a==="me").length,rt=v>S,z=P.filter(Q=>Q.side==="my");if(rt&&z[S]?.s==="me"&&x("winner"),f>0){x("goal",X),x("assist",$);const Q=(_t,bt)=>kn(n,T[_t]*A*bt),tt=Q("fwd",1),xt=jt(.6+(M.spa-70)*.005+(M.lpa-70)*.002,.45,.85),yt=Bs(n,tt,xt);x("fwdOk",yt),x("fwdNg",tt-yt),x("key",Math.max(0,Q("key",Sc(M))-$));const gt=Q("drb",1),Dt=Bs(n,gt,jt(.42+(M.drb-70)*.006+(M.acc-70)*.002,.2,.75));x("drbOk",Dt),x("drbNg",gt-Dt);const V=t.pos==="GK"?0:Q("sht",Qa(M.sht,65,.005)),Jt=Bs(n,V,jt(.33+(M.sht-70)*.004,.15,.55));if(x("onT",Jt+X),x("offT",V-Jt),x("bigMiss",Bs(n,V,jt(.13-(M.cmp-65)*.003,.04,.22))),x("tkl",Q("tkl",Qa((M.tkl+M.def)/2))),x("air",Q("air",Qa((M.hed+M.jmp)/2))),x("foul",Q("foul",1)),ze(n,.11*A)&&x("yellow"),ze(n,.004*A)&&x("red"),S>0&&ze(n,(t.pos==="GK"?.06:["CB","DMF"].includes(t.pos)?.04:.015)*A)&&x("error"),t.pos==="GK"){const _t=(M.gkr+M.gkc+M.gkp)/3,bt=kn(n,2.2*Math.exp(-ai*g)*A);x("save",bt+b),x("bigSave",b+Bs(n,bt,jt(.1+(_t-70)*.004,.03,.25))),x("conceded",S),x("avoidable",Bs(n,S,jt(.16-(_t-65)*.004,.04,.3)))}S===0&&f>=60&&(t.pos==="GK"?x("cleanGK"):["CB","SB"].includes(t.pos)&&x("cleanDF")),rt?x("win"):v<S&&x("loss")}const j=Object.entries(C).map(([Q,tt])=>({k:Q,label:mS[Q],n:tt,v:+(pS[Q]*tt).toFixed(2)})).sort((Q,tt)=>Math.abs(tt.v)-Math.abs(Q.v)),J=f>=15?Math.round(jt(6+j.reduce((Q,tt)=>Q+tt.v,0),3,10)*10)/10:null;return{r:e.r,date:e.date,opp:l,home:c,hg:d,ag:y,myG:v,opG:S,role:r,on:h,off:u,min:f,rating:J,g:X,a:$,goals:P,breakdown:j,yellow:C.yellow||0,red:C.red||0}}const Fo=1,_S=["","絶不調","不調","ふつう","好調","絶好調"],vS={start:"先発",bench:"ベンチ",out:"メンバー外",inj:"けがで欠場",susp:"出場停止"},Ys={j1:"J1",levain:"ルヴァンカップ",emperor:"天皇杯"};function Di(n,t){const e=HM(n.rng),i=t(e);return n.rng=e.state(),i}const lr=Di,Tc={hs:{age:18,base:52,name:"高卒"},univ:{age:22,base:60,name:"大卒"}},Jp=10,t0=4,e0=3,xS=n=>Jp-(n==="B"?e0:0),yS=n=>n==="L"?"左足":n==="B"?"両足":"右足";function MS(n,t=Date.now()>>>0){es(null);const e=Tc[n.origin]||Tc.hs,i=Bp(n.pos,e.base,n.height);for(const[a,o]of Object.entries(n.bonus||{}))i[a]=jt(i[a]+jt(o,0,t0),1,99);const s={last:n.last,first:n.first,back:n.back,pos:n.pos,foot:n.foot,height:n.height,origin:n.origin,age:e.age,look:n.look,attrs:i,ovr:Uo(i,n.pos),ovr0:0,club:null,num:null,trust:30,cond:3,gp:0,gpTotal:0,inj:0,susp:0,suspC:0,yellows:0,awards:[],history:[],skills:[],season:zr(),cup:zr(),career:zr()};s.ovr0=s.ovr;const r={v:Fo,rng:t>>>0,year:2026,phase:"offers",round:1,me:s,profile:structuredClone(n),offers:[],pending:[],world:null,fixtures:[],stats:{},log:[],news:[],week:null,createdAt:Date.now()};return r.offers=Di(r,a=>n0(a,s)),r}const zr=()=>({apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0});function n0(n,t){const e=[...Bt.clubs].sort((o,c)=>c.strength-o.strength),i=o=>{const{rank:c,slots:l}=ih(o.id,{...t,club:o.id,trust:30,cond:3},null);return Math.exp(-Math.max(0,c-l)/2.5)},s=[],r=e.slice(7);for(;s.length<2;){const o=Mo(n,r.filter(c=>!s.includes(c)),i);s.push(o)}const a=Ci(n,e.slice(0,6))[0];return[...s,a].map(o=>i0(n,o.id,t)).sort((o,c)=>o.strength-c.strength)}const SS=(n,t)=>i0(null,t,n.me);function i0(n,t,e){const i=new Set(Ze(t).map(a=>a.num)),s=[];for(let a=2;a<=50;a++)!i.has(a)&&!(e.pos!=="GK"&&[1,21,31,41].includes(a))&&s.push(a);const r=s.filter(a=>a<=40).slice(0,8);return{club:t,strength:+Se(t).strength.toFixed(1),nums:r.length?r:s.slice(0,8),outlook:ko(t,{...e,trust:30,cond:3})}}function ko(n,t){const{rank:e,slots:i,bench:s}=ih(n,t,null);return e<i?"start":e<i+s?"bench":e<i+s+2?"squad":"hard"}const bS={start:"先発を争える",bench:"ベンチ入りを狙える",squad:"まずはメンバー入りから",hard:"出場はかなり難しい"},ed={"4-4-2":{GK:1,CB:2,SB:2,CM:2,AM:0,WG:2,CF:2},"4-2-3-1":{GK:1,CB:2,SB:2,CM:2,AM:1,WG:2,CF:1},"4-3-3":{GK:1,CB:2,SB:2,CM:3,AM:0,WG:2,CF:1},"3-4-2-1":{GK:1,CB:3,SB:2,CM:2,AM:2,WG:0,CF:1}},s0={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},wS={GK:[["GK",0]],CB:[["CB",0]],SB:[["SB",0],["WG",-3]],DMF:[["CM",1.5],["CB",-1.5]],CMF:[["CM",0],["AM",-2]],OMF:[["AM",0],["CM",-2],["WG",-2]],WG:[["WG",0],["AM",-1],["SB",-3]],SS:[["AM",0],["CF",-1]],CF:[["CF",0],["AM",-2]]},ES=(n,t)=>t==="CM"?3:n>=2?2:1;function TS(n,t){const e=ed[Se(n).formation]||ed["4-4-2"],i=wS[t].filter(([s])=>e[s]>0).map(([s,r])=>({g:s,pen:r,slots:e[s]}));return i.length?i:[{g:s0[t],pen:0,slots:1}]}const nd=(n,t,e)=>n+.3*(t-50)+(e-3)*1.5;function ih(n,t,e,i=0){const s=()=>e?dn(e)*1.2:0,r=nd(t.ovr,t.trust,t.cond);let a=null;for(const{g:o,pen:c,slots:l}of TS(n,t.pos)){const h=Ze(n).filter(m=>s0[m.pos_detail]===o&&!(e&&e()<.06)).map(m=>nd(m.ovr,35+45*m.share,3)-(m.share>=.55?i:0)+s()),u=r+c+s(),f=h.filter(m=>m>u).length,p=ES(l,o),g=f<l?0:f<l+p?1:2,_={rank:f,slots:l,bench:p,g:o,key:g};(!a||g<a.key||g===a.key&&f-l<a.rank-a.slots)&&(a=_)}return a}function AS(n){if(n.phase!=="trained")return n.week.cur?.role;const t=n.me,e=n.week.cur;return Di(n,i=>{if(t.inj>0){e.role="inj";return}if(e.comp==="j1"&&t.susp>0){e.role="susp",t.susp--;return}if(e.comp!=="j1"&&t.suspC>0){e.role="susp",t.suspC--;return}const s=e.comp==="j1"?0:e.si<=(e.comp==="levain"?2:1)?4:1,{rank:r,slots:a,bench:o,g:c}=ih(t.club,t,i,s);e.role=r<a?"start":r<a+o?"bench":"out",e.rank=r+1,e.slots=a,e.group=c}),n.phase="announced",e.role==="start"&&!t.career.starts&&Qt(n,"はじめての先発に選ばれました"),e.role}function LS(n,t,e){const i=n.me;i.club=t,i.num=e,i.trust=30,i.contract={years:3,salary:th(i.ovr,i.age)},sh(n,[...Bt.clubs].sort((s,r)=>r.strength-s.strength).slice(0,2).map(s=>s.id)),n.offers=[],delete n.profile,Qt(n,`${Se(t).name}に入団しました。背番号は${e}`)}const RS=n=>{const t=na(n).getDay();return nr(n,-((t+6)%7))};function sh(n,t){Di(n,s=>{n.fixtures=uS(Bt.clubs.map(r=>r.id),n.year,s).map(r=>({...r,hg:null,ag:null})),n.cups=fS(s,n.year,t)});const e=[];for(let s=1;s<=38;s++)e.push({comp:"j1",r:s,date:n.fixtures.find(r=>r.r===s).date});for(const s of["levain","emperor"])n.cups[s].stages.forEach((r,a)=>r.dates.forEach((o,c)=>e.push({comp:s,si:a,li:c,date:o})));e.sort((s,r)=>s.date<r.date?-1:s.date>r.date||s.comp==="j1"?1:-1);const i=new Map;for(const s of e){const r=RS(s.date);i.has(r)||i.set(r,{mon:r,items:[]}),i.get(r).items.push(s)}n.weeks=[...i.values()].sort((s,r)=>s.mon<r.mon?-1:1),n.wk=0,n.round=1,n.stats={},n.mstats={},n.mrat=[],n.log=[],Object.assign(n.me,{season:zr(),cup:zr(),yellows:0}),n.phase="week",r0(n)}const cr=n=>n.comp==="j1"?`j1:${n.r}`:`${n.comp}:${n.si}:${n.li}`;function r0(n){const t=n.weeks[n.wk],e=t.items.find(i=>i.comp==="j1");e&&(n.round=e.r),n.week={mon:t.mon,train:null,cur:null,results:[],done:[]}}function a0(n,t){const e=n.me.club;if(t.comp==="j1"){const a=n.fixtures.find(o=>o.r===t.r&&(o.h===e||o.a===e));return a?{comp:"j1",r:t.r,date:a.date,h:a.h,a:a.a,key:cr(t),role:null}:null}const i=n.cups[t.comp].stages[t.si],s=(i.ties||[]).find(a=>a.a===e||a.b===e);if(!s)return null;const r=s.legs[t.li];return{comp:t.comp,si:t.si,li:t.li,date:r.date,h:r.h,a:r.a,key:cr(t),role:null,stage:i.name,legs:s.legs.length}}const o0=(n,t)=>t.comp==="j1"?n.fixtures.find(e=>e.r===t.r&&e.h===t.h):n.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a).legs[t.li],l0=(n,t)=>t.comp==="j1"?null:n.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a),c0=n=>n.comp==="j1"?`J1 第${n.r}節`:`${Ys[n.comp]} ${n.stage}${n.legs>1?`（第${n.li+1}戦）`:""}`,h0=n=>t=>ZM(t,n.me);function u0(n,t,e,i){const s=n.me.club,r=h0(n);if(e.comp==="j1"){for(const c of n.fixtures)if(!(c.r!==e.r||c.hg!=null||i&&(c.h===s||c.a===s))){[c.hg,c.ag]=JM(t,r(c.h),r(c.a));for(const[l,h]of[[c.h,c.hg],[c.a,c.ag]])for(const u of bc(t,l,h))ni(n.stats,u.s,0),ni(n.stats,u.a,1),ni(n.mstats,u.s,0),ni(n.mstats,u.a,1)}return}const a=n.cups[e.comp],o=a.stages[e.si];for(const c of o.ties||[]){const l=c.legs[e.li];l.hg==null&&!(i&&(c.a===s||c.b===s))&&dS(t,l,o,r)}if(e.li===o.dates.length-1)for(const c of o.ties||[])Qp(t,c,o,r);Zp(t,a)}function CS(n,t){for(const e of n.weeks[n.wk].items){if(n.week.done.includes(cr(e)))continue;const i=a0(n,e);if(i)return i;u0(n,t,e,!1),n.week.done.push(cr(e))}return null}function rh(n){const t=Di(n,e=>CS(n,e));n.week.cur=t,n.phase=t?"trained":"done"}function f0(n){if(!n.week)return`${n.year}-07-20`;const t=n.week.cur;return n.phase==="week"?nr(n.week.mon,1):n.phase==="trained"&&t?nr(t.date,na(t.date).getDay()===3?0:-1):(n.phase==="announced"||n.phase==="played")&&t?t.date:nr(n.week.mon,6)}const wo={shoot:{name:"シュート練習",keys:["sht","cmp","pow"]},pass:{name:"パス回し",keys:["spa","ctl","off"]},trap:{name:"トラップ",keys:["ctl","drb","cmp"]},duel:{name:"1対1",keys:["drb","acc","tkl"]},defense:{name:"守備の確認",keys:["def","tkl","hed"]},physical:{name:"フィジカル",keys:["spd","sta","phy"]},gk:{name:"セービング",keys:["gkr","gkc","gkp"]},pk:{name:"PK ストップ",keys:["gkr","gkc","gkp"]}},d0=["gk","pk","pass","physical"],PS=n=>Object.keys(wo).filter(t=>n==="GK"?d0.includes(t):!["gk","pk"].includes(t));function IS(n,t,e=null){if(n.phase!=="week")return n.week.train;const i=n.me;let s;if(i.inj>0)s={menu:"rehab",name:"リハビリ",score:null,gp:2,trust:0,cond:0};else{const r=wo[t]||wo.pass;s=Di(n,a=>{const o=r.keys.reduce((g,_)=>g+i.attrs[_],0)/r.keys.length,c=Math.round(jt(50+(o-i.ovr)*1.2+(i.cond-3)*6+dn(a)*14,5,100)),l=Number.isFinite(e?.score)?Math.round(jt(e.score,0,100)):c,h=Math.round((6+6*l/100)*zp(i.age)),u=jt(Math.round((l-40)/15),-2,4);let f=0;l>=75&&ze(a,.5)?f=1:l<30&&ze(a,.4)&&(f=-1);const p=ze(a,.003)?Fn(a,[1,1,2]):0;return{menu:t,name:r.name,score:l,gp:h,trust:u,cond:f,inj:p,...e?{played:!0,summary:e.summary||"",stats:e.stats||{}}:{}}}),s.inj&&(i.inj=s.inj,Qt(n,`練習中にけが。全治${s.inj}週間`))}return i.gp+=s.gp,i.gpTotal+=s.gp,i.trust=jt(i.trust+s.trust,0,100),i.cond=jt(i.cond+s.cond,1,5),n.week.train=s,rh(n),s}function DS(n,t=null){if(n.phase!=="announced")return n.week.results[n.week.results.length-1];const e=n.me,i=n.week.cur,s=n.weeks[n.wk].items.find(l=>cr(l)===i.key),r=Di(n,l=>{u0(n,l,s,!0);const h=o0(n,i),u=h0(n),f=h.h===e.club?h.a:h.h,p=i.comp==="j1"?null:n.cups[i.comp].stages[i.si],g=t&&!t.noEntry?{...t,r:i.r??0,date:i.date}:gS(l,{me:e,fx:{r:i.r??0,date:i.date,h:h.h,a:h.a},myStr:u(e.club),oppStr:Kr(f)?u(f):Se(f).strength,role:["inj","susp"].includes(i.role)||t?.noEntry?"out":i.role,trust:e.trust,neutral:!!p?.final});if(g.role=i.role,g.comp=i.comp,g.label=c0(i),g.r=i.r??null,g.stage=i.stage??null,g.li=i.li??0,g.hid=h.h,g.aid=h.a,h.hg=g.hg,h.ag=g.ag,i.comp==="j1")for(const _ of g.goals)ni(n.stats,_.s,0),ni(n.stats,_.a,1),ni(n.mstats,_.s,0),ni(n.mstats,_.a,1);else{if(s.li===p.dates.length-1)for(const m of p.ties)Qp(l,m,p,u);Zp(l,n.cups[i.comp]);const _=l0(n,i);_.w&&(g.tie={w:_.w,et:_.et||null,pk:_.pk||null,won:_.w===e.club,final:!!p.final})}return g.min>0&&ze(l,(.014+(e.cond<=2?.008:0))*g.min/90)&&(g.inj=Fn(l,[1,1,2,2,3,4,6])),g});n.week.done.push(i.key);const a=[i.comp==="j1"?e.season:e.cup,e.career];if(r.min>0)for(const l of a)l.apps++,l.min+=r.min,l.g+=r.g,l.a+=r.a,l.yellow+=r.yellow,r.role==="start"&&l.starts++,r.rating!=null&&(l.rsum+=r.rating,l.rn++);i.comp==="j1"&&(ni(n.mstats,"me",0,0),r.rating!=null&&n.mrat.push(r.rating));let o=0,c=0;return r.rating!=null?(o=jt(Math.round((r.rating-6)*7),-5,7)+(r.role==="start"&&r.rating>=7?1:0),c=Math.round(r.min/90*Math.max(2,6+(r.rating-6)*6)*zp(e.age))):r.min>0&&(c=1),r.red&&(o-=3,i.comp==="j1"?e.susp+=1:e.suspC+=1,Qt(n,`${r.label}で退場。次の${i.comp==="j1"?"J1":"カップ戦"}は出場停止`)),r.yellow&&i.comp==="j1"&&(e.yellows+=r.yellow,e.yellows%4===0&&(e.susp+=1,Qt(n,`警告が${e.yellows}枚になり、次のJ1は出場停止`))),r.inj&&(e.inj=r.inj,Qt(n,`${r.label}でけが。全治${r.inj}週間`)),e.trust=jt(e.trust+o,0,100),e.gp+=c,e.gpTotal+=c,Di(n,l=>{const h=l();e.cond=jt(e.cond+(h<.22?-1:h>.8?1:0)-(r.min>=85&&ze(l,.2)?1:0),1,5)}),r.dTrust=o,r.gp=c,r.year=n.year,r.skills=Vp(n,Qt).map(l=>l.name),n.week.results.push(r),n.log.push(r),n.phase="played",r.g>0&&e.career.g===r.g&&Qt(n,`プロ初ゴール！ ${Se(r.opp).short}戦`),r.rating!=null&&r.rating>=8&&Qt(n,`${Se(r.opp).short}戦で評価点 ${r.rating.toFixed(1)}。チームの勝利に大きく貢献`),r.tie&&Qt(n,r.tie.won?r.tie.final?`${Ys[i.comp]}で優勝！`:`${Ys[i.comp]}、${i.stage}を勝ち抜けました`:`${Ys[i.comp]}は${i.stage}で敗退しました`),r.tie?.final&&r.tie.won&&e.awards.push({year:n.year,name:`${Ys[i.comp]}優勝`,title:!0}),r}function US(n){n.phase==="played"&&rh(n)}function NS(n){if(n.phase==="played"&&rh(n),n.phase!=="done")return;const t=n.me,e=n.week.mon;if(t.inj>0&&(t.inj--,t.trust=jt(t.trust-1,0,100),t.inj||Qt(n,"けがが治りました。練習に戻ります")),n.wk++,n.wk>=n.weeks.length){id(n,e),n.phase="seasonEnd",OS(n);return}if(r0(n),n.phase="week",n.week.mon.slice(0,7)!==e.slice(0,7)&&id(n,e),n.pending=(n.pending||[]).filter(i=>i.until==null||i.until>n.wk),n.weeks[n.wk].items.some(i=>i.comp==="j1"&&i.r===20)){const i=n.pending.length;iS(n),n.pending.slice(i).forEach(s=>{s.until=n.wk+4})}n.round===20&&n.weeks[n.wk].items.some(i=>i.comp==="j1"&&i.r===20)&&Qt(n,"ウインターブレークが明けました。J1の後半戦がはじまります")}function id(n,t){const e=n.mstats;n.mstats={};const i=n.mrat;n.mrat=[];const s=+t.slice(5,7),r=Object.entries(e).filter(([l])=>l!=="me").map(([l,h])=>({id:l,sc:h[0]+.6*h[1]}));if(!r.length)return;const a=e.me,o=i.length?i.reduce((l,h)=>l+h,0)/i.length:0;i.length>=3&&r.push({id:"me",sc:(a?.[0]||0)+.6*(a?.[1]||0)+(o-6.6)*3}),r.sort((l,h)=>h.sc-l.sc);const c=r[0];if(c.id==="me")n.me.awards.push({year:n.year,name:`月間MVP（${s}月）`}),Qt(n,`${s}月の月間MVPに選ばれました！`);else{const l=er(c.id);l&&Qt(n,`${s}月の月間MVPは ${l.name}（${Se(l.club).short}）`)}}function OS(n){const t=No(n.fixtures),e=t.find(s=>s.id===n.me.club);n.pending=[],Qt(n,`シーズン終了。${Se(n.me.club).short}は ${e.rank}位（勝点${e.pts}）。優勝は${Se(t[0].id).short}`);const i=n.lastAwards=eS(n);for(const s of i.mine)Qt(n,`表彰：${s}`)}const FS=n=>{n.phase==="seasonEnd"&&sS(n)},kS=(n,t,e)=>rS(n,t,e),BS=n=>aS(n),zS=n=>jp(n),HS=n=>Kp(n);function VS(n){return n.me.wantMove?!1:(n.me.wantMove=!0,n.me.trust=jt(n.me.trust-10,0,100),Qt(n,"移籍希望を出しました。次の移籍の窓でオファーが増えます"),!0)}const p0=31,m0=["spd","acc","sta","jmp"],g0=(n,t)=>n.age>=p0&&m0.includes(t);function GS(n,t){const e=n.me,i=e.attrs[t];if(i==null||i>=99||g0(e,t))return!1;const s=$M(t,i,e.pos);return e.gp<s?!1:(e.gp-=s,e.attrs[t]=i+1,e.ovr=Uo(e.attrs,e.pos),Vp(n,Qt),!0)}const jr=n=>n.rn?n.rsum/n.rn:null,WS=n=>No(n.fixtures),XS=(n,t=0,e=20)=>wc(n.stats,t,e),_0=n=>`${n.last} ${n.first}`;function Qt(n,t){n.news.unshift({date:f0(n),text:t}),n.news.length=Math.min(n.news.length,80)}const qS=n=>kp(n),$S=(n,t)=>n.fixtures.find(e=>e.r===t&&(e.h===n.me.club||e.a===n.me.club)),YS=(n,t)=>n.fixtures.filter(e=>e.r===t);function KS(n){if(n.week?.cur&&n.phase!=="played")return n.week.cur;for(const t of n.weeks?.[n.wk]?.items||[]){if(n.week.done.includes(cr(t)))continue;const e=a0(n,t);if(e)return e}return null}const jS=n=>n.week?.results?.[n.week.results.length-1]||null;function QS(n,t){return t.comp==="j1"?n.fixtures.filter(s=>s.r===t.r&&s.h!==t.hid&&s.a!==t.hid):(n.cups[t.comp].stages.find(s=>s.name===t.stage)?.ties||[]).filter(s=>s.a!==n.me.club&&s.b!==n.me.club).map(s=>s.legs[t.li])}const Wb=Object.freeze(Object.defineProperty({__proto__:null,AGE_LOCK:p0,BOTH_COST:e0,COMP:Ys,COND:_S,FREE_MAX:t0,FREE_POINTS:Jp,GK_TRAINING:d0,LOCKED:m0,ORIGIN:Tc,OUTLOOK:bS,ROLE:vS,TRAINING:wo,VERSION:Fo,announce:AS,avgRating:jr,decide:kS,footName:yS,freePoints:xS,fullName:_0,grow:GS,join:LS,lastResult:jS,leagueFixture:$S,legend:HS,lineName:qS,locked:g0,makeOffers:n0,matchFx:o0,matchLabel:c0,matchTie:l0,newCareer:MS,news:Qt,next:US,nextWeek:NS,offerAt:SS,offseason:FS,othersOf:QS,outlook:ko,playRound:DS,requestMove:VS,retire:zS,roundFixtures:YS,scorers:XS,setupSeason:sh,startSeason:BS,table:WS,today:f0,train:IS,trainingFor:PS,upcoming:KS,withRngPublic:lr},Symbol.toStringTag,{value:"Module"})),ZS="legend-road",Ac="saves",ah="legend-road.save.",v0=[1,2,3];let Cr=null;function JS(){return Cr||(Cr=new Promise((n,t)=>{if(typeof indexedDB>"u")return t(new Error("no indexedDB"));const e=indexedDB.open(ZS,1);e.onupgradeneeded=()=>e.result.createObjectStore(Ac),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}).catch(n=>{throw Cr=null,n}),Cr)}async function oh(n,t){const e=await JS();return new Promise((i,s)=>{const r=e.transaction(Ac,n),a=r.objectStore(Ac),o=t(a);r.oncomplete=()=>i(o?.result),r.onerror=()=>s(r.error)})}const lh=new Map;async function x0(n,t){try{await oh("readwrite",e=>e.put(t,n));return}catch{}try{localStorage.setItem(ah+n,JSON.stringify(t));return}catch{}lh.set(n,t)}async function ch(n){try{return await oh("readonly",t=>t.get(n))??null}catch{}try{const t=localStorage.getItem(ah+n);if(t)return JSON.parse(t)}catch{}return lh.get(n)??null}async function tb(n){try{await oh("readwrite",t=>t.delete(n))}catch{}try{localStorage.removeItem(ah+n)}catch{}lh.delete(n)}function y0(n){const t=n.me;return{name:`${t.last} ${t.first}`,club:t.club,pos:t.pos,ovr:t.ovr,age:t.age,year:n.year,round:n.round,phase:n.phase}}async function M0(n,t){await x0(n,{v:Fo,at:Date.now(),summary:y0(t),state:t})}async function S0(n){const t=await ch(n);return t?w0(t.state):null}async function eb(n){await tb(n)}async function hh(){return Promise.all(v0.map(async n=>{const t=await ch(n);return t?{slot:n,at:t.at,...t.summary}:{slot:n,empty:!0}}))}async function b0(){return(await hh()).filter(t=>!t.empty).sort((t,e)=>e.at-t.at)[0]||null}function w0(n){if(!n||typeof n!="object"||!n.me)throw new Error("セーブデータの形がちがいます");const t=n.me;return t.awards||=[],t.history||=[],t.skills||=[],t.cup||={apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0},t.contract||={years:3,salary:500},n.pending||=[],n.world||=null,n}async function nb(n){const t=await E0();t.unshift(n),await x0("hall",t.slice(0,50))}async function E0(){return await ch("hall")||[]}function T0(n){return JSON.stringify({app:"legend-road",v:Fo,at:new Date().toISOString(),state:n})}function A0(n){const t=new Date,e=`legend-road_${n.me.last}_${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}.json`,i=URL.createObjectURL(new Blob([T0(n)],{type:"application/json"})),s=document.createElement("a");return s.href=i,s.download=e,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3),e}async function L0(n){const t=JSON.parse(await n.text());if(t.app!=="legend-road"||!t.state)throw new Error("LEGEND ROAD のセーブファイルではありません");return w0(t.state)}const Xb=Object.freeze(Object.defineProperty({__proto__:null,SLOTS:v0,addHall:nb,deleteSlot:eb,exportFile:A0,exportText:T0,importFile:L0,latestSlot:b0,listHall:E0,listSlots:hh,loadSlot:S0,saveSlot:M0,summary:y0},Symbol.toStringTag,{value:"Module"})),ib=n=>Fp(Lp).find(t=>t.id===n)?.short??"",sb=n=>{const t=new Date(n);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`},Wl=n=>`${n%100}/${(n+1)%100}`,rb=n=>n.phase==="offers"?"入団先を選ぶところ":n.phase==="seasonEnd"?`${Wl(n.year)}シーズン終了`:n.phase==="offseason"?`${Wl(n.year)}シーズンの前`:n.phase==="retired"?"引退":`${Wl(n.year)}シーズン・第${n.round}節`;function uh(n){return new Promise(async t=>{let e=!1;const i=l=>{e||(e=!0,c(),t(l))},s=await hh(),r=Yt("<div></div>"),a={new:"新しい選手を作る枠を選んでください。",load:"続きから遊ぶ枠を選んでください。",export:"書き出す枠を選んでください。<wbr>ファイルは、ほかの端末の「続きから」→「ファイルから読みこむ」で使えます。"}[n];r.append(Yt(`<p class="muted" style="font-size:13px;line-height:1.6;margin:0 0 12px;word-break:keep-all">${a}</p>`));const o=Yt('<div class="slots"></div>');r.append(o);for(const l of s){const h=Yt(l.empty?`<button class="slot empty" ${n!=="new"?"disabled":""}><div><p class="t">空き</p><p class="s">セーブデータなし</p></div><p class="n">枠 ${l.slot}</p></button>`:`<button class="slot"><div><p class="t">${l.name}</p><p class="s">${ib(l.club)||"クラブ未定"}・${l.pos}・総合${l.ovr}・${rb(l)}<br>${sb(l.at)} にセーブ</p></div><p class="n">枠 ${l.slot}</p></button>`);h.addEventListener("click",async()=>{if(n==="export"){const u=await S0(l.slot);u&&vn(`${A0(u)} を保存しました`);return}n==="new"&&!l.empty&&!await xo("上書きの確認",`枠 ${l.slot} の「${l.name}」のデータは消えます。<wbr>新しい選手を作りますか？`,"上書きする",!0)||i(l.slot)}),o.append(h)}if(n==="load"){const l=Yt('<input type="file" accept="application/json,.json" hidden>'),h=Yt('<button class="btn small" style="margin-top:14px;width:100%">ファイルから読みこむ</button>');h.addEventListener("click",()=>l.click()),l.addEventListener("change",async()=>{const u=l.files[0];if(u)try{const f=await L0(u),p=s.find(g=>g.empty)||s.slice().sort((g,_)=>g.at-_.at)[0];if(!p.empty&&!await xo("上書きの確認",`空いている枠がないので、いちばん古い枠 ${p.slot}（${p.name}）に上書きします。<wbr>よろしいですか？`,"上書きする",!0))return;await M0(p.slot,f),vn(`枠 ${p.slot} に読みこみました`),i(p.slot)}catch(f){vn(f.message||"読みこめませんでした")}}),r.append(h,l)}const c=pr({new:"新しく始める",load:"続きから",export:"セーブの書き出し"}[n],r,()=>{e||(e=!0,t(null))})})}const ab=Object.freeze(Object.defineProperty({__proto__:null,pickSlot:uh},Symbol.toStringTag,{value:"Module"}));$0();const ye=new E2(document.getElementById("stage"));ye.sheets=as;const ia=()=>ye.level==="low"?"low":"high";vM(n=>{if(document.querySelector(".update"))return;const t=Yt('<div class="update" role="status"><p>新しい版があります</p><button class="btn small primary">更新する</button></div>');t.querySelector("button").addEventListener("click",()=>{t.remove(),vn("更新しています…"),n()}),document.body.append(t)});let yi=null;function ci(){tn.quiet(),ye.paused=!1,yi=hM(ia()),ye.show(yi.scene,yi.camera,yi.update),TM({onCameraTest:N0,onPlay:mh,onTutorial:db,onNew:ob,onContinue:lb,latest:b0().catch(()=>null),scene:yi})}let je=null;const R0=async()=>{if(!je){const n=setTimeout(()=>vn("読み込み中…"),300);je=await Pt(()=>import("./career-B9d_smcR.js"),__vite__mapDeps([2,3]),import.meta.url),clearTimeout(n)}return je};async function ob(){const n=await uh("new");n&&(await R0(),C0(n))}function C0(n,t){ye.paused=!1,Pt(async()=>{const{showCreate:e}=await import("./create-nerxgBa-.js");return{showCreate:e}},[],import.meta.url).then(({showCreate:e})=>e({scene:yi,draft:t,onBack:()=>{yi.view("title"),ci()},onDone:async i=>{je.session.start(je.C.newCareer(i),n),P0(i)}}))}function P0(n){ye.paused=!0,Pt(async()=>{const{showOffers:t}=await import("./offers-zM0o5LeD.js");return{showOffers:t}},__vite__mapDeps([4,5]),import.meta.url).then(({showOffers:t})=>t({state:je.session.state,onJoin:(e,i)=>{je.session.act(s=>je.C.join(s,e,i)),je.session.save(),I0()},onBack:()=>{const e=je.session.slot;C0(e,n||je.session.state.profile)}}))}async function lb(){const n=await uh("load");if(n){await R0();try{await je.session.load(n)}catch{vn("セーブデータを読めませんでした");return}je.session.state&&(je.session.state.phase==="offers"?P0():I0())}}function I0(){tn.quiet(),ye.paused=!0,Pt(async()=>{const{showCareer:n}=await import("./career-CLVQYBDU.js");return{showCareer:n}},__vite__mapDeps([6,2,3,7,5,8,9,10,11,12,1,13,14]),import.meta.url).then(({showCareer:n})=>n({onTitle:ci,onPractice:cb,onPlayMatch:pb}))}async function cb(n,t){const[e,{clubKit:i},{club:s}]=await Promise.all([Pt(()=>import("./practice-CA2LR4X5.js"),__vite__mapDeps([8,9,10,11,12,1,13,14]),import.meta.url),Pt(()=>import("./kits-DHljjCB4.js"),[],import.meta.url),Pt(()=>Promise.resolve().then(()=>Xp),void 0,import.meta.url)]),r=t.me,a=r.club?s(r.club):null;return D0(e,n,{me:{pos:r.pos,foot:r.foot==="L"?"L":"R",attrs:{...r.attrs},ovr:r.ovr,cond:r.cond,age:r.age,look:r.look,num:r.num,name:[r.last,r.first].filter(Boolean).join(" "),back:DM(r)},kit:{field:i(a?{club:a.id,colors:a.colors}:["#c8ff2e","#0a1406"],!1),gk:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1}},seed:(t.rng^(t.wk||0)*7919)>>>0,audio:tn})}async function D0(n,t,e){const i=document.getElementById("ui"),s=Yt('<div class="practice-root"></div>');i.classList.add("practicing"),i.append(s);const r=ye.paused;ye.paused=!1;let a=null;try{a=await n.runPractice(t,{...e,stage:ye,root:s,quality:ia()})}catch(o){console.error(o),vn("練習を始められませんでした")}return s.remove(),i.classList.remove("practicing"),ye.paused=r,tn.quiet(),a}async function hb(n,t){const[e,{kitFor:i}]=await Promise.all([Pt(()=>import("./practice-CA2LR4X5.js"),__vite__mapDeps([8,9,10,11,12,1,13,14]),import.meta.url),Pt(()=>import("./kits-DHljjCB4.js"),[],import.meta.url)]),s={};for(const o of["spd","acc","sta","phy","jmp","drb","ctl","spa","lpa","sht","pow","hed","crv","def","tkl","off","cmp","gkr","gkc","gko","gkp","gkk"])s[o]=65;const r={pos:n==="gk"?"GK":"CF",foot:"R",attrs:s,ovr:65,cond:3,age:20,look:null,num:n==="gk"?1:9,name:"テスト 選手",back:"TEST",...t||{}},a=await D0(e,n,{me:r,kit:{field:i(["#c8102e","#1a1a1e"],!1),gk:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1}},seed:12345,audio:tn});return window.__practiceResult=a,ci(),a}const ub={sun:"晴れ",cloud:"くもり",rain:"雨",snow:"雪"};function U0(n,t){if(n)return{weather:n.weather||"sun",night:n.night!==!1};if(t)return{weather:"sun",night:!0};const e=Math.random();return{weather:e<.5?"sun":e<.8?"cloud":"rain",night:Math.random()<.5}}const fb=n=>`${ub[n.weather]||"晴れ"}${n.night?"・ナイター":""}`;async function N0(){const[{matchScene:n,teamKits:t},{showWatch:e},{exhibition:i},s,r,a,{setEar:o}]=await Promise.all([Pt(()=>import("./matchview-F5zyCAtJ.js"),__vite__mapDeps([15,16,11,17,9,13,18]),import.meta.url),Pt(()=>import("./watch-8pa3OMA1.js"),__vite__mapDeps([19,20,9]),import.meta.url),Pt(()=>import("./setup-BkINCVXT.js"),__vite__mapDeps([21,18,9]),import.meta.url),Pt(()=>Promise.resolve().then(()=>jc),void 0,import.meta.url),Pt(()=>import("./players-CFO2HpRx.js"),[],import.meta.url),Pt(()=>Promise.resolve().then(()=>Qc),void 0,import.meta.url),Pt(()=>import("./msound-BzhpVuH-.js"),__vite__mapDeps([20,9]),import.meta.url)]),c=a.editClubs(s.default),l=a.editPlayers(r.default),h=()=>{const u=c.map(S=>S.id),f=window.__watchTeams,p=f?.[0]??u[Math.floor(Math.random()*u.length)];let g=f?.[1]??p;for(;g===p;)g=u[Math.floor(Math.random()*u.length)];const _=i(c,l,p,g,{halfMin:Kt.get("matchMin"),seed:window.__watchSeed});Object.assign(_,U0(window.__watchWx,window.__watchSeed!=null));const m=S=>l.find(A=>A.id===S)?.name??"";let d=null;const y=t(_.teams[0],_.teams[1]);_.teams.forEach((S,A)=>{S.kit=y[A]});const v=e({teams:_.teams,name:m,onBack:ci,onAgain:h,onSpeed:S=>d.setSpeed(S),onView:S=>d.setView(S)});d=n(ia(),_,v),o(d.camera),ye.paused=!1,ye.show(d.scene,d.camera,d.update),window.__watch=d};h()}async function fh({cfg:n,meInfo:t,name:e,ends:i,tag:s,wx:r,onBack:a,onAgain:o,onEnd:c,quit:l="タイトルに戻る",mode:h,tut:u=!1}){const[{matchScene:f,teamKits:p},{showPlay:g},{createControls:_},{makeOverlay:m},{toScreen:d},y,{setEar:v}]=await Promise.all([Pt(()=>import("./matchview-F5zyCAtJ.js"),__vite__mapDeps([15,16,11,17,9,13,18]),import.meta.url),Pt(()=>import("./play-DjO0tjWq.js"),__vite__mapDeps([22,20,9]),import.meta.url),Pt(()=>import("./controls-Dfqv0A-q.js"),__vite__mapDeps([23,12,9,10,17,13,18]),import.meta.url),Pt(()=>import("./overlay-DBlrWYET.js"),__vite__mapDeps([24,9]),import.meta.url),Pt(()=>import("./ground-CBtxdQ8y.js"),[],import.meta.url),Pt(()=>import("./engine-DLQqVHqa.js"),__vite__mapDeps([17,9,13,18]),import.meta.url),Pt(()=>import("./msound-BzhpVuH-.js"),__vite__mapDeps([20,9]),import.meta.url)]),S=p(n.teams[0],n.teams[1]);n.teams.forEach((P,N)=>{P.kit=S[N]}),n.difficulty??=Kt.get("difficulty");const A=h||(Kt.get("control")==="easy"?"easy":"standard"),M=n.teams[0].xi.some(P=>P.p.id===n.me&&P.role.g==="GK")||t.pos==="GK",T=()=>{if(as.open>0||E.paused)return;const P=Yt(`<div class="pmenu"><button class="btn primary" data-k="go">続ける</button><button class="btn" data-k="man">操作方法を見る</button><button class="btn" data-k="quit">${l}</button></div>`);let N=null;P.querySelectorAll("[data-k]").forEach(W=>W.addEventListener("click",()=>{N=W.dataset.k,k()}));const k=pr(u?"チュートリアル":"メニュー",P,()=>{N==="man"&&Pt(()=>import("./manual-Bg8Jgp8I.js"),__vite__mapDeps([0,1]),import.meta.url).then(W=>W.openManual({tab:M?"gk":A})),N==="quit"&&a?.()})},C=g({teams:n.teams,me:t,name:e,onBack:a,onMenu:T,onAgain:o,ends:i,tag:s,wx:r,easy:A==="easy"&&!M,gk:M,tut:u}),x=f(ia(),n,C.hooks),b=m(x.scene);v(x.camera);const U=_(C.pad,x,b,{mode:A,act:C.act,slow:C.slow,stick:C.stick,duel:C.duel,duelHit:C.duelHit,duelResult:C.duelResult,duelNext:C.duelNext,setpiece:C.setpiece,stickCenter:C.stickCenter,gk:C.gk});if(C.onFF=P=>x.setSpeed(P),x.M.me&&!x.M.me.on){for(;!x.M.me.on&&x.M.phase!=="end";)y.step(x.M,1/30);x.skipEvents()}let F=!1,D=!0;const E={s:x,ctl:U,ov:b,P:C,E:y,paused:!1,onFrame:null,finish(){for(x.M.drill=null;x.M.phase!=="end";)y.humanInput(x.M,{stick:null}),y.step(x.M,1/30);return y.summary(x.M)},stop(){D=!1,U.destroy()}};return ye.paused=!1,ye.show(x.scene,x.camera,P=>{if(!D||as.open>0||E.paused)return;const N=U.frame(P);x.setSlow(N),x.update(P),E.onFrame?.(P,N);const k=x.ball.position;if(C.ball(d(x.camera,C.pad,k.x,k.y,k.z)),x.M.phase==="end"&&!F){F=!0;const W=y.summary(x.M);C.result(W,x.M.me),c?.(W)}}),window.__play=E,E}const dh=n=>n?"gk":Kt.get("control")==="easy"?"easy":"standard";async function ph(n,{next:t}={}){const[{exhibition:e},i,s,r,a]=await Promise.all([Pt(()=>import("./setup-BkINCVXT.js"),__vite__mapDeps([21,18,9]),import.meta.url),Pt(()=>Promise.resolve().then(()=>jc),void 0,import.meta.url),Pt(()=>import("./players-CFO2HpRx.js"),[],import.meta.url),Pt(()=>Promise.resolve().then(()=>Qc),void 0,import.meta.url),Pt(()=>import("./tutorial-CI993E7J.js"),__vite__mapDeps([25,1,17,9,13,18]),import.meta.url)]),o=r.editClubs(i.default),c=r.editPlayers(s.default),l=o.map(d=>d.id),h=l[Math.floor(Math.random()*l.length)];let u=h;for(;u===h;)u=l[Math.floor(Math.random()*l.length)];const f=e(o,c,h,u,{halfMin:4,seed:4242});Object.assign(f,{weather:"sun",night:!1,difficulty:"normal"});const p=f.teams[0].xi,g=n==="gk"?p.find(d=>d.role.g==="GK"):p.find(d=>d.role.g==="CF")||p.find(d=>d.role.g==="AM")||p[10];f.me=g.p.id,f.meSet="all";const _=Kt.get("tutorial")||{};Kt.set("tutorial",{..._,[n]:!0});const m=d=>c.find(y=>y.id===d)?.name??"";return new Promise(d=>{let y=null,v=!1;const S=A=>{v||(v=!0,y?.stop(),tn.quiet(),d(A))};fh({cfg:f,name:m,meInfo:{name:g.p.name,num:g.p.num,pos:g.p.pos_detail||g.p.pos},mode:n==="easy"?"easy":"standard",tut:!0,quit:"チュートリアルをやめる",onBack:()=>y?.quitTutorial?.()}).then(A=>{y=A,a.runTutorial(y,n,{next:t,onDone:S})})})}async function O0(n){if((Kt.get("tutorial")||{})[n]||navigator.webdriver&&!window.__tutorialTest)return;const t=Kt.get("tutorial")||{};Kt.set("tutorial",{...t,[n]:!0}),await xo("はじめての試合",`まずは操作の<b>チュートリアル</b>（約${n==="gk"?1:2}分）を<wbr>やってみますか？<br><small style="color:var(--sub)">あとからでも、<wbr>タイトルの「試合をする」でできます。<br>操作方法は、<wbr>試合の右上のメニューで<wbr>いつでも見られます</small>`,"やってみる",!1,"とばす")&&await ph(n,{next:"試合をはじめる"})}async function db(n){await ph(dh(n==="GK"),{next:"試合をはじめる"})==="next"?mh(n,{skipFirst:!0}):ci()}async function mh(n,{skipFirst:t=!1}={}){n=window.__playPos??(n==="GK"?"GK":"CF"),t||await O0(dh(n==="GK"));const[{exhibition:e},i,s,r]=await Promise.all([Pt(()=>import("./setup-BkINCVXT.js"),__vite__mapDeps([21,18,9]),import.meta.url),Pt(()=>Promise.resolve().then(()=>jc),void 0,import.meta.url),Pt(()=>import("./players-CFO2HpRx.js"),[],import.meta.url),Pt(()=>Promise.resolve().then(()=>Qc),void 0,import.meta.url)]),a=r.editClubs(i.default),o=r.editPlayers(s.default);let c=null;const l=async()=>{c?.stop();const h=a.map(v=>v.id),u=window.__playTeams,f=u?.[0]??h[Math.floor(Math.random()*h.length)];let p=u?.[1]??f;for(;p===f;)p=h[Math.floor(Math.random()*h.length)];const g=e(a,o,f,p,{halfMin:Kt.get("matchMin"),seed:window.__playSeed}),_=U0(window.__playWx,window.__playSeed!=null);Object.assign(g,_);const m=g.teams[0].xi,d=n==="GK"?m.find(v=>v.role.g==="GK"):m.find(v=>v.role.g==="CF")||m.find(v=>v.role.g==="AM")||m[10];g.me=d.p.id,g.meSet="all";const y=v=>o.find(S=>S.id===v)?.name??"";c=await fh({cfg:g,meInfo:{name:d.p.name,num:d.p.num,pos:d.p.pos_detail||d.p.pos},name:y,wx:fb(_),onBack:()=>{c?.stop(),ci()},onAgain:l})};l()}async function pb(n){const[t,{player:e,club:i},{ask:s}]=await Promise.all([Pt(()=>import("./live-Brnu8wlu.js"),__vite__mapDeps([26,18,9,21,7]),import.meta.url),Pt(()=>Promise.resolve().then(()=>Xp),void 0,import.meta.url),Pt(()=>Promise.resolve().then(()=>dM),void 0,import.meta.url)]),r=t.liveSetup(n,{halfMin:Kt.get("matchMin")});if(!r)return null;if(!r.cfg)return{noEntry:!0};const{cfg:a,info:o}=r,c=n.me,l=[c.last,c.first].filter(Boolean).join(" "),h=new Map;for(const g of a.teams)for(const _ of[...g.xi.map(m=>m.p),...g.bench])h.set(_.id,_.name);const u=g=>g==="me"?l:e(g)?.name??h.get(g)??"",f=n.week.cur,p=f.comp==="j1"?`J1 第${f.r}節`:`${{levain:"ルヴァンカップ",emperor:"天皇杯"}[f.comp]} ${f.stage||""}`;return await O0(dh(c.pos==="GK")),new Promise(g=>{let _=null,m=!1;const d=y=>{m||(m=!0,_?.stop(),tn.quiet(),ye.paused=!0,g(t.liveResult(n,y,o)))};fh({cfg:a,name:u,meInfo:{name:l,num:c.num,pos:c.pos},tag:`${p}・${o.home?"ホーム":"アウェイ"}${o.subAt?`・${o.subAt}分から出場`:""}`,wx:o.wx,ends:[{label:"試合結果へ",primary:!0,on:()=>d(_.finish())}],quit:"試合をやめる",onBack:async()=>{await s("試合をやめますか？","残りの時間は自動で進めて、<wbr>結果を決めます。","試合をやめる",!1,"続ける")&&d(_.finish())}}).then(y=>{_=y})})}function mb(){let n=null;const t=()=>{const i=uM(ia(),r=>n?.minimap(r),r=>n?.event(r));let s=0;return ye.show(i.scene,i.camera,(r,a)=>{i.update(r,a),s+=r,s>.5&&(s=0,n?.fps(ye.fps,ye.level))}),i};let e=null;n=LM({onBack:ci,onRestart:()=>e.reset()}),e=t()}const F0=Yt('<p class="boot" role="status">読み込み中…</p>');document.getElementById("ui").append(F0);Promise.race([Mp().catch(n=>console.warn("選手のモデルを読めなかった",n)),new Promise(n=>setTimeout(n,8e3))]).then(()=>{F0.remove(),ci()});window.__LR={stage:ye,goTitle:ci,goCameraTest:mb,goWatch:N0,goPlay:mh,goPractice:hb,goTutorial:ph,audio:tn,title:()=>yi,career:()=>je,spec:{SKELETON:_o,PALETTE:Do,SHIRT_Y:rs,HEAD_Y:Jn},types(){return O2.map(n=>({id:n.id,name:n.name,look:n.look}))},looks(n,t=7){let e=t>>>0;const i=()=>(e=e*1664525+1013904223>>>0)/4294967296;return Array.from({length:n},()=>cp(i))},lab(){const n=fM();return document.getElementById("ui").innerHTML="",ye.paused=!0,ye.show(n.scene,n.camera,n.update),window.__lab=n}};export{Ee as $,jS as A,e0 as B,_S as C,Bt as D,Mf as E,lc as F,jf as G,Rl as H,BS as I,GM as J,er as K,xo as L,KS as M,c0 as N,Tc as O,Ob as P,vS as Q,eo as R,Ns as S,DS as T,AS as U,IS as V,PS as W,wo as X,QS as Y,Ys as Z,Pt as _,yo as a,Gc as a$,Gb as a0,kS as a1,nb as a2,nr as a3,g0 as a4,$M as a5,WM as a6,Nb as a7,p0 as a8,GS as a9,Vc as aA,Hc as aB,Ue as aC,ln as aD,Sn as aE,He as aF,Eo as aG,Op as aH,I as aI,K2 as aJ,_p as aK,Q2 as aL,Ub as aM,Z2 as aN,En as aO,Wr as aP,Zn as aQ,$d as aR,Db as aS,be as aT,Lo as aU,xe as aV,Wc as aW,Ke as aX,tn as aY,Kt as aZ,Yd as a_,Bb as aa,KM as ab,Hb as ac,zb as ad,XS as ae,VS as af,zS as ag,A0 as ah,AM as ai,M0 as aj,S0 as ak,es as al,UM as am,QM as an,zM as ao,Fp as ap,Lp as aq,Wb as ar,Xb as as,Fc as at,rp as au,Ve as av,cp as aw,Sp as ax,Qi as ay,le as az,FM as b,po as b$,ut as b0,Pb as b1,Wi as b2,zs as b3,mS as b4,pS as b5,HM as b6,dn as b7,DM as b8,jt as b9,Cb as bA,dy as bB,Hr as bC,Go as bD,Am as bE,Rh as bF,an as bG,Ne as bH,ro as bI,jl as bJ,An as bK,Hd as bL,Ui as bM,yy as bN,ne as bO,gy as bP,Mb as bQ,zd as bR,Sb as bS,My as bT,xb as bU,Rd as bV,kc as bW,wb as bX,Bd as bY,ao as bZ,oo as b_,ze as ba,mn as bb,Kr as bc,Ze as bd,Pp as be,na as bf,Zr as bg,Je as bh,Lb as bi,gb as bj,vb as bk,_b as bl,ta as bm,Rb as bn,Eb as bo,bb as bp,Ht as bq,oi as br,Ie as bs,Ab as bt,bi as bu,$t as bv,yb as bw,Zu as bx,_e as by,Tb as bz,vo as c,Ge as c0,go as c1,mo as c2,Jr as c3,ie as c4,Pi as c5,Po as c6,li as c7,Ln as c8,W2 as c9,G2 as ca,Ib as cb,oM as cc,xp as cd,$e as ce,on as cf,zt as cg,E0 as ch,ea as ci,Np as cj,Up as ck,OM as cl,NM as cm,t0 as d,yS as e,xS as f,Cp as g,Yt as h,_0 as i,pr as j,SS as k,bS as l,Bp as m,Se as n,Uo as o,jr as p,WS as q,FS as r,kb as s,vn as t,Kc as u,Vb as v,Fb as w,f0 as x,NS as y,US as z};
