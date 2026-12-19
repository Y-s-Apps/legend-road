const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./manual-WEAubX5B.js","./gicon-CJIDznX-.js","./career-DbSk8LfO.js","./players-7KYzHFNo.js","./offers-CB4veLkI.js","./cutil-DmUp-PQE.js","./career-DgIPl3Mr.js","./info-LswGWdlh.js","./practice-BpvxzzxU.js","./const-wZg5Wz6V.js","./ground-DQo9FzeP.js","./ball3d-DAAp4q2D.js","./gesture-DxaYezlU.js","./ball-CaP_I6Ed.js","./practice-CmwzyDSH.css","./matchview-DVJ8U2Cf.js","./kits-DHljjCB4.js","./engine-DYoAtSaP.js","./team-d11ZOjhe.js","./watch-04m62k_P.js","./msound-D5P0T6ni.js","./setup-CnoYwFNr.js","./play-B8l6MRWC.js","./controls-BTNP6P9K.js","./overlay-ZAJOg2SQ.js","./tutorial-hUzBqFXr.js","./live-Br3JL6qA.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Pm="modulepreload",Dm=function(n,t){return new URL(n,t).href},dh={},Dt=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=l(e.map(h=>{if(h=Dm(h,i),h in dh)return;dh[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(i)for(let g=a.length-1;g>=0;g--){const _=a[g];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Pm,u||(p.as="script"),p.crossOrigin="",p.href=h,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((g,_)=>{p.addEventListener("load",g),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},Im=()=>navigator.standalone===!0||"standalone"in navigator&&!!window.matchMedia?.("(display-mode: standalone), (display-mode: fullscreen)").matches;function yo(){const n=innerWidth;let t=innerHeight;if(Im()&&t>n){const e=Math.max(screen.width,screen.height);e>t&&e-t<=80&&(t=e)}return{w:n,h:t}}let Ya=innerHeight;function Um(){if(Ya-innerHeight<=4)return!1;for(const n of["stage","ui"]){const t=document.getElementById(n);t&&(t.style.display="none",t.offsetHeight,t.style.display="")}return!0}function Nm(){const n=()=>{Ya=Math.max(Ya,innerHeight),document.documentElement.style.setProperty("--app-h",yo().h+"px")},t=()=>{(scrollX||scrollY)&&scrollTo(0,0),Um(),n()};return n(),addEventListener("resize",n),addEventListener("orientationchange",()=>{Ya=0,setTimeout(n,250)}),addEventListener("focusout",e=>{e.target?.matches?.("input, textarea")&&(setTimeout(t,140),setTimeout(t,500))}),window.visualViewport?.addEventListener("resize",()=>{document.activeElement?.matches?.("input, textarea")||setTimeout(t,140)}),n}const xc="160",Fm=0,ph=1,Om=2,Jf=1,Zf=2,jn=3,Ri=0,Ze=1,ze=2,wi=0,qs=1,Gl=2,mh=3,gh=4,km=5,Wi=100,Bm=101,zm=102,_h=103,vh=104,Gm=200,Vm=201,Hm=202,Wm=203,Vl=204,Hl=205,Xm=206,qm=207,$m=208,Ym=209,jm=210,Km=211,Jm=212,Zm=213,Qm=214,t0=0,e0=1,n0=2,to=3,i0=4,s0=5,r0=6,a0=7,Qf=0,o0=1,l0=2,Ei=0,c0=1,h0=2,u0=3,td=4,f0=5,d0=6,xh="attached",p0="detached",ed=300,tr=301,er=302,Wl=303,Xl=304,Mo=306,eo=1e3,An=1001,ql=1002,Ne=1003,yh=1004,Bo=1005,an=1006,m0=1007,Br=1008,Ti=1009,g0=1010,_0=1011,yc=1012,nd=1013,vi=1014,ni=1015,zr=1016,id=1017,sd=1018,Qi=1020,v0=1021,gn=1023,x0=1024,y0=1025,ts=1026,nr=1027,M0=1028,rd=1029,S0=1030,ad=1031,od=1033,zo=33776,Go=33777,Vo=33778,Ho=33779,Mh=35840,Sh=35841,bh=35842,wh=35843,ld=36196,Eh=37492,Th=37496,Ah=37808,Rh=37809,Ch=37810,Lh=37811,Ph=37812,Dh=37813,Ih=37814,Uh=37815,Nh=37816,Fh=37817,Oh=37818,kh=37819,Bh=37820,zh=37821,Wo=36492,Gh=36494,Vh=36495,b0=36283,Hh=36284,Wh=36285,Xh=36286,no=2300,io=2301,Xo=2302,qh=2400,$h=2401,Yh=2402,w0=2500,$b=0,Yb=1,jb=2,cd=3e3,es=3001,E0=3200,T0=3201,hd=0,A0=1,on="",Pe="srgb",ai="srgb-linear",Mc="display-p3",So="display-p3-linear",so="linear",he="srgb",ro="rec709",ao="p3",us=7680,jh=519,R0=512,C0=513,L0=514,ud=515,P0=516,D0=517,I0=518,U0=519,$l=35044,Kh="300 es",Yl=1035,ii=2e3,oo=2001;class or{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jh=1234567;const Cr=Math.PI/180,ir=180/Math.PI;function _n(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function Sc(n,t){return(n%t+t)%t}function N0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F0(n,t,e){return n!==t?(e-n)/(t-n):0}function Lr(n,t,e){return(1-e)*n+e*t}function O0(n,t,e,i){return Lr(n,t,1-Math.exp(-e*i))}function k0(n,t=1){return t-Math.abs(Sc(n,t*2)-t)}function B0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function z0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function G0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function V0(n,t){return n+Math.random()*(t-n)}function H0(n){return n*(.5-Math.random())}function W0(n){n!==void 0&&(Jh=n);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X0(n){return n*Cr}function q0(n){return n*ir}function jl(n){return(n&n-1)===0&&n!==0}function $0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y0(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Kb={DEG2RAD:Cr,RAD2DEG:ir,generateUUID:_n,clamp:De,euclideanModulo:Sc,mapLinear:N0,inverseLerp:F0,lerp:Lr,damp:O0,pingpong:k0,smoothstep:B0,smootherstep:z0,randInt:G0,randFloat:V0,randFloatSpread:H0,seededRandom:W0,degToRad:X0,radToDeg:q0,isPowerOfTwo:jl,ceilPowerOfTwo:$0,floorPowerOfTwo:lo,setQuaternionFromProperEuler:Y0,normalize:ee,denormalize:Nn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,s,r,a,o,c,l){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],y=s[1],v=s[4],S=s[7],E=s[2],M=s[5],R=s[8];return r[0]=a*_+o*y+c*E,r[3]=a*m+o*v+c*M,r[6]=a*d+o*S+c*R,r[1]=l*_+h*y+u*E,r[4]=l*m+h*v+u*M,r[7]=l*d+h*S+u*R,r[2]=f*_+p*y+g*E,r[5]=f*m+p*v+g*M,r[8]=f*d+p*S+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qo.makeScale(t,e)),this}rotate(t){return this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qo=new Xt;function fd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){const n=Gr("canvas");return n.style.display="block",n}const Zh={};function Pr(n){n in Zh||(Zh[n]=!0,console.warn(n))}const Qh=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tu=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ia={[ai]:{transfer:so,primaries:ro,toReference:n=>n,fromReference:n=>n},[Pe]:{transfer:he,primaries:ro,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[So]:{transfer:so,primaries:ao,toReference:n=>n.applyMatrix3(tu),fromReference:n=>n.applyMatrix3(Qh)},[Mc]:{transfer:he,primaries:ao,toReference:n=>n.convertSRGBToLinear().applyMatrix3(tu),fromReference:n=>n.applyMatrix3(Qh).convertLinearToSRGB()}},K0=new Set([ai,So]),ie={enabled:!0,_workingColorSpace:ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!K0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=ia[t].toReference,s=ia[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return ia[n].primaries},getTransfer:function(n){return n===on?so:ia[n].transfer}};function $s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fs;class dd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Gr("canvas")),fs.width=t.width,fs.height=t.height;const i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$s(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($s(e[i]/255)*255):e[i]=$s(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let J0=0;class pd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=_n(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yo(s[a].image)):r.push(Yo(s[a]))}else r=Yo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Yo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Z0=0;class Ve extends or{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,i=An,s=An,r=an,a=Br,o=gn,c=Ti,l=Ve.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=_n(),this.name="",this.source=new pd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===es?Pe:on),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pe?es:cd}set encoding(t){Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===es?Pe:on}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=ed;Ve.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,i=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,S=(p+1)/2,E=(d+1)/2,M=(h+f)/4,R=(u+_)/4,P=(g+m)/4;return v>S&&v>E?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=R/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=P/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=P/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Q0 extends or{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(Pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===es?Pe:on),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ve(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new pd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends Q0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class md extends Ve{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tg extends Ve{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ie{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-o;const d=c*f+l*p+h*g+u*_,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const E=Math.sqrt(v),M=Math.atan2(E,d*y);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E}const S=o*y;if(c=c*m+f*S,l=l*m+p*S,h=h*m+g*S,u=u*m+_*S,m===1-o){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-o*p,t[e+2]=l*g+h*p+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jo=new I,eu=new Ie;class oi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),ra.subVectors(this.max,pr),ds.subVectors(t.a,pr),ps.subVectors(t.b,pr),ms.subVectors(t.c,pr),ci.subVectors(ps,ds),hi.subVectors(ms,ps),Ui.subVectors(ds,ms);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ui.z,Ui.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ui.z,0,-Ui.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ui.y,Ui.x,0];return!Ko(e,ds,ps,ms,ra)||(e=[1,0,0,0,1,0,0,0,1],!Ko(e,ds,ps,ms,ra))?!1:(aa.crossVectors(ci,hi),e=[aa.x,aa.y,aa.z],Ko(e,ds,ps,ms,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vn=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,sa=new oi,ds=new I,ps=new I,ms=new I,ci=new I,hi=new I,Ui=new I,pr=new I,ra=new I,aa=new I,Ni=new I;function Ko(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ni.fromArray(n,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=i.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const eg=new oi,mr=new I,Jo=new I;class Rn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):eg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Jo)),this.expandByPoint(mr.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new I,Zo=new I,oa=new I,ui=new I,Qo=new I,la=new I,tl=new I;class jr{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zo.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Zo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(oa),o=ui.dot(this.direction),c=-ui.dot(oa),l=ui.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zo).addScaledVector(oa,f),p}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const i=Hn.dot(this.direction),s=Hn.dot(Hn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,i,s,r){Qo.subVectors(e,t),la.subVectors(i,t),tl.crossVectors(Qo,la);let a=this.direction.dot(tl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,t);const c=o*this.direction.dot(la.crossVectors(ui,la));if(c<0)return null;const l=o*this.direction.dot(Qo.cross(ui));if(l<0||c+l>a)return null;const h=-o*ui.dot(tl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,i,s,r,a,o,c,l,h,u,f,p,g,_,m){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,p,g,_,m)}set(t,e,i,s,r,a,o,c,l,h,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,p=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ng,t,ig)}lookAt(t,e,i){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),fi.crossVectors(i,en),fi.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),fi.crossVectors(i,en)),fi.normalize(),ca.crossVectors(en,fi),s[0]=fi.x,s[4]=ca.x,s[8]=en.x,s[1]=fi.y,s[5]=ca.y,s[9]=en.y,s[2]=fi.z,s[6]=ca.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],y=i[3],v=i[7],S=i[11],E=i[15],M=s[0],R=s[4],P=s[8],x=s[12],b=s[1],C=s[5],N=s[9],B=s[13],T=s[2],D=s[6],F=s[10],V=s[14],W=s[3],H=s[7],Y=s[11],q=s[15];return r[0]=a*M+o*b+c*T+l*W,r[4]=a*R+o*C+c*D+l*H,r[8]=a*P+o*N+c*F+l*Y,r[12]=a*x+o*B+c*V+l*q,r[1]=h*M+u*b+f*T+p*W,r[5]=h*R+u*C+f*D+p*H,r[9]=h*P+u*N+f*F+p*Y,r[13]=h*x+u*B+f*V+p*q,r[2]=g*M+_*b+m*T+d*W,r[6]=g*R+_*C+m*D+d*H,r[10]=g*P+_*N+m*F+d*Y,r[14]=g*x+_*B+m*V+d*q,r[3]=y*M+v*b+S*T+E*W,r[7]=y*R+v*C+S*D+E*H,r[11]=y*P+v*N+S*F+E*Y,r[15]=y*x+v*B+S*V+E*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*p-i*c*p)+_*(+e*c*p-e*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+i*a*p+r*o*h-i*l*h)+d*(-s*o*h-e*c*u+e*o*f+s*a*u-i*a*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],y=u*m*l-_*f*l+_*c*p-o*m*p-u*c*d+o*f*d,v=g*f*l-h*m*l-g*c*p+a*m*p+h*c*d-a*f*d,S=h*_*l-g*u*l+g*o*p-a*_*p-h*o*d+a*u*d,E=g*u*c-h*_*c-g*o*f+a*_*f+h*o*m-a*u*m,M=e*y+i*v+s*S+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/M;return t[0]=y*R,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*R,t[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*d+i*c*d)*R,t[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*p-i*c*p)*R,t[4]=v*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*R,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*p+e*c*p)*R,t[8]=S*R,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*R,t[10]=(a*_*r-g*o*r+g*i*l-e*_*l-a*i*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*p-e*o*p)*R,t[12]=E*R,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*i*c+e*_*c+a*i*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,_=a*h,m=a*u,d=o*u,y=c*l,v=c*h,S=c*u,E=i.x,M=i.y,R=i.z;return s[0]=(1-(_+d))*E,s[1]=(p+S)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(f+d))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*R,s[9]=(m-y)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=gs.set(s[0],s[1],s[2]).length();const a=gs.set(s[4],s[5],s[6]).length(),o=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);const l=1/r,h=1/a,u=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ii){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let p,g;if(o===ii)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===oo)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ii){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*l,p=(i+s)*h;let g,_;if(o===ii)g=(a+r)*u,_=-2*u;else if(o===oo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const gs=new I,yn=new $t,ng=new I(0,0,0),ig=new I(1,1,1),fi=new I,ca=new I,en=new I,nu=new $t,iu=new Ie;class bo{constructor(t=0,e=0,i=0,s=bo.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bo.DEFAULT_ORDER="XYZ";class bc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sg=0;const su=new I,_s=new Ie,Wn=new $t,ha=new I,gr=new I,rg=new I,ag=new Ie,ru=new I(1,0,0),au=new I(0,1,0),ou=new I(0,0,1),og={type:"added"},lg={type:"removed"};class _e extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new I,e=new bo,i=new Ie,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(gr,ha,this.up):Wn.lookAt(ha,gr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(Wn),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(og)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lg)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}_e.DEFAULT_UP=new I(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new I,Xn=new I,el=new I,qn=new I,vs=new I,xs=new I,lu=new I,nl=new I,il=new I,sl=new I;let ua=!1;class pn{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mn.subVectors(s,e),Xn.subVectors(i,e),el.subVectors(t,e);const a=Mn.dot(Mn),o=Mn.dot(Xn),c=Mn.dot(el),l=Xn.dot(Xn),h=Xn.dot(el),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getUV(t,e,i,s,r,a,o,c){return ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ua=!0),this.getInterpolation(t,e,i,s,r,a,o,c)}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static isFrontFacing(t,e,i,s){return Mn.subVectors(i,e),Xn.subVectors(t,e),Mn.cross(Xn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Mn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ua=!0),pn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;vs.subVectors(s,i),xs.subVectors(r,i),nl.subVectors(t,i);const c=vs.dot(nl),l=xs.dot(nl);if(c<=0&&l<=0)return e.copy(i);il.subVectors(t,s);const h=vs.dot(il),u=xs.dot(il);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(vs,a);sl.subVectors(t,r);const p=vs.dot(sl),g=xs.dot(sl);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(xs,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return lu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(lu,o);const d=1/(m+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(vs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},fa={h:0,s:0,l:0};function rl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Gt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Sc(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=rl(a,r,t+1/3),this.g=rl(a,r,t),this.b=rl(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=gd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=$o(t.r),this.g=$o(t.g),this.b=$o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ie.fromWorkingColorSpace(ke.copy(this),t),Math.round(De(ke.r*255,0,255))*65536+Math.round(De(ke.g*255,0,255))*256+Math.round(De(ke.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(ke.copy(this),e);const i=ke.r,s=ke.g,r=ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Pe){ie.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,i=ke.g,s=ke.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(fa);const i=Lr(di.h,fa.h,e),s=Lr(di.s,fa.s,e),r=Lr(di.l,fa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Gt;Gt.NAMES=gd;let cg=0;class Pi extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=_n(),this.name="",this.type="Material",this.blending=qs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Hl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vl&&(i.blendSrc=this.blendSrc),this.blendDst!==Hl&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Sn extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new I,da=new ut;class ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$l,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$l&&(t.usage=this.usage),t}}class wc extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class _d extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let hg=0;const hn=new $t,al=new _e,ys=new I,nn=new oi,_r=new oi,Re=new I;class Ue extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?_d:wc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new te(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(nn.min,_r.min),nn.expandByPoint(Re),Re.addVectors(nn.max,_r.max),nn.expandByPoint(Re)):(nn.expandByPoint(_r.min),nn.expandByPoint(_r.max))}nn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Re.fromBufferAttribute(o,l),c&&(ys.fromBufferAttribute(t,l),Re.add(ys)),s=Math.max(s,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*o),4));const c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<o;b++)l[b]=new I,h[b]=new I;const u=new I,f=new I,p=new I,g=new ut,_=new ut,m=new ut,d=new I,y=new I;function v(b,C,N){u.fromArray(s,b*3),f.fromArray(s,C*3),p.fromArray(s,N*3),g.fromArray(a,b*2),_.fromArray(a,C*2),m.fromArray(a,N*2),f.sub(u),p.sub(u),_.sub(g),m.sub(g);const B=1/(_.x*m.y-m.x*_.y);isFinite(B)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(B),y.copy(p).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(B),l[b].add(d),l[C].add(d),l[N].add(d),h[b].add(y),h[C].add(y),h[N].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let b=0,C=S.length;b<C;++b){const N=S[b],B=N.start,T=N.count;for(let D=B,F=B+T;D<F;D+=3)v(i[D+0],i[D+1],i[D+2])}const E=new I,M=new I,R=new I,P=new I;function x(b){R.fromArray(r,b*3),P.copy(R);const C=l[b];E.copy(C),E.sub(R.multiplyScalar(R.dot(C))).normalize(),M.crossVectors(P,C);const B=M.dot(h[b])<0?-1:1;c[b*4]=E.x,c[b*4+1]=E.y,c[b*4+2]=E.z,c[b*4+3]=B}for(let b=0,C=S.length;b<C;++b){const N=S[b],B=N.start,T=N.count;for(let D=B,F=B+T;D<F;D+=3)x(i[D+0]),x(i[D+1]),x(i[D+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cu=new $t,Fi=new jr,pa=new Rn,hu=new I,Ms=new I,Ss=new I,bs=new I,ol=new I,ma=new I,ga=new ut,_a=new ut,va=new ut,uu=new I,fu=new I,du=new I,xa=new I,ya=new I;class le extends _e{constructor(t=new Ue,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(ol.fromBufferAttribute(u,t),a?ma.addScaledVector(ol,h):ma.addScaledVector(ol.sub(e),h))}e.add(ma)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(pa.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(pa,hu)===null||Fi.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(cu),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,E=v;S<E;S+=3){const M=o.getX(S),R=o.getX(S+1),P=o.getX(S+2);s=Ma(this,d,t,i,l,h,u,M,R,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const y=o.getX(m),v=o.getX(m+1),S=o.getX(m+2);s=Ma(this,a,t,i,l,h,u,y,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,E=v;S<E;S+=3){const M=S,R=S+1,P=S+2;s=Ma(this,d,t,i,l,h,u,M,R,P),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const y=m,v=m+1,S=m+2;s=Ma(this,a,t,i,l,h,u,y,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ug(n,t,e,i,s,r,a,o){let c;if(t.side===Ze?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Ri,o),c===null)return null;ya.copy(o),ya.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ya);return l<e.near||l>e.far?null:{distance:l,point:ya.clone(),object:n}}function Ma(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Ms),n.getVertexPosition(c,Ss),n.getVertexPosition(l,bs);const h=ug(n,t,e,i,Ms,Ss,bs,xa);if(h){s&&(ga.fromBufferAttribute(s,o),_a.fromBufferAttribute(s,c),va.fromBufferAttribute(s,l),h.uv=pn.getInterpolation(xa,Ms,Ss,bs,ga,_a,va,new ut)),r&&(ga.fromBufferAttribute(r,o),_a.fromBufferAttribute(r,c),va.fromBufferAttribute(r,l),h.uv1=pn.getInterpolation(xa,Ms,Ss,bs,ga,_a,va,new ut),h.uv2=h.uv1),a&&(uu.fromBufferAttribute(a,o),fu.fromBufferAttribute(a,c),du.fromBufferAttribute(a,l),h.normal=pn.getInterpolation(xa,Ms,Ss,bs,uu,fu,du,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};pn.getNormal(Ms,Ss,bs,u.normal),h.face=u}return h}class Kr extends Ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,d,y,v,S,E,M,R,P,x){const b=S/R,C=E/P,N=S/2,B=E/2,T=M/2,D=R+1,F=P+1;let V=0,W=0;const H=new I;for(let Y=0;Y<F;Y++){const q=Y*C-B;for(let rt=0;rt<D;rt++){const k=rt*b-N;H[_]=k*y,H[m]=q*v,H[d]=T,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[d]=M>0?1:-1,h.push(H.x,H.y,H.z),u.push(rt/R),u.push(1-Y/P),V+=1}}for(let Y=0;Y<P;Y++)for(let q=0;q<R;q++){const rt=f+q+D*Y,k=f+q+D*(Y+1),K=f+(q+1)+D*(Y+1),Q=f+(q+1)+D*Y;c.push(rt,k,Q),c.push(k,K,Q),W+=6}o.addGroup(p,W,x),p+=W,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function sr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){const t={};for(let e=0;e<n.length;e++){const i=sr(n[e]);for(const s in i)t[s]=i[s]}return t}function fg(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vd(n){return n.getRenderTarget()===null?n.outputColorSpace:ie.workingColorSpace}const dg={clone:sr,merge:$e};var pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cs extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=fg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class xd extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Ge extends xd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Es=1;class gg extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ge(ws,Es,t,e);s.layers=this.layers,this.add(s);const r=new Ge(ws,Es,t,e);r.layers=this.layers,this.add(r);const a=new Ge(ws,Es,t,e);a.layers=this.layers,this.add(a);const o=new Ge(ws,Es,t,e);o.layers=this.layers,this.add(o);const c=new Ge(ws,Es,t,e);c.layers=this.layers,this.add(c);const l=new Ge(ws,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class yd extends Ve{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _g extends ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===es?Pe:on),this.texture=new yd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kr(5,5,5),r=new cs({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:wi});r.uniforms.tEquirect.value=e;const a=new le(s,r),o=e.minFilter;return e.minFilter===Br&&(e.minFilter=an),new gg(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const ll=new I,vg=new I,xg=new Xt;class Gi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ll.subVectors(i,e).cross(vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||xg.getNormalMatrix(t),s=this.coplanarPoint(ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new Rn,Sa=new I;class Ec{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],y=s[13],v=s[14],S=s[15];if(i[0].setComponents(c-r,f-l,m-p,S-d).normalize(),i[1].setComponents(c+r,f+l,m+p,S+d).normalize(),i[2].setComponents(c+a,f+h,m+g,S+y).normalize(),i[3].setComponents(c-a,f-h,m-g,S-y).normalize(),i[4].setComponents(c-o,f-u,m-_,S-v).normalize(),e===ii)i[5].setComponents(c+o,f+u,m+_,S+v).normalize();else if(e===oo)i[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Md(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function yg(n,t){const e=t.isWebGL2,i=new WeakMap;function s(l,h){const u=l.array,f=l.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=n.SHORT;else if(u instanceof Uint32Array)_=n.UNSIGNED_INT;else if(u instanceof Int32Array)_=n.INT;else if(u instanceof Int8Array)_=n.BYTE;else if(u instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){const f=h.array,p=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,l),p.count===-1&&g.length===0&&n.bufferSubData(u,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){const d=g[_];e?n.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}class En extends Ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const y=d*f-a;for(let v=0;v<l;v++){const S=v*u-r;g.push(S,-y,0),_.push(0,0,1),m.push(v/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){const v=y+l*d,S=y+l*(d+1),E=y+1+l*(d+1),M=y+1+l*d;p.push(v,S,M),p.push(S,E,M)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.widthSegments,t.heightSegments)}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`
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
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l_=`#ifdef USE_GRADIENTMAP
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
}`,c_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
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
#endif`,y_=`struct PhysicalMaterial {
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
}`,M_=`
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,R_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N_=`#ifdef USE_MORPHNORMALS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rv=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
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
#endif`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`#include <common>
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
}`,Av=`#if DEPTH_PACKING == 3200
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
}`,Rv=`#define DISTANCE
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
}`,Cv=`#define DISTANCE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Fv=`#define LAMBERT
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
}`,Ov=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Vv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,Wv=`#define STANDARD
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
}`,Xv=`#define STANDARD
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
}`,qv=`#define TOON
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
}`,$v=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Jv=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Mg,alphahash_pars_fragment:Sg,alphamap_fragment:bg,alphamap_pars_fragment:wg,alphatest_fragment:Eg,alphatest_pars_fragment:Tg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Lg,begin_vertex:Pg,beginnormal_vertex:Dg,bsdfs:Ig,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Bg,color_fragment:zg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Hg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:$g,displacementmap_vertex:Yg,emissivemap_fragment:jg,emissivemap_pars_fragment:Kg,colorspace_fragment:Jg,colorspace_pars_fragment:Zg,envmap_fragment:Qg,envmap_common_pars_fragment:t_,envmap_pars_fragment:e_,envmap_pars_vertex:n_,envmap_physical_pars_fragment:p_,envmap_vertex:i_,fog_vertex:s_,fog_pars_vertex:r_,fog_fragment:a_,fog_pars_fragment:o_,gradientmap_pars_fragment:l_,lightmap_fragment:c_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:f_,lights_pars_begin:d_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:__,lights_phong_pars_fragment:v_,lights_physical_fragment:x_,lights_physical_pars_fragment:y_,lights_fragment_begin:M_,lights_fragment_maps:S_,lights_fragment_end:b_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:A_,map_fragment:R_,map_pars_fragment:C_,map_particle_fragment:L_,map_particle_pars_fragment:P_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:I_,morphcolor_vertex:U_,morphnormal_vertex:N_,morphtarget_pars_vertex:F_,morphtarget_vertex:O_,normal_fragment_begin:k_,normal_fragment_maps:B_,normal_pars_fragment:z_,normal_pars_vertex:G_,normal_vertex:V_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:$_,opaque_fragment:Y_,packing:j_,premultiplied_alpha_fragment:K_,project_vertex:J_,dithering_fragment:Z_,dithering_pars_fragment:Q_,roughnessmap_fragment:tv,roughnessmap_pars_fragment:ev,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:sv,shadowmask_pars_fragment:rv,skinbase_vertex:av,skinning_pars_vertex:ov,skinning_vertex:lv,skinnormal_vertex:cv,specularmap_fragment:hv,specularmap_pars_fragment:uv,tonemapping_fragment:fv,tonemapping_pars_fragment:dv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:_v,uv_vertex:vv,worldpos_vertex:xv,background_vert:yv,background_frag:Mv,backgroundCube_vert:Sv,backgroundCube_frag:bv,cube_vert:wv,cube_frag:Ev,depth_vert:Tv,depth_frag:Av,distanceRGBA_vert:Rv,distanceRGBA_frag:Cv,equirect_vert:Lv,equirect_frag:Pv,linedashed_vert:Dv,linedashed_frag:Iv,meshbasic_vert:Uv,meshbasic_frag:Nv,meshlambert_vert:Fv,meshlambert_frag:Ov,meshmatcap_vert:kv,meshmatcap_frag:Bv,meshnormal_vert:zv,meshnormal_frag:Gv,meshphong_vert:Vv,meshphong_frag:Hv,meshphysical_vert:Wv,meshphysical_frag:Xv,meshtoon_vert:qv,meshtoon_frag:$v,points_vert:Yv,points_frag:jv,shadow_vert:Kv,shadow_frag:Jv,sprite_vert:Zv,sprite_frag:Qv},ot={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Un={basic:{uniforms:$e([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:$e([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:$e([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:$e([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:$e([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Gt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:$e([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:$e([ot.points,ot.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:$e([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:$e([ot.common,ot.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:$e([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:$e([ot.sprite,ot.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:$e([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:$e([ot.lights,ot.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Un.physical={uniforms:$e([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const ba={r:0,b:0,g:0};function tx(n,t,e,i,s,r,a){const o=new Gt(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(m,d){let y=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?_(o,c):v&&v.isColor&&(_(v,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Mo)?(h===void 0&&(h=new le(new Kr(1,1,1),new cs({name:"BackgroundCubeMaterial",uniforms:sr(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ie.getTransfer(v.colorSpace)!==he,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new En(2,2),new cs({name:"BackgroundMaterial",uniforms:sr(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,d){m.getRGB(ba,vd(n)),i.buffers.color.setClear(ba.r,ba.g,ba.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),c=d,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(o,c)},render:g}}function ex(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=m(null);let l=c,h=!1;function u(T,D,F,V,W){let H=!1;if(a){const Y=_(V,F,D);l!==Y&&(l=Y,p(l.object)),H=d(T,V,F,W),H&&y(T,V,F,W)}else{const Y=D.wireframe===!0;(l.geometry!==V.id||l.program!==F.id||l.wireframe!==Y)&&(l.geometry=V.id,l.program=F.id,l.wireframe=Y,H=!0)}W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(H||h)&&(h=!1,P(T,D,F,V),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(T){return i.isWebGL2?n.bindVertexArray(T):r.bindVertexArrayOES(T)}function g(T){return i.isWebGL2?n.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function _(T,D,F){const V=F.wireframe===!0;let W=o[T.id];W===void 0&&(W={},o[T.id]=W);let H=W[D.id];H===void 0&&(H={},W[D.id]=H);let Y=H[V];return Y===void 0&&(Y=m(f()),H[V]=Y),Y}function m(T){const D=[],F=[],V=[];for(let W=0;W<s;W++)D[W]=0,F[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:V,object:T,attributes:{},index:null}}function d(T,D,F,V){const W=l.attributes,H=D.attributes;let Y=0;const q=F.getAttributes();for(const rt in q)if(q[rt].location>=0){const K=W[rt];let Q=H[rt];if(Q===void 0&&(rt==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),rt==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;Y++}return l.attributesNum!==Y||l.index!==V}function y(T,D,F,V){const W={},H=D.attributes;let Y=0;const q=F.getAttributes();for(const rt in q)if(q[rt].location>=0){let K=H[rt];K===void 0&&(rt==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),rt==="instanceColor"&&T.instanceColor&&(K=T.instanceColor));const Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),W[rt]=Q,Y++}l.attributes=W,l.attributesNum=Y,l.index=V}function v(){const T=l.newAttributes;for(let D=0,F=T.length;D<F;D++)T[D]=0}function S(T){E(T,0)}function E(T,D){const F=l.newAttributes,V=l.enabledAttributes,W=l.attributeDivisors;F[T]=1,V[T]===0&&(n.enableVertexAttribArray(T),V[T]=1),W[T]!==D&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,D),W[T]=D)}function M(){const T=l.newAttributes,D=l.enabledAttributes;for(let F=0,V=D.length;F<V;F++)D[F]!==T[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function R(T,D,F,V,W,H,Y){Y===!0?n.vertexAttribIPointer(T,D,F,W,H):n.vertexAttribPointer(T,D,F,V,W,H)}function P(T,D,F,V){if(i.isWebGL2===!1&&(T.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const W=V.attributes,H=F.getAttributes(),Y=D.defaultAttributeValues;for(const q in H){const rt=H[q];if(rt.location>=0){let k=W[q];if(k===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){const K=k.normalized,Q=k.itemSize,J=e.get(k);if(J===void 0)continue;const tt=J.buffer,xt=J.type,yt=J.bytesPerElement,gt=i.isWebGL2===!0&&(xt===n.INT||xt===n.UNSIGNED_INT||k.gpuType===nd);if(k.isInterleavedBufferAttribute){const It=k.data,G=It.stride,Qt=k.offset;if(It.isInstancedInterleavedBuffer){for(let _t=0;_t<rt.locationSize;_t++)E(rt.location+_t,It.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let _t=0;_t<rt.locationSize;_t++)S(rt.location+_t);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let _t=0;_t<rt.locationSize;_t++)R(rt.location+_t,Q/rt.locationSize,xt,K,G*yt,(Qt+Q/rt.locationSize*_t)*yt,gt)}else{if(k.isInstancedBufferAttribute){for(let It=0;It<rt.locationSize;It++)E(rt.location+It,k.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let It=0;It<rt.locationSize;It++)S(rt.location+It);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let It=0;It<rt.locationSize;It++)R(rt.location+It,Q/rt.locationSize,xt,K,Q*yt,Q/rt.locationSize*It*yt,gt)}}else if(Y!==void 0){const K=Y[q];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(rt.location,K);break;case 3:n.vertexAttrib3fv(rt.location,K);break;case 4:n.vertexAttrib4fv(rt.location,K);break;default:n.vertexAttrib1fv(rt.location,K)}}}}M()}function x(){N();for(const T in o){const D=o[T];for(const F in D){const V=D[F];for(const W in V)g(V[W].object),delete V[W];delete D[F]}delete o[T]}}function b(T){if(o[T.id]===void 0)return;const D=o[T.id];for(const F in D){const V=D[F];for(const W in V)g(V[W].object),delete V[W];delete D[F]}delete o[T.id]}function C(T){for(const D in o){const F=o[D];if(F[T.id]===void 0)continue;const V=F[T.id];for(const W in V)g(V[W].object),delete V[W];delete F[T.id]}}function N(){B(),h=!0,l!==c&&(l=c,p(l.object))}function B(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:B,dispose:x,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:S,disableUnusedAttributes:M}}function nx(n,t,e,i){const s=i.isWebGL2;let r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function ix(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,S=a||t.has("OES_texture_float"),E=v&&S,M=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:E,maxSamples:M}}function sx(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Gi,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:i,v=y*4;let S=d.clippingState||null;c.value=S,S=h(g,f,v,p);for(let E=0;E!==v;++E)S[E]=e[E];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const d=p+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,S=p;v!==_;++v,S+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function rx(n){let t=new WeakMap;function e(a,o){return o===Wl?a.mapping=tr:o===Xl&&(a.mapping=er),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Wl||o===Xl)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new _g(c.height/2);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Sd extends xd{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Bs=4,pu=[.125,.215,.35,.446,.526,.582],Xi=20,cl=new Sd,mu=new Gt;let hl=null,ul=0,fl=0;const Vi=(1+Math.sqrt(5))/2,Ts=1/Vi,gu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Vi,Ts),new I(0,Vi,-Ts),new I(Ts,0,Vi),new I(-Ts,0,Vi),new I(Vi,Ts,0),new I(-Vi,Ts,0)];class Kl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hl,ul,fl),t.scissorTest=!1,wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:zr,format:gn,colorSpace:ai,depthBuffer:!1},s=_u(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ax(r)),this._blurMaterial=ox(r,t,e)}return s}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,cl)}_sceneToCubeUV(t,e,i,s){const o=new Ge(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(mu),h.toneMapping=Ei,h.autoClear=!1;const p=new Sn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new le(new Kr,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(mu),_=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):y===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const v=this._cubeSize;wa(s,y*v,d>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;wa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,cl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gu[(s-1)%gu.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new le(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const d=[];let y=0;for(let R=0;R<Xi;++R){const P=R/_,x=Math.exp(-P*P/2);d.push(x),R===0?y+=x:R<m&&(y+=2*x)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const S=this._sizeLods[s],E=3*S*(s>v-Bs?s-v+Bs:0),M=4*(this._cubeSize-S);wa(e,E,M,3*S,2*S),c.setRenderTarget(e),c.render(u,cl)}}function ax(n){const t=[],e=[],i=[];let s=n;const r=n-Bs+1+pu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Bs?c=pu[a-n+Bs-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,y=new Float32Array(_*g*p),v=new Float32Array(m*g*p),S=new Float32Array(d*g*p);for(let M=0;M<p;M++){const R=M%3*2/3-1,P=M>2?0:-1,x=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(x,_*g*M),v.set(f,m*g*M);const b=[M,M,M,M,M,M];S.set(b,d*g*M)}const E=new Ue;E.setAttribute("position",new ln(y,_)),E.setAttribute("uv",new ln(v,m)),E.setAttribute("faceIndex",new ln(S,d)),t.push(E),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _u(n,t,e){const i=new ls(n,t,e);return i.texture.mapping=Mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ox(n,t,e){const i=new Float32Array(Xi),s=new I(0,1,0);return new cs({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function vu(){return new cs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function xu(){return new cs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function lx(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Wl||c===Xl,h=c===tr||c===er;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Kl(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Kl(n));const f=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function cx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hx(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let v=0,S=y.length;v<S;v+=3){const E=y[v+0],M=y[v+1],R=y[v+2];f.push(E,M,M,R,R,E)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,S=y.length/3-1;v<S;v+=3){const E=v+0,M=v+1,R=v+2;f.push(E,M,M,R,R,E)}}else return;const m=new(fd(f)?_d:wc)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function ux(n,t,e,i){const s=i.isWebGL2;let r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,g){n.drawElements(r,g,o,p*c),e.update(g,r,1)}function u(p,g,_){if(_===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,o,p*c,_),e.update(g,r,_)}function f(p,g,_){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<_;d++)this.render(p[d]/c,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,_);let d=0;for(let y=0;y<_;y++)d+=g[y];e.update(d,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function fx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dx(n,t){return n[0]-t[0]}function px(n,t){return Math.abs(t[1])-Math.abs(n[1])}function mx(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,a=new se,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){const f=l.morphTargetInfluences;if(t.isWebGL2===!0){const p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0;let _=r.get(h);if(_===void 0||_.count!==g){let T=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",T)};_!==void 0&&_.texture.dispose();const y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let P=0;y===!0&&(P=1),v===!0&&(P=2),S===!0&&(P=3);let x=h.attributes.position.count*P,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const C=new Float32Array(x*b*4*g),N=new md(C,x,b,g);N.type=ni,N.needsUpdate=!0;const B=P*4;for(let D=0;D<g;D++){const F=E[D],V=M[D],W=R[D],H=x*b*4*D;for(let Y=0;Y<F.count;Y++){const q=Y*B;y===!0&&(a.fromBufferAttribute(F,Y),C[H+q+0]=a.x,C[H+q+1]=a.y,C[H+q+2]=a.z,C[H+q+3]=0),v===!0&&(a.fromBufferAttribute(V,Y),C[H+q+4]=a.x,C[H+q+5]=a.y,C[H+q+6]=a.z,C[H+q+7]=0),S===!0&&(a.fromBufferAttribute(W,Y),C[H+q+8]=a.x,C[H+q+9]=a.y,C[H+q+10]=a.z,C[H+q+11]=W.itemSize===4?a.w:1)}}_={count:g,texture:N,size:new ut(x,b)},r.set(h,_),h.addEventListener("dispose",T)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];const d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",d),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{const p=f===void 0?0:f.length;let g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let v=0;v<p;v++)g[v]=[v,0];i[h.id]=g}for(let v=0;v<p;v++){const S=g[v];S[0]=v,S[1]=f[v]}g.sort(px);for(let v=0;v<8;v++)v<p&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(dx);const _=h.morphAttributes.position,m=h.morphAttributes.normal;let d=0;for(let v=0;v<8;v++){const S=o[v],E=S[0],M=S[1];E!==Number.MAX_SAFE_INTEGER&&M?(_&&h.getAttribute("morphTarget"+v)!==_[E]&&h.setAttribute("morphTarget"+v,_[E]),m&&h.getAttribute("morphNormal"+v)!==m[E]&&h.setAttribute("morphNormal"+v,m[E]),s[v]=M,d+=M):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}const y=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function gx(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class bd extends Ve{constructor(t,e,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:ts,h!==ts&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ts&&(i=vi),i===void 0&&h===nr&&(i=Qi),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ne,this.minFilter=c!==void 0?c:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const wd=new Ve,Ed=new bd(1,1);Ed.compareFunction=ud;const Td=new md,Ad=new tg,Rd=new yd,yu=[],Mu=[],Su=new Float32Array(16),bu=new Float32Array(9),wu=new Float32Array(4);function lr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function we(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wo(n,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _x(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function Mx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),Ee(e,i)}}function Sx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;bu.set(i),n.uniformMatrix3fv(this.addr,!1,bu),Ee(e,i)}}function bx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;Su.set(i),n.uniformMatrix4fv(this.addr,!1,Su),Ee(e,i)}}function wx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function Tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function Ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function Rx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function Lx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function Px(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function Dx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?Ed:wd;e.setTexture2D(t||r,s)}function Ix(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ad,s)}function Ux(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Rd,s)}function Nx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Td,s)}function Fx(n){switch(n){case 5126:return _x;case 35664:return vx;case 35665:return xx;case 35666:return yx;case 35674:return Mx;case 35675:return Sx;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Ex;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Lx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Nx}}function Ox(n,t){n.uniform1fv(this.addr,t)}function kx(n,t){const e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bx(n,t){const e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function zx(n,t){const e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function Gx(n,t){const e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vx(n,t){const e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hx(n,t){const e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wx(n,t){n.uniform1iv(this.addr,t)}function Xx(n,t){n.uniform2iv(this.addr,t)}function qx(n,t){n.uniform3iv(this.addr,t)}function $x(n,t){n.uniform4iv(this.addr,t)}function Yx(n,t){n.uniform1uiv(this.addr,t)}function jx(n,t){n.uniform2uiv(this.addr,t)}function Kx(n,t){n.uniform3uiv(this.addr,t)}function Jx(n,t){n.uniform4uiv(this.addr,t)}function Zx(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wd,r[a])}function Qx(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ad,r[a])}function ty(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rd,r[a])}function ey(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Td,r[a])}function ny(n){switch(n){case 5126:return Ox;case 35664:return kx;case 35665:return Bx;case 35666:return zx;case 35674:return Gx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return $x;case 5125:return Yx;case 36294:return jx;case 36295:return Kx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ey}}class iy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fx(e.type)}}class sy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ny(e.type)}}class ry{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const dl=/(\w+)(\])?(\[|\.)?/g;function Eu(n,t){n.seq.push(t),n.map[t.id]=t}function ay(n,t,e){const i=n.name,s=i.length;for(dl.lastIndex=0;;){const r=dl.exec(i),a=dl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Eu(e,l===void 0?new iy(o,n,t):new sy(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ry(o),Eu(e,u)),e=u}}}class ja{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ay(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Tu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const oy=37297;let ly=0;function cy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function hy(n){const t=ie.getPrimaries(ie.workingColorSpace),e=ie.getPrimaries(n);let i;switch(t===e?i="":t===ao&&e===ro?i="LinearDisplayP3ToLinearSRGB":t===ro&&e===ao&&(i="LinearSRGBToLinearDisplayP3"),n){case ai:case So:return[i,"LinearTransferOETF"];case Pe:case Mc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Au(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cy(n.getShaderSource(t),a)}else return s}function uy(n,t){const e=hy(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fy(n,t){let e;switch(t){case c0:e="Linear";break;case h0:e="Reinhard";break;case u0:e="OptimizedCineon";break;case td:e="ACESFilmic";break;case d0:e="AgX";break;case f0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function dy(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zs).join(`
`)}function py(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zs).join(`
`)}function my(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function zs(n){return n!==""}function Ru(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(n){return n.replace(_y,xy)}const vy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function xy(n,t){let e=zt[t];if(e===void 0){const i=vy.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}const yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(n){return n.replace(yy,My)}function My(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function by(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===er&&(t="ENVMAP_MODE_REFRACTION"),t}function Ey(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qf:t="ENVMAP_BLENDING_MULTIPLY";break;case o0:t="ENVMAP_BLENDING_MIX";break;case l0:t="ENVMAP_BLENDING_ADD";break}return t}function Ty(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ay(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Sy(e),l=by(e),h=wy(e),u=Ey(e),f=Ty(e),p=e.isWebGL2?"":dy(e),g=py(e),_=my(r),m=s.createProgram();let d,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(zs).join(`
`),d.length>0&&(d+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(zs).join(`
`),y.length>0&&(y+=`
`)):(d=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),y=[p,Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?zt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,uy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=Jl(a),a=Ru(a,e),a=Cu(a,e),o=Jl(o),o=Ru(o,e),o=Cu(o,e),a=Lu(a),o=Lu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const S=v+d+a,E=v+y+o,M=Tu(s,s.VERTEX_SHADER,S),R=Tu(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function P(N){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(m).trim(),T=s.getShaderInfoLog(M).trim(),D=s.getShaderInfoLog(R).trim();let F=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,R);else{const W=Au(s,M,"vertex"),H=Au(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+W+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(T===""||D==="")&&(V=!1);V&&(N.diagnostics={runnable:F,programLog:B,vertexShader:{log:T,prefix:d},fragmentShader:{log:D,prefix:y}})}s.deleteShader(M),s.deleteShader(R),x=new ja(s,m),b=gy(s,m)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,oy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ly++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}let Ry=0;class Cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ly(t),e.set(t,i)),i}}class Ly{constructor(t){this.id=Ry++,this.code=t,this.usedTimes=0}}function Py(n,t,e,i,s,r,a){const o=new bc,c=new Cy,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function m(x,b,C,N,B){const T=N.fog,D=B.geometry,F=x.isMeshStandardMaterial?N.environment:null,V=(x.isMeshStandardMaterial?e:t).get(x.envMap||F),W=V&&V.mapping===Mo?V.image.height:null,H=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=Y!==void 0?Y.length:0;let rt=0;D.morphAttributes.position!==void 0&&(rt=1),D.morphAttributes.normal!==void 0&&(rt=2),D.morphAttributes.color!==void 0&&(rt=3);let k,K,Q,J;if(H){const He=Un[H];k=He.vertexShader,K=He.fragmentShader}else k=x.vertexShader,K=x.fragmentShader,c.update(x),Q=c.getVertexShaderID(x),J=c.getFragmentShaderID(x);const tt=n.getRenderTarget(),xt=B.isInstancedMesh===!0,yt=B.isBatchedMesh===!0,gt=!!x.map,It=!!x.matcap,G=!!V,Qt=!!x.aoMap,_t=!!x.lightMap,bt=!!x.bumpMap,vt=!!x.normalMap,ce=!!x.displacementMap,Tt=!!x.emissiveMap,L=!!x.metalnessMap,w=!!x.roughnessMap,O=x.anisotropy>0,nt=x.clearcoat>0,et=x.iridescence>0,it=x.sheen>0,mt=x.transmission>0,lt=O&&!!x.anisotropyMap,ft=nt&&!!x.clearcoatMap,Et=nt&&!!x.clearcoatNormalMap,wt=nt&&!!x.clearcoatRoughnessMap,st=et&&!!x.iridescenceMap,qt=et&&!!x.iridescenceThicknessMap,Ut=it&&!!x.sheenColorMap,At=it&&!!x.sheenRoughnessMap,St=!!x.specularMap,pt=!!x.specularColorMap,Ft=!!x.specularIntensityMap,Zt=mt&&!!x.transmissionMap,ue=mt&&!!x.thicknessMap,Ht=!!x.gradientMap,at=!!x.alphaMap,U=x.alphaTest>0,ct=!!x.alphaHash,ht=!!x.extensions,Pt=!!D.attributes.uv1,Rt=!!D.attributes.uv2,re=!!D.attributes.uv3;let ae=Ei;return x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ae=n.toneMapping),{isWebGL2:h,shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:k,fragmentShader:K,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:yt,instancing:xt,instancingColor:xt&&B.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ai,map:gt,matcap:It,envMap:G,envMapMode:G&&V.mapping,envMapCubeUVHeight:W,aoMap:Qt,lightMap:_t,bumpMap:bt,normalMap:vt,displacementMap:f&&ce,emissiveMap:Tt,normalMapObjectSpace:vt&&x.normalMapType===A0,normalMapTangentSpace:vt&&x.normalMapType===hd,metalnessMap:L,roughnessMap:w,anisotropy:O,anisotropyMap:lt,clearcoat:nt,clearcoatMap:ft,clearcoatNormalMap:Et,clearcoatRoughnessMap:wt,iridescence:et,iridescenceMap:st,iridescenceThicknessMap:qt,sheen:it,sheenColorMap:Ut,sheenRoughnessMap:At,specularMap:St,specularColorMap:pt,specularIntensityMap:Ft,transmission:mt,transmissionMap:Zt,thicknessMap:ue,gradientMap:Ht,opaque:x.transparent===!1&&x.blending===qs,alphaMap:at,alphaTest:U,alphaHash:ct,combine:x.combine,mapUv:gt&&_(x.map.channel),aoMapUv:Qt&&_(x.aoMap.channel),lightMapUv:_t&&_(x.lightMap.channel),bumpMapUv:bt&&_(x.bumpMap.channel),normalMapUv:vt&&_(x.normalMap.channel),displacementMapUv:ce&&_(x.displacementMap.channel),emissiveMapUv:Tt&&_(x.emissiveMap.channel),metalnessMapUv:L&&_(x.metalnessMap.channel),roughnessMapUv:w&&_(x.roughnessMap.channel),anisotropyMapUv:lt&&_(x.anisotropyMap.channel),clearcoatMapUv:ft&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(x.sheenRoughnessMap.channel),specularMapUv:St&&_(x.specularMap.channel),specularColorMapUv:pt&&_(x.specularColorMap.channel),specularIntensityMapUv:Ft&&_(x.specularIntensityMap.channel),transmissionMapUv:Zt&&_(x.transmissionMap.channel),thicknessMapUv:ue&&_(x.thicknessMap.channel),alphaMapUv:at&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||O),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Pt,vertexUv2s:Rt,vertexUv3s:re,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(gt||at),fog:!!T,useFog:x.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,useLegacyLights:n._useLegacyLights,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===Ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ht&&x.extensions.derivatives===!0,extensionFragDepth:ht&&x.extensions.fragDepth===!0,extensionDrawBuffers:ht&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&x.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function d(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(y(b,x),v(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function v(x,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function S(x){const b=g[x.type];let C;if(b){const N=Un[b];C=dg.clone(N.uniforms)}else C=x.uniforms;return C}function E(x,b){let C;for(let N=0,B=l.length;N<B;N++){const T=l[N];if(T.cacheKey===b){C=T,++C.usedTimes;break}}return C===void 0&&(C=new Ay(n,b,x,r),l.push(C)),C}function M(x){if(--x.usedTimes===0){const b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),x.destroy()}}function R(x){c.remove(x)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:E,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:P}}function Dy(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Iy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Du(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Iu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Iy),i.length>1&&i.sort(f||Du),s.length>1&&s.sort(f||Du)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Uy(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Iu,n.set(i,[a])):s>=r.length?(a=new Iu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ny(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Fy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Oy=0;function ky(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function By(n,t){const e=new Ny,i=Fy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);const r=new I,a=new $t,o=new $t;function c(h,u){let f=0,p=0,g=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let _=0,m=0,d=0,y=0,v=0,S=0,E=0,M=0,R=0,P=0,x=0;h.sort(ky);const b=u===!0?Math.PI:1;for(let N=0,B=h.length;N<B;N++){const T=h[N],D=T.color,F=T.intensity,V=T.distance,W=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=D.r*F*b,p+=D.g*F*b,g+=D.b*F*b;else if(T.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(T.sh.coefficients[H],F);x++}else if(T.isDirectionalLight){const H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity*b),T.castShadow){const Y=T.shadow,q=i.get(T);q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,s.directionalShadow[_]=q,s.directionalShadowMap[_]=W,s.directionalShadowMatrix[_]=T.shadow.matrix,S++}s.directional[_]=H,_++}else if(T.isSpotLight){const H=e.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(D).multiplyScalar(F*b),H.distance=V,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,s.spot[d]=H;const Y=T.shadow;if(T.map&&(s.spotLightMap[R]=T.map,R++,Y.updateMatrices(T),T.castShadow&&P++),s.spotLightMatrix[d]=Y.matrix,T.castShadow){const q=i.get(T);q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,s.spotShadow[d]=q,s.spotShadowMap[d]=W,M++}d++}else if(T.isRectAreaLight){const H=e.get(T);H.color.copy(D).multiplyScalar(F),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),s.rectArea[y]=H,y++}else if(T.isPointLight){const H=e.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity*b),H.distance=T.distance,H.decay=T.decay,T.castShadow){const Y=T.shadow,q=i.get(T);q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,s.pointShadow[m]=q,s.pointShadowMap[m]=W,s.pointShadowMatrix[m]=T.shadow.matrix,E++}s.point[m]=H,m++}else if(T.isHemisphereLight){const H=e.get(T);H.skyColor.copy(T.color).multiplyScalar(F*b),H.groundColor.copy(T.groundColor).multiplyScalar(F*b),s.hemi[v]=H,v++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;const C=s.hash;(C.directionalLength!==_||C.pointLength!==m||C.spotLength!==d||C.rectAreaLength!==y||C.hemiLength!==v||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==M||C.numSpotMaps!==R||C.numLightProbes!==x)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=M,s.spotShadowMap.length=M,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=M+R-P,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=x,C.directionalLength=_,C.pointLength=m,C.spotLength=d,C.rectAreaLength=y,C.hemiLength=v,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=M,C.numSpotMaps=R,C.numLightProbes=x,s.version=Oy++)}function l(h,u){let f=0,p=0,g=0,_=0,m=0;const d=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){const S=h[y];if(S.isDirectionalLight){const E=s.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),f++}else if(S.isSpotLight){const E=s.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(S.isRectAreaLight){const E=s.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),o.identity(),a.copy(S.matrixWorld),a.premultiply(d),o.extractRotation(a),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const E=s.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const E=s.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:c,setupView:l,state:s}}function Uu(n,t){const e=new By(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function zy(n,t){let e=new WeakMap;function i(r,a=0){const o=e.get(r);let c;return o===void 0?(c=new Uu(n,t),e.set(r,[c])):a>=o.length?(c=new Uu(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}class Gy extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vy extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`;function Xy(n,t,e){let i=new Ec;const s=new ut,r=new ut,a=new se,o=new Gy({depthPacking:T0}),c=new Vy,l={},h=e.maxTextureSize,u={[Ri]:Ze,[Ze]:Ri,[ze]:ze},f=new cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Hy,fragmentShader:Wy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let d=this.type;this.render=function(M,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const x=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(wi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=d!==jn&&this.type===jn,T=d===jn&&this.type!==jn;for(let D=0,F=M.length;D<F;D++){const V=M[D],W=V.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const H=W.getFrameExtents();if(s.multiply(H),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,W.mapSize.y=r.y)),W.map===null||B===!0||T===!0){const q=this.type!==jn?{minFilter:Ne,magFilter:Ne}:{};W.map!==null&&W.map.dispose(),W.map=new ls(s.x,s.y,q),W.map.texture.name=V.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const Y=W.getViewportCount();for(let q=0;q<Y;q++){const rt=W.getViewport(q);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),N.viewport(a),W.updateMatrices(V,q),i=W.getFrustum(),S(R,P,W.camera,V,this.type)}W.isPointLightShadow!==!0&&this.type===jn&&y(W,P),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(x,b,C)};function y(M,R){const P=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ls(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,P,p,_,null)}function v(M,R,P,x){let b=null;const C=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=P.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=b.uuid,B=R.uuid;let T=l[N];T===void 0&&(T={},l[N]=T);let D=T[B];D===void 0&&(D=b.clone(),T[B]=D,R.addEventListener("dispose",E)),b=D}if(b.visible=R.visible,b.wireframe=R.wireframe,x===jn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=n.properties.get(b);N.light=P}return b}function S(M,R,P,x,b){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===jn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);const B=t.update(M),T=M.material;if(Array.isArray(T)){const D=B.groups;for(let F=0,V=D.length;F<V;F++){const W=D[F],H=T[W.materialIndex];if(H&&H.visible){const Y=v(M,H,x,b);M.onBeforeShadow(n,M,R,P,B,Y,W),n.renderBufferDirect(P,null,B,Y,M,W),M.onAfterShadow(n,M,R,P,B,Y,W)}}}else if(T.visible){const D=v(M,T,x,b);M.onBeforeShadow(n,M,R,P,B,D,null),n.renderBufferDirect(P,null,B,D,M,null),M.onAfterShadow(n,M,R,P,B,D,null)}}const N=M.children;for(let B=0,T=N.length;B<T;B++)S(N[B],R,P,x,b)}function E(M){M.target.removeEventListener("dispose",E);for(const P in l){const x=l[P],b=M.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}function qy(n,t,e){const i=e.isWebGL2;function s(){let U=!1;const ct=new se;let ht=null;const Pt=new se(0,0,0,0);return{setMask:function(Rt){ht!==Rt&&!U&&(n.colorMask(Rt,Rt,Rt,Rt),ht=Rt)},setLocked:function(Rt){U=Rt},setClear:function(Rt,re,ae,Te,He){He===!0&&(Rt*=Te,re*=Te,ae*=Te),ct.set(Rt,re,ae,Te),Pt.equals(ct)===!1&&(n.clearColor(Rt,re,ae,Te),Pt.copy(ct))},reset:function(){U=!1,ht=null,Pt.set(-1,0,0,0)}}}function r(){let U=!1,ct=null,ht=null,Pt=null;return{setTest:function(Rt){Rt?yt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Rt){ct!==Rt&&!U&&(n.depthMask(Rt),ct=Rt)},setFunc:function(Rt){if(ht!==Rt){switch(Rt){case t0:n.depthFunc(n.NEVER);break;case e0:n.depthFunc(n.ALWAYS);break;case n0:n.depthFunc(n.LESS);break;case to:n.depthFunc(n.LEQUAL);break;case i0:n.depthFunc(n.EQUAL);break;case s0:n.depthFunc(n.GEQUAL);break;case r0:n.depthFunc(n.GREATER);break;case a0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Rt}},setLocked:function(Rt){U=Rt},setClear:function(Rt){Pt!==Rt&&(n.clearDepth(Rt),Pt=Rt)},reset:function(){U=!1,ct=null,ht=null,Pt=null}}}function a(){let U=!1,ct=null,ht=null,Pt=null,Rt=null,re=null,ae=null,Te=null,He=null;return{setTest:function(oe){U||(oe?yt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(oe){ct!==oe&&!U&&(n.stencilMask(oe),ct=oe)},setFunc:function(oe,We,Cn){(ht!==oe||Pt!==We||Rt!==Cn)&&(n.stencilFunc(oe,We,Cn),ht=oe,Pt=We,Rt=Cn)},setOp:function(oe,We,Cn){(re!==oe||ae!==We||Te!==Cn)&&(n.stencilOp(oe,We,Cn),re=oe,ae=We,Te=Cn)},setLocked:function(oe){U=oe},setClear:function(oe){He!==oe&&(n.clearStencil(oe),He=oe)},reset:function(){U=!1,ct=null,ht=null,Pt=null,Rt=null,re=null,ae=null,Te=null,He=null}}}const o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap;let f={},p={},g=new WeakMap,_=[],m=null,d=!1,y=null,v=null,S=null,E=null,M=null,R=null,P=null,x=new Gt(0,0,0),b=0,C=!1,N=null,B=null,T=null,D=null,F=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,H=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=H>=1):Y.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=H>=2);let q=null,rt={};const k=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),Q=new se().fromArray(k),J=new se().fromArray(K);function tt(U,ct,ht,Pt){const Rt=new Uint8Array(4),re=n.createTexture();n.bindTexture(U,re),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<ht;ae++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(ct,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(ct+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return re}const xt={};xt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(xt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),yt(n.DEPTH_TEST),c.setFunc(to),Tt(!1),L(ph),yt(n.CULL_FACE),vt(wi);function yt(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function gt(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function It(U,ct){return p[U]!==ct?(n.bindFramebuffer(U,ct),p[U]=ct,i&&(U===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ct)),!0):!1}function G(U,ct){let ht=_,Pt=!1;if(U)if(ht=g.get(ct),ht===void 0&&(ht=[],g.set(ct,ht)),U.isWebGLMultipleRenderTargets){const Rt=U.texture;if(ht.length!==Rt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let re=0,ae=Rt.length;re<ae;re++)ht[re]=n.COLOR_ATTACHMENT0+re;ht.length=Rt.length,Pt=!0}}else ht[0]!==n.COLOR_ATTACHMENT0&&(ht[0]=n.COLOR_ATTACHMENT0,Pt=!0);else ht[0]!==n.BACK&&(ht[0]=n.BACK,Pt=!0);Pt&&(e.isWebGL2?n.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function Qt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}const _t={[Wi]:n.FUNC_ADD,[Bm]:n.FUNC_SUBTRACT,[zm]:n.FUNC_REVERSE_SUBTRACT};if(i)_t[_h]=n.MIN,_t[vh]=n.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(_t[_h]=U.MIN_EXT,_t[vh]=U.MAX_EXT)}const bt={[Gm]:n.ZERO,[Vm]:n.ONE,[Hm]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[jm]:n.SRC_ALPHA_SATURATE,[$m]:n.DST_COLOR,[Xm]:n.DST_ALPHA,[Wm]:n.ONE_MINUS_SRC_COLOR,[Hl]:n.ONE_MINUS_SRC_ALPHA,[Ym]:n.ONE_MINUS_DST_COLOR,[qm]:n.ONE_MINUS_DST_ALPHA,[Km]:n.CONSTANT_COLOR,[Jm]:n.ONE_MINUS_CONSTANT_COLOR,[Zm]:n.CONSTANT_ALPHA,[Qm]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(U,ct,ht,Pt,Rt,re,ae,Te,He,oe){if(U===wi){d===!0&&(gt(n.BLEND),d=!1);return}if(d===!1&&(yt(n.BLEND),d=!0),U!==km){if(U!==y||oe!==C){if((v!==Wi||M!==Wi)&&(n.blendEquation(n.FUNC_ADD),v=Wi,M=Wi),oe)switch(U){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gl:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,E=null,R=null,P=null,x.set(0,0,0),b=0,y=U,C=oe}return}Rt=Rt||ct,re=re||ht,ae=ae||Pt,(ct!==v||Rt!==M)&&(n.blendEquationSeparate(_t[ct],_t[Rt]),v=ct,M=Rt),(ht!==S||Pt!==E||re!==R||ae!==P)&&(n.blendFuncSeparate(bt[ht],bt[Pt],bt[re],bt[ae]),S=ht,E=Pt,R=re,P=ae),(Te.equals(x)===!1||He!==b)&&(n.blendColor(Te.r,Te.g,Te.b,He),x.copy(Te),b=He),y=U,C=!1}function ce(U,ct){U.side===ze?gt(n.CULL_FACE):yt(n.CULL_FACE);let ht=U.side===Ze;ct&&(ht=!ht),Tt(ht),U.blending===qs&&U.transparent===!1?vt(wi):vt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);const Pt=U.stencilWrite;l.setTest(Pt),Pt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),O(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(U){N!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),N=U)}function L(U){U!==Fm?(yt(n.CULL_FACE),U!==B&&(U===ph?n.cullFace(n.BACK):U===Om?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),B=U}function w(U){U!==T&&(W&&n.lineWidth(U),T=U)}function O(U,ct,ht){U?(yt(n.POLYGON_OFFSET_FILL),(D!==ct||F!==ht)&&(n.polygonOffset(ct,ht),D=ct,F=ht)):gt(n.POLYGON_OFFSET_FILL)}function nt(U){U?yt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function et(U){U===void 0&&(U=n.TEXTURE0+V-1),q!==U&&(n.activeTexture(U),q=U)}function it(U,ct,ht){ht===void 0&&(q===null?ht=n.TEXTURE0+V-1:ht=q);let Pt=rt[ht];Pt===void 0&&(Pt={type:void 0,texture:void 0},rt[ht]=Pt),(Pt.type!==U||Pt.texture!==ct)&&(q!==ht&&(n.activeTexture(ht),q=ht),n.bindTexture(U,ct||xt[U]),Pt.type=U,Pt.texture=ct)}function mt(){const U=rt[q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){Q.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function Zt(U){J.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function ue(U,ct){let ht=u.get(ct);ht===void 0&&(ht=new WeakMap,u.set(ct,ht));let Pt=ht.get(U);Pt===void 0&&(Pt=n.getUniformBlockIndex(ct,U.name),ht.set(U,Pt))}function Ht(U,ct){const Pt=u.get(ct).get(U);h.get(ct)!==Pt&&(n.uniformBlockBinding(ct,Pt,U.__bindingPointIndex),h.set(ct,Pt))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},q=null,rt={},p={},g=new WeakMap,_=[],m=null,d=!1,y=null,v=null,S=null,E=null,M=null,R=null,P=null,x=new Gt(0,0,0),b=0,C=!1,N=null,B=null,T=null,D=null,F=null,Q.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:yt,disable:gt,bindFramebuffer:It,drawBuffers:G,useProgram:Qt,setBlending:vt,setMaterial:ce,setFlipSided:Tt,setCullFace:L,setLineWidth:w,setPolygonOffset:O,setScissorTest:nt,activeTexture:et,bindTexture:it,unbindTexture:mt,compressedTexImage2D:lt,compressedTexImage3D:ft,texImage2D:St,texImage3D:pt,updateUBOMapping:ue,uniformBlockBinding:Ht,texStorage2D:Ut,texStorage3D:At,texSubImage2D:Et,texSubImage3D:wt,compressedTexSubImage2D:st,compressedTexSubImage3D:qt,scissor:Ft,viewport:Zt,reset:at}}function $y(n,t,e,i,s,r,a){const o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):Gr("canvas")}function _(L,w,O,nt){let et=1;if((L.width>nt||L.height>nt)&&(et=nt/Math.max(L.width,L.height)),et<1||w===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const it=w?lo:Math.floor,mt=it(et*L.width),lt=it(et*L.height);u===void 0&&(u=g(mt,lt));const ft=O?g(mt,lt):u;return ft.width=mt,ft.height=lt,ft.getContext("2d").drawImage(L,0,0,mt,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+mt+"x"+lt+")."),ft}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function m(L){return jl(L.width)&&jl(L.height)}function d(L){return o?!1:L.wrapS!==An||L.wrapT!==An||L.minFilter!==Ne&&L.minFilter!==an}function y(L,w){return L.generateMipmaps&&w&&L.minFilter!==Ne&&L.minFilter!==an}function v(L){n.generateMipmap(L)}function S(L,w,O,nt,et=!1){if(o===!1)return w;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let it=w;if(w===n.RED&&(O===n.FLOAT&&(it=n.R32F),O===n.HALF_FLOAT&&(it=n.R16F),O===n.UNSIGNED_BYTE&&(it=n.R8)),w===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(it=n.R8UI),O===n.UNSIGNED_SHORT&&(it=n.R16UI),O===n.UNSIGNED_INT&&(it=n.R32UI),O===n.BYTE&&(it=n.R8I),O===n.SHORT&&(it=n.R16I),O===n.INT&&(it=n.R32I)),w===n.RG&&(O===n.FLOAT&&(it=n.RG32F),O===n.HALF_FLOAT&&(it=n.RG16F),O===n.UNSIGNED_BYTE&&(it=n.RG8)),w===n.RGBA){const mt=et?so:ie.getTransfer(nt);O===n.FLOAT&&(it=n.RGBA32F),O===n.HALF_FLOAT&&(it=n.RGBA16F),O===n.UNSIGNED_BYTE&&(it=mt===he?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function E(L,w,O){return y(L,O)===!0||L.isFramebufferTexture&&L.minFilter!==Ne&&L.minFilter!==an?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function M(L){return L===Ne||L===yh||L===Bo?n.NEAREST:n.LINEAR}function R(L){const w=L.target;w.removeEventListener("dispose",R),x(w),w.isVideoTexture&&h.delete(w)}function P(L){const w=L.target;w.removeEventListener("dispose",P),C(w)}function x(L){const w=i.get(L);if(w.__webglInit===void 0)return;const O=L.source,nt=f.get(O);if(nt){const et=nt[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(L),Object.keys(nt).length===0&&f.delete(O)}i.remove(L)}function b(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const O=L.source,nt=f.get(O);delete nt[w.__cacheKey],a.memory.textures--}function C(L){const w=L.texture,O=i.get(L),nt=i.get(w);if(nt.__webglTexture!==void 0&&(n.deleteTexture(nt.__webglTexture),a.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(O.__webglFramebuffer[et]))for(let it=0;it<O.__webglFramebuffer[et].length;it++)n.deleteFramebuffer(O.__webglFramebuffer[et][it]);else n.deleteFramebuffer(O.__webglFramebuffer[et]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[et])}else{if(Array.isArray(O.__webglFramebuffer))for(let et=0;et<O.__webglFramebuffer.length;et++)n.deleteFramebuffer(O.__webglFramebuffer[et]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let et=0;et<O.__webglColorRenderbuffer.length;et++)O.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[et]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let et=0,it=w.length;et<it;et++){const mt=i.get(w[et]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(w[et])}i.remove(w),i.remove(L)}let N=0;function B(){N=0}function T(){const L=N;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function D(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function F(L,w){const O=i.get(L);if(L.isVideoTexture&&ce(L),L.isRenderTargetTexture===!1&&L.version>0&&O.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(O,L,w);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+w)}function V(L,w){const O=i.get(L);if(L.version>0&&O.__version!==L.version){Q(O,L,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+w)}function W(L,w){const O=i.get(L);if(L.version>0&&O.__version!==L.version){Q(O,L,w);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+w)}function H(L,w){const O=i.get(L);if(L.version>0&&O.__version!==L.version){J(O,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+w)}const Y={[eo]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[ql]:n.MIRRORED_REPEAT},q={[Ne]:n.NEAREST,[yh]:n.NEAREST_MIPMAP_NEAREST,[Bo]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[m0]:n.LINEAR_MIPMAP_NEAREST,[Br]:n.LINEAR_MIPMAP_LINEAR},rt={[R0]:n.NEVER,[U0]:n.ALWAYS,[C0]:n.LESS,[ud]:n.LEQUAL,[L0]:n.EQUAL,[I0]:n.GEQUAL,[P0]:n.GREATER,[D0]:n.NOTEQUAL};function k(L,w,O){if(O?(n.texParameteri(L,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Y[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,q[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,q[w.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==An||w.wrapT!==An)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,M(w.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,M(w.minFilter)),w.minFilter!==Ne&&w.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,rt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const nt=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===Ne||w.minFilter!==Bo&&w.minFilter!==Br||w.type===ni&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===zr&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function K(L,w){let O=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",R));const nt=w.source;let et=f.get(nt);et===void 0&&(et={},f.set(nt,et));const it=D(w);if(it!==L.__cacheKey){et[it]===void 0&&(et[it]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[it].usedTimes++;const mt=et[L.__cacheKey];mt!==void 0&&(et[L.__cacheKey].usedTimes--,mt.usedTimes===0&&b(w)),L.__cacheKey=it,L.__webglTexture=et[it].texture}return O}function Q(L,w,O){let nt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=n.TEXTURE_3D);const et=K(L,w),it=w.source;e.bindTexture(nt,L.__webglTexture,n.TEXTURE0+O);const mt=i.get(it);if(it.version!==mt.__version||et===!0){e.activeTexture(n.TEXTURE0+O);const lt=ie.getPrimaries(ie.workingColorSpace),ft=w.colorSpace===on?null:ie.getPrimaries(w.colorSpace),Et=w.colorSpace===on||lt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const wt=d(w)&&m(w.image)===!1;let st=_(w.image,wt,!1,s.maxTextureSize);st=Tt(w,st);const qt=m(st)||o,Ut=r.convert(w.format,w.colorSpace);let At=r.convert(w.type),St=S(w.internalFormat,Ut,At,w.colorSpace,w.isVideoTexture);k(nt,w,qt);let pt;const Ft=w.mipmaps,Zt=o&&w.isVideoTexture!==!0&&St!==ld,ue=mt.__version===void 0||et===!0,Ht=E(w,st,qt);if(w.isDepthTexture)St=n.DEPTH_COMPONENT,o?w.type===ni?St=n.DEPTH_COMPONENT32F:w.type===vi?St=n.DEPTH_COMPONENT24:w.type===Qi?St=n.DEPTH24_STENCIL8:St=n.DEPTH_COMPONENT16:w.type===ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ts&&St===n.DEPTH_COMPONENT&&w.type!==yc&&w.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=vi,At=r.convert(w.type)),w.format===nr&&St===n.DEPTH_COMPONENT&&(St=n.DEPTH_STENCIL,w.type!==Qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Qi,At=r.convert(w.type))),ue&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,St,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,St,st.width,st.height,0,Ut,At,null));else if(w.isDataTexture)if(Ft.length>0&&qt){Zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Ht,St,Ft[0].width,Ft[0].height);for(let at=0,U=Ft.length;at<U;at++)pt=Ft[at],Zt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,pt.width,pt.height,Ut,At,pt.data):e.texImage2D(n.TEXTURE_2D,at,St,pt.width,pt.height,0,Ut,At,pt.data);w.generateMipmaps=!1}else Zt?(ue&&e.texStorage2D(n.TEXTURE_2D,Ht,St,st.width,st.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,st.width,st.height,Ut,At,st.data)):e.texImage2D(n.TEXTURE_2D,0,St,st.width,st.height,0,Ut,At,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,St,Ft[0].width,Ft[0].height,st.depth);for(let at=0,U=Ft.length;at<U;at++)pt=Ft[at],w.format!==gn?Ut!==null?Zt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,st.depth,Ut,pt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,St,pt.width,pt.height,st.depth,0,pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,st.depth,Ut,At,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,St,pt.width,pt.height,st.depth,0,Ut,At,pt.data)}else{Zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Ht,St,Ft[0].width,Ft[0].height);for(let at=0,U=Ft.length;at<U;at++)pt=Ft[at],w.format!==gn?Ut!==null?Zt?e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,pt.width,pt.height,Ut,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,St,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,pt.width,pt.height,Ut,At,pt.data):e.texImage2D(n.TEXTURE_2D,at,St,pt.width,pt.height,0,Ut,At,pt.data)}else if(w.isDataArrayTexture)Zt?(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ht,St,st.width,st.height,st.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Ut,At,st.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,st.width,st.height,st.depth,0,Ut,At,st.data);else if(w.isData3DTexture)Zt?(ue&&e.texStorage3D(n.TEXTURE_3D,Ht,St,st.width,st.height,st.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Ut,At,st.data)):e.texImage3D(n.TEXTURE_3D,0,St,st.width,st.height,st.depth,0,Ut,At,st.data);else if(w.isFramebufferTexture){if(ue)if(Zt)e.texStorage2D(n.TEXTURE_2D,Ht,St,st.width,st.height);else{let at=st.width,U=st.height;for(let ct=0;ct<Ht;ct++)e.texImage2D(n.TEXTURE_2D,ct,St,at,U,0,Ut,At,null),at>>=1,U>>=1}}else if(Ft.length>0&&qt){Zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Ht,St,Ft[0].width,Ft[0].height);for(let at=0,U=Ft.length;at<U;at++)pt=Ft[at],Zt?e.texSubImage2D(n.TEXTURE_2D,at,0,0,Ut,At,pt):e.texImage2D(n.TEXTURE_2D,at,St,Ut,At,pt);w.generateMipmaps=!1}else Zt?(ue&&e.texStorage2D(n.TEXTURE_2D,Ht,St,st.width,st.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,At,st)):e.texImage2D(n.TEXTURE_2D,0,St,Ut,At,st);y(w,qt)&&v(nt),mt.__version=it.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function J(L,w,O){if(w.image.length!==6)return;const nt=K(L,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+O);const it=i.get(et);if(et.version!==it.__version||nt===!0){e.activeTexture(n.TEXTURE0+O);const mt=ie.getPrimaries(ie.workingColorSpace),lt=w.colorSpace===on?null:ie.getPrimaries(w.colorSpace),ft=w.colorSpace===on||mt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Et=w.isCompressedTexture||w.image[0].isCompressedTexture,wt=w.image[0]&&w.image[0].isDataTexture,st=[];for(let at=0;at<6;at++)!Et&&!wt?st[at]=_(w.image[at],!1,!0,s.maxCubemapSize):st[at]=wt?w.image[at].image:w.image[at],st[at]=Tt(w,st[at]);const qt=st[0],Ut=m(qt)||o,At=r.convert(w.format,w.colorSpace),St=r.convert(w.type),pt=S(w.internalFormat,At,St,w.colorSpace),Ft=o&&w.isVideoTexture!==!0,Zt=it.__version===void 0||nt===!0;let ue=E(w,qt,Ut);k(n.TEXTURE_CUBE_MAP,w,Ut);let Ht;if(Et){Ft&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,pt,qt.width,qt.height);for(let at=0;at<6;at++){Ht=st[at].mipmaps;for(let U=0;U<Ht.length;U++){const ct=Ht[U];w.format!==gn?At!==null?Ft?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,0,0,ct.width,ct.height,At,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,pt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,0,0,ct.width,ct.height,At,St,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,pt,ct.width,ct.height,0,At,St,ct.data)}}}else{Ht=w.mipmaps,Ft&&Zt&&(Ht.length>0&&ue++,e.texStorage2D(n.TEXTURE_CUBE_MAP,ue,pt,st[0].width,st[0].height));for(let at=0;at<6;at++)if(wt){Ft?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,st[at].width,st[at].height,At,St,st[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,pt,st[at].width,st[at].height,0,At,St,st[at].data);for(let U=0;U<Ht.length;U++){const ht=Ht[U].image[at].image;Ft?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,0,0,ht.width,ht.height,At,St,ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,pt,ht.width,ht.height,0,At,St,ht.data)}}else{Ft?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,At,St,st[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,pt,At,St,st[at]);for(let U=0;U<Ht.length;U++){const ct=Ht[U];Ft?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,0,0,At,St,ct.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,pt,At,St,ct.image[at])}}}y(w,Ut)&&v(n.TEXTURE_CUBE_MAP),it.__version=et.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function tt(L,w,O,nt,et,it){const mt=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),ft=S(O.internalFormat,mt,lt,O.colorSpace);if(!i.get(w).__hasExternalTextures){const wt=Math.max(1,w.width>>it),st=Math.max(1,w.height>>it);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,it,ft,wt,st,w.depth,0,mt,lt,null):e.texImage2D(et,it,ft,wt,st,0,mt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,i.get(O).__webglTexture,0,bt(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,i.get(O).__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(L,w,O){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer&&!w.stencilBuffer){let nt=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(O||vt(w)){const et=w.depthTexture;et&&et.isDepthTexture&&(et.type===ni?nt=n.DEPTH_COMPONENT32F:et.type===vi&&(nt=n.DEPTH_COMPONENT24));const it=bt(w);vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,nt,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,it,nt,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(w.depthBuffer&&w.stencilBuffer){const nt=bt(w);O&&vt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,w.width,w.height):vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{const nt=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let et=0;et<nt.length;et++){const it=nt[et],mt=r.convert(it.format,it.colorSpace),lt=r.convert(it.type),ft=S(it.internalFormat,mt,lt,it.colorSpace),Et=bt(w);O&&vt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,ft,w.width,w.height):vt(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et,ft,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ft,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);const nt=i.get(w.depthTexture).__webglTexture,et=bt(w);if(w.depthTexture.format===ts)vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(w.depthTexture.format===nr)vt(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function gt(L){const w=i.get(L),O=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");yt(w.__webglFramebuffer,L)}else if(O){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]=n.createRenderbuffer(),xt(w.__webglDepthbuffer[nt],L,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),xt(w.__webglDepthbuffer,L,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(L,w,O){const nt=i.get(L);w!==void 0&&tt(nt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&gt(L)}function G(L){const w=L.texture,O=i.get(L),nt=i.get(w);L.addEventListener("dispose",P),L.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=w.version,a.memory.textures++);const et=L.isWebGLCubeRenderTarget===!0,it=L.isWebGLMultipleRenderTargets===!0,mt=m(L)||o;if(et){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(o&&w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let ft=0;ft<w.mipmaps.length;ft++)O.__webglFramebuffer[lt][ft]=n.createFramebuffer()}else O.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)O.__webglFramebuffer[lt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(it)if(s.drawBuffers){const lt=L.texture;for(let ft=0,Et=lt.length;ft<Et;ft++){const wt=i.get(lt[ft]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&vt(L)===!1){const lt=it?w:[w];O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ft=0;ft<lt.length;ft++){const Et=lt[ft];O.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ft]);const wt=r.convert(Et.format,Et.colorSpace),st=r.convert(Et.type),qt=S(Et.internalFormat,wt,st,Et.colorSpace,L.isXRRenderTarget===!0),Ut=bt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,qt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,O.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(O.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),k(n.TEXTURE_CUBE_MAP,w,mt);for(let lt=0;lt<6;lt++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)tt(O.__webglFramebuffer[lt][ft],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else tt(O.__webglFramebuffer[lt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(w,mt)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){const lt=L.texture;for(let ft=0,Et=lt.length;ft<Et;ft++){const wt=lt[ft],st=i.get(wt);e.bindTexture(n.TEXTURE_2D,st.__webglTexture),k(n.TEXTURE_2D,wt,mt),tt(O.__webglFramebuffer,L,wt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),y(wt,mt)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?lt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,nt.__webglTexture),k(lt,w,mt),o&&w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)tt(O.__webglFramebuffer[ft],L,w,n.COLOR_ATTACHMENT0,lt,ft);else tt(O.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,lt,0);y(w,mt)&&v(lt),e.unbindTexture()}L.depthBuffer&&gt(L)}function Qt(L){const w=m(L)||o,O=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let nt=0,et=O.length;nt<et;nt++){const it=O[nt];if(y(it,w)){const mt=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,lt=i.get(it).__webglTexture;e.bindTexture(mt,lt),v(mt),e.unbindTexture()}}}function _t(L){if(o&&L.samples>0&&vt(L)===!1){const w=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],O=L.width,nt=L.height;let et=n.COLOR_BUFFER_BIT;const it=[],mt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(L),ft=L.isWebGLMultipleRenderTargets===!0;if(ft)for(let Et=0;Et<w.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){it.push(n.COLOR_ATTACHMENT0+Et),L.depthBuffer&&it.push(mt);const wt=lt.__ignoreDepthValues!==void 0?lt.__ignoreDepthValues:!1;if(wt===!1&&(L.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ft&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[Et]),wt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[mt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[mt])),ft){const st=i.get(w[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,O,nt,0,0,O,nt,et,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<w.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,lt.__webglColorRenderbuffer[Et]);const wt=i.get(w[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}}function bt(L){return Math.min(s.maxSamples,L.samples)}function vt(L){const w=i.get(L);return o&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(L){const w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Tt(L,w){const O=L.colorSpace,nt=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===Yl||O!==ai&&O!==on&&(ie.getTransfer(O)===he?o===!1?t.has("EXT_sRGB")===!0&&nt===gn?(L.format=Yl,L.minFilter=an,L.generateMipmaps=!1):w=dd.sRGBToLinear(w):(nt!==gn||et!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}this.allocateTextureUnit=T,this.resetTextureUnits=B,this.setTexture2D=F,this.setTexture2DArray=V,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=It,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=vt}function Yy(n,t,e){const i=e.isWebGL2;function s(r,a=on){let o;const c=ie.getTransfer(a);if(r===Ti)return n.UNSIGNED_BYTE;if(r===id)return n.UNSIGNED_SHORT_4_4_4_4;if(r===sd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===g0)return n.BYTE;if(r===_0)return n.SHORT;if(r===yc)return n.UNSIGNED_SHORT;if(r===nd)return n.INT;if(r===vi)return n.UNSIGNED_INT;if(r===ni)return n.FLOAT;if(r===zr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===v0)return n.ALPHA;if(r===gn)return n.RGBA;if(r===x0)return n.LUMINANCE;if(r===y0)return n.LUMINANCE_ALPHA;if(r===ts)return n.DEPTH_COMPONENT;if(r===nr)return n.DEPTH_STENCIL;if(r===Yl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===M0)return n.RED;if(r===rd)return n.RED_INTEGER;if(r===S0)return n.RG;if(r===ad)return n.RG_INTEGER;if(r===od)return n.RGBA_INTEGER;if(r===zo||r===Go||r===Vo||r===Ho)if(c===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===zo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Vo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===zo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Go)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Vo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ho)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mh||r===Sh||r===bh||r===wh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Mh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===bh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ld)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Eh||r===Th)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Eh)return c===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Th)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ah||r===Rh||r===Ch||r===Lh||r===Ph||r===Dh||r===Ih||r===Uh||r===Nh||r===Fh||r===Oh||r===kh||r===Bh||r===zh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ah)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ch)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ph)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ih)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Oh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===zh)return c===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wo||r===Gh||r===Vh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Wo)return c===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===b0||r===Hh||r===Wh||r===Xh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Wo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Hh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Qi?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class jy extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yi extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ky={type:"move"};class pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ky)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Yi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Jy extends or{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const _=e.getContextAttributes();let m=null,d=null;const y=[],v=[],S=new ut;let E=null;const M=new Ge;M.layers.enable(1),M.viewport=new se;const R=new Ge;R.layers.enable(2),R.viewport=new se;const P=[M,R],x=new jy;x.layers.enable(1),x.layers.enable(2);let b=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=y[k];return K===void 0&&(K=new pl,y[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=y[k];return K===void 0&&(K=new pl,y[k]=K),K.getGripSpace()},this.getHand=function(k){let K=y[k];return K===void 0&&(K=new pl,y[k]=K),K.getHandSpace()};function N(k){const K=v.indexOf(k.inputSource);if(K===-1)return;const Q=y[K];Q!==void 0&&(Q.update(k.inputSource,k.frame,l||a),Q.dispatchEvent({type:k.type,data:k.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",T);for(let k=0;k<y.length;k++){const K=v[k];K!==null&&(v[k]=null,y[k].disconnect(K))}b=null,C=null,t.setRenderTarget(m),p=null,f=null,u=null,s=null,d=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",T),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const K={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new ls(p.framebufferWidth,p.framebufferHeight,{format:gn,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,Q=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=_.stencil?nr:ts,Q=_.stencil?Qi:vi);const tt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new ls(f.textureWidth,f.textureHeight,{format:gn,type:Ti,depthTexture:new bd(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const xt=t.properties.get(d);xt.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function T(k){for(let K=0;K<k.removed.length;K++){const Q=k.removed[K],J=v.indexOf(Q);J>=0&&(v[J]=null,y[J].disconnect(Q))}for(let K=0;K<k.added.length;K++){const Q=k.added[K];let J=v.indexOf(Q);if(J===-1){for(let xt=0;xt<y.length;xt++)if(xt>=v.length){v.push(Q),J=xt;break}else if(v[xt]===null){v[xt]=Q,J=xt;break}if(J===-1)break}const tt=y[J];tt&&tt.connect(Q)}}const D=new I,F=new I;function V(k,K,Q){D.setFromMatrixPosition(K.matrixWorld),F.setFromMatrixPosition(Q.matrixWorld);const J=D.distanceTo(F),tt=K.projectionMatrix.elements,xt=Q.projectionMatrix.elements,yt=tt[14]/(tt[10]-1),gt=tt[14]/(tt[10]+1),It=(tt[9]+1)/tt[5],G=(tt[9]-1)/tt[5],Qt=(tt[8]-1)/tt[0],_t=(xt[8]+1)/xt[0],bt=yt*Qt,vt=yt*_t,ce=J/(-Qt+_t),Tt=ce*-Qt;K.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Tt),k.translateZ(ce),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();const L=yt+ce,w=gt+ce,O=bt-Tt,nt=vt+(J-Tt),et=It*gt/w*L,it=G*gt/w*L;k.projectionMatrix.makePerspective(O,nt,et,it,L,w),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function W(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;x.near=R.near=M.near=k.near,x.far=R.far=M.far=k.far,(b!==x.near||C!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,C=x.far);const K=k.parent,Q=x.cameras;W(x,K);for(let J=0;J<Q.length;J++)W(Q[J],K);Q.length===2?V(x,M,R):x.projectionMatrix.copy(M.projectionMatrix),H(k,x,K)};function H(k,K,Q){Q===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(Q.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ir*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)};let Y=null;function q(k,K){if(h=K.getViewerPose(l||a),g=K,h!==null){const Q=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let J=!1;Q.length!==x.cameras.length&&(x.cameras.length=0,J=!0);for(let tt=0;tt<Q.length;tt++){const xt=Q[tt];let yt=null;if(p!==null)yt=p.getViewport(xt);else{const It=u.getViewSubImage(f,xt);yt=It.viewport,tt===0&&(t.setRenderTargetTextures(d,It.colorTexture,f.ignoreDepthValues?void 0:It.depthStencilTexture),t.setRenderTarget(d))}let gt=P[tt];gt===void 0&&(gt=new Ge,gt.layers.enable(tt),gt.viewport=new se,P[tt]=gt),gt.matrix.fromArray(xt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(xt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(yt.x,yt.y,yt.width,yt.height),tt===0&&(x.matrix.copy(gt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),J===!0&&x.cameras.push(gt)}}for(let Q=0;Q<y.length;Q++){const J=v[Q],tt=y[Q];J!==null&&tt!==void 0&&tt.update(J,K,l||a)}Y&&Y(k,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const rt=new Md;rt.setAnimationLoop(q),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}}function Zy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,vd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,v,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,y,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ze&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ze&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),t.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ze&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qy(n,t,e,i){let s={},r={},a=[];const o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,v){const S=v.program;i.uniformBlockBinding(y,S)}function l(y,v){let S=s[y.id];S===void 0&&(g(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",m));const E=v.program;i.updateUBOMapping(y,E);const M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function h(y){const v=u();y.__bindingPointIndex=v;const S=n.createBuffer(),E=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=s[y.id],S=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,R=S.length;M<R;M++){const P=Array.isArray(S[M])?S[M]:[S[M]];for(let x=0,b=P.length;x<b;x++){const C=P[x];if(p(C,M,x,E)===!0){const N=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let T=0;for(let D=0;D<B.length;D++){const F=B[D],V=_(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,N+T,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,T),T+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,S,E){const M=y.value,R=v+"_"+S;if(E[R]===void 0)return typeof M=="number"||typeof M=="boolean"?E[R]=M:E[R]=M.clone(),!0;{const P=E[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return E[R]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function g(y){const v=y.uniforms;let S=0;const E=16;for(let R=0,P=v.length;R<P;R++){const x=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,C=x.length;b<C;b++){const N=x[b],B=Array.isArray(N.value)?N.value:[N.value];for(let T=0,D=B.length;T<D;T++){const F=B[T],V=_(F),W=S%E;W!==0&&E-W<V.boundary&&(S+=E-W),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=V.storage}}}const M=S%E;return M>0&&(S+=E-M),y.__size=S,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}class Cd{constructor(t={}){const{canvas:e=j0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;const p=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const d=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this._useLegacyLights=!1,this.toneMapping=Ei,this.toneMappingExposure=1;const v=this;let S=!1,E=0,M=0,R=null,P=-1,x=null;const b=new se,C=new se;let N=null;const B=new Gt(0);let T=0,D=e.width,F=e.height,V=1,W=null,H=null;const Y=new se(0,0,D,F),q=new se(0,0,D,F);let rt=!1;const k=new Ec;let K=!1,Q=!1,J=null;const tt=new $t,xt=new ut,yt=new I,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return R===null?V:1}let G=i;function Qt(A,z){for(let $=0;$<A.length;$++){const j=A[$],X=e.getContext(j,z);if(X!==null)return X}return null}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",ct,!1),G===null){const z=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&z.shift(),G=Qt(z,A),G===null)throw Qt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let _t,bt,vt,ce,Tt,L,w,O,nt,et,it,mt,lt,ft,Et,wt,st,qt,Ut,At,St,pt,Ft,Zt;function ue(){_t=new cx(G),bt=new ix(G,_t,t),_t.init(bt),pt=new Yy(G,_t,bt),vt=new qy(G,_t,bt),ce=new fx(G),Tt=new Dy,L=new $y(G,_t,vt,Tt,bt,pt,ce),w=new rx(v),O=new lx(v),nt=new yg(G,bt),Ft=new ex(G,_t,nt,bt),et=new hx(G,nt,ce,Ft),it=new gx(G,et,nt,ce),Ut=new mx(G,bt,L),wt=new sx(Tt),mt=new Py(v,w,O,_t,bt,Ft,wt),lt=new Zy(v,Tt),ft=new Uy,Et=new zy(_t,bt),qt=new tx(v,w,O,vt,it,f,c),st=new Xy(v,it,bt),Zt=new Qy(G,ce,bt,vt),At=new nx(G,_t,ce,bt),St=new ux(G,_t,ce,bt),ce.programs=mt.programs,v.capabilities=bt,v.extensions=_t,v.properties=Tt,v.renderLists=ft,v.shadowMap=st,v.state=vt,v.info=ce}ue();const Ht=new Jy(v,G);this.xr=Ht,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=_t.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=_t.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(D,F,!1))},this.getSize=function(A){return A.set(D,F)},this.setSize=function(A,z,$=!0){if(Ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=A,F=z,e.width=Math.floor(A*V),e.height=Math.floor(z*V),$===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(D*V,F*V).floor()},this.setDrawingBufferSize=function(A,z,$){D=A,F=z,V=$,e.width=Math.floor(A*$),e.height=Math.floor(z*$),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,z,$,j){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,z,$,j),vt.viewport(b.copy(Y).multiplyScalar(V).floor())},this.getScissor=function(A){return A.copy(q)},this.setScissor=function(A,z,$,j){A.isVector4?q.set(A.x,A.y,A.z,A.w):q.set(A,z,$,j),vt.scissor(C.copy(q).multiplyScalar(V).floor())},this.getScissorTest=function(){return rt},this.setScissorTest=function(A){vt.setScissorTest(rt=A)},this.setOpaqueSort=function(A){W=A},this.setTransparentSort=function(A){H=A},this.getClearColor=function(A){return A.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(A=!0,z=!0,$=!0){let j=0;if(A){let X=!1;if(R!==null){const dt=R.texture.format;X=dt===od||dt===ad||dt===rd}if(X){const dt=R.texture.type,Mt=dt===Ti||dt===vi||dt===yc||dt===Qi||dt===id||dt===sd,Ct=qt.getClearColor(),Nt=qt.getClearAlpha(),Vt=Ct.r,Ot=Ct.g,kt=Ct.b;Mt?(p[0]=Vt,p[1]=Ot,p[2]=kt,p[3]=Nt,G.clearBufferuiv(G.COLOR,0,p)):(g[0]=Vt,g[1]=Ot,g[2]=kt,g[3]=Nt,G.clearBufferiv(G.COLOR,0,g))}else j|=G.COLOR_BUFFER_BIT}z&&(j|=G.DEPTH_BUFFER_BIT),$&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Et.dispose(),Tt.dispose(),w.dispose(),O.dispose(),it.dispose(),Ft.dispose(),Zt.dispose(),mt.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",He),Ht.removeEventListener("sessionend",oe),J&&(J.dispose(),J=null),We.stop()};function at(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=ce.autoReset,z=st.enabled,$=st.autoUpdate,j=st.needsUpdate,X=st.type;ue(),ce.autoReset=A,st.enabled=z,st.autoUpdate=$,st.needsUpdate=j,st.type=X}function ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ht(A){const z=A.target;z.removeEventListener("dispose",ht),Pt(z)}function Pt(A){Rt(A),Tt.remove(A)}function Rt(A){const z=Tt.get(A).programs;z!==void 0&&(z.forEach(function($){mt.releaseProgram($)}),A.isShaderMaterial&&mt.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,$,j,X,dt){z===null&&(z=gt);const Mt=X.isMesh&&X.matrixWorld.determinant()<0,Ct=Am(A,z,$,j,X);vt.setMaterial(j,Mt);let Nt=$.index,Vt=1;if(j.wireframe===!0){if(Nt=et.getWireframeAttribute($),Nt===void 0)return;Vt=2}const Ot=$.drawRange,kt=$.attributes.position;let Me=Ot.start*Vt,tn=(Ot.start+Ot.count)*Vt;dt!==null&&(Me=Math.max(Me,dt.start*Vt),tn=Math.min(tn,(dt.start+dt.count)*Vt)),Nt!==null?(Me=Math.max(Me,0),tn=Math.min(tn,Nt.count)):kt!=null&&(Me=Math.max(Me,0),tn=Math.min(tn,kt.count));const Ae=tn-Me;if(Ae<0||Ae===1/0)return;Ft.setup(X,j,Ct,$,Nt);let Gn,de=At;if(Nt!==null&&(Gn=nt.get(Nt),de=St,de.setIndex(Gn)),X.isMesh)j.wireframe===!0?(vt.setLineWidth(j.wireframeLinewidth*It()),de.setMode(G.LINES)):de.setMode(G.TRIANGLES);else if(X.isLine){let Wt=j.linewidth;Wt===void 0&&(Wt=1),vt.setLineWidth(Wt*It()),X.isLineSegments?de.setMode(G.LINES):X.isLineLoop?de.setMode(G.LINE_LOOP):de.setMode(G.LINE_STRIP)}else X.isPoints?de.setMode(G.POINTS):X.isSprite&&de.setMode(G.TRIANGLES);if(X.isBatchedMesh)de.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)de.renderInstances(Me,Ae,X.count);else if($.isInstancedBufferGeometry){const Wt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,No=Math.min($.instanceCount,Wt);de.renderInstances(Me,Ae,No)}else de.render(Me,Ae)};function re(A,z,$){A.transparent===!0&&A.side===ze&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,na(A,z,$),A.side=Ri,A.needsUpdate=!0,na(A,z,$),A.side=ze):na(A,z,$)}this.compile=function(A,z,$=null){$===null&&($=A),m=Et.get($),m.init(),y.push(m),$.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),A!==$&&A.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights(v._useLegacyLights);const j=new Set;return A.traverse(function(X){const dt=X.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){const Ct=dt[Mt];re(Ct,$,X),j.add(Ct)}else re(dt,$,X),j.add(dt)}),y.pop(),m=null,j},this.compileAsync=function(A,z,$=null){const j=this.compile(A,z,$);return new Promise(X=>{function dt(){if(j.forEach(function(Mt){Tt.get(Mt).currentProgram.isReady()&&j.delete(Mt)}),j.size===0){X(A);return}setTimeout(dt,10)}_t.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ae=null;function Te(A){ae&&ae(A)}function He(){We.stop()}function oe(){We.start()}const We=new Md;We.setAnimationLoop(Te),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(A){ae=A,Ht.setAnimationLoop(A),A===null?We.stop():We.start()},Ht.addEventListener("sessionstart",He),Ht.addEventListener("sessionend",oe),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(z),z=Ht.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,R),m=Et.get(A,y.length),m.init(),y.push(m),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k.setFromProjectionMatrix(tt),Q=this.localClippingEnabled,K=wt.init(this.clippingPlanes,Q),_=ft.get(A,d.length),_.init(),d.push(_),Cn(A,z,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(W,H),this.info.render.frame++,K===!0&&wt.beginShadows();const $=m.state.shadowsArray;if(st.render($,A,z),K===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),qt.render(_,A),m.setupLights(v._useLegacyLights),z.isArrayCamera){const j=z.cameras;for(let X=0,dt=j.length;X<dt;X++){const Mt=j[X];oh(_,A,Mt,Mt.viewport)}}else oh(_,A,z);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,z),Ft.resetDefaultState(),P=-1,x=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function Cn(A,z,$,j){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||k.intersectsSprite(A)){j&&yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(tt);const Mt=it.update(A),Ct=A.material;Ct.visible&&_.push(A,Mt,Ct,$,yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||k.intersectsObject(A))){const Mt=it.update(A),Ct=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),yt.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),yt.copy(Mt.boundingSphere.center)),yt.applyMatrix4(A.matrixWorld).applyMatrix4(tt)),Array.isArray(Ct)){const Nt=Mt.groups;for(let Vt=0,Ot=Nt.length;Vt<Ot;Vt++){const kt=Nt[Vt],Me=Ct[kt.materialIndex];Me&&Me.visible&&_.push(A,Mt,Me,$,yt.z,kt)}}else Ct.visible&&_.push(A,Mt,Ct,$,yt.z,null)}}const dt=A.children;for(let Mt=0,Ct=dt.length;Mt<Ct;Mt++)Cn(dt[Mt],z,$,j)}function oh(A,z,$,j){const X=A.opaque,dt=A.transmissive,Mt=A.transparent;m.setupLightsView($),K===!0&&wt.setGlobalState(v.clippingPlanes,$),dt.length>0&&Tm(X,dt,z,$),j&&vt.viewport(b.copy(j)),X.length>0&&ea(X,z,$),dt.length>0&&ea(dt,z,$),Mt.length>0&&ea(Mt,z,$),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Tm(A,z,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;const dt=bt.isWebGL2;J===null&&(J=new ls(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")?zr:Ti,minFilter:Br,samples:dt?4:0})),v.getDrawingBufferSize(xt),dt?J.setSize(xt.x,xt.y):J.setSize(lo(xt.x),lo(xt.y));const Mt=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(B),T=v.getClearAlpha(),T<1&&v.setClearColor(16777215,.5),v.clear();const Ct=v.toneMapping;v.toneMapping=Ei,ea(A,$,j),L.updateMultisampleRenderTarget(J),L.updateRenderTargetMipmap(J);let Nt=!1;for(let Vt=0,Ot=z.length;Vt<Ot;Vt++){const kt=z[Vt],Me=kt.object,tn=kt.geometry,Ae=kt.material,Gn=kt.group;if(Ae.side===ze&&Me.layers.test(j.layers)){const de=Ae.side;Ae.side=Ze,Ae.needsUpdate=!0,lh(Me,$,j,tn,Ae,Gn),Ae.side=de,Ae.needsUpdate=!0,Nt=!0}}Nt===!0&&(L.updateMultisampleRenderTarget(J),L.updateRenderTargetMipmap(J)),v.setRenderTarget(Mt),v.setClearColor(B,T),v.toneMapping=Ct}function ea(A,z,$){const j=z.isScene===!0?z.overrideMaterial:null;for(let X=0,dt=A.length;X<dt;X++){const Mt=A[X],Ct=Mt.object,Nt=Mt.geometry,Vt=j===null?Mt.material:j,Ot=Mt.group;Ct.layers.test($.layers)&&lh(Ct,z,$,Nt,Vt,Ot)}}function lh(A,z,$,j,X,dt){A.onBeforeRender(v,z,$,j,X,dt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,z,$,j,A,dt),X.transparent===!0&&X.side===ze&&X.forceSinglePass===!1?(X.side=Ze,X.needsUpdate=!0,v.renderBufferDirect($,z,j,X,A,dt),X.side=Ri,X.needsUpdate=!0,v.renderBufferDirect($,z,j,X,A,dt),X.side=ze):v.renderBufferDirect($,z,j,X,A,dt),A.onAfterRender(v,z,$,j,X,dt)}function na(A,z,$){z.isScene!==!0&&(z=gt);const j=Tt.get(A),X=m.state.lights,dt=m.state.shadowsArray,Mt=X.state.version,Ct=mt.getParameters(A,X.state,dt,z,$),Nt=mt.getProgramCacheKey(Ct);let Vt=j.programs;j.environment=A.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(A.isMeshStandardMaterial?O:w).get(A.envMap||j.environment),Vt===void 0&&(A.addEventListener("dispose",ht),Vt=new Map,j.programs=Vt);let Ot=Vt.get(Nt);if(Ot!==void 0){if(j.currentProgram===Ot&&j.lightsStateVersion===Mt)return hh(A,Ct),Ot}else Ct.uniforms=mt.getUniforms(A),A.onBuild($,Ct,v),A.onBeforeCompile(Ct,v),Ot=mt.acquireProgram(Ct,Nt),Vt.set(Nt,Ot),j.uniforms=Ct.uniforms;const kt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=wt.uniform),hh(A,Ct),j.needsLights=Cm(A),j.lightsStateVersion=Mt,j.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ot,j.uniformsList=null,Ot}function ch(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=ja.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function hh(A,z){const $=Tt.get(A);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Am(A,z,$,j,X){z.isScene!==!0&&(z=gt),L.resetTextureUnits();const dt=z.fog,Mt=j.isMeshStandardMaterial?z.environment:null,Ct=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ai,Nt=(j.isMeshStandardMaterial?O:w).get(j.envMap||Mt),Vt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ot=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),kt=!!$.morphAttributes.position,Me=!!$.morphAttributes.normal,tn=!!$.morphAttributes.color;let Ae=Ei;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ae=v.toneMapping);const Gn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,de=Gn!==void 0?Gn.length:0,Wt=Tt.get(j),No=m.state.lights;if(K===!0&&(Q===!0||A!==x)){const cn=A===x&&j.id===P;wt.setState(j,A,cn)}let ve=!1;j.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==No.state.version||Wt.outputColorSpace!==Ct||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||Wt.envMap!==Nt||j.fog===!0&&Wt.fog!==dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==wt.numPlanes||Wt.numIntersection!==wt.numIntersection)||Wt.vertexAlphas!==Vt||Wt.vertexTangents!==Ot||Wt.morphTargets!==kt||Wt.morphNormals!==Me||Wt.morphColors!==tn||Wt.toneMapping!==Ae||bt.isWebGL2===!0&&Wt.morphTargetsCount!==de)&&(ve=!0):(ve=!0,Wt.__version=j.version);let Di=Wt.currentProgram;ve===!0&&(Di=na(j,z,X));let uh=!1,dr=!1,Fo=!1;const Fe=Di.getUniforms(),Ii=Wt.uniforms;if(vt.useProgram(Di.program)&&(uh=!0,dr=!0,Fo=!0),j.id!==P&&(P=j.id,dr=!0),uh||x!==A){Fe.setValue(G,"projectionMatrix",A.projectionMatrix),Fe.setValue(G,"viewMatrix",A.matrixWorldInverse);const cn=Fe.map.cameraPosition;cn!==void 0&&cn.setValue(G,yt.setFromMatrixPosition(A.matrixWorld)),bt.logarithmicDepthBuffer&&Fe.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Fe.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,dr=!0,Fo=!0)}if(X.isSkinnedMesh){Fe.setOptional(G,X,"bindMatrix"),Fe.setOptional(G,X,"bindMatrixInverse");const cn=X.skeleton;cn&&(bt.floatVertexTextures?(cn.boneTexture===null&&cn.computeBoneTexture(),Fe.setValue(G,"boneTexture",cn.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&(Fe.setOptional(G,X,"batchingTexture"),Fe.setValue(G,"batchingTexture",X._matricesTexture,L));const Oo=$.morphAttributes;if((Oo.position!==void 0||Oo.normal!==void 0||Oo.color!==void 0&&bt.isWebGL2===!0)&&Ut.update(X,$,Di),(dr||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,Fe.setValue(G,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ii.envMap.value=Nt,Ii.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),dr&&(Fe.setValue(G,"toneMappingExposure",v.toneMappingExposure),Wt.needsLights&&Rm(Ii,Fo),dt&&j.fog===!0&&lt.refreshFogUniforms(Ii,dt),lt.refreshMaterialUniforms(Ii,j,V,F,J),ja.upload(G,ch(Wt),Ii,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ja.upload(G,ch(Wt),Ii,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Fe.setValue(G,"center",X.center),Fe.setValue(G,"modelViewMatrix",X.modelViewMatrix),Fe.setValue(G,"normalMatrix",X.normalMatrix),Fe.setValue(G,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const cn=j.uniformsGroups;for(let ko=0,Lm=cn.length;ko<Lm;ko++)if(bt.isWebGL2){const fh=cn[ko];Zt.update(fh,Di),Zt.bind(fh,Di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Di}function Rm(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Cm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,$){Tt.get(A.texture).__webglTexture=z,Tt.get(A.depthTexture).__webglTexture=$;const j=Tt.get(A);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,z){const $=Tt.get(A);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,$=0){R=A,E=z,M=$;let j=!0,X=null,dt=!1,Mt=!1;if(A){const Nt=Tt.get(A);Nt.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(G.FRAMEBUFFER,null),j=!1):Nt.__webglFramebuffer===void 0?L.setupRenderTarget(A):Nt.__hasExternalTextures&&L.rebindTextures(A,Tt.get(A.texture).__webglTexture,Tt.get(A.depthTexture).__webglTexture);const Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const Ot=Tt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[z])?X=Ot[z][$]:X=Ot[z],dt=!0):bt.isWebGL2&&A.samples>0&&L.useMultisampledRTT(A)===!1?X=Tt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?X=Ot[$]:X=Ot,b.copy(A.viewport),C.copy(A.scissor),N=A.scissorTest}else b.copy(Y).multiplyScalar(V).floor(),C.copy(q).multiplyScalar(V).floor(),N=rt;if(vt.bindFramebuffer(G.FRAMEBUFFER,X)&&bt.drawBuffers&&j&&vt.drawBuffers(A,X),vt.viewport(b),vt.scissor(C),vt.setScissorTest(N),dt){const Nt=Tt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Nt.__webglTexture,$)}else if(Mt){const Nt=Tt.get(A.texture),Vt=z||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,$||0,Vt)}P=-1},this.readRenderTargetPixels=function(A,z,$,j,X,dt,Mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Tt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(Ct=Ct[Mt]),Ct){vt.bindFramebuffer(G.FRAMEBUFFER,Ct);try{const Nt=A.texture,Vt=Nt.format,Ot=Nt.type;if(Vt!==gn&&pt.convert(Vt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const kt=Ot===zr&&(_t.has("EXT_color_buffer_half_float")||bt.isWebGL2&&_t.has("EXT_color_buffer_float"));if(Ot!==Ti&&pt.convert(Ot)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===ni&&(bt.isWebGL2||_t.has("OES_texture_float")||_t.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-j&&$>=0&&$<=A.height-X&&G.readPixels(z,$,j,X,pt.convert(Vt),pt.convert(Ot),dt)}finally{const Nt=R!==null?Tt.get(R).__webglFramebuffer:null;vt.bindFramebuffer(G.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(A,z,$=0){const j=Math.pow(2,-$),X=Math.floor(z.image.width*j),dt=Math.floor(z.image.height*j);L.setTexture2D(z,0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,A.x,A.y,X,dt),vt.unbindTexture()},this.copyTextureToTexture=function(A,z,$,j=0){const X=z.image.width,dt=z.image.height,Mt=pt.convert($.format),Ct=pt.convert($.type);L.setTexture2D($,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment),z.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,j,A.x,A.y,X,dt,Mt,Ct,z.image.data):z.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,j,A.x,A.y,z.mipmaps[0].width,z.mipmaps[0].height,Mt,z.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,j,A.x,A.y,Mt,Ct,z.image),j===0&&$.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(A,z,$,j,X=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const dt=A.max.x-A.min.x+1,Mt=A.max.y-A.min.y+1,Ct=A.max.z-A.min.z+1,Nt=pt.convert(j.format),Vt=pt.convert(j.type);let Ot;if(j.isData3DTexture)L.setTexture3D(j,0),Ot=G.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)L.setTexture2DArray(j,0),Ot=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment);const kt=G.getParameter(G.UNPACK_ROW_LENGTH),Me=G.getParameter(G.UNPACK_IMAGE_HEIGHT),tn=G.getParameter(G.UNPACK_SKIP_PIXELS),Ae=G.getParameter(G.UNPACK_SKIP_ROWS),Gn=G.getParameter(G.UNPACK_SKIP_IMAGES),de=$.isCompressedTexture?$.mipmaps[X]:$.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,de.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,de.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,A.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,A.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,A.min.z),$.isDataTexture||$.isData3DTexture?G.texSubImage3D(Ot,X,z.x,z.y,z.z,dt,Mt,Ct,Nt,Vt,de.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Ot,X,z.x,z.y,z.z,dt,Mt,Ct,Nt,de.data)):G.texSubImage3D(Ot,X,z.x,z.y,z.z,dt,Mt,Ct,Nt,Vt,de),G.pixelStorei(G.UNPACK_ROW_LENGTH,kt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me),G.pixelStorei(G.UNPACK_SKIP_PIXELS,tn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ae),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Gn),X===0&&j.generateMipmaps&&G.generateMipmap(Ot),vt.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){E=0,M=0,R=null,vt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Mc?"display-p3":"srgb",e.unpackColorSpace=ie.workingColorSpace===So?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pe?es:cd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===es?Pe:ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class tM extends Cd{}tM.prototype.isWebGL1Renderer=!0;class Ac{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=i}clone(){return new Ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rc extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class eM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$l,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new I;class co{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new co(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ld extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let As;const vr=new I,Rs=new I,Cs=new I,Ls=new ut,xr=new ut,Pd=new $t,Ea=new I,yr=new I,Ta=new I,Nu=new ut,ml=new ut,Fu=new ut;class nM extends _e{constructor(t=new Ld){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new eM(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new co(i,3,0,!1)),As.setAttribute("uv",new co(i,2,3,!1))}this.geometry=As,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Aa(Ea.set(-.5,-.5,0),Cs,a,Rs,s,r),Aa(yr.set(.5,-.5,0),Cs,a,Rs,s,r),Aa(Ta.set(.5,.5,0),Cs,a,Rs,s,r),Nu.set(0,0),ml.set(1,0),Fu.set(1,1);let o=t.ray.intersectTriangle(Ea,yr,Ta,!1,vr);if(o===null&&(Aa(yr.set(-.5,.5,0),Cs,a,Rs,s,r),ml.set(0,1),o=t.ray.intersectTriangle(Ea,Ta,yr,!1,vr),o===null))return;const c=t.ray.origin.distanceTo(vr);c<t.near||c>t.far||e.push({distance:c,point:vr.clone(),uv:pn.getInterpolation(vr,Ea,yr,Ta,Nu,ml,Fu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Aa(n,t,e,i,s,r){Ls.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(xr.x=r*Ls.x-s*Ls.y,xr.y=s*Ls.x+r*Ls.y):xr.copy(Ls),n.copy(t),n.x+=xr.x,n.y+=xr.y,n.applyMatrix4(Pd)}const Ou=new I,ku=new se,Bu=new se,iM=new I,zu=new $t,Ra=new I,gl=new Rn,Gu=new $t,_l=new jr;class sM extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ra),this.boundingSphere.expandByPoint(Ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gl.copy(this.boundingSphere),gl.applyMatrix4(s),t.ray.intersectsSphere(gl)!==!1&&(Gu.copy(s).invert(),_l.copy(t.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&_l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_l)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===p0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;ku.fromBufferAttribute(s.attributes.skinIndex,t),Bu.fromBufferAttribute(s.attributes.skinWeight,t),Ou.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Bu.getComponent(r);if(a!==0){const o=ku.getComponent(r);zu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(iM.copy(Ou).applyMatrix4(zu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Dd extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class rM extends Ve{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ne,h=Ne,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vu=new $t,aM=new $t;class Cc{constructor(t=[],e=[]){this.uuid=_n(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:aM;Vu.multiplyMatrices(o,e[r]),Vu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Cc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new rM(e,t,t,gn,ni);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Dd),this.bones.push(a),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=i[s];t.boneInverses.push(o.toArray())}return t}}class Hu extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new $t,Wu=new $t,Ca=[],Xu=new oi,oM=new $t,Mr=new le,Sr=new Rn;class Jb extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hu(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,oM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),Xu.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Xu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),Sr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(i),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Wu.multiplyMatrices(i,Ps),Mr.matrixWorld=Wu,Mr.raycast(t,Ca);for(let a=0,o=Ca.length;a<o;a++){const c=Ca[a];c.instanceId=r,c.object=this,e.push(c)}Ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hu(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class lM extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qu=new I,$u=new I,Yu=new $t,vl=new jr,La=new Rn;class Id extends _e{constructor(t=new Ue,e=new lM){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)qu.fromBufferAttribute(e,s-1),$u.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=qu.distanceTo($u);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Yu.copy(s).invert(),vl.copy(t.ray).applyMatrix4(Yu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,h=new I,u=new I,f=new I,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const d=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let v=d,S=y-1;v<S;v+=p){const E=g.getX(v),M=g.getX(v+1);if(l.fromBufferAttribute(m,E),h.fromBufferAttribute(m,M),vl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const P=t.ray.origin.distanceTo(f);P<t.near||P>t.far||e.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let v=d,S=y-1;v<S;v+=p){if(l.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),vl.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const M=t.ray.origin.distanceTo(f);M<t.near||M>t.far||e.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const ju=new I,Ku=new I;class Zb extends Id{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ju.fromBufferAttribute(e,s),Ku.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ju.distanceTo(Ku);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qb extends Id{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Ud extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ju=new $t,Zl=new jr,Pa=new Rn,Da=new I;class cM extends _e{constructor(t=new Ue,e=new Ud){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Ju.copy(s).invert(),Zl.copy(t.ray).applyMatrix4(Ju);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const m=l.getX(g);Da.fromBufferAttribute(u,m),Zu(Da,m,c,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Da.fromBufferAttribute(u,g),Zu(Da,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zu(n,t,e,i,s,r,a){const o=Zl.distanceSqToPoint(n);if(o<e){const c=new I;Zl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}class Nd extends Ve{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,s=[],r=[],a=[],o=new I,c=new $t;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(De(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(De(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Lc extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){const i=e||new ut,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hM extends Lc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Ia=new I,xl=new Pc,yl=new Pc,Ml=new Pc;class uM extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ia.subVectors(s[0],s[1]).add(s[0]),l=Ia);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),yl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Ml.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ml.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(xl.calc(c),yl.calc(c),Ml.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qu(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function fM(n,t){const e=1-n;return e*e*t}function dM(n,t){return 2*(1-n)*n*t}function pM(n,t){return n*n*t}function Dr(n,t,e,i){return fM(n,t)+dM(n,e)+pM(n,i)}function mM(n,t){const e=1-n;return e*e*e*t}function gM(n,t){const e=1-n;return 3*e*e*n*t}function _M(n,t){return 3*(1-n)*n*n*t}function vM(n,t){return n*n*n*t}function Ir(n,t,e,i,s){return mM(n,t)+gM(n,e)+_M(n,i)+vM(n,s)}class Fd extends Bn{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xM extends Bn{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y),Ir(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Od extends Bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yM extends Bn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kd extends Bn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class MM extends Bn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bd extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Qu(o,c.x,l.x,h.x,u.x),Qu(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var tf=Object.freeze({__proto__:null,ArcCurve:hM,CatmullRomCurve3:uM,CubicBezierCurve:Fd,CubicBezierCurve3:xM,EllipseCurve:Lc,LineCurve:Od,LineCurve3:yM,QuadraticBezierCurve:kd,QuadraticBezierCurve3:MM,SplineCurve:Bd});class SM extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tf[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new tf[s.type]().fromJSON(s))}return this}}class ef extends SM{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Od(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new kd(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new Fd(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Bd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new Lc(t,e,i,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zd extends Ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vr extends Ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let d=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function y(){const S=new I,E=new I;let M=0;const R=(e-t)/i;for(let P=0;P<=r;P++){const x=[],b=P/r,C=b*(e-t)+t;for(let N=0;N<=s;N++){const B=N/s,T=B*c+o,D=Math.sin(T),F=Math.cos(T);E.x=C*D,E.y=-b*i+m,E.z=C*F,u.push(E.x,E.y,E.z),S.set(D,R,F).normalize(),f.push(S.x,S.y,S.z),p.push(B,1-b),x.push(g++)}_.push(x)}for(let P=0;P<s;P++)for(let x=0;x<r;x++){const b=_[x][P],C=_[x+1][P],N=_[x+1][P+1],B=_[x][P+1];h.push(b,C,B),h.push(C,N,B),M+=6}l.addGroup(d,M,0),d+=M}function v(S){const E=g,M=new ut,R=new I;let P=0;const x=S===!0?t:e,b=S===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const T=N/s*c+o,D=Math.cos(T),F=Math.sin(T);R.x=x*F,R.y=m*b,R.z=x*D,u.push(R.x,R.y,R.z),f.push(0,b,0),M.x=D*.5+.5,M.y=F*.5*b+.5,p.push(M.x,M.y),g++}for(let N=0;N<s;N++){const B=E+N,T=C+N;S===!0?h.push(T,T+1,B):h.push(T+1,T,B),P+=3}l.addGroup(d,P,S===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dc extends Vr{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Dc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gd extends ef{constructor(t){super(t),this.uuid=_n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new ef().fromJSON(s))}return this}}const bM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Vd(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,p;if(i&&(r=RM(n,t,r,e)),n.length>80*e){o=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Hr(r,a,e,o,c,p,0),a}};function Vd(n,t,e,i,s){let r,a;if(s===BM(n,t,e,i)>0)for(r=t;r<e;r+=i)a=nf(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=nf(r,n[r],n[r+1],a);return a&&Eo(a,a.next)&&(Xr(a),a=a.next),a}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Eo(e,e.next)||ge(e.prev,e,e.next)===0)){if(Xr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Hr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&IM(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?EM(n,i,s,r):wM(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Xr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=TM(hs(n),t,e),Hr(n,t,e,i,s,r,2)):a===2&&AM(n,t,e,i,s,r):Hr(hs(n),t,e,i,s,r,1);break}}}function wM(n){const t=n.prev,e=n,i=n.next;if(ge(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Gs(s,o,r,c,a,l,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function EM(n,t,e,i){const s=n.prev,r=n,a=n.next;if(ge(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=Ql(p,g,t,e,i),y=Ql(_,m,t,e,i);let v=n.prevZ,S=n.nextZ;for(;v&&v.z>=d&&S&&S.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Gs(o,h,c,u,l,f,v.x,v.y)&&ge(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Gs(o,h,c,u,l,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Gs(o,h,c,u,l,f,v.x,v.y)&&ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=y;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Gs(o,h,c,u,l,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function TM(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Eo(s,r)&&Hd(s,i,i.next,r)&&Wr(s,r)&&Wr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Xr(i),Xr(i.next),i=n=r),i=i.next}while(i!==n);return hs(i)}function AM(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&FM(a,o)){let c=Wd(a,o);a=hs(a,a.next),c=hs(c,c.next),Hr(a,t,e,i,s,r,0),Hr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function RM(n,t,e,i){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Vd(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(NM(l));for(s.sort(CM),r=0;r<s.length;r++)e=LM(s[r],e);return e}function CM(n,t){return n.x-t.x}function LM(n,t){const e=PM(n,t);if(!e)return t;const i=Wd(e,n);return hs(i,i.next),hs(e,e.next)}function PM(n,t){let e=t,i=-1/0,s;const r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gs(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Wr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&DM(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function DM(n,t){return ge(n.prev,n,t.prev)<0&&ge(t.next,n,n.next)<0}function IM(n,t,e,i){let s=n;do s.z===0&&(s.z=Ql(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,UM(s)}function UM(n){let t,e,i,s,r,a,o,c,l=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(a>1);return n}function Ql(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function NM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function FM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!OM(n,t)&&(Wr(n,t)&&Wr(t,n)&&kM(n,t)&&(ge(n.prev,n,t.prev)||ge(n,t.prev,t))||Eo(n,t)&&ge(n.prev,n,n.next)>0&&ge(t.prev,t,t.next)>0)}function ge(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Eo(n,t){return n.x===t.x&&n.y===t.y}function Hd(n,t,e,i){const s=Na(ge(n,t,e)),r=Na(ge(n,t,i)),a=Na(ge(e,i,n)),o=Na(ge(e,i,t));return!!(s!==r&&a!==o||s===0&&Ua(n,e,t)||r===0&&Ua(n,i,t)||a===0&&Ua(e,n,i)||o===0&&Ua(e,t,i))}function Ua(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Na(n){return n>0?1:n<0?-1:0}function OM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Wr(n,t){return ge(n.prev,n,n.next)<0?ge(n,t,n.next)>=0&&ge(n,n.prev,t)>=0:ge(n,t,n.prev)<0||ge(n,n.next,t)<0}function kM(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wd(n,t){const e=new tc(n.i,n.x,n.y),i=new tc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function nf(n,t,e,i){const s=new tc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function BM(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Ur{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Ur.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];sf(t),rf(i,t);let a=t.length;e.forEach(sf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,rf(i,e[c]);const o=bM.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function sf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function rf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ic extends Ue{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,p=new I,g=new ut;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const d=r+m/i*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let d=0;d<i;d++){const y=d+m,v=y,S=y+i+1,E=y+i+2,M=y+1;o.push(v,S,M),o.push(S,E,M)}}this.setIndex(o),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Uc extends Ue{constructor(t=new Gd([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let p=f.shape;const g=f.holes;Ur.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const y=g[m];Ur.isClockWise(y)===!0&&(g[m]=y.reverse())}const _=Ur.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const y=g[m];p=p.concat(y)}for(let m=0,d=p.length;m<d;m++){const y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,d=_.length;m<d;m++){const y=_[m],v=y[0]+u,S=y[1]+u,E=y[2]+u;i.push(v,S,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return zM(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}return new Uc(i,t.curveSegments)}}function zM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Nc extends Ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,f=new I,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const y=[],v=d/i;let S=0;d===0&&a===0?S=.5/e:d===i&&c===Math.PI&&(S=-.5/e);for(let E=0;E<=e;E++){const M=E/e;u.x=-t*Math.cos(s+M*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+M*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(M+S,1-v),y.push(l++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){const v=h[d][y+1],S=h[d][y],E=h[d+1][y],M=h[d+1][y+1];(d!==0||a>0)&&p.push(v,S,M),(d!==i-1||c<Math.PI)&&p.push(S,E,M)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jn extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hd,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tw extends Jn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Fa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function GM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function VM(n){function t(s,r){return n[s]-n[r]}const e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function af(n,t,e){const i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){const o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=n[o+c]}return s}function Xd(n,t,e,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=n[s++];while(r!==void 0)}class To{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){const o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){const o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class HM extends To{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,i){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=t,o=2*e-i;break;case Yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,c=2*i-e;break;case Yh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}const l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,S=p*m-p*_;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+y*a[l+E]+v*a[c+E]+S*a[u+E];return r}}class WM extends To{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class XM extends To{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class zn{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new XM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new WM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new HM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case io:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){const i=this.times,s=i.length;let r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&GM(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xo,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{const u=o*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){const _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const u=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=io;class cr extends zn{}cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=no;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;class qd extends zn{}qd.prototype.ValueTypeName="color";class ho extends zn{}ho.prototype.ValueTypeName="number";class qM extends To{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e);let l=t*o;for(let h=l+o;l!==h;l+=4)Ie.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Jr extends zn{InterpolantFactoryMethodLinear(t){return new qM(this.times,this.values,this.getValueSize(),t)}}Jr.prototype.ValueTypeName="quaternion";Jr.prototype.DefaultInterpolation=io;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;class hr extends zn{}hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=no;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;class uo extends zn{}uo.prototype.ValueTypeName="vector";class ew{constructor(t,e=-1,i,s=w0){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=_n(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(YM(i[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=i.length;r!==a;++r)e.push(zn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(t,e,i,s){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=VM(c);c=af(c,1,h),l=af(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ho(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,i));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(u,f,p,g,_){if(p.length!==0){const m=[],d=[];Xd(p,m,d,g),m.length!==0&&_.push(new u(f,m,d))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)p[f[g].morphTargets[_]]=-1;for(const _ in p){const m=[],d=[];for(let y=0;y!==f[g].morphTargets.length;++y){const v=f[g];m.push(v.time),d.push(v.morphTarget===_?1:0)}s.push(new ho(".morphTargetInfluence["+_+"]",m,d))}c=p.length*a}else{const p=".bones["+e[u].name+"]";i(uo,p+".position",f,"pos",s),i(Jr,p+".quaternion",f,"rot",s),i(uo,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,s=t.length;i!==s;++i){const r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function $M(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ho;case"vector":case"vector2":case"vector3":case"vector4":return uo;case"color":return qd;case"quaternion":return Jr;case"bool":case"boolean":return cr;case"string":return hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function YM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=$M(n.type);if(n.times===void 0){const e=[],i=[];Xd(n.keys,e,i,"value"),n.times=e,n.values=i}return t.parse!==void 0?t.parse(n):new t(n.name,n.times,n.values,n.interpolation)}const xi={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class jM{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const KM=new jM;class Zr{constructor(t){this.manager=t!==void 0?t:KM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";const $n={};class JM extends Error{constructor(t,e){super(t),this.response=e}}class nw extends Zr{constructor(t){super(t)}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=xi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if($n[t]!==void 0){$n[t].push({onLoad:e,onProgress:i,onError:s});return}$n[t]=[],$n[t].push({onLoad:e,onProgress:i,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=$n[t],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),p=f?parseInt(f):0,g=p!==0;let _=0;const m=new ReadableStream({start(d){y();function y(){u.read().then(({done:v,value:S})=>{if(v)d.close();else{_+=S.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let M=0,R=h.length;M<R;M++){const P=h[M];P.onProgress&&P.onProgress(E)}d.enqueue(S),y()}})}}});return new Response(m)}else throw new JM(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{xi.add(t,l);const h=$n[t];delete $n[t];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{const h=$n[t];if(h===void 0)throw this.manager.itemError(t),l;delete $n[t];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class ZM extends Zr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=xi.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Gr("img");function c(){h(),xi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class iw extends Zr{constructor(t){super(t)}load(t,e,i,s){const r=new Ve,a=new ZM(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Ao extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class $d extends Ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Sl=new $t,of=new I,lf=new I;class Fc{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;of.setFromMatrixPosition(t.matrixWorld),e.position.copy(of),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class QM extends Fc{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=ir*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class sw extends Ao{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new QM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const cf=new $t,br=new I,bl=new I;class t1 extends Fc{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),br.setFromMatrixPosition(t.matrixWorld),i.position.copy(br),bl.copy(i.position),bl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(bl),i.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),cf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf)}}class rw extends Ao{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new t1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class e1 extends Fc{constructor(){super(new Sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yi extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new e1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class aw{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,s=t.length;i<s;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class ow extends Zr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=xi.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),xi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});xi.add(t,c),r.manager.itemStart(t)}}const Oc="\\[\\]\\.:\\/",n1=new RegExp("["+Oc+"]","g"),kc="[^"+Oc+"]",i1="[^"+Oc.replace("\\.","")+"]",s1=/((?:WC+[\/:])*)/.source.replace("WC",kc),r1=/(WCOD+)?/.source.replace("WCOD",i1),a1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),o1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),l1=new RegExp("^"+s1+r1+a1+o1+"$"),c1=["material","materials","bones","map"];class h1{constructor(t,e,i){const s=i||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class ne{constructor(t,e,i){this.path=e,this.parsedPath=i||ne.parseTrackName(e),this.node=ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new ne.Composite(t,e,i):new ne(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n1,"")}static parseTrackName(t){const e=l1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=i.nodeName.substring(s+1);c1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ne.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[s];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ne.Composite=h1;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class lw{constructor(t,e,i=0,s=1/0){this.ray=new jr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return ec(t,this,i,e),i.sort(hf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ec(t[s],this,i,e);return i.sort(hf),i}}function hf(n,t){return n.distance-t.distance}function ec(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){const s=n.children;for(let r=0,a=s.length;r<a;r++)ec(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);const Yd="legend-road.settings.v1",jd={quality:"auto",volume:70,muted:!1,control:"standard",slow:"normal",matchMin:4,difficulty:"normal",installHintClosed:!1,tutorial:null};let Ka={...jd};try{const n=JSON.parse(localStorage.getItem(Yd)||"{}");(n.ver??1)<2&&n.matchMin===3&&(n.matchMin=4),Ka={...jd,...n,ver:2}}catch{}const uf=new Set,jt={get:n=>Ka[n],set(n,t){Ka[n]=t;try{localStorage.setItem(Yd,JSON.stringify(Ka))}catch{}uf.forEach(e=>e(n,t))},onChange:n=>uf.add(n)};let nc=12345;const Kd=n=>{nc=n},me=()=>(nc=nc*16807%2147483647)/2147483647,xe=(n,t)=>{const e=document.createElement("canvas");return e.width=n,e.height=t,e};let Jd=1;const u1=n=>{Jd=n};function Ye(n,t){const e=new Nd(n);return e.colorSpace=Pe,e.anisotropy=Jd,t&&(e.wrapS=e.wrapT=eo),e}const f1={high:{dpr:2,shadow:!0},mid:{dpr:1.5,shadow:!0},low:{dpr:1,shadow:!1}};class d1{constructor(t){this.renderer=new Cd({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=td,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.type=Zf,u1(Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),this.scene=null,this.camera=null,this.update=null,this.level=jt.get("quality")==="auto"?"high":jt.get("quality"),this.fps=0,this._frames=[],this._autoChecked=0,this.apply(),addEventListener("resize",()=>this.resize()),jt.onChange((e,i)=>{e==="quality"&&(this.level=i==="auto"?"high":i,this._autoChecked=0,this.apply())}),document.addEventListener("visibilitychange",()=>{document.hidden||(this._last=performance.now())}),this._last=performance.now(),this.renderer.setAnimationLoop(e=>this.tick(e))}apply(){const t=f1[this.level];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.shadowMap.enabled!==t.shadow&&(this.renderer.shadowMap.enabled=t.shadow,this.scene?.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),this.resize()}resize(){const{w:t,h:e}=yo();this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}show(t,e,i){this.scene=t,this.camera=e,this.update=i,this.scene.traverse(s=>{s.material&&(s.material.needsUpdate=!0)}),this.resize()}frame(t){return this.update?.(t,0),this.resize(),this.renderer.render(this.scene,this.camera),this.renderer.domElement}clear(){this.scene=null,this.camera=null,this.update=null}tick(t){if(document.hidden||!this.scene||this.paused)return;const e=this.sheets;if(e&&(performance.now()<e.movingUntil||e.open>0&&(this._skip=!this._skip)))return;const i=Math.min(.05,(t-this._last)/1e3);this._last=t,this._frames.push(i),this._frames.length>60&&this._frames.shift(),this.fps=this._frames.length/this._frames.reduce((s,r)=>s+r,1e-4),this.update?.(i,t/1e3),this.renderer.render(this.scene,this.camera),jt.get("quality")==="auto"&&this._frames.length===60&&t-this._autoChecked>2e3&&(this._autoChecked=t,this.fps<40&&this.level!=="low"&&(this.level=this.level==="high"?"mid":"low",this._frames=[],this.apply()))}}const p1={W:68,L:105},ic={night:{sky:["#0a1630","#142a52","#27406e"],fog:[660002,90,300],hemi:[13623551,2375724,1.25],sun:[16777215,2.1],fill:.7,lamps:1},"night-cloud":{sky:["#0b1220","#18233a","#2a3650"],fog:[922658,80,280],hemi:[13622514,2375724,1.2],sun:[16777215,2],fill:.7,lamps:1},"night-rain":{sky:["#070b14","#101828","#1e2a40"],fog:[1317930,45,210],hemi:[12635878,2243114,1.1],sun:[16054271,1.9],fill:.6,lamps:1,wet:1},"night-snow":{sky:["#0d1322","#1d2638","#36415a"],fog:[2765380,40,200],hemi:[14673652,3820100,1.35],sun:[16054271,1.9],fill:.7,lamps:1},sun:{sky:["#2f6fc4","#6ea6e4","#c4dcf2"],fog:[11848678,140,420],hemi:[14872319,3955248,1.15],sun:[16773336,2.7],fill:.45,lamps:0},cloud:{sky:["#6f7b8a","#9aa4b1","#c3c9d1"],fog:[11186876,110,360],hemi:[15265267,3952692,1.6],sun:[15922424,1],fill:.55,lamps:0,soft:1},rain:{sky:["#465060","#646e7c","#868f9b"],fog:[7239556,50,240],hemi:[13818598,3426350,1.45],sun:[15659768,.8],fill:.5,lamps:.55,soft:1,wet:1},snow:{sky:["#8c96a3","#b6bec8","#dde1e6"],fog:[13488857,45,220],hemi:[15791096,5925472,1.7],sun:[16054010,.9],fill:.55,lamps:.55,soft:1}},m1=(n,t)=>n?t&&t!=="sun"?`night-${t}`:"night":t&&ic[t]?t:"sun";function Zd(n,t={}){const e=t.quality||"high",i=ic[m1(t.night!==!1,t.weather)]||ic.night,s=t.homeColors||["#d0111f","#a80d18","#e8323c"],r=e==="low"?10:20,{W:a,L:o}=p1;{const E=xe(8,512),M=E.getContext("2d"),R=M.createLinearGradient(0,0,0,512);R.addColorStop(0,i.sky[0]),R.addColorStop(.5,i.sky[1]),R.addColorStop(1,i.sky[2]),M.fillStyle=R,M.fillRect(0,0,8,512),n.background=Ye(E),n.fog=new Ac(i.fog[0],i.fog[1],i.fog[2])}{const E=xe(a*r,o*r),M=E.getContext("2d");for(let k=0;k<20;k++)M.fillStyle=k%2?"#2c8440":"#34964a",M.fillRect(0,k*o*r/20,a*r,o*r/20+1);const R=e==="low"?2e4:9e4;for(let k=0;k<R;k++)M.fillStyle=me()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.07)",M.fillRect(me()*a*r,me()*o*r,2,4);M.strokeStyle="rgba(255,255,255,0.95)",M.fillStyle="rgba(255,255,255,0.95)";const P=.12*r,x=P/2;M.lineWidth=P;const b=a*r/2,C=o*r/2,N=k=>b+k*r,B=k=>{M.beginPath(),k.forEach(([K,Q],J)=>J?M.lineTo(K,Q):M.moveTo(K,Q)),M.stroke()},T=(k,K)=>{M.beginPath(),M.arc(k,K,.11*r,0,7),M.fill()};M.strokeRect(x,x,a*r-P,o*r-P),B([[0,C],[a*r,C]]),M.beginPath(),M.arc(b,C,9.15*r-x,0,7),M.stroke(),T(b,C);for(const[k,K,Q]of[[0,0,0],[a*r,0,Math.PI/2],[a*r,o*r,Math.PI],[0,o*r,-Math.PI/2]])M.beginPath(),M.arc(k,K,1*r-x,Q,Q+Math.PI/2),M.stroke();const D=Math.asin((5.5*r-x)/(9.15*r-x));for(const k of[!0,!1]){const K=k?1:-1,Q=k?0:o*r,J=tt=>Q+K*tt*r;B([[N(-20.16)+x,J(0)],[N(-20.16)+x,J(16.5)-K*x],[N(20.16)-x,J(16.5)-K*x],[N(20.16)-x,J(0)]]),B([[N(-9.16)+x,J(0)],[N(-9.16)+x,J(5.5)-K*x],[N(9.16)-x,J(5.5)-K*x],[N(9.16)-x,J(0)]]),T(b,J(11)),M.beginPath(),M.arc(b,J(11),9.15*r-x,k?D:Math.PI+D,k?Math.PI-D:-D),M.stroke()}const F=i.wet?{color:12897732,roughness:.5,metalness:.05}:{roughness:.92},V=new le(new En(a,o).rotateX(-Math.PI/2),new Jn({map:Ye(E),...F}));V.position.y=.01,V.receiveShadow=!0,n.add(V);const W=xe(256,256),H=W.getContext("2d");H.fillStyle="#2a7f3d",H.fillRect(0,0,256,256);for(let k=0;k<4e3;k++)H.fillStyle=me()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.08)",H.fillRect(me()*256,me()*256,2,4);const Y=Ye(W,!0);Y.repeat.set(14,18);const q=new le(new En(84,122).rotateX(-Math.PI/2),new Jn({map:Y,...i.wet?{color:12897732,roughness:.55}:{roughness:.95}}));if(q.receiveShadow=!0,n.add(q),e!=="low"){const k=xe(256,256),K=k.getContext("2d");for(let tt=0;tt<2600;tt++)K.fillStyle=me()<.5?"rgba(210,255,170,0.16)":"rgba(0,40,10,0.2)",K.fillRect(me()*256,me()*256,1.5,5+me()*5);const Q=Ye(k,!0);Q.repeat.set(40,60);const J=new le(new En(84,122).rotateX(-Math.PI/2),new Sn({map:Q,transparent:!0,depthWrite:!1}));J.position.y=.02,n.add(J)}const rt=new le(new En(400,400).rotateX(-Math.PI/2),new Jn({color:2764602,roughness:1}));rt.position.y=-.02,n.add(rt)}const c={},l=(E,M)=>{const R=new Yi,P=new Jn({color:16777215,roughness:.4});for(const B of[-3.72,3.72]){const T=new le(new Vr(.06,.06,2.5,12),P);T.position.set(B,1.25,0),T.castShadow=!0,R.add(T)}const x=new le(new Vr(.06,.06,7.56,12).rotateZ(Math.PI/2),P);x.position.y=2.5,x.castShadow=!0,R.add(x);const b=xe(128,128),C=b.getContext("2d");C.strokeStyle="rgba(255,255,255,0.75)",C.lineWidth=3;for(let B=0;B<=128;B+=16)C.beginPath(),C.moveTo(B,0),C.lineTo(B,128),C.moveTo(0,B),C.lineTo(128,B),C.stroke();const N=(B,T,D,F,V,W,H)=>{const Y=Ye(b,!0);Y.repeat.set(B*2.2,T*2.2);const q=new le(new En(B,T),new Sn({map:Y,transparent:!0,side:ze,depthWrite:!1}));(c[E<0?"-":"+"]||=[]).push(q.material),q.rotation.set(D,F,0),q.position.set(V,W,H),R.add(q)};N(7.44,2.5,0,0,0,1.25,-2*M),N(7.44,2,Math.PI/2,0,0,2.5,-1*M),N(2,2.5,0,Math.PI/2,-3.72,1.25,-1*M),N(2,2.5,0,Math.PI/2,3.72,1.25,-1*M),R.position.z=E-Math.sign(E)*.06,n.add(R)};l(-o/2,1),l(o/2,-1);const h=44,u=62,f=18,p=10,g=E=>{const M=[],R=[[h-f,-44,-Math.PI/2],[h-f,u-f,0],[-26,u-f,Math.PI/2],[-26,-44,Math.PI]];for(const[P,x,b]of R)for(let C=0;C<=p;C++){const N=b+C/p*Math.PI/2;M.push([P+Math.cos(N)*(f+E),x+Math.sin(N)*(f+E)])}return M.push(M[0]),M},_=(E,M,R,P,x,b,C)=>{const N=g(E),B=g(R),T=g((E+R)/2),D=[],F=[],V=[];let W=0;for(let q=0;q<N.length;q++)if(q&&(W+=Math.hypot(T[q][0]-T[q-1][0],T[q][1]-T[q-1][1])),D.push(N[q][0],M,N[q][1],B[q][0],P,B[q][1]),F.push(W/b,0,W/b,C),q){const rt=q*2;V.push(rt-2,rt-1,rt,rt,rt-1,rt+1)}const H=new Ue;H.setAttribute("position",new te(D,3)),H.setAttribute("uv",new te(F,2)),H.setIndex(V),H.computeVertexNormals();const Y=new le(H,x);return n.add(Y),Y};{const E=xe(512,512),M=E.getContext("2d");M.fillStyle="#141a26",M.fillRect(0,0,512,512);const R=[...s,...s,"#f2f2f2","#16161a","#c9a227"],P=["#e8c4a0","#d9a77f","#f0d2b4","#b98562"];for(let Y=0;Y<26;Y++)for(let q=0;q<37;q++){if(me()<.07)continue;const rt=q*14+Y%2*7+me()*3,k=Y*20+4;M.fillStyle=R[me()*R.length|0],M.fillRect(rt,k+7,11,12),M.fillStyle=P[me()*4|0],M.beginPath(),M.arc(rt+5.5,k+4,4,0,7),M.fill(),me()<.5&&(M.fillStyle="#1a1512",M.beginPath(),M.arc(rt+5.5,k+2.5,4,Math.PI,0),M.fill())}const x=Y=>{const q=Ye(E,!0);return q.repeat.set(1,Y),new Sn({map:q,side:ze,color:10263708})},b=new Jn({color:1053983,roughness:.9,side:ze});_(0,0,0,2.2,b,20,1),_(0,2.2,15,10.5,x(1.4),19,1),_(15,10.5,15,13.5,b,20,1),_(15.5,13.5,38,34,x(2.4),19,1),_(38,34,38,38,b,20,1);const C=xe(256,64),N=C.getContext("2d");N.fillStyle="#3b4658",N.fillRect(0,0,256,64),N.fillStyle="#566379",N.fillRect(0,0,10,64),N.fillRect(128,0,10,64),N.fillStyle="#4a566b",N.fillRect(0,28,256,5),_(21,40,39,37.5,new Sn({map:Ye(C,!0),side:ze}),12,1);const B=xe(1024,32),T=B.getContext("2d");T.fillStyle="#b3121f",T.fillRect(0,0,1024,32),T.fillStyle="#fff",T.font="bold 22px sans-serif";for(let Y=0;Y<4;Y++)T.fillText("LEGEND ROAD   ★   WE ARE ONE   ★",20+Y*520,24);_(14.9,11.2,14.9,12.6,new Sn({map:Ye(B,!0),side:ze}),60,1),_(21,39.7,22.6,39.5,new Sn({color:i.lamps?16777215:10134450,side:ze,fog:!1}),20,1);const D=xe(128,128),F=D.getContext("2d"),V=F.createRadialGradient(64,64,0,64,64,64);V.addColorStop(0,"rgba(255,255,255,1)"),V.addColorStop(.2,"rgba(225,235,255,0.55)"),V.addColorStop(1,"rgba(200,220,255,0)"),F.fillStyle=V,F.fillRect(0,0,128,128);const W=Ye(D),H=g(21.5);for(let Y=0;Y<H.length-1&&i.lamps;Y++){const q=new nM(new Ld({map:W,blending:Gl,depthWrite:!1,fog:!1,opacity:.9*i.lamps}));q.position.set(H[Y][0],39.3,H[Y][1]),q.scale.setScalar(Y%2?9:16),n.add(q)}}{const E=xe(2048,64),M=E.getContext("2d"),R=["LEGEND ROAD","SOI SPORTS","YUTY DRINK","NIGHT GAME TV","KICKOFF BANK","J CAREER"],P=["#0d2d6b","#ffffff","#111111","#0b6b3a","#ffffff","#7a0d17"],x=["#ffffff","#b3121f","#f5c451","#ffffff","#0d2d6b","#ffffff"];M.font="bold 40px sans-serif",M.textBaseline="middle",M.textAlign="center";for(let C=0;C<6;C++)M.fillStyle=P[C],M.fillRect(C*341.4,0,342,64),M.fillStyle=x[C],M.fillText(R[C],C*341.4+170,34);const b=(C,N,B,T)=>{const D=Ye(E,!0);D.repeat.set(C/60,1);const F=new le(new En(C,1),new Sn({map:D}));F.position.set(N,.5,B),F.rotation.y=T,n.add(F)};b(60,0,-o/2-5.5,0),b(60,0,o/2+5.5,Math.PI),b(100,-a/2-4.5,0,Math.PI/2),b(100,a/2+4.5,0,-Math.PI/2)}n.add(new $d(i.hemi[0],i.hemi[1],i.hemi[2]));const m=new yi(i.sun[0],i.sun[1]);m.castShadow=e!=="low",m.shadow.mapSize.set(e==="high"?2048:1024,e==="high"?2048:1024),Object.assign(m.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:200}),m.shadow.bias=-5e-4,m.shadow.radius=i.soft?6:3,n.add(m,m.target);const d=new yi(14674175,i.fill);d.position.set(40,50,-30),n.add(d);const y=t.night===!1?(E,M)=>{m.position.set(E-22,85,M+18),m.target.position.set(E,0,M)}:(E,M)=>{m.position.set(E-28,70,M+34),m.target.position.set(E,0,M)};y(0,0);const v=t.weather==="rain"||t.weather==="snow"?g1(n,t.weather,e,t.night!==!1):null;return{aimLight:y,setNet:(E,M)=>{for(const R of c[E]||[])R.opacity!==M&&(R.opacity=M)},fx:v?(E,M)=>v(E,M):null}}function g1(n,t,e,i){const s=t==="rain",r=(s?{high:2200,mid:1400,low:700}:{high:1600,mid:1e3,low:500})[e]||1400,a=24,o=20,c=xe(32,64),l=c.getContext("2d");if(s){const v=l.createLinearGradient(0,0,0,64);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.55,"rgba(255,255,255,0.9)"),v.addColorStop(1,"rgba(255,255,255,0.2)"),l.strokeStyle=v,l.lineWidth=2.2,l.beginPath(),l.moveTo(18,0),l.lineTo(14,64),l.stroke()}else{const v=l.createRadialGradient(16,32,0,16,32,12);v.addColorStop(0,"rgba(255,255,255,1)"),v.addColorStop(.5,"rgba(255,255,255,0.7)"),v.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=v,l.fillRect(0,0,32,64)}const h=Ye(c),u=new Float32Array(r*3),f=new Float32Array(r);for(let v=0;v<r;v++)u[v*3]=(me()*2-1)*a,u[v*3+1]=me()*o,u[v*3+2]=(me()*2-1)*a,f[v]=me()*6.28;const p=new Ue;p.setAttribute("position",new ln(u,3));const g=new Ud({map:h,size:s?.55:.3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,opacity:s?i?.58:.5:.95,color:s?i?13162224:14673647:16777215}),_=new cM(p,g);_.frustumCulled=!1,n.add(_);const m=s?13:1.3,d=s?1.4:.3;let y=0;return(v,S)=>{y+=v;const E=S.position.x,M=S.position.z;for(let R=0;R<r;R++){const P=R*3;let x=u[P]+d*v+(s?0:Math.sin(y*1.3+f[R])*.5*v),b=u[P+1]-m*v*(s?1:.7+.3*Math.sin(f[R])),C=u[P+2];b<0&&(b+=o),x-E>a?x-=2*a:x-E<-a&&(x+=2*a),C-M>a?C-=2*a:C-M<-a&&(C+=2*a),u[P]=x,u[P+1]=b,u[P+2]=C}p.attributes.position.needsUpdate=!0}}function Qd(n){const t=new yi(16770767,0),e=new yi(15265535,0);return n.add(t,t.target,e,e.target),(i,s=0,r=0)=>{t.intensity=i?1.15:0,t.position.set(s+2.6,2.6,r-2),t.target.position.set(s,1.55,r),e.intensity=i?.45:0,e.position.set(s-2.4,1.9,r-2.4),e.target.position.set(s,1.6,r)}}const fo=[["hips",-1,0,.96,0],["spine",0,0,.12,0],["chest",1,0,.17,0],["neck",2,0,.27,0],["head",3,0,.075,0],["armL",2,-.18,.215,0],["foreL",5,0,-.3,0],["handL",6,0,-.265,0],["armR",2,.18,.215,0],["foreR",8,0,-.3,0],["handR",9,0,-.265,0],["legL",0,-.092,-.045,0],["shinL",11,0,-.42,0],["footL",12,0,-.415,0],["legR",0,.092,-.045,0],["shinR",14,0,-.42,0],["footR",15,0,-.415,0]],_1=Object.fromEntries(fo.map((n,t)=>[n[0],t])),Ro=["skin","hair","shorts","socks","boots","sleeve","cuff","upperArm","forearm","hand","shortsTrim","sockTrim","ear","bootSole","bootAccent","spare"],v1=Object.fromEntries(Ro.map((n,t)=>[n,t])),ns=[.875,1.535],Zn=[1.572,1.803],Hi=8/1024,x1=n=>{const t=v1[n];return[(t%8+.5)/8,t<8?.1875:.0625]};class y1{constructor(){this.pos=[],this.uv=[],this.si=[],this.sw=[],this.idx=[]}vert(t,e,i){this.pos.push(t[0],t[1],t[2]),this.uv.push(e[0],e[1]);const s=i.slice(0,4),r=s.reduce((a,o)=>a+o[1],0);for(let a=0;a<4;a++)this.si.push(s[a]?_1[s[a][0]]:0),this.sw.push(s[a]?s[a][1]/r:0);return this.pos.length/3-1}ring(t,e,i,s,r,a){const o=this.pos.length/3,c=t.x||0,l=t.y,h=t.z||0,u=t.e||1,f=t.rf??t.rz??t.r,p=t.rb??t.rz??t.r,g=t.rx??t.r,_=t.rxf??g;for(let m=0;m<=i;m++){const d=s+m/i*Math.PI*2,y=-Math.sin(d),v=-Math.cos(d),S=Math.sign(y)*Math.abs(y)**u,E=Math.sign(v)*Math.abs(v)**u,M=S*(v<0?g+(_-g)*-v:g),R=E*(v<0?f:p),P=[c+r[0]*M+a[0]*R,l+r[1]*M+a[1]*R,h+r[2]*M+a[2]*R],x=e.pal?x1(e.pal):[e.wrap[0]+(e.wrap[1]-e.wrap[0])*(m/i),e.v];this.vert(P,x,typeof t.w=="function"?t.w(y,v):t.w)}return o}tube(t,e,i={}){const s=i.a0||0,r=i.U||[1,0,0],a=i.V||[0,0,1],o=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],c=t[0],l=t[t.length-1],h=[(l.x||0)-(c.x||0),l.y-c.y,(l.z||0)-(c.z||0)],u=h[0]*o[0]+h[1]*o[1]+h[2]*o[2]<0,f=g=>g.pal||"wrap";let p=null;t.forEach((g,_)=>{const m=this.ring(g,g,e,s,r,a);p!==null&&this.band(p,m,e,u),p=m;const d=t[_+1];if(d&&f(d)!==f(g)){const y=this.ring(d,g,e,s,r,a);this.band(p,y,e,u),p=null}})}band(t,e,i,s){for(let r=0;r<i;r++){const a=t+r,o=t+r+1,c=e+r,l=e+r+1;s?this.idx.push(a,o,c,o,l,c):this.idx.push(a,c,o,o,c,l)}}blob(t,e,i,s,r=8,a=5){const o=[];for(let c=0;c<=a;c++){const l=Math.PI*c/a,h=Math.max(.02,Math.sin(l));o.push({x:t[0],y:t[1]+e[1]*Math.cos(l),z:t[2],rx:e[0]*h,rz:e[2]*h,w:i,pal:s})}this.tube(o,r)}geometry(){const t=new Ue;t.setAttribute("position",new te(this.pos,3)),t.setAttribute("uv",new te(this.uv,2)),t.setAttribute("skinIndex",new wc(this.si,4)),t.setAttribute("skinWeight",new te(this.sw,4)),t.setIndex(this.idx),t.computeVertexNormals();const e=t.attributes.normal,i=new Map;for(let s=0;s<e.count;s++){const r=`${Math.round(this.pos[s*3]*2e3)},${Math.round(this.pos[s*3+1]*2e3)},${Math.round(this.pos[s*3+2]*2e3)}`;let a=i.get(r);a||i.set(r,a={n:[0,0,0],ids:[]}),a.n[0]+=e.getX(s),a.n[1]+=e.getY(s),a.n[2]+=e.getZ(s),a.ids.push(s)}for(const s of i.values()){const r=Math.hypot(...s.n)||1;for(const a of s.ids)e.setXYZ(a,s.n[0]/r,s.n[1]/r,s.n[2]/r)}return t.boundingSphere=new Rn(new I(0,.9,0),1.5),t.boundingBox=new oi(new I(-1.2,-.3,-1.2),new I(1.2,2.2,1.2)),t}}const wl=new Map;function M1(n="short"){if(wl.has(n))return wl.get(n);const t=new y1,e=l=>.5+Hi+(.5-Hi)*(l-ns[0])/(ns[1]-ns[0]),i=l=>.25+Hi+(.25-2*Hi)*(l-Zn[0])/(Zn[1]-Zn[0]),s=(l,h,u,f,p,g=0)=>({y:l,rx:h,rf:u,rb:f,z:g,w:p,wrap:[0,1],v:e(l),e:.92});t.tube([s(.875,.186,.124,.13,[["hips",1]]),s(.93,.18,.118,.124,[["hips",.85],["spine",.15]]),s(.99,.166,.107,.11,[["hips",.6],["spine",.4]]),s(1.06,.153,.1,.102,[["hips",.25],["spine",.75]]),s(1.14,.156,.104,.102,[["spine",.7],["chest",.3]]),s(1.24,.168,.113,.106,[["spine",.25],["chest",.75]],-.004),s(1.33,.178,.121,.11,[["chest",1]],-.006),s(1.41,.18,.116,.11,[["chest",1]],-.004),s(1.462,.17,.1,.102,[["chest",1]]),s(1.5,.128,.082,.09,[["chest",.85],["neck",.15]],.004),s(1.535,.073,.069,.075,[["chest",.5],["neck",.5]],.006)],20,{a0:-Math.PI/2});const r=l=>(h,u)=>{const f=Math.max(0,u);return[["head",l+(1-l)*(1-f)],["neck",(1-l)*f]]},a=(l,h,u,f,p,g,_)=>({y:l,rx:h,rxf:u,rf:f,rb:p,z:g,w:_,pal:"skin"}),o=(l,h,u,f,p,g,_=[["head",1]])=>({y:l,rx:h,rxf:u,rf:f,rb:p,z:g,w:_,wrap:[Hi,.5-Hi],v:i(l)});t.tube([a(1.5,.07,.07,.06,.068,.008,[["chest",.6],["neck",.4]]),a(1.53,.064,.064,.056,.064,.008,[["chest",.25],["neck",.75]]),a(1.556,.058,.058,.052,.06,.006,[["neck",1]]),a(1.566,.06,.034,.072,.062,0,r(.45)),o(1.572,.062,.026,.088,.064,-.002,r(.6)),o(1.588,.066,.03,.092,.068,-.002,r(.75)),o(1.606,.068,.04,.09,.074,-.002,r(.9)),o(1.632,.07,.058,.09,.086,-.002),o(1.668,.074,.074,.093,.094,0),o(1.706,.077,.077,.096,.1,.004),o(1.744,.074,.074,.092,.1,.006),o(1.776,.06,.06,.074,.084,.008),o(1.795,.036,.036,.044,.052,.008),o(1.803,.004,.004,.004,.004,.008)],16,{a0:Math.PI}),t.blob([0,1.666,-.0945],[.009,.017,.011],[["head",1]],"skin",6,4);for(const l of[-1,1])t.blob([l*.077,1.684,.012],[.009,.026,.015],[["head",1]],"ear",6,4);{const l={short:{off:.008,top:.008,max:1.62},buzz:{off:.003,top:0,max:1.6},volume:{off:.012,top:.032,max:1.64}}[n]||{},h=.62,u=[0,Math.cos(h),Math.sin(h)],f=[0,-Math.sin(h),Math.cos(h)],p=[0,1.7,.006],g=[],_=9;for(let m=0;m<=_;m++){const d=Math.max(.03,l.max*m/_),y=m===_,v=y?0:l.off,S=(.104+v+l.top*Math.cos(d)**2)*Math.cos(d),E=Math.sin(d);g.push({x:0,y:p[1]+u[1]*S,z:p[2]+u[2]*S,rx:(.077+v)*E,rf:(.098+v)*E,rb:(.1+v)*E,w:[["head",1]],pal:"hair"})}t.tube(g,16,{U:[1,0,0],V:f})}for(const l of[-1,1]){const h=l<0,u=h?"armL":"armR",f=h?"foreL":"foreR",p=h?"handL":"handR",g=h?"legL":"legR",_=h?"shinL":"shinR",m=h?"footL":"footR",d=l*.18;t.tube([{x:d-l*.03,y:1.499,r:.012,w:[["chest",.7],[u,.3]],pal:"sleeve"},{x:d-l*.012,y:1.491,r:.036,w:[["chest",.5],[u,.5]],pal:"sleeve"},{x:d,y:1.468,r:.053,w:[["chest",.25],[u,.75]],pal:"sleeve"},{x:d+l*.003,y:1.43,r:.058,w:[[u,1]],pal:"sleeve"},{x:d+l*.003,y:1.37,r:.056,w:[[u,1]],pal:"sleeve"},{x:d,y:1.31,r:.054,w:[[u,1]],pal:"cuff"},{x:d,y:1.295,r:.054,w:[[u,1]],pal:"upperArm"},{x:d,y:1.292,r:.049,w:[[u,1]],pal:"upperArm"},{x:d,y:1.24,r:.048,w:[[u,1]],pal:"upperArm"},{x:d,y:1.195,r:.043,w:[[u,.8],[f,.2]],pal:"upperArm"},{x:d,y:1.165,r:.04,w:[[u,.5],[f,.5]],pal:"forearm"},{x:d,y:1.135,r:.042,w:[[u,.2],[f,.8]],pal:"forearm"},{x:d,y:1.08,r:.044,w:[[f,1]],pal:"forearm"},{x:d,y:.99,r:.036,w:[[f,1]],pal:"forearm"},{x:d,y:.915,rx:.026,rz:.029,w:[[f,.7],[p,.3]],pal:"hand"},{x:d,y:.885,rx:.019,rz:.036,w:[[p,1]],pal:"hand"},{x:d,y:.84,rx:.018,rz:.043,w:[[p,1]],pal:"hand"},{x:d-l*.004,y:.79,rx:.015,rz:.038,z:-.004,w:[[p,1]],pal:"hand"},{x:d-l*.008,y:.745,rx:.011,rz:.026,z:-.008,w:[[p,1]],pal:"hand"},{x:d-l*.01,y:.728,rx:.003,rz:.006,z:-.01,w:[[p,1]],pal:"hand"}],10);const y=l*.092;t.tube([{x:y*.92,y:.93,rx:.078,rz:.092,w:[["hips",.7],[g,.3]],pal:"shorts"},{x:y,y:.86,rx:.085,rz:.1,w:[["hips",.4],[g,.6]],pal:"shorts"},{x:y,y:.78,rx:.09,rz:.1,w:[[g,1]],pal:"shorts"},{x:y,y:.68,rx:.087,rz:.095,w:[[g,1]],pal:"shortsTrim"},{x:y,y:.662,rx:.087,rz:.095,w:[[g,1]],pal:"skin"},{x:y,y:.658,rx:.071,rz:.079,w:[[g,1]],pal:"skin"},{x:y,y:.59,rx:.064,rz:.071,w:[[g,1]],pal:"skin"},{x:y,y:.535,rx:.056,rz:.061,w:[[g,.8],[_,.2]],pal:"skin"},{x:y,y:.495,rx:.053,rz:.057,z:-.003,w:[[g,.5],[_,.5]],pal:"skin"},{x:y,y:.458,rx:.049,rz:.052,w:[[g,.2],[_,.8]],pal:"sockTrim"},{x:y,y:.425,rx:.05,rz:.053,w:[[_,1]],pal:"socks"},{x:y,y:.35,rx:.054,rf:.052,rb:.064,w:[[_,1]],pal:"socks"},{x:y,y:.25,rx:.045,rf:.046,rb:.05,w:[[_,1]],pal:"socks"},{x:y,y:.15,rx:.036,rz:.039,w:[[_,1]],pal:"socks"},{x:y,y:.1,rx:.034,rz:.038,w:[[_,.7],[m,.3]],pal:"socks"},{x:y,y:.07,rx:.034,rz:.04,w:[[_,.4],[m,.6]],pal:"socks"}],12);const v=(S,E,M,R,P)=>({x:y,y:E,z:S,rx:M,rf:P,rb:R,w:[[m,1]],pal:"boots",e:.8});t.tube([v(.074,.04,.01,.016,.014),v(.066,.046,.028,.04,.038),v(.04,.052,.037,.052,.052),v(0,.056,.041,.054,.056),v(-.05,.048,.045,.046,.048),v(-.11,.036,.047,.032,.036),v(-.16,.029,.041,.022,.029),v(-.188,.024,.026,.014,.022),v(-.198,.02,.006,.004,.006)],10,{U:[1,0,0],V:[0,1,0]})}t.tube([{y:1,rx:.146,rz:.096,w:[["hips",.6],["spine",.4]],pal:"shorts"},{y:.93,rx:.164,rz:.104,w:[["hips",1]],pal:"shorts"},{y:.87,rx:.16,rz:.098,w:l=>[["hips",.6],[l<0?"legL":"legR",.4]],pal:"shorts"},{y:.83,rx:.11,rz:.08,w:l=>[["hips",.6],[l<0?"legL":"legR",.4]],pal:"shorts"},{y:.808,rx:.045,rz:.055,w:[["hips",1]],pal:"shorts"},{y:.802,rx:.004,rz:.004,w:[["hips",1]],pal:"shorts"}],16);const c=t.geometry();return wl.set(n,c),c}function S1(){const n=fo.map(([t,,e,i,s])=>{const r=new Dd;return r.name=t,r.position.set(e,i,s),r});return fo.forEach(([,t],e)=>{t>=0&&n[t].add(n[e])}),{list:n,by:Object.fromEntries(n.map(t=>[t.name,t]))}}const po=[{id:"short",name:"ショート",scalp:"full",strands:"straight"},{id:"volume",name:"アップバング",scalp:"full",strands:"straight"},{id:"fade",name:"フェード",scalp:"fade",strands:"straight"},{id:"twoblock",name:"ツーブロック",scalp:"fade",strands:"straight"},{id:"mash",name:"マッシュ",scalp:"full",strands:"straight"},{id:"curly",name:"パーマ",scalp:"full",strands:"curly"},{id:"mohawk",name:"ソフトモヒカン",scalp:"full",strands:"straight"},{id:"buzz",name:"ぼうず",scalp:"buzz",strands:null},{id:"fringe",name:"前髪おろし",scalp:"full",strands:"straight"},{id:"center",name:"センターパート",scalp:"part",strands:"straight"}],El=[{id:"black",name:"黒",hex:"#2a2a30"},{id:"darkbrown",name:"こげ茶",hex:"#3d2b20"},{id:"brown",name:"茶",hex:"#553a24"},{id:"lightbrown",name:"明るい茶",hex:"#86603a"},{id:"blond",name:"金",hex:"#cfae6c"},{id:"ash",name:"アッシュ",hex:"#a39c92"},{id:"red",name:"赤茶",hex:"#74301f"}],sc=[{id:"a",name:"標準"},{id:"b",name:"シャープ",parts:{nose_high:.6,lip_thick:-.25,eye_tilt:.1,brow_angle:.3}},{id:"c",name:"やわらか",parts:{eye_round:.4,nose_bulb:.4,lip_thick:.3,brow_low:-.5}},{id:"d",name:"がっしり",parts:{nose_broad:.5,nose_bulb:.3,mouth_wide:.4,brow_low:.5}},{id:"e",name:"彫りが深い",parts:{brow_low:.8,nose_high:.5}},{id:"f",name:"厚いくちびる",parts:{lip_thick:.8,nose_bulb:.5}},{id:"g",name:"切れ長",parts:{eye_narrow:.35,eye_tilt:.12}},{id:"h",name:"童顔",parts:{eye_round:.5,nose_long:-.4,mouth_low:-.2,brow_low:-.4}},{id:"i",name:"面長",parts:{nose_long:.3,mouth_low:.15,eye_narrow:.15}},{id:"j",name:"たれ目",parts:{eye_tilt:-.4,brow_angle:-.4,eye_round:.3}},{id:"k",name:"大人顔",parts:{brow_low:.6,nose_high:.4,lip_thick:-.3}},{id:"l",name:"くっきり",parts:{eye_round:.5,nose_bulb:.5,lip_thick:.5,brow_low:.4}}],b1=[{id:"eye_narrow",name:"切れ長・一重寄り",min:0,max:1},{id:"eye_round",name:"ぱっちり・二重寄り",min:0,max:.8},{id:"eye_tilt",name:"ツリ目（−でタレ目）",min:-1,max:1},{id:"eye_wide",name:"目の横幅",min:-1,max:1},{id:"eye_apart",name:"目の間隔",min:-1,max:1},{id:"nose_high",name:"細く高い鼻すじ",min:0,max:1},{id:"nose_broad",name:"太い鼻すじ",min:-.7,max:.8},{id:"nose_bulb",name:"団子鼻",min:-.5,max:.7},{id:"nose_long",name:"鼻の長さ",min:-.5,max:.5},{id:"lip_thick",name:"くちびるの厚さ",min:-.45,max:.8},{id:"mouth_wide",name:"口の横幅",min:-.3,max:1},{id:"mouth_low",name:"人中の長さ",min:-.3,max:.5},{id:"brow_low",name:"目とまゆの近さ",min:-1,max:1},{id:"brow_angle",name:"眉頭が下がる（−で八の字）",min:-1,max:1}],tp=["straight","arch","down"],ep=["m","straight","round"],w1=[{id:"seikan",name:"精悍・彫り深",look:{faceShape:{k:.6,d:.25},skin:"#d49a6e",hair:"#2a2a30",hairStyle:"mohawk",hairline:"straight",parts:{brow_low:.3,eye_round:.15,nose_high:.7,nose_long:-.1,nose_bulb:-.2,lip_thick:-.2,mouth_wide:.15,mouth_low:-.1},brow:{shape:"straight",thick:1,dens:.66,dy:.5}}},{id:"doogan",name:"童顔・丸み",look:{faceShape:{h:.7,c:.4},skin:"#ebbb92",hair:"#3d2b20",hairStyle:"short",hairline:"round",parts:{eye_round:.4,eye_wide:.2,eye_apart:.15,nose_long:-.2,nose_bulb:.1,mouth_low:-.2,lip_thick:.1,mouth_wide:.1,brow_low:-.3},brow:{shape:"arch",thick:0,dens:.72,dy:1}}},{id:"sharp",name:"シャープ・面長",look:{faceShape:{i:.7,b:.4},skin:"#f0caa4",hair:"#2a2a30",hairStyle:"center",hairline:"straight",parts:{eye_round:.25,eye_wide:.3,nose_high:.5,nose_long:.2,mouth_low:.05,lip_thick:-.15,brow_low:.15,brow_angle:.15},brow:{shape:"straight",thick:0,dens:.8,dy:0}}},{id:"wild",name:"ワイルド・ごつい",look:{faceShape:{d:.8,k:.2},skin:"#e2ad82",hair:"#2a2a30",hairStyle:"volume",hairline:"m",parts:{nose_bulb:.45,nose_broad:.5,mouth_wide:.45,lip_thick:.15,eye_round:.1,brow_low:.2,brow_angle:.1},brow:{shape:"straight",thick:1,dens:.72,dy:0}}}],Ja=[{id:"as",name:"アジア",mix:{}},{id:"eu",name:"欧米",mix:{eu:1}},{id:"af",name:"アフリカ",mix:{af:1}},{id:"la",name:"南米",mix:{eu:.6,af:.35}},{id:"heu",name:"欧米ミックス",mix:{eu:.55},ui:!1},{id:"haf",name:"アフリカミックス",mix:{af:.6},ui:!1}],ff=[{id:"brown",name:"茶",hex:"#6a4428"},{id:"dark",name:"こげ茶",hex:"#3d2616"},{id:"hazel",name:"ヘーゼル",hex:"#7b6131"},{id:"green",name:"緑",hex:"#56703f"},{id:"blue",name:"青",hex:"#4a7199"},{id:"gray",name:"灰",hex:"#6c7b85"}],E1={e:{eu:.72},f:{af:.72}};function cw(n){const t=n?.faceShape,e=t&&typeof t=="object"?{...t}:t&&t!=="a"?{[t]:1}:{},i=(s,r)=>{e[s]=(e[s]||0)+r};if(typeof t=="string"){for(const[r,a]of Object.entries(sc.find(o=>o.id===t)?.parts||{}))i(r,a);const s=Ja.find(r=>r.id===n?.race);if(s&&s.id!=="as"){for(const[r,a]of Object.entries(E1[t]||{}))i(r,-a);for(const[r,a]of Object.entries(s.mix))i(r,a)}}for(const[s,r]of Object.entries(n?.parts||{}))i(s,r);for(const s of b1)s.id in e&&(e[s.id]=Math.max(s.min,Math.min(s.max,e[s.id])));for(const s of Object.keys(e))e[s]=Math.round(e[s]*1e3)/1e3,e[s]||delete e[s];return e}function df(n,t="as"){const e=l=>Math.round(l*10)/10,i=l=>e((n()*2-1)*l),s=(l,h)=>{let u=n()*h.reduce((f,p)=>f+p,0);for(let f=0;f<l.length;f++)if(u-=h[f],u<0)return l[f];return l[0]},r={},a=n(),o=n();a<.1?r.eye_narrow=e(.2+.3*n()):a<.78&&(r.eye_round=e(.2+.5*n())),o<.35?r.nose_high=e(.3+.7*n()):o<.65&&(r.nose_broad=e(.2+.6*n())),r.nose_bulb=n()<.5?e(.15+.55*n()):e(-.4*n()),Object.assign(r,{eye_tilt:i(.25),eye_wide:i(.8),eye_apart:i(.7),nose_long:i(.45),lip_thick:e(-.4+.9*n()),mouth_wide:e(-.15+.9*n()),mouth_low:i(.3),brow_low:i(.9),brow_angle:e(-.25+.9*n())});for(const l of Object.keys(r))r[l]||delete r[l];const c={shape:s(tp,[5,4,1]),thick:n()<.5?1:0,dens:e(.7+.3*n()),dy:i(2)};return{parts:r,brow:c,hairline:s([null,...ep],[2,3,3,3])}}const Ds=[{id:"light",name:"明るい",hex:"#f0caa4"},{id:"fair",name:"やや明るい",hex:"#ebbb92"},{id:"medium",name:"ふつう",hex:"#e2ad82"},{id:"tan",name:"日焼け",hex:"#d49a6e"},{id:"brown",name:"褐色",hex:"#a9744f"},{id:"dark",name:"濃い",hex:"#7c4f35"}],T1=n=>po.find(t=>t.id===n)||po[0],A1={kr:["大韓民国","韓国","朝鮮","中国","台湾"],br:["ブラジル"],eu:["オーストラリア","スペイン","セルビア","スウェーデン","ドイツ","デンマーク","イスラエル","カナダ","ポーランド","ポルトガル","オランダ","クロアチア","ベルギー","イタリア","フランス","アメリカ","イングランド","スコットランド","ノルウェー","フィンランド","スイス","オーストリア","チェコ","スロベニア","ボスニア","モンテネグロ","ギリシャ","ニュージーランド","アルゼンチン","ウルグアイ","ロシア","ウクライナ","ハンガリー","ルーマニア","ブルガリア","アイルランド"],af:["コートジボワール","ナイジェリア","ジャマイカ","ガーナ","カメルーン","セネガル","コンゴ","ケニア","マリ","ギニア","ハイチ"],la:["コロンビア","ペルー","パラグアイ","ベネズエラ","エクアドル","メキシコ","コスタリカ","ボリビア","チリ"],me:["チュニジア","シリア","イラン","イラク","トルコ","モロッコ","アルジェリア","エジプト","ヨルダン","レバノン"],sea:["フィリピン","マレーシア","タイ","ベトナム","インドネシア","シンガポール","ミャンマー","カンボジア"]};function hw(n){const t=n?.birthplace||"";if(!t)return null;if(/(都|道|府|県)$/.test(t))return/[\u30A1-\u30FA]/.test(n.name||"")?"mix":"jp";for(const[e,i]of Object.entries(A1))if(i.some(s=>t.startsWith(s)))return e;return"mix"}const R1={jp:{skin:[3,9,12,5,0,0],face:[15,11,10,9,2,0,13,9,10,8,8,5],hair:[44,24,12,6,4,3,1]},kr:{skin:[4,10,11,4,0,0],face:[15,12,9,9,1,0,16,8,12,7,8,3],hair:[50,24,10,6,4,4,1]},mix:{skin:[1,2,3,4,6,6],face:[8,7,6,9,13,18,5,5,6,5,7,11],hair:[44,26,10,3,2,0,1],race:[3,0,1,0,3,6]},br:{skin:[2,3,4,5,5,4],face:[7,6,6,9,14,14,3,5,6,5,10,15],hair:[30,26,12,6,4,1,1],race:[0,4,2.5,3.5,0,0]},eu:{skin:[12,8,3,1,.4,.4],face:[9,11,6,10,26,1,3,5,9,5,11,4],hair:[8,18,18,14,12,2,4],race:[0,1,0,0,0,0]},af:{skin:[0,0,0,0,3,10],face:[4,3,4,8,4,38,2,4,4,3,8,18],hair:[60,20,4,0,1,0,0],race:[0,0,1,0,0,0]},la:{skin:[1,3,5,5,2,1],face:[8,7,7,10,14,7,4,6,6,6,9,16],hair:[34,28,12,4,2,1,1],race:[0,3,1,6,0,0]},me:{skin:[2,5,6,4,1,0],face:[8,9,6,10,24,3,4,4,8,4,12,8],hair:[42,30,10,2,0,1,1],race:[0,1,0,0,0,0]},sea:{skin:[0,1,5,7,2,0],face:[11,8,10,9,3,3,8,10,6,8,6,18],hair:[56,26,8,2,1,1,0]}},pf={eu:[30,14,18,12,20,6],heu:[40,20,18,8,10,4],la:[44,34,14,4,3,1],af:[30,70,0,0,0,0],haf:[36,64,0,0,0,0]};function np(n,t={},e=null){const i=(u,f)=>{let p=n()*f.reduce((g,_)=>g+_,0);for(let g=0;g<u.length;g++)if(p-=f[g],p<0)return u[g];return u[0]},s=R1[e];if(s){const u=i(Ds,s.skin),f=Ds.indexOf(u),p=s.face.map((v,S)=>S===5?v*(f>=4?1.6:f<=1?.3:1):S===11?v*(f>=3?1.3:f===0?.6:1):S===4?v*(f<=2?1.15:f>=5?.5:1):v),g=s.race?i(Ja,s.race.map((v,S)=>v*(Ja[S].mix.af?f>=4?1.6:f<=1?.15:f===2?.5:1:Ja[S].mix.eu?f<=2?1.3:f>=5?.25:f===4?.6:1:f>=4?.4:1))).id:"as";g!=="as"&&(p[6]*=.15);const _=i(sc,p).id,m=i(El,f>=4?[70,24,4,0,1,0,0]:s.hair),d=i(po,f>=4?[4,2,8,2,0,8,3,8,1,2]:[16,15,10,15,12,4,9,7,6,6]),y={faceShape:_,skin:u.hex,hair:m.hex,hairStyle:d.id};return g!=="as"&&(y.race=g,y.eyeColor=i(ff,pf[g]).hex),{...y,...df(n,g),...t}}const r=i(sc,[14,11,10,9,5,5,11,8,9,7,6,5]).id,a=r==="e"||r==="f",o=r==="f"?i(Ds,[0,0,1,3,10,10]):r==="e"?i(Ds,[8,8,5,4,2,0]):r==="l"?i(Ds,[1,4,9,10,4,1]):i(Ds,[3,8,12,7,1,0]),c=a?i(El,[8,6,5,3,3,1,1]):i(El,[40,22,12,6,5,3,2]),l=i(po,r==="f"?[4,2,8,2,0,8,3,8,1,2]:[16,15,10,15,12,4,9,7,6,6]),h={faceShape:r,skin:o.hex,hair:c.hex,hairStyle:l.id};return a&&n()<.55&&(h.race=r==="e"?"eu":"af",h.eyeColor=i(ff,pf[h.race]).hex),{...h,...df(n,h.race),...t}}const ip=(n,t=700)=>`${t} ${n}px Oswald, "Arial Narrow", "Helvetica Neue", sans-serif`,mf=n=>{const t=parseInt(n.slice(1),16);return[t>>16&255,t>>8&255,t&255]},qe=(n,t,e)=>{const i=mf(n),s=mf(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")},Tl=new WeakMap;function C1(n){if(Tl.has(n))return Tl.get(n);const t=xe(n.width,n.height),e=t.getContext("2d");return e.fillStyle="#808080",e.fillRect(0,0,t.width,t.height),e.drawImage(n,0,0),Tl.set(n,t),t}const gf=new WeakMap;function Al(n,t,e,i=-1){let s=gf.get(n);s||gf.set(n,s=new Map);const r=t+"x"+e+":"+i;if(s.has(r))return s.get(r);const a=xe(t,e),o=a.getContext("2d");o.drawImage(n,0,0,t,e);const c=o.getImageData(0,0,t,e),l=c.data;for(let h=0;h<l.length;h+=4){const u=(i>=0?l[h+i]:l[h]*.3+l[h+1]*.59+l[h+2]*.11)*(l[h+3]/255);l[h]=l[h+1]=l[h+2]=255,l[h+3]=u}return o.putImageData(c,0,0),s.set(r,a),a}function _f(n,t){const e=n.width,i=n.getContext("2d"),s=e,r=e/2,a=t.shirt,o=t.shirt2||t.trim,c=t.trim,l=t.ink||"#ffffff",h=Hi*e,u=P=>(r-h)*(1-(P-ns[0])/(ns[1]-ns[0]));if(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e,e),i.fillStyle=a,i.fillRect(0,0,s,r),t.pattern==="stripes"){i.fillStyle=o;const P=12;for(let x=0;x<P;x+=2)i.fillRect((x+.5)*s/P,0,s/P,r)}if(t.pattern==="hoops"){i.fillStyle=o;const P=(r-u(1.44))/7;for(let x=0;x<7;x+=2)i.fillRect(0,u(1.44)+P*x,s,P)}t.pattern==="yoke"&&(i.fillStyle=o,i.fillRect(0,0,s,u(1.4))),t.pattern==="band"&&(i.fillStyle=o,i.fillRect(0,u(1.36),s,u(1.24)-u(1.36))),i.fillStyle=c;for(const P of[0,.5,1])i.fillRect(P*s-s*.006,u(1.4),s*.012,r);i.fillRect(0,0,s,u(1.515));for(const P of[0,.5,1]){const x=i.createLinearGradient((P-.11)*s,0,(P+.11)*s,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,"rgba(0,0,0,0.2)"),x.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=x,i.fillRect((P-.11)*s,u(1.44),.22*s,r)}{const P=i.createLinearGradient(0,0,0,r);P.addColorStop(0,"rgba(255,255,255,0.07)"),P.addColorStop(.45,"rgba(0,0,0,0)"),P.addColorStop(1,"rgba(0,0,0,0.13)"),i.fillStyle=P,i.fillRect(0,0,s,r)}const f=(P,x,b,C,N={})=>{const B=u(b-C/2),T=B-u(b+C/2),D=Math.max(8,Math.round(T/.72));i.save(),i.font=ip(D),i.textAlign="left",i.textBaseline="alphabetic";const F=N.spacing&&"letterSpacing"in i?D*N.spacing:0;F&&(i.letterSpacing=`${F}px`);const V=i.measureText(P),W=V.actualBoundingBoxAscent||D*.72,H=Math.max(0,V.actualBoundingBoxDescent||0),Y=Math.max(1,V.width-F),q=T/Math.max(1,W+H),rt=Math.min(1.2*q,N.maxW?N.maxW*s/Y:1/0);i.translate(x,B-H*q),i.scale(rt,q),(t.pattern==="stripes"||t.pattern==="hoops"||N.outline)&&(i.lineJoin="round",i.lineWidth=D*.16,i.strokeStyle=N.outline||a,i.strokeText(P,-Y/2,0)),i.fillStyle=l,i.fillText(P,-Y/2,0),i.restore()};t.num!=null&&(f(String(t.num),.75*s,1.25,.19,{maxW:.2}),f(String(t.num),.25*s,1.275,.085,{maxW:.08})),t.name&&f(t.name,.75*s,1.4,.046,{spacing:.1,maxW:.19});{const P=.312*s,x=u(1.385),b=s*.011;i.fillStyle=l,i.beginPath(),i.moveTo(P-b,x-b),i.lineTo(P+b,x-b),i.lineTo(P+b,x+b*.3),i.lineTo(P,x+b*1.3),i.lineTo(P-b,x+b*.3),i.closePath(),i.fill()}const p=0,g=e/2,_=e/2,m=e/4,d=p+_/2,y=P=>g+h+(m-2*h)*(1-(P-Zn[0])/(Zn[1]-Zn[0])),v=P=>d+P/(Math.PI*2)*(_-2*h);i.fillStyle=t.skin,i.fillRect(p,g,_,m);const S=(P,x)=>{P&&(i.save(),i.globalCompositeOperation=x,i.drawImage(P,p,g,_,m),i.restore())};if(t.headDetail&&(i.save(),i.globalAlpha=t.detailAlpha??.5,i.globalCompositeOperation="soft-light",i.drawImage(t.headDetail,p,g,_,m),i.restore()),t.face)if(S(t.face,"source-over"),t.brows){const P=t.brow,x=P&&(P.thick?t.browsThick:t.browsThin),b=x?Math.max(0,tp.indexOf(P.shape)):-1,C=Al(x||t.brows,_,m,b),N=xe(_,m),B=N.getContext("2d");B.fillStyle=t.browColor||qe(t.hair||"#1c1612","#17110c",.42),B.fillRect(0,0,_,m),B.globalCompositeOperation="destination-in",B.drawImage(C,0,0);const T=x?-((P.dy||0)/1e3)*(m-2*h)/(Zn[1]-Zn[0]):0;i.save(),x&&(i.globalAlpha=Math.max(.3,Math.min(1,P.dens??1))),i.drawImage(N,p,g+T),i.restore()}else{const P=_/256;for(const x of[-1,1])i.strokeStyle=t.browColor||qe(t.hair||"#1c1612","#120c08",.35),i.lineWidth=2.6*P,i.lineCap="round",i.beginPath(),i.moveTo(v(x*.19),y(1.7)),i.quadraticCurveTo(v(x*.4),y(1.706),v(x*.62),y(1.698)),i.stroke()}else{const P=_/256;for(const x of[-1,1]){const b=v(x*.415),C=y(1.703);i.fillStyle="#f4efe9",i.beginPath(),i.ellipse(b,C,5*P,2.2*P,0,0,7),i.fill(),i.fillStyle="#2a1a12",i.beginPath(),i.arc(b,C,2.1*P,0,7),i.fill(),i.strokeStyle=qe(t.skin,"#1a0f0a",.7),i.lineWidth=1.3*P,i.lineCap="round",i.beginPath(),i.moveTo(b-5.4*P,C-1.4*P),i.quadraticCurveTo(b,C-3.6*P,b+5.4*P,C-1.4*P),i.stroke(),i.strokeStyle=qe(t.hair,"#120c08",.3),i.lineWidth=2.6*P,i.beginPath(),i.moveTo(v(x*.19),y(1.722)),i.quadraticCurveTo(v(x*.42),y(1.731),v(x*.66),y(1.722)),i.stroke()}i.strokeStyle=qe(t.skin,"#5a1f1a",.55),i.lineWidth=1.6*P,i.beginPath(),i.moveTo(v(-.21),y(1.628)),i.quadraticCurveTo(v(0),y(1.624),v(.21),y(1.628)),i.stroke()}if(S(t.beard,"source-over"),t.scalp){const P=Al(t.scalp,_,m),x=xe(_,m),b=x.getContext("2d");b.fillStyle=t.hair,b.fillRect(0,0,_,m),b.globalCompositeOperation="destination-in",b.drawImage(P,0,0),i.drawImage(x,p,g);const C=t.hairlineImg&&ep.indexOf(t.hairline);if(C>=0){const N=Al(t.hairlineImg,_,m,C),B=xe(_,m),T=B.getContext("2d");T.fillStyle=t.hairStyle==="buzz"?qe(t.hair,t.skin,.2):t.hair,T.fillRect(0,0,_,m),T.globalCompositeOperation="destination-in",T.drawImage(N,0,0),i.save(),i.globalAlpha=t.hairStyle==="buzz"?.8:1,i.drawImage(B,p,g),i.restore()}}else{const P=[[0,1.758],[.45,1.757],[.8,1.748],[1,1.722],[1.12,1.69],[1.2,1.668],[1.34,1.664],[1.42,1.7],[1.62,1.712],[1.86,1.69],[2.1,1.655],[2.5,1.632],[Math.PI,1.628]];i.fillStyle=t.hairStyle==="buzz"?qe(t.hair,t.skin,.28):t.hair,i.beginPath(),i.moveTo(p,g);for(let x=P.length-1;x>=0;x--)i.lineTo(v(-P[x][0]),y(P[x][1]));for(let x=1;x<P.length;x++)i.lineTo(v(P[x][0]),y(P[x][1]));i.lineTo(p+_,g),i.closePath(),i.fill()}{const P=e/2,x=e/2,b=e/4,C=e/4,N=t.hairStyle==="buzz"?qe(t.hair,t.skin,.28):t.hair;i.fillStyle=N,i.fillRect(P,x,b,C),t.hairStrands&&(i.save(),i.globalCompositeOperation="soft-light",i.drawImage(C1(t.hairStrands),P,x,b,C),i.restore());const B=e*.75;if(t.eyes)i.drawImage(t.eyes,B,x,b,C);else{const T=B+b/2,D=x+C/2,F=b*.42,V=b*ap,W=i.createRadialGradient(T,D,V,T,D,F*1.05);W.addColorStop(0,"#efebe6"),W.addColorStop(.6,"#ddd5ce"),W.addColorStop(1,"#b89d94"),i.fillStyle=W,i.fillRect(B,x,b,C);const H=qe(t.eyeColor||"#6a4428","#140a05",.3),Y=i.createRadialGradient(T,D,V*.3,T,D,V);Y.addColorStop(0,qe(H,"#9a6a44",.14)),Y.addColorStop(.55,H),Y.addColorStop(.8,qe(H,"#120a06",.5)),Y.addColorStop(.93,"#0c0705"),Y.addColorStop(1,"#0a0604"),i.fillStyle=Y,i.beginPath(),i.arc(T,D,V,0,7),i.fill(),i.fillStyle="#070403",i.beginPath(),i.arc(T,D,V*.36,0,7),i.fill();const q=b*.42/15.1,rt=K=>D-(3.2*(1-Math.pow(Math.min(1,Math.abs(K)/(10.5*q)),2.2))-.75)*q,k=K=>{i.beginPath(),i.moveTo(B,x);for(let Q=0;Q<=64;Q++){const J=B+b*Q/64;i.lineTo(J,rt(J-T)+K)}i.lineTo(B+b,x),i.closePath(),i.fill()};i.fillStyle="rgba(40,22,14,0.09)";for(let K=6;K>=1;K--)k(K*.32*q);i.fillStyle="rgba(24,14,10,0.5)",k(.12*q),i.fillStyle="rgba(22,13,9,0.96)",k(0),i.fillStyle="#ffffff",i.beginPath(),i.arc(T+Ys[0]*V,D+Ys[1]*V,Ys[2]*V,0,7),i.fill(),i.fillStyle="rgba(255,255,255,0.40)",i.beginPath(),i.ellipse(T+V*.34,D+V*.4,V*.16,V*.08,-.4,0,7),i.fill()}}const E=!!t.gk,M=t.sleeve||a,R={skin:t.skin,hair:t.hairStyle==="buzz"?qe(t.hair,t.skin,.28):t.hair,shorts:t.shorts,socks:t.socks,boots:t.boots||"#f2f2f2",sleeve:M,cuff:c,upperArm:E||t.longSleeve?M:t.skin,forearm:E||t.longSleeve?M:t.skin,hand:E?t.glove||"#f4f4f4":t.skin,shortsTrim:t.shortsTrim||t.shorts,sockTrim:t.sockTrim||t.socks,ear:qe(t.skin,"#7a3b2a",.12),bootSole:t.bootSole||qe(t.boots||"#f2f2f2","#1a1a1a",.55),bootAccent:t.bootAccent||qe(t.boots||"#f2f2f2","#1a1a1a",.25),spare:"#808080"};return Ro.forEach((P,x)=>{i.fillStyle=R[P]||"#ff00ff",i.fillRect(x%8*e/8,(x<8?.75:.875)*e,e/8,e/8)}),n}let sp=typeof document>"u"||!document.fonts?Promise.resolve():document.fonts.load(ip(64)).catch(()=>{}),rp=!1;sp.then(()=>{rp=!0});const Ys=[-.3,-.24,.22],ap=.205,ki={shirt:.74,head:.56,hairtex:.5,eyes:.06,skin:.58,hair:.5,shorts:.68,socks:.9,boots:.32,sleeve:.74,cuff:.74,upperArm:.58,forearm:.58,hand:.6,shortsTrim:.68,sockTrim:.9,ear:.56,bootSole:.7,bootAccent:.4,spare:.8},L1=new Set(["skin","upperArm","forearm","hand","ear"]),vf=new Map;function P1({flipY:n=!0,gk:t=!1,longSleeve:e=!1,face:i=null}={}){let s=vf.get(i||"none");s||vf.set(i||"none",s=new Map);const r=`${n}|${t}|${e}`;if(s.has(r))return s.get(r);const a=i?1024:256,o=xe(a,a),c=o.getContext("2d"),l=(p,g,_,m,d,y=0)=>{c.fillStyle=`rgb(${Math.round(y*255)},${Math.round(p*255)},0)`,c.fillRect(g,_,m,d)};l(ki.shirt,0,0,a,a/2),l(ki.head,0,a/2,a/2,a/4,1),l(ki.hairtex,a/2,a/2,a/4,a/4),l(ki.eyes,a*.75,a/2,a/4,a/4,.45);{const p=a/4,g=p*ap;c.fillStyle=`rgb(0,${Math.round(ki.eyes*255)},255)`,c.beginPath(),c.arc(a*.75+p/2+Ys[0]*g,a/2+p/2+Ys[1]*g,Ys[2]*g,0,7),c.fill()}if(i){const p=a/2,g=a/4,_=xe(p,g),m=_.getContext("2d");m.drawImage(i,0,0,p,g);const d=m.getImageData(0,0,p,g),y=d.data;for(let v=0;v<y.length;v+=4)y[v+1]=y[v],y[v]=255,y[v+2]=0,y[v+3]=255;c.putImageData(d,0,a/2)}const h=p=>(t||e)&&(p==="upperArm"||p==="forearm")||t&&p==="hand",u=p=>(t||e)&&(p==="upperArm"||p==="forearm")?ki.sleeve:t&&p==="hand"?.8:ki[p];Ro.forEach((p,g)=>l(u(p),g%8*a/8,(g<8?.75:.875)*a,a/8,a/8,L1.has(p)&&!h(p)));const f=new Nd(o);return f.flipY=n,f.colorSpace=on,f.generateMipmaps=!1,f.minFilter=an,s.set(r,f),f}function D1(n,t=512){const e=xe(t,t);_f(e,n);const i=Ye(e);return rp||sp.then(()=>{_f(e,n),i.needsUpdate=!0}),i}const xf=[new I(0,-.08,.066),new I(0,-.08,-.11),new I(0,-.058,-.196)],wr=new I(0,-.07,-.153),yf=[["hips",new I(0,-.08,0)],["chest",new I(0,0,0)],["head",new I(0,.08,0)],["handL",new I(0,-.08,0)],["handR",new I(0,-.08,0)]],Oa=new Ie,Mf=new Ie,ka=new Ie,Le=new Ie,Sf=new Ie,ji=new Ie,qi=new Ie,gi=new Ie,Ba=new Ie,pe=new I,Bi=new I,pi=new I,zi=new I,Rl=new I,Cl=new I,Is=new I,Ln=new I,bf=new I,za=new I,Ga=new I,I1=22*Math.PI/180;function js(n,t,e){if(!n)return;const i=Math.min(1,Math.abs(n.dot(t))),s=2*Math.acos(i);s>e&&s>1e-5&&(Sf.copy(t),t.slerpQuaternions(n,Sf,e/s))}function U1(n,t,e,i,s,r,a){const o=n.hips,c=n["leg"+t],l=n["shin"+t],h=n["foot"+t];if(!o||!c||!l||!h)return;c.getWorldPosition(Bi),l.getWorldPosition(pi),h.getWorldPosition(zi),Rl.set(zi.x+e,zi.y,zi.z+i);const u=Bi.distanceTo(pi),f=pi.distanceTo(zi);if(u<.05||f<.05)return;Cl.subVectors(Rl,Bi);const p=Cl.length(),g=Math.abs(u-f)+.02,_=u+f-.005,m=Math.max(g,Math.min(_,p));if(p<1e-4)return;Is.copy(Cl).multiplyScalar(1/p);const d=Math.max(-1,Math.min(1,(u*u+m*m-f*f)/(2*u*m))),y=Math.sqrt(Math.max(0,1-d*d));o.getWorldQuaternion(ji),Ln.subVectors(pi,Bi),Ln.addScaledVector(Is,-Ln.dot(Is)),Ln.lengthSq()<.001&&(Ln.set(0,0,-1).applyQuaternion(ji),Ln.addScaledVector(Is,-Ln.dot(Is))),!(Ln.lengthSq()<1e-6)&&(Ln.normalize(),bf.copy(Bi).addScaledVector(Is,u*d).addScaledVector(Ln,u*y),za.subVectors(pi,Bi).normalize(),Ga.subVectors(bf,Bi).normalize(),Ba.setFromUnitVectors(za,Ga),gi.copy(ji).invert(),Le.copy(gi).multiply(Ba).multiply(ji).multiply(c.quaternion).normalize(),js(r?.["leg"+t],Le,a),c.quaternion.copy(Le),c.updateMatrixWorld(!0),l.getWorldPosition(pi),h.getWorldPosition(zi),za.subVectors(zi,pi).normalize(),Ga.subVectors(Rl,pi).normalize(),Ba.setFromUnitVectors(za,Ga),c.getWorldQuaternion(qi),gi.copy(qi).invert(),Le.copy(gi).multiply(Ba).multiply(qi).multiply(l.quaternion).normalize(),js(r?.["shin"+t],Le,a),l.quaternion.copy(Le),l.updateMatrixWorld(!0),s&&(l.getWorldQuaternion(qi),gi.copy(qi).invert(),Le.copy(gi).multiply(s).normalize(),js(r?.["foot"+t],Le,a),h.quaternion.copy(Le),h.updateMatrixWorld(!0)))}const Va=new Map,wf=n=>{const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function N1(n){const t=n.fps||30,e=n.frames||n.root?.length||1,i=Math.max(1/t,(e-1)/t),s=n.root||[],r=n.contact?.L||[],a=n.contact?.R||[],o={};for(const[d,y]of Object.entries(n.rot||{})){const v=new Array(y.length);for(let S=0;S<y.length;S++){const E=y[S];v[S]=new Ie(E[0],E[1],E[2],E[3]).normalize()}o[d]=v}const c=new Array(e),l=new Array(e),h=new Float32Array(e);c[0]=[0,0],l[0]=[0,0];let u=0,f=0,p=0,g=0;for(let d=0;d<e;d++){const y=r[d]===1||a[d]===1;if(h[d]=!y&&(s[d]?.[1]??0)>.3?1:0,d>0){const v=(s[d]?.[0]??0)-(s[d-1]?.[0]??0),S=(s[d]?.[2]??0)-(s[d-1]?.[2]??0),E=r[d-1]===1||a[d-1]===1;y||E?(u+=v,f+=S):(p+=v,g+=S),c[d]=[u,f],l[d]=[p,g]}}const _=new Float32Array(e);for(let d=0;d<e;d++){let y=0,v=0;for(let S=-3;S<=3;S++){const E=Math.max(0,Math.min(e-1,d+S));y+=h[E],v++}_[d]=y/v}const m=[];for(const[d,y]of Object.entries(n.events||{}))typeof y=="number"&&Number.isFinite(y)&&m.push({name:d,sec:y});return m.sort((d,y)=>d.sec-y.sec),{id:n.id||"",fps:t,frames:e,dur:i,loop:!!n.loop,root:s,groundDelta:c,airDelta:l,airSmooth:_,rot:o,boneNames:Object.keys(o),contact:{L:r,R:a},events:m,eventsMap:n.events||{}}}const op=new Map,F1=n=>op.get(n)||null;function O1(n){if(Va.has(n))return Va.get(n);const t=typeof document<"u"&&document.baseURI?document.baseURI:"http://localhost/",e=new URL(`motions/${n}.json`,t),i=fetch(e).then(s=>{if(!s.ok)throw new Error(`loadClip(${n}): ${s.status}`);return s.json()}).then(N1).then(s=>(op.set(n,s),s)).catch(s=>{throw Va.delete(n),s});return Va.set(n,i),i}async function uw(n){const t={};return await Promise.all(n.map(e=>O1(e).then(i=>{t[e]=i}).catch(()=>{t[e]=null}))),t}function k1(n){let t=n.userData._clipState;return t||(t={active:null,lastQuats:null,lastHipsY:null,lastWorldDelta:[0,0]},n.userData._clipState=t),t}function lp(n){const t=n.userData?.bones;if(!t)return null;const e={};for(const[i,s]of Object.entries(t))e[i]=s.quaternion.clone();return e}function B1(n,t,e={}){if(!n||!t)return null;const i=k1(n),s=Math.max(0,Math.min(t.dur,e.from??0)),r=Math.max(.05,e.rate??1),a=Math.max(0,e.blendIn??.1),o=Math.max(0,e.blendOut??.15),c=e.rootScale||[1,1,1],l=[c[0]??1,c[1]??1,c[2]??1],h=Math.max(0,e.hold??0),u=e.root!==!1,f=e.lock!==!1,p=!!e.auto,g=!!(i.active&&!i.active.done&&i.lastQuats),_=g?i.lastQuats:lp(n),m=g?i.lastHipsY:n.userData?.bones?.hips?.position.y??null,d=new Set;for(const S of t.events)S.sec<s-1e-4&&d.add(S.name);const y={clip:t,t:s,from:s,dur:t.dur,hold:h,elapsed:0,rate:r,blendIn:a,blendOut:o,rootScale:l,onEvent:e.onEvent||null,done:!1,fired:d,fromPose:_,fromHipsY:m,chained:g,prevL:null,prevR:null,prevFootQL:null,prevFootQR:null,worldDeltaX:0,worldDeltaZ:0,useRoot:u,lock:f,auto:p,fadeAt:null,fadeDur:0};i.active=y;const v={get t(){return y.t},get dur(){return y.dur},get done(){return y.done},get worldDelta(){return{x:y.worldDeltaX,z:y.worldDeltaZ}},stop(){y.done=!0,i.active===y&&(i.active=null)}};return y.handle=v,v}function cp(n){const t=n?.userData?._clipState;if(!t)return;t.active&&(t.active.done=!0),t.active=null,t.lastQuats=null,t.lastHipsY=null;const e=n.userData?.bones?.hips;e&&(e.position.x=0,e.position.z=0)}function Ef(n,t=.12){const e=n?.userData?._clipState?.active;if(!(!e||e.done)){if(t<=.001){cp(n);return}e.fadeAt==null&&(e.fadeAt=e.elapsed,e.fadeDur=t)}}function z1(n){const t=n?.userData?._clipState?.active;return!!(t&&!t.done)}function fw(n,t=0){n?.userData?._clipState?.active?.auto||Bc(n,t)}function G1(n,t=0){n?.userData?._clipState?.active?.auto&&Bc(n,t)}function Bc(n,t=0){const e=n?.userData?._clipState,i=n?.userData?.bones;if(!e||!e.active||!i)return;const s=e.active,r=s.clip,a=s.dur+s.hold,o=Math.max(0,t);s.elapsed+=o*s.rate;const c=s.t,l=s.from+s.elapsed;r.loop?s.t=(l%s.dur+s.dur)%s.dur:s.t=Math.min(s.dur,l);for(const O of r.events)if(!s.fired.has(O.name)&&s.t>=O.sec-1e-4&&c<=O.sec+.15&&(s.fired.add(O.name),s.onEvent?.(O.name,s.t),e.active!==s||s.done)){e.active&&e.active!==s&&Bc(n,0);return}const h=a-l,u=s.fadeAt!=null?1-(s.elapsed-s.fadeAt)/Math.max(.001,s.fadeDur*s.rate):1;if(!r.loop&&h<=0||u<=0){s.done=!0,e.active=null;const O=i.hips;O&&(O.position.x=0,O.position.z=0);return}const f=Math.max(0,Math.min(r.frames-1,s.t*r.fps)),p=Math.floor(f),g=Math.min(r.frames-1,p+1),_=f-p,m=s.blendIn>1e-4?Math.max(0,Math.min(1,s.elapsed/s.blendIn)):1,d=Math.min(!r.loop&&s.blendOut>1e-4&&h<s.blendOut?wf(h/s.blendOut):1,wf(u)),y=s.chained&&s.blendIn>1e-4&&s.elapsed<s.blendIn&&s.fromPose,v=Math.max(.001,o*30),S=I1*v,E=e.lastQuats||s.fromPose;for(let O=0;O<r.boneNames.length;O++){const nt=r.boneNames[O],et=i[nt];if(!et)continue;const it=r.rot[nt];if(Oa.copy(it[p]),Mf.copy(it[g]),ka.slerpQuaternions(Oa,Mf,_),y&&s.fromPose[nt])Le.slerpQuaternions(s.fromPose[nt],ka,m),d<1&&Le.slerp(et.quaternion,1-d);else{const mt=m*d;mt>=.999?Le.copy(ka):Le.slerpQuaternions(et.quaternion,ka,mt)}E?.[nt]&&js(E[nt],Le,S),et.quaternion.copy(Le)}const M=i.hips,R=r.frames-1,P=r.root[0]||[0,.9,0],x=r.root[p]||P,b=r.root[g]||x,C=x[1]+(b[1]-x[1])*_,N=r.groundDelta[p],B=r.groundDelta[g],T=r.airDelta[p],D=r.airDelta[g],F=N[0]+(B[0]-N[0])*_,V=N[1]+(B[1]-N[1])*_,W=T[0]+(D[0]-T[0])*_,H=T[1]+(D[1]-T[1])*_,Y=(r.root[R]?.[0]??0)-P[0],q=(r.root[R]?.[2]??0)-P[2],rt=r.groundDelta[R][0],k=r.groundDelta[R][1],K=r.airDelta[R][0],Q=r.airDelta[R][1];let J,tt;if(Math.abs(K)>.25){const O=(Y*s.rootScale[0]-rt)/K;J=F+W*O}else J=(F+W)*s.rootScale[0];if(Math.abs(Q)>.25){const O=(q*s.rootScale[2]-k)/Q;tt=V+H*O}else tt=(V+H)*s.rootScale[2];s.useRoot||(J=0,tt=0);const xt=n.rotation.y,yt=Math.cos(xt),gt=Math.sin(xt),It=s.chained?1:m,G=(J*yt+tt*gt)*It,Qt=(-J*gt+tt*yt)*It;s.worldDeltaX=G,s.worldDeltaZ=Qt,M.position.x=0,M.position.z=0;const _t=r.airSmooth[p]+(r.airSmooth[g]-r.airSmooth[p])*_;let bt=C;s.rootScale[1]!==1&&(bt=.25+Math.max(0,C-.25)*(1+(s.rootScale[1]-1)*_t));const vt=M.position.y;if(y&&s.fromHipsY!==null){const O=s.fromHipsY+(bt-s.fromHipsY)*m;M.position.y=O*d+vt*(1-d)}else{const O=m*d;M.position.y=vt+(bt-vt)*O}const ce=n.children[0]?.scale?.y||1;n.position.x+=G,n.position.z+=Qt;const Tt=(r.contact.L?.[p]||0)===1,L=(r.contact.R?.[p]||0)===1;if(Tt||(s.prevL=null,s.prevFootQL=null),L||(s.prevR=null,s.prevFootQR=null),s.lock&&(Tt&&i.footL||L&&i.footR)){n.updateMatrixWorld(!0);const O=2.5*Math.PI/180*v;for(const wt of["L","R"]){const st=wt==="L"?Tt:L,qt=wt==="L"?s.prevFootQL:s.prevFootQR,Ut=i["foot"+wt],At=i["shin"+wt];!st||!qt||!Ut||!At||(Ut.getWorldQuaternion(ji),js(qt,ji,O),At.getWorldQuaternion(qi),gi.copy(qi).invert(),Le.copy(gi).multiply(ji).normalize(),E?.["foot"+wt]&&js(E["foot"+wt],Le,S),Ut.quaternion.copy(Le))}n.updateMatrixWorld(!0);let nt=0,et=0,it=0,mt=0;Tt&&i.footL&&(pe.copy(wr).applyMatrix4(i.footL.matrixWorld),nt=pe.x,et=pe.z),L&&i.footR&&(pe.copy(wr).applyMatrix4(i.footR.matrixWorld),it=pe.x,mt=pe.z);let lt=0,ft=0;Tt&&!L&&s.prevL?(lt=s.prevL[0]-nt,ft=s.prevL[1]-et):L&&!Tt&&s.prevR?(lt=s.prevR[0]-it,ft=s.prevR[1]-mt):Tt&&L&&s.prevL&&s.prevR&&(lt=(s.prevL[0]-nt+(s.prevR[0]-it))*.5,ft=(s.prevL[1]-et+(s.prevR[1]-mt))*.5),(lt||ft)&&(n.position.x+=lt,n.position.z+=ft,s.worldDeltaX+=lt,s.worldDeltaZ+=ft,n.updateMatrixWorld(!0));const Et=.0045*v;for(const wt of["L","R"]){const st=wt==="L"?Tt:L,qt=wt==="L"?s.prevL:s.prevR,Ut=i["foot"+wt];if(!st||!qt||!Ut)continue;pe.copy(wr).applyMatrix4(Ut.matrixWorld);const At=pe.x-qt[0],St=pe.z-qt[1],pt=Math.hypot(At,St);if(pt>Et){const Ft=Et/pt,Zt=qt[0]+At*Ft-pe.x,ue=qt[1]+St*Ft-pe.z;Ut.getWorldQuaternion(Oa),U1(i,wt,Zt,ue,Oa,E,S)}}}n.updateMatrixWorld(!0);let w=1/0;for(const O of["L","R"]){const nt=i["foot"+O];if(nt)for(let et=0;et<xf.length;et++)pe.copy(xf[et]).applyMatrix4(nt.matrixWorld),pe.y<w&&(w=pe.y)}for(let O=0;O<yf.length;O++){const[nt,et]=yf[O],it=i[nt];it&&(pe.copy(et).applyMatrix4(it.matrixWorld),pe.y<w&&(w=pe.y))}w<0&&(M.position.y+=(-w+.001)/Math.max(.5,ce),n.updateMatrixWorld(!0)),Tt&&i.footL&&(pe.copy(wr).applyMatrix4(i.footL.matrixWorld),s.prevL=[pe.x,pe.z],s.prevFootQL||(s.prevFootQL=new Ie),i.footL.getWorldQuaternion(s.prevFootQL)),L&&i.footR&&(pe.copy(wr).applyMatrix4(i.footR.matrixWorld),s.prevR=[pe.x,pe.z],s.prevFootQR||(s.prevFootQR=new Ie),i.footR.getWorldQuaternion(s.prevFootQR)),e.lastQuats=lp(n),e.lastHipsY=M.position.y,e.lastWorldDelta=[s.worldDeltaX,s.worldDeltaZ]}const Tf=new $t,Er=new I,hp=["hipsRx","hipsRy","hipsRz","spineRx","spineRy","spineRz","chestRx","chestRy","chestRz","neckRx","neckRy","headRx","headRy","armLx","armLy","armLz","foreL","armRx","armRy","armRz","foreR","legLx","legLy","legLz","shinL","footL","flatL","legRx","legRy","legRz","shinR","footR","flatR"],Z=Object.fromEntries(hp.map((n,t)=>[n,t])),Us=hp.length,V1=[["armLx","armRx"],["armLy","armRy"],["armLz","armRz"],["foreL","foreR"],["legLx","legRx"],["legLy","legRy"],["legLz","legRz"],["shinL","shinR"],["footL","footR"],["flatL","flatR"]],H1=["hipsRy","hipsRz","spineRy","spineRz","chestRy","chestRz","neckRy","headRy"],Nr=Math.PI*2,_i=(n,t,e)=>Math.max(t,Math.min(e,n)),rn=(n,t,e)=>{const i=_i((e-n)/(t-n),0,1);return i*i*(3-2*i)},Ke=(n,t,e)=>n+(t-n)*e,Ha=[.9,3.2,6,8.6],Ll={thA:[.34,.46,.62,.7],thO:[.02,.12,.22,.28],knS:[1,1.35,1.8,2.1],knT:[.12,.3,.38,.44],lean:[.03,.1,.17,.25],arA:[.3,.55,.85,1.05],elb:[.35,1.25,1.5,1.55],pY:[.07,.1,.14,.17],air:[0,.015,.03,.04],heel:[1,.6,.2,0],fs:[0,.26,.35,.4],ft:[1.12,1,.97,.95]};function W1(n,t){let e=0;for(;e<2&&n>Ha[e+1];)e++;const i=_i((n-Ha[e])/(Ha[e+1]-Ha[e]),0,1);for(const s in Ll)t[s]=Ke(Ll[s][e],Ll[s][e+1],i);return t}const Af=n=>1.25+.37*n,Za=n=>(n%Nr+Nr)%Nr/Math.PI,rc=(n,t)=>n>=t.fs&&n<=t.ft;function Rf(n,t,e,i,s){const r=Za(e);if(rc(r,i)){const a=(r-i.fs)/(i.ft-i.fs);n[Z["leg"+t+"x"]]=i.thO+i.thA*Math.cos(Math.PI*r),n[Z["shin"+t]]=.5*i.knT+.5*i.knT*Math.sin(Math.PI*a)+s,n[Z["flat"+t]]=1,n[Z["foot"+t]]=.3*i.heel*(1-rn(0,.18,a))-.7*rn(.6,1,a)}else{const a=(r>i.ft?r-i.ft:r+2-i.ft)/(2+i.fs-i.ft),o=1-rn(0,.2,a),c=rn(.78,1,a),l=r>i.ft?r:r+2,h=l+.16*Math.sin(Math.PI*_i((l-i.ft)/(2-i.ft),0,1));n[Z["leg"+t+"x"]]=i.thO+i.thA*Math.cos(Math.PI*h),n[Z["shin"+t]]=.5*i.knT+i.knS*Math.sin(Math.PI*a**.72)+s*c,n[Z["flat"+t]]=o+c,n[Z["foot"+t]]=-.7*o-.35*(1-o)*(1-c)+.3*i.heel*c}}const Cf=(n,t)=>{if(t<=0||t>=n.length-1)return 0;const e=n[t][0]-n[t-1][0],i=n[t+1][0]-n[t][0],s=(n[t][1]-n[t-1][1])/e,r=(n[t+1][1]-n[t][1])/i;if(s*r<=0)return 0;const a=2*i+e,o=i+2*e;return(a+o)/(a/s+o/r)},X1=(n,t)=>{const e=t.length;if(n<=t[0][0])return t[0][1];if(n>=t[e-1][0])return t[e-1][1];let i=1;for(;t[i][0]<n;)i++;const[s,r]=t[i-1],[a,o]=t[i],c=a-s,l=(n-s)/c,h=l*l,u=h*l;return(2*u-3*h+1)*r+(u-2*h+l)*c*Cf(t,i-1)+(-2*u+3*h)*o+(u-h)*c*Cf(t,i)},q1={shot:n=>({dur:.92,hit:.33,gate:1.45,ground:[[.05,"air",.025],[.13,"L"],[.45,"air",.045*n],[.6,"R"],[.76,"both"]],k:{legRx:[[0,.2],[.08,-.35],[.13,-.55],[.22,-.65-.2*n],[.28,-.1],[.33,.5],[.44,.85+.75*n],[.52,1.1],[.6,.32],[.76,.1],[.92,.15]],shinR:[[0,.3],[.08,.5],[.13,1],[.22,1.5+.45*n],[.28,1.75],[.33,1.1],[.44,.4],[.52,.55],[.6,.35],[.76,.45],[.92,.3]],footR:[[0,0],[.08,-.5],[.22,-.6],[.28,-.55],[.33,-.25],[.38,-.4],[.44,-.55],[.52,-.3],[.6,.12],[.7,0]],flatR:[[.56,0],[.62,1]],legRz:[[0,.03],[.22,.12],[.33,.02],[.44,-.1],[.6,.03]],legRy:[[0,0],[.22,.15],[.33,.05],[.6,0]],legLx:[[0,.45],[.08,.55],[.13,.42],[.22,.25],[.33,.05],[.44,-.15],[.52,-.4],[.6,-.35],[.76,.25],[.92,.1]],shinL:[[0,.9],[.08,.35],[.13,.15],[.22,.38],[.33,.38],[.44,.3],[.52,.9],[.6,1],[.76,1.2],[.92,.4]],footL:[[0,-.2],[.08,.15],[.13,.1],[.18,0],[.38,0],[.5,-.45],[.6,-.5],[.76,-.2],[.92,0]],flatL:[[.11,0],[.17,1],[.38,1],[.48,0]],legLz:[[0,.05]],legLy:[[0,.12]],hipsRy:[[0,-.05],[.13,-.2],[.22,-.35*n],[.28,-.05],[.33,.18],[.44,.42*n],[.6,.2],[.92,0]],hipsRx:[[0,0],[.13,.04],[.22,.02],[.33,-.05],[.44,-.03],[.92,0]],hipsRz:[[0,0],[.22,.06],[.33,.08],[.6,0],[.92,0]],spineRx:[[0,-.05],[.13,.04],[.22,.05],[.33,-.07],[.44,-.03],[.6,-.06],[.92,-.04]],chestRx:[[0,-.05],[.13,.03],[.22,.04],[.33,-.05],[.44,-.02],[.6,-.05],[.92,-.04]],spineRy:[[0,0],[.22,-.06],[.33,.04],[.44,.08],[.6,.03],[.92,0]],chestRy:[[0,0],[.22,-.12],[.33,.08],[.44,.15],[.6,.05],[.92,0]],spineRz:[[0,0],[.22,-.06],[.33,-.08],[.6,0],[.92,0]],chestRz:[[0,0],[.22,-.05],[.33,-.04],[.6,0]],neckRx:[[0,.1],[.13,-.15],[.22,-.25],[.33,-.32],[.44,-.18],[.6,.05],[.92,.1]],headRx:[[0,.04],[.22,-.1],[.33,-.12],[.5,0],[.92,.04]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.13,-.1],[.22,-.2],[.33,.15],[.44,-.35],[.6,-.2],[.76,.2],[.92,0]],armLz:[[0,.2],[.13,.8],[.22,1.3],[.33,.95],[.44,.6],[.6,.45],[.92,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.13,.6],[.22,.35],[.33,.5],[.44,.7],[.6,.9],[.92,1]],armRx:[[0,.3],[.13,-.2],[.22,-.45],[.33,-.25],[.44,.35],[.6,.25],[.76,-.2],[.92,0]],armRz:[[0,.15],[.22,.35],[.33,.3],[.44,.25],[.92,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.22,.5],[.33,.55],[.44,.8],[.92,1]]}}),pass:n=>({dur:.66,hit:.24,gate:1.45,ground:[[.04,"air",.015],[.11,"L"],[.4,"both"]],k:{legRx:[[0,.2],[.06,-.15],[.11,-.3],[.18,-.3-.15*n],[.24,.2],[.34,.3+.25*n],[.48,.2],[.66,.15]],shinR:[[0,.3],[.06,.5],[.11,.6],[.18,.62],[.24,.56],[.34,.45],[.48,.38],[.66,.3]],footR:[[0,0],[.11,.1],[.18,.2],[.34,.2],[.44,.05],[.66,0]],flatR:[[.36,0],[.42,1]],legRy:[[0,.05],[.11,.3],[.18,.95],[.3,1],[.4,.85],[.5,.2],[.66,.05]],legRz:[[0,.03],[.18,.15],[.24,.12],[.34,.06],[.5,.03]],legLx:[[0,.45],[.06,.5],[.11,.35],[.18,.18],[.24,.05],[.34,-.05],[.48,-.15],[.66,.05]],shinL:[[0,.9],[.06,.3],[.11,.18],[.18,.3],[.24,.3],[.34,.28],[.48,.4],[.66,.3]],footL:[[0,-.2],[.06,.12],[.11,.1],[.16,0],[.4,0],[.48,-.2],[.66,0]],flatL:[[.09,0],[.15,1]],legLz:[[0,.04]],legLy:[[0,.1]],hipsRy:[[0,-.03],[.11,-.1],[.18,-.18],[.24,.05],[.34,.2],[.5,.08],[.66,0]],hipsRx:[[0,0],[.24,-.05],[.66,0]],hipsRz:[[0,0],[.24,.05],[.66,0]],spineRx:[[0,-.05],[.24,-.08],[.66,-.03]],chestRx:[[0,-.05],[.24,-.07],[.66,-.03]],spineRy:[[0,0],[.18,-.04],[.34,.06],[.66,0]],chestRy:[[0,0],[.18,-.06],[.34,.08],[.66,0]],spineRz:[[0,0]],chestRz:[[0,0]],neckRx:[[0,.08],[.11,-.15],[.24,-.3],[.4,-.05],[.66,.06]],headRx:[[0,.03],[.24,-.1],[.4,0],[.66,.03]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.11,0],[.18,.1],[.34,-.2],[.66,0]],armLz:[[0,.2],[.11,.45],[.18,.6],[.34,.45],[.66,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.18,.5],[.66,.9]],armRx:[[0,.3],[.11,-.1],[.18,-.25],[.34,.2],[.66,0]],armRz:[[0,.15],[.18,.35],[.34,.25],[.66,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.18,.55],[.66,.9]]}})},Lf=[[0,-.08,.066],[0,-.08,-.11],[0,-.058,-.196]];class $1{constructor(t,e){this.root=t,this.B=e,this.p=new Float32Array(Us),this.q=new Float32Array(Us),this.g={},this.phase=0,this.t=Math.random()*10,this.v=0,this.vs=0,this.acc=0,this.turn=0,this.yaw=t.rotation.y;const i=e.hips.position.y,s=-e.legL.position.y,r=-e.shinL.position.y,a=-e.footL.position.y;this.dim={hy:i,L1:r,L2:a,base:i-s-r-a+s},this.mode="move",this.jw=0,this.gw=0,this.k=null,this.onKick=null,this.y=i,this.yT=i,this._slide=new I,this.lock=null,this.yA=i;for(const o of["armL","armR","legL","legR"])e[o].rotation.order="XZY";e.hips.rotation.order="YXZ"}play(t,e={}){const i=typeof t=="string"?F1(t):t;return!i||!this.root.userData?.bones?null:B1(this.root,i,{...e,auto:!0})}get playing(){return z1(this.root)}stopClip(t=0){t>0?Ef(this.root,t):cp(this.root)}kick({type:t="shot",foot:e="R",power:i=1}={}){const s=q1[t](_i(i,.3,1)),r=e==="L";let a=0;if(this.vs>1.2){const o=Za(this.phase+(r?Math.PI:0)),c=s.gate-.1,l=s.gate+.3;(o<c||o>l)&&(a=((s.gate-o)%2+2)%2*Math.PI/(Nr*this.vs/Af(this.vs))),a>.35&&(a=0)}return this.k={t:-a,d:s,left:r,done:!1,seg:-1},this.lock=null,Ef(this.root,.1),a+s.hit}get slide(){return this._slide}instep(t="R",e=new I){return this.root.updateMatrixWorld(!0),e.set(0,-.045,-.1).applyMatrix4(this.B["foot"+t].matrixWorld)}get kicking(){return!!this.k}update(t,e=0){this.pose(t,e),G1(this.root,t)}pose(t,e=0){const i=this.p,s=this.B;if(t>0){this.acc+=((e-this.v)/t-this.acc)*Math.min(1,t*6);let C=this.root.rotation.y-this.yaw;C=Math.atan2(Math.sin(C),Math.cos(C)),this.turn+=(_i(C/t,-6,6)-this.turn)*Math.min(1,t*5)}this.yaw=this.root.rotation.y,this.v=e,this.t+=t,this.vs+=(e-this.vs)*Math.min(1,t*8);const r=this.vs,a=this.t;this.phase+=Nr*e*t/Af(Math.max(e,.6));const o=this.phase,c=Math.cos(o),l=Math.sin(o),h=rn(2,9,-this.acc)*rn(.5,3,r+1),u=rn(2,7,this.acc),f=rn(.15,1.1,r),p=rn(1.6,5,r),g=W1(r,this.g);g.thA*=1-.3*h,g.thO+=.07*u,i.fill(0),Rf(i,"L",o,g,.3*h),Rf(i,"R",o+Math.PI,g,.3*h);const _=g.lean+.16*u-.2*h;i[Z.hipsRx]=-.3*_,i[Z.spineRx]=-.35*_,i[Z.chestRx]=-.35*_,i[Z.neckRx]=.4*_,i[Z.headRx]=.2*_,i[Z.hipsRy]=-g.pY*c,i[Z.spineRy]=.9*g.pY*c,i[Z.chestRy]=.9*g.pY*c,i[Z.hipsRz]=-.035*l,i[Z.spineRz]=.025*l;const m=-g.arA*c,d=g.arA*c,y=.45+.3*rn(4,8,r);if(i[Z.armLx]=(m>0?m*y:m)-.1*p,i[Z.armRx]=(d>0?d*y:d)-.1*p,i[Z.foreL]=g.elb*(1+.28*(m/g.arA)),i[Z.foreR]=g.elb*(1+.28*(d/g.arA)),i[Z.armLz]=i[Z.armRz]=.13+.05*p+.3*h,i[Z.armLy]=.3*p*Math.max(0,m),i[Z.armRy]=.3*p*Math.max(0,d),f<1){const C=this.q,N=Math.sin(a*1.7),B=Math.sin(a*.43);C.fill(0),C[Z.legLx]=.05+.01*B,C[Z.legRx]=-.02-.01*B,C[Z.shinL]=.1,C[Z.shinR]=.05,C[Z.flatL]=C[Z.flatR]=1,C[Z.legLz]=C[Z.legRz]=.035,C[Z.legLy]=C[Z.legRy]=.12,C[Z.hipsRz]=.015*B,C[Z.spineRz]=-.012*B,C[Z.chestRx]=.012*N,C[Z.spineRx]=-.02,C[Z.neckRy]=.1*Math.sin(a*.31),C[Z.headRy]=.08*Math.sin(a*.31),C[Z.armLx]=.04,C[Z.armRx]=-.02,C[Z.armLz]=C[Z.armRz]=.14+.012*N,C[Z.foreL]=.24,C[Z.foreR]=.2,C[Z.armLy]=C[Z.armRy]=.25;for(let T=0;T<Us;T++)i[T]=Ke(C[T],i[T],f)}this.jw+=((this.mode==="jockey"?1:0)-this.jw)*Math.min(1,t*7+(t===0?1:0)),this.gw+=((this.mode==="gk"?1:0)-this.gw)*Math.min(1,t*7+(t===0?1:0));const v=Math.max(this.jw,this.gw);if(v>.001){const C=this.q,N=this.gw/(this.jw+this.gw),B=Math.sin(a*3.1)*.03,T=.5*f;C.fill(0),C[Z.legLx]=.58+B+T*.3*c,C[Z.legRx]=.5+B-T*.3*c,C[Z.shinL]=.95+2*B+T*.3*Math.max(0,-l),C[Z.shinR]=.85+2*B+T*.3*Math.max(0,l),C[Z.flatL]=C[Z.flatR]=1,C[Z.legLz]=C[Z.legRz]=Ke(.26,.34,N),C[Z.legLy]=C[Z.legRy]=.2,C[Z.hipsRx]=-.12,C[Z.spineRx]=-.2,C[Z.chestRx]=-.14,C[Z.neckRx]=.3,C[Z.headRx]=.12,C[Z.armLx]=Ke(.2,.55,N),C[Z.armRx]=Ke(.3,.55,N),C[Z.armLz]=Ke(.55,.5,N),C[Z.armRz]=Ke(.5,.5,N),C[Z.foreL]=Ke(.95,1,N),C[Z.foreR]=Ke(1,1,N),C[Z.armLy]=C[Z.armRy]=Ke(.2,-.2,N);for(let D=0;D<Us;D++)i[D]=Ke(i[D],C[D],v)}if(this.k&&(this.k.t+=t)>0){const C=this.k,N=C.d,B=this.q;!C.done&&C.t>=N.hit&&(C.done=!0,this.onKick?.(C));const T=rn(0,.09,C.t)*(1-rn(N.dur-.2,N.dur,C.t));for(let D=0;D<Us;D++)B[D]=i[D];for(const D in N.k)B[Z[D]]=X1(C.t,N.k[D]);if(C.left){for(const[D,F]of V1){const V=B[Z[D]];B[Z[D]]=B[Z[F]],B[Z[F]]=V}for(const D of H1)B[Z[D]]=-B[Z[D]]}for(let D=0;D<Us;D++)i[D]=Ke(i[D],B[D],T);C.t>=N.dur&&(this.k=null)}const S=_i(this.turn*r*.035,-.32,.32);s.hips.rotation.set(i[Z.hipsRx],i[Z.hipsRy],i[Z.hipsRz]+S),s.spine.rotation.set(i[Z.spineRx],i[Z.spineRy],i[Z.spineRz]),s.chest.rotation.set(i[Z.chestRx],i[Z.chestRy],i[Z.chestRz]-S*.4),s.neck.rotation.set(i[Z.neckRx],i[Z.neckRy],-S*.4),s.head.rotation.set(i[Z.headRx],i[Z.headRy],0),s.armL.rotation.set(i[Z.armLx],-i[Z.armLy],-i[Z.armLz]),s.armR.rotation.set(i[Z.armRx],i[Z.armRy],i[Z.armRz]),s.foreL.rotation.x=i[Z.foreL],s.foreR.rotation.x=i[Z.foreR],s.legL.rotation.set(i[Z.legLx],i[Z.legLy],-i[Z.legLz]),s.legR.rotation.set(i[Z.legRx],-i[Z.legRy],i[Z.legRz]),s.shinL.rotation.x=-i[Z.shinL],s.shinR.rotation.x=-i[Z.shinR],s.footL.rotation.x=i[Z.flatL]*(i[Z.shinL]-i[Z.legLx]-i[Z.hipsRx])+i[Z.footL],s.footR.rotation.x=i[Z.flatR]*(i[Z.shinR]-i[Z.legRx]-i[Z.hipsRx])+i[Z.footR];const E=this.plant();let M=E;this._slide.set(0,0,0);const R=this.k&&this.k.t>0?this.groundMode():null;if(R){const C=this.k;if(R.side)this.y=M=this.plant(R.side),s.hips.position.y=M,this.footLock(R.side,R.i);else if(R.air){C.seg!==R.i&&(C.seg=R.i,this.yA=this.y);const N=_i((C.t-R.t0)/(R.t1-R.t0),0,1),B=R.next?this.plant(R.next):E;this.y=M=Math.max(E,Ke(this.yA,B,rn(0,1,N))+R.hop*Math.sin(Math.PI*N)),this.lock=null}else this.lock=null,this.y=t>0?Math.max(E,this.y+(E-this.y)*Math.min(1,t*20)):E;R.side&&(C.seg=R.i),s.hips.position.y=this.y,this.yT=this.y;return}this.lock=null;const P=Za(o),x=Za(o+Math.PI);if(f>.5&&v<.5&&!(this.k&&this.k.t>0)&&!rc(P,g)&&!rc(x,g)){const C=P>g.ft&&P<1+g.fs?P:x,N=_i((C-g.ft)/(1+g.fs-g.ft),0,1),B=g.thO+g.thA*Math.cos(Math.PI*g.fs)+i[Z.hipsRx],T=this.dim.base+this.dim.L1*Math.cos(B)+this.dim.L2*Math.cos(B-.5*g.knT);M=Math.max(E,Ke(this.yT,T,N)+g.air*Math.sin(Math.PI*N))}else this.yT=E;this.y=t>0?Math.max(E,this.y+(M-this.y)*Math.min(1,t*30)):M,s.hips.position.y=this.y}groundMode(){const t=this.k,e=t.d.ground,i=h=>t.left&&(h==="L"||h==="R")?h==="L"?"R":"L":h;let s=-1;for(let h=0;h<e.length;h++)t.t>=e[h][0]&&(s=h);if(s<0)return null;const[r,a,o=0]=e[s],c=e[s+1]?.[0]??t.d.dur,l=e[s+1]?.[1];return a==="both"?{i:s,both:!0}:a==="air"?{i:s,air:!0,t0:r,t1:c,hop:o,next:l==="L"||l==="R"?i(l):null}:{i:s,side:i(a)}}footLock(t,e){this.root.updateMatrixWorld(!0),Er.set(...Lf[1]).applyMatrix4(this.B["foot"+t].matrixWorld),!this.lock||this.lock.seg!==e?this.lock={seg:e,side:t,x:Er.x,z:Er.z}:this._slide.set(Er.x-this.lock.x,0,Er.z-this.lock.z)}plant(t){const e=this.B;let i=9;e.hips.position.y=this.dim.hy,e.hips.updateMatrix();for(const s of t?[t]:["L","R"]){const r=e["leg"+s],a=e["shin"+s],o=e["foot"+s];r.updateMatrix(),a.updateMatrix(),o.updateMatrix(),Tf.multiplyMatrices(e.hips.matrix,r.matrix).multiply(a.matrix).multiply(o.matrix);const c=Tf.elements;for(const[l,h,u]of Lf)i=Math.min(i,c[1]*l+c[5]*h+c[9]*u+c[13])}return this.dim.hy-i}}let Pl=null;function Y1(){if(!Pl){const t=xe(64,64),e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,31);i.addColorStop(0,"rgba(0,0,0,0.55)"),i.addColorStop(.6,"rgba(0,0,0,0.22)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),Pl=Ye(t)}const n=new le(new En(1.1,.8).rotateX(-Math.PI/2),new Sn({map:Pl,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.6}));return n.position.y=.022,n.renderOrder=1,n}function up(n){const t=new Yi,{list:e,by:i}=S1(),s=new Jn({map:D1(n,n.res||256),roughness:1,roughnessMap:P1({gk:!!n.gk,longSleeve:!!n.longSleeve}),metalness:0,envMapIntensity:n.envIntensity??.45});n.envMap&&(s.envMap=n.envMap);const r=new sM(M1(n.hairStyle||"short"),s);r.add(i.hips),r.bind(new Cc(e)),r.castShadow=!0,r.frustumCulled=!0,r.boundingSphere=new Rn(new I(0,.9,0),1.5);const a=(n.height||1.8)/1.8,o=a*(n.build||1);r.scale.set(o,a,o),t.add(r,Y1()),t.position.set(n.x||0,0,n.z||0);const c=new $1(t,i);return t.userData={anim:c,bones:i,mesh:r},c.update(0,0),t}const Fn={white:{shirt:"#f4f6fa",trim:"#8f0f24",sleeve:"#8f0f24",shorts:"#f4f6fa",shortsTrim:"#8f0f24",socks:"#8f0f24",sockTrim:"#f4f6fa",ink:"#8f0f24"},red:{shirt:"#d0111f",trim:"#1a1a1e",shorts:"#f4f4f4",shortsTrim:"#d0111f",socks:"#1a1a1e",sockTrim:"#d0111f",ink:"#ffffff"},keeper:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1},keeper2:{shirt:"#2e7d32",trim:"#0f2a12",shorts:"#2e7d32",socks:"#2e7d32",ink:"#f4f6fa",gk:1}},ac="./models/";let bn=null;const sn=n=>new Promise((t,e)=>{const i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error(n)),i.src=ac+n});async function fp(){if(bn)return bn;const{loadPlayerModel:n,playerFromGLTF:t}=await Dt(async()=>{const{loadPlayerModel:d,playerFromGLTF:y}=await import("./gltfPlayer-DC3FQZHw.js");return{loadPlayerModel:d,playerFromGLTF:y}},[],import.meta.url),[e,i,s,r,a,o,c,l,h,u,f,p,g,_,m]=await Promise.all([n(ac+"player.glb"),n(ac+"player_hi.glb").catch(()=>null),sn("face_01.png"),sn("head_detail.png"),sn("brows.png").catch(()=>null),sn("face_rough.png").catch(()=>null),sn("scalp_full.png"),sn("scalp_fade.png"),sn("scalp_buzz.png"),sn("scalp_part.png").catch(()=>null),sn("hair_strands.png"),sn("hair_strands_curly.png"),sn("brows_thin.png").catch(()=>null),sn("brows_thick.png").catch(()=>null),sn("hairline.png").catch(()=>null)]);return bn={game:e,hi:i||e,make:t,images:{face:s,headDetail:r,brows:a,faceRough:o,browsThin:g,browsThick:_,hairlineImg:m},scalp:{full:c,fade:l,buzz:h,part:u||c},strands:{straight:f,curly:p}},bn}function dp(n,t="game"){if(!bn)return up(n);const e=T1(n.hairStyle);return bn.make(t==="hi"?bn.hi:bn.game,{res:t==="far"?512:1024,...n,hairStyle:e.id,...bn.images,scalp:bn.scalp[e.scalp],hairStrands:e.strands?bn.strands[e.strands]:null,lod:t==="far"})}const j1=Object.freeze(Object.defineProperty({__proto__:null,loadModels:fp,spawnPlayer:dp},Symbol.toStringTag,{value:"Module"})),oc=()=>{const{w:n,h:t}=yo();return n/t},Dl=13172526,Il=(n,t=.95)=>new Sn({color:n,transparent:!0,opacity:t,depthWrite:!1,fog:!1,side:ze,toneMapped:!1});function $i(n,t,e,i,s,r={},a="far"){const o=dp({...t,num:e,x:i,z:s,...np(me),boots:["#e9e9e9","#f5c451","#30d5c8","#111111"][me()*4|0],height:1.72+me()*.16,build:.96+me()*.09,...r},a);return n.add(o),o}const Fr=(n,t,e)=>{n.rotation.y=Math.atan2(-0,-e)};function pp(n){const t=xe(128,64),e=t.getContext("2d");e.fillStyle="#fafafa",e.fillRect(0,0,128,64),e.fillStyle="#1b1b1f";for(let s=0;s<9;s++)e.beginPath(),e.arc(s*37%128,10+s*23%50,7,0,7),e.fill();const i=new le(new Nc(.11,20,14),new Jn({map:Ye(t),roughness:.4}));return i.castShadow=!0,n.add(i),i}function K1(n){const t=new Yi,e=new le(new Ic(.7,.8,48).rotateX(-Math.PI/2),Il(Dl));e.position.y=.05,t.add(e);const i=new Gd,s=.5;i.moveTo(0,s),i.lineTo(s,-s*.35),i.lineTo(s*.45,-s*.35),i.lineTo(0,s*.25),i.lineTo(-s*.45,-s*.35),i.lineTo(-s,-s*.35),i.closePath();const r=new le(new Uc(i).rotateX(-Math.PI/2),Il(Dl));r.position.set(0,.06,-1.35),t.add(r);const a=new le(new Dc(.12,.22,3).rotateX(Math.PI),Il(Dl));return a.position.y=2.2,t.add(a),t.renderOrder=5,n.add(t),t}const Wa=(n,t)=>Math.atan2(-n,-t);function Ul(n,t,e,i=7){let s=t-n.rotation.y;s=Math.atan2(Math.sin(s),Math.cos(s)),n.rotation.y+=s*Math.min(1,e*i)}const lc={name:"YUTY",skin:"#e2ad82",hair:"#2a2a30",hairStyle:"short",faceShape:"a",boots:"#f2f2f2",height:1.8,build:1,res:1024};function J1(n){Kd(12345);const t=new Rc,e=Zd(t,{quality:n});let i=$i(t,Fn.white,30,0,6,{...lc,res:2048},"hi");Fr(i,0,-1);const s=pp(t);s.position.set(.3,.11,5.45),e.aimLight(0,0);const r=Qd(t),a=new Ge(66,oc(),.3,600);let o="title",c=0,l=0,h=null,u={top:0,bottom:.4};const f=(p,g)=>{if(i.userData.anim.update(p,0),a.aspect=oc(),r(o!=="title",0,6),o==="title")a.clearViewOffset(),a.fov=66,a.position.set(.75+Math.sin(g*.11)*.25,1.35+Math.sin(g*.07)*.08,9.6+Math.sin(g*.09)*.25),a.lookAt(-.15+Math.sin(g*.05)*.6,3.6,-30);else{l+=p*.25,c+=(Math.sin(l)*.5-c)*Math.min(1,p*2);const[_,m,d]=o==="face"?[.42,1.66,26]:o==="feet"?[.62,.1,28]:[2.05,.98,30],y=Math.max(.2,u.bottom-u.top-.06),v=_/(.86*y*2*Math.tan(d*Math.PI/360));a.fov=d,a.position.set(Math.sin(c)*v,m+(o==="face"?.02:o==="feet"?.45:.12),6-Math.cos(c)*v),a.lookAt(0,m,6);const S=1e3,E=Math.round(S/a.aspect),M=(u.top+u.bottom)/2+.02;a.setViewOffset(S,E,0,Math.round((.5-M)*E),S,E)}a.updateProjectionMatrix()};return f(0,0),{scene:t,camera:a,update:f,view(p,g){o=p,g&&(u=g),s.visible=p!=="feet"},setMe(p){const g=JSON.stringify(p);g!==h&&(h=g,t.remove(i),i=$i(t,Fn.white,30,0,6,{...lc,...p,res:2048},"hi"),Fr(i,0,-1))}}}function Z1(n,t,e){Kd(777);const i=new Rc,s=Zd(i,{quality:n}),r=$i(i,Fn.white,30,0,10,lc,"game"),a=pp(i),o=K1(i),c=[[-21,-8],[20,-4],[3,-16],[-9,18],[10,22],[-24,26],[24,28],[0,34],[-6,40],[6,40]].map(([T,D],F)=>$i(i,Fn.white,[11,7,9,8,6,3,2,4,5,14][F],T,D)),l=[[-3,-8],[-7,-28],[7,-29],[-19,-24],[19,-22],[-11,-14],[11,-12],[0,-2],[-15,4],[15,6]].map(([T,D],F)=>$i(i,Fn.red,[6,4,5,2,3,8,14,10,7,11][F],T,D)),h=$i(i,Fn.keeper,1,0,-50.5,{height:1.88});Fr(h,0,1),h.userData.anim.mode="gk";const u=$i(i,Fn.keeper2,1,0,50,{height:1.88});Fr(u,0,-1);const f=new Ge(70,oc(),.3,600),p=new I,g=new I,_=[...c,...l],m=_.map(T=>({x:T.position.x,z:T.position.z,v:0})),d=6.6,y=45.5,v=9.8,S=T=>{const D=1-Math.min(1,Math.max(0,(T-26)/18))**2;return{x:Math.sin(T*.09)*6*D-2,z:10-T}};let E,M,R,P,x,b;const C=new I,N=()=>{E=0,M=0,R="run",P=0,x=null,b=null,C.set(0,0,0),p.set(0,0,0),g.set(0,0,0),_.forEach((D,F)=>{D.position.set(m[F].x,0,m[F].z),m[F].v=0});const T=S(0);r.position.set(T.x,0,T.z),Fr(r,0,-1)};N();const B=T=>{const D=r.userData.anim;R==="run"?(M=Math.min(d,M+5.5*T),E>=y&&(R="shoot",b={t:0,hit:D.kick({type:"shot",foot:"R",power:1}),from:a.position.clone()})):R==="shoot"?M=Math.max(2.4,M-7*T):(M=Math.max(0,M-8*T),P+=T,P>3.4&&N()),E+=M*T;const F=S(E),V=S(E+.5),W=V.x-F.x,H=V.z-F.z,Y=Math.hypot(W,H)||1,q=W/Y,rt=H/Y;if(F.x+=C.x,F.z+=C.z,r.position.x=F.x,r.position.z=F.z,Ul(r,Wa(W,H),T,9),D.update(T,M),(D.slide.x||D.slide.z)&&(C.x-=D.slide.x,C.z-=D.slide.z,F.x-=D.slide.x,F.z-=D.slide.z,r.position.x=F.x,r.position.z=F.z),R==="run"){const Q=E%2.9/2.9,J=.6+.95*Math.sin(Math.min(1,Q*1.4)*Math.PI/2)-.3*Q;a.position.set(F.x+q*J-rt*.12,.11,F.z+rt*J+q*.12),a.rotation.x-=M*T/.11}else if(R==="shoot"){b.t+=T;const Q=D.lock,J=b.hit-b.t;if(Q&&Q.side==="L"){const tt=r.rotation.y,xt=-Math.sin(tt),yt=-Math.cos(tt),gt=Math.cos(tt),It=-Math.sin(tt),G=Q.x+xt*.18+gt*.2,Qt=Q.z+yt*.18+It*.2,_t=J>T?T/J:1;a.position.x+=(G-a.position.x)*_t,a.position.z+=(Qt-a.position.z)*_t}else a.position.x+=q*M*.9*T,a.position.z+=rt*M*.9*T;if(a.rotation.x-=M*T/.11,b.t>=b.hit){const gt=Math.hypot(2.9-a.position.x,-52.9-a.position.z)/27;x=new I((2.9-a.position.x)/gt,(1.75-.11)/gt+.5*v*gt,(-52.9-a.position.z)/gt),R="after",e?.("shot")}}else x&&(x.y-=v*T,a.position.addScaledVector(x,T),a.rotation.x-=20*T,a.position.z<-53.9&&!b.in&&(b.in=!0,x.set(x.x*.08,0,0),e?.("goal")),a.position.y<.11&&(a.position.y=.11,x.y=Math.abs(x.y)*.35,x.x*=.8,x.z*=.8));o.position.set(F.x,0,F.z),o.rotation.y=r.rotation.y,o.children[1].visible=R==="run",_.forEach((Q,J)=>{const tt=m[J],xt=J>=c.length,yt=tt.x+(F.x-tt.x)*(xt?.18:.05),gt=tt.z+(xt?-E*.35:-E*.6),It=yt-Q.position.x,G=gt-Q.position.z,Qt=Math.hypot(It,G),_t=Qt<.25?0:Math.min(xt?4.6:5.6,Qt*1.7);tt.v+=Math.max(-7*T,Math.min(4.5*T,_t-tt.v)),Qt>.01&&(Q.position.x+=It/Qt*tt.v*T,Q.position.z+=G/Qt*tt.v*T);const bt=Math.hypot(F.x-Q.position.x,F.z-Q.position.z);Ul(Q,tt.v>1.2?Wa(It,G):Wa(a.position.x-Q.position.x,a.position.z-Q.position.z),T,6),Q.userData.anim.mode=xt&&bt<13&&tt.v<2.6?"jockey":"move",Q.userData.anim.update(T,tt.v)}),h.position.x+=(Math.max(-2.5,Math.min(2.5,a.position.x*.25))-h.position.x)*Math.min(1,T*2),Ul(h,Wa(a.position.x-h.position.x,a.position.z-h.position.z),T,5),h.userData.anim.update(T,.4),u.userData.anim.update(T,0);const k=new I(F.x+.35,3.4,F.z+6.5);p.lengthSq()===0?p.copy(k):p.lerp(k,Math.min(1,T*3.5));const K=new I(F.x*.9,1.7,F.z-32);g.lengthSq()===0?g.copy(K):g.lerp(K,Math.min(1,T*2.5)),f.position.copy(p),f.lookAt(g),s.aimLight(F.x,F.z-12),t?.({me:[F.x,F.z],ball:[a.position.x,a.position.z],mates:c.map(Q=>[Q.position.x,Q.position.z]),opps:[...l,h].map(Q=>[Q.position.x,Q.position.z])})};return B(0),{scene:i,camera:f,update:B,reset:N}}const Nl=()=>{const{w:n,h:t}=yo();return n/t};function Q1(){const n=new Rc;n.background=new Gt(1713976);const t=xe(512,512),e=t.getContext("2d");e.fillStyle="#2f8a45",e.fillRect(0,0,512,512),e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=3,e.strokeRect(0,0,512,512);const i=Ye(t,!0);i.repeat.set(40,40);const s=new le(new En(40,40).rotateX(-Math.PI/2),new Jn({map:i,roughness:.95}));s.receiveShadow=!0,n.add(s),n.add(new $d(13623551,2375724,1.25));const r=new yi(16777215,2.1);r.position.set(-5.6,14,6.8),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:40}),r.shadow.bias=-5e-4,n.add(r,r.target);const a=new yi(14674175,.7);a.position.set(40,50,-30),n.add(a);const o=new yi(16773602,0),c=new yi(13623551,0);o.position.set(-3,4.5,-5),c.position.set(4,3,6),n.add(o,c);const l=Qd(n),h=new Ge(30,Nl(),.2,100);let u=null,f=0,p=null,g=!1;const _={scene:n,camera:h,async look({env:m=!1,closeup:d=!1,create:y=!1}={}){if(l(y,0,0),m&&!p){const{RoomEnvironment:v}=await Dt(async()=>{const{RoomEnvironment:E}=await import("./RoomEnvironment-CYH320bK.js");return{RoomEnvironment:E}},[],import.meta.url),S=new Kl(window.__LR.stage.renderer);p=S.fromScene(new v,.04).texture,S.dispose()}_.env=m?p:null,o.intensity=d?2.2:0,c.intensity=d?1.4:0,r.intensity=d?.9:2.1},spawn(m={}){return u&&n.remove(u),u=up({...Fn[m.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,...m}),n.add(u),_.player=u,u},view(m="side",d=6.2,y=.95,v=30,S=0){const E=(u?u.position.x:0)+S,M=u?u.position.z:0;if(h.fov=v,m==="game"){h.fov=70,h.position.set(E+.35,3.4,M+6.5),h.lookAt(E,1.7,M-26),h.aspect=Nl(),h.updateProjectionMatrix();return}const R={side:[1,0],back:[0,1],front:[0,-1],q:[.55,.84],qf:[.6,-.8],qfl:[-.6,-.8],left:[-1,0],qb:[-.6,.8]}[m];h.position.set(E+R[0]*d,y+d*.08,M+R[1]*d),h.lookAt(E,y,M),h.aspect=Nl(),h.updateProjectionMatrix()},img(m){return new Promise((d,y)=>{const v=new Image;v.onload=()=>d(v),v.onerror=y,v.src=m})},async spawnGLB(m,d={}){const{loadPlayerModel:y,playerFromGLTF:v}=await Dt(async()=>{const{loadPlayerModel:E,playerFromGLTF:M}=await import("./gltfPlayer-DC3FQZHw.js");return{loadPlayerModel:E,playerFromGLTF:M}},[],import.meta.url),S=await y(m);return u&&n.remove(u),u=v(S,{...Fn[d.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,envMap:_.env,...d}),n.add(u),_.player=u,u},async spawnModel(m={},d="game"){const{loadModels:y,spawnPlayer:v}=await Dt(async()=>{const{loadModels:S,spawnPlayer:E}=await Promise.resolve().then(()=>j1);return{loadModels:S,spawnPlayer:E}},void 0,import.meta.url);return await y(),u&&n.remove(u),u=v({...Fn[m.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#17130f",boots:"#f2f2f2",res:1024,envMap:_.env,...m},d),n.add(u),_.player=u,u},speed(m){f=m},move(m=!0){g=m},update(m){const d=u.userData.anim;if(!g){d.update(m,f);return}const y=u.position.x,v=u.position.z;u.position.z-=f*m,d.update(m,f),u.position.sub(d.slide),h.position.x+=u.position.x-y,h.position.z+=u.position.z-v}};return _.spawn(),_.view(),_}const Ce=(n,t=document)=>t.querySelector(n),zc=()=>Ce("#ui");function Yt(n){const t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild}let Pf=0;function vn(n){let t=Ce("#toast");t||(t=Yt('<div id="toast" role="status" aria-live="polite"></div>'),document.body.append(t)),t.textContent=n,t.classList.add("show"),clearTimeout(Pf),Pf=setTimeout(()=>t.classList.remove("show"),2400)}const is={open:0,movingUntil:0};function Df(n){is.open=Math.max(0,is.open+n),is.movingUntil=performance.now()+340}function ur(n,t,e){const i=Yt(`<div class="sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-label="${n}">
    <div class="sheet-head"><h2>${n}</h2><button class="icon-btn" data-close aria-label="閉じる">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="sheet-body"></div></div></div>`);Ce(".sheet-body",i).append(t);let s=!1;const r=()=>{s||(s=!0,Df(-1),i.classList.remove("open"),setTimeout(()=>i.remove(),320),e?.())};return i.addEventListener("click",a=>{(a.target===i||a.target.closest("[data-close]"))&&r()}),document.body.append(i),Df(1),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add("open"))),r}function Fs(n,t,e,i){const s=Yt(`<div class="seg" role="radiogroup" aria-label="${n}"></div>`);for(const[r,a]of t){const o=Yt(`<button role="radio" aria-checked="${r===e}">${a}</button>`);o.addEventListener("click",()=>{s.querySelectorAll("button").forEach(c=>c.setAttribute("aria-checked","false")),o.setAttribute("aria-checked","true"),i(r)}),s.append(o)}return s}function mo(n,t,e="はい",i=!1,s="やめる"){return new Promise(r=>{let a=!1;const o=Yt(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere">${t}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn" data-close>${s}</button><button class="btn primary"${i?' style="background:#ff8a7a"':""}>${e}</button></div></div>`);o.querySelector(".primary").addEventListener("click",()=>{a=!0,c()});const c=ur(n,o,()=>r(a))})}const tS=Object.freeze(Object.defineProperty({__proto__:null,$:Ce,ask:mo,h:Yt,segmented:Fs,sheet:ur,sheets:is,toast:vn,ui:zc},Symbol.toStringTag,{value:"Module"})),mp={bed:"bed.mp3",bed_hot:"bed_hot.mp3",cheer_j:"cheer_j.mp3",cheer:"cheer_b.mp3",roar:"roar.mp3",ooh:"ooh.mp3",groan:"groan.mp3",swell:"swell.mp3",kick:"kick.mp3",kick_soft:"kick_soft.mp3",post:"post.mp3",whistle_short:"whistle_short.mp3",whistle_long:"whistle_long.mp3",slow:"slow.mp3"};for(const n of["bed","roar","ooh","cheer"])mp[`away_${n}`]=`away_${n}.mp3`;const gp=n=>`away_${n}`,Fl={swell:{pri:1,duck:.8},ooh:{pri:2,duck:.7},groan:{pri:2,duck:.7},cheer:{pri:2,duck:.75},roar:{pri:3,duck:.5}},If={ooh:{pri:2,duck:.6},cheer:{pri:2,duck:.7},roar:{pri:3,duck:.35}};let Lt=null,mi=null,Mi=null,Ks=null,Si=null,bi=null,Qn=null,si=null,Tn=null,Js=null,Rr=null,Tr=null,ss=null,Ki=null,Ji=null,ti=null,cc=null,In=null,Pn=null,Os=0,Dn=null,Xa=!1;const Ol={},qa={},Yn=new Set;function Uf(){return jt.get("muted")?0:jt.get("volume")/100}function rs(n){return Ol[n]?Promise.resolve(Ol[n]):(qa[n]||(qa[n]=fetch(new URL(`audio/${mp[n]}`,document.baseURI)).then(t=>t.arrayBuffer()).then(t=>Lt.decodeAudioData(t)).then(t=>Ol[n]=t).catch(t=>{throw delete qa[n],t})),qa[n])}const wn=()=>Lt.currentTime,fe=(n,t,e,i=wn())=>{n.cancelScheduledValues(i),n.setTargetAtTime(t,i,e)},_p=n=>[Math.cos(n*Math.PI/2),Math.sin(n*Math.PI/2)];function Qa(){if(Rr)return;Rr=Lt.createGain(),Rr.connect(mi),Js=Lt.createGain(),Js.connect(Rr),Tn=Lt.createBiquadFilter(),Tn.type="lowpass",Tn.frequency.value=18e3,Tn.Q.value=.5,Tn.connect(Js),si=Lt.createGain(),si.gain.value=0,si.connect(Tn),Qn=Lt.createGain(),Qn.connect(si),bi=Lt.createGain(),bi.connect(Qn),Mi=Lt.createGain(),Ks=Lt.createGain();const[n,t]=_p(Os);Mi.gain.value=n,Ks.gain.value=t,Mi.connect(bi),Ks.connect(bi),Si=Lt.createGain(),Si.gain.value=0,Si.connect(Qn)}async function eS(){return Tr||(Tr=Promise.all([rs("bed"),rs("bed_hot"),rs("cheer_j")]).then(([n,t,e])=>{const i=wn()+.05;for(const[s,r]of[[n,Mi],[t,Ks],[e,Si]]){const a=Lt.createBufferSource();a.buffer=s,a.loop=!0,a.connect(r),a.start(i)}return!0}).catch(n=>{throw Tr=null,n}),Tr)}function Nf(){Qa(),!ti&&(ti=Lt.createGain(),ti.connect(si),Ji=Lt.createStereoPanner?Lt.createStereoPanner():null,Ji&&Ji.connect(ti),cc=Ji||ti,Ki=Lt.createGain(),Ki.connect(cc),ss=Lt.createGain(),ss.gain.value=0,ss.connect(Ki))}function nS(){const n=gp("bed");if(In&&In.name===n)return In.p;if(In?.src)try{In.src.stop()}catch{}const t={name:n,src:null};return t.p=rs(n).then(e=>{if(In!==t)return!1;const i=Lt.createBufferSource();return i.buffer=e,i.loop=!0,i.connect(ss),i.start(wn()+.05),t.src=i,!0}).catch(e=>{throw In===t&&(In=null),e}),In=t,t.p}function Ff(n,t=.08){if(n)try{fe(n.g.gain,0,t),n.src.stop(wn()+t*6)}catch{}}const Qe={get ready(){return!!Lt&&Lt.state==="running"},async unlock(){if(!Lt){const n=window.AudioContext||window.webkitAudioContext;if(!n)return;Lt=new n,mi=Lt.createGain(),mi.gain.value=Uf(),mi.connect(Lt.destination),jt.onChange(t=>{(t==="volume"||t==="muted")&&mi&&fe(mi.gain,Uf(),.05)})}Lt.state!=="running"&&await Lt.resume()},async crowdBed(n=1){Lt&&(Qa(),fe(Rr.gain,1,.05),fe(si.gain,n,.6),await eS())},heat(n,t){if(n=Math.max(0,Math.min(1,n)),!Mi||Math.abs(n-Os)<.01)return;t??=n>Os?.6:1.4,Os=n;const[e,i]=_p(n);fe(Mi.gain,e,t),fe(Ks.gain,i,t)},get heatNow(){return Os},layer(n,t=.7){Si&&fe(Si.gain,Math.max(0,n),t)},hush(n){if(!Qn)return;const t=wn();fe(Qn.gain,.6,.5,t),Qn.gain.setTargetAtTime(1,t+n,.8)},async react(n,t=1,e={}){if(!Lt||!(t>.01)||!Fl[n])return;Qa();const i=Fl[n];if(!e.layer&&Dn&&i.pri<Dn.pri&&wn()<Dn.end-.6)return;const s=await rs(n),r=Math.max(0,Math.min(s.duration-.2,e.offset||0)),a=s.duration-r,o=Lt.createBufferSource(),c=Lt.createGain(),l=wn(),h=e.fade??(r>0?.04:.01);o.buffer=s,o.connect(c),c.connect(Tn),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(t,l+h),o.start(l,r);const u={name:n,pri:i.pri,src:o,g:c,end:l+a};if(Yn.add(u),o.onended=()=>{Yn.delete(u),Dn===u&&(Dn=null)},e.layer||(Dn&&Ff(Dn,n==="roar"?.05:.1),Dn=u),e.layer)return u;const f=1-(1-i.duck)*Math.min(1,t);fe(bi.gain,f,.08,l);const p=n==="roar"?Math.max(l+.5,l+a-2.6):Math.max(l+.2,l+a-.6);return bi.gain.setTargetAtTime(1,p,n==="roar"?.7:.25),u},away(n={}){if(!Lt)return;Nf();const t=n.tau??.8;n.bed!=null&&(fe(ss.gain,Math.max(0,n.bed),t),n.bed>0&&nS().catch(()=>{})),n.pan!=null&&Ji&&fe(Ji.pan,Math.max(-1,Math.min(1,n.pan)),.3),n.all!=null&&fe(ti.gain,Math.max(0,n.all),.3)},async awayReact(n,t=1){if(!Lt||!(t>.01)||!If[n])return;Nf();const e=If[n];if(Pn&&e.pri<Pn.pri&&wn()<Pn.end-.6)return;const i=await rs(gp(n)),s=Lt.createBufferSource(),r=Lt.createGain(),a=wn(),o=i.duration;s.buffer=i,s.connect(r),r.connect(cc),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(t,a+.01),s.start(a);const c={name:n,pri:e.pri,src:s,g:r,end:a+o};return Yn.add(c),s.onended=()=>{Yn.delete(c),Pn===c&&(Pn=null)},Pn&&Ff(Pn,.1),Pn=c,fe(Ki.gain,1-(1-e.duck)*Math.min(1,t),.08,a),Ki.gain.setTargetAtTime(1,Math.max(a+.3,a+o-(n==="roar"?2:.6)),n==="roar"?.7:.25),c},async play(n,t=.8,e=1){if(!Lt||!(t>.01))return;if(Fl[n])return this.react(n,t);const i=await rs(n),s=Lt.createBufferSource(),r=Lt.createGain();r.gain.value=t,s.buffer=i,s.playbackRate.value=e,s.connect(r),r.connect(mi),s.start();const a={src:s,g:r};Yn.add(a),s.onended=()=>Yn.delete(a)},muffle(n,t={}){Lt&&(Qa(),n&&!Xa&&t.doon!==!1&&this.play("slow",.7),Xa=!!n,fe(Tn.frequency,n?420:18e3,n?.05:t.fast?.04:.2),fe(Js.gain,n?.45:1,n?.08:t.fast?.05:.2))},get muffled(){return Xa},quiet(){if(Lt){si&&fe(si.gain,0,.15),Tn&&(fe(Tn.frequency,18e3,.1),fe(Js.gain,1,.1),fe(bi.gain,1,.1),fe(Qn.gain,1,.1),fe(Si.gain,0,.1)),ti&&(fe(ss.gain,0,.1),fe(Ki.gain,1,.1)),Xa=!1;for(const n of Yn)try{fe(n.g.gain,0,.08),n.src.stop(wn()+.4)}catch{}Yn.clear(),Dn=null,Pn=null,this.heat(0,.3)}},debug(){if(!Lt||!Mi)return null;const n=ti?{awayBed:ss.gain.value,awayDuck:Ki.gain.value,awayPan:Ji?.pan.value??0,awayAll:ti.gain.value,awayCur:Pn?.name??null,awayFile:In?.name??null}:{};return{t:wn(),heat:Os,bed:Mi.gain.value,hot:Ks.gain.value,layer:Si.gain.value,duck:bi.gain.value,mood:Qn.gain.value,level:si.gain.value,lp:Tn.frequency.value,slow:Js.gain.value,cur:Dn?.name??null,live:Yn.size,...n}},tap(){if(!Lt)return null;const n=Lt.createMediaStreamDestination();return mi.connect(n),n.stream},suspend(){Lt&&Lt.state==="running"&&Lt.suspend()},resume(){Lt&&Lt.state==="suspended"&&Lt.resume()}};document.addEventListener("visibilitychange",()=>document.hidden?Qe.suspend():Qe.resume());const vp=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,iS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let Vs=null,Kn=null,hc=null;const Of="legend-road.lastVersion",qr={version:"開発版",canInstall:()=>!!Vs,async checkUpdate(){if(!Kn)return"unsupported";if(Kn.waiting)return hc?.(Kn.waiting),"found";try{await Kn.update()}catch{return"offline"}const n=Kn.installing||Kn.waiting;return n?(n.state!=="installed"&&await new Promise(t=>{n.addEventListener("statechange",()=>{(n.state==="installed"||n.state==="redundant")&&t()}),setTimeout(t,2e4)}),Kn.waiting?(hc?.(Kn.waiting),"found"):"latest"):"latest"}};function sS(n){if(!n||n===qr.version)return;qr.version=n;let t=null;try{t=localStorage.getItem(Of),localStorage.setItem(Of,n)}catch{}t&&t!==n&&vn("新しい版になりました"),dispatchEvent(new CustomEvent("lr:version",{detail:n}))}function rS(n){if(addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Vs=e}),!("serviceWorker"in navigator))return;let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t&&location.reload()}),navigator.serviceWorker.addEventListener("message",e=>{e.data?.type==="VERSION"&&sS(e.data.version)}),navigator.serviceWorker.register("./sw.js").then(e=>{Kn=e;const i=hc=a=>n(()=>{t=!0,a.postMessage("SKIP_WAITING")});e.waiting&&navigator.serviceWorker.controller&&i(e.waiting),e.addEventListener("updatefound",()=>{const a=e.installing;a?.addEventListener("statechange",()=>{a.state==="installed"&&navigator.serviceWorker.controller&&i(a)})});const s=()=>e.update().catch(()=>{});document.addEventListener("visibilitychange",()=>{document.hidden||s()}),setInterval(s,1800*1e3);const r=()=>navigator.serviceWorker.controller?.postMessage("VERSION");r(),navigator.serviceWorker.ready.then(r),navigator.serviceWorker.addEventListener("controllerchange",()=>{t||r()})}).catch(()=>{})}function aS(){return vp()||jt.get("installHintClosed")?null:Vs?{text:"ホーム画面に追加すると、全画面で遊べます",action:"ホーム画面に追加",run:async()=>{Vs.prompt(),await Vs.userChoice,Vs=null}}:iS()?{text:"Safariの共有ボタン（□に↑）→「ホーム画面に追加」で、全画面で遊べます",action:null}:/Android/.test(navigator.userAgent)?{text:"Chromeの右上「︙」→「ホーム画面に追加」で、全画面で遊べます",action:null}:null}function oS(){jt.set("installHintClosed",!0),vn("設定からいつでも見られます")}const lS='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',cS='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';function hS({onCameraTest:n,onPlay:t,onTutorial:e,onNew:i,onContinue:s,latest:r}){const a=zc();a.innerHTML="";const o=Yt(`<section class="screen title" aria-label="タイトル">
    <div class="title-shade" aria-hidden="true"></div>
    <header class="title-top">
      <button class="icon-btn" id="mute" aria-label="音のオン・オフ"></button>
    </header>
    <div class="title-logo">
      <p class="kicker">J1 CAREER MODE</p>
      <h1>LEGEND<br>ROAD</h1>
      <p class="tagline">J1で、伝説になれ。</p>
    </div>
    <div class="title-menu">
      <button class="btn primary" id="new">新しく始める<span>選手を作ってJ1へ</span></button>
      <button class="btn" id="cont" disabled>続きから<span>セーブデータはまだありません</span></button>
      <div class="row">
        <button class="btn small" id="play">試合をする</button>
        <button class="btn small" id="cam">試合を見る</button>
        <button class="btn small" id="hall">殿堂</button>
        <button class="btn small" id="set">設定</button>
      </div>
    </div>
    <div class="install" hidden></div>
    <p class="ver"></p>
  </section>`);a.append(o);const c=Ce("#mute",o),l=()=>{c.innerHTML=jt.get("muted")?cS:lS};l(),c.addEventListener("click",m=>{m.stopPropagation(),jt.set("muted",!jt.get("muted")),l()});const h=async()=>{await Qe.unlock(),o.removeEventListener("pointerdown",h)};o.addEventListener("pointerdown",h),Ce("#new",o).addEventListener("click",()=>i());const u=Ce("#cont",o);r?.then(m=>{!m||!u.isConnected||(u.disabled=!1,Ce("span",u).textContent=`${m.name}・総合${m.ovr}・${m.phase==="offers"?"入団先を選ぶところ":m.phase==="seasonEnd"?"シーズン終了":`第${m.round}節`}`)}),u.addEventListener("click",()=>s()),Ce("#cam",o).addEventListener("click",()=>n()),Ce("#play",o).addEventListener("click",()=>{const m=Yt(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all">練習試合で、<wbr>操作する選手を選ぶ</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn primary" data-pos="CF">FW<span>点を取る</span></button><button class="btn" data-pos="GK">GK<span>ゴールを守る</span></button></div>
      <p class="set-label" style="margin:20px 0 8px">操作を練習する（チュートリアル）</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn small" data-tut="CF">FW の操作</button><button class="btn small" data-tut="GK">GK の操作</button></div>
      <button class="btn small" data-man style="width:100%;margin-top:10px">操作方法を見る</button></div>`);let d=null,y=null;m.querySelectorAll("[data-pos]").forEach(S=>S.addEventListener("click",()=>{d=S.dataset.pos,v()})),m.querySelectorAll("[data-tut]").forEach(S=>S.addEventListener("click",()=>{y=S.dataset.tut,v()})),m.querySelector("[data-man]").addEventListener("click",()=>Dt(()=>import("./manual-WEAubX5B.js"),__vite__mapDeps([0,1]),import.meta.url).then(S=>S.openManual()));const v=ur("試合をする",m,()=>{d?t?.(d):y&&e?.(y)})}),Ce("#set",o).addEventListener("click",()=>uS()),Ce("#hall",o).addEventListener("click",()=>Dt(()=>import("./hall-qYUZTIGQ.js"),[],import.meta.url).then(m=>m.openHall()));const f=Ce(".ver",o),p=()=>{f.textContent=`v0.2 試作 ・ 2026-12-19 ・ ${vp()?"ホーム画面から起動中":"ブラウザで表示中"} ・ ${qr.version}`};p(),addEventListener("lr:version",p);const g=aS(),_=Ce(".install",o);if(g){if(_.hidden=!1,_.append(Yt(`<p>${g.text}</p>`)),g.action){const d=Yt(`<button class="btn small primary">${g.action}</button>`);d.addEventListener("click",g.run),_.append(d)}const m=Yt('<button class="icon-btn" aria-label="案内を閉じる"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>');m.addEventListener("click",()=>{_.hidden=!0,oS()}),_.append(m)}}function uS(){const n=Yt('<div class="settings"></div>'),t=(y,v,S)=>{const E=Yt(`<div class="set-row"><p class="set-label">${y}</p></div>`);E.append(v),S&&E.append(Yt(`<p class="set-note">${S}</p>`)),n.append(E)};t("画質",Fs("画質",[["auto","自動"],["high","高"],["mid","中"],["low","低"]],jt.get("quality"),y=>jt.set("quality",y)),"自動は、動きが重いときに画質を下げます");const e=Yt(`<input type="range" min="0" max="100" step="5" value="${jt.get("volume")}" aria-label="音量">`);e.addEventListener("input",()=>jt.set("volume",+e.value)),t("音量",e),t("操作の型",Fs("操作の型",[["standard","スタンダード（両手）"],["easy","かんたん（片手）"]],jt.get("control"),y=>jt.set("control",y)),"スタンダードは左下のスティックで動く。<wbr>かんたんは行きたい所をタップで動き、<wbr>なぞるとドリブル。<wbr>次の試合から効きます"),t("試合時間（前半・後半それぞれ）",Fs("試合時間",[[2,"2分"],[3,"3分"],[4,"4分"],[5,"5分"]],jt.get("matchMin"),y=>jt.set("matchMin",y)),"おすすめは4分。<wbr>短いほどシュートやチャンスの数も減ります。<wbr>いまは「試合を見る」に効きます"),t("難易度",Fs("難易度",[["easy","やさしい"],["normal","ふつう"],["hard","むずかしい"]],jt.get("difficulty"),y=>jt.set("difficulty",y)),"相手の反応の速さ・寄せ・マークの強さが変わります（能力は変わりません）。<wbr>3Dで遊ぶ試合から効きます"),t("スローの強さ",Fs("スローの強さ",[["off","なし"],["soft","控えめ"],["normal","標準"]],jt.get("slow"),y=>jt.set("slow",y)),"なぞるときと、1対1の勝負どころ（縦へ・中へを選ぶ）でゆっくりになります。<wbr>「なし」でも選ぶ時間はあります");const i=Yt('<button class="btn small" style="width:100%">エディットを開く</button>');i.addEventListener("click",()=>Dt(()=>import("./edit-0jFRMRDS.js"),[],import.meta.url).then(y=>y.openEdit())),t("エディット",i,"選手名・クラブ名・利き足を直す。<wbr>まとめて架空の名前にもできます");const s=Yt('<button class="btn small" style="width:100%">セーブをファイルに書き出す</button>');s.addEventListener("click",()=>Dt(()=>Promise.resolve().then(()=>Ob),void 0,import.meta.url).then(y=>y.pickSlot("export"))),t("セーブの書き出し",s,"端末を変えるとき・バックアップに");const r=Yt('<button class="btn small" style="width:100%">遊び方を見る</button>');r.addEventListener("click",()=>Dt(()=>import("./howto-CmUFGHPw.js"),[],import.meta.url).then(y=>y.openHowto())),t("遊び方",r);const a=Yt('<button class="btn small" style="width:100%">操作方法を見る</button>');a.addEventListener("click",()=>Dt(()=>import("./manual-WEAubX5B.js"),__vite__mapDeps([0,1]),import.meta.url).then(y=>y.openManual())),t("試合の操作",a,"チュートリアルは、<wbr>タイトルの「試合をする」から<wbr>もう一度できます");const o=Yt('<button class="btn small">ホーム画面への追加の案内をもう一度出す</button>');o.addEventListener("click",()=>{jt.set("installHintClosed",!1),vn("タイトルに戻ると表示されます")}),t("ホーム画面に追加",o);const c=Yt(`<div class="ver-row"><p>いまの版：<b>${qr.version}</b><br>2026-12-19 に作成</p><button class="btn small">更新を確かめる</button></div>`),l=Ce("button",c);l.addEventListener("click",async()=>{l.disabled=!0,l.textContent="確かめています…";const y=await qr.checkUpdate();l.disabled=!1,l.textContent="更新を確かめる",vn({found:"新しい版があります。上の「更新する」を押してください",latest:"いまの版が最新です",offline:"つながっていないので確かめられません",unsupported:"開発中の画面では確かめられません"}[y])}),t("アプリの版",c),t("クレジット",Yt(`<p class="set-note" style="line-height:1.7">観客の声（アウェイ席も）と試合の音：<wbr>Freesound の録音（CC0）<wbr>— itmightgetloud（Sound Of Sankt Pauli）、Luisa_Sanchez、bittermelonheart、Anthousai、<span style="white-space:nowrap">Rosa-Orenes256</span>、<span style="white-space:nowrap">Chaos-Kid</span><br>
    ゴールのあとの手拍子まじりの歓声：<wbr>作者が J1 の観客席で撮った録音<br>
    選手の動き：<wbr>The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.<br>
    選手の体：<wbr>MakeHuman／MPFB2 の素体（CC0）</p>`));const h=getComputedStyle(document.documentElement),u=y=>Math.round(parseFloat(y)||0),f=Yt('<div style="position:fixed;left:0;right:0;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none"></div>');document.body.append(f);const p=f.getBoundingClientRect();f.remove();const g=window.visualViewport,_=y=>{const v=Yt(`<div style="position:absolute;left:0;top:0;width:1px;height:100${y};visibility:hidden;pointer-events:none"></div>`);document.body.append(v);const S=Math.round(v.getBoundingClientRect().height);return v.remove(),S},m=["fullscreen","standalone","minimal-ui","browser"].find(y=>matchMedia(`(display-mode: ${y})`).matches)||"?",d=[`${navigator.standalone?"ホーム画面アプリ":"ブラウザ"}（${m}）`,`画面 ${screen.width}×${screen.height}`,`表示 ${innerWidth}×${innerHeight}`,g?`vv ${Math.round(g.width)}×${Math.round(g.height)}+${Math.round(g.offsetTop)}`:"",`app-h ${u(h.getPropertyValue("--app-h"))}`,`安全域 上${Math.round(p.top)} 下${Math.round(innerHeight-p.bottom)}`,`dpr ${devicePixelRatio}`,`vh ${_("vh")} lvh ${_("lvh")} svh ${_("svh")} dvh ${_("dvh")}`,`client ${document.documentElement.clientHeight}`,`ui ${Math.round(document.getElementById("ui").getBoundingClientRect().height)}`].filter(Boolean);t("画面の情報",Yt(`<p class="set-note" style="font-family:var(--num)">${d.map(y=>`<span style="white-space:nowrap">${y}</span>`).join("・<wbr>")}</p>`),"下が切れるときは、<wbr>この行が見える状態で<wbr>スクリーンショットを送ってください。"),ur("設定",n)}function fS({onBack:n,onRestart:t}){const e=zc();e.innerHTML="";const i=Yt(`<section class="screen camtest" aria-label="試合カメラの試作">
    <div class="score"><span class="bar" style="background:#E60012"></span><span>浦和</span><span class="sc">0 - 0</span><span>鹿島</span><span class="bar" style="background:#F4F6FA"></span><span class="clock">12'</span></div>
    <button class="icon-btn back" aria-label="タイトルに戻る"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="fps" aria-live="off"></p>
    <div class="nameplate"><p><b>30</b> ゆうてぃー <span>OMF</span></p><div class="stam"><i></i></div></div>
    <p class="note"><span class="tag">試作</span>タップで最初から</p>
  </section>`);e.append(i),Qe.crowdBed(.45),Ce(".back",i).addEventListener("click",u=>{u.stopPropagation(),n()}),i.addEventListener("click",()=>t());const s=Ce(".minimap",i),r=s.getContext("2d"),a=s.width,o=s.height,c=([u,f])=>[a/2+u/68*(a-8),o/2+f/105*(o-8)],l=(u,f,p)=>{const[g,_]=c(u);r.fillStyle=f,r.beginPath(),r.arc(g,_,p,0,7),r.fill()},h=Ce(".fps",i);return{minimap(u){r.clearRect(0,0,a,o),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=1.5,r.strokeRect(4,4,a-8,o-8),r.beginPath(),r.moveTo(4,o/2),r.lineTo(a-4,o/2),r.stroke(),r.strokeRect(a/2-24,4,48,26),r.strokeRect(a/2-24,o-30,48,26),u.mates.forEach(f=>l(f,"#F4F6FA",3.2)),u.opps.forEach(f=>l(f,"#E60012",3.2)),l(u.ball,"#FFFFFF",2),l(u.me,"#C8FF2E",4.6)},event(u){u==="shot"&&Qe.play("swell",.5),u==="goal"&&Qe.play("roar",.9)},fps(u,f){h.textContent=`${Math.round(u)} fps ・ 画質 ${{high:"高",mid:"中",low:"低"}[f]}`}}}const xp=[{id:"kashima",name:"鹿島アントラーズ",short:"鹿島",hometown:"茨城県鹿嶋市など",colors:["#B0122C","#1B2A4A"],adj:1.05,style:"バランス",formation:"4-4-2",roster:"ok",strength:74.8},{id:"mito",name:"水戸ホーリーホック",short:"水戸",hometown:"茨城県水戸市など",colors:["#1C3F94","#FFFFFF"],adj:-1.55,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:69.9},{id:"urawa",name:"浦和レッズ",short:"浦和",hometown:"埼玉県さいたま市",colors:["#E60012","#111111"],adj:-.16,style:"バランス",formation:"4-2-3-1",roster:"ok",strength:72.6},{id:"chiba",name:"ジェフユナイテッド千葉",short:"千葉",hometown:"千葉県千葉市・市原市",colors:["#FFD400","#00733E"],adj:-1.35,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:71.1},{id:"kashiwa",name:"柏レイソル",short:"柏",hometown:"千葉県柏市",colors:["#FFE100","#111111"],adj:2.17,style:"ポゼッション",formation:"3-4-2-1",roster:"ok",strength:75.9},{id:"ftokyo",name:"FC東京",short:"FC東京",hometown:"東京都",colors:["#1B3C8D","#D7000F"],adj:2.21,style:"バランス",formation:"4-4-2",roster:"ok",strength:75.3},{id:"tokyov",name:"東京ヴェルディ",short:"東京V",hometown:"東京都",colors:["#00874A","#FFFFFF"],adj:-1.23,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:70.4},{id:"machida",name:"FC町田ゼルビア",short:"町田",hometown:"東京都町田市",colors:["#0B3B8C","#C9A227"],adj:2.13,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"kawasakif",name:"川崎フロンターレ",short:"川崎F",hometown:"神奈川県川崎市",colors:["#2B8ACD","#111111"],adj:.88,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:73.8},{id:"yokohamafm",name:"横浜F・マリノス",short:"横浜FM",hometown:"神奈川県横浜市など",colors:["#0050A0","#E60012"],adj:.29,style:"ポゼッション",formation:"4-3-3",roster:"ok",strength:72.1},{id:"shimizu",name:"清水エスパルス",short:"清水",hometown:"静岡県静岡市",colors:["#F39800","#14284B"],adj:-.88,style:"バランス",formation:"3-4-2-1",roster:"ok",strength:71.2},{id:"nagoya",name:"名古屋グランパス",short:"名古屋",hometown:"愛知県名古屋市など",colors:["#D7000F","#F5B800"],adj:-.4,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.3},{id:"kyoto",name:"京都サンガF.C.",short:"京都",hometown:"京都府京都市など",colors:["#5B2C83","#FFFFFF"],adj:-.22,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:72.1},{id:"gosaka",name:"ガンバ大阪",short:"G大阪",hometown:"大阪府吹田市など",colors:["#0050A0","#111111"],adj:-.57,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:71.9},{id:"cosaka",name:"セレッソ大阪",short:"C大阪",hometown:"大阪府大阪市など",colors:["#E4007F","#14284B"],adj:-.55,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:72.1},{id:"kobe",name:"ヴィッセル神戸",short:"神戸",hometown:"兵庫県神戸市",colors:["#8B0026","#111111"],adj:1.88,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:74.9},{id:"okayama",name:"ファジアーノ岡山",short:"岡山",hometown:"岡山県岡山市など",colors:["#A6192E","#14284B"],adj:-.2,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.1},{id:"hiroshima",name:"サンフレッチェ広島",short:"広島",hometown:"広島県広島市",colors:["#5C2D91","#FFFFFF"],adj:1.72,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"fukuoka",name:"アビスパ福岡",short:"福岡",hometown:"福岡県福岡市",colors:["#00205B","#B5B5B5"],adj:-2.45,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:69.4},{id:"nagasaki",name:"V・ファーレン長崎",short:"長崎",hometown:"長崎県長崎市など",colors:["#F08300","#004EA2"],adj:-2.24,style:"バランス",formation:"4-4-2",roster:"ok",strength:69.9}],Gc=Object.freeze(Object.defineProperty({__proto__:null,default:xp},Symbol.toStringTag,{value:"Module"})),yp="legend-road.edit.v1",uc=()=>({fictPlayers:!1,fictClubs:!1,clubs:{},players:{}});let ks=null;function Co(){if(ks)return ks;try{ks={...uc(),...JSON.parse(localStorage.getItem(yp)||"{}")}}catch{ks=uc()}return ks}const Mp=new Set,dS=n=>Mp.add(n);function Sp(n){ks=n;try{localStorage.setItem(yp,JSON.stringify(n))}catch{}Mp.forEach(t=>t(n))}const pS=()=>Sp(uc()),mS=(n=Co())=>n.fictPlayers||n.fictClubs||Object.keys(n.clubs).length>0||Object.keys(n.players).length>0,bp={kashima:["鹿嶋FC","鹿嶋"],mito:["水戸ユナイテッド","水戸"],urawa:["さいたまシティ","さいたま"],chiba:["千葉SC","千葉"],kashiwa:["柏FC","柏"],ftokyo:["東京シティ","東京C"],tokyov:["東京SC","東京S"],machida:["町田ユナイテッド","町田"],kawasakif:["川崎SC","川崎"],yokohamafm:["横浜ベイFC","横浜"],shimizu:["清水FC","清水"],nagoya:["名古屋シティ","名古屋"],kyoto:["京都FC","京都"],gosaka:["吹田ユナイテッド","吹田"],cosaka:["大阪シティ","大阪"],kobe:["神戸FC","神戸"],okayama:["岡山SC","岡山"],hiroshima:["広島FC","広島"],fukuoka:["福岡ユナイテッド","福岡"],nagasaki:["長崎FC","長崎"]},kf=["青山","赤井","秋元","浅野","天野","荒木","有村","飯田","池上","石原","泉","市川","今井","岩崎","上田","内田","大石","大野","岡本","小野寺","尾崎","片山","金子","川島","菊地","北村","工藤","久保田","栗原","小島","小松","酒井","桜井","島田","白石","杉山","関","高木","竹内","田村","千葉","辻","土屋","寺田","徳永","中川","中野","永井","西田","野口","橋口","服部","浜田","原","平野","福田","藤井","古川","星野","堀","前川","松井","丸山","三浦","水野","宮本","村田","望月","森田","安田","矢野","柳","山内","横山","吉川","若林","和田","渡部","大塚","川口"],Bf=["晃","旭","篤","彩斗","一真","岳","和真","奏","叶夢","克也","寛太","公平","航大","康介","恒","湊斗","朔","聡","志門","修平","俊","翔吾","新","仁","翼","惺","蒼真","大悟","大地","拓真","健","尚吾","剛","哲平","透","直也","永遠","昇","一颯","颯","春樹","光希","秀人","大河","博","風太","誠","雅","学","湊","稔","保","康平","勇気","悠人","雄大","佑","洋平","頼","凌太"],zf=["アドリアン","アンドレ","イゴール","ヴィトール","エドゥ","エリック","カイオ","ギリェルメ","クレベル","ジョアン","セルジオ","ダニーロ","ティアゴ","ネルソン","ファビオ","フェリペ","ブルーノ","ヘナン","マルコス","ラウル"],Gf=["アウベス","アラウージョ","カルドーゾ","コスタ","ゴメス","サントス","シウバ","ソウザ","ダ ロシャ","ディアス","ナシメント","ネヴェス","バローゾ","フェレイラ","ペレイラ","メロ","モラエス","ヒベイロ","ロペス","ヴィエイラ"],gS=n=>{let t=2166136261;for(const e of n)t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0};function wp(n,t=""){const e=gS(n);return/^[゠-ヿ\s・＝=]+$/.test(t)?`${zf[e%zf.length]} ${Gf[(e>>>8)%Gf.length]}`:`${kf[e%kf.length]} ${Bf[(e>>>8)%Bf.length]}`}function Ep(n,t=Co()){return n.map(e=>{const i=t.fictClubs&&bp[e.id],s=t.clubs[e.id]||{};return{...e,name:s.name||(i?i[0]:e.name),short:s.short||(i?i[1]:e.short),realName:e.name}})}function _S(n,t=Co()){return n.map(e=>{const i=t.players[e.id]||{};return{...e,name:i.name||(t.fictPlayers?wp(e.id,e.name):e.name),foot:i.foot||e.foot,realName:e.name}})}const Vc=Object.freeze(Object.defineProperty({__proto__:null,FICT_CLUBS:bp,editClubs:Ep,editPlayers:_S,fictName:wp,isEdited:mS,loadEdit:Co,onEdit:dS,resetEdit:pS,saveEdit:Sp},Symbol.toStringTag,{value:"Module"}));function vS(n=Date.now()){let t=n>>>0;const e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.state=()=>t,e}const mn=(n,t,e)=>t+Math.floor(n()*(e-t+1)),Be=(n,t)=>n()<t;function dn(n){let t=0;for(;t===0;)t=n();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n())}function kn(n,t){if(t<=0)return 0;const e=Math.exp(-t);let i=0,s=1;do i++,s*=n();while(s>e);return i-1}function On(n,t){return t[Math.floor(n()*t.length)]}function go(n,t,e){let i=0;const s=t.map(a=>{const o=Math.max(0,e(a));return i+=o,o});if(i<=0)return null;let r=n()*i;for(let a=0;a<t.length;a++)if(r-=s[a],r<0)return t[a];return t[t.length-1]}function Ai(n,t){const e=t.slice();for(let i=e.length-1;i>0;i--){const s=Math.floor(n()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}const Kt=(n,t,e)=>Math.max(t,Math.min(e,n)),Ci=["spd","acc","sta","phy","jmp","drb","ctl","spa","lpa","sht","pow","hed","crv","def","tkl","off","cmp"],fr=["gkr","gkc","gko","gkp","gkk"],xS=[...Ci,...fr],yS={spd:"スピード",acc:"加速",sta:"スタミナ",phy:"フィジカル",jmp:"ジャンプ",drb:"ドリブル",ctl:"ボールコントロール",spa:"ショートパス",lpa:"ロングパス",sht:"シュート",pow:"キック力",hed:"ヘディング",crv:"カーブ",def:"守備意識",tkl:"ボール奪取",off:"攻撃センス",cmp:"落ち着き",gkr:"GK反応",gkc:"GKキャッチ",gko:"GK飛び出し",gkp:"GKポジショニング",gkk:"GKキック"},dw=[["体",["spd","acc","sta","phy","jmp"]],["技術",["drb","ctl","spa","lpa","crv"]],["攻撃",["sht","pow","hed","off","cmp"]],["守備",["def","tkl"]],["GK",fr]],pw=[{id:"GK",name:"ゴールキーパー",line:"GK"},{id:"CB",name:"センターバック",line:"DF"},{id:"SB",name:"サイドバック",line:"DF"},{id:"DMF",name:"守備的MF",line:"MF"},{id:"CMF",name:"セントラルMF",line:"MF"},{id:"OMF",name:"攻撃的MF",line:"MF"},{id:"WG",name:"ウイング",line:"FW"},{id:"CF",name:"センターフォワード",line:"FW"}],Tp=n=>n==="GK"?"GK":["CB","SB"].includes(n)?"DF":["DMF","CMF","OMF"].includes(n)?"MF":"FW",_o={CB:{spd:-6,acc:-6,sta:0,phy:6,jmp:6,drb:-14,ctl:-8,spa:-4,lpa:-2,sht:-20,pow:-4,hed:6,crv:-14,def:8,tkl:8,off:-16,cmp:0},SB:{spd:4,acc:4,sta:6,phy:-2,jmp:-4,drb:-4,ctl:-2,spa:0,lpa:0,sht:-14,pow:-4,hed:-6,crv:0,def:4,tkl:4,off:-2,cmp:-2},DMF:{spd:-4,acc:-4,sta:6,phy:4,jmp:0,drb:-6,ctl:0,spa:4,lpa:4,sht:-8,pow:0,hed:-2,crv:-4,def:6,tkl:6,off:-4,cmp:2},CMF:{spd:-2,acc:0,sta:6,phy:0,jmp:-4,drb:-2,ctl:2,spa:6,lpa:4,sht:-4,pow:0,hed:-6,crv:0,def:0,tkl:0,off:2,cmp:2},OMF:{spd:2,acc:4,sta:0,phy:-6,jmp:-8,drb:6,ctl:6,spa:4,lpa:0,sht:0,pow:-2,hed:-10,crv:4,def:-14,tkl:-12,off:6,cmp:0},WG:{spd:8,acc:8,sta:0,phy:-6,jmp:-8,drb:6,ctl:2,spa:-2,lpa:-6,sht:2,pow:0,hed:-10,crv:2,def:-18,tkl:-16,off:6,cmp:-2},SS:{spd:2,acc:4,sta:-2,phy:-2,jmp:-4,drb:4,ctl:4,spa:0,lpa:-6,sht:4,pow:0,hed:-4,crv:0,def:-18,tkl:-16,off:8,cmp:2},CF:{spd:-2,acc:-2,sta:-4,phy:6,jmp:4,drb:-4,ctl:0,spa:-6,lpa:-10,sht:6,pow:6,hed:6,crv:-6,def:-20,tkl:-18,off:8,cmp:4}},fc={gkr:3,gkc:1,gko:-2,gkp:2,gkk:-6,jmp:-6,cmp:-4},Or={gkr:2,gkc:1.6,gko:1.2,gkp:1.6,gkk:.6,jmp:.4,cmp:.6},vo=Object.fromEntries(Object.entries(_o).map(([n,t])=>[n,Object.fromEntries(Ci.map(e=>[e,Kt(1+t[e]/10,.15,1.9)]))]));function Lo(n,t){let e=0,i=0;if(t==="GK")for(const s in Or)e+=Or[s]*(n[s]-fc[s]),i+=Or[s];else{const s=_o[t]||_o.CMF,r=vo[t]||vo.CMF;for(const a of Ci)e+=r[a]*(n[a]-s[a]),i+=r[a]}return Math.round(e/i)}function mw(n,t){if(t==="GK")return(Or[n]||0)/Object.values(Or).reduce((i,s)=>i+s,0);const e=vo[t]||vo.CMF;return(e[n]||0)/Ci.reduce((i,s)=>i+e[s],0)}function Ap(n,t,e){const i={};if(n==="GK"){for(const s of Ci)i[s]=Kt(t-28,20,70);for(const s in fc)i[s]=t+fc[s];i.jmp+=Math.round((e-186)*.5),i.gkr+=Math.round((e-186)*.25),i.gkc+=Math.round((e-186)*.25)}else{for(const s of Ci)i[s]=t+_o[n][s];i.hed+=Math.round((e-178)*.5),i.jmp+=Math.round((e-178)*.5),i.spd-=Math.round((e-178)*.25),i.acc-=Math.round((e-178)*.25);for(const s of fr)i[s]=Kt(t-34,15,45)}for(const s of xS)i[s]=Kt(i[s],10,99);return i}const gw=n=>n==="GK"?[...fr,"jmp","cmp","lpa","spd","phy"]:Ci,MS=[4,6,10,20,40],SS=n=>MS[n<60?0:n<70?1:n<80?2:n<90?3:4],bS=new Set([...fr,"jmp","cmp"]),wS=(n,t,e)=>SS(t)*(e==="GK"&&bS.has(n)?2:1),Rp=n=>n<=23?1.2:n<=29?1:n<=32?.8:n<=34?.5:.3,Cp=[{id:"cut",name:"キレのある切り返し",need:{drb:80},apps:30,desc:"1対1で中へ切り返すとき、相手を置き去りにしやすい"},{id:"trap",name:"吸いつくトラップ",need:{ctl:80},apps:30,desc:"速いパスや浮き球も、足元にぴたりと止める"},{id:"through",name:"一本のスルーパス",need:{spa:80,off:70},apps:40,desc:"DFのあいだを通すパスが通りやすい"},{id:"cross",name:"ピンポイントクロス",need:{lpa:78,crv:75},apps:40,desc:"クロスが味方の頭に合いやすい"},{id:"curl",name:"コントロールショット",need:{crv:80,sht:75},apps:40,desc:"巻いて隅へ打つシュートが枠に飛びやすい"},{id:"middle",name:"ミドルシュート",need:{pow:80,sht:72},apps:40,desc:"エリアの外からのシュートが強く、ぶれにくい"},{id:"header",name:"打点の高いヘッド",need:{hed:80,jmp:75},apps:40,desc:"競り合いで頭ひとつ高く跳べる"},{id:"runner",name:"裏への抜け出し",need:{off:80,spd:75},apps:40,desc:"DFの背後へ飛び出すタイミングがよい"},{id:"finish",name:"冷静なフィニッシュ",need:{cmp:80,sht:75},apps:60,desc:"GKと1対1でも慌てない"},{id:"slide",name:"スライディング",need:{tkl:80},apps:30,desc:"遠いボールにも足が届き、ファウルになりにくい"},{id:"read",name:"読みの鋭い守備",need:{def:80,cmp:70},apps:60,desc:"パスコースを先に切れる"},{id:"engine",name:"無尽蔵のスタミナ",need:{sta:85},apps:60,desc:"終盤になっても足が止まらない"},{id:"reflex",name:"反応セーブ",need:{gkr:80},apps:30,gk:!0,desc:"至近距離のシュートに手が届く"},{id:"high",name:"ハイボールに強い",need:{gkc:78,gko:75},apps:40,gk:!0,desc:"クロスやCKを前に出てつかみ取る"},{id:"feed",name:"正確なフィード",need:{gkk:80},apps:40,gk:!0,desc:"ゴールキックやスローで、前の味方へ一気につなぐ"}],ES=(n,t)=>t==="GK"==!!n.gk,_w=n=>Cp.find(t=>t.id===n),TS=n=>Cp.filter(t=>ES(t,n)),vw=n=>[...Object.entries(n.need).map(([t,e])=>`${yS[t]}${e}`),`出場${n.apps}試合`].join("・");function xw(n,t){const e=Object.entries(t.need).map(([i,s])=>Math.min(1,(n.attrs[i]??0)/s));return e.push(Math.min(1,n.career.apps/t.apps)),e.reduce((i,s)=>i*s,1)}const AS=(n,t)=>Object.entries(t.need).every(([e,i])=>(n.attrs[e]??0)>=i)&&n.career.apps>=t.apps;function Lp(n,t){const e=n.me;e.skills||=[];const i=TS(e.pos).filter(s=>!e.skills.includes(s.id)&&AS(e,s));for(const s of i)e.skills.push(s.id),t?.(n,`スキル「${s.name}」を覚えました`);return i}const Bt={clubs:[],cup:[],players:[],base:[],byClub:new Map,byId:new Map,clubById:new Map};function RS({clubs:n,players:t,cup:e=[]}){Bt.clubs=n,Bt.cup=e.map(i=>({...i,short:i.short||i.name,fict:!0})),Bt.base=t,Bt.clubById=new Map([...n.map(i=>[i.id,i]),...Bt.cup.map(i=>[i.id,i])]),Zi(null)}function Zi(n){const t=n?.p||{},e=[];for(const s of Bt.base){const r=t[s.id];if(!r){e.push({...s});continue}if(r.x)continue;const a=(r.o??s.ovr)-s.ovr,o={};for(const c in s.attrs)o[c]=Math.max(1,Math.min(99,Math.round(s.attrs[c]+a)));e.push({...s,club:r.c??s.club,num:r.n??s.num,age:r.a??s.age,ovr:r.o??s.ovr,pot:r.t??s.pot,attrs:o,_s:r.s})}const i=[];for(const s of Bt.base)t[s.id]?.x&&i.push({...s,retired:!0});for(const s of n?.add||[]){const r=Dp(s),a=t[r.id]||{},o=(a.o??r.ovr)-r.ovr,c={};for(const l in r.attrs)c[l]=Math.max(1,Math.min(99,Math.round(r.attrs[l]+o)));(a.x?i:e).push({...r,club:a.c??r.club,num:a.n??r.num,age:a.a??r.age,ovr:a.o??r.ovr,pot:a.t??r.pot,attrs:c,_s:a.s,retired:!!a.x})}Bt.players=e,Bt.byClub=new Map(Bt.clubs.map(s=>[s.id,[]])),Bt.byId=new Map;for(const s of e)Bt.byClub.get(s.club)?.push(s),Bt.byId.set(s.id,s);for(const s of i)Bt.byId.set(s.id,s);for(const[,s]of Bt.byClub){const r=Math.max(1,...s.map(a=>a.min_cur+.35*a.min_old));for(const a of s)a.share=a._s??(a.min_cur+.35*a.min_old)/r}}const Hc=[...Ci,...fr],Pp=n=>({id:n.id,c:n.club,n:n.num,nm:n.name,p:n.pos_detail,f:n.foot==="左"?"L":"R",a:n.age,h:n.height,o:n.ovr,t:n.pot,at:Hc.map(t=>n.attrs[t]??0),y:n.rookie});function Dp(n){if(n.attrs)return n;const t={};return Hc.forEach((e,i)=>{n.at[i]&&(t[e]=n.at[i])}),{id:n.id,club:n.c,num:n.n,name:n.nm,pos:Tp(n.p),pos_detail:n.p,foot:n.f==="L"?"左":"右",age:n.a,born:"",birthplace:"",height:n.h,weight:n.h-106,hg:!1,apps:0,goals:0,min_cur:0,min_old:0,ovr:n.o,pot:n.t,attrs:t,rookie:n.y}}const Se=n=>Bt.clubById.get(n),Je=n=>Bt.byClub.get(n)||[],Zs=n=>Bt.byId.get(n),$r=n=>!Se(n)?.fict,Ip=Object.freeze(Object.defineProperty({__proto__:null,D:Bt,RKEYS:Hc,applyWorld:Zi,club:Se,isJ1:$r,packRookie:Pp,player:Zs,rookie:Dp,roster:Je,setData:RS},Symbol.toStringTag,{value:"Module"})),ri=.045,as=1.38,os=1.13,Wc=1.5;function CS(n,t){if(!Bt.byClub.has(n))return Bt.clubById.get(n)?.strength??60;const e=Je(n).map(s=>s.ovr);t&&t.club===n&&e.push(t.ovr),e.sort((s,r)=>r-s);const i=e.slice(0,14);return i.reduce((s,r)=>s+r,0)/i.length}function LS(n,t,e){const i=t-e+dn(n)*Wc;return[kn(n,as*Math.exp(ri*i)),kn(n,os*Math.exp(-ri*i))]}const Up={GK:0,CB:.05,SB:.035,DMF:.045,CMF:.075,OMF:.12,WG:.14,SS:.17,CF:.24},Np={GK:.01,CB:.03,SB:.09,DMF:.06,CMF:.11,OMF:.19,WG:.17,SS:.13,CF:.1},Fp=n=>Math.exp(((n.sht+n.off+n.cmp)/3-72)/15),dc=n=>Math.exp(((n.spa+n.crv+n.off)/3-70)/16),Vf=n=>.08+n.share;function pc(n,t,e,i=null){const s=Je(t).filter(a=>a.id!==i),r=[];for(let a=0;a<e;a++){const o=go(n,s,l=>(Up[l.pos_detail]??.05)*Fp(l.attrs)*Vf(l)),c=n()<.72?go(n,s.filter(l=>l!==o),l=>(Np[l.pos_detail]??.05)*dc(l.attrs)*Vf(l)):null;r.push({s:o?.id??null,a:c?.id??null})}return r}function ei(n,t,e,i=1){if(!t)return;const s=n[t]||=[0,0];s[e]+=i}function Po(n){const t=new Map(Bt.clubs.map(i=>[i.id,{id:i.id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0,form:[]}]));for(const i of n){if(i.hg==null)continue;const s=t.get(i.h),r=t.get(i.a);s.p++,r.p++,s.gf+=i.hg,s.ga+=i.ag,r.gf+=i.ag,r.ga+=i.hg,i.hg>i.ag?(s.w++,r.l++,s.pts+=3,s.form.push("W"),r.form.push("L")):i.hg<i.ag?(r.w++,s.l++,r.pts+=3,s.form.push("L"),r.form.push("W")):(s.d++,r.d++,s.pts++,r.pts++,s.form.push("D"),r.form.push("D"))}const e=Bt.clubs.map(i=>i.id);return[...t.values()].sort((i,s)=>s.pts-i.pts||s.gf-s.ga-(i.gf-i.ga)||s.gf-i.gf||e.indexOf(i.id)-e.indexOf(s.id)).map((i,s)=>({...i,rank:s+1,gd:i.gf-i.ga,form:i.form.slice(-5)}))}function mc(n,t,e=20){return Object.entries(n).filter(([,i])=>i[t]>0).sort(([i,s],[r,a])=>a[t]-s[t]||a[1-t]-s[1-t]||(i<r?-1:1)).slice(0,e).map(([i,s])=>({id:i,g:s[0],a:s[1]}))}const Xc=(n,t)=>Math.round(360*1.08**(n-50)*(t<=20?.8:1)/10)*10,Hf=n=>n>=1e4?`${(n/1e4).toFixed(n%1e4?1:0)}億円`:`${n.toLocaleString()}万円`;function PS(n,t,e){if(t==="me"){const a=n.me,o=a.season,c=e.find(h=>h.id===a.club).rank,l=Yr(o)??6;return o.g+.7*o.a+a.ovr*.12+(21-c)*.08+(l-6.3)*6*Math.min(1,o.apps/34)+o.apps/38*2}const i=Zs(t),s=n.stats[t]||[0,0],r=e.find(a=>a.id===i.club)?.rank??20;return s[0]+.7*s[1]+i.ovr*.12+(21-r)*.08+i.share*2}function DS(n){const t=Po(n.fixtures),e=n.me,i=e.season,s=(_,m=.55)=>_==="me"?i.apps>=20:(Zs(_)?.share??0)>=m,r=[...Bt.players.map(_=>_.id),"me"],a=new Map(r.map(_=>[_,PS(n,_,t)])),o=_=>_.sort((m,d)=>a.get(d)-a.get(m))[0]??null,c=_=>_==="me"?e.pos:Zs(_).pos_detail,l=_=>_==="me"?e.age:Zs(_).age,h=_=>{const m=c(_);return m==="GK"?"GK":["CB","SB"].includes(m)?"DF":["DMF","CMF","OMF"].includes(m)?"MF":"FW"},u=r.filter(_=>s(_)),f=[];for(const[_,m]of[["GK",1],["DF",4],["MF",4],["FW",2]])f.push(...u.filter(d=>h(d)===_).sort((d,y)=>a.get(y)-a.get(d)).slice(0,m));const p={year:n.year,champion:t[0].id,mvp:o(u.filter(_=>_==="me"?i.apps>=25:!0)),scorer:mc({...n.stats},0,1)[0]||null,assist:mc({...n.stats},1,1)[0]||null,best11:f,young:o(r.filter(_=>l(_)<=21&&s(_,.3)&&(_!=="me"||i.apps>=15)))},g=[];t[0].id===e.club&&i.apps>0&&g.push({name:"J1優勝",title:!0}),p.mvp==="me"&&g.push({name:"最優秀選手（MVP）"}),p.scorer?.id==="me"&&g.push({name:`得点王（${p.scorer.g}ゴール）`}),p.assist?.id==="me"&&g.push({name:`アシスト王（${p.assist.a}アシスト）`}),f.includes("me")&&g.push({name:"ベストイレブン"}),p.young==="me"&&g.push({name:"ベストヤングプレーヤー"});for(const _ of g)e.awards.push({year:n.year,..._});return p.mine=g.map(_=>_.name),p}function qc(n,t){const e=n.me,i=n.log.filter(o=>o.rating!=null).slice(-10),s=i.length?i.reduce((o,c)=>o+c.rating,0)/i.length:6,r=e.season.apps+0,a=[];return rr(n,o=>{for(const c of Bt.clubs){if(c.id===e.club)continue;const h=(e.ovr-(c.strength-5+Math.max(0,c.strength-72)*.6))*.45+(s-6.3)*2.5+Math.min(r,20)/20*1.2+(e.wantMove?1.2:0)-(e.age>=32?(e.age-31)*.5:0),u=1/(1+Math.exp(-h))*(t==="winter"?.12:.22)*(e.wantMove?1.8:1);Be(o,u)&&a.push(c.id)}return Ai(o,a).slice(0,3).map(c=>Do(o,n,c,"transfer"))})}function Do(n,t,e,i){const s=t.me,r=new Set(Je(e).map(l=>l.num)),a=[];for(let l=2;l<=50&&a.length<8;l++)!r.has(l)&&!(s.pos!=="GK"&&[1,21,31,41].includes(l))&&a.push(l);const o=i==="loan"?0:mn(n,s.age>=31?1:2,s.age>=31?2:4),c=Math.round(Xc(s.ovr,s.age)*(i==="loan"?1:1.05+n()*.35)/10)*10;return{club:e,kind:i,years:o,salary:c,nums:a,outlook:Uo(e,{...s,trust:40,cond:3}),strength:+Se(e).strength.toFixed(1)}}function IS(n){const t=n.me;return t.season.apps>=6||t.age>24?null:rr(n,e=>{const s=Bt.clubs.filter(r=>r.id!==t.club&&r.strength<Se(t.club).strength).map(r=>r.id).filter(r=>["start","bench"].includes(Uo(r,{...t,trust:45,cond:3})));return s.length?Do(e,n,On(e,s),"loan"):null})}function US(n){const t=qc(n,"winter"),e=IS(n);e&&n.pending.push({type:"loan",offers:[e]}),t.length&&n.pending.push({type:"transfer",window:"winter",offers:t}),(e||t.length)&&Jt(n,e?"クラブから期限付き移籍を打診されました":`${t.length}つのクラブから移籍のオファーが届きました`)}function NS(n){const t=n.me,e=Po(n.fixtures),i=e.slice(0,2).map(a=>a.id);if(t.history.push({year:n.year,club:t.club,num:t.num,age:t.age,ovr:t.ovr,apps:t.season.apps,starts:t.season.starts,g:t.season.g,a:t.season.a,avg:Yr(t.season),capps:t.cup.apps,cg:t.cup.g,rank:e.find(a=>a.id===t.club).rank,awards:n.lastAwards?.mine||[]}),t.peak=Math.max(t.peak||0,t.ovr),t.loan&&(Jt(n,`期限付き移籍を終えて、${Se(t.loan.from).short}に戻りました`),t.club=t.loan.from,t.num=t.loan.num,t.loan=null,t.trust=45),t.age++,rr(n,a=>{const o=(c,l,h)=>{for(const u of c)t.attrs[u]!=null&&(t.attrs[u]=Math.max(20,t.attrs[u]-mn(a,l,h)))};t.age>=31&&t.age<33&&o(["spd","acc"],1,2),t.age>=33&&t.age<35&&(o(["spd","acc","sta"],3,6),o(["jmp","phy"],1,3)),t.age>=35&&(o(["spd","acc","sta"],5,8),o(["jmp","phy"],2,4),o(Object.keys(t.attrs).filter(c=>!["spd","acc","sta","jmp","phy"].includes(c)),0,2)),zS(n,a)}),t.ovr=Lo(t.attrs,t.pos),n.seeds=i,n.year++,t.contract.years--,n.pending=[],t.age>=40){n.pending.push({type:"retire",forced:!0}),n.phase="offseason";return}t.age>=33&&(t.ovr<=(t.peak||t.ovr)-4||t.ovr<64)&&n.pending.push({type:"retire",forced:!1});const s=qc(n,"summer");if(t.contract.years<=0){const a=t.trust>=40||t.ovr>=Se(t.club).strength-3;a?n.pending.push({type:"renew",years:t.age>=31?1:3,salary:Math.round(Xc(t.ovr,t.age)/10)*10}):(s.length||s.push(...rr(n,o=>{const c=[...Bt.clubs].sort((l,h)=>l.strength-h.strength).slice(0,8).map(l=>l.id).filter(l=>l!==t.club);return[Do(o,n,On(o,c),"transfer")]})),Jt(n,`${Se(t.club).short}との契約が満了。契約は更新されませんでした`)),s.length&&n.pending.push({type:"transfer",window:"summer",offers:s,must:!a})}else s.length&&n.pending.push({type:"transfer",window:"summer",offers:s});if((Yr(t.season)??0)>=6.7&&t.season.apps>=20&&t.num>11){const a=new Set(Je(t.club).map(l=>l.num)),c=({GK:[1],CB:[3,4,5,2],SB:[2,5,3,6],DMF:[6,8,7,5],CMF:[8,7,6,10],OMF:[10,7,8,11],WG:[7,11,10,9],CF:[9,11,10,7]}[t.pos]||[10,7]).filter(l=>!a.has(l)&&l<t.num);c.length&&n.pending.push({type:"number",nums:c})}t.wantMove=!1,n.phase="offseason",Jt(n,`オフシーズン。${t.age}歳になりました（${n.year%100}/${(n.year+1)%100}シーズンへ）`)}function FS(n,t,e){const i=n.pending[t],s=n.me;if(i){if(n.pending.splice(t,1),i.type==="retire"){if(e||i.forced)return kp(n);Jt(n,"現役を続けることにしました");return}if(i.type==="renew"){if(e)s.contract={years:i.years,salary:i.salary},Jt(n,`${Se(s.club).short}と契約を更新しました（${i.years}年・${Hf(i.salary)}）`);else{s.contract.years=0;const r=qc(n,"summer");r.length||r.push(...rr(n,a=>[Do(a,n,On(a,Bt.clubs.filter(o=>o.id!==s.club)).id,"transfer")])),n.pending.unshift({type:"transfer",window:"summer",offers:r,must:!0})}return}if(i.type==="number"){e&&(Jt(n,`背番号を${s.num}から${e}に変えました`),s.num=e);return}if(i.type==="transfer"||i.type==="loan"){if(e==null){if(i.must){n.pending.unshift(i);return}Jt(n,i.type==="loan"?"期限付き移籍の打診を断りました":"オファーを断り、残ることにしました");return}const r=i.offers[e.i];i.type==="loan"?(s.loan={from:s.club,num:s.num},Jt(n,`${Se(r.club).name}へ期限付き移籍しました（シーズン終了まで）`)):(s.contract={years:r.years,salary:r.salary},Jt(n,`${Se(r.club).name}へ移籍しました（${r.years}年・${Hf(r.salary)}）`)),s.club=r.club,s.num=e.num??r.nums[0],s.trust=35,s.wantMove=!1,n.pending=n.pending.filter(a=>a.type!=="number"&&a.type!=="transfer"&&a.type!=="renew")}}}function OS(n){if(n.pending.length||n.phase!=="offseason")return!1;const t=n.me;return t.trust=Math.round(t.trust*.6+20),t.cond=3,t.inj=0,t.susp=0,t.suspC=0,t.seasonStartOvr=t.ovr,jc(n,n.seeds||[]),Jt(n,`${n.year%100}/${(n.year+1)%100}シーズンがはじまります`),!0}function Op(n){const t=n.career,e=Yr(t)??6,i=n.awards.reduce((a,o)=>a+(o.title?o.name.startsWith("J1")?30:15:o.name.startsWith("最優秀")?30:o.name.startsWith("得点王")?18:o.name.startsWith("アシスト王")?12:o.name.startsWith("ベストイレブン")?10:o.name.startsWith("ベストヤング")?8:o.name.startsWith("月間")?3:0),0),s=Math.round(t.apps*.6+t.g*2.5+t.a*1.8+Math.max(0,e-6.2)*Math.min(t.apps,300)*.5+i+Math.max(0,(n.peak||n.ovr)-70)*4),r=s>=700?"S":s>=450?"A":s>=260?"B":s>=120?"C":"D";return{pts:s,grade:r}}function kp(n){const t=n.me,e=Op(t);n.hall={name:rm(t),pos:t.pos,age:t.age,clubs:[...new Set(t.history.map(i=>i.club))],career:t.career,awards:t.awards,peak:t.peak||t.ovr,seasons:t.history.length,...e,at:Date.now(),look:t.look},n.phase="retired",n.pending=[],Jt(n,`${t.age}歳で現役を引退しました。レジェンド度 ${e.grade}`)}const kS=["佐藤","鈴木","高橋","田中","伊藤","渡辺","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上","木村","林","斎藤","清水","山崎","森","池田","橋本","阿部","石川","山下","中島","石井","小川","前田","岡田","長谷川","藤田","後藤","近藤","村上","遠藤","青木","坂本"],BS=["大輝","颯太","蓮","陸","湊","悠真","大和","陽翔","海斗","翔太","拓海","健太","優斗","亮","駿","輝","隼人","涼介","直樹","航","光","樹","慎也","和也","晴","凌","奏太","大翔","悠斗","蒼","瑛太","遼","圭","匠","琉生","快","迅","凪","旭","泰成"],kl={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},Bl={GK:3,CB:5,SB:4,CM:6,AM:4,WG:3,CF:3},Wf={GK:1,CB:2.5,SB:2,CM:2.5,AM:1.2,WG:1.3,CF:1.5};function zS(n,t){const e=n.world||(n.world={p:{},add:[]}),i=o=>e.p[o.id]||={};e.add=e.add.filter(o=>!e.p[o.id]?.x||(delete e.p[o.id],!1));for(const o in e.p)e.p[o].x&&(e.p[o]={x:1});if(!e.size){e.size={};for(const o of Bt.base)e.size[o.club]=(e.size[o.club]||0)+1}for(const o of Bt.players){const c=i(o),l=o.age+1;let h=o.ovr,u=o.pot;l<=23?(h+=Math.round((u-h)*.3+dn(t)*1.2),u+=o.share>=.5?1:o.share<.15?-1:0,t()<.04&&(u+=4)):l<=28?h+=Math.round(Math.max(0,u-h)*.4+dn(t)*.9):l<=30?h+=Math.round(dn(t)*.8):l<=32?h-=Math.round(1+Math.abs(dn(t))*.8):h-=mn(t,1,3),c.a=l,c.o=Kt(h,40,88),c.t=Kt(Math.max(u,c.o),c.o,94)}for(const o of Bt.players){const c=i(o),l=c.a,h=c.o,u=l>=37?.85:l>=35?.45:l>=33?.15+(h<66?.25:0):l>=28&&h<56?.35:0;Be(t,u)&&(c.x=1)}const s=Bt.players.filter(o=>!i(o).x&&i(o).a<=28&&i(o).o>=78&&Be(t,.04+(i(o).o-78)*.03));for(const o of s)i(o).x=1,Jt(n,`${o.name}（${Se(o.club).short}）が海外のクラブへ移籍`);Zi(e);const r=(o,c)=>Je(o).filter(l=>kl[l.pos_detail]===c).length;for(const o of Bt.clubs){const c=Ai(t,Je(o.id).filter(l=>l.share<.5||t()<.08)).slice(0,mn(t,2,4));for(const l of c){const h=kl[l.pos_detail],u=go(t,Bt.clubs.filter(g=>g.id!==o.id),g=>Math.max(.2,Bl[h]+1-r(g.id,h))*(l.ovr>=74?Math.exp((g.strength-72)/3):1));if(!u)continue;const f=new Set(Je(u.id).map(g=>g.num));let p=l.num;for(;f.has(p);)p=mn(t,13,49);Object.assign(i(l),{c:u.id,n:p})}}Zi(e);let a=e.add.length;for(const o of Bt.clubs){const c=Object.entries(Bl).flatMap(([l,h])=>Array(Math.max(0,h-r(o.id,l))).fill(l));for(;Je(o.id).length+c.length<Math.max(30,e.size[o.id]);)c.push(On(t,["CB","CM","AM","WG","CF","SB","GK"]));for(const l of c){const h={GK:"GK",CB:"CB",SB:"SB",CM:On(t,["DMF","CMF"]),AM:On(t,["OMF","SS"]),WG:"WG",CF:"CF"}[l],u=t()<.6?18:22,f=Kt(Math.round((u===18?54:60)+dn(t)*3),46,68),p=Math.round((h==="GK"?186:h==="CB"?183:176)+dn(t)*4),g=Ap(h==="SS"?"OMF":h,f,p),_={};for(const v in g)_[v]=Kt(g[v]+Math.round(dn(t)*2),10,95);const m=new Set(Je(o.id).map(v=>v.num));let d=mn(t,24,49);for(;m.has(d);)d=mn(t,13,60);const y=`n-${++a}`;e.add.push(Pp({id:y,club:o.id,num:d,name:`${On(t,kS)} ${On(t,BS)}`,pos_detail:h,foot:t()<.25?"左":"右",age:u,height:p,ovr:Lo(_,h==="SS"?"OMF":h),pot:Kt(f+mn(t,6,20),f,92),attrs:_,rookie:n.year+1})),Je(o.id).push({pos_detail:h,num:d})}}Zi(e);for(const o of Bt.clubs)for(const c of Object.keys(Bl))Je(o.id).filter(h=>kl[h.pos_detail]===c).sort((h,u)=>u.ovr-h.ovr).forEach((h,u)=>{const f=u<Wf[c]?.85-u*.05:u<Wf[c]+1.5?.45:.12;i(h).s=+(.5*f+.5*Math.min(h.share,.9)).toFixed(2)});Zi(e)}const $c=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,Qr=n=>{const[t,e,i]=n.split("-").map(Number);return new Date(t,e-1,i)},Qs=(n,t)=>{const e=Qr(n);return e.setDate(e.getDate()+t),$c(e)},GS=["日","月","火","水","木","金","土"],yw=n=>{const t=Qr(n);return`${t.getMonth()+1}月${t.getDate()}日（${GS[t.getDay()]}）`},Mw=n=>{const t=Qr(n);return`${t.getFullYear()}.${String(t.getMonth()+1).padStart(2,"0")}.${String(t.getDate()).padStart(2,"0")}`};function Xf(n,t,e){const i=new Date(n,t-1,e);for(;i.getDay()!==6;)i.setDate(i.getDate()+1);return $c(i)}function VS(n,t,e){const i=Ai(e,n),s=i.length,r=[];for(let h=0;h<s-1;h++){const u=[];for(let f=0;f<s/2;f++){const p=i[f],g=i[s-1-f];u.push(f===0?h%2?[g,p]:[p,g]:f%2?[g,p]:[p,g])}r.push(u),i.splice(1,0,i.pop())}const a=Ai(e,r.map((h,u)=>u)),o=Xf(t,8,3),c=Xf(t+1,2,3),l=[];return a.forEach((h,u)=>r[h].forEach(([f,p])=>l.push({r:u+1,date:Qs(o,7*u),h:f,a:p}))),a.forEach((h,u)=>r[h].forEach(([f,p])=>l.push({r:u+20,date:Qs(c,7*u),h:p,a:f}))),l}const qf={levain:{name:"ルヴァンカップ"},emperor:{name:"天皇杯"}},un=(n,t,e,i)=>{const s=new Date(n,t-1,1);for(;s.getDay()!==e;)s.setDate(s.getDate()+1);return s.setDate(s.getDate()+7*(i-1)),$c(s)},fn=3;function HS(n,t,e){const i=Bt.clubs.map(o=>o.id),s=[...Bt.cup].sort((o,c)=>c.strength-o.strength).map(o=>o.id),r={name:qf.levain.name,seeds:e,stages:[{name:"1回戦",dates:[un(t,9,fn,2)]},{name:"2回戦",dates:[un(t,9,fn,4)]},{name:"3回戦",dates:[un(t,10,fn,2)]},{name:"準々決勝",dates:[un(t,11,fn,1),un(t,11,fn,2)],prime:!0},{name:"準決勝",dates:[un(t+1,3,fn,1),un(t+1,3,fn,3)],prime:!0},{name:"決勝",dates:[un(t+1,5,fn,1)],final:!0,venue:"国立競技場"}]};r.stages[0].ties=gc(n,[...i.filter(o=>!e.includes(o)),...s.slice(0,30)],r.stages[0]);const a={name:qf.emperor.name,stages:[{name:"2回戦",dates:[un(t,8,fn,4)]},{name:"3回戦",dates:[un(t,9,fn,3)]},{name:"ラウンド16",dates:[un(t,12,fn,2)]},{name:"準々決勝",dates:[un(t,12,fn,4)]},{name:"準決勝",dates:[`${t}-12-27`]},{name:"決勝",dates:[`${t+1}-01-01`],final:!0,venue:"国立競技場"}]};return a.stages[0].ties=gc(n,[...i,...s.slice(0,44)],a.stages[0]),{levain:r,emperor:a}}function gc(n,t,e){const i=Ai(n,t.filter($r)),s=Ai(n,t.filter(o=>!$r(o))),r=[];for(;i.length&&s.length;)r.push([s.pop(),i.pop()]);const a=Ai(n,[...i,...s]);for(;a.length>1;)r.push([a.pop(),a.pop()]);return r.map(([o,c])=>({a:o,b:c,w:null,legs:e.dates.map((l,h)=>({h:h%2?c:o,a:h%2?o:c,date:l,hg:null,ag:null}))}))}const Hs=(n,t)=>$r(n)?t(n):Se(n).strength;function WS(n,t,e,i){const s=Hs(t.h,i)-Hs(t.a,i)+dn(n)*Wc,r=e.final?(as+os)/2:as,a=e.final?(as+os)/2:os;t.hg=kn(n,r*Math.exp(ri*s)),t.ag=kn(n,a*Math.exp(-ri*s))}function Bp(n,t,e,i){if(t.w||t.legs.some(o=>o.hg==null))return;const s=o=>t.legs.reduce((c,l)=>c+(l.h===o?l.hg:l.a===o?l.ag:0),0);let r=s(t.a),a=s(t.b);if(r===a){const o=t.legs[t.legs.length-1],c=Hs(o.h,i)-Hs(o.a,i),l=kn(n,.36*Math.exp(ri*c)),h=kn(n,.3*Math.exp(-ri*c));if(t.et=[l,h],o.hg+=l,o.ag+=h,r=s(t.a),a=s(t.b),r===a){const u=.5+Math.max(-.1,Math.min(.1,(Hs(t.a,i)-Hs(t.b,i))*.008)),f=n()<u;t.pk=f?[5,4]:[4,5],t.w=f?t.a:t.b;return}}t.w=r>a?t.a:t.b}function zp(n,t){for(let e=0;e<t.stages.length-1;e++){const i=t.stages[e],s=t.stages[e+1];if(!i.ties||s.ties||i.ties.some(a=>!a.w))continue;const r=i.ties.map(a=>a.w);s.prime&&t.seeds&&e===2&&r.push(...t.seeds),s.ties=gc(n,r,s)}}const $f={GK:{fwd:8,key:.03,drb:.05,sht:0,tkl:.3,air:.5,foul:.1},CB:{fwd:16,key:.08,drb:.3,sht:.5,tkl:1.8,air:2.2,foul:1},SB:{fwd:14,key:.45,drb:1.2,sht:.4,tkl:1.6,air:.8,foul:.9},DMF:{fwd:20,key:.3,drb:.5,sht:.6,tkl:1.9,air:1.1,foul:1.2},CMF:{fwd:22,key:.55,drb:.9,sht:1,tkl:1.3,air:.6,foul:.9},OMF:{fwd:16,key:.85,drb:2,sht:1.7,tkl:.7,air:.4,foul:.7},WG:{fwd:10,key:.8,drb:2.8,sht:1.9,tkl:.6,air:.4,foul:.6},SS:{fwd:10,key:.75,drb:2,sht:2.2,tkl:.4,air:.7,foul:.7},CF:{fwd:7,key:.45,drb:1.2,sht:2.5,tkl:.3,air:2,foul:1}},$a=(n,t=68,e=.005)=>Kt(1+(n-t)*e,.6,1.4),Ns=(n,t,e)=>{let i=0;for(let s=0;s<t;s++)n()<e&&i++;return i},XS={goal:1,winner:.3,assist:.6,key:.2,fwdOk:.03,fwdNg:-.05,drbOk:.15,drbNg:-.1,onT:.1,offT:-.05,bigMiss:-.3,tkl:.15,air:.05,foul:-.1,yellow:-.3,red:-1.5,error:-.6,save:.25,bigSave:.5,conceded:-.3,avoidable:-.6,cleanGK:.5,cleanDF:.3,win:.2,loss:-.2},qS={goal:"ゴール",winner:"決勝点",assist:"アシスト",key:"決定機を作るパス",fwdOk:"前へのパス成功",fwdNg:"前へのパス失敗",drbOk:"ドリブル突破",drbNg:"ドリブルでロスト",onT:"枠内シュート",offT:"枠外シュート",bigMiss:"決定機を外す",tkl:"タックル・インターセプト",air:"空中戦の勝利",foul:"ファウル",yellow:"警告",red:"退場",error:"失点に直結するミス",save:"セーブ",bigSave:"決定的なセーブ",conceded:"失点",avoidable:"防げた失点",cleanGK:"無失点（GK）",cleanDF:"無失点（DF）",win:"チームの勝ち",loss:"チームの負け"};function $S(n,{me:t,fx:e,myStr:i,oppStr:s,role:r,trust:a,neutral:o=!1}){const c=e.h===t.club,l=c?e.a:e.h;let h=null,u=null;r==="start"?(h=0,u=90,t.pos!=="GK"&&Be(n,t.pos==="CB"?.1:.3)&&(u=mn(n,60,84))):r==="bench"&&Be(n,t.pos==="GK"?.03:Kt(.45+(a-40)*.006,.3,.8))&&(h=t.pos==="GK"?mn(n,30,80):mn(n,56,82),u=90);const f=h==null?0:u-h,p=f/90*Kt(t.ovr-i,0,16)*.55,g=(c?i+p-s:s-i-p)+dn(n)*Wc,_=o?(as+os)/2:as,m=o?(as+os)/2:os;let d=kn(n,_*Math.exp(ri*g)),y=kn(n,m*Math.exp(-ri*g));const v=c?d:y;let S=c?y:d;const E=f/90,M=t.attrs,R=$f[t.pos]||$f.CMF,P={},x=(J,tt=1)=>{tt>0&&(P[J]=(P[J]||0)+tt)};let b=0;if(t.pos==="GK"&&f>0){const J=(M.gkr+M.gkc+M.gkp)/3;for(let tt=0;tt<S;tt++)Be(n,Kt((J-74)*.01,0,.22)*E)&&b++}b&&(S-=b,c?y=S:d=S);const C=J=>Array.from({length:J},()=>mn(n,1,90)).sort((tt,xt)=>tt-xt),N=J=>h!=null&&J>h&&J<=u,B=(Up[t.pos]??.05)*Fp(M)*$a(t.cond*10+35,65,.004),T=(Np[t.pos]??.05)*dc(M)/.72,D=[],F=C(v),V=C(S),W=pc(n,t.club,v,"me"),H=pc(n,l,S);F.forEach((J,tt)=>{let xt=W[tt].s,yt=W[tt].a;N(J)&&Be(n,Kt(B,0,.6))?(xt="me",yt==="me"&&(yt=null)):N(J)&&yt&&Be(n,Kt(T,0,.45))&&(yt="me"),D.push({m:J,side:"my",s:xt,a:yt})}),V.forEach((J,tt)=>D.push({m:J,side:"opp",s:H[tt].s,a:H[tt].a})),D.sort((J,tt)=>J.m-tt.m);const Y=D.filter(J=>J.s==="me").length,q=D.filter(J=>J.a==="me").length,rt=v>S,k=D.filter(J=>J.side==="my");if(rt&&k[S]?.s==="me"&&x("winner"),f>0){x("goal",Y),x("assist",q);const J=(_t,bt)=>kn(n,R[_t]*E*bt),tt=J("fwd",1),xt=Kt(.6+(M.spa-70)*.005+(M.lpa-70)*.002,.45,.85),yt=Ns(n,tt,xt);x("fwdOk",yt),x("fwdNg",tt-yt),x("key",Math.max(0,J("key",dc(M))-q));const gt=J("drb",1),It=Ns(n,gt,Kt(.42+(M.drb-70)*.006+(M.acc-70)*.002,.2,.75));x("drbOk",It),x("drbNg",gt-It);const G=t.pos==="GK"?0:J("sht",$a(M.sht,65,.005)),Qt=Ns(n,G,Kt(.33+(M.sht-70)*.004,.15,.55));if(x("onT",Qt+Y),x("offT",G-Qt),x("bigMiss",Ns(n,G,Kt(.13-(M.cmp-65)*.003,.04,.22))),x("tkl",J("tkl",$a((M.tkl+M.def)/2))),x("air",J("air",$a((M.hed+M.jmp)/2))),x("foul",J("foul",1)),Be(n,.11*E)&&x("yellow"),Be(n,.004*E)&&x("red"),S>0&&Be(n,(t.pos==="GK"?.06:["CB","DMF"].includes(t.pos)?.04:.015)*E)&&x("error"),t.pos==="GK"){const _t=(M.gkr+M.gkc+M.gkp)/3,bt=kn(n,2.2*Math.exp(-ri*g)*E);x("save",bt+b),x("bigSave",b+Ns(n,bt,Kt(.1+(_t-70)*.004,.03,.25))),x("conceded",S),x("avoidable",Ns(n,S,Kt(.16-(_t-65)*.004,.04,.3)))}S===0&&f>=60&&(t.pos==="GK"?x("cleanGK"):["CB","SB"].includes(t.pos)&&x("cleanDF")),rt?x("win"):v<S&&x("loss")}const K=Object.entries(P).map(([J,tt])=>({k:J,label:qS[J],n:tt,v:+(XS[J]*tt).toFixed(2)})).sort((J,tt)=>Math.abs(tt.v)-Math.abs(J.v)),Q=f>=15?Math.round(Kt(6+K.reduce((J,tt)=>J+tt.v,0),3,10)*10)/10:null;return{r:e.r,date:e.date,opp:l,home:c,hg:d,ag:y,myG:v,opG:S,role:r,on:h,off:u,min:f,rating:Q,g:Y,a:q,goals:D,breakdown:K,yellow:P.yellow||0,red:P.red||0}}const Io=1,YS=["","絶不調","不調","ふつう","好調","絶好調"],jS={start:"先発",bench:"ベンチ",out:"メンバー外",inj:"けがで欠場",susp:"出場停止"},Ws={j1:"J1",levain:"ルヴァンカップ",emperor:"天皇杯"};function Li(n,t){const e=vS(n.rng),i=t(e);return n.rng=e.state(),i}const rr=Li,_c={hs:{age:18,base:52,name:"高卒"},univ:{age:22,base:60,name:"大卒"}},Gp=10,Vp=4,Hp=3,KS=n=>Gp-(n==="B"?Hp:0),JS=n=>n==="L"?"左足":n==="B"?"両足":"右足";function ZS(n,t=Date.now()>>>0){Zi(null);const e=_c[n.origin]||_c.hs,i=Ap(n.pos,e.base,n.height);for(const[a,o]of Object.entries(n.bonus||{}))i[a]=Kt(i[a]+Kt(o,0,Vp),1,99);const s={last:n.last,first:n.first,back:n.back,pos:n.pos,foot:n.foot,height:n.height,origin:n.origin,age:e.age,look:n.look,attrs:i,ovr:Lo(i,n.pos),ovr0:0,club:null,num:null,trust:30,cond:3,gp:0,gpTotal:0,inj:0,susp:0,suspC:0,yellows:0,awards:[],history:[],skills:[],season:kr(),cup:kr(),career:kr()};s.ovr0=s.ovr;const r={v:Io,rng:t>>>0,year:2026,phase:"offers",round:1,me:s,profile:structuredClone(n),offers:[],pending:[],world:null,fixtures:[],stats:{},log:[],news:[],week:null,createdAt:Date.now()};return r.offers=Li(r,a=>Wp(a,s)),r}const kr=()=>({apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0});function Wp(n,t){const e=[...Bt.clubs].sort((o,c)=>c.strength-o.strength),i=o=>{const{rank:c,slots:l}=Yc(o.id,{...t,club:o.id,trust:30,cond:3},null);return Math.exp(-Math.max(0,c-l)/2.5)},s=[],r=e.slice(7);for(;s.length<2;){const o=go(n,r.filter(c=>!s.includes(c)),i);s.push(o)}const a=Ai(n,e.slice(0,6))[0];return[...s,a].map(o=>Xp(n,o.id,t)).sort((o,c)=>o.strength-c.strength)}const QS=(n,t)=>Xp(null,t,n.me);function Xp(n,t,e){const i=new Set(Je(t).map(a=>a.num)),s=[];for(let a=2;a<=50;a++)!i.has(a)&&!(e.pos!=="GK"&&[1,21,31,41].includes(a))&&s.push(a);const r=s.filter(a=>a<=40).slice(0,8);return{club:t,strength:+Se(t).strength.toFixed(1),nums:r.length?r:s.slice(0,8),outlook:Uo(t,{...e,trust:30,cond:3})}}function Uo(n,t){const{rank:e,slots:i,bench:s}=Yc(n,t,null);return e<i?"start":e<i+s?"bench":e<i+s+2?"squad":"hard"}const tb={start:"先発を争える",bench:"ベンチ入りを狙える",squad:"まずはメンバー入りから",hard:"出場はかなり難しい"},Yf={"4-4-2":{GK:1,CB:2,SB:2,CM:2,AM:0,WG:2,CF:2},"4-2-3-1":{GK:1,CB:2,SB:2,CM:2,AM:1,WG:2,CF:1},"4-3-3":{GK:1,CB:2,SB:2,CM:3,AM:0,WG:2,CF:1},"3-4-2-1":{GK:1,CB:3,SB:2,CM:2,AM:2,WG:0,CF:1}},qp={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},eb={GK:[["GK",0]],CB:[["CB",0]],SB:[["SB",0],["WG",-3]],DMF:[["CM",1.5],["CB",-1.5]],CMF:[["CM",0],["AM",-2]],OMF:[["AM",0],["CM",-2],["WG",-2]],WG:[["WG",0],["AM",-1],["SB",-3]],SS:[["AM",0],["CF",-1]],CF:[["CF",0],["AM",-2]]},nb=(n,t)=>t==="CM"?3:n>=2?2:1;function ib(n,t){const e=Yf[Se(n).formation]||Yf["4-4-2"],i=eb[t].filter(([s])=>e[s]>0).map(([s,r])=>({g:s,pen:r,slots:e[s]}));return i.length?i:[{g:qp[t],pen:0,slots:1}]}const jf=(n,t,e)=>n+.3*(t-50)+(e-3)*1.5;function Yc(n,t,e,i=0){const s=()=>e?dn(e)*1.2:0,r=jf(t.ovr,t.trust,t.cond);let a=null;for(const{g:o,pen:c,slots:l}of ib(n,t.pos)){const h=Je(n).filter(m=>qp[m.pos_detail]===o&&!(e&&e()<.06)).map(m=>jf(m.ovr,35+45*m.share,3)-(m.share>=.55?i:0)+s()),u=r+c+s(),f=h.filter(m=>m>u).length,p=nb(l,o),g=f<l?0:f<l+p?1:2,_={rank:f,slots:l,bench:p,g:o,key:g};(!a||g<a.key||g===a.key&&f-l<a.rank-a.slots)&&(a=_)}return a}function sb(n){if(n.phase!=="trained")return n.week.cur?.role;const t=n.me,e=n.week.cur;return Li(n,i=>{if(t.inj>0){e.role="inj";return}if(e.comp==="j1"&&t.susp>0){e.role="susp",t.susp--;return}if(e.comp!=="j1"&&t.suspC>0){e.role="susp",t.suspC--;return}const s=e.comp==="j1"?0:e.si<=(e.comp==="levain"?2:1)?4:1,{rank:r,slots:a,bench:o,g:c}=Yc(t.club,t,i,s);e.role=r<a?"start":r<a+o?"bench":"out",e.rank=r+1,e.slots=a,e.group=c}),n.phase="announced",e.role==="start"&&!t.career.starts&&Jt(n,"はじめての先発に選ばれました"),e.role}function rb(n,t,e){const i=n.me;i.club=t,i.num=e,i.trust=30,i.contract={years:3,salary:Xc(i.ovr,i.age)},jc(n,[...Bt.clubs].sort((s,r)=>r.strength-s.strength).slice(0,2).map(s=>s.id)),n.offers=[],delete n.profile,Jt(n,`${Se(t).name}に入団しました。背番号は${e}`)}const ab=n=>{const t=Qr(n).getDay();return Qs(n,-((t+6)%7))};function jc(n,t){Li(n,s=>{n.fixtures=VS(Bt.clubs.map(r=>r.id),n.year,s).map(r=>({...r,hg:null,ag:null})),n.cups=HS(s,n.year,t)});const e=[];for(let s=1;s<=38;s++)e.push({comp:"j1",r:s,date:n.fixtures.find(r=>r.r===s).date});for(const s of["levain","emperor"])n.cups[s].stages.forEach((r,a)=>r.dates.forEach((o,c)=>e.push({comp:s,si:a,li:c,date:o})));e.sort((s,r)=>s.date<r.date?-1:s.date>r.date||s.comp==="j1"?1:-1);const i=new Map;for(const s of e){const r=ab(s.date);i.has(r)||i.set(r,{mon:r,items:[]}),i.get(r).items.push(s)}n.weeks=[...i.values()].sort((s,r)=>s.mon<r.mon?-1:1),n.wk=0,n.round=1,n.stats={},n.mstats={},n.mrat=[],n.log=[],Object.assign(n.me,{season:kr(),cup:kr(),yellows:0}),n.phase="week",$p(n)}const ar=n=>n.comp==="j1"?`j1:${n.r}`:`${n.comp}:${n.si}:${n.li}`;function $p(n){const t=n.weeks[n.wk],e=t.items.find(i=>i.comp==="j1");e&&(n.round=e.r),n.week={mon:t.mon,train:null,cur:null,results:[],done:[]}}function Yp(n,t){const e=n.me.club;if(t.comp==="j1"){const a=n.fixtures.find(o=>o.r===t.r&&(o.h===e||o.a===e));return a?{comp:"j1",r:t.r,date:a.date,h:a.h,a:a.a,key:ar(t),role:null}:null}const i=n.cups[t.comp].stages[t.si],s=(i.ties||[]).find(a=>a.a===e||a.b===e);if(!s)return null;const r=s.legs[t.li];return{comp:t.comp,si:t.si,li:t.li,date:r.date,h:r.h,a:r.a,key:ar(t),role:null,stage:i.name,legs:s.legs.length}}const jp=(n,t)=>t.comp==="j1"?n.fixtures.find(e=>e.r===t.r&&e.h===t.h):n.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a).legs[t.li],Kp=(n,t)=>t.comp==="j1"?null:n.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a),Jp=n=>n.comp==="j1"?`J1 第${n.r}節`:`${Ws[n.comp]} ${n.stage}${n.legs>1?`（第${n.li+1}戦）`:""}`,Zp=n=>t=>CS(t,n.me);function Qp(n,t,e,i){const s=n.me.club,r=Zp(n);if(e.comp==="j1"){for(const c of n.fixtures)if(!(c.r!==e.r||c.hg!=null||i&&(c.h===s||c.a===s))){[c.hg,c.ag]=LS(t,r(c.h),r(c.a));for(const[l,h]of[[c.h,c.hg],[c.a,c.ag]])for(const u of pc(t,l,h))ei(n.stats,u.s,0),ei(n.stats,u.a,1),ei(n.mstats,u.s,0),ei(n.mstats,u.a,1)}return}const a=n.cups[e.comp],o=a.stages[e.si];for(const c of o.ties||[]){const l=c.legs[e.li];l.hg==null&&!(i&&(c.a===s||c.b===s))&&WS(t,l,o,r)}if(e.li===o.dates.length-1)for(const c of o.ties||[])Bp(t,c,o,r);zp(t,a)}function ob(n,t){for(const e of n.weeks[n.wk].items){if(n.week.done.includes(ar(e)))continue;const i=Yp(n,e);if(i)return i;Qp(n,t,e,!1),n.week.done.push(ar(e))}return null}function Kc(n){const t=Li(n,e=>ob(n,e));n.week.cur=t,n.phase=t?"trained":"done"}function tm(n){if(!n.week)return`${n.year}-07-20`;const t=n.week.cur;return n.phase==="week"?Qs(n.week.mon,1):n.phase==="trained"&&t?Qs(t.date,Qr(t.date).getDay()===3?0:-1):(n.phase==="announced"||n.phase==="played")&&t?t.date:Qs(n.week.mon,6)}const xo={shoot:{name:"シュート練習",keys:["sht","cmp","pow"]},pass:{name:"パス回し",keys:["spa","ctl","off"]},trap:{name:"トラップ",keys:["ctl","drb","cmp"]},duel:{name:"1対1",keys:["drb","acc","tkl"]},defense:{name:"守備の確認",keys:["def","tkl","hed"]},physical:{name:"フィジカル",keys:["spd","sta","phy"]},gk:{name:"セービング",keys:["gkr","gkc","gkp"]},pk:{name:"PK ストップ",keys:["gkr","gkc","gkp"]}},em=["gk","pk","pass","physical"],lb=n=>Object.keys(xo).filter(t=>n==="GK"?em.includes(t):!["gk","pk"].includes(t));function cb(n,t,e=null){if(n.phase!=="week")return n.week.train;const i=n.me;let s;if(i.inj>0)s={menu:"rehab",name:"リハビリ",score:null,gp:2,trust:0,cond:0};else{const r=xo[t]||xo.pass;s=Li(n,a=>{const o=r.keys.reduce((g,_)=>g+i.attrs[_],0)/r.keys.length,c=Math.round(Kt(50+(o-i.ovr)*1.2+(i.cond-3)*6+dn(a)*14,5,100)),l=Number.isFinite(e?.score)?Math.round(Kt(e.score,0,100)):c,h=Math.round((6+6*l/100)*Rp(i.age)),u=Kt(Math.round((l-40)/15),-2,4);let f=0;l>=75&&Be(a,.5)?f=1:l<30&&Be(a,.4)&&(f=-1);const p=Be(a,.003)?On(a,[1,1,2]):0;return{menu:t,name:r.name,score:l,gp:h,trust:u,cond:f,inj:p,...e?{played:!0,summary:e.summary||"",stats:e.stats||{}}:{}}}),s.inj&&(i.inj=s.inj,Jt(n,`練習中にけが。全治${s.inj}週間`))}return i.gp+=s.gp,i.gpTotal+=s.gp,i.trust=Kt(i.trust+s.trust,0,100),i.cond=Kt(i.cond+s.cond,1,5),n.week.train=s,Kc(n),s}function hb(n,t=null){if(n.phase!=="announced")return n.week.results[n.week.results.length-1];const e=n.me,i=n.week.cur,s=n.weeks[n.wk].items.find(l=>ar(l)===i.key),r=Li(n,l=>{Qp(n,l,s,!0);const h=jp(n,i),u=Zp(n),f=h.h===e.club?h.a:h.h,p=i.comp==="j1"?null:n.cups[i.comp].stages[i.si],g=t&&!t.noEntry?{...t,r:i.r??0,date:i.date}:$S(l,{me:e,fx:{r:i.r??0,date:i.date,h:h.h,a:h.a},myStr:u(e.club),oppStr:$r(f)?u(f):Se(f).strength,role:["inj","susp"].includes(i.role)||t?.noEntry?"out":i.role,trust:e.trust,neutral:!!p?.final});if(g.role=i.role,g.comp=i.comp,g.label=Jp(i),g.r=i.r??null,g.stage=i.stage??null,g.li=i.li??0,g.hid=h.h,g.aid=h.a,h.hg=g.hg,h.ag=g.ag,i.comp==="j1")for(const _ of g.goals)ei(n.stats,_.s,0),ei(n.stats,_.a,1),ei(n.mstats,_.s,0),ei(n.mstats,_.a,1);else{if(s.li===p.dates.length-1)for(const m of p.ties)Bp(l,m,p,u);zp(l,n.cups[i.comp]);const _=Kp(n,i);_.w&&(g.tie={w:_.w,et:_.et||null,pk:_.pk||null,won:_.w===e.club,final:!!p.final})}return g.min>0&&Be(l,(.014+(e.cond<=2?.008:0))*g.min/90)&&(g.inj=On(l,[1,1,2,2,3,4,6])),g});n.week.done.push(i.key);const a=[i.comp==="j1"?e.season:e.cup,e.career];if(r.min>0)for(const l of a)l.apps++,l.min+=r.min,l.g+=r.g,l.a+=r.a,l.yellow+=r.yellow,r.role==="start"&&l.starts++,r.rating!=null&&(l.rsum+=r.rating,l.rn++);i.comp==="j1"&&(ei(n.mstats,"me",0,0),r.rating!=null&&n.mrat.push(r.rating));let o=0,c=0;return r.rating!=null?(o=Kt(Math.round((r.rating-6)*7),-5,7)+(r.role==="start"&&r.rating>=7?1:0),c=Math.round(r.min/90*Math.max(2,6+(r.rating-6)*6)*Rp(e.age))):r.min>0&&(c=1),r.red&&(o-=3,i.comp==="j1"?e.susp+=1:e.suspC+=1,Jt(n,`${r.label}で退場。次の${i.comp==="j1"?"J1":"カップ戦"}は出場停止`)),r.yellow&&i.comp==="j1"&&(e.yellows+=r.yellow,e.yellows%4===0&&(e.susp+=1,Jt(n,`警告が${e.yellows}枚になり、次のJ1は出場停止`))),r.inj&&(e.inj=r.inj,Jt(n,`${r.label}でけが。全治${r.inj}週間`)),e.trust=Kt(e.trust+o,0,100),e.gp+=c,e.gpTotal+=c,Li(n,l=>{const h=l();e.cond=Kt(e.cond+(h<.22?-1:h>.8?1:0)-(r.min>=85&&Be(l,.2)?1:0),1,5)}),r.dTrust=o,r.gp=c,r.year=n.year,r.skills=Lp(n,Jt).map(l=>l.name),n.week.results.push(r),n.log.push(r),n.phase="played",r.g>0&&e.career.g===r.g&&Jt(n,`プロ初ゴール！ ${Se(r.opp).short}戦`),r.rating!=null&&r.rating>=8&&Jt(n,`${Se(r.opp).short}戦で評価点 ${r.rating.toFixed(1)}。チームの勝利に大きく貢献`),r.tie&&Jt(n,r.tie.won?r.tie.final?`${Ws[i.comp]}で優勝！`:`${Ws[i.comp]}、${i.stage}を勝ち抜けました`:`${Ws[i.comp]}は${i.stage}で敗退しました`),r.tie?.final&&r.tie.won&&e.awards.push({year:n.year,name:`${Ws[i.comp]}優勝`,title:!0}),r}function ub(n){n.phase==="played"&&Kc(n)}function fb(n){if(n.phase==="played"&&Kc(n),n.phase!=="done")return;const t=n.me,e=n.week.mon;if(t.inj>0&&(t.inj--,t.trust=Kt(t.trust-1,0,100),t.inj||Jt(n,"けがが治りました。練習に戻ります")),n.wk++,n.wk>=n.weeks.length){Kf(n,e),n.phase="seasonEnd",db(n);return}if($p(n),n.phase="week",n.week.mon.slice(0,7)!==e.slice(0,7)&&Kf(n,e),n.pending=(n.pending||[]).filter(i=>i.until==null||i.until>n.wk),n.weeks[n.wk].items.some(i=>i.comp==="j1"&&i.r===20)){const i=n.pending.length;US(n),n.pending.slice(i).forEach(s=>{s.until=n.wk+4})}n.round===20&&n.weeks[n.wk].items.some(i=>i.comp==="j1"&&i.r===20)&&Jt(n,"ウインターブレークが明けました。J1の後半戦がはじまります")}function Kf(n,t){const e=n.mstats;n.mstats={};const i=n.mrat;n.mrat=[];const s=+t.slice(5,7),r=Object.entries(e).filter(([l])=>l!=="me").map(([l,h])=>({id:l,sc:h[0]+.6*h[1]}));if(!r.length)return;const a=e.me,o=i.length?i.reduce((l,h)=>l+h,0)/i.length:0;i.length>=3&&r.push({id:"me",sc:(a?.[0]||0)+.6*(a?.[1]||0)+(o-6.6)*3}),r.sort((l,h)=>h.sc-l.sc);const c=r[0];if(c.id==="me")n.me.awards.push({year:n.year,name:`月間MVP（${s}月）`}),Jt(n,`${s}月の月間MVPに選ばれました！`);else{const l=Zs(c.id);l&&Jt(n,`${s}月の月間MVPは ${l.name}（${Se(l.club).short}）`)}}function db(n){const t=Po(n.fixtures),e=t.find(s=>s.id===n.me.club);n.pending=[],Jt(n,`シーズン終了。${Se(n.me.club).short}は ${e.rank}位（勝点${e.pts}）。優勝は${Se(t[0].id).short}`);const i=n.lastAwards=DS(n);for(const s of i.mine)Jt(n,`表彰：${s}`)}const pb=n=>{n.phase==="seasonEnd"&&NS(n)},mb=(n,t,e)=>FS(n,t,e),gb=n=>OS(n),_b=n=>kp(n),vb=n=>Op(n);function xb(n){return n.me.wantMove?!1:(n.me.wantMove=!0,n.me.trust=Kt(n.me.trust-10,0,100),Jt(n,"移籍希望を出しました。次の移籍の窓でオファーが増えます"),!0)}const nm=31,im=["spd","acc","sta","jmp"],sm=(n,t)=>n.age>=nm&&im.includes(t);function yb(n,t){const e=n.me,i=e.attrs[t];if(i==null||i>=99||sm(e,t))return!1;const s=wS(t,i,e.pos);return e.gp<s?!1:(e.gp-=s,e.attrs[t]=i+1,e.ovr=Lo(e.attrs,e.pos),Lp(n,Jt),!0)}const Yr=n=>n.rn?n.rsum/n.rn:null,Mb=n=>Po(n.fixtures),Sb=(n,t=0,e=20)=>mc(n.stats,t,e),rm=n=>`${n.last} ${n.first}`;function Jt(n,t){n.news.unshift({date:tm(n),text:t}),n.news.length=Math.min(n.news.length,80)}const bb=n=>Tp(n),wb=(n,t)=>n.fixtures.find(e=>e.r===t&&(e.h===n.me.club||e.a===n.me.club)),Eb=(n,t)=>n.fixtures.filter(e=>e.r===t);function Tb(n){if(n.week?.cur&&n.phase!=="played")return n.week.cur;for(const t of n.weeks?.[n.wk]?.items||[]){if(n.week.done.includes(ar(t)))continue;const e=Yp(n,t);if(e)return e}return null}const Ab=n=>n.week?.results?.[n.week.results.length-1]||null;function Rb(n,t){return t.comp==="j1"?n.fixtures.filter(s=>s.r===t.r&&s.h!==t.hid&&s.a!==t.hid):(n.cups[t.comp].stages.find(s=>s.name===t.stage)?.ties||[]).filter(s=>s.a!==n.me.club&&s.b!==n.me.club).map(s=>s.legs[t.li])}const Sw=Object.freeze(Object.defineProperty({__proto__:null,AGE_LOCK:nm,BOTH_COST:Hp,COMP:Ws,COND:YS,FREE_MAX:Vp,FREE_POINTS:Gp,GK_TRAINING:em,LOCKED:im,ORIGIN:_c,OUTLOOK:tb,ROLE:jS,TRAINING:xo,VERSION:Io,announce:sb,avgRating:Yr,decide:mb,footName:JS,freePoints:KS,fullName:rm,grow:yb,join:rb,lastResult:Ab,leagueFixture:wb,legend:vb,lineName:bb,locked:sm,makeOffers:Wp,matchFx:jp,matchLabel:Jp,matchTie:Kp,newCareer:ZS,news:Jt,next:ub,nextWeek:fb,offerAt:QS,offseason:pb,othersOf:Rb,outlook:Uo,playRound:hb,requestMove:xb,retire:_b,roundFixtures:Eb,scorers:Sb,setupSeason:jc,startSeason:gb,table:Mb,today:tm,train:cb,trainingFor:lb,upcoming:Tb,withRngPublic:rr},Symbol.toStringTag,{value:"Module"})),Cb="legend-road",vc="saves",Jc="legend-road.save.",am=[1,2,3];let Ar=null;function Lb(){return Ar||(Ar=new Promise((n,t)=>{if(typeof indexedDB>"u")return t(new Error("no indexedDB"));const e=indexedDB.open(Cb,1);e.onupgradeneeded=()=>e.result.createObjectStore(vc),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}).catch(n=>{throw Ar=null,n}),Ar)}async function Zc(n,t){const e=await Lb();return new Promise((i,s)=>{const r=e.transaction(vc,n),a=r.objectStore(vc),o=t(a);r.oncomplete=()=>i(o?.result),r.onerror=()=>s(r.error)})}const Qc=new Map;async function om(n,t){try{await Zc("readwrite",e=>e.put(t,n));return}catch{}try{localStorage.setItem(Jc+n,JSON.stringify(t));return}catch{}Qc.set(n,t)}async function th(n){try{return await Zc("readonly",t=>t.get(n))??null}catch{}try{const t=localStorage.getItem(Jc+n);if(t)return JSON.parse(t)}catch{}return Qc.get(n)??null}async function Pb(n){try{await Zc("readwrite",t=>t.delete(n))}catch{}try{localStorage.removeItem(Jc+n)}catch{}Qc.delete(n)}function lm(n){const t=n.me;return{name:`${t.last} ${t.first}`,club:t.club,pos:t.pos,ovr:t.ovr,age:t.age,year:n.year,round:n.round,phase:n.phase}}async function cm(n,t){await om(n,{v:Io,at:Date.now(),summary:lm(t),state:t})}async function hm(n){const t=await th(n);return t?fm(t.state):null}async function Db(n){await Pb(n)}async function eh(){return Promise.all(am.map(async n=>{const t=await th(n);return t?{slot:n,at:t.at,...t.summary}:{slot:n,empty:!0}}))}async function um(){return(await eh()).filter(t=>!t.empty).sort((t,e)=>e.at-t.at)[0]||null}function fm(n){if(!n||typeof n!="object"||!n.me)throw new Error("セーブデータの形がちがいます");const t=n.me;return t.awards||=[],t.history||=[],t.skills||=[],t.cup||={apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0},t.contract||={years:3,salary:500},n.pending||=[],n.world||=null,n}async function Ib(n){const t=await dm();t.unshift(n),await om("hall",t.slice(0,50))}async function dm(){return await th("hall")||[]}function pm(n){return JSON.stringify({app:"legend-road",v:Io,at:new Date().toISOString(),state:n})}function mm(n){const t=new Date,e=`legend-road_${n.me.last}_${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}.json`,i=URL.createObjectURL(new Blob([pm(n)],{type:"application/json"})),s=document.createElement("a");return s.href=i,s.download=e,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e3),e}async function gm(n){const t=JSON.parse(await n.text());if(t.app!=="legend-road"||!t.state)throw new Error("LEGEND ROAD のセーブファイルではありません");return fm(t.state)}const bw=Object.freeze(Object.defineProperty({__proto__:null,SLOTS:am,addHall:Ib,deleteSlot:Db,exportFile:mm,exportText:pm,importFile:gm,latestSlot:um,listHall:dm,listSlots:eh,loadSlot:hm,saveSlot:cm,summary:lm},Symbol.toStringTag,{value:"Module"})),Ub=n=>Ep(xp).find(t=>t.id===n)?.short??"",Nb=n=>{const t=new Date(n);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`},zl=n=>`${n%100}/${(n+1)%100}`,Fb=n=>n.phase==="offers"?"入団先を選ぶところ":n.phase==="seasonEnd"?`${zl(n.year)}シーズン終了`:n.phase==="offseason"?`${zl(n.year)}シーズンの前`:n.phase==="retired"?"引退":`${zl(n.year)}シーズン・第${n.round}節`;function nh(n){return new Promise(async t=>{let e=!1;const i=l=>{e||(e=!0,c(),t(l))},s=await eh(),r=Yt("<div></div>"),a={new:"新しい選手を作る枠を選んでください。",load:"続きから遊ぶ枠を選んでください。",export:"書き出す枠を選んでください。<wbr>ファイルは、ほかの端末の「続きから」→「ファイルから読みこむ」で使えます。"}[n];r.append(Yt(`<p class="muted" style="font-size:13px;line-height:1.6;margin:0 0 12px;word-break:keep-all">${a}</p>`));const o=Yt('<div class="slots"></div>');r.append(o);for(const l of s){const h=Yt(l.empty?`<button class="slot empty" ${n!=="new"?"disabled":""}><div><p class="t">空き</p><p class="s">セーブデータなし</p></div><p class="n">枠 ${l.slot}</p></button>`:`<button class="slot"><div><p class="t">${l.name}</p><p class="s">${Ub(l.club)||"クラブ未定"}・${l.pos}・総合${l.ovr}・${Fb(l)}<br>${Nb(l.at)} にセーブ</p></div><p class="n">枠 ${l.slot}</p></button>`);h.addEventListener("click",async()=>{if(n==="export"){const u=await hm(l.slot);u&&vn(`${mm(u)} を保存しました`);return}n==="new"&&!l.empty&&!await mo("上書きの確認",`枠 ${l.slot} の「${l.name}」のデータは消えます。<wbr>新しい選手を作りますか？`,"上書きする",!0)||i(l.slot)}),o.append(h)}if(n==="load"){const l=Yt('<input type="file" accept="application/json,.json" hidden>'),h=Yt('<button class="btn small" style="margin-top:14px;width:100%">ファイルから読みこむ</button>');h.addEventListener("click",()=>l.click()),l.addEventListener("change",async()=>{const u=l.files[0];if(u)try{const f=await gm(u),p=s.find(g=>g.empty)||s.slice().sort((g,_)=>g.at-_.at)[0];if(!p.empty&&!await mo("上書きの確認",`空いている枠がないので、いちばん古い枠 ${p.slot}（${p.name}）に上書きします。<wbr>よろしいですか？`,"上書きする",!0))return;await cm(p.slot,f),vn(`枠 ${p.slot} に読みこみました`),i(p.slot)}catch(f){vn(f.message||"読みこめませんでした")}}),r.append(h,l)}const c=ur({new:"新しく始める",load:"続きから",export:"セーブの書き出し"}[n],r,()=>{e||(e=!0,t(null))})})}const Ob=Object.freeze(Object.defineProperty({__proto__:null,pickSlot:nh},Symbol.toStringTag,{value:"Module"}));Nm();const ye=new d1(document.getElementById("stage"));ye.sheets=is;const ta=()=>ye.level==="low"?"low":"high";rS(n=>{if(document.querySelector(".update"))return;const t=Yt('<div class="update" role="status"><p>新しい版があります</p><button class="btn small primary">更新する</button></div>');t.querySelector("button").addEventListener("click",()=>{t.remove(),vn("更新しています…"),n()}),document.body.append(t)});let Xs=null;function li(){Qe.quiet(),ye.paused=!1,Xs=J1(ta()),ye.show(Xs.scene,Xs.camera,Xs.update),hS({onCameraTest:bm,onPlay:ah,onTutorial:Wb,onNew:kb,onContinue:Bb,latest:um().catch(()=>null)})}let je=null;const _m=async()=>{if(!je){const n=setTimeout(()=>vn("読み込み中…"),300);je=await Dt(()=>import("./career-DbSk8LfO.js"),__vite__mapDeps([2,3]),import.meta.url),clearTimeout(n)}return je};async function kb(){const n=await nh("new");n&&(await _m(),vm(n))}function vm(n,t){ye.paused=!1,Dt(async()=>{const{showCreate:e}=await import("./create-Ct59gH93.js");return{showCreate:e}},[],import.meta.url).then(({showCreate:e})=>e({scene:Xs,draft:t,onBack:()=>{Xs.view("title"),li()},onDone:async i=>{je.session.start(je.C.newCareer(i),n),xm(i)}}))}function xm(n){ye.paused=!0,Dt(async()=>{const{showOffers:t}=await import("./offers-CB4veLkI.js");return{showOffers:t}},__vite__mapDeps([4,5]),import.meta.url).then(({showOffers:t})=>t({state:je.session.state,onJoin:(e,i)=>{je.session.act(s=>je.C.join(s,e,i)),je.session.save(),ym()},onBack:()=>{const e=je.session.slot;vm(e,n||je.session.state.profile)}}))}async function Bb(){const n=await nh("load");if(n){await _m();try{await je.session.load(n)}catch{vn("セーブデータを読めませんでした");return}je.session.state&&(je.session.state.phase==="offers"?xm():ym())}}function ym(){Qe.quiet(),ye.paused=!0,Dt(async()=>{const{showCareer:n}=await import("./career-DgIPl3Mr.js");return{showCareer:n}},__vite__mapDeps([6,2,3,7,5,8,9,10,11,12,1,13,14]),import.meta.url).then(({showCareer:n})=>n({onTitle:li,onPractice:zb,onPlayMatch:Xb}))}async function zb(n,t){const[e,{clubKit:i},{club:s}]=await Promise.all([Dt(()=>import("./practice-BpvxzzxU.js"),__vite__mapDeps([8,9,10,11,12,1,13,14]),import.meta.url),Dt(()=>import("./kits-DHljjCB4.js"),[],import.meta.url),Dt(()=>Promise.resolve().then(()=>Ip),void 0,import.meta.url)]),r=t.me,a=r.club?s(r.club):null;return Mm(e,n,{me:{pos:r.pos,foot:r.foot==="L"?"L":"R",attrs:{...r.attrs},ovr:r.ovr,cond:r.cond,age:r.age,look:r.look,num:r.num,name:[r.last,r.first].filter(Boolean).join(" ")},kit:{field:i(a?{club:a.id,colors:a.colors}:["#c8ff2e","#0a1406"],!1),gk:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1}},seed:(t.rng^(t.wk||0)*7919)>>>0,audio:Qe})}async function Mm(n,t,e){const i=document.getElementById("ui"),s=Yt('<div class="practice-root"></div>');i.classList.add("practicing"),i.append(s);const r=ye.paused;ye.paused=!1;let a=null;try{a=await n.runPractice(t,{...e,stage:ye,root:s,quality:ta()})}catch(o){console.error(o),vn("練習を始められませんでした")}return s.remove(),i.classList.remove("practicing"),ye.paused=r,Qe.quiet(),a}async function Gb(n,t){const[e,{kitFor:i}]=await Promise.all([Dt(()=>import("./practice-BpvxzzxU.js"),__vite__mapDeps([8,9,10,11,12,1,13,14]),import.meta.url),Dt(()=>import("./kits-DHljjCB4.js"),[],import.meta.url)]),s={};for(const o of["spd","acc","sta","phy","jmp","drb","ctl","spa","lpa","sht","pow","hed","crv","def","tkl","off","cmp","gkr","gkc","gko","gkp","gkk"])s[o]=65;const r={pos:n==="gk"?"GK":"CF",foot:"R",attrs:s,ovr:65,cond:3,age:20,look:null,num:n==="gk"?1:9,name:"テスト 選手",...t||{}},a=await Mm(e,n,{me:r,kit:{field:i(["#c8102e","#1a1a1e"],!1),gk:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1}},seed:12345,audio:Qe});return window.__practiceResult=a,li(),a}const Vb={sun:"晴れ",cloud:"くもり",rain:"雨",snow:"雪"};function Sm(n,t){if(n)return{weather:n.weather||"sun",night:n.night!==!1};if(t)return{weather:"sun",night:!0};const e=Math.random();return{weather:e<.5?"sun":e<.8?"cloud":"rain",night:Math.random()<.5}}const Hb=n=>`${Vb[n.weather]||"晴れ"}${n.night?"・ナイター":""}`;async function bm(){const[{matchScene:n,teamKits:t},{showWatch:e},{exhibition:i},s,r,a,{setEar:o}]=await Promise.all([Dt(()=>import("./matchview-DVJ8U2Cf.js"),__vite__mapDeps([15,16,11,17,9,13,18]),import.meta.url),Dt(()=>import("./watch-04m62k_P.js"),__vite__mapDeps([19,20,9]),import.meta.url),Dt(()=>import("./setup-CnoYwFNr.js"),__vite__mapDeps([21,18,9]),import.meta.url),Dt(()=>Promise.resolve().then(()=>Gc),void 0,import.meta.url),Dt(()=>import("./players-7KYzHFNo.js"),[],import.meta.url),Dt(()=>Promise.resolve().then(()=>Vc),void 0,import.meta.url),Dt(()=>import("./msound-D5P0T6ni.js"),__vite__mapDeps([20,9]),import.meta.url)]),c=a.editClubs(s.default),l=a.editPlayers(r.default),h=()=>{const u=c.map(S=>S.id),f=window.__watchTeams,p=f?.[0]??u[Math.floor(Math.random()*u.length)];let g=f?.[1]??p;for(;g===p;)g=u[Math.floor(Math.random()*u.length)];const _=i(c,l,p,g,{halfMin:jt.get("matchMin"),seed:window.__watchSeed});Object.assign(_,Sm(window.__watchWx,window.__watchSeed!=null));const m=S=>l.find(E=>E.id===S)?.name??"";let d=null;const y=t(_.teams[0],_.teams[1]);_.teams.forEach((S,E)=>{S.kit=y[E]});const v=e({teams:_.teams,name:m,onBack:li,onAgain:h,onSpeed:S=>d.setSpeed(S),onView:S=>d.setView(S)});d=n(ta(),_,v),o(d.camera),ye.paused=!1,ye.show(d.scene,d.camera,d.update),window.__watch=d};h()}async function ih({cfg:n,meInfo:t,name:e,ends:i,tag:s,wx:r,onBack:a,onAgain:o,onEnd:c,quit:l="タイトルに戻る",mode:h,tut:u=!1}){const[{matchScene:f,teamKits:p},{showPlay:g},{createControls:_},{makeOverlay:m},{toScreen:d},y,{setEar:v}]=await Promise.all([Dt(()=>import("./matchview-DVJ8U2Cf.js"),__vite__mapDeps([15,16,11,17,9,13,18]),import.meta.url),Dt(()=>import("./play-B8l6MRWC.js"),__vite__mapDeps([22,20,9]),import.meta.url),Dt(()=>import("./controls-BTNP6P9K.js"),__vite__mapDeps([23,12,9,10,17,13,18]),import.meta.url),Dt(()=>import("./overlay-ZAJOg2SQ.js"),__vite__mapDeps([24,9]),import.meta.url),Dt(()=>import("./ground-DQo9FzeP.js"),[],import.meta.url),Dt(()=>import("./engine-DYoAtSaP.js"),__vite__mapDeps([17,9,13,18]),import.meta.url),Dt(()=>import("./msound-D5P0T6ni.js"),__vite__mapDeps([20,9]),import.meta.url)]),S=p(n.teams[0],n.teams[1]);n.teams.forEach((D,F)=>{D.kit=S[F]}),n.difficulty??=jt.get("difficulty");const E=h||(jt.get("control")==="easy"?"easy":"standard"),M=n.teams[0].xi.some(D=>D.p.id===n.me&&D.role.g==="GK")||t.pos==="GK",R=()=>{if(is.open>0||T.paused)return;const D=Yt(`<div class="pmenu"><button class="btn primary" data-k="go">続ける</button><button class="btn" data-k="man">操作方法を見る</button><button class="btn" data-k="quit">${l}</button></div>`);let F=null;D.querySelectorAll("[data-k]").forEach(W=>W.addEventListener("click",()=>{F=W.dataset.k,V()}));const V=ur(u?"チュートリアル":"メニュー",D,()=>{F==="man"&&Dt(()=>import("./manual-WEAubX5B.js"),__vite__mapDeps([0,1]),import.meta.url).then(W=>W.openManual({tab:M?"gk":E})),F==="quit"&&a?.()})},P=g({teams:n.teams,me:t,name:e,onBack:a,onMenu:R,onAgain:o,ends:i,tag:s,wx:r,easy:E==="easy"&&!M,gk:M,tut:u}),x=f(ta(),n,P.hooks),b=m(x.scene);v(x.camera);const C=_(P.pad,x,b,{mode:E,act:P.act,slow:P.slow,stick:P.stick,duel:P.duel,duelHit:P.duelHit,duelResult:P.duelResult,duelNext:P.duelNext,setpiece:P.setpiece,stickCenter:P.stickCenter,gk:P.gk});if(P.onFF=D=>x.setSpeed(D),x.M.me&&!x.M.me.on){for(;!x.M.me.on&&x.M.phase!=="end";)y.step(x.M,1/30);x.skipEvents()}let N=!1,B=!0;const T={s:x,ctl:C,ov:b,P,E:y,paused:!1,onFrame:null,finish(){for(x.M.drill=null;x.M.phase!=="end";)y.humanInput(x.M,{stick:null}),y.step(x.M,1/30);return y.summary(x.M)},stop(){B=!1,C.destroy()}};return ye.paused=!1,ye.show(x.scene,x.camera,D=>{if(!B||is.open>0||T.paused)return;const F=C.frame(D);x.setSlow(F),x.update(D),T.onFrame?.(D,F);const V=x.ball.position;if(P.ball(d(x.camera,P.pad,V.x,V.y,V.z)),x.M.phase==="end"&&!N){N=!0;const W=y.summary(x.M);P.result(W,x.M.me),c?.(W)}}),window.__play=T,T}const sh=n=>n?"gk":jt.get("control")==="easy"?"easy":"standard";async function rh(n,{next:t}={}){const[{exhibition:e},i,s,r,a]=await Promise.all([Dt(()=>import("./setup-CnoYwFNr.js"),__vite__mapDeps([21,18,9]),import.meta.url),Dt(()=>Promise.resolve().then(()=>Gc),void 0,import.meta.url),Dt(()=>import("./players-7KYzHFNo.js"),[],import.meta.url),Dt(()=>Promise.resolve().then(()=>Vc),void 0,import.meta.url),Dt(()=>import("./tutorial-hUzBqFXr.js"),__vite__mapDeps([25,1,17,9,13,18]),import.meta.url)]),o=r.editClubs(i.default),c=r.editPlayers(s.default),l=o.map(d=>d.id),h=l[Math.floor(Math.random()*l.length)];let u=h;for(;u===h;)u=l[Math.floor(Math.random()*l.length)];const f=e(o,c,h,u,{halfMin:4,seed:4242});Object.assign(f,{weather:"sun",night:!1,difficulty:"normal"});const p=f.teams[0].xi,g=n==="gk"?p.find(d=>d.role.g==="GK"):p.find(d=>d.role.g==="CF")||p.find(d=>d.role.g==="AM")||p[10];f.me=g.p.id,f.meSet="all";const _=jt.get("tutorial")||{};jt.set("tutorial",{..._,[n]:!0});const m=d=>c.find(y=>y.id===d)?.name??"";return new Promise(d=>{let y=null,v=!1;const S=E=>{v||(v=!0,y?.stop(),Qe.quiet(),d(E))};ih({cfg:f,name:m,meInfo:{name:g.p.name,num:g.p.num,pos:g.p.pos_detail||g.p.pos},mode:n==="easy"?"easy":"standard",tut:!0,quit:"チュートリアルをやめる",onBack:()=>y?.quitTutorial?.()}).then(E=>{y=E,a.runTutorial(y,n,{next:t,onDone:S})})})}async function wm(n){if((jt.get("tutorial")||{})[n]||navigator.webdriver&&!window.__tutorialTest)return;const t=jt.get("tutorial")||{};jt.set("tutorial",{...t,[n]:!0}),await mo("はじめての試合",`まずは 操作の<b>チュートリアル</b>を<wbr>やってみますか？（約${n==="gk"?1:2}分）<br><small style="color:var(--sub)">あとからでも、<wbr>タイトルの「試合をする」で できます。<wbr>操作方法は 試合の右上のメニューで いつでも見られます</small>`,"やってみる",!1,"とばす")&&await rh(n,{next:"試合をはじめる"})}async function Wb(n){await rh(sh(n==="GK"),{next:"試合をはじめる"})==="next"?ah(n,{skipFirst:!0}):li()}async function ah(n,{skipFirst:t=!1}={}){n=window.__playPos??(n==="GK"?"GK":"CF"),t||await wm(sh(n==="GK"));const[{exhibition:e},i,s,r]=await Promise.all([Dt(()=>import("./setup-CnoYwFNr.js"),__vite__mapDeps([21,18,9]),import.meta.url),Dt(()=>Promise.resolve().then(()=>Gc),void 0,import.meta.url),Dt(()=>import("./players-7KYzHFNo.js"),[],import.meta.url),Dt(()=>Promise.resolve().then(()=>Vc),void 0,import.meta.url)]),a=r.editClubs(i.default),o=r.editPlayers(s.default);let c=null;const l=async()=>{c?.stop();const h=a.map(v=>v.id),u=window.__playTeams,f=u?.[0]??h[Math.floor(Math.random()*h.length)];let p=u?.[1]??f;for(;p===f;)p=h[Math.floor(Math.random()*h.length)];const g=e(a,o,f,p,{halfMin:jt.get("matchMin"),seed:window.__playSeed}),_=Sm(window.__playWx,window.__playSeed!=null);Object.assign(g,_);const m=g.teams[0].xi,d=n==="GK"?m.find(v=>v.role.g==="GK"):m.find(v=>v.role.g==="CF")||m.find(v=>v.role.g==="AM")||m[10];g.me=d.p.id,g.meSet="all";const y=v=>o.find(S=>S.id===v)?.name??"";c=await ih({cfg:g,meInfo:{name:d.p.name,num:d.p.num,pos:d.p.pos_detail||d.p.pos},name:y,wx:Hb(_),onBack:()=>{c?.stop(),li()},onAgain:l})};l()}async function Xb(n){const[t,{player:e,club:i},{ask:s}]=await Promise.all([Dt(()=>import("./live-Br3JL6qA.js"),__vite__mapDeps([26,18,9,21,7]),import.meta.url),Dt(()=>Promise.resolve().then(()=>Ip),void 0,import.meta.url),Dt(()=>Promise.resolve().then(()=>tS),void 0,import.meta.url)]),r=t.liveSetup(n,{halfMin:jt.get("matchMin")});if(!r)return null;if(!r.cfg)return{noEntry:!0};const{cfg:a,info:o}=r,c=n.me,l=[c.last,c.first].filter(Boolean).join(" "),h=new Map;for(const g of a.teams)for(const _ of[...g.xi.map(m=>m.p),...g.bench])h.set(_.id,_.name);const u=g=>g==="me"?l:e(g)?.name??h.get(g)??"",f=n.week.cur,p=f.comp==="j1"?`J1 第${f.r}節`:`${{levain:"ルヴァンカップ",emperor:"天皇杯"}[f.comp]} ${f.stage||""}`;return await wm(sh(c.pos==="GK")),new Promise(g=>{let _=null,m=!1;const d=y=>{m||(m=!0,_?.stop(),Qe.quiet(),ye.paused=!0,g(t.liveResult(n,y,o)))};ih({cfg:a,name:u,meInfo:{name:l,num:c.num,pos:c.pos},tag:`${p}・${o.home?"ホーム":"アウェイ"}${o.subAt?`・${o.subAt}分から出場`:""}`,wx:o.wx,ends:[{label:"試合結果へ",primary:!0,on:()=>d(_.finish())}],quit:"試合をやめる",onBack:async()=>{await s("試合をやめますか？","残りの時間は自動で進めて、<wbr>結果を決めます。","試合をやめる",!1,"続ける")&&d(_.finish())}}).then(y=>{_=y})})}function qb(){let n=null;const t=()=>{const i=Z1(ta(),r=>n?.minimap(r),r=>n?.event(r));let s=0;return ye.show(i.scene,i.camera,(r,a)=>{i.update(r,a),s+=r,s>.5&&(s=0,n?.fps(ye.fps,ye.level))}),i};let e=null;n=fS({onBack:li,onRestart:()=>e.reset()}),e=t()}const Em=Yt('<p class="boot" role="status">読み込み中…</p>');document.getElementById("ui").append(Em);Promise.race([fp().catch(n=>console.warn("選手のモデルを読めなかった",n)),new Promise(n=>setTimeout(n,8e3))]).then(()=>{Em.remove(),li()});window.__LR={stage:ye,goTitle:li,goCameraTest:qb,goWatch:bm,goPlay:ah,goPractice:Gb,goTutorial:rh,audio:Qe,career:()=>je,spec:{SKELETON:fo,PALETTE:Ro,SHIRT_Y:ns,HEAD_Y:Zn},types(){return w1.map(n=>({id:n.id,name:n.name,look:n.look}))},looks(n,t=7){let e=t>>>0;const i=()=>(e=e*1664525+1013904223>>>0)/4294967296;return Array.from({length:n},()=>np(i))},lab(){const n=Q1();return document.getElementById("ui").innerHTML="",ye.paused=!0,ye.show(n.scene,n.camera,n.update),window.__lab=n}};export{Ce as $,Zs as A,Hp as B,YS as C,Bt as D,ff as E,sc as F,mo as G,El as H,Tb as I,yS as J,Jp as K,jS as L,hb as M,sb as N,_c as O,pw as P,cb as Q,Ja as R,Ds as S,lb as T,xo as U,Rb as V,Ws as W,Mw as X,mb as Y,Ib as Z,Dt as _,po as a,Fs as a$,Qs as a0,sm as a1,wS as a2,MS as a3,dw as a4,nm as a5,yb as a6,_w as a7,TS as a8,xw as a9,ln as aA,Sn as aB,ze as aC,yo as aD,I as aE,uw as aF,cp as aG,B1 as aH,fw as aI,z1 as aJ,En as aK,Vr as aL,Jn as aM,zd as aN,hw as aO,Ie as aP,bo as aQ,xe as aR,Nc as aS,Ye as aT,Qe as aU,jt as aV,Gd as aW,Uc as aX,ut as aY,lw as aZ,Gi as a_,vw as aa,Sb as ab,xb as ac,_b as ad,mm as ae,uS as af,cm as ag,hm as ah,Zi as ai,dS as aj,RS as ak,_S as al,Ep as am,xp as an,Sw as ao,bw as ap,Rc as aq,Zd as ar,Ge as as,np as at,dp as au,Yi as av,le as aw,Ic as ax,Dc as ay,Ue as az,Vp as b,Ri as b$,qS as b0,XS as b1,vS as b2,dn as b3,Kt as b4,Be as b5,mn as b6,$r as b7,Je as b8,Qr as b9,an as bA,Ne as bB,eo as bC,ql as bD,An as bE,Ud as bF,Pi as bG,lM as bH,ne as bI,sM as bJ,Zb as bK,Id as bL,Qb as bM,cM as bN,Kb as bO,Sd as bP,Cc as bQ,ew as bR,Dd as bS,no as bT,io as bU,co as bV,Ve as bW,uo as bX,ho as bY,Jr as bZ,ie as b_,Kr as ba,Ze as bb,rw as bc,$b as bd,jb as be,Yb as bf,Zr as bg,aw as bh,nw as bi,tw as bj,Gt as bk,ai as bl,Pe as bm,sw as bn,yi as bo,$t as bp,Jb as bq,Hu as br,_e as bs,iw as bt,ow as bu,eM as bv,Br as bw,Bo as bx,m0 as by,yh as bz,JS as c,To as c0,oi as c1,Rn as c2,D1 as c3,P1 as c4,cw as c5,Y1 as c6,$1 as c7,qe as c8,on as c9,zt as ca,dm as cb,Co as cc,wp as cd,bp as ce,mS as cf,pS as cg,Sp as ch,rm as d,ur as e,KS as f,QS as g,Yt as h,tb as i,Se as j,Yr as k,Mb as l,Ap as m,pb as n,Lo as o,yw as p,tm as q,fb as r,gw as s,vn as t,zc as u,ub as v,mw as w,Ab as x,Hf as y,gb as z};
