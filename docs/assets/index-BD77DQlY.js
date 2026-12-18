const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./career-CdvbHEca.js","./players-7KYzHFNo.js","./offers-DqmsCoF3.js","./cutil-DbIlr0SK.js","./career-CdbRO2o-.js","./info-hlUT75R1.js","./practice-BrrQ0_vo.js","./const-wZg5Wz6V.js","./ground-Bv7XH_uh.js","./clip-DpMmUuhi.js","./gesture-DxaYezlU.js","./ball-Bi5oMEaj.js","./practice-CmwzyDSH.css","./matchview-BOSMNS_A.js","./kits-DHljjCB4.js","./engine-CJ5fx0bQ.js","./team-d11ZOjhe.js","./watch-BwS8ONkW.js","./msound-2ga84a7v.js","./setup-CnoYwFNr.js","./play-rW-BQ5sB.js","./controls-OspPf1uM.js","./overlay-DT9HG7sv.js","./live-BjL18aUV.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Jp="modulepreload",Zp=function(i,t){return new URL(i,t).href},zc={},Wt=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=l(e.map(h=>{if(h=Zp(h,n),h in zc)return;zc[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Jp,u||(d.as="script"),d.crossOrigin="",d.href=h,c&&d.setAttribute("nonce",c),document.head.appendChild(d),u)return new Promise((m,_)=>{d.addEventListener("load",m),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},Qp=()=>navigator.standalone===!0||"standalone"in navigator&&!!window.matchMedia?.("(display-mode: standalone), (display-mode: fullscreen)").matches;function Qa(){const i=innerWidth;let t=innerHeight;if(Qp()&&t>i){const e=Math.max(screen.width,screen.height);e>t&&e-t<=80&&(t=e)}return{w:i,h:t}}let Ca=innerHeight;function tm(){if(Ca-innerHeight<=4)return!1;for(const i of["stage","ui"]){const t=document.getElementById(i);t&&(t.style.display="none",t.offsetHeight,t.style.display="")}return!0}function em(){const i=()=>{Ca=Math.max(Ca,innerHeight),document.documentElement.style.setProperty("--app-h",Qa().h+"px")},t=()=>{(scrollX||scrollY)&&scrollTo(0,0),tm(),i()};return i(),addEventListener("resize",i),addEventListener("orientationchange",()=>{Ca=0,setTimeout(i,250)}),addEventListener("focusout",e=>{e.target?.matches?.("input, textarea")&&(setTimeout(t,140),setTimeout(t,500))}),window.visualViewport?.addEventListener("resize",()=>{document.activeElement?.matches?.("input, textarea")||setTimeout(t,140)}),i}const Ql="160",nm=0,Gc=1,im=2,_f=1,vf=2,Xn=3,Mi=0,Ye=1,Fe=2,_i=0,Us=1,yl=2,Vc=3,Hc=4,sm=5,Oi=100,rm=101,am=102,Wc=103,Xc=104,om=200,lm=201,cm=202,hm=203,Ml=204,Sl=205,um=206,fm=207,dm=208,pm=209,mm=210,gm=211,_m=212,vm=213,xm=214,ym=0,Mm=1,Sm=2,Na=3,bm=4,Em=5,wm=6,Tm=7,xf=0,Am=1,Rm=2,vi=0,Cm=1,Lm=2,Pm=3,yf=4,Dm=5,Im=6,qc="attached",Um="detached",Mf=300,Vs=301,Hs=302,bl=303,El=304,to=306,Oa=1e3,En=1001,wl=1002,De=1003,$c=1004,yo=1005,en=1006,Nm=1007,Tr=1008,xi=1009,Om=1010,Fm=1011,tc=1012,Sf=1013,ui=1014,Zn=1015,Ar=1016,bf=1017,Ef=1018,Hi=1020,km=1021,dn=1023,Bm=1024,zm=1025,Wi=1026,Ws=1027,Gm=1028,wf=1029,Vm=1030,Tf=1031,Af=1033,Mo=33776,So=33777,bo=33778,Eo=33779,jc=35840,Yc=35841,Kc=35842,Jc=35843,Rf=36196,Zc=37492,Qc=37496,th=37808,eh=37809,nh=37810,ih=37811,sh=37812,rh=37813,ah=37814,oh=37815,lh=37816,ch=37817,hh=37818,uh=37819,fh=37820,dh=37821,wo=36492,ph=36494,mh=36495,Hm=36283,gh=36284,_h=36285,vh=36286,Fa=2300,ka=2301,To=2302,xh=2400,yh=2401,Mh=2402,Wm=2500,ib=0,sb=1,rb=2,Cf=3e3,Xi=3001,Xm=3200,qm=3201,Lf=0,$m=1,nn="",Ce="srgb",ni="srgb-linear",ec="display-p3",eo="display-p3-linear",Ba="linear",ce="srgb",za="rec709",Ga="p3",ts=7680,Sh=519,jm=512,Ym=513,Km=514,Pf=515,Jm=516,Zm=517,Qm=518,t0=519,Tl=35044,bh="300 es",Al=1035,Qn=2e3,Va=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eh=1234567;const gr=Math.PI/180,Xs=180/Math.PI;function pn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function nc(i,t){return(i%t+t)%t}function e0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function n0(i,t,e){return i!==t?(e-i)/(t-i):0}function _r(i,t,e){return(1-e)*i+e*t}function i0(i,t,e,n){return _r(i,t,1-Math.exp(-e*n))}function s0(i,t=1){return t-Math.abs(nc(i,t*2)-t)}function r0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function a0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function o0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function l0(i,t){return i+Math.random()*(t-i)}function c0(i){return i*(.5-Math.random())}function h0(i){i!==void 0&&(Eh=i);let t=Eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u0(i){return i*gr}function f0(i){return i*Xs}function Rl(i){return(i&i-1)===0&&i!==0}function d0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ha(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p0(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ab={DEG2RAD:gr,RAD2DEG:Xs,generateUUID:pn,clamp:Le,euclideanModulo:nc,mapLinear:e0,inverseLerp:n0,lerp:_r,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:a0,randInt:o0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:f0,isPowerOfTwo:Rl,ceilPowerOfTwo:d0,floorPowerOfTwo:Ha,setQuaternionFromProperEuler:p0,normalize:te,denormalize:Pn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,r,a,o,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],M=s[1],v=s[4],y=s[7],L=s[2],E=s[5],T=s[8];return r[0]=a*_+o*M+c*L,r[3]=a*g+o*v+c*E,r[6]=a*p+o*y+c*T,r[1]=l*_+h*M+u*L,r[4]=l*g+h*v+u*E,r[7]=l*p+h*y+u*T,r[2]=f*_+d*M+m*L,r[5]=f*g+d*v+m*E,r[8]=f*p+d*y+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ao=new Ht;function Df(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m0(){const i=Rr("canvas");return i.style.display="block",i}const wh={};function vr(i){i in wh||(wh[i]=!0,console.warn(i))}const Th=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ah=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wr={[ni]:{transfer:Ba,primaries:za,toReference:i=>i,fromReference:i=>i},[Ce]:{transfer:ce,primaries:za,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[eo]:{transfer:Ba,primaries:Ga,toReference:i=>i.applyMatrix3(Ah),fromReference:i=>i.applyMatrix3(Th)},[ec]:{transfer:ce,primaries:Ga,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ah),fromReference:i=>i.applyMatrix3(Th).convertLinearToSRGB()}},g0=new Set([ni,eo]),ne={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!g0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Wr[t].toReference,s=Wr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Wr[i].primaries},getTransfer:function(i){return i===nn?Ba:Wr[i].transfer}};function Ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class If{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=Rr("canvas")),es.width=t.width,es.height=t.height;const n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ns(e[n]/255)*255):e[n]=Ns(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _0=0;class Uf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=pn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?If.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let v0=0;class Be extends Ys{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=En,s=En,r=en,a=Tr,o=dn,c=xi,l=Be.DEFAULT_ANISOTROPY,h=nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=pn(),this.name="",this.source=new Uf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Xi?Ce:nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oa:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oa:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ce?Xi:Cf}set encoding(t){vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Xi?Ce:nn}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Mf;Be.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,s=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,y=(d+1)/2,L=(p+1)/2,E=(h+f)/4,T=(u+_)/4,P=(m+g)/4;return v>y&&v>L?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=T/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=P/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=T/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class x0 extends Ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(vr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Xi?Ce:nn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Uf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends x0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nf extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y0 extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ks{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==m){let g=1-o;const p=c*f+l*d+h*m+u*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const L=Math.sqrt(v),E=Math.atan2(L,p*M);g=Math.sin(g*E)/L,o=Math.sin(o*E)/L}const y=o*M;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+_*y,g===1-o){const L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lo=new I,Rh=new Ks;class ii{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),qr.subVectors(this.max,nr),ns.subVectors(t.a,nr),is.subVectors(t.b,nr),ss.subVectors(t.c,nr),si.subVectors(is,ns),ri.subVectors(ss,is),Ri.subVectors(ns,ss);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ri.z,Ri.y,si.z,0,-si.x,ri.z,0,-ri.x,Ri.z,0,-Ri.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ri.y,Ri.x,0];return!Po(e,ns,is,ss,qr)||(e=[1,0,0,0,1,0,0,0,1],!Po(e,ns,is,ss,qr))?!1:($r.crossVectors(si,ri),e=[$r.x,$r.y,$r.z],Po(e,ns,is,ss,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new I,new I,new I,new I,new I,new I,new I,new I],gn=new I,Xr=new ii,ns=new I,is=new I,ss=new I,si=new I,ri=new I,Ri=new I,nr=new I,qr=new I,$r=new I,Ci=new I;function Po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);const o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const M0=new ii,ir=new I,Do=new I;class wn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):M0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Do)),this.expandByPoint(ir.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new I,Io=new I,jr=new I,ai=new I,Uo=new I,Yr=new I,No=new I;class Or{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Io.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(Io);const r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=ai.dot(this.direction),c=-ai.dot(jr),l=ai.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Io).addScaledVector(jr,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){Uo.subVectors(e,t),Yr.subVectors(n,t),No.crossVectors(Uo,Yr);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);const c=o*this.direction.dot(Yr.crossVectors(ai,Yr));if(c<0)return null;const l=o*this.direction.dot(Uo.cross(ai));if(l<0||c+l>a)return null;const h=-o*ai.dot(No);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,m,_,g){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S0,t,b0)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),oi.crossVectors(n,Je),oi.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),oi.crossVectors(n,Je)),oi.normalize(),Kr.crossVectors(Je,oi),s[0]=oi.x,s[4]=Kr.x,s[8]=Je.x,s[1]=oi.y,s[5]=Kr.y,s[9]=Je.y,s[2]=oi.z,s[6]=Kr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],v=n[7],y=n[11],L=n[15],E=s[0],T=s[4],P=s[8],x=s[12],S=s[1],R=s[5],N=s[9],z=s[13],A=s[2],D=s[6],O=s[10],X=s[14],G=s[3],k=s[7],K=s[11],$=s[15];return r[0]=a*E+o*S+c*A+l*G,r[4]=a*T+o*R+c*D+l*k,r[8]=a*P+o*N+c*O+l*K,r[12]=a*x+o*z+c*X+l*$,r[1]=h*E+u*S+f*A+d*G,r[5]=h*T+u*R+f*D+d*k,r[9]=h*P+u*N+f*O+d*K,r[13]=h*x+u*z+f*X+d*$,r[2]=m*E+_*S+g*A+p*G,r[6]=m*T+_*R+g*D+p*k,r[10]=m*P+_*N+g*O+p*K,r[14]=m*x+_*z+g*X+p*$,r[3]=M*E+v*S+y*A+L*G,r[7]=M*T+v*R+y*D+L*k,r[11]=M*P+v*N+y*O+L*K,r[15]=M*x+v*z+y*X+L*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+_*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=u*g*l-_*f*l+_*c*d-o*g*d-u*c*p+o*f*p,v=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,y=h*_*l-m*u*l+m*o*d-a*_*d-h*o*p+a*u*p,L=m*u*c-h*_*c-m*o*f+a*_*f+h*o*g-a*u*g,E=e*M+n*v+s*y+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*p+n*c*p)*T,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*T,t[4]=v*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*T,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*T,t[8]=y*T,t[9]=(m*u*r-h*_*r-m*n*d+e*_*d+h*n*p-e*u*p)*T,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*T,t[12]=L*T,t[13]=(h*_*s-m*u*s+m*n*f-e*_*f-h*n*g+e*u*g)*T,t[14]=(m*o*s-a*_*s-m*n*c+e*_*c+a*n*g-e*o*g)*T,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,_=a*h,g=a*u,p=o*u,M=c*l,v=c*h,y=c*u,L=n.x,E=n.y,T=n.z;return s[0]=(1-(_+p))*L,s[1]=(d+y)*L,s[2]=(m-v)*L,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(m+v)*T,s[9]=(g-M)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=rs.set(s[0],s[1],s[2]).length();const a=rs.set(s[4],s[5],s[6]).length(),o=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const l=1/r,h=1/a,u=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Qn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,m;if(o===Qn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Va)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h;let m,_;if(o===Qn)m=(a+r)*u,_=-2*u;else if(o===Va)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rs=new I,_n=new qt,S0=new I(0,0,0),b0=new I(1,1,1),oi=new I,Kr=new I,Je=new I,Ch=new qt,Lh=new Ks;class no{constructor(t=0,e=0,n=0,s=no.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}no.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let E0=0;const Ph=new I,as=new Ks,zn=new qt,Jr=new I,sr=new I,w0=new I,T0=new Ks,Dh=new I(1,0,0),Ih=new I(0,1,0),Uh=new I(0,0,1),A0={type:"added"},R0={type:"removed"};class me extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new I,e=new no,n=new Ks,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Ht}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Ih,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Ih,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(sr,Jr,this.up):zn.lookAt(Jr,sr,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(zn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(A0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R0)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,w0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,T0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new I(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new I,Gn=new I,Oo=new I,Vn=new I,os=new I,ls=new I,Nh=new I,Fo=new I,ko=new I,Bo=new I;let Zr=!1;class un{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),Gn.subVectors(n,e),Oo.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Gn),c=vn.dot(Oo),l=Gn.dot(Gn),h=Gn.dot(Oo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getUV(t,e,n,s,r,a,o,c){return Zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zr=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),Gn.subVectors(t,e),vn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Zr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zr=!0),un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;os.subVectors(s,n),ls.subVectors(r,n),Fo.subVectors(t,n);const c=os.dot(Fo),l=ls.dot(Fo);if(c<=0&&l<=0)return e.copy(n);ko.subVectors(t,s);const h=os.dot(ko),u=ls.dot(ko);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(os,a);Bo.subVectors(t,r);const d=os.dot(Bo),m=ls.dot(Bo);if(m>=0&&d<=m)return e.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ls,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Nh.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Nh,o);const p=1/(g+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=nc(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zo(a,r,t+1/3),this.g=zo(a,r,t),this.b=zo(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ne.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Le(Ne.r*255,0,255))*65536+Math.round(Le(Ne.g*255,0,255))*256+Math.round(Le(Ne.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Ce){ne.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Qr);const n=_r(li.h,Qr.h,e),s=_r(li.s,Qr.s,e),r=_r(li.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Ft;Ft.NAMES=Of;let C0=0;class Ei extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=pn(),this.name="",this.type="Material",this.blending=Us,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=Sl,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==Sl&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xn extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new I,ta=new ut;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}}class sc extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ff extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let L0=0;const on=new qt,Go=new me,cs=new I,Ze=new ii,rr=new ii,Ae=new I;class Pe extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Df(t)?Ff:sc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ze.min,rr.min),Ze.expandByPoint(Ae),Ae.addVectors(Ze.max,rr.max),Ze.expandByPoint(Ae)):(Ze.expandByPoint(rr.min),Ze.expandByPoint(rr.max))}Ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ae.fromBufferAttribute(o,l),c&&(cs.fromBufferAttribute(t,l),Ae.add(cs)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*o),4));const c=this.getAttribute("tangent").array,l=[],h=[];for(let S=0;S<o;S++)l[S]=new I,h[S]=new I;const u=new I,f=new I,d=new I,m=new ut,_=new ut,g=new ut,p=new I,M=new I;function v(S,R,N){u.fromArray(s,S*3),f.fromArray(s,R*3),d.fromArray(s,N*3),m.fromArray(a,S*2),_.fromArray(a,R*2),g.fromArray(a,N*2),f.sub(u),d.sub(u),_.sub(m),g.sub(m);const z=1/(_.x*g.y-g.x*_.y);isFinite(z)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(z),M.copy(d).multiplyScalar(_.x).addScaledVector(f,-g.x).multiplyScalar(z),l[S].add(p),l[R].add(p),l[N].add(p),h[S].add(M),h[R].add(M),h[N].add(M))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let S=0,R=y.length;S<R;++S){const N=y[S],z=N.start,A=N.count;for(let D=z,O=z+A;D<O;D+=3)v(n[D+0],n[D+1],n[D+2])}const L=new I,E=new I,T=new I,P=new I;function x(S){T.fromArray(r,S*3),P.copy(T);const R=l[S];L.copy(R),L.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(P,R);const z=E.dot(h[S])<0?-1:1;c[S*4]=L.x,c[S*4+1]=L.y,c[S*4+2]=L.z,c[S*4+3]=z}for(let S=0,R=y.length;S<R;++S){const N=y[S],z=N.start,A=N.count;for(let D=z,O=z+A;D<O;D+=3)x(n[D+0]),x(n[D+1]),x(n[D+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Oh=new qt,Li=new Or,ea=new wn,Fh=new I,hs=new I,us=new I,fs=new I,Vo=new I,na=new I,ia=new ut,sa=new ut,ra=new ut,kh=new I,Bh=new I,zh=new I,aa=new I,oa=new I;class le extends me{constructor(t=new Pe,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Vo.fromBufferAttribute(u,t),a?na.addScaledVector(Vo,h):na.addScaledVector(Vo.sub(e),h))}e.add(na)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(ea.containsPoint(Li.origin)===!1&&(Li.intersectSphere(ea,Fh)===null||Li.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,L=v;y<L;y+=3){const E=o.getX(y),T=o.getX(y+1),P=o.getX(y+2);s=la(this,p,t,n,l,h,u,E,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const M=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);s=la(this,a,t,n,l,h,u,M,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=M,L=v;y<L;y+=3){const E=y,T=y+1,P=y+2;s=la(this,p,t,n,l,h,u,E,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const M=g,v=g+1,y=g+2;s=la(this,a,t,n,l,h,u,M,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function P0(i,t,e,n,s,r,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Mi,o),c===null)return null;oa.copy(o),oa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(oa);return l<e.near||l>e.far?null:{distance:l,point:oa.clone(),object:i}}function la(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,hs),i.getVertexPosition(c,us),i.getVertexPosition(l,fs);const h=P0(i,t,e,n,hs,us,fs,aa);if(h){s&&(ia.fromBufferAttribute(s,o),sa.fromBufferAttribute(s,c),ra.fromBufferAttribute(s,l),h.uv=un.getInterpolation(aa,hs,us,fs,ia,sa,ra,new ut)),r&&(ia.fromBufferAttribute(r,o),sa.fromBufferAttribute(r,c),ra.fromBufferAttribute(r,l),h.uv1=un.getInterpolation(aa,hs,us,fs,ia,sa,ra,new ut),h.uv2=h.uv1),a&&(kh.fromBufferAttribute(a,o),Bh.fromBufferAttribute(a,c),zh.fromBufferAttribute(a,l),h.normal=un.getInterpolation(aa,hs,us,fs,kh,Bh,zh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};un.getNormal(hs,us,fs,u.normal),h.face=u}return h}class Fr extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function m(_,g,p,M,v,y,L,E,T,P,x){const S=y/T,R=L/P,N=y/2,z=L/2,A=E/2,D=T+1,O=P+1;let X=0,G=0;const k=new I;for(let K=0;K<O;K++){const $=K*R-z;for(let nt=0;nt<D;nt++){const V=nt*S-N;k[_]=V*M,k[g]=$*v,k[p]=A,l.push(k.x,k.y,k.z),k[_]=0,k[g]=0,k[p]=E>0?1:-1,h.push(k.x,k.y,k.z),u.push(nt/T),u.push(1-K/P),X+=1}}for(let K=0;K<P;K++)for(let $=0;$<T;$++){const nt=f+$+D*K,V=f+$+D*(K+1),Y=f+($+1)+D*(K+1),Z=f+($+1)+D*K;c.push(nt,V,Z),c.push(V,Y,Z),G+=6}o.addGroup(d,G,x),d+=G,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function D0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kf(i){return i.getRenderTarget()===null?i.outputColorSpace:ne.workingColorSpace}const I0={clone:qs,merge:We};var U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=D0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bf extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class ke extends Bf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,ps=1;class O0 extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ke(ds,ps,t,e);s.layers=this.layers,this.add(s);const r=new ke(ds,ps,t,e);r.layers=this.layers,this.add(r);const a=new ke(ds,ps,t,e);a.layers=this.layers,this.add(a);const o=new ke(ds,ps,t,e);o.layers=this.layers,this.add(o);const c=new ke(ds,ps,t,e);c.layers=this.layers,this.add(c);const l=new ke(ds,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class zf extends Be{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Vs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class F0 extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(vr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Xi?Ce:nn),this.texture=new zf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:_i});r.uniforms.tEquirect.value=e;const a=new le(s,r),o=e.minFilter;return e.minFilter===Tr&&(e.minFilter=en),new O0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ho=new I,k0=new I,B0=new Ht;class Ii{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ho.subVectors(n,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ho),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||B0.getNormalMatrix(t),s=this.coplanarPoint(Ho).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new wn,ca=new I;class rc{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,g-d,y-p).normalize(),n[1].setComponents(c+r,f+l,g+d,y+p).normalize(),n[2].setComponents(c+a,f+h,g+m,y+M).normalize(),n[3].setComponents(c-a,f-h,g-m,y-M).normalize(),n[4].setComponents(c-o,f-u,g-_,y-v).normalize(),e===Qn)n[5].setComponents(c+o,f+u,g+_,y+v).normalize();else if(e===Va)n[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function z0(i,t){const e=t.isWebGL2,n=new WeakMap;function s(l,h){const u=l.array,f=l.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,u){const f=h.array,d=h._updateRange,m=h.updateRanges;if(i.bindBuffer(u,l),d.count===-1&&m.length===0&&i.bufferSubData(u,0,f),m.length!==0){for(let _=0,g=m.length;_<g;_++){const p=m[_];e?i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):i.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}class Sn extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const M=p*f-a;for(let v=0;v<l;v++){const y=v*u-r;m.push(y,-M,0),_.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const v=M+l*p,y=M+l*(p+1),L=M+1+l*(p+1),E=M+1+l*p;d.push(v,y,E),d.push(y,L,E)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`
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
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,zg=`struct PhysicalMaterial {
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
}`,Gg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e_=`#ifdef USE_MORPHNORMALS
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
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,j_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,lv=`#define PHONG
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
}`,cv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,dv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:G0,alphahash_pars_fragment:V0,alphamap_fragment:H0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:$0,aomap_pars_fragment:j0,batching_pars_vertex:Y0,batching_vertex:K0,begin_vertex:J0,beginnormal_vertex:Z0,bsdfs:Q0,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:ag,color_pars_fragment:og,color_pars_vertex:lg,color_vertex:cg,common:hg,cube_uv_reflection_fragment:ug,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:_g,colorspace_pars_fragment:vg,envmap_fragment:xg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ug,envmap_vertex:bg,fog_vertex:Eg,fog_pars_vertex:wg,fog_fragment:Tg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_fragment:Cg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Ig,lights_toon_fragment:Ng,lights_toon_pars_fragment:Og,lights_phong_fragment:Fg,lights_phong_pars_fragment:kg,lights_physical_fragment:Bg,lights_physical_pars_fragment:zg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Hg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:$g,map_fragment:jg,map_pars_fragment:Yg,map_particle_fragment:Kg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Qg,morphcolor_vertex:t_,morphnormal_vertex:e_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:a_,normal_pars_vertex:o_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:d_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:__,dithering_fragment:v_,dithering_pars_fragment:x_,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:b_,shadowmap_vertex:E_,shadowmask_pars_fragment:w_,skinbase_vertex:T_,skinning_pars_vertex:A_,skinning_vertex:R_,skinnormal_vertex:C_,specularmap_fragment:L_,specularmap_pars_fragment:P_,tonemapping_fragment:D_,tonemapping_pars_fragment:I_,transmission_fragment:U_,transmission_pars_fragment:N_,uv_pars_fragment:O_,uv_pars_vertex:F_,uv_vertex:k_,worldpos_vertex:B_,background_vert:z_,background_frag:G_,backgroundCube_vert:V_,backgroundCube_frag:H_,cube_vert:W_,cube_frag:X_,depth_vert:q_,depth_frag:$_,distanceRGBA_vert:j_,distanceRGBA_frag:Y_,equirect_vert:K_,equirect_frag:J_,linedashed_vert:Z_,linedashed_frag:Q_,meshbasic_vert:tv,meshbasic_frag:ev,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:fv,meshtoon_frag:dv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:_v,sprite_vert:vv,sprite_frag:xv},ot={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Ln={basic:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:We([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:We([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:We([ot.points,ot.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:We([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:We([ot.common,ot.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:We([ot.sprite,ot.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:We([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:We([ot.lights,ot.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ln.physical={uniforms:We([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const ha={r:0,b:0,g:0};function yv(i,t,e,n,s,r,a){const o=new Ft(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(g,p){let M=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?_(o,c):v&&v.isColor&&(_(v,1),M=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===to)?(h===void 0&&(h=new le(new Fr(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:qs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ne.getTransfer(v.colorSpace)!==ce,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new le(new Sn(2,2),new Zi({name:"BackgroundMaterial",uniforms:qs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ne.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function _(g,p){g.getRGB(ha,kf(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),c=p,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,_(o,c)},render:m}}function Mv(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=g(null);let l=c,h=!1;function u(A,D,O,X,G){let k=!1;if(a){const K=_(X,O,D);l!==K&&(l=K,d(l.object)),k=p(A,X,O,G),k&&M(A,X,O,G)}else{const K=D.wireframe===!0;(l.geometry!==X.id||l.program!==O.id||l.wireframe!==K)&&(l.geometry=X.id,l.program=O.id,l.wireframe=K,k=!0)}G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,P(A,D,O,X),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(A){return n.isWebGL2?i.bindVertexArray(A):r.bindVertexArrayOES(A)}function m(A){return n.isWebGL2?i.deleteVertexArray(A):r.deleteVertexArrayOES(A)}function _(A,D,O){const X=O.wireframe===!0;let G=o[A.id];G===void 0&&(G={},o[A.id]=G);let k=G[D.id];k===void 0&&(k={},G[D.id]=k);let K=k[X];return K===void 0&&(K=g(f()),k[X]=K),K}function g(A){const D=[],O=[],X=[];for(let G=0;G<s;G++)D[G]=0,O[G]=0,X[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:X,object:A,attributes:{},index:null}}function p(A,D,O,X){const G=l.attributes,k=D.attributes;let K=0;const $=O.getAttributes();for(const nt in $)if($[nt].location>=0){const Y=G[nt];let Z=k[nt];if(Z===void 0&&(nt==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),nt==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor)),Y===void 0||Y.attribute!==Z||Z&&Y.data!==Z.data)return!0;K++}return l.attributesNum!==K||l.index!==X}function M(A,D,O,X){const G={},k=D.attributes;let K=0;const $=O.getAttributes();for(const nt in $)if($[nt].location>=0){let Y=k[nt];Y===void 0&&(nt==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),nt==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor));const Z={};Z.attribute=Y,Y&&Y.data&&(Z.data=Y.data),G[nt]=Z,K++}l.attributes=G,l.attributesNum=K,l.index=X}function v(){const A=l.newAttributes;for(let D=0,O=A.length;D<O;D++)A[D]=0}function y(A){L(A,0)}function L(A,D){const O=l.newAttributes,X=l.enabledAttributes,G=l.attributeDivisors;O[A]=1,X[A]===0&&(i.enableVertexAttribArray(A),X[A]=1),G[A]!==D&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,D),G[A]=D)}function E(){const A=l.newAttributes,D=l.enabledAttributes;for(let O=0,X=D.length;O<X;O++)D[O]!==A[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function T(A,D,O,X,G,k,K){K===!0?i.vertexAttribIPointer(A,D,O,G,k):i.vertexAttribPointer(A,D,O,X,G,k)}function P(A,D,O,X){if(n.isWebGL2===!1&&(A.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const G=X.attributes,k=O.getAttributes(),K=D.defaultAttributeValues;for(const $ in k){const nt=k[$];if(nt.location>=0){let V=G[$];if(V===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){const Y=V.normalized,Z=V.itemSize,Q=e.get(V);if(Q===void 0)continue;const tt=Q.buffer,_t=Q.type,Mt=Q.bytesPerElement,gt=n.isWebGL2===!0&&(_t===i.INT||_t===i.UNSIGNED_INT||V.gpuType===Sf);if(V.isInterleavedBufferAttribute){const Pt=V.data,B=Pt.stride,se=V.offset;if(Pt.isInstancedInterleavedBuffer){for(let mt=0;mt<nt.locationSize;mt++)L(nt.location+mt,Pt.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let mt=0;mt<nt.locationSize;mt++)y(nt.location+mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let mt=0;mt<nt.locationSize;mt++)T(nt.location+mt,Z/nt.locationSize,_t,Y,B*Mt,(se+Z/nt.locationSize*mt)*Mt,gt)}else{if(V.isInstancedBufferAttribute){for(let Pt=0;Pt<nt.locationSize;Pt++)L(nt.location+Pt,V.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Pt=0;Pt<nt.locationSize;Pt++)y(nt.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Pt=0;Pt<nt.locationSize;Pt++)T(nt.location+Pt,Z/nt.locationSize,_t,Y,Z*Mt,Z/nt.locationSize*Pt*Mt,gt)}}else if(K!==void 0){const Y=K[$];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(nt.location,Y);break;case 3:i.vertexAttrib3fv(nt.location,Y);break;case 4:i.vertexAttrib4fv(nt.location,Y);break;default:i.vertexAttrib1fv(nt.location,Y)}}}}E()}function x(){N();for(const A in o){const D=o[A];for(const O in D){const X=D[O];for(const G in X)m(X[G].object),delete X[G];delete D[O]}delete o[A]}}function S(A){if(o[A.id]===void 0)return;const D=o[A.id];for(const O in D){const X=D[O];for(const G in X)m(X[G].object),delete X[G];delete D[O]}delete o[A.id]}function R(A){for(const D in o){const O=o[D];if(O[A.id]===void 0)continue;const X=O[A.id];for(const G in X)m(X[G].object),delete X[G];delete O[A.id]}}function N(){z(),h=!0,l!==c&&(l=c,d(l.object))}function z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:z,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:y,disableUnusedAttributes:E}}function Sv(i,t,e,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,f){if(f===0)return;let d,m;if(s)d=i,m="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,h,u,f),e.update(u,r,f)}function l(h,u,f){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<f;m++)this.render(h[m],u[m]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function bv(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,y=a||t.has("OES_texture_float"),L=v&&y,E=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:L,maxSamples:E}}function Ev(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ii,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,v=M*4;let y=p.clippingState||null;c.value=y,y=h(m,f,v,d);for(let L=0;L!==v;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==_;++v,y+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function wv(i){let t=new WeakMap;function e(a,o){return o===bl?a.mapping=Vs:o===El&&(a.mapping=Hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===bl||o===El)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new F0(c.height/2);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Vf extends Bf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const As=4,Gh=[.125,.215,.35,.446,.526,.582],Fi=20,Wo=new Vf,Vh=new Ft;let Xo=null,qo=0,$o=0;const Ui=(1+Math.sqrt(5))/2,ms=1/Ui,Hh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ui,ms),new I(0,Ui,-ms),new I(ms,0,Ui),new I(-ms,0,Ui),new I(Ui,ms,0),new I(-Ui,ms,0)];class Cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Xo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xo,qo,$o),t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ar,format:dn,colorSpace:ni,depthBuffer:!1},s=Wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tv(r)),this._blurMaterial=Av(r,t,e)}return s}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Wo)}_sceneToCubeUV(t,e,n,s){const o=new ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Vh),h.toneMapping=vi,h.autoClear=!1;const d=new xn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new le(new Fr,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(Vh),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):M===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const v=this._cubeSize;ua(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Vs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ua(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hh[(s-1)%Hh.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new le(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);const p=[];let M=0;for(let T=0;T<Fi;++T){const P=T/_,x=Math.exp(-P*P/2);p.push(x),T===0?M+=x:T<g&&(M+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;const y=this._sizeLods[s],L=3*y*(s>v-As?s-v+As:0),E=4*(this._cubeSize-y);ua(e,L,E,3*y,2*y),c.setRenderTarget(e),c.render(u,Wo)}}function Tv(i){const t=[],e=[],n=[];let s=i;const r=i-As+1+Gh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-As?c=Gh[a-i+As-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){const T=E%3*2/3-1,P=E>2?0:-1,x=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];M.set(x,_*m*E),v.set(f,g*m*E);const S=[E,E,E,E,E,E];y.set(S,p*m*E)}const L=new Pe;L.setAttribute("position",new sn(M,_)),L.setAttribute("uv",new sn(v,g)),L.setAttribute("faceIndex",new sn(y,p)),t.push(L),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wh(i,t,e){const n=new Ji(i,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Av(i,t,e){const n=new Float32Array(Fi),s=new I(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ac(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Xh(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function qh(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function Rv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===bl||c===El,h=c===Vs||c===Hs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Cl(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Cl(i));const f=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Cv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lv(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let v=0,y=M.length;v<y;v+=3){const L=M[v+0],E=M[v+1],T=M[v+2];f.push(L,E,E,T,T,L)}}else if(m!==void 0){const M=m.array;_=m.version;for(let v=0,y=M.length/3-1;v<y;v+=3){const L=v+0,E=v+1,T=v+2;f.push(L,E,E,T,T,L)}}else return;const g=new(Df(f)?Ff:sc)(f,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Pv(i,t,e,n){const s=n.isWebGL2;let r;function a(d){r=d}let o,c;function l(d){o=d.type,c=d.bytesPerElement}function h(d,m){i.drawElements(r,m,o,d*c),e.update(m,r,1)}function u(d,m,_){if(_===0)return;let g,p;if(s)g=i,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,d*c,_),e.update(m,r,_)}function f(d,m,_){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<_;p++)this.render(d[p]/c,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,d,0,_);let p=0;for(let M=0;M<_;M++)p+=m[M];e.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Dv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Iv(i,t){return i[0]-t[0]}function Uv(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Nv(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new ie,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){const f=l.morphTargetInfluences;if(t.isWebGL2===!0){const d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=d!==void 0?d.length:0;let _=r.get(h);if(_===void 0||_.count!==m){let A=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",A)};_!==void 0&&_.texture.dispose();const M=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,L=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],T=h.morphAttributes.color||[];let P=0;M===!0&&(P=1),v===!0&&(P=2),y===!0&&(P=3);let x=h.attributes.position.count*P,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const R=new Float32Array(x*S*4*m),N=new Nf(R,x,S,m);N.type=Zn,N.needsUpdate=!0;const z=P*4;for(let D=0;D<m;D++){const O=L[D],X=E[D],G=T[D],k=x*S*4*D;for(let K=0;K<O.count;K++){const $=K*z;M===!0&&(a.fromBufferAttribute(O,K),R[k+$+0]=a.x,R[k+$+1]=a.y,R[k+$+2]=a.z,R[k+$+3]=0),v===!0&&(a.fromBufferAttribute(X,K),R[k+$+4]=a.x,R[k+$+5]=a.y,R[k+$+6]=a.z,R[k+$+7]=0),y===!0&&(a.fromBufferAttribute(G,K),R[k+$+8]=a.x,R[k+$+9]=a.y,R[k+$+10]=a.z,R[k+$+11]=G.itemSize===4?a.w:1)}}_={count:m,texture:N,size:new ut(x,S)},r.set(h,_),h.addEventListener("dispose",A)}let g=0;for(let M=0;M<f.length;M++)g+=f[M];const p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{const d=f===void 0?0:f.length;let m=n[h.id];if(m===void 0||m.length!==d){m=[];for(let v=0;v<d;v++)m[v]=[v,0];n[h.id]=m}for(let v=0;v<d;v++){const y=m[v];y[0]=v,y[1]=f[v]}m.sort(Uv);for(let v=0;v<8;v++)v<d&&m[v][1]?(o[v][0]=m[v][0],o[v][1]=m[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Iv);const _=h.morphAttributes.position,g=h.morphAttributes.normal;let p=0;for(let v=0;v<8;v++){const y=o[v],L=y[0],E=y[1];L!==Number.MAX_SAFE_INTEGER&&E?(_&&h.getAttribute("morphTarget"+v)!==_[L]&&h.setAttribute("morphTarget"+v,_[L]),g&&h.getAttribute("morphNormal"+v)!==g[L]&&h.setAttribute("morphNormal"+v,g[L]),s[v]=E,p+=E):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}const M=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Ov(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Hf extends Be{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:Wi,h!==Wi&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=ui),n===void 0&&h===Ws&&(n=Hi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:De,this.minFilter=c!==void 0?c:De,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wf=new Be,Xf=new Hf(1,1);Xf.compareFunction=Pf;const qf=new Nf,$f=new y0,jf=new zf,$h=[],jh=[],Yh=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function Js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=jh[t];e===void 0&&(e=new Int32Array(t),jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Gv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Ee(e,n)}}function Vv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Ee(e,n)}}function Hv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;Yh.set(n),i.uniformMatrix4fv(this.addr,!1,Yh),Ee(e,n)}}function Wv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function jv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function Zv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Xf:Wf;e.setTexture2D(t||r,s)}function Qv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$f,s)}function tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jf,s)}function ex(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qf,s)}function nx(i){switch(i){case 5126:return Fv;case 35664:return kv;case 35665:return Bv;case 35666:return zv;case 35674:return Gv;case 35675:return Vv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return $v;case 5125:return jv;case 36294:return Yv;case 36295:return Kv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function ix(i,t){i.uniform1fv(this.addr,t)}function sx(i,t){const e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function rx(i,t){const e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){const e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){const e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lx(i,t){const e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cx(i,t){const e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hx(i,t){i.uniform1iv(this.addr,t)}function ux(i,t){i.uniform2iv(this.addr,t)}function fx(i,t){i.uniform3iv(this.addr,t)}function dx(i,t){i.uniform4iv(this.addr,t)}function px(i,t){i.uniform1uiv(this.addr,t)}function mx(i,t){i.uniform2uiv(this.addr,t)}function gx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function vx(i,t,e){const n=this.cache,s=t.length,r=io(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Wf,r[a])}function xx(i,t,e){const n=this.cache,s=t.length,r=io(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$f,r[a])}function yx(i,t,e){const n=this.cache,s=t.length,r=io(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||jf,r[a])}function Mx(i,t,e){const n=this.cache,s=t.length,r=io(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qf,r[a])}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return Mx}}class bx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nx(e.type)}}class Ex{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}}class wx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function Zh(i,t){i.seq.push(t),i.map[t.id]=t}function Tx(i,t,e){const n=i.name,s=n.length;for(jo.lastIndex=0;;){const r=jo.exec(n),a=jo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zh(e,l===void 0?new bx(o,i,t):new Ex(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new wx(o),Zh(e,u)),e=u}}}class La{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Tx(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Qh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ax=37297;let Rx=0;function Cx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Lx(i){const t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(i);let n;switch(t===e?n="":t===Ga&&e===za?n="LinearDisplayP3ToLinearSRGB":t===za&&e===Ga&&(n="LinearSRGBToLinearDisplayP3"),i){case ni:case eo:return[n,"LinearTransferOETF"];case Ce:case ec:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function tu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cx(i.getShaderSource(t),a)}else return s}function Px(i,t){const e=Lx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Dx(i,t){let e;switch(t){case Cm:e="Linear";break;case Lm:e="Reinhard";break;case Pm:e="OptimizedCineon";break;case yf:e="ACESFilmic";break;case Im:e="AgX";break;case Dm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Ix(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Rs).join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Rs).join(`
`)}function Nx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ox(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rs(i){return i!==""}function eu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(Fx,Bx)}const kx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Bx(i,t){let e=Ot[t];if(e===void 0){const n=kx.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ll(e)}const zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(zx,Gx)}function Gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vs:case Hs:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function Xx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xf:t="ENVMAP_BLENDING_MULTIPLY";break;case Am:t="ENVMAP_BLENDING_MIX";break;case Rm:t="ENVMAP_BLENDING_ADD";break}return t}function qx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $x(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Vx(e),l=Hx(e),h=Wx(e),u=Xx(e),f=qx(e),d=e.isWebGL2?"":Ix(e),m=Ux(e),_=Nx(r),g=s.createProgram();let p,M,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Rs).join(`
`),p.length>0&&(p+=`
`),M=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Rs).join(`
`),M.length>0&&(M+=`
`)):(p=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),M=[d,su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Ot.tonemapping_pars_fragment:"",e.toneMapping!==vi?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Px("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Ll(a),a=eu(a,e),a=nu(a,e),o=Ll(o),o=eu(o,e),o=nu(o,e),a=iu(a),o=iu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const y=v+p+a,L=v+M+o,E=Qh(s,s.VERTEX_SHADER,y),T=Qh(s,s.FRAGMENT_SHADER,L);s.attachShader(g,E),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(N){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(g).trim(),A=s.getShaderInfoLog(E).trim(),D=s.getShaderInfoLog(T).trim();let O=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,T);else{const G=tu(s,E,"vertex"),k=tu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+G+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(A===""||D==="")&&(X=!1);X&&(N.diagnostics={runnable:O,programLog:z,vertexShader:{log:A,prefix:p},fragmentShader:{log:D,prefix:M}})}s.deleteShader(E),s.deleteShader(T),x=new La(s,g),S=Ox(s,g)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Ax)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=T,this}let jx=0;class Yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Kx(t),e.set(t,n)),n}}class Kx{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}}function Jx(i,t,e,n,s,r,a){const o=new ic,c=new Yx,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function g(x,S,R,N,z){const A=N.fog,D=z.geometry,O=x.isMeshStandardMaterial?N.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),G=X&&X.mapping===to?X.image.height:null,k=m[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=K!==void 0?K.length:0;let nt=0;D.morphAttributes.position!==void 0&&(nt=1),D.morphAttributes.normal!==void 0&&(nt=2),D.morphAttributes.color!==void 0&&(nt=3);let V,Y,Z,Q;if(k){const ze=Ln[k];V=ze.vertexShader,Y=ze.fragmentShader}else V=x.vertexShader,Y=x.fragmentShader,c.update(x),Z=c.getVertexShaderID(x),Q=c.getFragmentShaderID(x);const tt=i.getRenderTarget(),_t=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,gt=!!x.map,Pt=!!x.matcap,B=!!X,se=!!x.aoMap,mt=!!x.lightMap,bt=!!x.bumpMap,vt=!!x.normalMap,ue=!!x.displacementMap,kt=!!x.emissiveMap,C=!!x.metalnessMap,b=!!x.roughnessMap,W=x.anisotropy>0,st=x.clearcoat>0,it=x.iridescence>0,rt=x.sheen>0,xt=x.transmission>0,ht=W&&!!x.anisotropyMap,dt=st&&!!x.clearcoatMap,At=st&&!!x.clearcoatNormalMap,Bt=st&&!!x.clearcoatRoughnessMap,et=it&&!!x.iridescenceMap,Qt=it&&!!x.iridescenceThicknessMap,Xt=rt&&!!x.sheenColorMap,Lt=rt&&!!x.sheenRoughnessMap,St=!!x.specularMap,pt=!!x.specularColorMap,Nt=!!x.specularIntensityMap,Jt=xt&&!!x.transmissionMap,ge=xt&&!!x.thicknessMap,Gt=!!x.gradientMap,at=!!x.alphaMap,U=x.alphaTest>0,lt=!!x.alphaHash,ct=!!x.extensions,Rt=!!D.attributes.uv1,Et=!!D.attributes.uv2,re=!!D.attributes.uv3;let ae=vi;return x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ae=i.toneMapping),{isWebGL2:h,shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:V,fragmentShader:Y,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Mt,instancing:_t,instancingColor:_t&&z.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ni,map:gt,matcap:Pt,envMap:B,envMapMode:B&&X.mapping,envMapCubeUVHeight:G,aoMap:se,lightMap:mt,bumpMap:bt,normalMap:vt,displacementMap:f&&ue,emissiveMap:kt,normalMapObjectSpace:vt&&x.normalMapType===$m,normalMapTangentSpace:vt&&x.normalMapType===Lf,metalnessMap:C,roughnessMap:b,anisotropy:W,anisotropyMap:ht,clearcoat:st,clearcoatMap:dt,clearcoatNormalMap:At,clearcoatRoughnessMap:Bt,iridescence:it,iridescenceMap:et,iridescenceThicknessMap:Qt,sheen:rt,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:St,specularColorMap:pt,specularIntensityMap:Nt,transmission:xt,transmissionMap:Jt,thicknessMap:ge,gradientMap:Gt,opaque:x.transparent===!1&&x.blending===Us,alphaMap:at,alphaTest:U,alphaHash:lt,combine:x.combine,mapUv:gt&&_(x.map.channel),aoMapUv:se&&_(x.aoMap.channel),lightMapUv:mt&&_(x.lightMap.channel),bumpMapUv:bt&&_(x.bumpMap.channel),normalMapUv:vt&&_(x.normalMap.channel),displacementMapUv:ue&&_(x.displacementMap.channel),emissiveMapUv:kt&&_(x.emissiveMap.channel),metalnessMapUv:C&&_(x.metalnessMap.channel),roughnessMapUv:b&&_(x.roughnessMap.channel),anisotropyMapUv:ht&&_(x.anisotropyMap.channel),clearcoatMapUv:dt&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:At&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(x.sheenRoughnessMap.channel),specularMapUv:St&&_(x.specularMap.channel),specularColorMapUv:pt&&_(x.specularColorMap.channel),specularIntensityMapUv:Nt&&_(x.specularIntensityMap.channel),transmissionMapUv:Jt&&_(x.transmissionMap.channel),thicknessMapUv:ge&&_(x.thicknessMap.channel),alphaMapUv:at&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||W),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Rt,vertexUv2s:Et,vertexUv3s:re,pointsUvs:z.isPoints===!0&&!!D.attributes.uv&&(gt||at),fog:!!A,useFog:x.fog===!0,fogExp2:A&&A.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,useLegacyLights:i._useLegacyLights,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fe,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ct&&x.extensions.derivatives===!0,extensionFragDepth:ct&&x.extensions.fragDepth===!0,extensionDrawBuffers:ct&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&x.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function p(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(M(S,x),v(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function M(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function v(x,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function y(x){const S=m[x.type];let R;if(S){const N=Ln[S];R=I0.clone(N.uniforms)}else R=x.uniforms;return R}function L(x,S){let R;for(let N=0,z=l.length;N<z;N++){const A=l[N];if(A.cacheKey===S){R=A,++R.usedTimes;break}}return R===void 0&&(R=new $x(i,S,x,r),l.push(R)),R}function E(x){if(--x.usedTimes===0){const S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),x.destroy()}}function T(x){c.remove(x)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:E,releaseShaderCache:T,programs:l,dispose:P}}function Zx(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function au(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Qx),n.length>1&&n.sort(f||ru),s.length>1&&s.sort(f||ru)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function ty(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new au,i.set(n,[a])):s>=r.length?(a=new au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ey(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ft};break;case"SpotLight":e={position:new I,direction:new I,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function ny(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let iy=0;function sy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ry(i,t){const e=new ey,n=ny(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);const r=new I,a=new qt,o=new qt;function c(h,u){let f=0,d=0,m=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let _=0,g=0,p=0,M=0,v=0,y=0,L=0,E=0,T=0,P=0,x=0;h.sort(sy);const S=u===!0?Math.PI:1;for(let N=0,z=h.length;N<z;N++){const A=h[N],D=A.color,O=A.intensity,X=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=D.r*O*S,d+=D.g*O*S,m+=D.b*O*S;else if(A.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(A.sh.coefficients[k],O);x++}else if(A.isDirectionalLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity*S),A.castShadow){const K=A.shadow,$=n.get(A);$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,s.directionalShadow[_]=$,s.directionalShadowMap[_]=G,s.directionalShadowMatrix[_]=A.shadow.matrix,y++}s.directional[_]=k,_++}else if(A.isSpotLight){const k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(D).multiplyScalar(O*S),k.distance=X,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,s.spot[p]=k;const K=A.shadow;if(A.map&&(s.spotLightMap[T]=A.map,T++,K.updateMatrices(A),A.castShadow&&P++),s.spotLightMatrix[p]=K.matrix,A.castShadow){const $=n.get(A);$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,s.spotShadow[p]=$,s.spotShadowMap[p]=G,E++}p++}else if(A.isRectAreaLight){const k=e.get(A);k.color.copy(D).multiplyScalar(O),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),s.rectArea[M]=k,M++}else if(A.isPointLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity*S),k.distance=A.distance,k.decay=A.decay,A.castShadow){const K=A.shadow,$=n.get(A);$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,s.pointShadow[g]=$,s.pointShadowMap[g]=G,s.pointShadowMatrix[g]=A.shadow.matrix,L++}s.point[g]=k,g++}else if(A.isHemisphereLight){const k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(O*S),k.groundColor.copy(A.groundColor).multiplyScalar(O*S),s.hemi[v]=k,v++}}M>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=m;const R=s.hash;(R.directionalLength!==_||R.pointLength!==g||R.spotLength!==p||R.rectAreaLength!==M||R.hemiLength!==v||R.numDirectionalShadows!==y||R.numPointShadows!==L||R.numSpotShadows!==E||R.numSpotMaps!==T||R.numLightProbes!==x)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=M,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=E+T-P,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=x,R.directionalLength=_,R.pointLength=g,R.spotLength=p,R.rectAreaLength=M,R.hemiLength=v,R.numDirectionalShadows=y,R.numPointShadows=L,R.numSpotShadows=E,R.numSpotMaps=T,R.numLightProbes=x,s.version=iy++)}function l(h,u){let f=0,d=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){const y=h[M];if(y.isDirectionalLight){const L=s.directional[f];L.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),f++}else if(y.isSpotLight){const L=s.spot[m];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const L=s.rectArea[_];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(p),o.identity(),a.copy(y.matrixWorld),a.premultiply(p),o.extractRotation(a),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const L=s.point[d];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const L=s.hemi[g];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(p),g++}}}return{setup:c,setupView:l,state:s}}function ou(i,t){const e=new ry(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ay(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let c;return o===void 0?(c=new ou(i,t),e.set(r,[c])):a>=o.length?(c=new ou(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}class oy extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ly extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`;function uy(i,t,e){let n=new rc;const s=new ut,r=new ut,a=new ie,o=new oy({depthPacking:qm}),c=new ly,l={},h=e.maxTextureSize,u={[Mi]:Ye,[Ye]:Mi,[Fe]:Fe},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:cy,fragmentShader:hy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Pe;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new le(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let p=this.type;this.render=function(E,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const x=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(_i),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=p!==Xn&&this.type===Xn,A=p===Xn&&this.type!==Xn;for(let D=0,O=E.length;D<O;D++){const X=E[D],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const k=G.getFrameExtents();if(s.multiply(k),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,G.mapSize.y=r.y)),G.map===null||z===!0||A===!0){const $=this.type!==Xn?{minFilter:De,magFilter:De}:{};G.map!==null&&G.map.dispose(),G.map=new Ji(s.x,s.y,$),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const K=G.getViewportCount();for(let $=0;$<K;$++){const nt=G.getViewport($);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),N.viewport(a),G.updateMatrices(X,$),n=G.getFrustum(),y(T,P,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Xn&&M(G,P),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(x,S,R)};function M(E,T){const P=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ji(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,P,d,_,null)}function v(E,T,P,x){let S=null;const R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)S=R;else if(S=P.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=S.uuid,z=T.uuid;let A=l[N];A===void 0&&(A={},l[N]=A);let D=A[z];D===void 0&&(D=S.clone(),A[z]=D,T.addEventListener("dispose",L)),S=D}if(S.visible=T.visible,S.wireframe=T.wireframe,x===Xn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=i.properties.get(S);N.light=P}return S}function y(E,T,P,x,S){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const z=t.update(E),A=E.material;if(Array.isArray(A)){const D=z.groups;for(let O=0,X=D.length;O<X;O++){const G=D[O],k=A[G.materialIndex];if(k&&k.visible){const K=v(E,k,x,S);E.onBeforeShadow(i,E,T,P,z,K,G),i.renderBufferDirect(P,null,z,K,E,G),E.onAfterShadow(i,E,T,P,z,K,G)}}}else if(A.visible){const D=v(E,A,x,S);E.onBeforeShadow(i,E,T,P,z,D,null),i.renderBufferDirect(P,null,z,D,E,null),E.onAfterShadow(i,E,T,P,z,D,null)}}const N=E.children;for(let z=0,A=N.length;z<A;z++)y(N[z],T,P,x,S)}function L(E){E.target.removeEventListener("dispose",L);for(const P in l){const x=l[P],S=E.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function fy(i,t,e){const n=e.isWebGL2;function s(){let U=!1;const lt=new ie;let ct=null;const Rt=new ie(0,0,0,0);return{setMask:function(Et){ct!==Et&&!U&&(i.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){U=Et},setClear:function(Et,re,ae,we,ze){ze===!0&&(Et*=we,re*=we,ae*=we),lt.set(Et,re,ae,we),Rt.equals(lt)===!1&&(i.clearColor(Et,re,ae,we),Rt.copy(lt))},reset:function(){U=!1,ct=null,Rt.set(-1,0,0,0)}}}function r(){let U=!1,lt=null,ct=null,Rt=null;return{setTest:function(Et){Et?Mt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!U&&(i.depthMask(Et),lt=Et)},setFunc:function(Et){if(ct!==Et){switch(Et){case ym:i.depthFunc(i.NEVER);break;case Mm:i.depthFunc(i.ALWAYS);break;case Sm:i.depthFunc(i.LESS);break;case Na:i.depthFunc(i.LEQUAL);break;case bm:i.depthFunc(i.EQUAL);break;case Em:i.depthFunc(i.GEQUAL);break;case wm:i.depthFunc(i.GREATER);break;case Tm:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Et}},setLocked:function(Et){U=Et},setClear:function(Et){Rt!==Et&&(i.clearDepth(Et),Rt=Et)},reset:function(){U=!1,lt=null,ct=null,Rt=null}}}function a(){let U=!1,lt=null,ct=null,Rt=null,Et=null,re=null,ae=null,we=null,ze=null;return{setTest:function(oe){U||(oe?Mt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(oe){lt!==oe&&!U&&(i.stencilMask(oe),lt=oe)},setFunc:function(oe,Ge,Tn){(ct!==oe||Rt!==Ge||Et!==Tn)&&(i.stencilFunc(oe,Ge,Tn),ct=oe,Rt=Ge,Et=Tn)},setOp:function(oe,Ge,Tn){(re!==oe||ae!==Ge||we!==Tn)&&(i.stencilOp(oe,Ge,Tn),re=oe,ae=Ge,we=Tn)},setLocked:function(oe){U=oe},setClear:function(oe){ze!==oe&&(i.clearStencil(oe),ze=oe)},reset:function(){U=!1,lt=null,ct=null,Rt=null,Et=null,re=null,ae=null,we=null,ze=null}}}const o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap;let f={},d={},m=new WeakMap,_=[],g=null,p=!1,M=null,v=null,y=null,L=null,E=null,T=null,P=null,x=new Ft(0,0,0),S=0,R=!1,N=null,z=null,A=null,D=null,O=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,k=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=k>=1):K.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=k>=2);let $=null,nt={};const V=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),Z=new ie().fromArray(V),Q=new ie().fromArray(Y);function tt(U,lt,ct,Rt){const Et=new Uint8Array(4),re=i.createTexture();i.bindTexture(U,re),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<ct;ae++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(lt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(lt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return re}const _t={};_t[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(_t[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Mt(i.DEPTH_TEST),c.setFunc(Na),kt(!1),C(Gc),Mt(i.CULL_FACE),vt(_i);function Mt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function gt(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function Pt(U,lt){return d[U]!==lt?(i.bindFramebuffer(U,lt),d[U]=lt,n&&(U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt)),!0):!1}function B(U,lt){let ct=_,Rt=!1;if(U)if(ct=m.get(lt),ct===void 0&&(ct=[],m.set(lt,ct)),U.isWebGLMultipleRenderTargets){const Et=U.texture;if(ct.length!==Et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let re=0,ae=Et.length;re<ae;re++)ct[re]=i.COLOR_ATTACHMENT0+re;ct.length=Et.length,Rt=!0}}else ct[0]!==i.COLOR_ATTACHMENT0&&(ct[0]=i.COLOR_ATTACHMENT0,Rt=!0);else ct[0]!==i.BACK&&(ct[0]=i.BACK,Rt=!0);Rt&&(e.isWebGL2?i.drawBuffers(ct):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ct))}function se(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const mt={[Oi]:i.FUNC_ADD,[rm]:i.FUNC_SUBTRACT,[am]:i.FUNC_REVERSE_SUBTRACT};if(n)mt[Wc]=i.MIN,mt[Xc]=i.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(mt[Wc]=U.MIN_EXT,mt[Xc]=U.MAX_EXT)}const bt={[om]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[dm]:i.DST_COLOR,[um]:i.DST_ALPHA,[hm]:i.ONE_MINUS_SRC_COLOR,[Sl]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[_m]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[xm]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(U,lt,ct,Rt,Et,re,ae,we,ze,oe){if(U===_i){p===!0&&(gt(i.BLEND),p=!1);return}if(p===!1&&(Mt(i.BLEND),p=!0),U!==sm){if(U!==M||oe!==R){if((v!==Oi||E!==Oi)&&(i.blendEquation(i.FUNC_ADD),v=Oi,E=Oi),oe)switch(U){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yl:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,L=null,T=null,P=null,x.set(0,0,0),S=0,M=U,R=oe}return}Et=Et||lt,re=re||ct,ae=ae||Rt,(lt!==v||Et!==E)&&(i.blendEquationSeparate(mt[lt],mt[Et]),v=lt,E=Et),(ct!==y||Rt!==L||re!==T||ae!==P)&&(i.blendFuncSeparate(bt[ct],bt[Rt],bt[re],bt[ae]),y=ct,L=Rt,T=re,P=ae),(we.equals(x)===!1||ze!==S)&&(i.blendColor(we.r,we.g,we.b,ze),x.copy(we),S=ze),M=U,R=!1}function ue(U,lt){U.side===Fe?gt(i.CULL_FACE):Mt(i.CULL_FACE);let ct=U.side===Ye;lt&&(ct=!ct),kt(ct),U.blending===Us&&U.transparent===!1?vt(_i):vt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);const Rt=U.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),W(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function C(U){U!==nm?(Mt(i.CULL_FACE),U!==z&&(U===Gc?i.cullFace(i.BACK):U===im?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),z=U}function b(U){U!==A&&(G&&i.lineWidth(U),A=U)}function W(U,lt,ct){U?(Mt(i.POLYGON_OFFSET_FILL),(D!==lt||O!==ct)&&(i.polygonOffset(lt,ct),D=lt,O=ct)):gt(i.POLYGON_OFFSET_FILL)}function st(U){U?Mt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function it(U){U===void 0&&(U=i.TEXTURE0+X-1),$!==U&&(i.activeTexture(U),$=U)}function rt(U,lt,ct){ct===void 0&&($===null?ct=i.TEXTURE0+X-1:ct=$);let Rt=nt[ct];Rt===void 0&&(Rt={type:void 0,texture:void 0},nt[ct]=Rt),(Rt.type!==U||Rt.texture!==lt)&&($!==ct&&(i.activeTexture(ct),$=ct),i.bindTexture(U,lt||_t[U]),Rt.type=U,Rt.texture=lt)}function xt(){const U=nt[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function Jt(U){Q.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function ge(U,lt){let ct=u.get(lt);ct===void 0&&(ct=new WeakMap,u.set(lt,ct));let Rt=ct.get(U);Rt===void 0&&(Rt=i.getUniformBlockIndex(lt,U.name),ct.set(U,Rt))}function Gt(U,lt){const Rt=u.get(lt).get(U);h.get(lt)!==Rt&&(i.uniformBlockBinding(lt,Rt,U.__bindingPointIndex),h.set(lt,Rt))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},$=null,nt={},d={},m=new WeakMap,_=[],g=null,p=!1,M=null,v=null,y=null,L=null,E=null,T=null,P=null,x=new Ft(0,0,0),S=0,R=!1,N=null,z=null,A=null,D=null,O=null,Z.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Mt,disable:gt,bindFramebuffer:Pt,drawBuffers:B,useProgram:se,setBlending:vt,setMaterial:ue,setFlipSided:kt,setCullFace:C,setLineWidth:b,setPolygonOffset:W,setScissorTest:st,activeTexture:it,bindTexture:rt,unbindTexture:xt,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:St,texImage3D:pt,updateUBOMapping:ge,uniformBlockBinding:Gt,texStorage2D:Xt,texStorage3D:Lt,texSubImage2D:At,texSubImage3D:Bt,compressedTexSubImage2D:et,compressedTexSubImage3D:Qt,scissor:Nt,viewport:Jt,reset:at}}function dy(i,t,e,n,s,r,a){const o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):Rr("canvas")}function _(C,b,W,st){let it=1;if((C.width>st||C.height>st)&&(it=st/Math.max(C.width,C.height)),it<1||b===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){const rt=b?Ha:Math.floor,xt=rt(it*C.width),ht=rt(it*C.height);u===void 0&&(u=m(xt,ht));const dt=W?m(xt,ht):u;return dt.width=xt,dt.height=ht,dt.getContext("2d").drawImage(C,0,0,xt,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+xt+"x"+ht+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function g(C){return Rl(C.width)&&Rl(C.height)}function p(C){return o?!1:C.wrapS!==En||C.wrapT!==En||C.minFilter!==De&&C.minFilter!==en}function M(C,b){return C.generateMipmaps&&b&&C.minFilter!==De&&C.minFilter!==en}function v(C){i.generateMipmap(C)}function y(C,b,W,st,it=!1){if(o===!1)return b;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt=b;if(b===i.RED&&(W===i.FLOAT&&(rt=i.R32F),W===i.HALF_FLOAT&&(rt=i.R16F),W===i.UNSIGNED_BYTE&&(rt=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(rt=i.R8UI),W===i.UNSIGNED_SHORT&&(rt=i.R16UI),W===i.UNSIGNED_INT&&(rt=i.R32UI),W===i.BYTE&&(rt=i.R8I),W===i.SHORT&&(rt=i.R16I),W===i.INT&&(rt=i.R32I)),b===i.RG&&(W===i.FLOAT&&(rt=i.RG32F),W===i.HALF_FLOAT&&(rt=i.RG16F),W===i.UNSIGNED_BYTE&&(rt=i.RG8)),b===i.RGBA){const xt=it?Ba:ne.getTransfer(st);W===i.FLOAT&&(rt=i.RGBA32F),W===i.HALF_FLOAT&&(rt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(rt=xt===ce?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function L(C,b,W){return M(C,W)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==en?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function E(C){return C===De||C===$c||C===yo?i.NEAREST:i.LINEAR}function T(C){const b=C.target;b.removeEventListener("dispose",T),x(b),b.isVideoTexture&&h.delete(b)}function P(C){const b=C.target;b.removeEventListener("dispose",P),R(b)}function x(C){const b=n.get(C);if(b.__webglInit===void 0)return;const W=C.source,st=f.get(W);if(st){const it=st[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(C),Object.keys(st).length===0&&f.delete(W)}n.remove(C)}function S(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const W=C.source,st=f.get(W);delete st[b.__cacheKey],a.memory.textures--}function R(C){const b=C.texture,W=n.get(C),st=n.get(b);if(st.__webglTexture!==void 0&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(W.__webglFramebuffer[it]))for(let rt=0;rt<W.__webglFramebuffer[it].length;rt++)i.deleteFramebuffer(W.__webglFramebuffer[it][rt]);else i.deleteFramebuffer(W.__webglFramebuffer[it]);W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer[it])}else{if(Array.isArray(W.__webglFramebuffer))for(let it=0;it<W.__webglFramebuffer.length;it++)i.deleteFramebuffer(W.__webglFramebuffer[it]);else i.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&i.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let it=0;it<W.__webglColorRenderbuffer.length;it++)W.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(W.__webglColorRenderbuffer[it]);W.__webglDepthRenderbuffer&&i.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let it=0,rt=b.length;it<rt;it++){const xt=n.get(b[it]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(b[it])}n.remove(b),n.remove(C)}let N=0;function z(){N=0}function A(){const C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function D(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function O(C,b){const W=n.get(C);if(C.isVideoTexture&&ue(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,C,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function X(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function G(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function k(C,b){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Q(W,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}const K={[Oa]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},$={[De]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Nm]:i.LINEAR_MIPMAP_NEAREST,[Tr]:i.LINEAR_MIPMAP_LINEAR},nt={[jm]:i.NEVER,[t0]:i.ALWAYS,[Ym]:i.LESS,[Pf]:i.LEQUAL,[Km]:i.EQUAL,[Qm]:i.GEQUAL,[Jm]:i.GREATER,[Zm]:i.NOTEQUAL};function V(C,b,W){if(W?(i.texParameteri(C,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[b.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==En||b.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,E(b.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,E(b.minFilter)),b.minFilter!==De&&b.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const st=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===De||b.minFilter!==yo&&b.minFilter!==Tr||b.type===Zn&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===Ar&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function Y(C,b){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const st=b.source;let it=f.get(st);it===void 0&&(it={},f.set(st,it));const rt=D(b);if(rt!==C.__cacheKey){it[rt]===void 0&&(it[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[rt].usedTimes++;const xt=it[C.__cacheKey];xt!==void 0&&(it[C.__cacheKey].usedTimes--,xt.usedTimes===0&&S(b)),C.__cacheKey=rt,C.__webglTexture=it[rt].texture}return W}function Z(C,b,W){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);const it=Y(C,b),rt=b.source;e.bindTexture(st,C.__webglTexture,i.TEXTURE0+W);const xt=n.get(rt);if(rt.version!==xt.__version||it===!0){e.activeTexture(i.TEXTURE0+W);const ht=ne.getPrimaries(ne.workingColorSpace),dt=b.colorSpace===nn?null:ne.getPrimaries(b.colorSpace),At=b.colorSpace===nn||ht===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Bt=p(b)&&g(b.image)===!1;let et=_(b.image,Bt,!1,s.maxTextureSize);et=kt(b,et);const Qt=g(et)||o,Xt=r.convert(b.format,b.colorSpace);let Lt=r.convert(b.type),St=y(b.internalFormat,Xt,Lt,b.colorSpace,b.isVideoTexture);V(st,b,Qt);let pt;const Nt=b.mipmaps,Jt=o&&b.isVideoTexture!==!0&&St!==Rf,ge=xt.__version===void 0||it===!0,Gt=L(b,et,Qt);if(b.isDepthTexture)St=i.DEPTH_COMPONENT,o?b.type===Zn?St=i.DEPTH_COMPONENT32F:b.type===ui?St=i.DEPTH_COMPONENT24:b.type===Hi?St=i.DEPTH24_STENCIL8:St=i.DEPTH_COMPONENT16:b.type===Zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Wi&&St===i.DEPTH_COMPONENT&&b.type!==tc&&b.type!==ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=ui,Lt=r.convert(b.type)),b.format===Ws&&St===i.DEPTH_COMPONENT&&(St=i.DEPTH_STENCIL,b.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Hi,Lt=r.convert(b.type))),ge&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,St,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,St,et.width,et.height,0,Xt,Lt,null));else if(b.isDataTexture)if(Nt.length>0&&Qt){Jt&&ge&&e.texStorage2D(i.TEXTURE_2D,Gt,St,Nt[0].width,Nt[0].height);for(let at=0,U=Nt.length;at<U;at++)pt=Nt[at],Jt?e.texSubImage2D(i.TEXTURE_2D,at,0,0,pt.width,pt.height,Xt,Lt,pt.data):e.texImage2D(i.TEXTURE_2D,at,St,pt.width,pt.height,0,Xt,Lt,pt.data);b.generateMipmaps=!1}else Jt?(ge&&e.texStorage2D(i.TEXTURE_2D,Gt,St,et.width,et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,Xt,Lt,et.data)):e.texImage2D(i.TEXTURE_2D,0,St,et.width,et.height,0,Xt,Lt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Jt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,St,Nt[0].width,Nt[0].height,et.depth);for(let at=0,U=Nt.length;at<U;at++)pt=Nt[at],b.format!==dn?Xt!==null?Jt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,et.depth,Xt,pt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,St,pt.width,pt.height,et.depth,0,pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,et.depth,Xt,Lt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,St,pt.width,pt.height,et.depth,0,Xt,Lt,pt.data)}else{Jt&&ge&&e.texStorage2D(i.TEXTURE_2D,Gt,St,Nt[0].width,Nt[0].height);for(let at=0,U=Nt.length;at<U;at++)pt=Nt[at],b.format!==dn?Xt!==null?Jt?e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,pt.width,pt.height,Xt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,St,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?e.texSubImage2D(i.TEXTURE_2D,at,0,0,pt.width,pt.height,Xt,Lt,pt.data):e.texImage2D(i.TEXTURE_2D,at,St,pt.width,pt.height,0,Xt,Lt,pt.data)}else if(b.isDataArrayTexture)Jt?(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,St,et.width,et.height,et.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Xt,Lt,et.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,et.width,et.height,et.depth,0,Xt,Lt,et.data);else if(b.isData3DTexture)Jt?(ge&&e.texStorage3D(i.TEXTURE_3D,Gt,St,et.width,et.height,et.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Xt,Lt,et.data)):e.texImage3D(i.TEXTURE_3D,0,St,et.width,et.height,et.depth,0,Xt,Lt,et.data);else if(b.isFramebufferTexture){if(ge)if(Jt)e.texStorage2D(i.TEXTURE_2D,Gt,St,et.width,et.height);else{let at=et.width,U=et.height;for(let lt=0;lt<Gt;lt++)e.texImage2D(i.TEXTURE_2D,lt,St,at,U,0,Xt,Lt,null),at>>=1,U>>=1}}else if(Nt.length>0&&Qt){Jt&&ge&&e.texStorage2D(i.TEXTURE_2D,Gt,St,Nt[0].width,Nt[0].height);for(let at=0,U=Nt.length;at<U;at++)pt=Nt[at],Jt?e.texSubImage2D(i.TEXTURE_2D,at,0,0,Xt,Lt,pt):e.texImage2D(i.TEXTURE_2D,at,St,Xt,Lt,pt);b.generateMipmaps=!1}else Jt?(ge&&e.texStorage2D(i.TEXTURE_2D,Gt,St,et.width,et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,Lt,et)):e.texImage2D(i.TEXTURE_2D,0,St,Xt,Lt,et);M(b,Qt)&&v(st),xt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Q(C,b,W){if(b.image.length!==6)return;const st=Y(C,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);const rt=n.get(it);if(it.version!==rt.__version||st===!0){e.activeTexture(i.TEXTURE0+W);const xt=ne.getPrimaries(ne.workingColorSpace),ht=b.colorSpace===nn?null:ne.getPrimaries(b.colorSpace),dt=b.colorSpace===nn||xt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const At=b.isCompressedTexture||b.image[0].isCompressedTexture,Bt=b.image[0]&&b.image[0].isDataTexture,et=[];for(let at=0;at<6;at++)!At&&!Bt?et[at]=_(b.image[at],!1,!0,s.maxCubemapSize):et[at]=Bt?b.image[at].image:b.image[at],et[at]=kt(b,et[at]);const Qt=et[0],Xt=g(Qt)||o,Lt=r.convert(b.format,b.colorSpace),St=r.convert(b.type),pt=y(b.internalFormat,Lt,St,b.colorSpace),Nt=o&&b.isVideoTexture!==!0,Jt=rt.__version===void 0||st===!0;let ge=L(b,Qt,Xt);V(i.TEXTURE_CUBE_MAP,b,Xt);let Gt;if(At){Nt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,pt,Qt.width,Qt.height);for(let at=0;at<6;at++){Gt=et[at].mipmaps;for(let U=0;U<Gt.length;U++){const lt=Gt[U];b.format!==dn?Lt!==null?Nt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,0,0,lt.width,lt.height,Lt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,pt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,0,0,lt.width,lt.height,Lt,St,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U,pt,lt.width,lt.height,0,Lt,St,lt.data)}}}else{Gt=b.mipmaps,Nt&&Jt&&(Gt.length>0&&ge++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,pt,et[0].width,et[0].height));for(let at=0;at<6;at++)if(Bt){Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,et[at].width,et[at].height,Lt,St,et[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,pt,et[at].width,et[at].height,0,Lt,St,et[at].data);for(let U=0;U<Gt.length;U++){const ct=Gt[U].image[at].image;Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,0,0,ct.width,ct.height,Lt,St,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,pt,ct.width,ct.height,0,Lt,St,ct.data)}}else{Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Lt,St,et[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,pt,Lt,St,et[at]);for(let U=0;U<Gt.length;U++){const lt=Gt[U];Nt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,0,0,Lt,St,lt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,U+1,pt,Lt,St,lt.image[at])}}}M(b,Xt)&&v(i.TEXTURE_CUBE_MAP),rt.__version=it.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function tt(C,b,W,st,it,rt){const xt=r.convert(W.format,W.colorSpace),ht=r.convert(W.type),dt=y(W.internalFormat,xt,ht,W.colorSpace);if(!n.get(b).__hasExternalTextures){const Bt=Math.max(1,b.width>>rt),et=Math.max(1,b.height>>rt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,rt,dt,Bt,et,b.depth,0,xt,ht,null):e.texImage2D(it,rt,dt,Bt,et,0,xt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),vt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,it,n.get(W).__webglTexture,0,bt(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,it,n.get(W).__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(C,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer&&!b.stencilBuffer){let st=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(W||vt(b)){const it=b.depthTexture;it&&it.isDepthTexture&&(it.type===Zn?st=i.DEPTH_COMPONENT32F:it.type===ui&&(st=i.DEPTH_COMPONENT24));const rt=bt(b);vt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,st,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,st,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(b.depthBuffer&&b.stencilBuffer){const st=bt(b);W&&vt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,i.DEPTH24_STENCIL8,b.width,b.height):vt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{const st=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let it=0;it<st.length;it++){const rt=st[it],xt=r.convert(rt.format,rt.colorSpace),ht=r.convert(rt.type),dt=y(rt.internalFormat,xt,ht,rt.colorSpace),At=bt(b);W&&vt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,dt,b.width,b.height):vt(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);const st=n.get(b.depthTexture).__webglTexture,it=bt(b);if(b.depthTexture.format===Wi)vt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(b.depthTexture.format===Ws)vt(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function gt(C){const b=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Mt(b.__webglFramebuffer,C)}else if(W){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]=i.createRenderbuffer(),_t(b.__webglDepthbuffer[st],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),_t(b.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,b,W){const st=n.get(C);b!==void 0&&tt(st.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&gt(C)}function B(C){const b=C.texture,W=n.get(C),st=n.get(b);C.addEventListener("dispose",P),C.isWebGLMultipleRenderTargets!==!0&&(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,a.memory.textures++);const it=C.isWebGLCubeRenderTarget===!0,rt=C.isWebGLMultipleRenderTargets===!0,xt=g(C)||o;if(it){W.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(o&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[ht]=[];for(let dt=0;dt<b.mipmaps.length;dt++)W.__webglFramebuffer[ht][dt]=i.createFramebuffer()}else W.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)W.__webglFramebuffer[ht]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(rt)if(s.drawBuffers){const ht=C.texture;for(let dt=0,At=ht.length;dt<At;dt++){const Bt=n.get(ht[dt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&vt(C)===!1){const ht=rt?b:[b];W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<ht.length;dt++){const At=ht[dt];W.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);const Bt=r.convert(At.format,At.colorSpace),et=r.convert(At.type),Qt=y(At.internalFormat,Bt,et,At.colorSpace,C.isXRRenderTarget===!0),Xt=bt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Qt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),V(i.TEXTURE_CUBE_MAP,b,xt);for(let ht=0;ht<6;ht++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)tt(W.__webglFramebuffer[ht][dt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else tt(W.__webglFramebuffer[ht],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);M(b,xt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){const ht=C.texture;for(let dt=0,At=ht.length;dt<At;dt++){const Bt=ht[dt],et=n.get(Bt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),V(i.TEXTURE_2D,Bt,xt),tt(W.__webglFramebuffer,C,Bt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),M(Bt,xt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ht,st.__webglTexture),V(ht,b,xt),o&&b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)tt(W.__webglFramebuffer[dt],C,b,i.COLOR_ATTACHMENT0,ht,dt);else tt(W.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ht,0);M(b,xt)&&v(ht),e.unbindTexture()}C.depthBuffer&&gt(C)}function se(C){const b=g(C)||o,W=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let st=0,it=W.length;st<it;st++){const rt=W[st];if(M(rt,b)){const xt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ht=n.get(rt).__webglTexture;e.bindTexture(xt,ht),v(xt),e.unbindTexture()}}}function mt(C){if(o&&C.samples>0&&vt(C)===!1){const b=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],W=C.width,st=C.height;let it=i.COLOR_BUFFER_BIT;const rt=[],xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(C),dt=C.isWebGLMultipleRenderTargets===!0;if(dt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let At=0;At<b.length;At++){rt.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&rt.push(xt);const Bt=ht.__ignoreDepthValues!==void 0?ht.__ignoreDepthValues:!1;if(Bt===!1&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),dt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[At]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xt])),dt){const et=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,it,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,ht.__webglColorRenderbuffer[At]);const Bt=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}}function bt(C){return Math.min(s.maxSamples,C.samples)}function vt(C){const b=n.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ue(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function kt(C,b){const W=C.colorSpace,st=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Al||W!==ni&&W!==nn&&(ne.getTransfer(W)===ce?o===!1?t.has("EXT_sRGB")===!0&&st===dn?(C.format=Al,C.minFilter=en,C.generateMipmaps=!1):b=If.sRGBToLinear(b):(st!==dn||it!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}this.allocateTextureUnit=A,this.resetTextureUnits=z,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=Pt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=vt}function py(i,t,e){const n=e.isWebGL2;function s(r,a=nn){let o;const c=ne.getTransfer(a);if(r===xi)return i.UNSIGNED_BYTE;if(r===bf)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ef)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Om)return i.BYTE;if(r===Fm)return i.SHORT;if(r===tc)return i.UNSIGNED_SHORT;if(r===Sf)return i.INT;if(r===ui)return i.UNSIGNED_INT;if(r===Zn)return i.FLOAT;if(r===Ar)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===km)return i.ALPHA;if(r===dn)return i.RGBA;if(r===Bm)return i.LUMINANCE;if(r===zm)return i.LUMINANCE_ALPHA;if(r===Wi)return i.DEPTH_COMPONENT;if(r===Ws)return i.DEPTH_STENCIL;if(r===Al)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Gm)return i.RED;if(r===wf)return i.RED_INTEGER;if(r===Vm)return i.RG;if(r===Tf)return i.RG_INTEGER;if(r===Af)return i.RGBA_INTEGER;if(r===Mo||r===So||r===bo||r===Eo)if(c===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Mo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===So)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Mo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===So)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Eo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jc||r===Yc||r===Kc||r===Jc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===jc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Kc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Jc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rf)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Zc||r===Qc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Zc)return c===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Qc)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===th||r===eh||r===nh||r===ih||r===sh||r===rh||r===ah||r===oh||r===lh||r===ch||r===hh||r===uh||r===fh||r===dh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===th)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===eh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===nh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ih)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===sh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===rh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ah)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===oh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===lh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ch)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===uh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===dh)return c===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wo||r===ph||r===mh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===wo)return c===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ph)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===mh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Hm||r===gh||r===_h||r===vh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===wo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===gh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_h)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class my extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Bi extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gy={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class _y extends Ys{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const _=e.getContextAttributes();let g=null,p=null;const M=[],v=[],y=new ut;let L=null;const E=new ke;E.layers.enable(1),E.viewport=new ie;const T=new ke;T.layers.enable(2),T.viewport=new ie;const P=[E,T],x=new my;x.layers.enable(1),x.layers.enable(2);let S=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=M[V];return Y===void 0&&(Y=new Yo,M[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=M[V];return Y===void 0&&(Y=new Yo,M[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=M[V];return Y===void 0&&(Y=new Yo,M[V]=Y),Y.getHandSpace()};function N(V){const Y=v.indexOf(V.inputSource);if(Y===-1)return;const Z=M[Y];Z!==void 0&&(Z.update(V.inputSource,V.frame,l||a),Z.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",A);for(let V=0;V<M.length;V++){const Y=v[V];Y!==null&&(v[V]=null,M[V].disconnect(Y))}S=null,R=null,t.setRenderTarget(g),d=null,f=null,u=null,s=null,p=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",A),_.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Y={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Ji(d.framebufferWidth,d.framebufferHeight,{format:dn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Y=null,Z=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?Ws:Wi,Z=_.stencil?Hi:ui);const tt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Ji(f.textureWidth,f.textureHeight,{format:dn,type:xi,depthTexture:new Hf(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const _t=t.properties.get(p);_t.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function A(V){for(let Y=0;Y<V.removed.length;Y++){const Z=V.removed[Y],Q=v.indexOf(Z);Q>=0&&(v[Q]=null,M[Q].disconnect(Z))}for(let Y=0;Y<V.added.length;Y++){const Z=V.added[Y];let Q=v.indexOf(Z);if(Q===-1){for(let _t=0;_t<M.length;_t++)if(_t>=v.length){v.push(Z),Q=_t;break}else if(v[_t]===null){v[_t]=Z,Q=_t;break}if(Q===-1)break}const tt=M[Q];tt&&tt.connect(Z)}}const D=new I,O=new I;function X(V,Y,Z){D.setFromMatrixPosition(Y.matrixWorld),O.setFromMatrixPosition(Z.matrixWorld);const Q=D.distanceTo(O),tt=Y.projectionMatrix.elements,_t=Z.projectionMatrix.elements,Mt=tt[14]/(tt[10]-1),gt=tt[14]/(tt[10]+1),Pt=(tt[9]+1)/tt[5],B=(tt[9]-1)/tt[5],se=(tt[8]-1)/tt[0],mt=(_t[8]+1)/_t[0],bt=Mt*se,vt=Mt*mt,ue=Q/(-se+mt),kt=ue*-se;Y.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(kt),V.translateZ(ue),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();const C=Mt+ue,b=gt+ue,W=bt-kt,st=vt+(Q-kt),it=Pt*gt/b*C,rt=B*gt/b*C;V.projectionMatrix.makePerspective(W,st,it,rt,C,b),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function G(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;x.near=T.near=E.near=V.near,x.far=T.far=E.far=V.far,(S!==x.near||R!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,R=x.far);const Y=V.parent,Z=x.cameras;G(x,Y);for(let Q=0;Q<Z.length;Q++)G(Z[Q],Y);Z.length===2?X(x,E,T):x.projectionMatrix.copy(E.projectionMatrix),k(V,x,Y)};function k(V,Y,Z){Z===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(Z.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Xs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)};let K=null;function $(V,Y){if(h=Y.getViewerPose(l||a),m=Y,h!==null){const Z=h.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let Q=!1;Z.length!==x.cameras.length&&(x.cameras.length=0,Q=!0);for(let tt=0;tt<Z.length;tt++){const _t=Z[tt];let Mt=null;if(d!==null)Mt=d.getViewport(_t);else{const Pt=u.getViewSubImage(f,_t);Mt=Pt.viewport,tt===0&&(t.setRenderTargetTextures(p,Pt.colorTexture,f.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(p))}let gt=P[tt];gt===void 0&&(gt=new ke,gt.layers.enable(tt),gt.viewport=new ie,P[tt]=gt),gt.matrix.fromArray(_t.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(_t.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),tt===0&&(x.matrix.copy(gt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Q===!0&&x.cameras.push(gt)}}for(let Z=0;Z<M.length;Z++){const Q=v[Z],tt=M[Z];Q!==null&&tt!==void 0&&tt.update(Q,Y,l||a)}K&&K(V,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}const nt=new Gf;nt.setAnimationLoop($),this.setAnimationLoop=function(V){K=V},this.dispose=function(){}}}function vy(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,kf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,M,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p).envMap;if(M&&(g.envMap.value=M,g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;const v=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*v,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,v){const y=v.program;n.uniformBlockBinding(M,y)}function l(M,v){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));const L=v.program;n.updateUBOMapping(M,L);const E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){const v=u();M.__bindingPointIndex=v;const y=i.createBuffer(),L=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=s[M.id],y=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,T=y.length;E<T;E++){const P=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,S=P.length;x<S;x++){const R=P[x];if(d(R,E,x,L)===!0){const N=R.__offset,z=Array.isArray(R.value)?R.value:[R.value];let A=0;for(let D=0;D<z.length;D++){const O=z[D],X=_(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,N+A,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,A),A+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,y,L){const E=M.value,T=v+"_"+y;if(L[T]===void 0)return typeof E=="number"||typeof E=="boolean"?L[T]=E:L[T]=E.clone(),!0;{const P=L[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return L[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(M){const v=M.uniforms;let y=0;const L=16;for(let T=0,P=v.length;T<P;T++){const x=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,R=x.length;S<R;S++){const N=x[S],z=Array.isArray(N.value)?N.value:[N.value];for(let A=0,D=z.length;A<D;A++){const O=z[A],X=_(O),G=y%L;G!==0&&L-G<X.boundary&&(y+=L-G),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=X.storage}}}const E=y%L;return E>0&&(y+=L-E),M.__size=y,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){const v=M.target;v.removeEventListener("dispose",g);const y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Yf{constructor(t={}){const{canvas:e=m0(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;const d=new Uint32Array(4),m=new Int32Array(4);let _=null,g=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;const v=this;let y=!1,L=0,E=0,T=null,P=-1,x=null;const S=new ie,R=new ie;let N=null;const z=new Ft(0);let A=0,D=e.width,O=e.height,X=1,G=null,k=null;const K=new ie(0,0,D,O),$=new ie(0,0,D,O);let nt=!1;const V=new rc;let Y=!1,Z=!1,Q=null;const tt=new qt,_t=new ut,Mt=new I,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return T===null?X:1}let B=n;function se(w,F){for(let q=0;q<w.length;q++){const j=w[q],H=e.getContext(j,F);if(H!==null)return H}return null}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ql}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",lt,!1),B===null){const F=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&F.shift(),B=se(F,w),B===null)throw se(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let mt,bt,vt,ue,kt,C,b,W,st,it,rt,xt,ht,dt,At,Bt,et,Qt,Xt,Lt,St,pt,Nt,Jt;function ge(){mt=new Cv(B),bt=new bv(B,mt,t),mt.init(bt),pt=new py(B,mt,bt),vt=new fy(B,mt,bt),ue=new Dv(B),kt=new Zx,C=new dy(B,mt,vt,kt,bt,pt,ue),b=new wv(v),W=new Rv(v),st=new z0(B,bt),Nt=new Mv(B,mt,st,bt),it=new Lv(B,st,ue,Nt),rt=new Ov(B,it,st,ue),Xt=new Nv(B,bt,C),Bt=new Ev(kt),xt=new Jx(v,b,W,mt,bt,Nt,Bt),ht=new vy(v,kt),dt=new ty,At=new ay(mt,bt),Qt=new yv(v,b,W,vt,rt,f,c),et=new uy(v,rt,bt),Jt=new xy(B,ue,bt,vt),Lt=new Sv(B,mt,ue,bt),St=new Pv(B,mt,ue,bt),ue.programs=xt.programs,v.capabilities=bt,v.extensions=mt,v.properties=kt,v.renderLists=dt,v.shadowMap=et,v.state=vt,v.info=ue}ge();const Gt=new _y(v,B);this.xr=Gt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(D,O,!1))},this.getSize=function(w){return w.set(D,O)},this.setSize=function(w,F,q=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,O=F,e.width=Math.floor(w*X),e.height=Math.floor(F*X),q===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(D*X,O*X).floor()},this.setDrawingBufferSize=function(w,F,q){D=w,O=F,X=q,e.width=Math.floor(w*q),e.height=Math.floor(F*q),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(K)},this.setViewport=function(w,F,q,j){w.isVector4?K.set(w.x,w.y,w.z,w.w):K.set(w,F,q,j),vt.viewport(S.copy(K).multiplyScalar(X).floor())},this.getScissor=function(w){return w.copy($)},this.setScissor=function(w,F,q,j){w.isVector4?$.set(w.x,w.y,w.z,w.w):$.set(w,F,q,j),vt.scissor(R.copy($).multiplyScalar(X).floor())},this.getScissorTest=function(){return nt},this.setScissorTest=function(w){vt.setScissorTest(nt=w)},this.setOpaqueSort=function(w){G=w},this.setTransparentSort=function(w){k=w},this.getClearColor=function(w){return w.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(w=!0,F=!0,q=!0){let j=0;if(w){let H=!1;if(T!==null){const ft=T.texture.format;H=ft===Af||ft===Tf||ft===wf}if(H){const ft=T.texture.type,yt=ft===xi||ft===ui||ft===tc||ft===Hi||ft===bf||ft===Ef,wt=Qt.getClearColor(),Ct=Qt.getClearAlpha(),zt=wt.r,Dt=wt.g,It=wt.b;yt?(d[0]=zt,d[1]=Dt,d[2]=It,d[3]=Ct,B.clearBufferuiv(B.COLOR,0,d)):(m[0]=zt,m[1]=Dt,m[2]=It,m[3]=Ct,B.clearBufferiv(B.COLOR,0,m))}else j|=B.COLOR_BUFFER_BIT}F&&(j|=B.DEPTH_BUFFER_BIT),q&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),dt.dispose(),At.dispose(),kt.dispose(),b.dispose(),W.dispose(),rt.dispose(),Nt.dispose(),Jt.dispose(),xt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",ze),Gt.removeEventListener("sessionend",oe),Q&&(Q.dispose(),Q=null),Ge.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const w=ue.autoReset,F=et.enabled,q=et.autoUpdate,j=et.needsUpdate,H=et.type;ge(),ue.autoReset=w,et.enabled=F,et.autoUpdate=q,et.needsUpdate=j,et.type=H}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ct(w){const F=w.target;F.removeEventListener("dispose",ct),Rt(F)}function Rt(w){Et(w),kt.remove(w)}function Et(w){const F=kt.get(w).programs;F!==void 0&&(F.forEach(function(q){xt.releaseProgram(q)}),w.isShaderMaterial&&xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,q,j,H,ft){F===null&&(F=gt);const yt=H.isMesh&&H.matrixWorld.determinant()<0,wt=$p(w,F,q,j,H);vt.setMaterial(j,yt);let Ct=q.index,zt=1;if(j.wireframe===!0){if(Ct=it.getWireframeAttribute(q),Ct===void 0)return;zt=2}const Dt=q.drawRange,It=q.attributes.position;let ye=Dt.start*zt,Ke=(Dt.start+Dt.count)*zt;ft!==null&&(ye=Math.max(ye,ft.start*zt),Ke=Math.min(Ke,(ft.start+ft.count)*zt)),Ct!==null?(ye=Math.max(ye,0),Ke=Math.min(Ke,Ct.count)):It!=null&&(ye=Math.max(ye,0),Ke=Math.min(Ke,It.count));const Te=Ke-ye;if(Te<0||Te===1/0)return;Nt.setup(H,j,wt,q,Ct);let Fn,fe=Lt;if(Ct!==null&&(Fn=st.get(Ct),fe=St,fe.setIndex(Fn)),H.isMesh)j.wireframe===!0?(vt.setLineWidth(j.wireframeLinewidth*Pt()),fe.setMode(B.LINES)):fe.setMode(B.TRIANGLES);else if(H.isLine){let Vt=j.linewidth;Vt===void 0&&(Vt=1),vt.setLineWidth(Vt*Pt()),H.isLineSegments?fe.setMode(B.LINES):H.isLineLoop?fe.setMode(B.LINE_LOOP):fe.setMode(B.LINE_STRIP)}else H.isPoints?fe.setMode(B.POINTS):H.isSprite&&fe.setMode(B.TRIANGLES);if(H.isBatchedMesh)fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)fe.renderInstances(ye,Te,H.count);else if(q.isInstancedBufferGeometry){const Vt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,go=Math.min(q.instanceCount,Vt);fe.renderInstances(ye,Te,go)}else fe.render(ye,Te)};function re(w,F,q){w.transparent===!0&&w.side===Fe&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,Hr(w,F,q),w.side=Mi,w.needsUpdate=!0,Hr(w,F,q),w.side=Fe):Hr(w,F,q)}this.compile=function(w,F,q=null){q===null&&(q=w),g=At.get(q),g.init(),M.push(g),q.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),w!==q&&w.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights(v._useLegacyLights);const j=new Set;return w.traverse(function(H){const ft=H.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const wt=ft[yt];re(wt,q,H),j.add(wt)}else re(ft,q,H),j.add(ft)}),M.pop(),g=null,j},this.compileAsync=function(w,F,q=null){const j=this.compile(w,F,q);return new Promise(H=>{function ft(){if(j.forEach(function(yt){kt.get(yt).currentProgram.isReady()&&j.delete(yt)}),j.size===0){H(w);return}setTimeout(ft,10)}mt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ae=null;function we(w){ae&&ae(w)}function ze(){Ge.stop()}function oe(){Ge.start()}const Ge=new Gf;Ge.setAnimationLoop(we),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(w){ae=w,Gt.setAnimationLoop(w),w===null?Ge.stop():Ge.start()},Gt.addEventListener("sessionstart",ze),Gt.addEventListener("sessionend",oe),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(F),F=Gt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,T),g=At.get(w,M.length),g.init(),M.push(g),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),V.setFromProjectionMatrix(tt),Z=this.localClippingEnabled,Y=Bt.init(this.clippingPlanes,Z),_=dt.get(w,p.length),_.init(),p.push(_),Tn(w,F,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(G,k),this.info.render.frame++,Y===!0&&Bt.beginShadows();const q=g.state.shadowsArray;if(et.render(q,w,F),Y===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Qt.render(_,w),g.setupLights(v._useLegacyLights),F.isArrayCamera){const j=F.cameras;for(let H=0,ft=j.length;H<ft;H++){const yt=j[H];Uc(_,w,yt,yt.viewport)}}else Uc(_,w,F);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(v,w,F),Nt.resetDefaultState(),P=-1,x=null,M.pop(),M.length>0?g=M[M.length-1]:g=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function Tn(w,F,q,j){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){j&&Mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(tt);const yt=rt.update(w),wt=w.material;wt.visible&&_.push(w,yt,wt,q,Mt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){const yt=rt.update(w),wt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Mt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Mt.copy(yt.boundingSphere.center)),Mt.applyMatrix4(w.matrixWorld).applyMatrix4(tt)),Array.isArray(wt)){const Ct=yt.groups;for(let zt=0,Dt=Ct.length;zt<Dt;zt++){const It=Ct[zt],ye=wt[It.materialIndex];ye&&ye.visible&&_.push(w,yt,ye,q,Mt.z,It)}}else wt.visible&&_.push(w,yt,wt,q,Mt.z,null)}}const ft=w.children;for(let yt=0,wt=ft.length;yt<wt;yt++)Tn(ft[yt],F,q,j)}function Uc(w,F,q,j){const H=w.opaque,ft=w.transmissive,yt=w.transparent;g.setupLightsView(q),Y===!0&&Bt.setGlobalState(v.clippingPlanes,q),ft.length>0&&qp(H,ft,F,q),j&&vt.viewport(S.copy(j)),H.length>0&&Vr(H,F,q),ft.length>0&&Vr(ft,F,q),yt.length>0&&Vr(yt,F,q),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function qp(w,F,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;const ft=bt.isWebGL2;Q===null&&(Q=new Ji(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")?Ar:xi,minFilter:Tr,samples:ft?4:0})),v.getDrawingBufferSize(_t),ft?Q.setSize(_t.x,_t.y):Q.setSize(Ha(_t.x),Ha(_t.y));const yt=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor(z),A=v.getClearAlpha(),A<1&&v.setClearColor(16777215,.5),v.clear();const wt=v.toneMapping;v.toneMapping=vi,Vr(w,q,j),C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q);let Ct=!1;for(let zt=0,Dt=F.length;zt<Dt;zt++){const It=F[zt],ye=It.object,Ke=It.geometry,Te=It.material,Fn=It.group;if(Te.side===Fe&&ye.layers.test(j.layers)){const fe=Te.side;Te.side=Ye,Te.needsUpdate=!0,Nc(ye,q,j,Ke,Te,Fn),Te.side=fe,Te.needsUpdate=!0,Ct=!0}}Ct===!0&&(C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q)),v.setRenderTarget(yt),v.setClearColor(z,A),v.toneMapping=wt}function Vr(w,F,q){const j=F.isScene===!0?F.overrideMaterial:null;for(let H=0,ft=w.length;H<ft;H++){const yt=w[H],wt=yt.object,Ct=yt.geometry,zt=j===null?yt.material:j,Dt=yt.group;wt.layers.test(q.layers)&&Nc(wt,F,q,Ct,zt,Dt)}}function Nc(w,F,q,j,H,ft){w.onBeforeRender(v,F,q,j,H,ft),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(v,F,q,j,w,ft),H.transparent===!0&&H.side===Fe&&H.forceSinglePass===!1?(H.side=Ye,H.needsUpdate=!0,v.renderBufferDirect(q,F,j,H,w,ft),H.side=Mi,H.needsUpdate=!0,v.renderBufferDirect(q,F,j,H,w,ft),H.side=Fe):v.renderBufferDirect(q,F,j,H,w,ft),w.onAfterRender(v,F,q,j,H,ft)}function Hr(w,F,q){F.isScene!==!0&&(F=gt);const j=kt.get(w),H=g.state.lights,ft=g.state.shadowsArray,yt=H.state.version,wt=xt.getParameters(w,H.state,ft,F,q),Ct=xt.getProgramCacheKey(wt);let zt=j.programs;j.environment=w.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(w.isMeshStandardMaterial?W:b).get(w.envMap||j.environment),zt===void 0&&(w.addEventListener("dispose",ct),zt=new Map,j.programs=zt);let Dt=zt.get(Ct);if(Dt!==void 0){if(j.currentProgram===Dt&&j.lightsStateVersion===yt)return Fc(w,wt),Dt}else wt.uniforms=xt.getUniforms(w),w.onBuild(q,wt,v),w.onBeforeCompile(wt,v),Dt=xt.acquireProgram(wt,Ct),zt.set(Ct,Dt),j.uniforms=wt.uniforms;const It=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=Bt.uniform),Fc(w,wt),j.needsLights=Yp(w),j.lightsStateVersion=yt,j.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.lightProbe.value=H.state.probe,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.directionalShadowMap.value=H.state.directionalShadowMap,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotShadowMap.value=H.state.spotShadowMap,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMap.value=H.state.pointShadowMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Dt,j.uniformsList=null,Dt}function Oc(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=La.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Fc(w,F){const q=kt.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function $p(w,F,q,j,H){F.isScene!==!0&&(F=gt),C.resetTextureUnits();const ft=F.fog,yt=j.isMeshStandardMaterial?F.environment:null,wt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ni,Ct=(j.isMeshStandardMaterial?W:b).get(j.envMap||yt),zt=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Dt=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),It=!!q.morphAttributes.position,ye=!!q.morphAttributes.normal,Ke=!!q.morphAttributes.color;let Te=vi;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Te=v.toneMapping);const Fn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=Fn!==void 0?Fn.length:0,Vt=kt.get(j),go=g.state.lights;if(Y===!0&&(Z===!0||w!==x)){const an=w===x&&j.id===P;Bt.setState(j,w,an)}let _e=!1;j.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==go.state.version||Vt.outputColorSpace!==wt||H.isBatchedMesh&&Vt.batching===!1||!H.isBatchedMesh&&Vt.batching===!0||H.isInstancedMesh&&Vt.instancing===!1||!H.isInstancedMesh&&Vt.instancing===!0||H.isSkinnedMesh&&Vt.skinning===!1||!H.isSkinnedMesh&&Vt.skinning===!0||H.isInstancedMesh&&Vt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Vt.instancingColor===!1&&H.instanceColor!==null||Vt.envMap!==Ct||j.fog===!0&&Vt.fog!==ft||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Bt.numPlanes||Vt.numIntersection!==Bt.numIntersection)||Vt.vertexAlphas!==zt||Vt.vertexTangents!==Dt||Vt.morphTargets!==It||Vt.morphNormals!==ye||Vt.morphColors!==Ke||Vt.toneMapping!==Te||bt.isWebGL2===!0&&Vt.morphTargetsCount!==fe)&&(_e=!0):(_e=!0,Vt.__version=j.version);let Ti=Vt.currentProgram;_e===!0&&(Ti=Hr(j,F,H));let kc=!1,er=!1,_o=!1;const Ie=Ti.getUniforms(),Ai=Vt.uniforms;if(vt.useProgram(Ti.program)&&(kc=!0,er=!0,_o=!0),j.id!==P&&(P=j.id,er=!0),kc||x!==w){Ie.setValue(B,"projectionMatrix",w.projectionMatrix),Ie.setValue(B,"viewMatrix",w.matrixWorldInverse);const an=Ie.map.cameraPosition;an!==void 0&&an.setValue(B,Mt.setFromMatrixPosition(w.matrixWorld)),bt.logarithmicDepthBuffer&&Ie.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ie.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,er=!0,_o=!0)}if(H.isSkinnedMesh){Ie.setOptional(B,H,"bindMatrix"),Ie.setOptional(B,H,"bindMatrixInverse");const an=H.skeleton;an&&(bt.floatVertexTextures?(an.boneTexture===null&&an.computeBoneTexture(),Ie.setValue(B,"boneTexture",an.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(Ie.setOptional(B,H,"batchingTexture"),Ie.setValue(B,"batchingTexture",H._matricesTexture,C));const vo=q.morphAttributes;if((vo.position!==void 0||vo.normal!==void 0||vo.color!==void 0&&bt.isWebGL2===!0)&&Xt.update(H,q,Ti),(er||Vt.receiveShadow!==H.receiveShadow)&&(Vt.receiveShadow=H.receiveShadow,Ie.setValue(B,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ai.envMap.value=Ct,Ai.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),er&&(Ie.setValue(B,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&jp(Ai,_o),ft&&j.fog===!0&&ht.refreshFogUniforms(Ai,ft),ht.refreshMaterialUniforms(Ai,j,X,O,Q),La.upload(B,Oc(Vt),Ai,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(La.upload(B,Oc(Vt),Ai,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ie.setValue(B,"center",H.center),Ie.setValue(B,"modelViewMatrix",H.modelViewMatrix),Ie.setValue(B,"normalMatrix",H.normalMatrix),Ie.setValue(B,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const an=j.uniformsGroups;for(let xo=0,Kp=an.length;xo<Kp;xo++)if(bt.isWebGL2){const Bc=an[xo];Jt.update(Bc,Ti),Jt.bind(Bc,Ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ti}function jp(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Yp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,F,q){kt.get(w.texture).__webglTexture=F,kt.get(w.depthTexture).__webglTexture=q;const j=kt.get(w);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,F){const q=kt.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){T=w,L=F,E=q;let j=!0,H=null,ft=!1,yt=!1;if(w){const Ct=kt.get(w);Ct.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(B.FRAMEBUFFER,null),j=!1):Ct.__webglFramebuffer===void 0?C.setupRenderTarget(w):Ct.__hasExternalTextures&&C.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);const zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(yt=!0);const Dt=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?H=Dt[F][q]:H=Dt[F],ft=!0):bt.isWebGL2&&w.samples>0&&C.useMultisampledRTT(w)===!1?H=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[q]:H=Dt,S.copy(w.viewport),R.copy(w.scissor),N=w.scissorTest}else S.copy(K).multiplyScalar(X).floor(),R.copy($).multiplyScalar(X).floor(),N=nt;if(vt.bindFramebuffer(B.FRAMEBUFFER,H)&&bt.drawBuffers&&j&&vt.drawBuffers(w,H),vt.viewport(S),vt.scissor(R),vt.setScissorTest(N),ft){const Ct=kt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,q)}else if(yt){const Ct=kt.get(w.texture),zt=F||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.__webglTexture,q||0,zt)}P=-1},this.readRenderTargetPixels=function(w,F,q,j,H,ft,yt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){vt.bindFramebuffer(B.FRAMEBUFFER,wt);try{const Ct=w.texture,zt=Ct.format,Dt=Ct.type;if(zt!==dn&&pt.convert(zt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const It=Dt===Ar&&(mt.has("EXT_color_buffer_half_float")||bt.isWebGL2&&mt.has("EXT_color_buffer_float"));if(Dt!==xi&&pt.convert(Dt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Dt===Zn&&(bt.isWebGL2||mt.has("OES_texture_float")||mt.has("WEBGL_color_buffer_float")))&&!It){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-j&&q>=0&&q<=w.height-H&&B.readPixels(F,q,j,H,pt.convert(zt),pt.convert(Dt),ft)}finally{const Ct=T!==null?kt.get(T).__webglFramebuffer:null;vt.bindFramebuffer(B.FRAMEBUFFER,Ct)}}},this.copyFramebufferToTexture=function(w,F,q=0){const j=Math.pow(2,-q),H=Math.floor(F.image.width*j),ft=Math.floor(F.image.height*j);C.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,w.x,w.y,H,ft),vt.unbindTexture()},this.copyTextureToTexture=function(w,F,q,j=0){const H=F.image.width,ft=F.image.height,yt=pt.convert(q.format),wt=pt.convert(q.type);C.setTexture2D(q,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment),F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,j,w.x,w.y,H,ft,yt,wt,F.image.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,j,w.x,w.y,F.mipmaps[0].width,F.mipmaps[0].height,yt,F.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,j,w.x,w.y,yt,wt,F.image),j===0&&q.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,q,j,H=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ft=w.max.x-w.min.x+1,yt=w.max.y-w.min.y+1,wt=w.max.z-w.min.z+1,Ct=pt.convert(j.format),zt=pt.convert(j.type);let Dt;if(j.isData3DTexture)C.setTexture3D(j,0),Dt=B.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)C.setTexture2DArray(j,0),Dt=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);const It=B.getParameter(B.UNPACK_ROW_LENGTH),ye=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ke=B.getParameter(B.UNPACK_SKIP_PIXELS),Te=B.getParameter(B.UNPACK_SKIP_ROWS),Fn=B.getParameter(B.UNPACK_SKIP_IMAGES),fe=q.isCompressedTexture?q.mipmaps[H]:q.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,fe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,w.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,w.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,w.min.z),q.isDataTexture||q.isData3DTexture?B.texSubImage3D(Dt,H,F.x,F.y,F.z,ft,yt,wt,Ct,zt,fe.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Dt,H,F.x,F.y,F.z,ft,yt,wt,Ct,fe.data)):B.texSubImage3D(Dt,H,F.x,F.y,F.z,ft,yt,wt,Ct,zt,fe),B.pixelStorei(B.UNPACK_ROW_LENGTH,It),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ye),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),B.pixelStorei(B.UNPACK_SKIP_ROWS,Te),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Fn),H===0&&j.generateMipmaps&&B.generateMipmap(Dt),vt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){L=0,E=0,T=null,vt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ec?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===eo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ce?Xi:Cf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Xi?Ce:ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class yy extends Yf{}yy.prototype.isWebGL1Renderer=!0;class oc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lc extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class My{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new I;class Wa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=te(e,this.array),n=te(n,this.array),s=te(s,this.array),r=te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new sn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Kf extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let gs;const ar=new I,_s=new I,vs=new I,xs=new ut,or=new ut,Jf=new qt,fa=new I,lr=new I,da=new I,lu=new ut,Ko=new ut,cu=new ut;class Sy extends me{constructor(t=new Kf){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new My(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Wa(n,3,0,!1)),gs.setAttribute("uv",new Wa(n,2,3,!1))}this.geometry=gs,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),Jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-vs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;pa(fa.set(-.5,-.5,0),vs,a,_s,s,r),pa(lr.set(.5,-.5,0),vs,a,_s,s,r),pa(da.set(.5,.5,0),vs,a,_s,s,r),lu.set(0,0),Ko.set(1,0),cu.set(1,1);let o=t.ray.intersectTriangle(fa,lr,da,!1,ar);if(o===null&&(pa(lr.set(-.5,.5,0),vs,a,_s,s,r),Ko.set(0,1),o=t.ray.intersectTriangle(fa,da,lr,!1,ar),o===null))return;const c=t.ray.origin.distanceTo(ar);c<t.near||c>t.far||e.push({distance:c,point:ar.clone(),uv:un.getInterpolation(ar,fa,lr,da,lu,Ko,cu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pa(i,t,e,n,s,r){xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=r*xs.x-s*xs.y,or.y=s*xs.x+r*xs.y):or.copy(xs),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(Jf)}const hu=new I,uu=new ie,fu=new ie,by=new I,du=new qt,ma=new I,Jo=new wn,pu=new qt,Zo=new Or;class Ey extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingSphere.expandByPoint(ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(s),t.ray.intersectsSphere(Jo)!==!1&&(pu.copy(s).invert(),Zo.copy(t.ray).applyMatrix4(pu),!(this.boundingBox!==null&&Zo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Um?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;uu.fromBufferAttribute(s.attributes.skinIndex,t),fu.fromBufferAttribute(s.attributes.skinWeight,t),hu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=fu.getComponent(r);if(a!==0){const o=uu.getComponent(r);du.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(by.copy(hu).applyMatrix4(du),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Zf extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class wy extends Be{constructor(t=null,e=1,n=1,s,r,a,o,c,l=De,h=De,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mu=new qt,Ty=new qt;class cc{constructor(t=[],e=[]){this.uuid=pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:Ty;mu.multiplyMatrices(o,e[r]),mu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new cc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new wy(e,t,t,dn,Zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Zf),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class gu extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new qt,_u=new qt,ga=[],vu=new ii,Ay=new qt,cr=new le,hr=new wn;class ob extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gu(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ay)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),vu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(vu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),hr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),_u.multiplyMatrices(n,ys),cr.matrixWorld=_u,cr.raycast(t,ga);for(let a=0,o=ga.length;a<o;a++){const c=ga[a];c.instanceId=r,c.object=this,e.push(c)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gu(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Ry extends Ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xu=new I,yu=new I,Mu=new qt,Qo=new Or,_a=new wn;class Qf extends me{constructor(t=new Pe,e=new Ry){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xu.fromBufferAttribute(e,s-1),yu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xu.distanceTo(yu);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Mu.copy(s).invert(),Qo.copy(t.ray).applyMatrix4(Mu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,h=new I,u=new I,f=new I,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){const p=Math.max(0,a.start),M=Math.min(m.count,a.start+a.count);for(let v=p,y=M-1;v<y;v+=d){const L=m.getX(v),E=m.getX(v+1);if(l.fromBufferAttribute(g,L),h.fromBufferAttribute(g,E),Qo.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const P=t.ray.origin.distanceTo(f);P<t.near||P>t.far||e.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,a.start),M=Math.min(g.count,a.start+a.count);for(let v=p,y=M-1;v<y;v+=d){if(l.fromBufferAttribute(g,v),h.fromBufferAttribute(g,v+1),Qo.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const E=t.ray.origin.distanceTo(f);E<t.near||E>t.far||e.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Su=new I,bu=new I;class lb extends Qf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Su.fromBufferAttribute(e,s),bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(bu);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cb extends Qf{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class td extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Eu=new qt,Pl=new Or,va=new wn,xa=new I;class Cy extends me{constructor(t=new Pe,e=new td){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;Eu.copy(s).invert(),Pl.copy(t.ray).applyMatrix4(Eu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,_=d;m<_;m++){const g=l.getX(m);xa.fromBufferAttribute(u,g),wu(xa,g,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,_=d;m<_;m++)xa.fromBufferAttribute(u,m),wu(xa,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wu(i,t,e,n,s,r,a){const o=Pl.distanceSqToPoint(i);if(o<e){const c=new I;Pl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}class ed extends Be{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],a=[],o=new I,c=new qt;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hc extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){const n=e||new ut,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ly extends hc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function uc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ya=new I,tl=new uc,el=new uc,nl=new uc;class Py extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),l=ya);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),tl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,_,g),el.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,_,g),nl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),el.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),nl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(tl.calc(c),el.calc(c),nl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Dy(i,t){const e=1-i;return e*e*t}function Iy(i,t){return 2*(1-i)*i*t}function Uy(i,t){return i*i*t}function xr(i,t,e,n){return Dy(i,t)+Iy(i,e)+Uy(i,n)}function Ny(i,t){const e=1-i;return e*e*e*t}function Oy(i,t){const e=1-i;return 3*e*e*i*t}function Fy(i,t){return 3*(1-i)*i*i*t}function ky(i,t){return i*i*i*t}function yr(i,t,e,n,s){return Ny(i,t)+Oy(i,e)+Fy(i,n)+ky(i,s)}class nd extends Nn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class By extends Nn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(yr(t,s.x,r.x,a.x,o.x),yr(t,s.y,r.y,a.y,o.y),yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class id extends Nn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zy extends Nn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sd extends Nn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gy extends Nn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y),xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tu(o,c.x,l.x,h.x,u.x),Tu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var Au=Object.freeze({__proto__:null,ArcCurve:Ly,CatmullRomCurve3:Py,CubicBezierCurve:nd,CubicBezierCurve3:By,EllipseCurve:hc,LineCurve:id,LineCurve3:zy,QuadraticBezierCurve:sd,QuadraticBezierCurve3:Gy,SplineCurve:rd});class Vy extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Au[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Au[s.type]().fromJSON(s))}return this}}class Ru extends Vy{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new id(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new sd(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new nd(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new hc(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ad extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ad(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Cr extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function M(){const y=new I,L=new I;let E=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const x=[],S=P/r,R=S*(e-t)+t;for(let N=0;N<=s;N++){const z=N/s,A=z*c+o,D=Math.sin(A),O=Math.cos(A);L.x=R*D,L.y=-S*n+g,L.z=R*O,u.push(L.x,L.y,L.z),y.set(D,T,O).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-S),x.push(m++)}_.push(x)}for(let P=0;P<s;P++)for(let x=0;x<r;x++){const S=_[x][P],R=_[x+1][P],N=_[x+1][P+1],z=_[x][P+1];h.push(S,R,z),h.push(R,N,z),E+=6}l.addGroup(p,E,0),p+=E}function v(y){const L=m,E=new ut,T=new I;let P=0;const x=y===!0?t:e,S=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;const R=m;for(let N=0;N<=s;N++){const A=N/s*c+o,D=Math.cos(A),O=Math.sin(A);T.x=x*O,T.y=g*S,T.z=x*D,u.push(T.x,T.y,T.z),f.push(0,S,0),E.x=D*.5+.5,E.y=O*.5*S+.5,d.push(E.x,E.y),m++}for(let N=0;N<s;N++){const z=L+N,A=R+N;y===!0?h.push(A,A+1,z):h.push(A+1,A,z),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fc extends Cr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new fc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class od extends Ru{constructor(t){super(t),this.uuid=pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ru().fromJSON(s))}return this}}const Hy={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ld(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=jy(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Lr(r,a,e,o,c,d,0),a}};function ld(i,t,e,n,s){let r,a;if(s===rM(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Cu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Cu(r,i[r],i[r+1],a);return a&&so(a,a.next)&&(Dr(a),a=a.next),a}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(so(e,e.next)||pe(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qy(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Xy(i,n,s,r):Wy(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Dr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=qy(Qi(i),t,e),Lr(i,t,e,n,s,r,2)):a===2&&$y(i,t,e,n,s,r):Lr(Qi(i),t,e,n,s,r,1);break}}}function Wy(i){const t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Cs(s,o,r,c,a,l,m.x,m.y)&&pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xy(i,t,e,n){const s=i.prev,r=i,a=i.next;if(pe(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,_=o>c?o>l?o:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=Dl(d,m,t,e,n),M=Dl(_,g,t,e,n);let v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Cs(o,h,c,u,l,f,v.x,v.y)&&pe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Cs(o,h,c,u,l,f,y.x,y.y)&&pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Cs(o,h,c,u,l,f,v.x,v.y)&&pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Cs(o,h,c,u,l,f,y.x,y.y)&&pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qy(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!so(s,r)&&cd(s,n,n.next,r)&&Pr(s,r)&&Pr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Dr(n),Dr(n.next),n=i=r),n=n.next}while(n!==i);return Qi(n)}function $y(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nM(a,o)){let c=hd(a,o);a=Qi(a,a.next),c=Qi(c,c.next),Lr(a,t,e,n,s,r,0),Lr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jy(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=ld(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(eM(l));for(s.sort(Yy),r=0;r<s.length;r++)e=Ky(s[r],e);return e}function Yy(i,t){return i.x-t.x}function Ky(i,t){const e=Jy(i,t);if(!e)return t;const n=hd(e,i);return Qi(n,n.next),Qi(e,e.next)}function Jy(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Cs(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Pr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Zy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Zy(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function Qy(i,t,e,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tM(s)}function tM(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Dl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function eM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function nM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!iM(i,t)&&(Pr(i,t)&&Pr(t,i)&&sM(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||so(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function so(i,t){return i.x===t.x&&i.y===t.y}function cd(i,t,e,n){const s=Sa(pe(i,t,e)),r=Sa(pe(i,t,n)),a=Sa(pe(e,n,i)),o=Sa(pe(e,n,t));return!!(s!==r&&a!==o||s===0&&Ma(i,e,t)||r===0&&Ma(i,n,t)||a===0&&Ma(e,i,n)||o===0&&Ma(e,t,n))}function Ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function iM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pr(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function sM(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hd(i,t){const e=new Il(i.i,i.x,i.y),n=new Il(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cu(i,t,e,n){const s=new Il(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Il(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rM(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Mr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Lu(t),Pu(n,t);let a=t.length;e.forEach(Lu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Pu(n,e[c]);const o=Hy.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Lu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class dc extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new I,m=new ut;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const M=p+g,v=M,y=M+n+1,L=M+n+2,E=M+1;o.push(v,y,E),o.push(y,L,E)}}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pc extends Pe{constructor(t=new od([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;Mr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];Mr.isClockWise(M)===!0&&(m[g]=M.reverse())}const _=Mr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];d=d.concat(M)}for(let g=0,p=d.length;g<p;g++){const M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=_.length;g<p;g++){const M=_[g],v=M[0]+u,y=M[1]+u,L=M[2]+u;n.push(v,y,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return aM(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new pc(n,t.curveSegments)}}function aM(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class mc extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const E=L/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(E+y,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],y=h[p][M],L=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&d.push(v,y,E),(p!==n-1||c<Math.PI)&&d.push(y,L,E)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $n extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lf,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hb extends $n{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function ba(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lM(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Du(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function ud(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}class ro{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class cM extends ro{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=t,o=2*e-n;break;case Mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,c=2*n-e;break;case Mh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,M=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+M*a[l+L]+v*a[c+L]+y*a[u+L];return r}}class hM extends ro{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class uM extends ro{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class On{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ba(e,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ba(t.times,Array),values:ba(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&oM(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{const u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=ka;class Zs extends On{}Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Fa;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class fd extends On{}fd.prototype.ValueTypeName="color";class Xa extends On{}Xa.prototype.ValueTypeName="number";class fM extends ro{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e);let l=t*o;for(let h=l+o;l!==h;l+=4)Ks.slerpFlat(r,0,a,l-o,a,l,c);return r}}class kr extends On{InterpolantFactoryMethodLinear(t){return new fM(this.times,this.values,this.getValueSize(),t)}}kr.prototype.ValueTypeName="quaternion";kr.prototype.DefaultInterpolation=ka;kr.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends On{}Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Fa;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class qa extends On{}qa.prototype.ValueTypeName="vector";class ub{constructor(t,e=-1,n,s=Wm){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=pn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(pM(n[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=lM(c);c=Du(c,1,h),l=Du(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Xa(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,_){if(d.length!==0){const g=[],p=[];ud(d,g,p,m),g.length!==0&&_.push(new u(f,g,p))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){const v=f[m];g.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new Xa(".morphTargetInfluence["+_+"]",g,p))}c=d.length*a}else{const d=".bones["+e[u].name+"]";n(qa,d+".position",f,"pos",s),n(kr,d+".quaternion",f,"rot",s),n(qa,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function dM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xa;case"vector":case"vector2":case"vector3":case"vector4":return qa;case"color":return fd;case"quaternion":return kr;case"bool":case"boolean":return Zs;case"string":return Qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function pM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=dM(i.type);if(i.times===void 0){const e=[],n=[];ud(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const fi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class mM{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const gM=new mM;class Br{constructor(t){this.manager=t!==void 0?t:gM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Br.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hn={};class _M extends Error{constructor(t,e){super(t),this.response=e}}class fb extends Br{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=fi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Hn[t]!==void 0){Hn[t].push({onLoad:e,onProgress:n,onError:s});return}Hn[t]=[],Hn[t].push({onLoad:e,onProgress:n,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Hn[t],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){M();function M(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{_+=y.byteLength;const L=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let E=0,T=h.length;E<T;E++){const P=h[E];P.onProgress&&P.onProgress(L)}p.enqueue(y),M()}})}}});return new Response(g)}else throw new _M(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{fi.add(t,l);const h=Hn[t];delete Hn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Hn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Hn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class vM extends Br{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=fi.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Rr("img");function c(){h(),fi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class db extends Br{constructor(t){super(t)}load(t,e,n,s){const r=new Be,a=new vM(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ao extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class dd extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const il=new qt,Iu=new I,Uu=new I;class gc{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rc,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xM extends gc{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Xs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class pb extends ao{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new xM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nu=new qt,ur=new I,sl=new I;class yM extends gc{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),n.position.copy(ur),sl.copy(n.position),sl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sl),n.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),Nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu)}}class mb extends ao{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class MM extends gc{constructor(){super(new Vf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class di extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new MM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gb{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class _b extends Br{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=fi.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),fi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});fi.add(t,c),r.manager.itemStart(t)}}const _c="\\[\\]\\.:\\/",SM=new RegExp("["+_c+"]","g"),vc="[^"+_c+"]",bM="[^"+_c.replace("\\.","")+"]",EM=/((?:WC+[\/:])*)/.source.replace("WC",vc),wM=/(WCOD+)?/.source.replace("WCOD",bM),TM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),AM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),RM=new RegExp("^"+EM+wM+TM+AM+"$"),CM=["material","materials","bones","map"];class LM{constructor(t,e,n){const s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ee{constructor(t,e,n){this.path=e,this.parsedPath=n||ee.parseTrackName(e),this.node=ee.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ee.Composite(t,e,n):new ee(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(SM,"")}static parseTrackName(t){const e=RM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);CM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=ee.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[s];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ee.Composite=LM;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class vb{constructor(t,e,n=0,s=1/0){this.ray=new Or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ul(t,this,n,e),n.sort(Ou),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ul(t[s],this,n,e);return n.sort(Ou),n}}function Ou(i,t){return i.distance-t.distance}function Ul(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Ul(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ql}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ql);const pd="legend-road.settings.v1",md={quality:"auto",volume:70,muted:!1,control:"standard",slow:"normal",matchMin:4,difficulty:"normal",installHintClosed:!1};let Pa={...md};try{const i=JSON.parse(localStorage.getItem(pd)||"{}");(i.ver??1)<2&&i.matchMin===3&&(i.matchMin=4),Pa={...md,...i,ver:2}}catch{}const Fu=new Set,Kt={get:i=>Pa[i],set(i,t){Pa[i]=t;try{localStorage.setItem(pd,JSON.stringify(Pa))}catch{}Fu.forEach(e=>e(i,t))},onChange:i=>Fu.add(i)};let Nl=12345;const gd=i=>{Nl=i},de=()=>(Nl=Nl*16807%2147483647)/2147483647,ve=(i,t)=>{const e=document.createElement("canvas");return e.width=i,e.height=t,e};let _d=1;const PM=i=>{_d=i};function Xe(i,t){const e=new ed(i);return e.colorSpace=Ce,e.anisotropy=_d,t&&(e.wrapS=e.wrapT=Oa),e}const DM={high:{dpr:2,shadow:!0},mid:{dpr:1.5,shadow:!0},low:{dpr:1,shadow:!1}};class IM{constructor(t){this.renderer=new Yf({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=yf,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.type=vf,PM(Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),this.scene=null,this.camera=null,this.update=null,this.level=Kt.get("quality")==="auto"?"high":Kt.get("quality"),this.fps=0,this._frames=[],this._autoChecked=0,this.apply(),addEventListener("resize",()=>this.resize()),Kt.onChange((e,n)=>{e==="quality"&&(this.level=n==="auto"?"high":n,this._autoChecked=0,this.apply())}),document.addEventListener("visibilitychange",()=>{document.hidden||(this._last=performance.now())}),this._last=performance.now(),this.renderer.setAnimationLoop(e=>this.tick(e))}apply(){const t=DM[this.level];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.shadowMap.enabled!==t.shadow&&(this.renderer.shadowMap.enabled=t.shadow,this.scene?.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})),this.resize()}resize(){const{w:t,h:e}=Qa();this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}show(t,e,n){this.scene=t,this.camera=e,this.update=n,this.scene.traverse(s=>{s.material&&(s.material.needsUpdate=!0)}),this.resize()}frame(t){return this.update?.(t,0),this.resize(),this.renderer.render(this.scene,this.camera),this.renderer.domElement}clear(){this.scene=null,this.camera=null,this.update=null}tick(t){if(document.hidden||!this.scene||this.paused)return;const e=this.sheets;if(e&&(performance.now()<e.movingUntil||e.open>0&&(this._skip=!this._skip)))return;const n=Math.min(.05,(t-this._last)/1e3);this._last=t,this._frames.push(n),this._frames.length>60&&this._frames.shift(),this.fps=this._frames.length/this._frames.reduce((s,r)=>s+r,1e-4),this.update?.(n,t/1e3),this.renderer.render(this.scene,this.camera),Kt.get("quality")==="auto"&&this._frames.length===60&&t-this._autoChecked>2e3&&(this._autoChecked=t,this.fps<40&&this.level!=="low"&&(this.level=this.level==="high"?"mid":"low",this._frames=[],this.apply()))}}const UM={W:68,L:105},Ol={night:{sky:["#0a1630","#142a52","#27406e"],fog:[660002,90,300],hemi:[13623551,2375724,1.25],sun:[16777215,2.1],fill:.7,lamps:1},"night-cloud":{sky:["#0b1220","#18233a","#2a3650"],fog:[922658,80,280],hemi:[13622514,2375724,1.2],sun:[16777215,2],fill:.7,lamps:1},"night-rain":{sky:["#070b14","#101828","#1e2a40"],fog:[1317930,45,210],hemi:[12635878,2243114,1.1],sun:[16054271,1.9],fill:.6,lamps:1,wet:1},"night-snow":{sky:["#0d1322","#1d2638","#36415a"],fog:[2765380,40,200],hemi:[14673652,3820100,1.35],sun:[16054271,1.9],fill:.7,lamps:1},sun:{sky:["#2f6fc4","#6ea6e4","#c4dcf2"],fog:[11848678,140,420],hemi:[14872319,3955248,1.15],sun:[16773336,2.7],fill:.45,lamps:0},cloud:{sky:["#6f7b8a","#9aa4b1","#c3c9d1"],fog:[11186876,110,360],hemi:[15265267,3952692,1.6],sun:[15922424,1],fill:.55,lamps:0,soft:1},rain:{sky:["#465060","#646e7c","#868f9b"],fog:[7239556,50,240],hemi:[13818598,3426350,1.45],sun:[15659768,.8],fill:.5,lamps:.55,soft:1,wet:1},snow:{sky:["#8c96a3","#b6bec8","#dde1e6"],fog:[13488857,45,220],hemi:[15791096,5925472,1.7],sun:[16054010,.9],fill:.55,lamps:.55,soft:1}},NM=(i,t)=>i?t&&t!=="sun"?`night-${t}`:"night":t&&Ol[t]?t:"sun";function vd(i,t={}){const e=t.quality||"high",n=Ol[NM(t.night!==!1,t.weather)]||Ol.night,s=t.homeColors||["#d0111f","#a80d18","#e8323c"],r=e==="low"?10:20,{W:a,L:o}=UM;{const v=ve(8,512),y=v.getContext("2d"),L=y.createLinearGradient(0,0,0,512);L.addColorStop(0,n.sky[0]),L.addColorStop(.5,n.sky[1]),L.addColorStop(1,n.sky[2]),y.fillStyle=L,y.fillRect(0,0,8,512),i.background=Xe(v),i.fog=new oc(n.fog[0],n.fog[1],n.fog[2])}{const v=ve(a*r,o*r),y=v.getContext("2d");for(let $=0;$<20;$++)y.fillStyle=$%2?"#2c8440":"#34964a",y.fillRect(0,$*o*r/20,a*r,o*r/20+1);const L=e==="low"?2e4:9e4;for(let $=0;$<L;$++)y.fillStyle=de()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.07)",y.fillRect(de()*a*r,de()*o*r,2,4);y.strokeStyle="rgba(255,255,255,0.95)",y.fillStyle="rgba(255,255,255,0.95)";const E=.12*r,T=E/2;y.lineWidth=E;const P=a*r/2,x=o*r/2,S=$=>P+$*r,R=$=>{y.beginPath(),$.forEach(([nt,V],Y)=>Y?y.lineTo(nt,V):y.moveTo(nt,V)),y.stroke()},N=($,nt)=>{y.beginPath(),y.arc($,nt,.11*r,0,7),y.fill()};y.strokeRect(T,T,a*r-E,o*r-E),R([[0,x],[a*r,x]]),y.beginPath(),y.arc(P,x,9.15*r-T,0,7),y.stroke(),N(P,x);for(const[$,nt,V]of[[0,0,0],[a*r,0,Math.PI/2],[a*r,o*r,Math.PI],[0,o*r,-Math.PI/2]])y.beginPath(),y.arc($,nt,1*r-T,V,V+Math.PI/2),y.stroke();const z=Math.asin((5.5*r-T)/(9.15*r-T));for(const $ of[!0,!1]){const nt=$?1:-1,V=$?0:o*r,Y=Z=>V+nt*Z*r;R([[S(-20.16)+T,Y(0)],[S(-20.16)+T,Y(16.5)-nt*T],[S(20.16)-T,Y(16.5)-nt*T],[S(20.16)-T,Y(0)]]),R([[S(-9.16)+T,Y(0)],[S(-9.16)+T,Y(5.5)-nt*T],[S(9.16)-T,Y(5.5)-nt*T],[S(9.16)-T,Y(0)]]),N(P,Y(11)),y.beginPath(),y.arc(P,Y(11),9.15*r-T,$?z:Math.PI+z,$?Math.PI-z:-z),y.stroke()}const A=n.wet?{color:12897732,roughness:.5,metalness:.05}:{roughness:.92},D=new le(new Sn(a,o).rotateX(-Math.PI/2),new $n({map:Xe(v),...A}));D.position.y=.01,D.receiveShadow=!0,i.add(D);const O=ve(256,256),X=O.getContext("2d");X.fillStyle="#2a7f3d",X.fillRect(0,0,256,256);for(let $=0;$<4e3;$++)X.fillStyle=de()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.08)",X.fillRect(de()*256,de()*256,2,4);const G=Xe(O,!0);G.repeat.set(14,18);const k=new le(new Sn(84,122).rotateX(-Math.PI/2),new $n({map:G,...n.wet?{color:12897732,roughness:.55}:{roughness:.95}}));if(k.receiveShadow=!0,i.add(k),e!=="low"){const $=ve(256,256),nt=$.getContext("2d");for(let Z=0;Z<2600;Z++)nt.fillStyle=de()<.5?"rgba(210,255,170,0.16)":"rgba(0,40,10,0.2)",nt.fillRect(de()*256,de()*256,1.5,5+de()*5);const V=Xe($,!0);V.repeat.set(40,60);const Y=new le(new Sn(84,122).rotateX(-Math.PI/2),new xn({map:V,transparent:!0,depthWrite:!1}));Y.position.y=.02,i.add(Y)}const K=new le(new Sn(400,400).rotateX(-Math.PI/2),new $n({color:2764602,roughness:1}));K.position.y=-.02,i.add(K)}const c=(v,y)=>{const L=new Bi,E=new $n({color:16777215,roughness:.4});for(const R of[-3.72,3.72]){const N=new le(new Cr(.06,.06,2.5,12),E);N.position.set(R,1.25,0),N.castShadow=!0,L.add(N)}const T=new le(new Cr(.06,.06,7.56,12).rotateZ(Math.PI/2),E);T.position.y=2.5,T.castShadow=!0,L.add(T);const P=ve(128,128),x=P.getContext("2d");x.strokeStyle="rgba(255,255,255,0.75)",x.lineWidth=3;for(let R=0;R<=128;R+=16)x.beginPath(),x.moveTo(R,0),x.lineTo(R,128),x.moveTo(0,R),x.lineTo(128,R),x.stroke();const S=(R,N,z,A,D,O,X)=>{const G=Xe(P,!0);G.repeat.set(R*2.2,N*2.2);const k=new le(new Sn(R,N),new xn({map:G,transparent:!0,side:Fe,depthWrite:!1}));k.rotation.set(z,A,0),k.position.set(D,O,X),L.add(k)};S(7.44,2.5,0,0,0,1.25,-2*y),S(7.44,2,Math.PI/2,0,0,2.5,-1*y),S(2,2.5,0,Math.PI/2,-3.72,1.25,-1*y),S(2,2.5,0,Math.PI/2,3.72,1.25,-1*y),L.position.z=v-Math.sign(v)*.06,i.add(L)};c(-o/2,1),c(o/2,-1);const l=44,h=62,u=18,f=10,d=v=>{const y=[],L=[[l-u,-44,-Math.PI/2],[l-u,h-u,0],[-26,h-u,Math.PI/2],[-26,-44,Math.PI]];for(const[E,T,P]of L)for(let x=0;x<=f;x++){const S=P+x/f*Math.PI/2;y.push([E+Math.cos(S)*(u+v),T+Math.sin(S)*(u+v)])}return y.push(y[0]),y},m=(v,y,L,E,T,P,x)=>{const S=d(v),R=d(L),N=d((v+L)/2),z=[],A=[],D=[];let O=0;for(let k=0;k<S.length;k++)if(k&&(O+=Math.hypot(N[k][0]-N[k-1][0],N[k][1]-N[k-1][1])),z.push(S[k][0],y,S[k][1],R[k][0],E,R[k][1]),A.push(O/P,0,O/P,x),k){const K=k*2;D.push(K-2,K-1,K,K,K-1,K+1)}const X=new Pe;X.setAttribute("position",new Zt(z,3)),X.setAttribute("uv",new Zt(A,2)),X.setIndex(D),X.computeVertexNormals();const G=new le(X,T);return i.add(G),G};{const v=ve(512,512),y=v.getContext("2d");y.fillStyle="#141a26",y.fillRect(0,0,512,512);const L=[...s,...s,"#f2f2f2","#16161a","#c9a227"],E=["#e8c4a0","#d9a77f","#f0d2b4","#b98562"];for(let G=0;G<26;G++)for(let k=0;k<37;k++){if(de()<.07)continue;const K=k*14+G%2*7+de()*3,$=G*20+4;y.fillStyle=L[de()*L.length|0],y.fillRect(K,$+7,11,12),y.fillStyle=E[de()*4|0],y.beginPath(),y.arc(K+5.5,$+4,4,0,7),y.fill(),de()<.5&&(y.fillStyle="#1a1512",y.beginPath(),y.arc(K+5.5,$+2.5,4,Math.PI,0),y.fill())}const T=G=>{const k=Xe(v,!0);return k.repeat.set(1,G),new xn({map:k,side:Fe,color:10263708})},P=new $n({color:1053983,roughness:.9,side:Fe});m(0,0,0,2.2,P,20,1),m(0,2.2,15,10.5,T(1.4),19,1),m(15,10.5,15,13.5,P,20,1),m(15.5,13.5,38,34,T(2.4),19,1),m(38,34,38,38,P,20,1);const x=ve(256,64),S=x.getContext("2d");S.fillStyle="#3b4658",S.fillRect(0,0,256,64),S.fillStyle="#566379",S.fillRect(0,0,10,64),S.fillRect(128,0,10,64),S.fillStyle="#4a566b",S.fillRect(0,28,256,5),m(21,40,39,37.5,new xn({map:Xe(x,!0),side:Fe}),12,1);const R=ve(1024,32),N=R.getContext("2d");N.fillStyle="#b3121f",N.fillRect(0,0,1024,32),N.fillStyle="#fff",N.font="bold 22px sans-serif";for(let G=0;G<4;G++)N.fillText("LEGEND ROAD   ★   WE ARE ONE   ★",20+G*520,24);m(14.9,11.2,14.9,12.6,new xn({map:Xe(R,!0),side:Fe}),60,1),m(21,39.7,22.6,39.5,new xn({color:n.lamps?16777215:10134450,side:Fe,fog:!1}),20,1);const z=ve(128,128),A=z.getContext("2d"),D=A.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"rgba(255,255,255,1)"),D.addColorStop(.2,"rgba(225,235,255,0.55)"),D.addColorStop(1,"rgba(200,220,255,0)"),A.fillStyle=D,A.fillRect(0,0,128,128);const O=Xe(z),X=d(21.5);for(let G=0;G<X.length-1&&n.lamps;G++){const k=new Sy(new Kf({map:O,blending:yl,depthWrite:!1,fog:!1,opacity:.9*n.lamps}));k.position.set(X[G][0],39.3,X[G][1]),k.scale.setScalar(G%2?9:16),i.add(k)}}{const v=ve(2048,64),y=v.getContext("2d"),L=["LEGEND ROAD","SOI SPORTS","YUTY DRINK","NIGHT GAME TV","KICKOFF BANK","J CAREER"],E=["#0d2d6b","#ffffff","#111111","#0b6b3a","#ffffff","#7a0d17"],T=["#ffffff","#b3121f","#f5c451","#ffffff","#0d2d6b","#ffffff"];y.font="bold 40px sans-serif",y.textBaseline="middle",y.textAlign="center";for(let x=0;x<6;x++)y.fillStyle=E[x],y.fillRect(x*341.4,0,342,64),y.fillStyle=T[x],y.fillText(L[x],x*341.4+170,34);const P=(x,S,R,N)=>{const z=Xe(v,!0);z.repeat.set(x/60,1);const A=new le(new Sn(x,1),new xn({map:z}));A.position.set(S,.5,R),A.rotation.y=N,i.add(A)};P(60,0,-o/2-5.5,0),P(60,0,o/2+5.5,Math.PI),P(100,-a/2-4.5,0,Math.PI/2),P(100,a/2+4.5,0,-Math.PI/2)}i.add(new dd(n.hemi[0],n.hemi[1],n.hemi[2]));const _=new di(n.sun[0],n.sun[1]);_.castShadow=e!=="low",_.shadow.mapSize.set(e==="high"?2048:1024,e==="high"?2048:1024),Object.assign(_.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:200}),_.shadow.bias=-5e-4,_.shadow.radius=n.soft?6:3,i.add(_,_.target);const g=new di(14674175,n.fill);g.position.set(40,50,-30),i.add(g);const p=t.night===!1?(v,y)=>{_.position.set(v-22,85,y+18),_.target.position.set(v,0,y)}:(v,y)=>{_.position.set(v-28,70,y+34),_.target.position.set(v,0,y)};p(0,0);const M=t.weather==="rain"||t.weather==="snow"?OM(i,t.weather,e,t.night!==!1):null;return{aimLight:p,fx:M?(v,y)=>M(v,y):null}}function OM(i,t,e,n){const s=t==="rain",r=(s?{high:2200,mid:1400,low:700}:{high:1600,mid:1e3,low:500})[e]||1400,a=24,o=20,c=ve(32,64),l=c.getContext("2d");if(s){const v=l.createLinearGradient(0,0,0,64);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.55,"rgba(255,255,255,0.9)"),v.addColorStop(1,"rgba(255,255,255,0.2)"),l.strokeStyle=v,l.lineWidth=2.2,l.beginPath(),l.moveTo(18,0),l.lineTo(14,64),l.stroke()}else{const v=l.createRadialGradient(16,32,0,16,32,12);v.addColorStop(0,"rgba(255,255,255,1)"),v.addColorStop(.5,"rgba(255,255,255,0.7)"),v.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=v,l.fillRect(0,0,32,64)}const h=Xe(c),u=new Float32Array(r*3),f=new Float32Array(r);for(let v=0;v<r;v++)u[v*3]=(de()*2-1)*a,u[v*3+1]=de()*o,u[v*3+2]=(de()*2-1)*a,f[v]=de()*6.28;const d=new Pe;d.setAttribute("position",new sn(u,3));const m=new td({map:h,size:s?.55:.3,sizeAttenuation:!0,transparent:!0,depthWrite:!1,opacity:s?n?.58:.5:.95,color:s?n?13162224:14673647:16777215}),_=new Cy(d,m);_.frustumCulled=!1,i.add(_);const g=s?13:1.3,p=s?1.4:.3;let M=0;return(v,y)=>{M+=v;const L=y.position.x,E=y.position.z;for(let T=0;T<r;T++){const P=T*3;let x=u[P]+p*v+(s?0:Math.sin(M*1.3+f[T])*.5*v),S=u[P+1]-g*v*(s?1:.7+.3*Math.sin(f[T])),R=u[P+2];S<0&&(S+=o),x-L>a?x-=2*a:x-L<-a&&(x+=2*a),R-E>a?R-=2*a:R-E<-a&&(R+=2*a),u[P]=x,u[P+1]=S,u[P+2]=R}d.attributes.position.needsUpdate=!0}}function xd(i){const t=new di(16770767,0),e=new di(15265535,0);return i.add(t,t.target,e,e.target),(n,s=0,r=0)=>{t.intensity=n?1.15:0,t.position.set(s+2.6,2.6,r-2),t.target.position.set(s,1.55,r),e.intensity=n?.45:0,e.position.set(s-2.4,1.9,r-2.4),e.target.position.set(s,1.6,r)}}const $a=[["hips",-1,0,.96,0],["spine",0,0,.12,0],["chest",1,0,.17,0],["neck",2,0,.27,0],["head",3,0,.075,0],["armL",2,-.18,.215,0],["foreL",5,0,-.3,0],["handL",6,0,-.265,0],["armR",2,.18,.215,0],["foreR",8,0,-.3,0],["handR",9,0,-.265,0],["legL",0,-.092,-.045,0],["shinL",11,0,-.42,0],["footL",12,0,-.415,0],["legR",0,.092,-.045,0],["shinR",14,0,-.42,0],["footR",15,0,-.415,0]],FM=Object.fromEntries($a.map((i,t)=>[i[0],t])),oo=["skin","hair","shorts","socks","boots","sleeve","cuff","upperArm","forearm","hand","shortsTrim","sockTrim","ear","bootSole","bootAccent","spare"],kM=Object.fromEntries(oo.map((i,t)=>[i,t])),qi=[.875,1.535],jn=[1.572,1.803],Ni=8/1024,BM=i=>{const t=kM[i];return[(t%8+.5)/8,t<8?.1875:.0625]};class zM{constructor(){this.pos=[],this.uv=[],this.si=[],this.sw=[],this.idx=[]}vert(t,e,n){this.pos.push(t[0],t[1],t[2]),this.uv.push(e[0],e[1]);const s=n.slice(0,4),r=s.reduce((a,o)=>a+o[1],0);for(let a=0;a<4;a++)this.si.push(s[a]?FM[s[a][0]]:0),this.sw.push(s[a]?s[a][1]/r:0);return this.pos.length/3-1}ring(t,e,n,s,r,a){const o=this.pos.length/3,c=t.x||0,l=t.y,h=t.z||0,u=t.e||1,f=t.rf??t.rz??t.r,d=t.rb??t.rz??t.r,m=t.rx??t.r,_=t.rxf??m;for(let g=0;g<=n;g++){const p=s+g/n*Math.PI*2,M=-Math.sin(p),v=-Math.cos(p),y=Math.sign(M)*Math.abs(M)**u,L=Math.sign(v)*Math.abs(v)**u,E=y*(v<0?m+(_-m)*-v:m),T=L*(v<0?f:d),P=[c+r[0]*E+a[0]*T,l+r[1]*E+a[1]*T,h+r[2]*E+a[2]*T],x=e.pal?BM(e.pal):[e.wrap[0]+(e.wrap[1]-e.wrap[0])*(g/n),e.v];this.vert(P,x,typeof t.w=="function"?t.w(M,v):t.w)}return o}tube(t,e,n={}){const s=n.a0||0,r=n.U||[1,0,0],a=n.V||[0,0,1],o=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],c=t[0],l=t[t.length-1],h=[(l.x||0)-(c.x||0),l.y-c.y,(l.z||0)-(c.z||0)],u=h[0]*o[0]+h[1]*o[1]+h[2]*o[2]<0,f=m=>m.pal||"wrap";let d=null;t.forEach((m,_)=>{const g=this.ring(m,m,e,s,r,a);d!==null&&this.band(d,g,e,u),d=g;const p=t[_+1];if(p&&f(p)!==f(m)){const M=this.ring(p,m,e,s,r,a);this.band(d,M,e,u),d=null}})}band(t,e,n,s){for(let r=0;r<n;r++){const a=t+r,o=t+r+1,c=e+r,l=e+r+1;s?this.idx.push(a,o,c,o,l,c):this.idx.push(a,c,o,o,c,l)}}blob(t,e,n,s,r=8,a=5){const o=[];for(let c=0;c<=a;c++){const l=Math.PI*c/a,h=Math.max(.02,Math.sin(l));o.push({x:t[0],y:t[1]+e[1]*Math.cos(l),z:t[2],rx:e[0]*h,rz:e[2]*h,w:n,pal:s})}this.tube(o,r)}geometry(){const t=new Pe;t.setAttribute("position",new Zt(this.pos,3)),t.setAttribute("uv",new Zt(this.uv,2)),t.setAttribute("skinIndex",new sc(this.si,4)),t.setAttribute("skinWeight",new Zt(this.sw,4)),t.setIndex(this.idx),t.computeVertexNormals();const e=t.attributes.normal,n=new Map;for(let s=0;s<e.count;s++){const r=`${Math.round(this.pos[s*3]*2e3)},${Math.round(this.pos[s*3+1]*2e3)},${Math.round(this.pos[s*3+2]*2e3)}`;let a=n.get(r);a||n.set(r,a={n:[0,0,0],ids:[]}),a.n[0]+=e.getX(s),a.n[1]+=e.getY(s),a.n[2]+=e.getZ(s),a.ids.push(s)}for(const s of n.values()){const r=Math.hypot(...s.n)||1;for(const a of s.ids)e.setXYZ(a,s.n[0]/r,s.n[1]/r,s.n[2]/r)}return t.boundingSphere=new wn(new I(0,.9,0),1.5),t.boundingBox=new ii(new I(-1.2,-.3,-1.2),new I(1.2,2.2,1.2)),t}}const rl=new Map;function GM(i="short"){if(rl.has(i))return rl.get(i);const t=new zM,e=l=>.5+Ni+(.5-Ni)*(l-qi[0])/(qi[1]-qi[0]),n=l=>.25+Ni+(.25-2*Ni)*(l-jn[0])/(jn[1]-jn[0]),s=(l,h,u,f,d,m=0)=>({y:l,rx:h,rf:u,rb:f,z:m,w:d,wrap:[0,1],v:e(l),e:.92});t.tube([s(.875,.186,.124,.13,[["hips",1]]),s(.93,.18,.118,.124,[["hips",.85],["spine",.15]]),s(.99,.166,.107,.11,[["hips",.6],["spine",.4]]),s(1.06,.153,.1,.102,[["hips",.25],["spine",.75]]),s(1.14,.156,.104,.102,[["spine",.7],["chest",.3]]),s(1.24,.168,.113,.106,[["spine",.25],["chest",.75]],-.004),s(1.33,.178,.121,.11,[["chest",1]],-.006),s(1.41,.18,.116,.11,[["chest",1]],-.004),s(1.462,.17,.1,.102,[["chest",1]]),s(1.5,.128,.082,.09,[["chest",.85],["neck",.15]],.004),s(1.535,.073,.069,.075,[["chest",.5],["neck",.5]],.006)],20,{a0:-Math.PI/2});const r=l=>(h,u)=>{const f=Math.max(0,u);return[["head",l+(1-l)*(1-f)],["neck",(1-l)*f]]},a=(l,h,u,f,d,m,_)=>({y:l,rx:h,rxf:u,rf:f,rb:d,z:m,w:_,pal:"skin"}),o=(l,h,u,f,d,m,_=[["head",1]])=>({y:l,rx:h,rxf:u,rf:f,rb:d,z:m,w:_,wrap:[Ni,.5-Ni],v:n(l)});t.tube([a(1.5,.07,.07,.06,.068,.008,[["chest",.6],["neck",.4]]),a(1.53,.064,.064,.056,.064,.008,[["chest",.25],["neck",.75]]),a(1.556,.058,.058,.052,.06,.006,[["neck",1]]),a(1.566,.06,.034,.072,.062,0,r(.45)),o(1.572,.062,.026,.088,.064,-.002,r(.6)),o(1.588,.066,.03,.092,.068,-.002,r(.75)),o(1.606,.068,.04,.09,.074,-.002,r(.9)),o(1.632,.07,.058,.09,.086,-.002),o(1.668,.074,.074,.093,.094,0),o(1.706,.077,.077,.096,.1,.004),o(1.744,.074,.074,.092,.1,.006),o(1.776,.06,.06,.074,.084,.008),o(1.795,.036,.036,.044,.052,.008),o(1.803,.004,.004,.004,.004,.008)],16,{a0:Math.PI}),t.blob([0,1.666,-.0945],[.009,.017,.011],[["head",1]],"skin",6,4);for(const l of[-1,1])t.blob([l*.077,1.684,.012],[.009,.026,.015],[["head",1]],"ear",6,4);{const l={short:{off:.008,top:.008,max:1.62},buzz:{off:.003,top:0,max:1.6},volume:{off:.012,top:.032,max:1.64}}[i]||{},h=.62,u=[0,Math.cos(h),Math.sin(h)],f=[0,-Math.sin(h),Math.cos(h)],d=[0,1.7,.006],m=[],_=9;for(let g=0;g<=_;g++){const p=Math.max(.03,l.max*g/_),M=g===_,v=M?0:l.off,y=(.104+v+l.top*Math.cos(p)**2)*Math.cos(p),L=Math.sin(p);m.push({x:0,y:d[1]+u[1]*y,z:d[2]+u[2]*y,rx:(.077+v)*L,rf:(.098+v)*L,rb:(.1+v)*L,w:[["head",1]],pal:"hair"})}t.tube(m,16,{U:[1,0,0],V:f})}for(const l of[-1,1]){const h=l<0,u=h?"armL":"armR",f=h?"foreL":"foreR",d=h?"handL":"handR",m=h?"legL":"legR",_=h?"shinL":"shinR",g=h?"footL":"footR",p=l*.18;t.tube([{x:p-l*.03,y:1.499,r:.012,w:[["chest",.7],[u,.3]],pal:"sleeve"},{x:p-l*.012,y:1.491,r:.036,w:[["chest",.5],[u,.5]],pal:"sleeve"},{x:p,y:1.468,r:.053,w:[["chest",.25],[u,.75]],pal:"sleeve"},{x:p+l*.003,y:1.43,r:.058,w:[[u,1]],pal:"sleeve"},{x:p+l*.003,y:1.37,r:.056,w:[[u,1]],pal:"sleeve"},{x:p,y:1.31,r:.054,w:[[u,1]],pal:"cuff"},{x:p,y:1.295,r:.054,w:[[u,1]],pal:"upperArm"},{x:p,y:1.292,r:.049,w:[[u,1]],pal:"upperArm"},{x:p,y:1.24,r:.048,w:[[u,1]],pal:"upperArm"},{x:p,y:1.195,r:.043,w:[[u,.8],[f,.2]],pal:"upperArm"},{x:p,y:1.165,r:.04,w:[[u,.5],[f,.5]],pal:"forearm"},{x:p,y:1.135,r:.042,w:[[u,.2],[f,.8]],pal:"forearm"},{x:p,y:1.08,r:.044,w:[[f,1]],pal:"forearm"},{x:p,y:.99,r:.036,w:[[f,1]],pal:"forearm"},{x:p,y:.915,rx:.026,rz:.029,w:[[f,.7],[d,.3]],pal:"hand"},{x:p,y:.885,rx:.019,rz:.036,w:[[d,1]],pal:"hand"},{x:p,y:.84,rx:.018,rz:.043,w:[[d,1]],pal:"hand"},{x:p-l*.004,y:.79,rx:.015,rz:.038,z:-.004,w:[[d,1]],pal:"hand"},{x:p-l*.008,y:.745,rx:.011,rz:.026,z:-.008,w:[[d,1]],pal:"hand"},{x:p-l*.01,y:.728,rx:.003,rz:.006,z:-.01,w:[[d,1]],pal:"hand"}],10);const M=l*.092;t.tube([{x:M*.92,y:.93,rx:.078,rz:.092,w:[["hips",.7],[m,.3]],pal:"shorts"},{x:M,y:.86,rx:.085,rz:.1,w:[["hips",.4],[m,.6]],pal:"shorts"},{x:M,y:.78,rx:.09,rz:.1,w:[[m,1]],pal:"shorts"},{x:M,y:.68,rx:.087,rz:.095,w:[[m,1]],pal:"shortsTrim"},{x:M,y:.662,rx:.087,rz:.095,w:[[m,1]],pal:"skin"},{x:M,y:.658,rx:.071,rz:.079,w:[[m,1]],pal:"skin"},{x:M,y:.59,rx:.064,rz:.071,w:[[m,1]],pal:"skin"},{x:M,y:.535,rx:.056,rz:.061,w:[[m,.8],[_,.2]],pal:"skin"},{x:M,y:.495,rx:.053,rz:.057,z:-.003,w:[[m,.5],[_,.5]],pal:"skin"},{x:M,y:.458,rx:.049,rz:.052,w:[[m,.2],[_,.8]],pal:"sockTrim"},{x:M,y:.425,rx:.05,rz:.053,w:[[_,1]],pal:"socks"},{x:M,y:.35,rx:.054,rf:.052,rb:.064,w:[[_,1]],pal:"socks"},{x:M,y:.25,rx:.045,rf:.046,rb:.05,w:[[_,1]],pal:"socks"},{x:M,y:.15,rx:.036,rz:.039,w:[[_,1]],pal:"socks"},{x:M,y:.1,rx:.034,rz:.038,w:[[_,.7],[g,.3]],pal:"socks"},{x:M,y:.07,rx:.034,rz:.04,w:[[_,.4],[g,.6]],pal:"socks"}],12);const v=(y,L,E,T,P)=>({x:M,y:L,z:y,rx:E,rf:P,rb:T,w:[[g,1]],pal:"boots",e:.8});t.tube([v(.074,.04,.01,.016,.014),v(.066,.046,.028,.04,.038),v(.04,.052,.037,.052,.052),v(0,.056,.041,.054,.056),v(-.05,.048,.045,.046,.048),v(-.11,.036,.047,.032,.036),v(-.16,.029,.041,.022,.029),v(-.188,.024,.026,.014,.022),v(-.198,.02,.006,.004,.006)],10,{U:[1,0,0],V:[0,1,0]})}t.tube([{y:1,rx:.146,rz:.096,w:[["hips",.6],["spine",.4]],pal:"shorts"},{y:.93,rx:.164,rz:.104,w:[["hips",1]],pal:"shorts"},{y:.87,rx:.16,rz:.098,w:l=>[["hips",.6],[l<0?"legL":"legR",.4]],pal:"shorts"},{y:.83,rx:.11,rz:.08,w:l=>[["hips",.6],[l<0?"legL":"legR",.4]],pal:"shorts"},{y:.808,rx:.045,rz:.055,w:[["hips",1]],pal:"shorts"},{y:.802,rx:.004,rz:.004,w:[["hips",1]],pal:"shorts"}],16);const c=t.geometry();return rl.set(i,c),c}function VM(){const i=$a.map(([t,,e,n,s])=>{const r=new Zf;return r.name=t,r.position.set(e,n,s),r});return $a.forEach(([,t],e)=>{t>=0&&i[t].add(i[e])}),{list:i,by:Object.fromEntries(i.map(t=>[t.name,t]))}}const ja=[{id:"short",name:"ショート",scalp:"full",strands:"straight"},{id:"volume",name:"アップバング",scalp:"full",strands:"straight"},{id:"fade",name:"フェード",scalp:"fade",strands:"straight"},{id:"twoblock",name:"ツーブロック",scalp:"fade",strands:"straight"},{id:"mash",name:"マッシュ",scalp:"full",strands:"straight"},{id:"curly",name:"パーマ",scalp:"full",strands:"curly"},{id:"mohawk",name:"ソフトモヒカン",scalp:"full",strands:"straight"},{id:"buzz",name:"ぼうず",scalp:"buzz",strands:null},{id:"fringe",name:"前髪おろし",scalp:"full",strands:"straight"},{id:"center",name:"センターパート",scalp:"part",strands:"straight"}],al=[{id:"black",name:"黒",hex:"#2a2a30"},{id:"darkbrown",name:"こげ茶",hex:"#3d2b20"},{id:"brown",name:"茶",hex:"#553a24"},{id:"lightbrown",name:"明るい茶",hex:"#86603a"},{id:"blond",name:"金",hex:"#cfae6c"},{id:"ash",name:"アッシュ",hex:"#a39c92"},{id:"red",name:"赤茶",hex:"#74301f"}],Fl=[{id:"a",name:"標準"},{id:"b",name:"シャープ",parts:{nose_high:.6,lip_thick:-.25,eye_tilt:.1,brow_angle:.3}},{id:"c",name:"やわらか",parts:{eye_round:.4,nose_bulb:.4,lip_thick:.3,brow_low:-.5}},{id:"d",name:"がっしり",parts:{nose_broad:.5,nose_bulb:.3,mouth_wide:.4,brow_low:.5}},{id:"e",name:"彫りが深い",parts:{brow_low:.8,nose_high:.5}},{id:"f",name:"厚いくちびる",parts:{lip_thick:.8,nose_bulb:.5}},{id:"g",name:"切れ長",parts:{eye_narrow:.35,eye_tilt:.12}},{id:"h",name:"童顔",parts:{eye_round:.5,nose_long:-.4,mouth_low:-.2,brow_low:-.4}},{id:"i",name:"面長",parts:{nose_long:.3,mouth_low:.15,eye_narrow:.15}},{id:"j",name:"たれ目",parts:{eye_tilt:-.4,brow_angle:-.4,eye_round:.3}},{id:"k",name:"大人顔",parts:{brow_low:.6,nose_high:.4,lip_thick:-.3}},{id:"l",name:"くっきり",parts:{eye_round:.5,nose_bulb:.5,lip_thick:.5,brow_low:.4}}],HM=[{id:"eye_narrow",name:"切れ長・一重寄り",min:0,max:1},{id:"eye_round",name:"ぱっちり・二重寄り",min:0,max:.8},{id:"eye_tilt",name:"ツリ目（−でタレ目）",min:-1,max:1},{id:"eye_wide",name:"目の横幅",min:-1,max:1},{id:"eye_apart",name:"目の間隔",min:-1,max:1},{id:"nose_high",name:"細く高い鼻すじ",min:0,max:1},{id:"nose_broad",name:"太い鼻すじ",min:-.7,max:.8},{id:"nose_bulb",name:"団子鼻",min:-.5,max:.7},{id:"nose_long",name:"鼻の長さ",min:-.5,max:.5},{id:"lip_thick",name:"くちびるの厚さ",min:-.45,max:.8},{id:"mouth_wide",name:"口の横幅",min:-.3,max:1},{id:"mouth_low",name:"人中の長さ",min:-.3,max:.5},{id:"brow_low",name:"目とまゆの近さ",min:-1,max:1},{id:"brow_angle",name:"眉頭が下がる（−で八の字）",min:-1,max:1}],yd=["straight","arch","down"],Md=["m","straight","round"],WM=[{id:"seikan",name:"精悍・彫り深",look:{faceShape:{k:.6,d:.25},skin:"#d49a6e",hair:"#2a2a30",hairStyle:"mohawk",hairline:"straight",parts:{brow_low:.3,eye_round:.15,nose_high:.7,nose_long:-.1,nose_bulb:-.2,lip_thick:-.2,mouth_wide:.15,mouth_low:-.1},brow:{shape:"straight",thick:1,dens:.66,dy:.5}}},{id:"doogan",name:"童顔・丸み",look:{faceShape:{h:.7,c:.4},skin:"#ebbb92",hair:"#3d2b20",hairStyle:"short",hairline:"round",parts:{eye_round:.4,eye_wide:.2,eye_apart:.15,nose_long:-.2,nose_bulb:.1,mouth_low:-.2,lip_thick:.1,mouth_wide:.1,brow_low:-.3},brow:{shape:"arch",thick:0,dens:.72,dy:1}}},{id:"sharp",name:"シャープ・面長",look:{faceShape:{i:.7,b:.4},skin:"#f0caa4",hair:"#2a2a30",hairStyle:"center",hairline:"straight",parts:{eye_round:.25,eye_wide:.3,nose_high:.5,nose_long:.2,mouth_low:.05,lip_thick:-.15,brow_low:.15,brow_angle:.15},brow:{shape:"straight",thick:0,dens:.8,dy:0}}},{id:"wild",name:"ワイルド・ごつい",look:{faceShape:{d:.8,k:.2},skin:"#e2ad82",hair:"#2a2a30",hairStyle:"volume",hairline:"m",parts:{nose_bulb:.45,nose_broad:.5,mouth_wide:.45,lip_thick:.15,eye_round:.1,brow_low:.2,brow_angle:.1},brow:{shape:"straight",thick:1,dens:.72,dy:0}}}],Da=[{id:"as",name:"アジア",mix:{}},{id:"eu",name:"欧米",mix:{eu:1}},{id:"af",name:"アフリカ",mix:{af:1}},{id:"la",name:"南米",mix:{eu:.6,af:.35}},{id:"heu",name:"欧米ミックス",mix:{eu:.55},ui:!1},{id:"haf",name:"アフリカミックス",mix:{af:.6},ui:!1}],ku=[{id:"brown",name:"茶",hex:"#6a4428"},{id:"dark",name:"こげ茶",hex:"#3d2616"},{id:"hazel",name:"ヘーゼル",hex:"#7b6131"},{id:"green",name:"緑",hex:"#56703f"},{id:"blue",name:"青",hex:"#4a7199"},{id:"gray",name:"灰",hex:"#6c7b85"}],XM={e:{eu:.72},f:{af:.72}};function xb(i){const t=i?.faceShape,e=t&&typeof t=="object"?{...t}:t&&t!=="a"?{[t]:1}:{},n=(s,r)=>{e[s]=(e[s]||0)+r};if(typeof t=="string"){for(const[r,a]of Object.entries(Fl.find(o=>o.id===t)?.parts||{}))n(r,a);const s=Da.find(r=>r.id===i?.race);if(s&&s.id!=="as"){for(const[r,a]of Object.entries(XM[t]||{}))n(r,-a);for(const[r,a]of Object.entries(s.mix))n(r,a)}}for(const[s,r]of Object.entries(i?.parts||{}))n(s,r);for(const s of HM)s.id in e&&(e[s.id]=Math.max(s.min,Math.min(s.max,e[s.id])));for(const s of Object.keys(e))e[s]=Math.round(e[s]*1e3)/1e3,e[s]||delete e[s];return e}function Bu(i,t="as"){const e=l=>Math.round(l*10)/10,n=l=>e((i()*2-1)*l),s=(l,h)=>{let u=i()*h.reduce((f,d)=>f+d,0);for(let f=0;f<l.length;f++)if(u-=h[f],u<0)return l[f];return l[0]},r={},a=i(),o=i();a<.1?r.eye_narrow=e(.2+.3*i()):a<.78&&(r.eye_round=e(.2+.5*i())),o<.35?r.nose_high=e(.3+.7*i()):o<.65&&(r.nose_broad=e(.2+.6*i())),r.nose_bulb=i()<.5?e(.15+.55*i()):e(-.4*i()),Object.assign(r,{eye_tilt:n(.25),eye_wide:n(.8),eye_apart:n(.7),nose_long:n(.45),lip_thick:e(-.4+.9*i()),mouth_wide:e(-.15+.9*i()),mouth_low:n(.3),brow_low:n(.9),brow_angle:e(-.25+.9*i())});for(const l of Object.keys(r))r[l]||delete r[l];const c={shape:s(yd,[5,4,1]),thick:i()<.5?1:0,dens:e(.7+.3*i()),dy:n(2)};return{parts:r,brow:c,hairline:s([null,...Md],[2,3,3,3])}}const Ms=[{id:"light",name:"明るい",hex:"#f0caa4"},{id:"fair",name:"やや明るい",hex:"#ebbb92"},{id:"medium",name:"ふつう",hex:"#e2ad82"},{id:"tan",name:"日焼け",hex:"#d49a6e"},{id:"brown",name:"褐色",hex:"#a9744f"},{id:"dark",name:"濃い",hex:"#7c4f35"}],qM=i=>ja.find(t=>t.id===i)||ja[0],$M={kr:["大韓民国","韓国","朝鮮","中国","台湾"],br:["ブラジル"],eu:["オーストラリア","スペイン","セルビア","スウェーデン","ドイツ","デンマーク","イスラエル","カナダ","ポーランド","ポルトガル","オランダ","クロアチア","ベルギー","イタリア","フランス","アメリカ","イングランド","スコットランド","ノルウェー","フィンランド","スイス","オーストリア","チェコ","スロベニア","ボスニア","モンテネグロ","ギリシャ","ニュージーランド","アルゼンチン","ウルグアイ","ロシア","ウクライナ","ハンガリー","ルーマニア","ブルガリア","アイルランド"],af:["コートジボワール","ナイジェリア","ジャマイカ","ガーナ","カメルーン","セネガル","コンゴ","ケニア","マリ","ギニア","ハイチ"],la:["コロンビア","ペルー","パラグアイ","ベネズエラ","エクアドル","メキシコ","コスタリカ","ボリビア","チリ"],me:["チュニジア","シリア","イラン","イラク","トルコ","モロッコ","アルジェリア","エジプト","ヨルダン","レバノン"],sea:["フィリピン","マレーシア","タイ","ベトナム","インドネシア","シンガポール","ミャンマー","カンボジア"]};function yb(i){const t=i?.birthplace||"";if(!t)return null;if(/(都|道|府|県)$/.test(t))return/[\u30A1-\u30FA]/.test(i.name||"")?"mix":"jp";for(const[e,n]of Object.entries($M))if(n.some(s=>t.startsWith(s)))return e;return"mix"}const jM={jp:{skin:[3,9,12,5,0,0],face:[15,11,10,9,2,0,13,9,10,8,8,5],hair:[44,24,12,6,4,3,1]},kr:{skin:[4,10,11,4,0,0],face:[15,12,9,9,1,0,16,8,12,7,8,3],hair:[50,24,10,6,4,4,1]},mix:{skin:[1,2,3,4,6,6],face:[8,7,6,9,13,18,5,5,6,5,7,11],hair:[44,26,10,3,2,0,1],race:[3,0,1,0,3,6]},br:{skin:[2,3,4,5,5,4],face:[7,6,6,9,14,14,3,5,6,5,10,15],hair:[30,26,12,6,4,1,1],race:[0,4,2.5,3.5,0,0]},eu:{skin:[12,8,3,1,.4,.4],face:[9,11,6,10,26,1,3,5,9,5,11,4],hair:[8,18,18,14,12,2,4],race:[0,1,0,0,0,0]},af:{skin:[0,0,0,0,3,10],face:[4,3,4,8,4,38,2,4,4,3,8,18],hair:[60,20,4,0,1,0,0],race:[0,0,1,0,0,0]},la:{skin:[1,3,5,5,2,1],face:[8,7,7,10,14,7,4,6,6,6,9,16],hair:[34,28,12,4,2,1,1],race:[0,3,1,6,0,0]},me:{skin:[2,5,6,4,1,0],face:[8,9,6,10,24,3,4,4,8,4,12,8],hair:[42,30,10,2,0,1,1],race:[0,1,0,0,0,0]},sea:{skin:[0,1,5,7,2,0],face:[11,8,10,9,3,3,8,10,6,8,6,18],hair:[56,26,8,2,1,1,0]}},zu={eu:[30,14,18,12,20,6],heu:[40,20,18,8,10,4],la:[44,34,14,4,3,1],af:[30,70,0,0,0,0],haf:[36,64,0,0,0,0]};function Sd(i,t={},e=null){const n=(u,f)=>{let d=i()*f.reduce((m,_)=>m+_,0);for(let m=0;m<u.length;m++)if(d-=f[m],d<0)return u[m];return u[0]},s=jM[e];if(s){const u=n(Ms,s.skin),f=Ms.indexOf(u),d=s.face.map((v,y)=>y===5?v*(f>=4?1.6:f<=1?.3:1):y===11?v*(f>=3?1.3:f===0?.6:1):y===4?v*(f<=2?1.15:f>=5?.5:1):v),m=s.race?n(Da,s.race.map((v,y)=>v*(Da[y].mix.af?f>=4?1.6:f<=1?.15:f===2?.5:1:Da[y].mix.eu?f<=2?1.3:f>=5?.25:f===4?.6:1:f>=4?.4:1))).id:"as";m!=="as"&&(d[6]*=.15);const _=n(Fl,d).id,g=n(al,f>=4?[70,24,4,0,1,0,0]:s.hair),p=n(ja,f>=4?[4,2,8,2,0,8,3,8,1,2]:[16,15,10,15,12,4,9,7,6,6]),M={faceShape:_,skin:u.hex,hair:g.hex,hairStyle:p.id};return m!=="as"&&(M.race=m,M.eyeColor=n(ku,zu[m]).hex),{...M,...Bu(i,m),...t}}const r=n(Fl,[14,11,10,9,5,5,11,8,9,7,6,5]).id,a=r==="e"||r==="f",o=r==="f"?n(Ms,[0,0,1,3,10,10]):r==="e"?n(Ms,[8,8,5,4,2,0]):r==="l"?n(Ms,[1,4,9,10,4,1]):n(Ms,[3,8,12,7,1,0]),c=a?n(al,[8,6,5,3,3,1,1]):n(al,[40,22,12,6,5,3,2]),l=n(ja,r==="f"?[4,2,8,2,0,8,3,8,1,2]:[16,15,10,15,12,4,9,7,6,6]),h={faceShape:r,skin:o.hex,hair:c.hex,hairStyle:l.id};return a&&i()<.55&&(h.race=r==="e"?"eu":"af",h.eyeColor=n(ku,zu[h.race]).hex),{...h,...Bu(i,h.race),...t}}const bd=(i,t=700)=>`${t} ${i}px Oswald, "Arial Narrow", "Helvetica Neue", sans-serif`,Gu=i=>{const t=parseInt(i.slice(1),16);return[t>>16&255,t>>8&255,t&255]},He=(i,t,e)=>{const n=Gu(i),s=Gu(t);return"#"+n.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")},ol=new WeakMap;function YM(i){if(ol.has(i))return ol.get(i);const t=ve(i.width,i.height),e=t.getContext("2d");return e.fillStyle="#808080",e.fillRect(0,0,t.width,t.height),e.drawImage(i,0,0),ol.set(i,t),t}const Vu=new WeakMap;function ll(i,t,e,n=-1){let s=Vu.get(i);s||Vu.set(i,s=new Map);const r=t+"x"+e+":"+n;if(s.has(r))return s.get(r);const a=ve(t,e),o=a.getContext("2d");o.drawImage(i,0,0,t,e);const c=o.getImageData(0,0,t,e),l=c.data;for(let h=0;h<l.length;h+=4){const u=(n>=0?l[h+n]:l[h]*.3+l[h+1]*.59+l[h+2]*.11)*(l[h+3]/255);l[h]=l[h+1]=l[h+2]=255,l[h+3]=u}return o.putImageData(c,0,0),s.set(r,a),a}function Hu(i,t){const e=i.width,n=i.getContext("2d"),s=e,r=e/2,a=t.shirt,o=t.shirt2||t.trim,c=t.trim,l=t.ink||"#ffffff",h=Ni*e,u=P=>(r-h)*(1-(P-qi[0])/(qi[1]-qi[0]));if(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e,e),n.fillStyle=a,n.fillRect(0,0,s,r),t.pattern==="stripes"){n.fillStyle=o;const P=12;for(let x=0;x<P;x+=2)n.fillRect((x+.5)*s/P,0,s/P,r)}if(t.pattern==="hoops"){n.fillStyle=o;const P=(r-u(1.44))/7;for(let x=0;x<7;x+=2)n.fillRect(0,u(1.44)+P*x,s,P)}t.pattern==="yoke"&&(n.fillStyle=o,n.fillRect(0,0,s,u(1.4))),t.pattern==="band"&&(n.fillStyle=o,n.fillRect(0,u(1.36),s,u(1.24)-u(1.36))),n.fillStyle=c;for(const P of[0,.5,1])n.fillRect(P*s-s*.006,u(1.4),s*.012,r);n.fillRect(0,0,s,u(1.515));for(const P of[0,.5,1]){const x=n.createLinearGradient((P-.11)*s,0,(P+.11)*s,0);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(.5,"rgba(0,0,0,0.2)"),x.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=x,n.fillRect((P-.11)*s,u(1.44),.22*s,r)}{const P=n.createLinearGradient(0,0,0,r);P.addColorStop(0,"rgba(255,255,255,0.07)"),P.addColorStop(.45,"rgba(0,0,0,0)"),P.addColorStop(1,"rgba(0,0,0,0.13)"),n.fillStyle=P,n.fillRect(0,0,s,r)}const f=(P,x,S,R,N={})=>{const z=u(S-R/2),A=z-u(S+R/2),D=Math.max(8,Math.round(A/.72));n.save(),n.font=bd(D),n.textAlign="left",n.textBaseline="alphabetic";const O=N.spacing&&"letterSpacing"in n?D*N.spacing:0;O&&(n.letterSpacing=`${O}px`);const X=n.measureText(P),G=X.actualBoundingBoxAscent||D*.72,k=Math.max(0,X.actualBoundingBoxDescent||0),K=Math.max(1,X.width-O),$=A/Math.max(1,G+k),nt=Math.min(1.2*$,N.maxW?N.maxW*s/K:1/0);n.translate(x,z-k*$),n.scale(nt,$),(t.pattern==="stripes"||t.pattern==="hoops"||N.outline)&&(n.lineJoin="round",n.lineWidth=D*.16,n.strokeStyle=N.outline||a,n.strokeText(P,-K/2,0)),n.fillStyle=l,n.fillText(P,-K/2,0),n.restore()};t.num!=null&&(f(String(t.num),.75*s,1.25,.19,{maxW:.2}),f(String(t.num),.25*s,1.275,.085,{maxW:.08})),t.name&&f(t.name,.75*s,1.4,.046,{spacing:.1,maxW:.19});{const P=.312*s,x=u(1.385),S=s*.011;n.fillStyle=l,n.beginPath(),n.moveTo(P-S,x-S),n.lineTo(P+S,x-S),n.lineTo(P+S,x+S*.3),n.lineTo(P,x+S*1.3),n.lineTo(P-S,x+S*.3),n.closePath(),n.fill()}const d=0,m=e/2,_=e/2,g=e/4,p=d+_/2,M=P=>m+h+(g-2*h)*(1-(P-jn[0])/(jn[1]-jn[0])),v=P=>p+P/(Math.PI*2)*(_-2*h);n.fillStyle=t.skin,n.fillRect(d,m,_,g);const y=(P,x)=>{P&&(n.save(),n.globalCompositeOperation=x,n.drawImage(P,d,m,_,g),n.restore())};if(t.headDetail&&(n.save(),n.globalAlpha=t.detailAlpha??.5,n.globalCompositeOperation="soft-light",n.drawImage(t.headDetail,d,m,_,g),n.restore()),t.face)if(y(t.face,"source-over"),t.brows){const P=t.brow,x=P&&(P.thick?t.browsThick:t.browsThin),S=x?Math.max(0,yd.indexOf(P.shape)):-1,R=ll(x||t.brows,_,g,S),N=ve(_,g),z=N.getContext("2d");z.fillStyle=t.browColor||He(t.hair||"#1c1612","#17110c",.42),z.fillRect(0,0,_,g),z.globalCompositeOperation="destination-in",z.drawImage(R,0,0);const A=x?-((P.dy||0)/1e3)*(g-2*h)/(jn[1]-jn[0]):0;n.save(),x&&(n.globalAlpha=Math.max(.3,Math.min(1,P.dens??1))),n.drawImage(N,d,m+A),n.restore()}else{const P=_/256;for(const x of[-1,1])n.strokeStyle=t.browColor||He(t.hair||"#1c1612","#120c08",.35),n.lineWidth=2.6*P,n.lineCap="round",n.beginPath(),n.moveTo(v(x*.19),M(1.7)),n.quadraticCurveTo(v(x*.4),M(1.706),v(x*.62),M(1.698)),n.stroke()}else{const P=_/256;for(const x of[-1,1]){const S=v(x*.415),R=M(1.703);n.fillStyle="#f4efe9",n.beginPath(),n.ellipse(S,R,5*P,2.2*P,0,0,7),n.fill(),n.fillStyle="#2a1a12",n.beginPath(),n.arc(S,R,2.1*P,0,7),n.fill(),n.strokeStyle=He(t.skin,"#1a0f0a",.7),n.lineWidth=1.3*P,n.lineCap="round",n.beginPath(),n.moveTo(S-5.4*P,R-1.4*P),n.quadraticCurveTo(S,R-3.6*P,S+5.4*P,R-1.4*P),n.stroke(),n.strokeStyle=He(t.hair,"#120c08",.3),n.lineWidth=2.6*P,n.beginPath(),n.moveTo(v(x*.19),M(1.722)),n.quadraticCurveTo(v(x*.42),M(1.731),v(x*.66),M(1.722)),n.stroke()}n.strokeStyle=He(t.skin,"#5a1f1a",.55),n.lineWidth=1.6*P,n.beginPath(),n.moveTo(v(-.21),M(1.628)),n.quadraticCurveTo(v(0),M(1.624),v(.21),M(1.628)),n.stroke()}if(y(t.beard,"source-over"),t.scalp){const P=ll(t.scalp,_,g),x=ve(_,g),S=x.getContext("2d");S.fillStyle=t.hair,S.fillRect(0,0,_,g),S.globalCompositeOperation="destination-in",S.drawImage(P,0,0),n.drawImage(x,d,m);const R=t.hairlineImg&&Md.indexOf(t.hairline);if(R>=0){const N=ll(t.hairlineImg,_,g,R),z=ve(_,g),A=z.getContext("2d");A.fillStyle=t.hairStyle==="buzz"?He(t.hair,t.skin,.2):t.hair,A.fillRect(0,0,_,g),A.globalCompositeOperation="destination-in",A.drawImage(N,0,0),n.save(),n.globalAlpha=t.hairStyle==="buzz"?.8:1,n.drawImage(z,d,m),n.restore()}}else{const P=[[0,1.758],[.45,1.757],[.8,1.748],[1,1.722],[1.12,1.69],[1.2,1.668],[1.34,1.664],[1.42,1.7],[1.62,1.712],[1.86,1.69],[2.1,1.655],[2.5,1.632],[Math.PI,1.628]];n.fillStyle=t.hairStyle==="buzz"?He(t.hair,t.skin,.28):t.hair,n.beginPath(),n.moveTo(d,m);for(let x=P.length-1;x>=0;x--)n.lineTo(v(-P[x][0]),M(P[x][1]));for(let x=1;x<P.length;x++)n.lineTo(v(P[x][0]),M(P[x][1]));n.lineTo(d+_,m),n.closePath(),n.fill()}{const P=e/2,x=e/2,S=e/4,R=e/4,N=t.hairStyle==="buzz"?He(t.hair,t.skin,.28):t.hair;n.fillStyle=N,n.fillRect(P,x,S,R),t.hairStrands&&(n.save(),n.globalCompositeOperation="soft-light",n.drawImage(YM(t.hairStrands),P,x,S,R),n.restore());const z=e*.75;if(t.eyes)n.drawImage(t.eyes,z,x,S,R);else{const A=z+S/2,D=x+R/2,O=S*.42,X=S*Td,G=n.createRadialGradient(A,D,X,A,D,O*1.05);G.addColorStop(0,"#efebe6"),G.addColorStop(.6,"#ddd5ce"),G.addColorStop(1,"#b89d94"),n.fillStyle=G,n.fillRect(z,x,S,R);const k=He(t.eyeColor||"#6a4428","#140a05",.3),K=n.createRadialGradient(A,D,X*.3,A,D,X);K.addColorStop(0,He(k,"#9a6a44",.14)),K.addColorStop(.55,k),K.addColorStop(.8,He(k,"#120a06",.5)),K.addColorStop(.93,"#0c0705"),K.addColorStop(1,"#0a0604"),n.fillStyle=K,n.beginPath(),n.arc(A,D,X,0,7),n.fill(),n.fillStyle="#070403",n.beginPath(),n.arc(A,D,X*.36,0,7),n.fill();const $=S*.42/15.1,nt=Y=>D-(3.2*(1-Math.pow(Math.min(1,Math.abs(Y)/(10.5*$)),2.2))-.75)*$,V=Y=>{n.beginPath(),n.moveTo(z,x);for(let Z=0;Z<=64;Z++){const Q=z+S*Z/64;n.lineTo(Q,nt(Q-A)+Y)}n.lineTo(z+S,x),n.closePath(),n.fill()};n.fillStyle="rgba(40,22,14,0.09)";for(let Y=6;Y>=1;Y--)V(Y*.32*$);n.fillStyle="rgba(24,14,10,0.5)",V(.12*$),n.fillStyle="rgba(22,13,9,0.96)",V(0),n.fillStyle="#ffffff",n.beginPath(),n.arc(A+Os[0]*X,D+Os[1]*X,Os[2]*X,0,7),n.fill(),n.fillStyle="rgba(255,255,255,0.40)",n.beginPath(),n.ellipse(A+X*.34,D+X*.4,X*.16,X*.08,-.4,0,7),n.fill()}}const L=!!t.gk,E=t.sleeve||a,T={skin:t.skin,hair:t.hairStyle==="buzz"?He(t.hair,t.skin,.28):t.hair,shorts:t.shorts,socks:t.socks,boots:t.boots||"#f2f2f2",sleeve:E,cuff:c,upperArm:L||t.longSleeve?E:t.skin,forearm:L||t.longSleeve?E:t.skin,hand:L?t.glove||"#f4f4f4":t.skin,shortsTrim:t.shortsTrim||t.shorts,sockTrim:t.sockTrim||t.socks,ear:He(t.skin,"#7a3b2a",.12),bootSole:t.bootSole||He(t.boots||"#f2f2f2","#1a1a1a",.55),bootAccent:t.bootAccent||He(t.boots||"#f2f2f2","#1a1a1a",.25),spare:"#808080"};return oo.forEach((P,x)=>{n.fillStyle=T[P]||"#ff00ff",n.fillRect(x%8*e/8,(x<8?.75:.875)*e,e/8,e/8)}),i}let Ed=typeof document>"u"||!document.fonts?Promise.resolve():document.fonts.load(bd(64)).catch(()=>{}),wd=!1;Ed.then(()=>{wd=!0});const Os=[-.3,-.24,.22],Td=.205,Di={shirt:.74,head:.56,hairtex:.5,eyes:.06,skin:.58,hair:.5,shorts:.68,socks:.9,boots:.32,sleeve:.74,cuff:.74,upperArm:.58,forearm:.58,hand:.6,shortsTrim:.68,sockTrim:.9,ear:.56,bootSole:.7,bootAccent:.4,spare:.8},KM=new Set(["skin","upperArm","forearm","hand","ear"]),Wu=new Map;function JM({flipY:i=!0,gk:t=!1,longSleeve:e=!1,face:n=null}={}){let s=Wu.get(n||"none");s||Wu.set(n||"none",s=new Map);const r=`${i}|${t}|${e}`;if(s.has(r))return s.get(r);const a=n?1024:256,o=ve(a,a),c=o.getContext("2d"),l=(d,m,_,g,p,M=0)=>{c.fillStyle=`rgb(${Math.round(M*255)},${Math.round(d*255)},0)`,c.fillRect(m,_,g,p)};l(Di.shirt,0,0,a,a/2),l(Di.head,0,a/2,a/2,a/4,1),l(Di.hairtex,a/2,a/2,a/4,a/4),l(Di.eyes,a*.75,a/2,a/4,a/4,.45);{const d=a/4,m=d*Td;c.fillStyle=`rgb(0,${Math.round(Di.eyes*255)},255)`,c.beginPath(),c.arc(a*.75+d/2+Os[0]*m,a/2+d/2+Os[1]*m,Os[2]*m,0,7),c.fill()}if(n){const d=a/2,m=a/4,_=ve(d,m),g=_.getContext("2d");g.drawImage(n,0,0,d,m);const p=g.getImageData(0,0,d,m),M=p.data;for(let v=0;v<M.length;v+=4)M[v+1]=M[v],M[v]=255,M[v+2]=0,M[v+3]=255;c.putImageData(p,0,a/2)}const h=d=>(t||e)&&(d==="upperArm"||d==="forearm")||t&&d==="hand",u=d=>(t||e)&&(d==="upperArm"||d==="forearm")?Di.sleeve:t&&d==="hand"?.8:Di[d];oo.forEach((d,m)=>l(u(d),m%8*a/8,(m<8?.75:.875)*a,a/8,a/8,KM.has(d)&&!h(d)));const f=new ed(o);return f.flipY=i,f.colorSpace=nn,f.generateMipmaps=!1,f.minFilter=en,s.set(r,f),f}function ZM(i,t=512){const e=ve(t,t);Hu(e,i);const n=Xe(e);return wd||Ed.then(()=>{Hu(e,i),n.needsUpdate=!0}),n}const Xu=new qt,fr=new I,Ad=["hipsRx","hipsRy","hipsRz","spineRx","spineRy","spineRz","chestRx","chestRy","chestRz","neckRx","neckRy","headRx","headRy","armLx","armLy","armLz","foreL","armRx","armRy","armRz","foreR","legLx","legLy","legLz","shinL","footL","flatL","legRx","legRy","legRz","shinR","footR","flatR"],J=Object.fromEntries(Ad.map((i,t)=>[i,t])),Ss=Ad.length,QM=[["armLx","armRx"],["armLy","armRy"],["armLz","armRz"],["foreL","foreR"],["legLx","legRx"],["legLy","legRy"],["legLz","legRz"],["shinL","shinR"],["footL","footR"],["flatL","flatR"]],t1=["hipsRy","hipsRz","spineRy","spineRz","chestRy","chestRz","neckRy","headRy"],Sr=Math.PI*2,hi=(i,t,e)=>Math.max(t,Math.min(e,i)),tn=(i,t,e)=>{const n=hi((e-i)/(t-i),0,1);return n*n*(3-2*n)},$e=(i,t,e)=>i+(t-i)*e,Ea=[.9,3.2,6,8.6],cl={thA:[.34,.46,.62,.7],thO:[.02,.12,.22,.28],knS:[1,1.35,1.8,2.1],knT:[.12,.3,.38,.44],lean:[.03,.1,.17,.25],arA:[.3,.55,.85,1.05],elb:[.35,1.25,1.5,1.55],pY:[.07,.1,.14,.17],air:[0,.015,.03,.04],heel:[1,.6,.2,0],fs:[0,.26,.35,.4],ft:[1.12,1,.97,.95]};function e1(i,t){let e=0;for(;e<2&&i>Ea[e+1];)e++;const n=hi((i-Ea[e])/(Ea[e+1]-Ea[e]),0,1);for(const s in cl)t[s]=$e(cl[s][e],cl[s][e+1],n);return t}const qu=i=>1.25+.37*i,Ia=i=>(i%Sr+Sr)%Sr/Math.PI,kl=(i,t)=>i>=t.fs&&i<=t.ft;function $u(i,t,e,n,s){const r=Ia(e);if(kl(r,n)){const a=(r-n.fs)/(n.ft-n.fs);i[J["leg"+t+"x"]]=n.thO+n.thA*Math.cos(Math.PI*r),i[J["shin"+t]]=.5*n.knT+.5*n.knT*Math.sin(Math.PI*a)+s,i[J["flat"+t]]=1,i[J["foot"+t]]=.3*n.heel*(1-tn(0,.18,a))-.7*tn(.6,1,a)}else{const a=(r>n.ft?r-n.ft:r+2-n.ft)/(2+n.fs-n.ft),o=1-tn(0,.2,a),c=tn(.78,1,a),l=r>n.ft?r:r+2,h=l+.16*Math.sin(Math.PI*hi((l-n.ft)/(2-n.ft),0,1));i[J["leg"+t+"x"]]=n.thO+n.thA*Math.cos(Math.PI*h),i[J["shin"+t]]=.5*n.knT+n.knS*Math.sin(Math.PI*a**.72)+s*c,i[J["flat"+t]]=o+c,i[J["foot"+t]]=-.7*o-.35*(1-o)*(1-c)+.3*n.heel*c}}const ju=(i,t)=>{if(t<=0||t>=i.length-1)return 0;const e=i[t][0]-i[t-1][0],n=i[t+1][0]-i[t][0],s=(i[t][1]-i[t-1][1])/e,r=(i[t+1][1]-i[t][1])/n;if(s*r<=0)return 0;const a=2*n+e,o=n+2*e;return(a+o)/(a/s+o/r)},n1=(i,t)=>{const e=t.length;if(i<=t[0][0])return t[0][1];if(i>=t[e-1][0])return t[e-1][1];let n=1;for(;t[n][0]<i;)n++;const[s,r]=t[n-1],[a,o]=t[n],c=a-s,l=(i-s)/c,h=l*l,u=h*l;return(2*u-3*h+1)*r+(u-2*h+l)*c*ju(t,n-1)+(-2*u+3*h)*o+(u-h)*c*ju(t,n)},i1={shot:i=>({dur:.92,hit:.33,gate:1.45,ground:[[.05,"air",.025],[.13,"L"],[.45,"air",.045*i],[.6,"R"],[.76,"both"]],k:{legRx:[[0,.2],[.08,-.35],[.13,-.55],[.22,-.65-.2*i],[.28,-.1],[.33,.5],[.44,.85+.75*i],[.52,1.1],[.6,.32],[.76,.1],[.92,.15]],shinR:[[0,.3],[.08,.5],[.13,1],[.22,1.5+.45*i],[.28,1.75],[.33,1.1],[.44,.4],[.52,.55],[.6,.35],[.76,.45],[.92,.3]],footR:[[0,0],[.08,-.5],[.22,-.6],[.28,-.55],[.33,-.25],[.38,-.4],[.44,-.55],[.52,-.3],[.6,.12],[.7,0]],flatR:[[.56,0],[.62,1]],legRz:[[0,.03],[.22,.12],[.33,.02],[.44,-.1],[.6,.03]],legRy:[[0,0],[.22,.15],[.33,.05],[.6,0]],legLx:[[0,.45],[.08,.55],[.13,.42],[.22,.25],[.33,.05],[.44,-.15],[.52,-.4],[.6,-.35],[.76,.25],[.92,.1]],shinL:[[0,.9],[.08,.35],[.13,.15],[.22,.38],[.33,.38],[.44,.3],[.52,.9],[.6,1],[.76,1.2],[.92,.4]],footL:[[0,-.2],[.08,.15],[.13,.1],[.18,0],[.38,0],[.5,-.45],[.6,-.5],[.76,-.2],[.92,0]],flatL:[[.11,0],[.17,1],[.38,1],[.48,0]],legLz:[[0,.05]],legLy:[[0,.12]],hipsRy:[[0,-.05],[.13,-.2],[.22,-.35*i],[.28,-.05],[.33,.18],[.44,.42*i],[.6,.2],[.92,0]],hipsRx:[[0,0],[.13,.04],[.22,.02],[.33,-.05],[.44,-.03],[.92,0]],hipsRz:[[0,0],[.22,.06],[.33,.08],[.6,0],[.92,0]],spineRx:[[0,-.05],[.13,.04],[.22,.05],[.33,-.07],[.44,-.03],[.6,-.06],[.92,-.04]],chestRx:[[0,-.05],[.13,.03],[.22,.04],[.33,-.05],[.44,-.02],[.6,-.05],[.92,-.04]],spineRy:[[0,0],[.22,-.06],[.33,.04],[.44,.08],[.6,.03],[.92,0]],chestRy:[[0,0],[.22,-.12],[.33,.08],[.44,.15],[.6,.05],[.92,0]],spineRz:[[0,0],[.22,-.06],[.33,-.08],[.6,0],[.92,0]],chestRz:[[0,0],[.22,-.05],[.33,-.04],[.6,0]],neckRx:[[0,.1],[.13,-.15],[.22,-.25],[.33,-.32],[.44,-.18],[.6,.05],[.92,.1]],headRx:[[0,.04],[.22,-.1],[.33,-.12],[.5,0],[.92,.04]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.13,-.1],[.22,-.2],[.33,.15],[.44,-.35],[.6,-.2],[.76,.2],[.92,0]],armLz:[[0,.2],[.13,.8],[.22,1.3],[.33,.95],[.44,.6],[.6,.45],[.92,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.13,.6],[.22,.35],[.33,.5],[.44,.7],[.6,.9],[.92,1]],armRx:[[0,.3],[.13,-.2],[.22,-.45],[.33,-.25],[.44,.35],[.6,.25],[.76,-.2],[.92,0]],armRz:[[0,.15],[.22,.35],[.33,.3],[.44,.25],[.92,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.22,.5],[.33,.55],[.44,.8],[.92,1]]}}),pass:i=>({dur:.66,hit:.24,gate:1.45,ground:[[.04,"air",.015],[.11,"L"],[.4,"both"]],k:{legRx:[[0,.2],[.06,-.15],[.11,-.3],[.18,-.3-.15*i],[.24,.2],[.34,.3+.25*i],[.48,.2],[.66,.15]],shinR:[[0,.3],[.06,.5],[.11,.6],[.18,.62],[.24,.56],[.34,.45],[.48,.38],[.66,.3]],footR:[[0,0],[.11,.1],[.18,.2],[.34,.2],[.44,.05],[.66,0]],flatR:[[.36,0],[.42,1]],legRy:[[0,.05],[.11,.3],[.18,.95],[.3,1],[.4,.85],[.5,.2],[.66,.05]],legRz:[[0,.03],[.18,.15],[.24,.12],[.34,.06],[.5,.03]],legLx:[[0,.45],[.06,.5],[.11,.35],[.18,.18],[.24,.05],[.34,-.05],[.48,-.15],[.66,.05]],shinL:[[0,.9],[.06,.3],[.11,.18],[.18,.3],[.24,.3],[.34,.28],[.48,.4],[.66,.3]],footL:[[0,-.2],[.06,.12],[.11,.1],[.16,0],[.4,0],[.48,-.2],[.66,0]],flatL:[[.09,0],[.15,1]],legLz:[[0,.04]],legLy:[[0,.1]],hipsRy:[[0,-.03],[.11,-.1],[.18,-.18],[.24,.05],[.34,.2],[.5,.08],[.66,0]],hipsRx:[[0,0],[.24,-.05],[.66,0]],hipsRz:[[0,0],[.24,.05],[.66,0]],spineRx:[[0,-.05],[.24,-.08],[.66,-.03]],chestRx:[[0,-.05],[.24,-.07],[.66,-.03]],spineRy:[[0,0],[.18,-.04],[.34,.06],[.66,0]],chestRy:[[0,0],[.18,-.06],[.34,.08],[.66,0]],spineRz:[[0,0]],chestRz:[[0,0]],neckRx:[[0,.08],[.11,-.15],[.24,-.3],[.4,-.05],[.66,.06]],headRx:[[0,.03],[.24,-.1],[.4,0],[.66,.03]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.11,0],[.18,.1],[.34,-.2],[.66,0]],armLz:[[0,.2],[.11,.45],[.18,.6],[.34,.45],[.66,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.18,.5],[.66,.9]],armRx:[[0,.3],[.11,-.1],[.18,-.25],[.34,.2],[.66,0]],armRz:[[0,.15],[.18,.35],[.34,.25],[.66,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.18,.55],[.66,.9]]}})},Yu=[[0,-.08,.066],[0,-.08,-.11],[0,-.058,-.196]];class s1{constructor(t,e){this.root=t,this.B=e,this.p=new Float32Array(Ss),this.q=new Float32Array(Ss),this.g={},this.phase=0,this.t=Math.random()*10,this.v=0,this.vs=0,this.acc=0,this.turn=0,this.yaw=t.rotation.y;const n=e.hips.position.y,s=-e.legL.position.y,r=-e.shinL.position.y,a=-e.footL.position.y;this.dim={hy:n,L1:r,L2:a,base:n-s-r-a+s},this.mode="move",this.jw=0,this.gw=0,this.k=null,this.onKick=null,this.y=n,this.yT=n,this._slide=new I,this.lock=null,this.yA=n;for(const o of["armL","armR","legL","legR"])e[o].rotation.order="XZY";e.hips.rotation.order="YXZ"}kick({type:t="shot",foot:e="R",power:n=1}={}){const s=i1[t](hi(n,.3,1)),r=e==="L";let a=0;if(this.vs>1.2){const o=Ia(this.phase+(r?Math.PI:0)),c=s.gate-.1,l=s.gate+.3;(o<c||o>l)&&(a=((s.gate-o)%2+2)%2*Math.PI/(Sr*this.vs/qu(this.vs))),a>.35&&(a=0)}return this.k={t:-a,d:s,left:r,done:!1,seg:-1},this.lock=null,a+s.hit}get slide(){return this._slide}instep(t="R",e=new I){return this.root.updateMatrixWorld(!0),e.set(0,-.045,-.1).applyMatrix4(this.B["foot"+t].matrixWorld)}get kicking(){return!!this.k}update(t,e=0){const n=this.p,s=this.B;if(t>0){this.acc+=((e-this.v)/t-this.acc)*Math.min(1,t*6);let R=this.root.rotation.y-this.yaw;R=Math.atan2(Math.sin(R),Math.cos(R)),this.turn+=(hi(R/t,-6,6)-this.turn)*Math.min(1,t*5)}this.yaw=this.root.rotation.y,this.v=e,this.t+=t,this.vs+=(e-this.vs)*Math.min(1,t*8);const r=this.vs,a=this.t;this.phase+=Sr*e*t/qu(Math.max(e,.6));const o=this.phase,c=Math.cos(o),l=Math.sin(o),h=tn(2,9,-this.acc)*tn(.5,3,r+1),u=tn(2,7,this.acc),f=tn(.15,1.1,r),d=tn(1.6,5,r),m=e1(r,this.g);m.thA*=1-.3*h,m.thO+=.07*u,n.fill(0),$u(n,"L",o,m,.3*h),$u(n,"R",o+Math.PI,m,.3*h);const _=m.lean+.16*u-.2*h;n[J.hipsRx]=-.3*_,n[J.spineRx]=-.35*_,n[J.chestRx]=-.35*_,n[J.neckRx]=.4*_,n[J.headRx]=.2*_,n[J.hipsRy]=-m.pY*c,n[J.spineRy]=.9*m.pY*c,n[J.chestRy]=.9*m.pY*c,n[J.hipsRz]=-.035*l,n[J.spineRz]=.025*l;const g=-m.arA*c,p=m.arA*c,M=.45+.3*tn(4,8,r);if(n[J.armLx]=(g>0?g*M:g)-.1*d,n[J.armRx]=(p>0?p*M:p)-.1*d,n[J.foreL]=m.elb*(1+.28*(g/m.arA)),n[J.foreR]=m.elb*(1+.28*(p/m.arA)),n[J.armLz]=n[J.armRz]=.13+.05*d+.3*h,n[J.armLy]=.3*d*Math.max(0,g),n[J.armRy]=.3*d*Math.max(0,p),f<1){const R=this.q,N=Math.sin(a*1.7),z=Math.sin(a*.43);R.fill(0),R[J.legLx]=.05+.01*z,R[J.legRx]=-.02-.01*z,R[J.shinL]=.1,R[J.shinR]=.05,R[J.flatL]=R[J.flatR]=1,R[J.legLz]=R[J.legRz]=.035,R[J.legLy]=R[J.legRy]=.12,R[J.hipsRz]=.015*z,R[J.spineRz]=-.012*z,R[J.chestRx]=.012*N,R[J.spineRx]=-.02,R[J.neckRy]=.1*Math.sin(a*.31),R[J.headRy]=.08*Math.sin(a*.31),R[J.armLx]=.04,R[J.armRx]=-.02,R[J.armLz]=R[J.armRz]=.14+.012*N,R[J.foreL]=.24,R[J.foreR]=.2,R[J.armLy]=R[J.armRy]=.25;for(let A=0;A<Ss;A++)n[A]=$e(R[A],n[A],f)}this.jw+=((this.mode==="jockey"?1:0)-this.jw)*Math.min(1,t*7+(t===0?1:0)),this.gw+=((this.mode==="gk"?1:0)-this.gw)*Math.min(1,t*7+(t===0?1:0));const v=Math.max(this.jw,this.gw);if(v>.001){const R=this.q,N=this.gw/(this.jw+this.gw),z=Math.sin(a*3.1)*.03,A=.5*f;R.fill(0),R[J.legLx]=.58+z+A*.3*c,R[J.legRx]=.5+z-A*.3*c,R[J.shinL]=.95+2*z+A*.3*Math.max(0,-l),R[J.shinR]=.85+2*z+A*.3*Math.max(0,l),R[J.flatL]=R[J.flatR]=1,R[J.legLz]=R[J.legRz]=$e(.26,.34,N),R[J.legLy]=R[J.legRy]=.2,R[J.hipsRx]=-.12,R[J.spineRx]=-.2,R[J.chestRx]=-.14,R[J.neckRx]=.3,R[J.headRx]=.12,R[J.armLx]=$e(.2,.55,N),R[J.armRx]=$e(.3,.55,N),R[J.armLz]=$e(.55,.5,N),R[J.armRz]=$e(.5,.5,N),R[J.foreL]=$e(.95,1,N),R[J.foreR]=$e(1,1,N),R[J.armLy]=R[J.armRy]=$e(.2,-.2,N);for(let D=0;D<Ss;D++)n[D]=$e(n[D],R[D],v)}if(this.k&&(this.k.t+=t)>0){const R=this.k,N=R.d,z=this.q;!R.done&&R.t>=N.hit&&(R.done=!0,this.onKick?.(R));const A=tn(0,.09,R.t)*(1-tn(N.dur-.2,N.dur,R.t));for(let D=0;D<Ss;D++)z[D]=n[D];for(const D in N.k)z[J[D]]=n1(R.t,N.k[D]);if(R.left){for(const[D,O]of QM){const X=z[J[D]];z[J[D]]=z[J[O]],z[J[O]]=X}for(const D of t1)z[J[D]]=-z[J[D]]}for(let D=0;D<Ss;D++)n[D]=$e(n[D],z[D],A);R.t>=N.dur&&(this.k=null)}const y=hi(this.turn*r*.035,-.32,.32);s.hips.rotation.set(n[J.hipsRx],n[J.hipsRy],n[J.hipsRz]+y),s.spine.rotation.set(n[J.spineRx],n[J.spineRy],n[J.spineRz]),s.chest.rotation.set(n[J.chestRx],n[J.chestRy],n[J.chestRz]-y*.4),s.neck.rotation.set(n[J.neckRx],n[J.neckRy],-y*.4),s.head.rotation.set(n[J.headRx],n[J.headRy],0),s.armL.rotation.set(n[J.armLx],-n[J.armLy],-n[J.armLz]),s.armR.rotation.set(n[J.armRx],n[J.armRy],n[J.armRz]),s.foreL.rotation.x=n[J.foreL],s.foreR.rotation.x=n[J.foreR],s.legL.rotation.set(n[J.legLx],n[J.legLy],-n[J.legLz]),s.legR.rotation.set(n[J.legRx],-n[J.legRy],n[J.legRz]),s.shinL.rotation.x=-n[J.shinL],s.shinR.rotation.x=-n[J.shinR],s.footL.rotation.x=n[J.flatL]*(n[J.shinL]-n[J.legLx]-n[J.hipsRx])+n[J.footL],s.footR.rotation.x=n[J.flatR]*(n[J.shinR]-n[J.legRx]-n[J.hipsRx])+n[J.footR];const L=this.plant();let E=L;this._slide.set(0,0,0);const T=this.k&&this.k.t>0?this.groundMode():null;if(T){const R=this.k;if(T.side)this.y=E=this.plant(T.side),s.hips.position.y=E,this.footLock(T.side,T.i);else if(T.air){R.seg!==T.i&&(R.seg=T.i,this.yA=this.y);const N=hi((R.t-T.t0)/(T.t1-T.t0),0,1),z=T.next?this.plant(T.next):L;this.y=E=Math.max(L,$e(this.yA,z,tn(0,1,N))+T.hop*Math.sin(Math.PI*N)),this.lock=null}else this.lock=null,this.y=t>0?Math.max(L,this.y+(L-this.y)*Math.min(1,t*20)):L;T.side&&(R.seg=T.i),s.hips.position.y=this.y,this.yT=this.y;return}this.lock=null;const P=Ia(o),x=Ia(o+Math.PI);if(f>.5&&v<.5&&!(this.k&&this.k.t>0)&&!kl(P,m)&&!kl(x,m)){const R=P>m.ft&&P<1+m.fs?P:x,N=hi((R-m.ft)/(1+m.fs-m.ft),0,1),z=m.thO+m.thA*Math.cos(Math.PI*m.fs)+n[J.hipsRx],A=this.dim.base+this.dim.L1*Math.cos(z)+this.dim.L2*Math.cos(z-.5*m.knT);E=Math.max(L,$e(this.yT,A,N)+m.air*Math.sin(Math.PI*N))}else this.yT=L;this.y=t>0?Math.max(L,this.y+(E-this.y)*Math.min(1,t*30)):E,s.hips.position.y=this.y}groundMode(){const t=this.k,e=t.d.ground,n=h=>t.left&&(h==="L"||h==="R")?h==="L"?"R":"L":h;let s=-1;for(let h=0;h<e.length;h++)t.t>=e[h][0]&&(s=h);if(s<0)return null;const[r,a,o=0]=e[s],c=e[s+1]?.[0]??t.d.dur,l=e[s+1]?.[1];return a==="both"?{i:s,both:!0}:a==="air"?{i:s,air:!0,t0:r,t1:c,hop:o,next:l==="L"||l==="R"?n(l):null}:{i:s,side:n(a)}}footLock(t,e){this.root.updateMatrixWorld(!0),fr.set(...Yu[1]).applyMatrix4(this.B["foot"+t].matrixWorld),!this.lock||this.lock.seg!==e?this.lock={seg:e,side:t,x:fr.x,z:fr.z}:this._slide.set(fr.x-this.lock.x,0,fr.z-this.lock.z)}plant(t){const e=this.B;let n=9;e.hips.position.y=this.dim.hy,e.hips.updateMatrix();for(const s of t?[t]:["L","R"]){const r=e["leg"+s],a=e["shin"+s],o=e["foot"+s];r.updateMatrix(),a.updateMatrix(),o.updateMatrix(),Xu.multiplyMatrices(e.hips.matrix,r.matrix).multiply(a.matrix).multiply(o.matrix);const c=Xu.elements;for(const[l,h,u]of Yu)n=Math.min(n,c[1]*l+c[5]*h+c[9]*u+c[13])}return this.dim.hy-n}}let hl=null;function r1(){if(!hl){const t=ve(64,64),e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"rgba(0,0,0,0.55)"),n.addColorStop(.6,"rgba(0,0,0,0.22)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),hl=Xe(t)}const i=new le(new Sn(1.1,.8).rotateX(-Math.PI/2),new xn({map:hl,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.6}));return i.position.y=.022,i.renderOrder=1,i}function Rd(i){const t=new Bi,{list:e,by:n}=VM(),s=new $n({map:ZM(i,i.res||256),roughness:1,roughnessMap:JM({gk:!!i.gk,longSleeve:!!i.longSleeve}),metalness:0,envMapIntensity:i.envIntensity??.45});i.envMap&&(s.envMap=i.envMap);const r=new Ey(GM(i.hairStyle||"short"),s);r.add(n.hips),r.bind(new cc(e)),r.castShadow=!0,r.frustumCulled=!0,r.boundingSphere=new wn(new I(0,.9,0),1.5);const a=(i.height||1.8)/1.8,o=a*(i.build||1);r.scale.set(o,a,o),t.add(r,r1()),t.position.set(i.x||0,0,i.z||0);const c=new s1(t,n);return t.userData={anim:c,bones:n,mesh:r},c.update(0,0),t}const Dn={white:{shirt:"#f4f6fa",trim:"#8f0f24",sleeve:"#8f0f24",shorts:"#f4f6fa",shortsTrim:"#8f0f24",socks:"#8f0f24",sockTrim:"#f4f6fa",ink:"#8f0f24"},red:{shirt:"#d0111f",trim:"#1a1a1e",shorts:"#f4f4f4",shortsTrim:"#d0111f",socks:"#1a1a1e",sockTrim:"#d0111f",ink:"#ffffff"},keeper:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1},keeper2:{shirt:"#2e7d32",trim:"#0f2a12",shorts:"#2e7d32",socks:"#2e7d32",ink:"#f4f6fa",gk:1}},Bl="./models/";let yn=null;const Qe=i=>new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error(i)),n.src=Bl+i});async function Cd(){if(yn)return yn;const{loadPlayerModel:i,playerFromGLTF:t}=await Wt(async()=>{const{loadPlayerModel:p,playerFromGLTF:M}=await import("./gltfPlayer-CS0PnqI3.js");return{loadPlayerModel:p,playerFromGLTF:M}},[],import.meta.url),[e,n,s,r,a,o,c,l,h,u,f,d,m,_,g]=await Promise.all([i(Bl+"player.glb"),i(Bl+"player_hi.glb").catch(()=>null),Qe("face_01.png"),Qe("head_detail.png"),Qe("brows.png").catch(()=>null),Qe("face_rough.png").catch(()=>null),Qe("scalp_full.png"),Qe("scalp_fade.png"),Qe("scalp_buzz.png"),Qe("scalp_part.png").catch(()=>null),Qe("hair_strands.png"),Qe("hair_strands_curly.png"),Qe("brows_thin.png").catch(()=>null),Qe("brows_thick.png").catch(()=>null),Qe("hairline.png").catch(()=>null)]);return yn={game:e,hi:n||e,make:t,images:{face:s,headDetail:r,brows:a,faceRough:o,browsThin:m,browsThick:_,hairlineImg:g},scalp:{full:c,fade:l,buzz:h,part:u||c},strands:{straight:f,curly:d}},yn}function Ld(i,t="game"){if(!yn)return Rd(i);const e=qM(i.hairStyle);return yn.make(t==="hi"?yn.hi:yn.game,{res:t==="far"?512:1024,...i,hairStyle:e.id,...yn.images,scalp:yn.scalp[e.scalp],hairStrands:e.strands?yn.strands[e.strands]:null,lod:t==="far"})}const a1=Object.freeze(Object.defineProperty({__proto__:null,loadModels:Cd,spawnPlayer:Ld},Symbol.toStringTag,{value:"Module"})),zl=()=>{const{w:i,h:t}=Qa();return i/t},ul=13172526,fl=(i,t=.95)=>new xn({color:i,transparent:!0,opacity:t,depthWrite:!1,fog:!1,side:Fe,toneMapped:!1});function ki(i,t,e,n,s,r={},a="far"){const o=Ld({...t,num:e,x:n,z:s,...Sd(de),boots:["#e9e9e9","#f5c451","#30d5c8","#111111"][de()*4|0],height:1.72+de()*.16,build:.96+de()*.09,...r},a);return i.add(o),o}const br=(i,t,e)=>{i.rotation.y=Math.atan2(-0,-e)};function Pd(i){const t=ve(128,64),e=t.getContext("2d");e.fillStyle="#fafafa",e.fillRect(0,0,128,64),e.fillStyle="#1b1b1f";for(let s=0;s<9;s++)e.beginPath(),e.arc(s*37%128,10+s*23%50,7,0,7),e.fill();const n=new le(new mc(.11,20,14),new $n({map:Xe(t),roughness:.4}));return n.castShadow=!0,i.add(n),n}function o1(i){const t=new Bi,e=new le(new dc(.7,.8,48).rotateX(-Math.PI/2),fl(ul));e.position.y=.05,t.add(e);const n=new od,s=.5;n.moveTo(0,s),n.lineTo(s,-s*.35),n.lineTo(s*.45,-s*.35),n.lineTo(0,s*.25),n.lineTo(-s*.45,-s*.35),n.lineTo(-s,-s*.35),n.closePath();const r=new le(new pc(n).rotateX(-Math.PI/2),fl(ul));r.position.set(0,.06,-1.35),t.add(r);const a=new le(new fc(.12,.22,3).rotateX(Math.PI),fl(ul));return a.position.y=2.2,t.add(a),t.renderOrder=5,i.add(t),t}const wa=(i,t)=>Math.atan2(-i,-t);function dl(i,t,e,n=7){let s=t-i.rotation.y;s=Math.atan2(Math.sin(s),Math.cos(s)),i.rotation.y+=s*Math.min(1,e*n)}const Gl={name:"YUTY",skin:"#e2ad82",hair:"#2a2a30",hairStyle:"short",faceShape:"a",boots:"#f2f2f2",height:1.8,build:1,res:1024};function l1(i){gd(12345);const t=new lc,e=vd(t,{quality:i});let n=ki(t,Dn.white,30,0,6,{...Gl,res:2048},"hi");br(n,0,-1);const s=Pd(t);s.position.set(.3,.11,5.45),e.aimLight(0,0);const r=xd(t),a=new ke(66,zl(),.3,600);let o="title",c=0,l=0,h=null,u={top:0,bottom:.4};const f=(d,m)=>{if(n.userData.anim.update(d,0),a.aspect=zl(),r(o!=="title",0,6),o==="title")a.clearViewOffset(),a.fov=66,a.position.set(.75+Math.sin(m*.11)*.25,1.35+Math.sin(m*.07)*.08,9.6+Math.sin(m*.09)*.25),a.lookAt(-.15+Math.sin(m*.05)*.6,3.6,-30);else{l+=d*.25,c+=(Math.sin(l)*.5-c)*Math.min(1,d*2);const[_,g,p]=o==="face"?[.42,1.66,26]:o==="feet"?[.62,.1,28]:[2.05,.98,30],M=Math.max(.2,u.bottom-u.top-.06),v=_/(.86*M*2*Math.tan(p*Math.PI/360));a.fov=p,a.position.set(Math.sin(c)*v,g+(o==="face"?.02:o==="feet"?.45:.12),6-Math.cos(c)*v),a.lookAt(0,g,6);const y=1e3,L=Math.round(y/a.aspect),E=(u.top+u.bottom)/2+.02;a.setViewOffset(y,L,0,Math.round((.5-E)*L),y,L)}a.updateProjectionMatrix()};return f(0,0),{scene:t,camera:a,update:f,view(d,m){o=d,m&&(u=m),s.visible=d!=="feet"},setMe(d){const m=JSON.stringify(d);m!==h&&(h=m,t.remove(n),n=ki(t,Dn.white,30,0,6,{...Gl,...d,res:2048},"hi"),br(n,0,-1))}}}function c1(i,t,e){gd(777);const n=new lc,s=vd(n,{quality:i}),r=ki(n,Dn.white,30,0,10,Gl,"game"),a=Pd(n),o=o1(n),c=[[-21,-8],[20,-4],[3,-16],[-9,18],[10,22],[-24,26],[24,28],[0,34],[-6,40],[6,40]].map(([A,D],O)=>ki(n,Dn.white,[11,7,9,8,6,3,2,4,5,14][O],A,D)),l=[[-3,-8],[-7,-28],[7,-29],[-19,-24],[19,-22],[-11,-14],[11,-12],[0,-2],[-15,4],[15,6]].map(([A,D],O)=>ki(n,Dn.red,[6,4,5,2,3,8,14,10,7,11][O],A,D)),h=ki(n,Dn.keeper,1,0,-50.5,{height:1.88});br(h,0,1),h.userData.anim.mode="gk";const u=ki(n,Dn.keeper2,1,0,50,{height:1.88});br(u,0,-1);const f=new ke(70,zl(),.3,600),d=new I,m=new I,_=[...c,...l],g=_.map(A=>({x:A.position.x,z:A.position.z,v:0})),p=6.6,M=45.5,v=9.8,y=A=>{const D=1-Math.min(1,Math.max(0,(A-26)/18))**2;return{x:Math.sin(A*.09)*6*D-2,z:10-A}};let L,E,T,P,x,S;const R=new I,N=()=>{L=0,E=0,T="run",P=0,x=null,S=null,R.set(0,0,0),d.set(0,0,0),m.set(0,0,0),_.forEach((D,O)=>{D.position.set(g[O].x,0,g[O].z),g[O].v=0});const A=y(0);r.position.set(A.x,0,A.z),br(r,0,-1)};N();const z=A=>{const D=r.userData.anim;T==="run"?(E=Math.min(p,E+5.5*A),L>=M&&(T="shoot",S={t:0,hit:D.kick({type:"shot",foot:"R",power:1}),from:a.position.clone()})):T==="shoot"?E=Math.max(2.4,E-7*A):(E=Math.max(0,E-8*A),P+=A,P>3.4&&N()),L+=E*A;const O=y(L),X=y(L+.5),G=X.x-O.x,k=X.z-O.z,K=Math.hypot(G,k)||1,$=G/K,nt=k/K;if(O.x+=R.x,O.z+=R.z,r.position.x=O.x,r.position.z=O.z,dl(r,wa(G,k),A,9),D.update(A,E),(D.slide.x||D.slide.z)&&(R.x-=D.slide.x,R.z-=D.slide.z,O.x-=D.slide.x,O.z-=D.slide.z,r.position.x=O.x,r.position.z=O.z),T==="run"){const Z=L%2.9/2.9,Q=.6+.95*Math.sin(Math.min(1,Z*1.4)*Math.PI/2)-.3*Z;a.position.set(O.x+$*Q-nt*.12,.11,O.z+nt*Q+$*.12),a.rotation.x-=E*A/.11}else if(T==="shoot"){S.t+=A;const Z=D.lock,Q=S.hit-S.t;if(Z&&Z.side==="L"){const tt=r.rotation.y,_t=-Math.sin(tt),Mt=-Math.cos(tt),gt=Math.cos(tt),Pt=-Math.sin(tt),B=Z.x+_t*.18+gt*.2,se=Z.z+Mt*.18+Pt*.2,mt=Q>A?A/Q:1;a.position.x+=(B-a.position.x)*mt,a.position.z+=(se-a.position.z)*mt}else a.position.x+=$*E*.9*A,a.position.z+=nt*E*.9*A;if(a.rotation.x-=E*A/.11,S.t>=S.hit){const gt=Math.hypot(2.9-a.position.x,-52.9-a.position.z)/27;x=new I((2.9-a.position.x)/gt,(1.75-.11)/gt+.5*v*gt,(-52.9-a.position.z)/gt),T="after",e?.("shot")}}else x&&(x.y-=v*A,a.position.addScaledVector(x,A),a.rotation.x-=20*A,a.position.z<-53.9&&!S.in&&(S.in=!0,x.set(x.x*.08,0,0),e?.("goal")),a.position.y<.11&&(a.position.y=.11,x.y=Math.abs(x.y)*.35,x.x*=.8,x.z*=.8));o.position.set(O.x,0,O.z),o.rotation.y=r.rotation.y,o.children[1].visible=T==="run",_.forEach((Z,Q)=>{const tt=g[Q],_t=Q>=c.length,Mt=tt.x+(O.x-tt.x)*(_t?.18:.05),gt=tt.z+(_t?-L*.35:-L*.6),Pt=Mt-Z.position.x,B=gt-Z.position.z,se=Math.hypot(Pt,B),mt=se<.25?0:Math.min(_t?4.6:5.6,se*1.7);tt.v+=Math.max(-7*A,Math.min(4.5*A,mt-tt.v)),se>.01&&(Z.position.x+=Pt/se*tt.v*A,Z.position.z+=B/se*tt.v*A);const bt=Math.hypot(O.x-Z.position.x,O.z-Z.position.z);dl(Z,tt.v>1.2?wa(Pt,B):wa(a.position.x-Z.position.x,a.position.z-Z.position.z),A,6),Z.userData.anim.mode=_t&&bt<13&&tt.v<2.6?"jockey":"move",Z.userData.anim.update(A,tt.v)}),h.position.x+=(Math.max(-2.5,Math.min(2.5,a.position.x*.25))-h.position.x)*Math.min(1,A*2),dl(h,wa(a.position.x-h.position.x,a.position.z-h.position.z),A,5),h.userData.anim.update(A,.4),u.userData.anim.update(A,0);const V=new I(O.x+.35,3.4,O.z+6.5);d.lengthSq()===0?d.copy(V):d.lerp(V,Math.min(1,A*3.5));const Y=new I(O.x*.9,1.7,O.z-32);m.lengthSq()===0?m.copy(Y):m.lerp(Y,Math.min(1,A*2.5)),f.position.copy(d),f.lookAt(m),s.aimLight(O.x,O.z-12),t?.({me:[O.x,O.z],ball:[a.position.x,a.position.z],mates:c.map(Z=>[Z.position.x,Z.position.z]),opps:[...l,h].map(Z=>[Z.position.x,Z.position.z])})};return z(0),{scene:n,camera:f,update:z,reset:N}}const pl=()=>{const{w:i,h:t}=Qa();return i/t};function h1(){const i=new lc;i.background=new Ft(1713976);const t=ve(512,512),e=t.getContext("2d");e.fillStyle="#2f8a45",e.fillRect(0,0,512,512),e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=3,e.strokeRect(0,0,512,512);const n=Xe(t,!0);n.repeat.set(40,40);const s=new le(new Sn(40,40).rotateX(-Math.PI/2),new $n({map:n,roughness:.95}));s.receiveShadow=!0,i.add(s),i.add(new dd(13623551,2375724,1.25));const r=new di(16777215,2.1);r.position.set(-5.6,14,6.8),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:40}),r.shadow.bias=-5e-4,i.add(r,r.target);const a=new di(14674175,.7);a.position.set(40,50,-30),i.add(a);const o=new di(16773602,0),c=new di(13623551,0);o.position.set(-3,4.5,-5),c.position.set(4,3,6),i.add(o,c);const l=xd(i),h=new ke(30,pl(),.2,100);let u=null,f=0,d=null,m=!1;const _={scene:i,camera:h,async look({env:g=!1,closeup:p=!1,create:M=!1}={}){if(l(M,0,0),g&&!d){const{RoomEnvironment:v}=await Wt(async()=>{const{RoomEnvironment:L}=await import("./RoomEnvironment-Cdbga0Bd.js");return{RoomEnvironment:L}},[],import.meta.url),y=new Cl(window.__LR.stage.renderer);d=y.fromScene(new v,.04).texture,y.dispose()}_.env=g?d:null,o.intensity=p?2.2:0,c.intensity=p?1.4:0,r.intensity=p?.9:2.1},spawn(g={}){return u&&i.remove(u),u=Rd({...Dn[g.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,...g}),i.add(u),_.player=u,u},view(g="side",p=6.2,M=.95,v=30,y=0){const L=(u?u.position.x:0)+y,E=u?u.position.z:0;if(h.fov=v,g==="game"){h.fov=70,h.position.set(L+.35,3.4,E+6.5),h.lookAt(L,1.7,E-26),h.aspect=pl(),h.updateProjectionMatrix();return}const T={side:[1,0],back:[0,1],front:[0,-1],q:[.55,.84],qf:[.6,-.8],qfl:[-.6,-.8],left:[-1,0],qb:[-.6,.8]}[g];h.position.set(L+T[0]*p,M+p*.08,E+T[1]*p),h.lookAt(L,M,E),h.aspect=pl(),h.updateProjectionMatrix()},img(g){return new Promise((p,M)=>{const v=new Image;v.onload=()=>p(v),v.onerror=M,v.src=g})},async spawnGLB(g,p={}){const{loadPlayerModel:M,playerFromGLTF:v}=await Wt(async()=>{const{loadPlayerModel:L,playerFromGLTF:E}=await import("./gltfPlayer-CS0PnqI3.js");return{loadPlayerModel:L,playerFromGLTF:E}},[],import.meta.url),y=await M(g);return u&&i.remove(u),u=v(y,{...Dn[p.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,envMap:_.env,...p}),i.add(u),_.player=u,u},async spawnModel(g={},p="game"){const{loadModels:M,spawnPlayer:v}=await Wt(async()=>{const{loadModels:y,spawnPlayer:L}=await Promise.resolve().then(()=>a1);return{loadModels:y,spawnPlayer:L}},void 0,import.meta.url);return await M(),u&&i.remove(u),u=v({...Dn[g.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#17130f",boots:"#f2f2f2",res:1024,envMap:_.env,...g},p),i.add(u),_.player=u,u},speed(g){f=g},move(g=!0){m=g},update(g){const p=u.userData.anim;if(!m){p.update(g,f);return}const M=u.position.x,v=u.position.z;u.position.z-=f*g,p.update(g,f),u.position.sub(p.slide),h.position.x+=u.position.x-M,h.position.z+=u.position.z-v}};return _.spawn(),_.view(),_}const Re=(i,t=document)=>t.querySelector(i),xc=()=>Re("#ui");function jt(i){const t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild}let Ku=0;function mn(i){let t=Re("#toast");t||(t=jt('<div id="toast" role="status" aria-live="polite"></div>'),document.body.append(t)),t.textContent=i,t.classList.add("show"),clearTimeout(Ku),Ku=setTimeout(()=>t.classList.remove("show"),2400)}const Fs={open:0,movingUntil:0};function Ju(i){Fs.open=Math.max(0,Fs.open+i),Fs.movingUntil=performance.now()+340}function lo(i,t,e){const n=jt(`<div class="sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-label="${i}">
    <div class="sheet-head"><h2>${i}</h2><button class="icon-btn" data-close aria-label="閉じる">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="sheet-body"></div></div></div>`);Re(".sheet-body",n).append(t);let s=!1;const r=()=>{s||(s=!0,Ju(-1),n.classList.remove("open"),setTimeout(()=>n.remove(),320),e?.())};return n.addEventListener("click",a=>{(a.target===n||a.target.closest("[data-close]"))&&r()}),document.body.append(n),Ju(1),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add("open"))),r}function Es(i,t,e,n){const s=jt(`<div class="seg" role="radiogroup" aria-label="${i}"></div>`);for(const[r,a]of t){const o=jt(`<button role="radio" aria-checked="${r===e}">${a}</button>`);o.addEventListener("click",()=>{s.querySelectorAll("button").forEach(c=>c.setAttribute("aria-checked","false")),o.setAttribute("aria-checked","true"),n(r)}),s.append(o)}return s}function Vl(i,t,e="はい",n=!1,s="やめる"){return new Promise(r=>{let a=!1;const o=jt(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere">${t}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn" data-close>${s}</button><button class="btn primary"${n?' style="background:#ff8a7a"':""}>${e}</button></div></div>`);o.querySelector(".primary").addEventListener("click",()=>{a=!0,c()});const c=lo(i,o,()=>r(a))})}const u1=Object.freeze(Object.defineProperty({__proto__:null,$:Re,ask:Vl,h:jt,segmented:Es,sheet:lo,sheets:Fs,toast:mn,ui:xc},Symbol.toStringTag,{value:"Module"})),Dd={bed:"bed.mp3",bed_hot:"bed_hot.mp3",cheer_j:"cheer_j.mp3",cheer:"cheer_b.mp3",roar:"roar.mp3",ooh:"ooh.mp3",groan:"groan.mp3",swell:"swell.mp3",kick:"kick.mp3",kick_soft:"kick_soft.mp3",post:"post.mp3",whistle_short:"whistle_short.mp3",whistle_long:"whistle_long.mp3",slow:"slow.mp3"};for(const i of["bed","roar","ooh","cheer"])Dd[`away_${i}`]=`away_${i}.mp3`;const Id=i=>`away_${i}`,ml={swell:{pri:1,duck:.8},ooh:{pri:2,duck:.7},groan:{pri:2,duck:.7},cheer:{pri:2,duck:.75},roar:{pri:3,duck:.5}},Zu={ooh:{pri:2,duck:.6},cheer:{pri:2,duck:.7},roar:{pri:3,duck:.35}};let Tt=null,ci=null,pi=null,ks=null,mi=null,gi=null,Yn=null,ti=null,bn=null,Bs=null,mr=null,dr=null,$i=null,zi=null,Gi=null,Kn=null,Hl=null,Cn=null,An=null,ws=0,Rn=null,Ta=!1;const gl={},Aa={},Wn=new Set;function Qu(){return Kt.get("muted")?0:Kt.get("volume")/100}function ji(i){return gl[i]?Promise.resolve(gl[i]):(Aa[i]||(Aa[i]=fetch(new URL(`audio/${Dd[i]}`,document.baseURI)).then(t=>t.arrayBuffer()).then(t=>Tt.decodeAudioData(t)).then(t=>gl[i]=t).catch(t=>{throw delete Aa[i],t})),Aa[i])}const Mn=()=>Tt.currentTime,he=(i,t,e,n=Mn())=>{i.cancelScheduledValues(n),i.setTargetAtTime(t,n,e)},Ud=i=>[Math.cos(i*Math.PI/2),Math.sin(i*Math.PI/2)];function Ua(){if(mr)return;mr=Tt.createGain(),mr.connect(ci),Bs=Tt.createGain(),Bs.connect(mr),bn=Tt.createBiquadFilter(),bn.type="lowpass",bn.frequency.value=18e3,bn.Q.value=.5,bn.connect(Bs),ti=Tt.createGain(),ti.gain.value=0,ti.connect(bn),Yn=Tt.createGain(),Yn.connect(ti),gi=Tt.createGain(),gi.connect(Yn),pi=Tt.createGain(),ks=Tt.createGain();const[i,t]=Ud(ws);pi.gain.value=i,ks.gain.value=t,pi.connect(gi),ks.connect(gi),mi=Tt.createGain(),mi.gain.value=0,mi.connect(Yn)}async function f1(){return dr||(dr=Promise.all([ji("bed"),ji("bed_hot"),ji("cheer_j")]).then(([i,t,e])=>{const n=Mn()+.05;for(const[s,r]of[[i,pi],[t,ks],[e,mi]]){const a=Tt.createBufferSource();a.buffer=s,a.loop=!0,a.connect(r),a.start(n)}return!0}).catch(i=>{throw dr=null,i}),dr)}function tf(){Ua(),!Kn&&(Kn=Tt.createGain(),Kn.connect(ti),Gi=Tt.createStereoPanner?Tt.createStereoPanner():null,Gi&&Gi.connect(Kn),Hl=Gi||Kn,zi=Tt.createGain(),zi.connect(Hl),$i=Tt.createGain(),$i.gain.value=0,$i.connect(zi))}function d1(){const i=Id("bed");if(Cn&&Cn.name===i)return Cn.p;if(Cn?.src)try{Cn.src.stop()}catch{}const t={name:i,src:null};return t.p=ji(i).then(e=>{if(Cn!==t)return!1;const n=Tt.createBufferSource();return n.buffer=e,n.loop=!0,n.connect($i),n.start(Mn()+.05),t.src=n,!0}).catch(e=>{throw Cn===t&&(Cn=null),e}),Cn=t,t.p}function ef(i,t=.08){if(i)try{he(i.g.gain,0,t),i.src.stop(Mn()+t*6)}catch{}}const rn={get ready(){return!!Tt&&Tt.state==="running"},async unlock(){if(!Tt){const i=window.AudioContext||window.webkitAudioContext;if(!i)return;Tt=new i,ci=Tt.createGain(),ci.gain.value=Qu(),ci.connect(Tt.destination),Kt.onChange(t=>{(t==="volume"||t==="muted")&&ci&&he(ci.gain,Qu(),.05)})}Tt.state!=="running"&&await Tt.resume()},async crowdBed(i=1){Tt&&(Ua(),he(mr.gain,1,.05),he(ti.gain,i,.6),await f1())},heat(i,t){if(i=Math.max(0,Math.min(1,i)),!pi||Math.abs(i-ws)<.01)return;t??=i>ws?.6:1.4,ws=i;const[e,n]=Ud(i);he(pi.gain,e,t),he(ks.gain,n,t)},get heatNow(){return ws},layer(i,t=.7){mi&&he(mi.gain,Math.max(0,i),t)},hush(i){if(!Yn)return;const t=Mn();he(Yn.gain,.6,.5,t),Yn.gain.setTargetAtTime(1,t+i,.8)},async react(i,t=1,e={}){if(!Tt||!(t>.01)||!ml[i])return;Ua();const n=ml[i];if(!e.layer&&Rn&&n.pri<Rn.pri&&Mn()<Rn.end-.6)return;const s=await ji(i),r=Math.max(0,Math.min(s.duration-.2,e.offset||0)),a=s.duration-r,o=Tt.createBufferSource(),c=Tt.createGain(),l=Mn(),h=e.fade??(r>0?.04:.01);o.buffer=s,o.connect(c),c.connect(bn),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(t,l+h),o.start(l,r);const u={name:i,pri:n.pri,src:o,g:c,end:l+a};if(Wn.add(u),o.onended=()=>{Wn.delete(u),Rn===u&&(Rn=null)},e.layer||(Rn&&ef(Rn,i==="roar"?.05:.1),Rn=u),e.layer)return u;const f=1-(1-n.duck)*Math.min(1,t);he(gi.gain,f,.08,l);const d=i==="roar"?Math.max(l+.5,l+a-2.6):Math.max(l+.2,l+a-.6);return gi.gain.setTargetAtTime(1,d,i==="roar"?.7:.25),u},away(i={}){if(!Tt)return;tf();const t=i.tau??.8;i.bed!=null&&(he($i.gain,Math.max(0,i.bed),t),i.bed>0&&d1().catch(()=>{})),i.pan!=null&&Gi&&he(Gi.pan,Math.max(-1,Math.min(1,i.pan)),.3),i.all!=null&&he(Kn.gain,Math.max(0,i.all),.3)},async awayReact(i,t=1){if(!Tt||!(t>.01)||!Zu[i])return;tf();const e=Zu[i];if(An&&e.pri<An.pri&&Mn()<An.end-.6)return;const n=await ji(Id(i)),s=Tt.createBufferSource(),r=Tt.createGain(),a=Mn(),o=n.duration;s.buffer=n,s.connect(r),r.connect(Hl),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(t,a+.01),s.start(a);const c={name:i,pri:e.pri,src:s,g:r,end:a+o};return Wn.add(c),s.onended=()=>{Wn.delete(c),An===c&&(An=null)},An&&ef(An,.1),An=c,he(zi.gain,1-(1-e.duck)*Math.min(1,t),.08,a),zi.gain.setTargetAtTime(1,Math.max(a+.3,a+o-(i==="roar"?2:.6)),i==="roar"?.7:.25),c},async play(i,t=.8,e=1){if(!Tt||!(t>.01))return;if(ml[i])return this.react(i,t);const n=await ji(i),s=Tt.createBufferSource(),r=Tt.createGain();r.gain.value=t,s.buffer=n,s.playbackRate.value=e,s.connect(r),r.connect(ci),s.start();const a={src:s,g:r};Wn.add(a),s.onended=()=>Wn.delete(a)},muffle(i,t={}){Tt&&(Ua(),i&&!Ta&&t.doon!==!1&&this.play("slow",.7),Ta=!!i,he(bn.frequency,i?420:18e3,i?.05:t.fast?.04:.2),he(Bs.gain,i?.45:1,i?.08:t.fast?.05:.2))},get muffled(){return Ta},quiet(){if(Tt){ti&&he(ti.gain,0,.15),bn&&(he(bn.frequency,18e3,.1),he(Bs.gain,1,.1),he(gi.gain,1,.1),he(Yn.gain,1,.1),he(mi.gain,0,.1)),Kn&&(he($i.gain,0,.1),he(zi.gain,1,.1)),Ta=!1;for(const i of Wn)try{he(i.g.gain,0,.08),i.src.stop(Mn()+.4)}catch{}Wn.clear(),Rn=null,An=null,this.heat(0,.3)}},debug(){if(!Tt||!pi)return null;const i=Kn?{awayBed:$i.gain.value,awayDuck:zi.gain.value,awayPan:Gi?.pan.value??0,awayAll:Kn.gain.value,awayCur:An?.name??null,awayFile:Cn?.name??null}:{};return{t:Mn(),heat:ws,bed:pi.gain.value,hot:ks.gain.value,layer:mi.gain.value,duck:gi.gain.value,mood:Yn.gain.value,level:ti.gain.value,lp:bn.frequency.value,slow:Bs.gain.value,cur:Rn?.name??null,live:Wn.size,...i}},tap(){if(!Tt)return null;const i=Tt.createMediaStreamDestination();return ci.connect(i),i.stream},suspend(){Tt&&Tt.state==="running"&&Tt.suspend()},resume(){Tt&&Tt.state==="suspended"&&Tt.resume()}};document.addEventListener("visibilitychange",()=>document.hidden?rn.suspend():rn.resume());const Nd=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,p1=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let Ls=null,qn=null,Wl=null;const nf="legend-road.lastVersion",Ir={version:"開発版",canInstall:()=>!!Ls,async checkUpdate(){if(!qn)return"unsupported";if(qn.waiting)return Wl?.(qn.waiting),"found";try{await qn.update()}catch{return"offline"}const i=qn.installing||qn.waiting;return i?(i.state!=="installed"&&await new Promise(t=>{i.addEventListener("statechange",()=>{(i.state==="installed"||i.state==="redundant")&&t()}),setTimeout(t,2e4)}),qn.waiting?(Wl?.(qn.waiting),"found"):"latest"):"latest"}};function m1(i){if(!i||i===Ir.version)return;Ir.version=i;let t=null;try{t=localStorage.getItem(nf),localStorage.setItem(nf,i)}catch{}t&&t!==i&&mn("新しい版になりました"),dispatchEvent(new CustomEvent("lr:version",{detail:i}))}function g1(i){if(addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Ls=e}),!("serviceWorker"in navigator))return;let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t&&location.reload()}),navigator.serviceWorker.addEventListener("message",e=>{e.data?.type==="VERSION"&&m1(e.data.version)}),navigator.serviceWorker.register("./sw.js").then(e=>{qn=e;const n=Wl=a=>i(()=>{t=!0,a.postMessage("SKIP_WAITING")});e.waiting&&navigator.serviceWorker.controller&&n(e.waiting),e.addEventListener("updatefound",()=>{const a=e.installing;a?.addEventListener("statechange",()=>{a.state==="installed"&&navigator.serviceWorker.controller&&n(a)})});const s=()=>e.update().catch(()=>{});document.addEventListener("visibilitychange",()=>{document.hidden||s()}),setInterval(s,1800*1e3);const r=()=>navigator.serviceWorker.controller?.postMessage("VERSION");r(),navigator.serviceWorker.ready.then(r),navigator.serviceWorker.addEventListener("controllerchange",()=>{t||r()})}).catch(()=>{})}function _1(){return Nd()||Kt.get("installHintClosed")?null:Ls?{text:"ホーム画面に追加すると、全画面で遊べます",action:"ホーム画面に追加",run:async()=>{Ls.prompt(),await Ls.userChoice,Ls=null}}:p1()?{text:"Safariの共有ボタン（□に↑）→「ホーム画面に追加」で、全画面で遊べます",action:null}:/Android/.test(navigator.userAgent)?{text:"Chromeの右上「︙」→「ホーム画面に追加」で、全画面で遊べます",action:null}:null}function v1(){Kt.set("installHintClosed",!0),mn("設定からいつでも見られます")}const x1='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',y1='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';function M1({onCameraTest:i,onPlay:t,onNew:e,onContinue:n,latest:s}){const r=xc();r.innerHTML="";const a=jt(`<section class="screen title" aria-label="タイトル">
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
  </section>`);r.append(a);const o=Re("#mute",a),c=()=>{o.innerHTML=Kt.get("muted")?y1:x1};c(),o.addEventListener("click",_=>{_.stopPropagation(),Kt.set("muted",!Kt.get("muted")),c()});const l=async()=>{await rn.unlock(),a.removeEventListener("pointerdown",l)};a.addEventListener("pointerdown",l),Re("#new",a).addEventListener("click",()=>e());const h=Re("#cont",a);s?.then(_=>{!_||!h.isConnected||(h.disabled=!1,Re("span",h).textContent=`${_.name}・総合${_.ovr}・${_.phase==="offers"?"入団先を選ぶところ":_.phase==="seasonEnd"?"シーズン終了":`第${_.round}節`}`)}),h.addEventListener("click",()=>n()),Re("#cam",a).addEventListener("click",()=>i()),Re("#play",a).addEventListener("click",()=>t?.()),Re("#set",a).addEventListener("click",()=>S1()),Re("#hall",a).addEventListener("click",()=>Wt(()=>import("./hall-Dar9PmqO.js"),[],import.meta.url).then(_=>_.openHall()));const u=Re(".ver",a),f=()=>{u.textContent=`v0.2 試作 ・ 2026-12-19 ・ ${Nd()?"ホーム画面から起動中":"ブラウザで表示中"} ・ ${Ir.version}`};f(),addEventListener("lr:version",f);const d=_1(),m=Re(".install",a);if(d){if(m.hidden=!1,m.append(jt(`<p>${d.text}</p>`)),d.action){const g=jt(`<button class="btn small primary">${d.action}</button>`);g.addEventListener("click",d.run),m.append(g)}const _=jt('<button class="icon-btn" aria-label="案内を閉じる"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>');_.addEventListener("click",()=>{m.hidden=!0,v1()}),m.append(_)}}function S1(){const i=jt('<div class="settings"></div>'),t=(p,M,v)=>{const y=jt(`<div class="set-row"><p class="set-label">${p}</p></div>`);y.append(M),v&&y.append(jt(`<p class="set-note">${v}</p>`)),i.append(y)};t("画質",Es("画質",[["auto","自動"],["high","高"],["mid","中"],["low","低"]],Kt.get("quality"),p=>Kt.set("quality",p)),"自動は、動きが重いときに画質を下げます");const e=jt(`<input type="range" min="0" max="100" step="5" value="${Kt.get("volume")}" aria-label="音量">`);e.addEventListener("input",()=>Kt.set("volume",+e.value)),t("音量",e),t("操作の型",Es("操作の型",[["standard","スタンダード（両手）"],["easy","かんたん（片手）"]],Kt.get("control"),p=>Kt.set("control",p)),"スタンダードは左下のスティックで動く。<wbr>かんたんは行きたい所をタップで動き、<wbr>なぞるとドリブル。<wbr>次の試合から効きます"),t("試合時間（前半・後半それぞれ）",Es("試合時間",[[2,"2分"],[3,"3分"],[4,"4分"],[5,"5分"]],Kt.get("matchMin"),p=>Kt.set("matchMin",p)),"おすすめは4分。<wbr>短いほどシュートやチャンスの数も減ります。<wbr>いまは「試合を見る」に効きます"),t("難易度",Es("難易度",[["easy","やさしい"],["normal","ふつう"],["hard","むずかしい"]],Kt.get("difficulty"),p=>Kt.set("difficulty",p)),"相手の反応の速さ・寄せ・マークの強さが変わります（能力は変わりません）。<wbr>3Dで遊ぶ試合から効きます"),t("スローの強さ",Es("スローの強さ",[["off","なし"],["soft","控えめ"],["normal","標準"]],Kt.get("slow"),p=>Kt.set("slow",p)),"なぞるときと、1対1の勝負どころ（縦へ・中へを選ぶ）でゆっくりになります。<wbr>「なし」でも選ぶ時間はあります");const n=jt('<button class="btn small" style="width:100%">エディットを開く</button>');n.addEventListener("click",()=>Wt(()=>import("./edit-B1TrwN2k.js"),[],import.meta.url).then(p=>p.openEdit())),t("エディット",n,"選手名・クラブ名・利き足を直す。<wbr>まとめて架空の名前にもできます");const s=jt('<button class="btn small" style="width:100%">セーブをファイルに書き出す</button>');s.addEventListener("click",()=>Wt(()=>Promise.resolve().then(()=>jS),void 0,import.meta.url).then(p=>p.pickSlot("export"))),t("セーブの書き出し",s,"端末を変えるとき・バックアップに");const r=jt('<button class="btn small" style="width:100%">遊び方を見る</button>');r.addEventListener("click",()=>Wt(()=>import("./howto-9rQ-dlyi.js"),[],import.meta.url).then(p=>p.openHowto())),t("遊び方",r);const a=jt('<button class="btn small">ホーム画面への追加の案内をもう一度出す</button>');a.addEventListener("click",()=>{Kt.set("installHintClosed",!1),mn("タイトルに戻ると表示されます")}),t("ホーム画面に追加",a);const o=jt(`<div class="ver-row"><p>いまの版：<b>${Ir.version}</b><br>2026-12-19 に作成</p><button class="btn small">更新を確かめる</button></div>`),c=Re("button",o);c.addEventListener("click",async()=>{c.disabled=!0,c.textContent="確かめています…";const p=await Ir.checkUpdate();c.disabled=!1,c.textContent="更新を確かめる",mn({found:"新しい版があります。上の「更新する」を押してください",latest:"いまの版が最新です",offline:"つながっていないので確かめられません",unsupported:"開発中の画面では確かめられません"}[p])}),t("アプリの版",o),t("クレジット",jt(`<p class="set-note" style="line-height:1.7">観客の声（アウェイ席も）と試合の音：<wbr>Freesound の録音（CC0）<wbr>— itmightgetloud（Sound Of Sankt Pauli）、Luisa_Sanchez、bittermelonheart、Anthousai、<span style="white-space:nowrap">Rosa-Orenes256</span>、<span style="white-space:nowrap">Chaos-Kid</span><br>
    ゴールのあとの手拍子まじりの歓声：<wbr>作者が J1 の観客席で撮った録音<br>
    選手の動き：<wbr>The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.<br>
    選手の体：<wbr>MakeHuman／MPFB2 の素体（CC0）</p>`));const l=getComputedStyle(document.documentElement),h=p=>Math.round(parseFloat(p)||0),u=jt('<div style="position:fixed;left:0;right:0;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none"></div>');document.body.append(u);const f=u.getBoundingClientRect();u.remove();const d=window.visualViewport,m=p=>{const M=jt(`<div style="position:absolute;left:0;top:0;width:1px;height:100${p};visibility:hidden;pointer-events:none"></div>`);document.body.append(M);const v=Math.round(M.getBoundingClientRect().height);return M.remove(),v},_=["fullscreen","standalone","minimal-ui","browser"].find(p=>matchMedia(`(display-mode: ${p})`).matches)||"?",g=[`${navigator.standalone?"ホーム画面アプリ":"ブラウザ"}（${_}）`,`画面 ${screen.width}×${screen.height}`,`表示 ${innerWidth}×${innerHeight}`,d?`vv ${Math.round(d.width)}×${Math.round(d.height)}+${Math.round(d.offsetTop)}`:"",`app-h ${h(l.getPropertyValue("--app-h"))}`,`安全域 上${Math.round(f.top)} 下${Math.round(innerHeight-f.bottom)}`,`dpr ${devicePixelRatio}`,`vh ${m("vh")} lvh ${m("lvh")} svh ${m("svh")} dvh ${m("dvh")}`,`client ${document.documentElement.clientHeight}`,`ui ${Math.round(document.getElementById("ui").getBoundingClientRect().height)}`].filter(Boolean);t("画面の情報",jt(`<p class="set-note" style="font-family:var(--num)">${g.map(p=>`<span style="white-space:nowrap">${p}</span>`).join("・<wbr>")}</p>`),"下が切れるときは、<wbr>この行が見える状態で<wbr>スクリーンショットを送ってください。"),lo("設定",i)}function b1({onBack:i,onRestart:t}){const e=xc();e.innerHTML="";const n=jt(`<section class="screen camtest" aria-label="試合カメラの試作">
    <div class="score"><span class="bar" style="background:#E60012"></span><span>浦和</span><span class="sc">0 - 0</span><span>鹿島</span><span class="bar" style="background:#F4F6FA"></span><span class="clock">12'</span></div>
    <button class="icon-btn back" aria-label="タイトルに戻る"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="fps" aria-live="off"></p>
    <div class="nameplate"><p><b>30</b> ゆうてぃー <span>OMF</span></p><div class="stam"><i></i></div></div>
    <p class="note"><span class="tag">試作</span>タップで最初から</p>
  </section>`);e.append(n),rn.crowdBed(.45),Re(".back",n).addEventListener("click",u=>{u.stopPropagation(),i()}),n.addEventListener("click",()=>t());const s=Re(".minimap",n),r=s.getContext("2d"),a=s.width,o=s.height,c=([u,f])=>[a/2+u/68*(a-8),o/2+f/105*(o-8)],l=(u,f,d)=>{const[m,_]=c(u);r.fillStyle=f,r.beginPath(),r.arc(m,_,d,0,7),r.fill()},h=Re(".fps",n);return{minimap(u){r.clearRect(0,0,a,o),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=1.5,r.strokeRect(4,4,a-8,o-8),r.beginPath(),r.moveTo(4,o/2),r.lineTo(a-4,o/2),r.stroke(),r.strokeRect(a/2-24,4,48,26),r.strokeRect(a/2-24,o-30,48,26),u.mates.forEach(f=>l(f,"#F4F6FA",3.2)),u.opps.forEach(f=>l(f,"#E60012",3.2)),l(u.ball,"#FFFFFF",2),l(u.me,"#C8FF2E",4.6)},event(u){u==="shot"&&rn.play("swell",.5),u==="goal"&&rn.play("roar",.9)},fps(u,f){h.textContent=`${Math.round(u)} fps ・ 画質 ${{high:"高",mid:"中",low:"低"}[f]}`}}}const Od=[{id:"kashima",name:"鹿島アントラーズ",short:"鹿島",hometown:"茨城県鹿嶋市など",colors:["#B0122C","#1B2A4A"],adj:1.05,style:"バランス",formation:"4-4-2",roster:"ok",strength:74.8},{id:"mito",name:"水戸ホーリーホック",short:"水戸",hometown:"茨城県水戸市など",colors:["#1C3F94","#FFFFFF"],adj:-1.55,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:69.9},{id:"urawa",name:"浦和レッズ",short:"浦和",hometown:"埼玉県さいたま市",colors:["#E60012","#111111"],adj:-.16,style:"バランス",formation:"4-2-3-1",roster:"ok",strength:72.6},{id:"chiba",name:"ジェフユナイテッド千葉",short:"千葉",hometown:"千葉県千葉市・市原市",colors:["#FFD400","#00733E"],adj:-1.35,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:71.1},{id:"kashiwa",name:"柏レイソル",short:"柏",hometown:"千葉県柏市",colors:["#FFE100","#111111"],adj:2.17,style:"ポゼッション",formation:"3-4-2-1",roster:"ok",strength:75.9},{id:"ftokyo",name:"FC東京",short:"FC東京",hometown:"東京都",colors:["#1B3C8D","#D7000F"],adj:2.21,style:"バランス",formation:"4-4-2",roster:"ok",strength:75.3},{id:"tokyov",name:"東京ヴェルディ",short:"東京V",hometown:"東京都",colors:["#00874A","#FFFFFF"],adj:-1.23,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:70.4},{id:"machida",name:"FC町田ゼルビア",short:"町田",hometown:"東京都町田市",colors:["#0B3B8C","#C9A227"],adj:2.13,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"kawasakif",name:"川崎フロンターレ",short:"川崎F",hometown:"神奈川県川崎市",colors:["#2B8ACD","#111111"],adj:.88,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:73.8},{id:"yokohamafm",name:"横浜F・マリノス",short:"横浜FM",hometown:"神奈川県横浜市など",colors:["#0050A0","#E60012"],adj:.29,style:"ポゼッション",formation:"4-3-3",roster:"ok",strength:72.1},{id:"shimizu",name:"清水エスパルス",short:"清水",hometown:"静岡県静岡市",colors:["#F39800","#14284B"],adj:-.88,style:"バランス",formation:"3-4-2-1",roster:"ok",strength:71.2},{id:"nagoya",name:"名古屋グランパス",short:"名古屋",hometown:"愛知県名古屋市など",colors:["#D7000F","#F5B800"],adj:-.4,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.3},{id:"kyoto",name:"京都サンガF.C.",short:"京都",hometown:"京都府京都市など",colors:["#5B2C83","#FFFFFF"],adj:-.22,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:72.1},{id:"gosaka",name:"ガンバ大阪",short:"G大阪",hometown:"大阪府吹田市など",colors:["#0050A0","#111111"],adj:-.57,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:71.9},{id:"cosaka",name:"セレッソ大阪",short:"C大阪",hometown:"大阪府大阪市など",colors:["#E4007F","#14284B"],adj:-.55,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:72.1},{id:"kobe",name:"ヴィッセル神戸",short:"神戸",hometown:"兵庫県神戸市",colors:["#8B0026","#111111"],adj:1.88,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:74.9},{id:"okayama",name:"ファジアーノ岡山",short:"岡山",hometown:"岡山県岡山市など",colors:["#A6192E","#14284B"],adj:-.2,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.1},{id:"hiroshima",name:"サンフレッチェ広島",short:"広島",hometown:"広島県広島市",colors:["#5C2D91","#FFFFFF"],adj:1.72,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"fukuoka",name:"アビスパ福岡",short:"福岡",hometown:"福岡県福岡市",colors:["#00205B","#B5B5B5"],adj:-2.45,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:69.4},{id:"nagasaki",name:"V・ファーレン長崎",short:"長崎",hometown:"長崎県長崎市など",colors:["#F08300","#004EA2"],adj:-2.24,style:"バランス",formation:"4-4-2",roster:"ok",strength:69.9}],Fd=Object.freeze(Object.defineProperty({__proto__:null,default:Od},Symbol.toStringTag,{value:"Module"})),kd="legend-road.edit.v1",Xl=()=>({fictPlayers:!1,fictClubs:!1,clubs:{},players:{}});let Ts=null;function co(){if(Ts)return Ts;try{Ts={...Xl(),...JSON.parse(localStorage.getItem(kd)||"{}")}}catch{Ts=Xl()}return Ts}const Bd=new Set,E1=i=>Bd.add(i);function zd(i){Ts=i;try{localStorage.setItem(kd,JSON.stringify(i))}catch{}Bd.forEach(t=>t(i))}const w1=()=>zd(Xl()),T1=(i=co())=>i.fictPlayers||i.fictClubs||Object.keys(i.clubs).length>0||Object.keys(i.players).length>0,Gd={kashima:["鹿嶋FC","鹿嶋"],mito:["水戸ユナイテッド","水戸"],urawa:["さいたまシティ","さいたま"],chiba:["千葉SC","千葉"],kashiwa:["柏FC","柏"],ftokyo:["東京シティ","東京C"],tokyov:["東京SC","東京S"],machida:["町田ユナイテッド","町田"],kawasakif:["川崎SC","川崎"],yokohamafm:["横浜ベイFC","横浜"],shimizu:["清水FC","清水"],nagoya:["名古屋シティ","名古屋"],kyoto:["京都FC","京都"],gosaka:["吹田ユナイテッド","吹田"],cosaka:["大阪シティ","大阪"],kobe:["神戸FC","神戸"],okayama:["岡山SC","岡山"],hiroshima:["広島FC","広島"],fukuoka:["福岡ユナイテッド","福岡"],nagasaki:["長崎FC","長崎"]},sf=["青山","赤井","秋元","浅野","天野","荒木","有村","飯田","池上","石原","泉","市川","今井","岩崎","上田","内田","大石","大野","岡本","小野寺","尾崎","片山","金子","川島","菊地","北村","工藤","久保田","栗原","小島","小松","酒井","桜井","島田","白石","杉山","関","高木","竹内","田村","千葉","辻","土屋","寺田","徳永","中川","中野","永井","西田","野口","橋口","服部","浜田","原","平野","福田","藤井","古川","星野","堀","前川","松井","丸山","三浦","水野","宮本","村田","望月","森田","安田","矢野","柳","山内","横山","吉川","若林","和田","渡部","大塚","川口"],rf=["晃","旭","篤","彩斗","一真","岳","和真","奏","叶夢","克也","寛太","公平","航大","康介","恒","湊斗","朔","聡","志門","修平","俊","翔吾","新","仁","翼","惺","蒼真","大悟","大地","拓真","健","尚吾","剛","哲平","透","直也","永遠","昇","一颯","颯","春樹","光希","秀人","大河","博","風太","誠","雅","学","湊","稔","保","康平","勇気","悠人","雄大","佑","洋平","頼","凌太"],af=["アドリアン","アンドレ","イゴール","ヴィトール","エドゥ","エリック","カイオ","ギリェルメ","クレベル","ジョアン","セルジオ","ダニーロ","ティアゴ","ネルソン","ファビオ","フェリペ","ブルーノ","ヘナン","マルコス","ラウル"],of=["アウベス","アラウージョ","カルドーゾ","コスタ","ゴメス","サントス","シウバ","ソウザ","ダ ロシャ","ディアス","ナシメント","ネヴェス","バローゾ","フェレイラ","ペレイラ","メロ","モラエス","ヒベイロ","ロペス","ヴィエイラ"],A1=i=>{let t=2166136261;for(const e of i)t=Math.imul(t^e.codePointAt(0),16777619);return t>>>0};function Vd(i,t=""){const e=A1(i);return/^[゠-ヿ\s・＝=]+$/.test(t)?`${af[e%af.length]} ${of[(e>>>8)%of.length]}`:`${sf[e%sf.length]} ${rf[(e>>>8)%rf.length]}`}function Hd(i,t=co()){return i.map(e=>{const n=t.fictClubs&&Gd[e.id],s=t.clubs[e.id]||{};return{...e,name:s.name||(n?n[0]:e.name),short:s.short||(n?n[1]:e.short),realName:e.name}})}function R1(i,t=co()){return i.map(e=>{const n=t.players[e.id]||{};return{...e,name:n.name||(t.fictPlayers?Vd(e.id,e.name):e.name),foot:n.foot||e.foot,realName:e.name}})}const Wd=Object.freeze(Object.defineProperty({__proto__:null,FICT_CLUBS:Gd,editClubs:Hd,editPlayers:R1,fictName:Vd,isEdited:T1,loadEdit:co,onEdit:E1,resetEdit:w1,saveEdit:zd},Symbol.toStringTag,{value:"Module"}));function C1(i=Date.now()){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.state=()=>t,e}const fn=(i,t,e)=>t+Math.floor(i()*(e-t+1)),Oe=(i,t)=>i()<t;function hn(i){let t=0;for(;t===0;)t=i();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*i())}function Un(i,t){if(t<=0)return 0;const e=Math.exp(-t);let n=0,s=1;do n++,s*=i();while(s>e);return n-1}function In(i,t){return t[Math.floor(i()*t.length)]}function Ya(i,t,e){let n=0;const s=t.map(a=>{const o=Math.max(0,e(a));return n+=o,o});if(n<=0)return null;let r=i()*n;for(let a=0;a<t.length;a++)if(r-=s[a],r<0)return t[a];return t[t.length-1]}function yi(i,t){const e=t.slice();for(let n=e.length-1;n>0;n--){const s=Math.floor(i()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}const $t=(i,t,e)=>Math.max(t,Math.min(e,i)),Si=["spd","acc","sta","phy","jmp","drb","ctl","spa","lpa","sht","pow","hed","crv","def","tkl","off","cmp"],tr=["gkr","gkc","gko","gkp","gkk"],L1=[...Si,...tr],P1={spd:"スピード",acc:"加速",sta:"スタミナ",phy:"フィジカル",jmp:"ジャンプ",drb:"ドリブル",ctl:"ボールコントロール",spa:"ショートパス",lpa:"ロングパス",sht:"シュート",pow:"キック力",hed:"ヘディング",crv:"カーブ",def:"守備意識",tkl:"ボール奪取",off:"攻撃センス",cmp:"落ち着き",gkr:"GK反応",gkc:"GKキャッチ",gko:"GK飛び出し",gkp:"GKポジショニング",gkk:"GKキック"},Mb=[["体",["spd","acc","sta","phy","jmp"]],["技術",["drb","ctl","spa","lpa","crv"]],["攻撃",["sht","pow","hed","off","cmp"]],["守備",["def","tkl"]],["GK",tr]],Sb=[{id:"GK",name:"ゴールキーパー",line:"GK"},{id:"CB",name:"センターバック",line:"DF"},{id:"SB",name:"サイドバック",line:"DF"},{id:"DMF",name:"守備的MF",line:"MF"},{id:"CMF",name:"セントラルMF",line:"MF"},{id:"OMF",name:"攻撃的MF",line:"MF"},{id:"WG",name:"ウイング",line:"FW"},{id:"CF",name:"センターフォワード",line:"FW"}],Xd=i=>i==="GK"?"GK":["CB","SB"].includes(i)?"DF":["DMF","CMF","OMF"].includes(i)?"MF":"FW",Ka={CB:{spd:-6,acc:-6,sta:0,phy:6,jmp:6,drb:-14,ctl:-8,spa:-4,lpa:-2,sht:-20,pow:-4,hed:6,crv:-14,def:8,tkl:8,off:-16,cmp:0},SB:{spd:4,acc:4,sta:6,phy:-2,jmp:-4,drb:-4,ctl:-2,spa:0,lpa:0,sht:-14,pow:-4,hed:-6,crv:0,def:4,tkl:4,off:-2,cmp:-2},DMF:{spd:-4,acc:-4,sta:6,phy:4,jmp:0,drb:-6,ctl:0,spa:4,lpa:4,sht:-8,pow:0,hed:-2,crv:-4,def:6,tkl:6,off:-4,cmp:2},CMF:{spd:-2,acc:0,sta:6,phy:0,jmp:-4,drb:-2,ctl:2,spa:6,lpa:4,sht:-4,pow:0,hed:-6,crv:0,def:0,tkl:0,off:2,cmp:2},OMF:{spd:2,acc:4,sta:0,phy:-6,jmp:-8,drb:6,ctl:6,spa:4,lpa:0,sht:0,pow:-2,hed:-10,crv:4,def:-14,tkl:-12,off:6,cmp:0},WG:{spd:8,acc:8,sta:0,phy:-6,jmp:-8,drb:6,ctl:2,spa:-2,lpa:-6,sht:2,pow:0,hed:-10,crv:2,def:-18,tkl:-16,off:6,cmp:-2},SS:{spd:2,acc:4,sta:-2,phy:-2,jmp:-4,drb:4,ctl:4,spa:0,lpa:-6,sht:4,pow:0,hed:-4,crv:0,def:-18,tkl:-16,off:8,cmp:2},CF:{spd:-2,acc:-2,sta:-4,phy:6,jmp:4,drb:-4,ctl:0,spa:-6,lpa:-10,sht:6,pow:6,hed:6,crv:-6,def:-20,tkl:-18,off:8,cmp:4}},ql={gkr:3,gkc:1,gko:-2,gkp:2,gkk:-6,jmp:-6,cmp:-4},Er={gkr:2,gkc:1.6,gko:1.2,gkp:1.6,gkk:.6,jmp:.4,cmp:.6},Ja=Object.fromEntries(Object.entries(Ka).map(([i,t])=>[i,Object.fromEntries(Si.map(e=>[e,$t(1+t[e]/10,.15,1.9)]))]));function ho(i,t){let e=0,n=0;if(t==="GK")for(const s in Er)e+=Er[s]*(i[s]-ql[s]),n+=Er[s];else{const s=Ka[t]||Ka.CMF,r=Ja[t]||Ja.CMF;for(const a of Si)e+=r[a]*(i[a]-s[a]),n+=r[a]}return Math.round(e/n)}function bb(i,t){if(t==="GK")return(Er[i]||0)/Object.values(Er).reduce((n,s)=>n+s,0);const e=Ja[t]||Ja.CMF;return(e[i]||0)/Si.reduce((n,s)=>n+e[s],0)}function qd(i,t,e){const n={};if(i==="GK"){for(const s of Si)n[s]=$t(t-28,20,70);for(const s in ql)n[s]=t+ql[s];n.jmp+=Math.round((e-186)*.5),n.gkr+=Math.round((e-186)*.25),n.gkc+=Math.round((e-186)*.25)}else{for(const s of Si)n[s]=t+Ka[i][s];n.hed+=Math.round((e-178)*.5),n.jmp+=Math.round((e-178)*.5),n.spd-=Math.round((e-178)*.25),n.acc-=Math.round((e-178)*.25);for(const s of tr)n[s]=$t(t-34,15,45)}for(const s of L1)n[s]=$t(n[s],10,99);return n}const Eb=i=>i==="GK"?[...tr,"jmp","cmp","lpa","spd","phy"]:Si,D1=[4,6,10,20,40],I1=i=>D1[i<60?0:i<70?1:i<80?2:i<90?3:4],U1=new Set([...tr,"jmp","cmp"]),N1=(i,t,e)=>I1(t)*(e==="GK"&&U1.has(i)?2:1),$d=i=>i<=23?1.2:i<=29?1:i<=32?.8:i<=34?.5:.3,jd=[{id:"cut",name:"キレのある切り返し",need:{drb:80},apps:30,desc:"1対1で中へ切り返すとき、相手を置き去りにしやすい"},{id:"trap",name:"吸いつくトラップ",need:{ctl:80},apps:30,desc:"速いパスや浮き球も、足元にぴたりと止める"},{id:"through",name:"一本のスルーパス",need:{spa:80,off:70},apps:40,desc:"DFのあいだを通すパスが通りやすい"},{id:"cross",name:"ピンポイントクロス",need:{lpa:78,crv:75},apps:40,desc:"クロスが味方の頭に合いやすい"},{id:"curl",name:"コントロールショット",need:{crv:80,sht:75},apps:40,desc:"巻いて隅へ打つシュートが枠に飛びやすい"},{id:"middle",name:"ミドルシュート",need:{pow:80,sht:72},apps:40,desc:"エリアの外からのシュートが強く、ぶれにくい"},{id:"header",name:"打点の高いヘッド",need:{hed:80,jmp:75},apps:40,desc:"競り合いで頭ひとつ高く跳べる"},{id:"runner",name:"裏への抜け出し",need:{off:80,spd:75},apps:40,desc:"DFの背後へ飛び出すタイミングがよい"},{id:"finish",name:"冷静なフィニッシュ",need:{cmp:80,sht:75},apps:60,desc:"GKと1対1でも慌てない"},{id:"slide",name:"スライディング",need:{tkl:80},apps:30,desc:"遠いボールにも足が届き、ファウルになりにくい"},{id:"read",name:"読みの鋭い守備",need:{def:80,cmp:70},apps:60,desc:"パスコースを先に切れる"},{id:"engine",name:"無尽蔵のスタミナ",need:{sta:85},apps:60,desc:"終盤になっても足が止まらない"},{id:"reflex",name:"反応セーブ",need:{gkr:80},apps:30,gk:!0,desc:"至近距離のシュートに手が届く"},{id:"high",name:"ハイボールに強い",need:{gkc:78,gko:75},apps:40,gk:!0,desc:"クロスやCKを前に出てつかみ取る"},{id:"feed",name:"正確なフィード",need:{gkk:80},apps:40,gk:!0,desc:"ゴールキックやスローで、前の味方へ一気につなぐ"}],O1=(i,t)=>t==="GK"==!!i.gk,wb=i=>jd.find(t=>t.id===i),F1=i=>jd.filter(t=>O1(t,i)),Tb=i=>[...Object.entries(i.need).map(([t,e])=>`${P1[t]}${e}`),`出場${i.apps}試合`].join("・");function Ab(i,t){const e=Object.entries(t.need).map(([n,s])=>Math.min(1,(i.attrs[n]??0)/s));return e.push(Math.min(1,i.career.apps/t.apps)),e.reduce((n,s)=>n*s,1)}const k1=(i,t)=>Object.entries(t.need).every(([e,n])=>(i.attrs[e]??0)>=n)&&i.career.apps>=t.apps;function Yd(i,t){const e=i.me;e.skills||=[];const n=F1(e.pos).filter(s=>!e.skills.includes(s.id)&&k1(e,s));for(const s of n)e.skills.push(s.id),t?.(i,`スキル「${s.name}」を覚えました`);return n}const Ut={clubs:[],cup:[],players:[],base:[],byClub:new Map,byId:new Map,clubById:new Map};function B1({clubs:i,players:t,cup:e=[]}){Ut.clubs=i,Ut.cup=e.map(n=>({...n,short:n.short||n.name,fict:!0})),Ut.base=t,Ut.clubById=new Map([...i.map(n=>[n.id,n]),...Ut.cup.map(n=>[n.id,n])]),Vi(null)}function Vi(i){const t=i?.p||{},e=[];for(const s of Ut.base){const r=t[s.id];if(!r){e.push({...s});continue}if(r.x)continue;const a=(r.o??s.ovr)-s.ovr,o={};for(const c in s.attrs)o[c]=Math.max(1,Math.min(99,Math.round(s.attrs[c]+a)));e.push({...s,club:r.c??s.club,num:r.n??s.num,age:r.a??s.age,ovr:r.o??s.ovr,pot:r.t??s.pot,attrs:o,_s:r.s})}const n=[];for(const s of Ut.base)t[s.id]?.x&&n.push({...s,retired:!0});for(const s of i?.add||[]){const r=Jd(s),a=t[r.id]||{},o=(a.o??r.ovr)-r.ovr,c={};for(const l in r.attrs)c[l]=Math.max(1,Math.min(99,Math.round(r.attrs[l]+o)));(a.x?n:e).push({...r,club:a.c??r.club,num:a.n??r.num,age:a.a??r.age,ovr:a.o??r.ovr,pot:a.t??r.pot,attrs:c,_s:a.s,retired:!!a.x})}Ut.players=e,Ut.byClub=new Map(Ut.clubs.map(s=>[s.id,[]])),Ut.byId=new Map;for(const s of e)Ut.byClub.get(s.club)?.push(s),Ut.byId.set(s.id,s);for(const s of n)Ut.byId.set(s.id,s);for(const[,s]of Ut.byClub){const r=Math.max(1,...s.map(a=>a.min_cur+.35*a.min_old));for(const a of s)a.share=a._s??(a.min_cur+.35*a.min_old)/r}}const yc=[...Si,...tr],Kd=i=>({id:i.id,c:i.club,n:i.num,nm:i.name,p:i.pos_detail,f:i.foot==="左"?"L":"R",a:i.age,h:i.height,o:i.ovr,t:i.pot,at:yc.map(t=>i.attrs[t]??0),y:i.rookie});function Jd(i){if(i.attrs)return i;const t={};return yc.forEach((e,n)=>{i.at[n]&&(t[e]=i.at[n])}),{id:i.id,club:i.c,num:i.n,name:i.nm,pos:Xd(i.p),pos_detail:i.p,foot:i.f==="L"?"左":"右",age:i.a,born:"",birthplace:"",height:i.h,weight:i.h-106,hg:!1,apps:0,goals:0,min_cur:0,min_old:0,ovr:i.o,pot:i.t,attrs:t,rookie:i.y}}const Me=i=>Ut.clubById.get(i),je=i=>Ut.byClub.get(i)||[],zs=i=>Ut.byId.get(i),Ur=i=>!Me(i)?.fict,Zd=Object.freeze(Object.defineProperty({__proto__:null,D:Ut,RKEYS:yc,applyWorld:Vi,club:Me,isJ1:Ur,packRookie:Kd,player:zs,rookie:Jd,roster:je,setData:B1},Symbol.toStringTag,{value:"Module"})),ei=.045,Yi=1.38,Ki=1.13,Mc=1.5;function z1(i,t){if(!Ut.byClub.has(i))return Ut.clubById.get(i)?.strength??60;const e=je(i).map(s=>s.ovr);t&&t.club===i&&e.push(t.ovr),e.sort((s,r)=>r-s);const n=e.slice(0,14);return n.reduce((s,r)=>s+r,0)/n.length}function G1(i,t,e){const n=t-e+hn(i)*Mc;return[Un(i,Yi*Math.exp(ei*n)),Un(i,Ki*Math.exp(-ei*n))]}const Qd={GK:0,CB:.05,SB:.035,DMF:.045,CMF:.075,OMF:.12,WG:.14,SS:.17,CF:.24},tp={GK:.01,CB:.03,SB:.09,DMF:.06,CMF:.11,OMF:.19,WG:.17,SS:.13,CF:.1},ep=i=>Math.exp(((i.sht+i.off+i.cmp)/3-72)/15),$l=i=>Math.exp(((i.spa+i.crv+i.off)/3-70)/16),lf=i=>.08+i.share;function jl(i,t,e,n=null){const s=je(t).filter(a=>a.id!==n),r=[];for(let a=0;a<e;a++){const o=Ya(i,s,l=>(Qd[l.pos_detail]??.05)*ep(l.attrs)*lf(l)),c=i()<.72?Ya(i,s.filter(l=>l!==o),l=>(tp[l.pos_detail]??.05)*$l(l.attrs)*lf(l)):null;r.push({s:o?.id??null,a:c?.id??null})}return r}function Jn(i,t,e,n=1){if(!t)return;const s=i[t]||=[0,0];s[e]+=n}function uo(i){const t=new Map(Ut.clubs.map(n=>[n.id,{id:n.id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0,form:[]}]));for(const n of i){if(n.hg==null)continue;const s=t.get(n.h),r=t.get(n.a);s.p++,r.p++,s.gf+=n.hg,s.ga+=n.ag,r.gf+=n.ag,r.ga+=n.hg,n.hg>n.ag?(s.w++,r.l++,s.pts+=3,s.form.push("W"),r.form.push("L")):n.hg<n.ag?(r.w++,s.l++,r.pts+=3,s.form.push("L"),r.form.push("W")):(s.d++,r.d++,s.pts++,r.pts++,s.form.push("D"),r.form.push("D"))}const e=Ut.clubs.map(n=>n.id);return[...t.values()].sort((n,s)=>s.pts-n.pts||s.gf-s.ga-(n.gf-n.ga)||s.gf-n.gf||e.indexOf(n.id)-e.indexOf(s.id)).map((n,s)=>({...n,rank:s+1,gd:n.gf-n.ga,form:n.form.slice(-5)}))}function Yl(i,t,e=20){return Object.entries(i).filter(([,n])=>n[t]>0).sort(([n,s],[r,a])=>a[t]-s[t]||a[1-t]-s[1-t]||(n<r?-1:1)).slice(0,e).map(([n,s])=>({id:n,g:s[0],a:s[1]}))}const Sc=(i,t)=>Math.round(360*1.08**(i-50)*(t<=20?.8:1)/10)*10,cf=i=>i>=1e4?`${(i/1e4).toFixed(i%1e4?1:0)}億円`:`${i.toLocaleString()}万円`;function V1(i,t,e){if(t==="me"){const a=i.me,o=a.season,c=e.find(h=>h.id===a.club).rank,l=Nr(o)??6;return o.g+.7*o.a+a.ovr*.12+(21-c)*.08+(l-6.3)*6*Math.min(1,o.apps/34)+o.apps/38*2}const n=zs(t),s=i.stats[t]||[0,0],r=e.find(a=>a.id===n.club)?.rank??20;return s[0]+.7*s[1]+n.ovr*.12+(21-r)*.08+n.share*2}function H1(i){const t=uo(i.fixtures),e=i.me,n=e.season,s=(_,g=.55)=>_==="me"?n.apps>=20:(zs(_)?.share??0)>=g,r=[...Ut.players.map(_=>_.id),"me"],a=new Map(r.map(_=>[_,V1(i,_,t)])),o=_=>_.sort((g,p)=>a.get(p)-a.get(g))[0]??null,c=_=>_==="me"?e.pos:zs(_).pos_detail,l=_=>_==="me"?e.age:zs(_).age,h=_=>{const g=c(_);return g==="GK"?"GK":["CB","SB"].includes(g)?"DF":["DMF","CMF","OMF"].includes(g)?"MF":"FW"},u=r.filter(_=>s(_)),f=[];for(const[_,g]of[["GK",1],["DF",4],["MF",4],["FW",2]])f.push(...u.filter(p=>h(p)===_).sort((p,M)=>a.get(M)-a.get(p)).slice(0,g));const d={year:i.year,champion:t[0].id,mvp:o(u.filter(_=>_==="me"?n.apps>=25:!0)),scorer:Yl({...i.stats},0,1)[0]||null,assist:Yl({...i.stats},1,1)[0]||null,best11:f,young:o(r.filter(_=>l(_)<=21&&s(_,.3)&&(_!=="me"||n.apps>=15)))},m=[];t[0].id===e.club&&n.apps>0&&m.push({name:"J1優勝",title:!0}),d.mvp==="me"&&m.push({name:"最優秀選手（MVP）"}),d.scorer?.id==="me"&&m.push({name:`得点王（${d.scorer.g}ゴール）`}),d.assist?.id==="me"&&m.push({name:`アシスト王（${d.assist.a}アシスト）`}),f.includes("me")&&m.push({name:"ベストイレブン"}),d.young==="me"&&m.push({name:"ベストヤングプレーヤー"});for(const _ of m)e.awards.push({year:i.year,..._});return d.mine=m.map(_=>_.name),d}function bc(i,t){const e=i.me,n=i.log.filter(o=>o.rating!=null).slice(-10),s=n.length?n.reduce((o,c)=>o+c.rating,0)/n.length:6,r=e.season.apps+0,a=[];return $s(i,o=>{for(const c of Ut.clubs){if(c.id===e.club)continue;const h=(e.ovr-(c.strength-5+Math.max(0,c.strength-72)*.6))*.45+(s-6.3)*2.5+Math.min(r,20)/20*1.2+(e.wantMove?1.2:0)-(e.age>=32?(e.age-31)*.5:0),u=1/(1+Math.exp(-h))*(t==="winter"?.12:.22)*(e.wantMove?1.8:1);Oe(o,u)&&a.push(c.id)}return yi(o,a).slice(0,3).map(c=>fo(o,i,c,"transfer"))})}function fo(i,t,e,n){const s=t.me,r=new Set(je(e).map(l=>l.num)),a=[];for(let l=2;l<=50&&a.length<8;l++)!r.has(l)&&!(s.pos!=="GK"&&[1,21,31,41].includes(l))&&a.push(l);const o=n==="loan"?0:fn(i,s.age>=31?1:2,s.age>=31?2:4),c=Math.round(Sc(s.ovr,s.age)*(n==="loan"?1:1.05+i()*.35)/10)*10;return{club:e,kind:n,years:o,salary:c,nums:a,outlook:mo(e,{...s,trust:40,cond:3}),strength:+Me(e).strength.toFixed(1)}}function W1(i){const t=i.me;return t.season.apps>=6||t.age>24?null:$s(i,e=>{const s=Ut.clubs.filter(r=>r.id!==t.club&&r.strength<Me(t.club).strength).map(r=>r.id).filter(r=>["start","bench"].includes(mo(r,{...t,trust:45,cond:3})));return s.length?fo(e,i,In(e,s),"loan"):null})}function X1(i){const t=bc(i,"winter"),e=W1(i);e&&i.pending.push({type:"loan",offers:[e]}),t.length&&i.pending.push({type:"transfer",window:"winter",offers:t}),(e||t.length)&&Yt(i,e?"クラブから期限付き移籍を打診されました":`${t.length}つのクラブから移籍のオファーが届きました`)}function q1(i){const t=i.me,e=uo(i.fixtures),n=e.slice(0,2).map(a=>a.id);if(t.history.push({year:i.year,club:t.club,num:t.num,age:t.age,ovr:t.ovr,apps:t.season.apps,starts:t.season.starts,g:t.season.g,a:t.season.a,avg:Nr(t.season),capps:t.cup.apps,cg:t.cup.g,rank:e.find(a=>a.id===t.club).rank,awards:i.lastAwards?.mine||[]}),t.peak=Math.max(t.peak||0,t.ovr),t.loan&&(Yt(i,`期限付き移籍を終えて、${Me(t.loan.from).short}に戻りました`),t.club=t.loan.from,t.num=t.loan.num,t.loan=null,t.trust=45),t.age++,$s(i,a=>{const o=(c,l,h)=>{for(const u of c)t.attrs[u]!=null&&(t.attrs[u]=Math.max(20,t.attrs[u]-fn(a,l,h)))};t.age>=31&&t.age<33&&o(["spd","acc"],1,2),t.age>=33&&t.age<35&&(o(["spd","acc","sta"],3,6),o(["jmp","phy"],1,3)),t.age>=35&&(o(["spd","acc","sta"],5,8),o(["jmp","phy"],2,4),o(Object.keys(t.attrs).filter(c=>!["spd","acc","sta","jmp","phy"].includes(c)),0,2)),J1(i,a)}),t.ovr=ho(t.attrs,t.pos),i.seeds=n,i.year++,t.contract.years--,i.pending=[],t.age>=40){i.pending.push({type:"retire",forced:!0}),i.phase="offseason";return}t.age>=33&&(t.ovr<=(t.peak||t.ovr)-4||t.ovr<64)&&i.pending.push({type:"retire",forced:!1});const s=bc(i,"summer");if(t.contract.years<=0){const a=t.trust>=40||t.ovr>=Me(t.club).strength-3;a?i.pending.push({type:"renew",years:t.age>=31?1:3,salary:Math.round(Sc(t.ovr,t.age)/10)*10}):(s.length||s.push(...$s(i,o=>{const c=[...Ut.clubs].sort((l,h)=>l.strength-h.strength).slice(0,8).map(l=>l.id).filter(l=>l!==t.club);return[fo(o,i,In(o,c),"transfer")]})),Yt(i,`${Me(t.club).short}との契約が満了。契約は更新されませんでした`)),s.length&&i.pending.push({type:"transfer",window:"summer",offers:s,must:!a})}else s.length&&i.pending.push({type:"transfer",window:"summer",offers:s});if((Nr(t.season)??0)>=6.7&&t.season.apps>=20&&t.num>11){const a=new Set(je(t.club).map(l=>l.num)),c=({GK:[1],CB:[3,4,5,2],SB:[2,5,3,6],DMF:[6,8,7,5],CMF:[8,7,6,10],OMF:[10,7,8,11],WG:[7,11,10,9],CF:[9,11,10,7]}[t.pos]||[10,7]).filter(l=>!a.has(l)&&l<t.num);c.length&&i.pending.push({type:"number",nums:c})}t.wantMove=!1,i.phase="offseason",Yt(i,`オフシーズン。${t.age}歳になりました（${i.year%100}/${(i.year+1)%100}シーズンへ）`)}function $1(i,t,e){const n=i.pending[t],s=i.me;if(n){if(i.pending.splice(t,1),n.type==="retire"){if(e||n.forced)return ip(i);Yt(i,"現役を続けることにしました");return}if(n.type==="renew"){if(e)s.contract={years:n.years,salary:n.salary},Yt(i,`${Me(s.club).short}と契約を更新しました（${n.years}年・${cf(n.salary)}）`);else{s.contract.years=0;const r=bc(i,"summer");r.length||r.push(...$s(i,a=>[fo(a,i,In(a,Ut.clubs.filter(o=>o.id!==s.club)).id,"transfer")])),i.pending.unshift({type:"transfer",window:"summer",offers:r,must:!0})}return}if(n.type==="number"){e&&(Yt(i,`背番号を${s.num}から${e}に変えました`),s.num=e);return}if(n.type==="transfer"||n.type==="loan"){if(e==null){if(n.must){i.pending.unshift(n);return}Yt(i,n.type==="loan"?"期限付き移籍の打診を断りました":"オファーを断り、残ることにしました");return}const r=n.offers[e.i];n.type==="loan"?(s.loan={from:s.club,num:s.num},Yt(i,`${Me(r.club).name}へ期限付き移籍しました（シーズン終了まで）`)):(s.contract={years:r.years,salary:r.salary},Yt(i,`${Me(r.club).name}へ移籍しました（${r.years}年・${cf(r.salary)}）`)),s.club=r.club,s.num=e.num??r.nums[0],s.trust=35,s.wantMove=!1,i.pending=i.pending.filter(a=>a.type!=="number"&&a.type!=="transfer"&&a.type!=="renew")}}}function j1(i){if(i.pending.length||i.phase!=="offseason")return!1;const t=i.me;return t.trust=Math.round(t.trust*.6+20),t.cond=3,t.inj=0,t.susp=0,t.suspC=0,t.seasonStartOvr=t.ovr,Tc(i,i.seeds||[]),Yt(i,`${i.year%100}/${(i.year+1)%100}シーズンがはじまります`),!0}function np(i){const t=i.career,e=Nr(t)??6,n=i.awards.reduce((a,o)=>a+(o.title?o.name.startsWith("J1")?30:15:o.name.startsWith("最優秀")?30:o.name.startsWith("得点王")?18:o.name.startsWith("アシスト王")?12:o.name.startsWith("ベストイレブン")?10:o.name.startsWith("ベストヤング")?8:o.name.startsWith("月間")?3:0),0),s=Math.round(t.apps*.6+t.g*2.5+t.a*1.8+Math.max(0,e-6.2)*Math.min(t.apps,300)*.5+n+Math.max(0,(i.peak||i.ovr)-70)*4),r=s>=700?"S":s>=450?"A":s>=260?"B":s>=120?"C":"D";return{pts:s,grade:r}}function ip(i){const t=i.me,e=np(t);i.hall={name:Ep(t),pos:t.pos,age:t.age,clubs:[...new Set(t.history.map(n=>n.club))],career:t.career,awards:t.awards,peak:t.peak||t.ovr,seasons:t.history.length,...e,at:Date.now(),look:t.look},i.phase="retired",i.pending=[],Yt(i,`${t.age}歳で現役を引退しました。レジェンド度 ${e.grade}`)}const Y1=["佐藤","鈴木","高橋","田中","伊藤","渡辺","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上","木村","林","斎藤","清水","山崎","森","池田","橋本","阿部","石川","山下","中島","石井","小川","前田","岡田","長谷川","藤田","後藤","近藤","村上","遠藤","青木","坂本"],K1=["大輝","颯太","蓮","陸","湊","悠真","大和","陽翔","海斗","翔太","拓海","健太","優斗","亮","駿","輝","隼人","涼介","直樹","航","光","樹","慎也","和也","晴","凌","奏太","大翔","悠斗","蒼","瑛太","遼","圭","匠","琉生","快","迅","凪","旭","泰成"],_l={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},vl={GK:3,CB:5,SB:4,CM:6,AM:4,WG:3,CF:3},hf={GK:1,CB:2.5,SB:2,CM:2.5,AM:1.2,WG:1.3,CF:1.5};function J1(i,t){const e=i.world||(i.world={p:{},add:[]}),n=o=>e.p[o.id]||={};e.add=e.add.filter(o=>!e.p[o.id]?.x||(delete e.p[o.id],!1));for(const o in e.p)e.p[o].x&&(e.p[o]={x:1});if(!e.size){e.size={};for(const o of Ut.base)e.size[o.club]=(e.size[o.club]||0)+1}for(const o of Ut.players){const c=n(o),l=o.age+1;let h=o.ovr,u=o.pot;l<=23?(h+=Math.round((u-h)*.3+hn(t)*1.2),u+=o.share>=.5?1:o.share<.15?-1:0,t()<.04&&(u+=4)):l<=28?h+=Math.round(Math.max(0,u-h)*.4+hn(t)*.9):l<=30?h+=Math.round(hn(t)*.8):l<=32?h-=Math.round(1+Math.abs(hn(t))*.8):h-=fn(t,1,3),c.a=l,c.o=$t(h,40,88),c.t=$t(Math.max(u,c.o),c.o,94)}for(const o of Ut.players){const c=n(o),l=c.a,h=c.o,u=l>=37?.85:l>=35?.45:l>=33?.15+(h<66?.25:0):l>=28&&h<56?.35:0;Oe(t,u)&&(c.x=1)}const s=Ut.players.filter(o=>!n(o).x&&n(o).a<=28&&n(o).o>=78&&Oe(t,.04+(n(o).o-78)*.03));for(const o of s)n(o).x=1,Yt(i,`${o.name}（${Me(o.club).short}）が海外のクラブへ移籍`);Vi(e);const r=(o,c)=>je(o).filter(l=>_l[l.pos_detail]===c).length;for(const o of Ut.clubs){const c=yi(t,je(o.id).filter(l=>l.share<.5||t()<.08)).slice(0,fn(t,2,4));for(const l of c){const h=_l[l.pos_detail],u=Ya(t,Ut.clubs.filter(m=>m.id!==o.id),m=>Math.max(.2,vl[h]+1-r(m.id,h))*(l.ovr>=74?Math.exp((m.strength-72)/3):1));if(!u)continue;const f=new Set(je(u.id).map(m=>m.num));let d=l.num;for(;f.has(d);)d=fn(t,13,49);Object.assign(n(l),{c:u.id,n:d})}}Vi(e);let a=e.add.length;for(const o of Ut.clubs){const c=Object.entries(vl).flatMap(([l,h])=>Array(Math.max(0,h-r(o.id,l))).fill(l));for(;je(o.id).length+c.length<Math.max(30,e.size[o.id]);)c.push(In(t,["CB","CM","AM","WG","CF","SB","GK"]));for(const l of c){const h={GK:"GK",CB:"CB",SB:"SB",CM:In(t,["DMF","CMF"]),AM:In(t,["OMF","SS"]),WG:"WG",CF:"CF"}[l],u=t()<.6?18:22,f=$t(Math.round((u===18?54:60)+hn(t)*3),46,68),d=Math.round((h==="GK"?186:h==="CB"?183:176)+hn(t)*4),m=qd(h==="SS"?"OMF":h,f,d),_={};for(const v in m)_[v]=$t(m[v]+Math.round(hn(t)*2),10,95);const g=new Set(je(o.id).map(v=>v.num));let p=fn(t,24,49);for(;g.has(p);)p=fn(t,13,60);const M=`n-${++a}`;e.add.push(Kd({id:M,club:o.id,num:p,name:`${In(t,Y1)} ${In(t,K1)}`,pos_detail:h,foot:t()<.25?"左":"右",age:u,height:d,ovr:ho(_,h==="SS"?"OMF":h),pot:$t(f+fn(t,6,20),f,92),attrs:_,rookie:i.year+1})),je(o.id).push({pos_detail:h,num:p})}}Vi(e);for(const o of Ut.clubs)for(const c of Object.keys(vl))je(o.id).filter(h=>_l[h.pos_detail]===c).sort((h,u)=>u.ovr-h.ovr).forEach((h,u)=>{const f=u<hf[c]?.85-u*.05:u<hf[c]+1.5?.45:.12;n(h).s=+(.5*f+.5*Math.min(h.share,.9)).toFixed(2)});Vi(e)}const Ec=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,zr=i=>{const[t,e,n]=i.split("-").map(Number);return new Date(t,e-1,n)},Gs=(i,t)=>{const e=zr(i);return e.setDate(e.getDate()+t),Ec(e)},Z1=["日","月","火","水","木","金","土"],Rb=i=>{const t=zr(i);return`${t.getMonth()+1}月${t.getDate()}日（${Z1[t.getDay()]}）`},Cb=i=>{const t=zr(i);return`${t.getFullYear()}.${String(t.getMonth()+1).padStart(2,"0")}.${String(t.getDate()).padStart(2,"0")}`};function uf(i,t,e){const n=new Date(i,t-1,e);for(;n.getDay()!==6;)n.setDate(n.getDate()+1);return Ec(n)}function Q1(i,t,e){const n=yi(e,i),s=n.length,r=[];for(let h=0;h<s-1;h++){const u=[];for(let f=0;f<s/2;f++){const d=n[f],m=n[s-1-f];u.push(f===0?h%2?[m,d]:[d,m]:f%2?[m,d]:[d,m])}r.push(u),n.splice(1,0,n.pop())}const a=yi(e,r.map((h,u)=>u)),o=uf(t,8,3),c=uf(t+1,2,3),l=[];return a.forEach((h,u)=>r[h].forEach(([f,d])=>l.push({r:u+1,date:Gs(o,7*u),h:f,a:d}))),a.forEach((h,u)=>r[h].forEach(([f,d])=>l.push({r:u+20,date:Gs(c,7*u),h:d,a:f}))),l}const ff={levain:{name:"ルヴァンカップ"},emperor:{name:"天皇杯"}},ln=(i,t,e,n)=>{const s=new Date(i,t-1,1);for(;s.getDay()!==e;)s.setDate(s.getDate()+1);return s.setDate(s.getDate()+7*(n-1)),Ec(s)},cn=3;function tS(i,t,e){const n=Ut.clubs.map(o=>o.id),s=[...Ut.cup].sort((o,c)=>c.strength-o.strength).map(o=>o.id),r={name:ff.levain.name,seeds:e,stages:[{name:"1回戦",dates:[ln(t,9,cn,2)]},{name:"2回戦",dates:[ln(t,9,cn,4)]},{name:"3回戦",dates:[ln(t,10,cn,2)]},{name:"準々決勝",dates:[ln(t,11,cn,1),ln(t,11,cn,2)],prime:!0},{name:"準決勝",dates:[ln(t+1,3,cn,1),ln(t+1,3,cn,3)],prime:!0},{name:"決勝",dates:[ln(t+1,5,cn,1)],final:!0,venue:"国立競技場"}]};r.stages[0].ties=Kl(i,[...n.filter(o=>!e.includes(o)),...s.slice(0,30)],r.stages[0]);const a={name:ff.emperor.name,stages:[{name:"2回戦",dates:[ln(t,8,cn,4)]},{name:"3回戦",dates:[ln(t,9,cn,3)]},{name:"ラウンド16",dates:[ln(t,12,cn,2)]},{name:"準々決勝",dates:[ln(t,12,cn,4)]},{name:"準決勝",dates:[`${t}-12-27`]},{name:"決勝",dates:[`${t+1}-01-01`],final:!0,venue:"国立競技場"}]};return a.stages[0].ties=Kl(i,[...n,...s.slice(0,44)],a.stages[0]),{levain:r,emperor:a}}function Kl(i,t,e){const n=yi(i,t.filter(Ur)),s=yi(i,t.filter(o=>!Ur(o))),r=[];for(;n.length&&s.length;)r.push([s.pop(),n.pop()]);const a=yi(i,[...n,...s]);for(;a.length>1;)r.push([a.pop(),a.pop()]);return r.map(([o,c])=>({a:o,b:c,w:null,legs:e.dates.map((l,h)=>({h:h%2?c:o,a:h%2?o:c,date:l,hg:null,ag:null}))}))}const Ps=(i,t)=>Ur(i)?t(i):Me(i).strength;function eS(i,t,e,n){const s=Ps(t.h,n)-Ps(t.a,n)+hn(i)*Mc,r=e.final?(Yi+Ki)/2:Yi,a=e.final?(Yi+Ki)/2:Ki;t.hg=Un(i,r*Math.exp(ei*s)),t.ag=Un(i,a*Math.exp(-ei*s))}function sp(i,t,e,n){if(t.w||t.legs.some(o=>o.hg==null))return;const s=o=>t.legs.reduce((c,l)=>c+(l.h===o?l.hg:l.a===o?l.ag:0),0);let r=s(t.a),a=s(t.b);if(r===a){const o=t.legs[t.legs.length-1],c=Ps(o.h,n)-Ps(o.a,n),l=Un(i,.36*Math.exp(ei*c)),h=Un(i,.3*Math.exp(-ei*c));if(t.et=[l,h],o.hg+=l,o.ag+=h,r=s(t.a),a=s(t.b),r===a){const u=.5+Math.max(-.1,Math.min(.1,(Ps(t.a,n)-Ps(t.b,n))*.008)),f=i()<u;t.pk=f?[5,4]:[4,5],t.w=f?t.a:t.b;return}}t.w=r>a?t.a:t.b}function rp(i,t){for(let e=0;e<t.stages.length-1;e++){const n=t.stages[e],s=t.stages[e+1];if(!n.ties||s.ties||n.ties.some(a=>!a.w))continue;const r=n.ties.map(a=>a.w);s.prime&&t.seeds&&e===2&&r.push(...t.seeds),s.ties=Kl(i,r,s)}}const df={GK:{fwd:8,key:.03,drb:.05,sht:0,tkl:.3,air:.5,foul:.1},CB:{fwd:16,key:.08,drb:.3,sht:.5,tkl:1.8,air:2.2,foul:1},SB:{fwd:14,key:.45,drb:1.2,sht:.4,tkl:1.6,air:.8,foul:.9},DMF:{fwd:20,key:.3,drb:.5,sht:.6,tkl:1.9,air:1.1,foul:1.2},CMF:{fwd:22,key:.55,drb:.9,sht:1,tkl:1.3,air:.6,foul:.9},OMF:{fwd:16,key:.85,drb:2,sht:1.7,tkl:.7,air:.4,foul:.7},WG:{fwd:10,key:.8,drb:2.8,sht:1.9,tkl:.6,air:.4,foul:.6},SS:{fwd:10,key:.75,drb:2,sht:2.2,tkl:.4,air:.7,foul:.7},CF:{fwd:7,key:.45,drb:1.2,sht:2.5,tkl:.3,air:2,foul:1}},Ra=(i,t=68,e=.005)=>$t(1+(i-t)*e,.6,1.4),bs=(i,t,e)=>{let n=0;for(let s=0;s<t;s++)i()<e&&n++;return n},nS={goal:1,winner:.3,assist:.6,key:.2,fwdOk:.03,fwdNg:-.05,drbOk:.15,drbNg:-.1,onT:.1,offT:-.05,bigMiss:-.3,tkl:.15,air:.05,foul:-.1,yellow:-.3,red:-1.5,error:-.6,save:.25,bigSave:.5,conceded:-.3,avoidable:-.6,cleanGK:.5,cleanDF:.3,win:.2,loss:-.2},iS={goal:"ゴール",winner:"決勝点",assist:"アシスト",key:"決定機を作るパス",fwdOk:"前へのパス成功",fwdNg:"前へのパス失敗",drbOk:"ドリブル突破",drbNg:"ドリブルでロスト",onT:"枠内シュート",offT:"枠外シュート",bigMiss:"決定機を外す",tkl:"タックル・インターセプト",air:"空中戦の勝利",foul:"ファウル",yellow:"警告",red:"退場",error:"失点に直結するミス",save:"セーブ",bigSave:"決定的なセーブ",conceded:"失点",avoidable:"防げた失点",cleanGK:"無失点（GK）",cleanDF:"無失点（DF）",win:"チームの勝ち",loss:"チームの負け"};function sS(i,{me:t,fx:e,myStr:n,oppStr:s,role:r,trust:a,neutral:o=!1}){const c=e.h===t.club,l=c?e.a:e.h;let h=null,u=null;r==="start"?(h=0,u=90,t.pos!=="GK"&&Oe(i,t.pos==="CB"?.1:.3)&&(u=fn(i,60,84))):r==="bench"&&Oe(i,t.pos==="GK"?.03:$t(.45+(a-40)*.006,.3,.8))&&(h=t.pos==="GK"?fn(i,30,80):fn(i,56,82),u=90);const f=h==null?0:u-h,d=f/90*$t(t.ovr-n,0,16)*.55,m=(c?n+d-s:s-n-d)+hn(i)*Mc,_=o?(Yi+Ki)/2:Yi,g=o?(Yi+Ki)/2:Ki;let p=Un(i,_*Math.exp(ei*m)),M=Un(i,g*Math.exp(-ei*m));const v=c?p:M;let y=c?M:p;const L=f/90,E=t.attrs,T=df[t.pos]||df.CMF,P={},x=(Q,tt=1)=>{tt>0&&(P[Q]=(P[Q]||0)+tt)};let S=0;if(t.pos==="GK"&&f>0){const Q=(E.gkr+E.gkc+E.gkp)/3;for(let tt=0;tt<y;tt++)Oe(i,$t((Q-74)*.01,0,.22)*L)&&S++}S&&(y-=S,c?M=y:p=y);const R=Q=>Array.from({length:Q},()=>fn(i,1,90)).sort((tt,_t)=>tt-_t),N=Q=>h!=null&&Q>h&&Q<=u,z=(Qd[t.pos]??.05)*ep(E)*Ra(t.cond*10+35,65,.004),A=(tp[t.pos]??.05)*$l(E)/.72,D=[],O=R(v),X=R(y),G=jl(i,t.club,v,"me"),k=jl(i,l,y);O.forEach((Q,tt)=>{let _t=G[tt].s,Mt=G[tt].a;N(Q)&&Oe(i,$t(z,0,.6))?(_t="me",Mt==="me"&&(Mt=null)):N(Q)&&Mt&&Oe(i,$t(A,0,.45))&&(Mt="me"),D.push({m:Q,side:"my",s:_t,a:Mt})}),X.forEach((Q,tt)=>D.push({m:Q,side:"opp",s:k[tt].s,a:k[tt].a})),D.sort((Q,tt)=>Q.m-tt.m);const K=D.filter(Q=>Q.s==="me").length,$=D.filter(Q=>Q.a==="me").length,nt=v>y,V=D.filter(Q=>Q.side==="my");if(nt&&V[y]?.s==="me"&&x("winner"),f>0){x("goal",K),x("assist",$);const Q=(mt,bt)=>Un(i,T[mt]*L*bt),tt=Q("fwd",1),_t=$t(.6+(E.spa-70)*.005+(E.lpa-70)*.002,.45,.85),Mt=bs(i,tt,_t);x("fwdOk",Mt),x("fwdNg",tt-Mt),x("key",Math.max(0,Q("key",$l(E))-$));const gt=Q("drb",1),Pt=bs(i,gt,$t(.42+(E.drb-70)*.006+(E.acc-70)*.002,.2,.75));x("drbOk",Pt),x("drbNg",gt-Pt);const B=t.pos==="GK"?0:Q("sht",Ra(E.sht,65,.005)),se=bs(i,B,$t(.33+(E.sht-70)*.004,.15,.55));if(x("onT",se+K),x("offT",B-se),x("bigMiss",bs(i,B,$t(.13-(E.cmp-65)*.003,.04,.22))),x("tkl",Q("tkl",Ra((E.tkl+E.def)/2))),x("air",Q("air",Ra((E.hed+E.jmp)/2))),x("foul",Q("foul",1)),Oe(i,.11*L)&&x("yellow"),Oe(i,.004*L)&&x("red"),y>0&&Oe(i,(t.pos==="GK"?.06:["CB","DMF"].includes(t.pos)?.04:.015)*L)&&x("error"),t.pos==="GK"){const mt=(E.gkr+E.gkc+E.gkp)/3,bt=Un(i,2.2*Math.exp(-ei*m)*L);x("save",bt+S),x("bigSave",S+bs(i,bt,$t(.1+(mt-70)*.004,.03,.25))),x("conceded",y),x("avoidable",bs(i,y,$t(.16-(mt-65)*.004,.04,.3)))}y===0&&f>=60&&(t.pos==="GK"?x("cleanGK"):["CB","SB"].includes(t.pos)&&x("cleanDF")),nt?x("win"):v<y&&x("loss")}const Y=Object.entries(P).map(([Q,tt])=>({k:Q,label:iS[Q],n:tt,v:+(nS[Q]*tt).toFixed(2)})).sort((Q,tt)=>Math.abs(tt.v)-Math.abs(Q.v)),Z=f>=15?Math.round($t(6+Y.reduce((Q,tt)=>Q+tt.v,0),3,10)*10)/10:null;return{r:e.r,date:e.date,opp:l,home:c,hg:p,ag:M,myG:v,opG:y,role:r,on:h,off:u,min:f,rating:Z,g:K,a:$,goals:D,breakdown:Y,yellow:P.yellow||0,red:P.red||0}}const po=1,rS=["","絶不調","不調","ふつう","好調","絶好調"],aS={start:"先発",bench:"ベンチ",out:"メンバー外",inj:"けがで欠場",susp:"出場停止"},Ds={j1:"J1",levain:"ルヴァンカップ",emperor:"天皇杯"};function bi(i,t){const e=C1(i.rng),n=t(e);return i.rng=e.state(),n}const $s=bi,Jl={hs:{age:18,base:52,name:"高卒"},univ:{age:22,base:60,name:"大卒"}},ap=10,op=4,lp=3,oS=i=>ap-(i==="B"?lp:0),lS=i=>i==="L"?"左足":i==="B"?"両足":"右足";function cS(i,t=Date.now()>>>0){Vi(null);const e=Jl[i.origin]||Jl.hs,n=qd(i.pos,e.base,i.height);for(const[a,o]of Object.entries(i.bonus||{}))n[a]=$t(n[a]+$t(o,0,op),1,99);const s={last:i.last,first:i.first,back:i.back,pos:i.pos,foot:i.foot,height:i.height,origin:i.origin,age:e.age,look:i.look,attrs:n,ovr:ho(n,i.pos),ovr0:0,club:null,num:null,trust:30,cond:3,gp:0,gpTotal:0,inj:0,susp:0,suspC:0,yellows:0,awards:[],history:[],skills:[],season:wr(),cup:wr(),career:wr()};s.ovr0=s.ovr;const r={v:po,rng:t>>>0,year:2026,phase:"offers",round:1,me:s,profile:structuredClone(i),offers:[],pending:[],world:null,fixtures:[],stats:{},log:[],news:[],week:null,createdAt:Date.now()};return r.offers=bi(r,a=>cp(a,s)),r}const wr=()=>({apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0});function cp(i,t){const e=[...Ut.clubs].sort((o,c)=>c.strength-o.strength),n=o=>{const{rank:c,slots:l}=wc(o.id,{...t,club:o.id,trust:30,cond:3},null);return Math.exp(-Math.max(0,c-l)/2.5)},s=[],r=e.slice(7);for(;s.length<2;){const o=Ya(i,r.filter(c=>!s.includes(c)),n);s.push(o)}const a=yi(i,e.slice(0,6))[0];return[...s,a].map(o=>hp(i,o.id,t)).sort((o,c)=>o.strength-c.strength)}const hS=(i,t)=>hp(null,t,i.me);function hp(i,t,e){const n=new Set(je(t).map(a=>a.num)),s=[];for(let a=2;a<=50;a++)!n.has(a)&&!(e.pos!=="GK"&&[1,21,31,41].includes(a))&&s.push(a);const r=s.filter(a=>a<=40).slice(0,8);return{club:t,strength:+Me(t).strength.toFixed(1),nums:r.length?r:s.slice(0,8),outlook:mo(t,{...e,trust:30,cond:3})}}function mo(i,t){const{rank:e,slots:n,bench:s}=wc(i,t,null);return e<n?"start":e<n+s?"bench":e<n+s+2?"squad":"hard"}const uS={start:"先発を争える",bench:"ベンチ入りを狙える",squad:"まずはメンバー入りから",hard:"出場はかなり難しい"},pf={"4-4-2":{GK:1,CB:2,SB:2,CM:2,AM:0,WG:2,CF:2},"4-2-3-1":{GK:1,CB:2,SB:2,CM:2,AM:1,WG:2,CF:1},"4-3-3":{GK:1,CB:2,SB:2,CM:3,AM:0,WG:2,CF:1},"3-4-2-1":{GK:1,CB:3,SB:2,CM:2,AM:2,WG:0,CF:1}},up={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},fS={GK:[["GK",0]],CB:[["CB",0]],SB:[["SB",0],["WG",-3]],DMF:[["CM",1.5],["CB",-1.5]],CMF:[["CM",0],["AM",-2]],OMF:[["AM",0],["CM",-2],["WG",-2]],WG:[["WG",0],["AM",-1],["SB",-3]],SS:[["AM",0],["CF",-1]],CF:[["CF",0],["AM",-2]]},dS=(i,t)=>t==="CM"?3:i>=2?2:1;function pS(i,t){const e=pf[Me(i).formation]||pf["4-4-2"],n=fS[t].filter(([s])=>e[s]>0).map(([s,r])=>({g:s,pen:r,slots:e[s]}));return n.length?n:[{g:up[t],pen:0,slots:1}]}const mf=(i,t,e)=>i+.3*(t-50)+(e-3)*1.5;function wc(i,t,e,n=0){const s=()=>e?hn(e)*1.2:0,r=mf(t.ovr,t.trust,t.cond);let a=null;for(const{g:o,pen:c,slots:l}of pS(i,t.pos)){const h=je(i).filter(g=>up[g.pos_detail]===o&&!(e&&e()<.06)).map(g=>mf(g.ovr,35+45*g.share,3)-(g.share>=.55?n:0)+s()),u=r+c+s(),f=h.filter(g=>g>u).length,d=dS(l,o),m=f<l?0:f<l+d?1:2,_={rank:f,slots:l,bench:d,g:o,key:m};(!a||m<a.key||m===a.key&&f-l<a.rank-a.slots)&&(a=_)}return a}function mS(i){if(i.phase!=="trained")return i.week.cur?.role;const t=i.me,e=i.week.cur;return bi(i,n=>{if(t.inj>0){e.role="inj";return}if(e.comp==="j1"&&t.susp>0){e.role="susp",t.susp--;return}if(e.comp!=="j1"&&t.suspC>0){e.role="susp",t.suspC--;return}const s=e.comp==="j1"?0:e.si<=(e.comp==="levain"?2:1)?4:1,{rank:r,slots:a,bench:o,g:c}=wc(t.club,t,n,s);e.role=r<a?"start":r<a+o?"bench":"out",e.rank=r+1,e.slots=a,e.group=c}),i.phase="announced",e.role==="start"&&!t.career.starts&&Yt(i,"はじめての先発に選ばれました"),e.role}function gS(i,t,e){const n=i.me;n.club=t,n.num=e,n.trust=30,n.contract={years:3,salary:Sc(n.ovr,n.age)},Tc(i,[...Ut.clubs].sort((s,r)=>r.strength-s.strength).slice(0,2).map(s=>s.id)),i.offers=[],delete i.profile,Yt(i,`${Me(t).name}に入団しました。背番号は${e}`)}const _S=i=>{const t=zr(i).getDay();return Gs(i,-((t+6)%7))};function Tc(i,t){bi(i,s=>{i.fixtures=Q1(Ut.clubs.map(r=>r.id),i.year,s).map(r=>({...r,hg:null,ag:null})),i.cups=tS(s,i.year,t)});const e=[];for(let s=1;s<=38;s++)e.push({comp:"j1",r:s,date:i.fixtures.find(r=>r.r===s).date});for(const s of["levain","emperor"])i.cups[s].stages.forEach((r,a)=>r.dates.forEach((o,c)=>e.push({comp:s,si:a,li:c,date:o})));e.sort((s,r)=>s.date<r.date?-1:s.date>r.date||s.comp==="j1"?1:-1);const n=new Map;for(const s of e){const r=_S(s.date);n.has(r)||n.set(r,{mon:r,items:[]}),n.get(r).items.push(s)}i.weeks=[...n.values()].sort((s,r)=>s.mon<r.mon?-1:1),i.wk=0,i.round=1,i.stats={},i.mstats={},i.mrat=[],i.log=[],Object.assign(i.me,{season:wr(),cup:wr(),yellows:0}),i.phase="week",fp(i)}const js=i=>i.comp==="j1"?`j1:${i.r}`:`${i.comp}:${i.si}:${i.li}`;function fp(i){const t=i.weeks[i.wk],e=t.items.find(n=>n.comp==="j1");e&&(i.round=e.r),i.week={mon:t.mon,train:null,cur:null,results:[],done:[]}}function dp(i,t){const e=i.me.club;if(t.comp==="j1"){const a=i.fixtures.find(o=>o.r===t.r&&(o.h===e||o.a===e));return a?{comp:"j1",r:t.r,date:a.date,h:a.h,a:a.a,key:js(t),role:null}:null}const n=i.cups[t.comp].stages[t.si],s=(n.ties||[]).find(a=>a.a===e||a.b===e);if(!s)return null;const r=s.legs[t.li];return{comp:t.comp,si:t.si,li:t.li,date:r.date,h:r.h,a:r.a,key:js(t),role:null,stage:n.name,legs:s.legs.length}}const pp=(i,t)=>t.comp==="j1"?i.fixtures.find(e=>e.r===t.r&&e.h===t.h):i.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a).legs[t.li],mp=(i,t)=>t.comp==="j1"?null:i.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a),gp=i=>i.comp==="j1"?`J1 第${i.r}節`:`${Ds[i.comp]} ${i.stage}${i.legs>1?`（第${i.li+1}戦）`:""}`,_p=i=>t=>z1(t,i.me);function vp(i,t,e,n){const s=i.me.club,r=_p(i);if(e.comp==="j1"){for(const c of i.fixtures)if(!(c.r!==e.r||c.hg!=null||n&&(c.h===s||c.a===s))){[c.hg,c.ag]=G1(t,r(c.h),r(c.a));for(const[l,h]of[[c.h,c.hg],[c.a,c.ag]])for(const u of jl(t,l,h))Jn(i.stats,u.s,0),Jn(i.stats,u.a,1),Jn(i.mstats,u.s,0),Jn(i.mstats,u.a,1)}return}const a=i.cups[e.comp],o=a.stages[e.si];for(const c of o.ties||[]){const l=c.legs[e.li];l.hg==null&&!(n&&(c.a===s||c.b===s))&&eS(t,l,o,r)}if(e.li===o.dates.length-1)for(const c of o.ties||[])sp(t,c,o,r);rp(t,a)}function vS(i,t){for(const e of i.weeks[i.wk].items){if(i.week.done.includes(js(e)))continue;const n=dp(i,e);if(n)return n;vp(i,t,e,!1),i.week.done.push(js(e))}return null}function Ac(i){const t=bi(i,e=>vS(i,e));i.week.cur=t,i.phase=t?"trained":"done"}function xp(i){if(!i.week)return`${i.year}-07-20`;const t=i.week.cur;return i.phase==="week"?Gs(i.week.mon,1):i.phase==="trained"&&t?Gs(t.date,zr(t.date).getDay()===3?0:-1):(i.phase==="announced"||i.phase==="played")&&t?t.date:Gs(i.week.mon,6)}const Za={shoot:{name:"シュート練習",keys:["sht","cmp","pow"]},pass:{name:"パス回し",keys:["spa","ctl","off"]},trap:{name:"トラップ",keys:["ctl","drb","cmp"]},duel:{name:"1対1",keys:["drb","acc","tkl"]},defense:{name:"守備の確認",keys:["def","tkl","hed"]},physical:{name:"フィジカル",keys:["spd","sta","phy"]},gk:{name:"セービング",keys:["gkr","gkc","gkp"]},pk:{name:"PK ストップ",keys:["gkr","gkc","gkp"]}},yp=["gk","pk","pass","physical"],xS=i=>Object.keys(Za).filter(t=>i==="GK"?yp.includes(t):!["gk","pk"].includes(t));function yS(i,t,e=null){if(i.phase!=="week")return i.week.train;const n=i.me;let s;if(n.inj>0)s={menu:"rehab",name:"リハビリ",score:null,gp:2,trust:0,cond:0};else{const r=Za[t]||Za.pass;s=bi(i,a=>{const o=r.keys.reduce((m,_)=>m+n.attrs[_],0)/r.keys.length,c=Math.round($t(50+(o-n.ovr)*1.2+(n.cond-3)*6+hn(a)*14,5,100)),l=Number.isFinite(e?.score)?Math.round($t(e.score,0,100)):c,h=Math.round((6+6*l/100)*$d(n.age)),u=$t(Math.round((l-40)/15),-2,4);let f=0;l>=75&&Oe(a,.5)?f=1:l<30&&Oe(a,.4)&&(f=-1);const d=Oe(a,.003)?In(a,[1,1,2]):0;return{menu:t,name:r.name,score:l,gp:h,trust:u,cond:f,inj:d,...e?{played:!0,summary:e.summary||"",stats:e.stats||{}}:{}}}),s.inj&&(n.inj=s.inj,Yt(i,`練習中にけが。全治${s.inj}週間`))}return n.gp+=s.gp,n.gpTotal+=s.gp,n.trust=$t(n.trust+s.trust,0,100),n.cond=$t(n.cond+s.cond,1,5),i.week.train=s,Ac(i),s}function MS(i,t=null){if(i.phase!=="announced")return i.week.results[i.week.results.length-1];const e=i.me,n=i.week.cur,s=i.weeks[i.wk].items.find(l=>js(l)===n.key),r=bi(i,l=>{vp(i,l,s,!0);const h=pp(i,n),u=_p(i),f=h.h===e.club?h.a:h.h,d=n.comp==="j1"?null:i.cups[n.comp].stages[n.si],m=t&&!t.noEntry?{...t,r:n.r??0,date:n.date}:sS(l,{me:e,fx:{r:n.r??0,date:n.date,h:h.h,a:h.a},myStr:u(e.club),oppStr:Ur(f)?u(f):Me(f).strength,role:["inj","susp"].includes(n.role)||t?.noEntry?"out":n.role,trust:e.trust,neutral:!!d?.final});if(m.role=n.role,m.comp=n.comp,m.label=gp(n),m.r=n.r??null,m.stage=n.stage??null,m.li=n.li??0,m.hid=h.h,m.aid=h.a,h.hg=m.hg,h.ag=m.ag,n.comp==="j1")for(const _ of m.goals)Jn(i.stats,_.s,0),Jn(i.stats,_.a,1),Jn(i.mstats,_.s,0),Jn(i.mstats,_.a,1);else{if(s.li===d.dates.length-1)for(const g of d.ties)sp(l,g,d,u);rp(l,i.cups[n.comp]);const _=mp(i,n);_.w&&(m.tie={w:_.w,et:_.et||null,pk:_.pk||null,won:_.w===e.club,final:!!d.final})}return m.min>0&&Oe(l,(.014+(e.cond<=2?.008:0))*m.min/90)&&(m.inj=In(l,[1,1,2,2,3,4,6])),m});i.week.done.push(n.key);const a=[n.comp==="j1"?e.season:e.cup,e.career];if(r.min>0)for(const l of a)l.apps++,l.min+=r.min,l.g+=r.g,l.a+=r.a,l.yellow+=r.yellow,r.role==="start"&&l.starts++,r.rating!=null&&(l.rsum+=r.rating,l.rn++);n.comp==="j1"&&(Jn(i.mstats,"me",0,0),r.rating!=null&&i.mrat.push(r.rating));let o=0,c=0;return r.rating!=null?(o=$t(Math.round((r.rating-6)*7),-5,7)+(r.role==="start"&&r.rating>=7?1:0),c=Math.round(r.min/90*Math.max(2,6+(r.rating-6)*6)*$d(e.age))):r.min>0&&(c=1),r.red&&(o-=3,n.comp==="j1"?e.susp+=1:e.suspC+=1,Yt(i,`${r.label}で退場。次の${n.comp==="j1"?"J1":"カップ戦"}は出場停止`)),r.yellow&&n.comp==="j1"&&(e.yellows+=r.yellow,e.yellows%4===0&&(e.susp+=1,Yt(i,`警告が${e.yellows}枚になり、次のJ1は出場停止`))),r.inj&&(e.inj=r.inj,Yt(i,`${r.label}でけが。全治${r.inj}週間`)),e.trust=$t(e.trust+o,0,100),e.gp+=c,e.gpTotal+=c,bi(i,l=>{const h=l();e.cond=$t(e.cond+(h<.22?-1:h>.8?1:0)-(r.min>=85&&Oe(l,.2)?1:0),1,5)}),r.dTrust=o,r.gp=c,r.year=i.year,r.skills=Yd(i,Yt).map(l=>l.name),i.week.results.push(r),i.log.push(r),i.phase="played",r.g>0&&e.career.g===r.g&&Yt(i,`プロ初ゴール！ ${Me(r.opp).short}戦`),r.rating!=null&&r.rating>=8&&Yt(i,`${Me(r.opp).short}戦で評価点 ${r.rating.toFixed(1)}。チームの勝利に大きく貢献`),r.tie&&Yt(i,r.tie.won?r.tie.final?`${Ds[n.comp]}で優勝！`:`${Ds[n.comp]}、${n.stage}を勝ち抜けました`:`${Ds[n.comp]}は${n.stage}で敗退しました`),r.tie?.final&&r.tie.won&&e.awards.push({year:i.year,name:`${Ds[n.comp]}優勝`,title:!0}),r}function SS(i){i.phase==="played"&&Ac(i)}function bS(i){if(i.phase==="played"&&Ac(i),i.phase!=="done")return;const t=i.me,e=i.week.mon;if(t.inj>0&&(t.inj--,t.trust=$t(t.trust-1,0,100),t.inj||Yt(i,"けがが治りました。練習に戻ります")),i.wk++,i.wk>=i.weeks.length){gf(i,e),i.phase="seasonEnd",ES(i);return}if(fp(i),i.phase="week",i.week.mon.slice(0,7)!==e.slice(0,7)&&gf(i,e),i.pending=(i.pending||[]).filter(n=>n.until==null||n.until>i.wk),i.weeks[i.wk].items.some(n=>n.comp==="j1"&&n.r===20)){const n=i.pending.length;X1(i),i.pending.slice(n).forEach(s=>{s.until=i.wk+4})}i.round===20&&i.weeks[i.wk].items.some(n=>n.comp==="j1"&&n.r===20)&&Yt(i,"ウインターブレークが明けました。J1の後半戦がはじまります")}function gf(i,t){const e=i.mstats;i.mstats={};const n=i.mrat;i.mrat=[];const s=+t.slice(5,7),r=Object.entries(e).filter(([l])=>l!=="me").map(([l,h])=>({id:l,sc:h[0]+.6*h[1]}));if(!r.length)return;const a=e.me,o=n.length?n.reduce((l,h)=>l+h,0)/n.length:0;n.length>=3&&r.push({id:"me",sc:(a?.[0]||0)+.6*(a?.[1]||0)+(o-6.6)*3}),r.sort((l,h)=>h.sc-l.sc);const c=r[0];if(c.id==="me")i.me.awards.push({year:i.year,name:`月間MVP（${s}月）`}),Yt(i,`${s}月の月間MVPに選ばれました！`);else{const l=zs(c.id);l&&Yt(i,`${s}月の月間MVPは ${l.name}（${Me(l.club).short}）`)}}function ES(i){const t=uo(i.fixtures),e=t.find(s=>s.id===i.me.club);i.pending=[],Yt(i,`シーズン終了。${Me(i.me.club).short}は ${e.rank}位（勝点${e.pts}）。優勝は${Me(t[0].id).short}`);const n=i.lastAwards=H1(i);for(const s of n.mine)Yt(i,`表彰：${s}`)}const wS=i=>{i.phase==="seasonEnd"&&q1(i)},TS=(i,t,e)=>$1(i,t,e),AS=i=>j1(i),RS=i=>ip(i),CS=i=>np(i);function LS(i){return i.me.wantMove?!1:(i.me.wantMove=!0,i.me.trust=$t(i.me.trust-10,0,100),Yt(i,"移籍希望を出しました。次の移籍の窓でオファーが増えます"),!0)}const Mp=31,Sp=["spd","acc","sta","jmp"],bp=(i,t)=>i.age>=Mp&&Sp.includes(t);function PS(i,t){const e=i.me,n=e.attrs[t];if(n==null||n>=99||bp(e,t))return!1;const s=N1(t,n,e.pos);return e.gp<s?!1:(e.gp-=s,e.attrs[t]=n+1,e.ovr=ho(e.attrs,e.pos),Yd(i,Yt),!0)}const Nr=i=>i.rn?i.rsum/i.rn:null,DS=i=>uo(i.fixtures),IS=(i,t=0,e=20)=>Yl(i.stats,t,e),Ep=i=>`${i.last} ${i.first}`;function Yt(i,t){i.news.unshift({date:xp(i),text:t}),i.news.length=Math.min(i.news.length,80)}const US=i=>Xd(i),NS=(i,t)=>i.fixtures.find(e=>e.r===t&&(e.h===i.me.club||e.a===i.me.club)),OS=(i,t)=>i.fixtures.filter(e=>e.r===t);function FS(i){if(i.week?.cur&&i.phase!=="played")return i.week.cur;for(const t of i.weeks?.[i.wk]?.items||[]){if(i.week.done.includes(js(t)))continue;const e=dp(i,t);if(e)return e}return null}const kS=i=>i.week?.results?.[i.week.results.length-1]||null;function BS(i,t){return t.comp==="j1"?i.fixtures.filter(s=>s.r===t.r&&s.h!==t.hid&&s.a!==t.hid):(i.cups[t.comp].stages.find(s=>s.name===t.stage)?.ties||[]).filter(s=>s.a!==i.me.club&&s.b!==i.me.club).map(s=>s.legs[t.li])}const Lb=Object.freeze(Object.defineProperty({__proto__:null,AGE_LOCK:Mp,BOTH_COST:lp,COMP:Ds,COND:rS,FREE_MAX:op,FREE_POINTS:ap,GK_TRAINING:yp,LOCKED:Sp,ORIGIN:Jl,OUTLOOK:uS,ROLE:aS,TRAINING:Za,VERSION:po,announce:mS,avgRating:Nr,decide:TS,footName:lS,freePoints:oS,fullName:Ep,grow:PS,join:gS,lastResult:kS,leagueFixture:NS,legend:CS,lineName:US,locked:bp,makeOffers:cp,matchFx:pp,matchLabel:gp,matchTie:mp,newCareer:cS,news:Yt,next:SS,nextWeek:bS,offerAt:hS,offseason:wS,othersOf:BS,outlook:mo,playRound:MS,requestMove:LS,retire:RS,roundFixtures:OS,scorers:IS,setupSeason:Tc,startSeason:AS,table:DS,today:xp,train:yS,trainingFor:xS,upcoming:FS,withRngPublic:$s},Symbol.toStringTag,{value:"Module"})),zS="legend-road",Zl="saves",Rc="legend-road.save.",wp=[1,2,3];let pr=null;function GS(){return pr||(pr=new Promise((i,t)=>{if(typeof indexedDB>"u")return t(new Error("no indexedDB"));const e=indexedDB.open(zS,1);e.onupgradeneeded=()=>e.result.createObjectStore(Zl),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}).catch(i=>{throw pr=null,i}),pr)}async function Cc(i,t){const e=await GS();return new Promise((n,s)=>{const r=e.transaction(Zl,i),a=r.objectStore(Zl),o=t(a);r.oncomplete=()=>n(o?.result),r.onerror=()=>s(r.error)})}const Lc=new Map;async function Tp(i,t){try{await Cc("readwrite",e=>e.put(t,i));return}catch{}try{localStorage.setItem(Rc+i,JSON.stringify(t));return}catch{}Lc.set(i,t)}async function Pc(i){try{return await Cc("readonly",t=>t.get(i))??null}catch{}try{const t=localStorage.getItem(Rc+i);if(t)return JSON.parse(t)}catch{}return Lc.get(i)??null}async function VS(i){try{await Cc("readwrite",t=>t.delete(i))}catch{}try{localStorage.removeItem(Rc+i)}catch{}Lc.delete(i)}function Ap(i){const t=i.me;return{name:`${t.last} ${t.first}`,club:t.club,pos:t.pos,ovr:t.ovr,age:t.age,year:i.year,round:i.round,phase:i.phase}}async function Rp(i,t){await Tp(i,{v:po,at:Date.now(),summary:Ap(t),state:t})}async function Cp(i){const t=await Pc(i);return t?Pp(t.state):null}async function HS(i){await VS(i)}async function Dc(){return Promise.all(wp.map(async i=>{const t=await Pc(i);return t?{slot:i,at:t.at,...t.summary}:{slot:i,empty:!0}}))}async function Lp(){return(await Dc()).filter(t=>!t.empty).sort((t,e)=>e.at-t.at)[0]||null}function Pp(i){if(!i||typeof i!="object"||!i.me)throw new Error("セーブデータの形がちがいます");const t=i.me;return t.awards||=[],t.history||=[],t.skills||=[],t.cup||={apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0},t.contract||={years:3,salary:500},i.pending||=[],i.world||=null,i}async function WS(i){const t=await Dp();t.unshift(i),await Tp("hall",t.slice(0,50))}async function Dp(){return await Pc("hall")||[]}function Ip(i){return JSON.stringify({app:"legend-road",v:po,at:new Date().toISOString(),state:i})}function Up(i){const t=new Date,e=`legend-road_${i.me.last}_${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}.json`,n=URL.createObjectURL(new Blob([Ip(i)],{type:"application/json"})),s=document.createElement("a");return s.href=n,s.download=e,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3),e}async function Np(i){const t=JSON.parse(await i.text());if(t.app!=="legend-road"||!t.state)throw new Error("LEGEND ROAD のセーブファイルではありません");return Pp(t.state)}const Pb=Object.freeze(Object.defineProperty({__proto__:null,SLOTS:wp,addHall:WS,deleteSlot:HS,exportFile:Up,exportText:Ip,importFile:Np,latestSlot:Lp,listHall:Dp,listSlots:Dc,loadSlot:Cp,saveSlot:Rp,summary:Ap},Symbol.toStringTag,{value:"Module"})),XS=i=>Hd(Od).find(t=>t.id===i)?.short??"",qS=i=>{const t=new Date(i);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`},xl=i=>`${i%100}/${(i+1)%100}`,$S=i=>i.phase==="offers"?"入団先を選ぶところ":i.phase==="seasonEnd"?`${xl(i.year)}シーズン終了`:i.phase==="offseason"?`${xl(i.year)}シーズンの前`:i.phase==="retired"?"引退":`${xl(i.year)}シーズン・第${i.round}節`;function Ic(i){return new Promise(async t=>{let e=!1;const n=l=>{e||(e=!0,c(),t(l))},s=await Dc(),r=jt("<div></div>"),a={new:"新しい選手を作る枠を選んでください。",load:"続きから遊ぶ枠を選んでください。",export:"書き出す枠を選んでください。<wbr>ファイルは、ほかの端末の「続きから」→「ファイルから読みこむ」で使えます。"}[i];r.append(jt(`<p class="muted" style="font-size:13px;line-height:1.6;margin:0 0 12px;word-break:keep-all">${a}</p>`));const o=jt('<div class="slots"></div>');r.append(o);for(const l of s){const h=jt(l.empty?`<button class="slot empty" ${i!=="new"?"disabled":""}><div><p class="t">空き</p><p class="s">セーブデータなし</p></div><p class="n">枠 ${l.slot}</p></button>`:`<button class="slot"><div><p class="t">${l.name}</p><p class="s">${XS(l.club)||"クラブ未定"}・${l.pos}・総合${l.ovr}・${$S(l)}<br>${qS(l.at)} にセーブ</p></div><p class="n">枠 ${l.slot}</p></button>`);h.addEventListener("click",async()=>{if(i==="export"){const u=await Cp(l.slot);u&&mn(`${Up(u)} を保存しました`);return}i==="new"&&!l.empty&&!await Vl("上書きの確認",`枠 ${l.slot} の「${l.name}」のデータは消えます。<wbr>新しい選手を作りますか？`,"上書きする",!0)||n(l.slot)}),o.append(h)}if(i==="load"){const l=jt('<input type="file" accept="application/json,.json" hidden>'),h=jt('<button class="btn small" style="margin-top:14px;width:100%">ファイルから読みこむ</button>');h.addEventListener("click",()=>l.click()),l.addEventListener("change",async()=>{const u=l.files[0];if(u)try{const f=await Np(u),d=s.find(m=>m.empty)||s.slice().sort((m,_)=>m.at-_.at)[0];if(!d.empty&&!await Vl("上書きの確認",`空いている枠がないので、いちばん古い枠 ${d.slot}（${d.name}）に上書きします。<wbr>よろしいですか？`,"上書きする",!0))return;await Rp(d.slot,f),mn(`枠 ${d.slot} に読みこみました`),n(d.slot)}catch(f){mn(f.message||"読みこめませんでした")}}),r.append(h,l)}const c=lo({new:"新しく始める",load:"続きから",export:"セーブの書き出し"}[i],r,()=>{e||(e=!0,t(null))})})}const jS=Object.freeze(Object.defineProperty({__proto__:null,pickSlot:Ic},Symbol.toStringTag,{value:"Module"}));em();const xe=new IM(document.getElementById("stage"));xe.sheets=Fs;const Gr=()=>xe.level==="low"?"low":"high";g1(i=>{if(document.querySelector(".update"))return;const t=jt('<div class="update" role="status"><p>新しい版があります</p><button class="btn small primary">更新する</button></div>');t.querySelector("button").addEventListener("click",()=>{t.remove(),mn("更新しています…"),i()}),document.body.append(t)});let Is=null;function wi(){rn.quiet(),xe.paused=!1,Is=l1(Gr()),xe.show(Is.scene,Is.camera,Is.update),M1({onCameraTest:Vp,onPlay:Wp,onNew:YS,onContinue:KS,latest:Lp().catch(()=>null)})}let qe=null;const Op=async()=>{if(!qe){const i=setTimeout(()=>mn("読み込み中…"),300);qe=await Wt(()=>import("./career-CdvbHEca.js"),__vite__mapDeps([0,1]),import.meta.url),clearTimeout(i)}return qe};async function YS(){const i=await Ic("new");i&&(await Op(),Fp(i))}function Fp(i,t){xe.paused=!1,Wt(async()=>{const{showCreate:e}=await import("./create-twd5GBLK.js");return{showCreate:e}},[],import.meta.url).then(({showCreate:e})=>e({scene:Is,draft:t,onBack:()=>{Is.view("title"),wi()},onDone:async n=>{qe.session.start(qe.C.newCareer(n),i),kp(n)}}))}function kp(i){xe.paused=!0,Wt(async()=>{const{showOffers:t}=await import("./offers-DqmsCoF3.js");return{showOffers:t}},__vite__mapDeps([2,3]),import.meta.url).then(({showOffers:t})=>t({state:qe.session.state,onJoin:(e,n)=>{qe.session.act(s=>qe.C.join(s,e,n)),qe.session.save(),Bp()},onBack:()=>{const e=qe.session.slot;Fp(e,i||qe.session.state.profile)}}))}async function KS(){const i=await Ic("load");if(i){await Op();try{await qe.session.load(i)}catch{mn("セーブデータを読めませんでした");return}qe.session.state&&(qe.session.state.phase==="offers"?kp():Bp())}}function Bp(){rn.quiet(),xe.paused=!0,Wt(async()=>{const{showCareer:i}=await import("./career-CdbRO2o-.js");return{showCareer:i}},__vite__mapDeps([4,0,1,5,3,6,7,8,9,10,11,12]),import.meta.url).then(({showCareer:i})=>i({onTitle:wi,onPractice:JS,onPlayMatch:eb}))}async function JS(i,t){const[e,{clubKit:n},{club:s}]=await Promise.all([Wt(()=>import("./practice-BrrQ0_vo.js"),__vite__mapDeps([6,7,8,9,10,11,12]),import.meta.url),Wt(()=>import("./kits-DHljjCB4.js"),[],import.meta.url),Wt(()=>Promise.resolve().then(()=>Zd),void 0,import.meta.url)]),r=t.me,a=r.club?s(r.club):null;return zp(e,i,{me:{pos:r.pos,foot:r.foot==="L"?"L":"R",attrs:{...r.attrs},ovr:r.ovr,cond:r.cond,age:r.age,look:r.look,num:r.num,name:[r.last,r.first].filter(Boolean).join(" "),back:r.back||""},kit:{field:n(a?{club:a.id,colors:a.colors}:["#c8ff2e","#0a1406"],!1),gk:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1}},seed:(t.rng^(t.wk||0)*7919)>>>0,audio:rn})}async function zp(i,t,e){const n=document.getElementById("ui"),s=jt('<div class="practice-root"></div>');n.classList.add("practicing"),n.append(s);const r=xe.paused;xe.paused=!1;let a=null;try{a=await i.runPractice(t,{...e,stage:xe,root:s,quality:Gr()})}catch(o){console.error(o),mn("練習を始められませんでした")}return s.remove(),n.classList.remove("practicing"),xe.paused=r,rn.quiet(),a}async function ZS(i,t){const[e,{kitFor:n}]=await Promise.all([Wt(()=>import("./practice-BrrQ0_vo.js"),__vite__mapDeps([6,7,8,9,10,11,12]),import.meta.url),Wt(()=>import("./kits-DHljjCB4.js"),[],import.meta.url)]),s={};for(const o of["spd","acc","sta","phy","jmp","drb","ctl","spa","lpa","sht","pow","hed","crv","def","tkl","off","cmp","gkr","gkc","gko","gkp","gkk"])s[o]=65;const r={pos:i==="gk"?"GK":"CF",foot:"R",attrs:s,ovr:65,cond:3,age:20,look:null,num:i==="gk"?1:9,name:"テスト 選手",back:"TEST",...t||{}},a=await zp(e,i,{me:r,kit:{field:n(["#c8102e","#1a1a1e"],!1),gk:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1}},seed:12345,audio:rn});return window.__practiceResult=a,wi(),a}const QS={sun:"晴れ",cloud:"くもり",rain:"雨",snow:"雪"};function Gp(i,t){if(i)return{weather:i.weather||"sun",night:i.night!==!1};if(t)return{weather:"sun",night:!0};const e=Math.random();return{weather:e<.5?"sun":e<.8?"cloud":"rain",night:Math.random()<.5}}const tb=i=>`${QS[i.weather]||"晴れ"}${i.night?"・ナイター":""}`;async function Vp(){const[{matchScene:i,teamKits:t},{showWatch:e},{exhibition:n},s,r,a,{setEar:o}]=await Promise.all([Wt(()=>import("./matchview-BOSMNS_A.js"),__vite__mapDeps([13,14,9,15,7,11,16]),import.meta.url),Wt(()=>import("./watch-BwS8ONkW.js"),__vite__mapDeps([17,18,7]),import.meta.url),Wt(()=>import("./setup-CnoYwFNr.js"),__vite__mapDeps([19,16,7]),import.meta.url),Wt(()=>Promise.resolve().then(()=>Fd),void 0,import.meta.url),Wt(()=>import("./players-7KYzHFNo.js"),[],import.meta.url),Wt(()=>Promise.resolve().then(()=>Wd),void 0,import.meta.url),Wt(()=>import("./msound-2ga84a7v.js"),__vite__mapDeps([18,7]),import.meta.url)]),c=a.editClubs(s.default),l=a.editPlayers(r.default),h=()=>{const u=c.map(y=>y.id),f=window.__watchTeams,d=f?.[0]??u[Math.floor(Math.random()*u.length)];let m=f?.[1]??d;for(;m===d;)m=u[Math.floor(Math.random()*u.length)];const _=n(c,l,d,m,{halfMin:Kt.get("matchMin"),seed:window.__watchSeed});Object.assign(_,Gp(window.__watchWx,window.__watchSeed!=null));const g=y=>l.find(L=>L.id===y)?.name??"";let p=null;const M=t(_.teams[0],_.teams[1]);_.teams.forEach((y,L)=>{y.kit=M[L]});const v=e({teams:_.teams,name:g,onBack:wi,onAgain:h,onSpeed:y=>p.setSpeed(y),onView:y=>p.setView(y)});p=i(Gr(),_,v),o(p.camera),xe.paused=!1,xe.show(p.scene,p.camera,p.update),window.__watch=p};h()}async function Hp({cfg:i,meInfo:t,name:e,ends:n,tag:s,wx:r,onBack:a,onAgain:o,onEnd:c}){const[{matchScene:l,teamKits:h},{showPlay:u},{createControls:f},{makeOverlay:d},{toScreen:m},_,{setEar:g}]=await Promise.all([Wt(()=>import("./matchview-BOSMNS_A.js"),__vite__mapDeps([13,14,9,15,7,11,16]),import.meta.url),Wt(()=>import("./play-rW-BQ5sB.js"),__vite__mapDeps([20,18,7]),import.meta.url),Wt(()=>import("./controls-OspPf1uM.js"),__vite__mapDeps([21,10,7,8,15,11,16]),import.meta.url),Wt(()=>import("./overlay-DT9HG7sv.js"),__vite__mapDeps([22,7]),import.meta.url),Wt(()=>import("./ground-Bv7XH_uh.js"),[],import.meta.url),Wt(()=>import("./engine-CJ5fx0bQ.js"),__vite__mapDeps([15,7,11,16]),import.meta.url),Wt(()=>import("./msound-2ga84a7v.js"),__vite__mapDeps([18,7]),import.meta.url)]),p=h(i.teams[0],i.teams[1]);i.teams.forEach((S,R)=>{S.kit=p[R]}),i.difficulty??=Kt.get("difficulty");const M=Kt.get("control")==="easy"?"easy":"standard",v=u({teams:i.teams,me:t,name:e,onBack:a,onAgain:o,ends:n,tag:s,wx:r,easy:M==="easy"}),y=l(Gr(),i,v.hooks),L=d(y.scene);g(y.camera);const E=f(v.pad,y,L,{mode:M,act:v.act,slow:v.slow,stick:v.stick,duel:v.duel,duelHit:v.duelHit,duelResult:v.duelResult,duelNext:v.duelNext,setpiece:v.setpiece,stickCenter:v.stickCenter});if(v.onFF=S=>y.setSpeed(S),y.M.me&&!y.M.me.on){for(;!y.M.me.on&&y.M.phase!=="end";)_.step(y.M,1/30);y.skipEvents()}let T=!1,P=!0;xe.paused=!1,xe.show(y.scene,y.camera,S=>{if(!P||Fs.open>0)return;y.setSlow(E.frame(S)),y.update(S);const R=y.ball.position;if(v.ball(m(y.camera,v.pad,R.x,R.y,R.z)),y.M.phase==="end"&&!T){T=!0;const N=_.summary(y.M);v.result(N,y.M.me),c?.(N)}});const x={s:y,ctl:E,ov:L,P:v,E:_,finish(){for(;y.M.phase!=="end";)_.humanInput(y.M,{stick:null}),_.step(y.M,1/30);return _.summary(y.M)},stop(){P=!1,E.destroy()}};return window.__play=x,x}async function Wp(){const[{exhibition:i},t,e,n]=await Promise.all([Wt(()=>import("./setup-CnoYwFNr.js"),__vite__mapDeps([19,16,7]),import.meta.url),Wt(()=>Promise.resolve().then(()=>Fd),void 0,import.meta.url),Wt(()=>import("./players-7KYzHFNo.js"),[],import.meta.url),Wt(()=>Promise.resolve().then(()=>Wd),void 0,import.meta.url)]),s=n.editClubs(t.default),r=n.editPlayers(e.default);let a=null;const o=async()=>{a?.stop();const c=s.map(g=>g.id),l=window.__playTeams,h=l?.[0]??c[Math.floor(Math.random()*c.length)];let u=l?.[1]??h;for(;u===h;)u=c[Math.floor(Math.random()*c.length)];const f=i(s,r,h,u,{halfMin:Kt.get("matchMin"),seed:window.__playSeed}),d=Gp(window.__playWx,window.__playSeed!=null);Object.assign(f,d);const m=f.teams[0].xi.find(g=>g.role.g==="CF")||f.teams[0].xi.find(g=>g.role.g==="AM")||f.teams[0].xi[10];f.me=m.p.id,f.meSet="all";const _=g=>r.find(p=>p.id===g)?.name??"";a=await Hp({cfg:f,meInfo:{name:m.p.name,num:m.p.num,pos:m.p.pos_detail||m.p.pos},name:_,wx:tb(d),onBack:()=>{a?.stop(),wi()},onAgain:o})};o()}async function eb(i){const[t,{player:e,club:n},{ask:s}]=await Promise.all([Wt(()=>import("./live-BjL18aUV.js"),__vite__mapDeps([23,16,7,19,5]),import.meta.url),Wt(()=>Promise.resolve().then(()=>Zd),void 0,import.meta.url),Wt(()=>Promise.resolve().then(()=>u1),void 0,import.meta.url)]),r=t.liveSetup(i,{halfMin:Kt.get("matchMin")});if(!r)return null;if(!r.cfg)return{noEntry:!0};const{cfg:a,info:o}=r,c=i.me,l=[c.last,c.first].filter(Boolean).join(" "),h=new Map;for(const m of a.teams)for(const _ of[...m.xi.map(g=>g.p),...m.bench])h.set(_.id,_.name);const u=m=>m==="me"?l:e(m)?.name??h.get(m)??"",f=i.week.cur,d=f.comp==="j1"?`J1 第${f.r}節`:`${{levain:"ルヴァンカップ",emperor:"天皇杯"}[f.comp]} ${f.stage||""}`;return new Promise(m=>{let _=null,g=!1;const p=M=>{g||(g=!0,_?.stop(),rn.quiet(),xe.paused=!0,m(t.liveResult(i,M,o)))};Hp({cfg:a,name:u,meInfo:{name:l,num:c.num,pos:c.pos},tag:`${d}・${o.home?"ホーム":"アウェイ"}${o.subAt?`・${o.subAt}分から出場`:""}`,wx:o.wx,ends:[{label:"試合結果へ",primary:!0,on:()=>p(_.finish())}],onBack:async()=>{await s("試合をやめますか？","残りの時間は自動で進めて、<wbr>結果を決めます。","試合をやめる",!1,"続ける")&&p(_.finish())}}).then(M=>{_=M})})}function nb(){let i=null;const t=()=>{const n=c1(Gr(),r=>i?.minimap(r),r=>i?.event(r));let s=0;return xe.show(n.scene,n.camera,(r,a)=>{n.update(r,a),s+=r,s>.5&&(s=0,i?.fps(xe.fps,xe.level))}),n};let e=null;i=b1({onBack:wi,onRestart:()=>e.reset()}),e=t()}const Xp=jt('<p class="boot" role="status">読み込み中…</p>');document.getElementById("ui").append(Xp);Promise.race([Cd().catch(i=>console.warn("選手のモデルを読めなかった",i)),new Promise(i=>setTimeout(i,8e3))]).then(()=>{Xp.remove(),wi()});window.__LR={stage:xe,goTitle:wi,goCameraTest:nb,goWatch:Vp,goPlay:Wp,goPractice:ZS,audio:rn,career:()=>qe,spec:{SKELETON:$a,PALETTE:oo,SHIRT_Y:qi,HEAD_Y:jn},types(){return WM.map(i=>({id:i.id,name:i.name,look:i.look}))},looks(i,t=7){let e=t>>>0;const n=()=>(e=e*1664525+1013904223>>>0)/4294967296;return Array.from({length:i},()=>Sd(n))},lab(){const i=h1();return document.getElementById("ui").innerHTML="",xe.paused=!0,xe.show(i.scene,i.camera,i.update),window.__lab=i}};export{Re as $,zs as A,lp as B,rS as C,Ut as D,ku as E,Fl as F,Vl as G,al as H,FS as I,P1 as J,gp as K,aS as L,MS as M,mS as N,Jl as O,Sb as P,yS as Q,Da as R,Ms as S,xS as T,Za as U,BS as V,Ds as W,Cb as X,TS as Y,WS as Z,Wt as _,ja as a,fn as a$,Gs as a0,bp as a1,N1 as a2,D1 as a3,Mb as a4,Mp as a5,PS as a6,wb as a7,F1 as a8,Ab as a9,sn as aA,xn as aB,Fe as aC,Qa as aD,I as aE,Sn as aF,Cr as aG,$n as aH,ad as aI,yb as aJ,ve as aK,mc as aL,Xe as aM,Ks as aN,rn as aO,Kt as aP,od as aQ,pc as aR,ut as aS,vb as aT,Ii as aU,iS as aV,nS as aW,C1 as aX,hn as aY,$t as aZ,Oe as a_,Tb as aa,IS as ab,LS as ac,RS as ad,Up as ae,S1 as af,Rp as ag,Cp as ah,Vi as ai,E1 as aj,B1 as ak,R1 as al,Hd as am,Od as an,Lb as ao,Pb as ap,lc as aq,vd as ar,ke as as,Sd as at,Ld as au,Bi as av,le as aw,dc as ax,fc as ay,Pe as az,op as b,r1 as b$,Ur as b0,je as b1,zr as b2,Fr as b3,Ye as b4,mb as b5,ib as b6,rb as b7,sb as b8,Br as b9,Ry as bA,ee as bB,Ey as bC,lb as bD,Qf as bE,cb as bF,Cy as bG,ab as bH,Vf as bI,cc as bJ,ub as bK,Zf as bL,Fa as bM,ka as bN,Wa as bO,Be as bP,qa as bQ,Xa as bR,kr as bS,ne as bT,Mi as bU,ro as bV,ii as bW,wn as bX,ZM as bY,JM as bZ,xb as b_,gb as ba,fb as bb,hb as bc,Ft as bd,ni as be,Ce as bf,pb as bg,di as bh,qt as bi,ob as bj,gu as bk,me as bl,db as bm,_b as bn,My as bo,Tr as bp,yo as bq,Nm as br,$c as bs,en as bt,De as bu,Oa as bv,wl as bw,En as bx,td as by,Ei as bz,lS as c,s1 as c0,He as c1,nn as c2,Ot as c3,Dp as c4,co as c5,Vd as c6,Gd as c7,T1 as c8,w1 as c9,zd as ca,Es as cb,Ep as d,lo as e,oS as f,hS as g,jt as h,uS as i,Me as j,Nr as k,DS as l,qd as m,wS as n,ho as o,Rb as p,xp as q,bS as r,Eb as s,mn as t,xc as u,SS as v,bb as w,kS as x,cf as y,AS as z};
