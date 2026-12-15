const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./offers-BD8C0f17.js","./cutil-BM3nSxdW.js","./career-CEwlYJ40.js","./career-Btbw_uYu.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ed="modulepreload",wd=function(i,t){return new URL(i,t).href},Jl={},zn=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(e.map(c=>{if(c=wd(c,n),c in Jl)return;Jl[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===c&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":Ed,h||(p.as="script"),p.crossOrigin="",p.href=c,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((m,_)=>{p.addEventListener("load",m),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},Td=()=>navigator.standalone===!0;function Ma(){const i=innerWidth;let t=innerHeight;if(Td()&&t>i){const e=Math.max(screen.width,screen.height);e>t&&e-t<=80&&(t=e)}return{w:i,h:t}}function Ad(){const i=()=>document.documentElement.style.setProperty("--app-h",Ma().h+"px");return i(),addEventListener("resize",i),addEventListener("orientationchange",()=>setTimeout(i,250)),i}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dl="160",Rd=0,Zl=1,Cd=2,_u=1,vu=2,Un=3,si=0,We=1,Ie=2,Qn=0,ps=1,ko=2,Ql=3,tc=4,Ld=5,yi=100,Pd=101,Dd=102,ec=103,nc=104,Id=200,Ud=201,Nd=202,Fd=203,zo=204,Go=205,Od=206,Bd=207,kd=208,zd=209,Gd=210,Vd=211,Hd=212,Wd=213,Xd=214,qd=0,$d=1,Yd=2,sa=3,jd=4,Kd=5,Jd=6,Zd=7,xu=0,Qd=1,tp=2,ti=0,ep=1,np=2,ip=3,yu=4,sp=5,rp=6,ic="attached",ap="detached",Mu=300,_s=301,vs=302,Vo=303,Ho=304,Sa=306,ra=1e3,gn=1001,Wo=1002,Re=1003,sc=1004,za=1005,Ke=1006,op=1007,er=1008,ei=1009,lp=1010,cp=1011,pl=1012,Su=1013,Jn=1014,Bn=1015,nr=1016,bu=1017,Eu=1018,Ei=1020,hp=1021,an=1023,up=1024,fp=1025,wi=1026,xs=1027,dp=1028,wu=1029,pp=1030,Tu=1031,Au=1033,Ga=33776,Va=33777,Ha=33778,Wa=33779,rc=35840,ac=35841,oc=35842,lc=35843,Ru=36196,cc=37492,hc=37496,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,_c=37814,vc=37815,xc=37816,yc=37817,Mc=37818,Sc=37819,bc=37820,Ec=37821,Xa=36492,wc=36494,Tc=36495,mp=36283,Ac=36284,Rc=36285,Cc=36286,aa=2300,oa=2301,qa=2302,Lc=2400,Pc=2401,Dc=2402,gp=2500,oS=0,lS=1,cS=2,Cu=3e3,Ti=3001,_p=3200,vp=3201,Lu=0,xp=1,Je="",we="srgb",Vn="srgb-linear",ml="display-p3",ba="display-p3-linear",la="linear",re="srgb",ca="rec709",ha="p3",Ui=7680,Ic=519,yp=512,Mp=513,Sp=514,Pu=515,bp=516,Ep=517,wp=518,Tp=519,Xo=35044,Uc="300 es",qo=1035,kn=2e3,ua=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nc=1234567;const Ws=Math.PI/180,ys=180/Math.PI;function on(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function gl(i,t){return(i%t+t)%t}function Ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rp(i,t,e){return i!==t?(e-i)/(t-i):0}function Xs(i,t,e){return(1-e)*i+e*t}function Cp(i,t,e,n){return Xs(i,t,1-Math.exp(-e*n))}function Lp(i,t=1){return t-Math.abs(gl(i,t*2)-t)}function Pp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ip(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Up(i,t){return i+Math.random()*(t-i)}function Np(i){return i*(.5-Math.random())}function Fp(i){i!==void 0&&(Nc=i);let t=Nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Op(i){return i*Ws}function Bp(i){return i*ys}function $o(i){return(i&i-1)===0&&i!==0}function kp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hS={DEG2RAD:Ws,RAD2DEG:ys,generateUUID:on,clamp:Te,euclideanModulo:gl,mapLinear:Ap,inverseLerp:Rp,lerp:Xs,damp:Cp,pingpong:Lp,smoothstep:Pp,smootherstep:Dp,randInt:Ip,randFloat:Up,randFloatSpread:Np,seededRandom:Fp,degToRad:Op,radToDeg:Bp,isPowerOfTwo:$o,ceilPowerOfTwo:kp,floorPowerOfTwo:fa,setQuaternionFromProperEuler:zp,normalize:jt,denormalize:Mn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,s,r,a,o,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],_=s[0],g=s[3],d=s[6],x=s[1],v=s[4],b=s[7],A=s[2],C=s[5],T=s[8];return r[0]=a*_+o*x+l*A,r[3]=a*g+o*v+l*C,r[6]=a*d+o*b+l*T,r[1]=c*_+h*x+u*A,r[4]=c*g+h*v+u*C,r[7]=c*d+h*b+u*T,r[2]=f*_+p*x+m*A,r[5]=f*g+p*v+m*C,r[8]=f*d+p*b+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,m=e*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($a.makeScale(t,e)),this}rotate(t){return this.premultiply($a.makeRotation(-t)),this}translate(t,e){return this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $a=new Vt;function Du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){const i=ir("canvas");return i.style.display="block",i}const Fc={};function qs(i){i in Fc||(Fc[i]=!0,console.warn(i))}const Oc=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bc=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_r={[Vn]:{transfer:la,primaries:ca,toReference:i=>i,fromReference:i=>i},[we]:{transfer:re,primaries:ca,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ba]:{transfer:la,primaries:ha,toReference:i=>i.applyMatrix3(Bc),fromReference:i=>i.applyMatrix3(Oc)},[ml]:{transfer:re,primaries:ha,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Bc),fromReference:i=>i.applyMatrix3(Oc).convertLinearToSRGB()}},Vp=new Set([Vn,ba]),Jt={enabled:!0,_workingColorSpace:Vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Vp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=_r[t].toReference,s=_r[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return _r[i].primaries},getTransfer:function(i){return i===Je?la:_r[i].transfer}};function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class Iu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=ir("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hp=0;class Uu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=on(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ja(s[a].image)):r.push(ja(s[a]))}else r=ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wp=0;class Ne extends Es{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=gn,s=gn,r=Ke,a=er,o=an,l=ei,c=Ne.DEFAULT_ANISOTROPY,h=Je){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=on(),this.name="",this.source=new Uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ti?we:Je),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===we?Ti:Cu}set encoding(t){qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ti?we:Je}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Mu;Ne.DEFAULT_ANISOTROPY=1;class Zt{constructor(t=0,e=0,n=0,s=1){Zt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],m=l[9],_=l[2],g=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,b=(p+1)/2,A=(d+1)/2,C=(h+f)/4,T=(u+_)/4,L=(m+g)/4;return v>b&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=T/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=L/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=L/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xp extends Es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ti?we:Je),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Uu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends Xp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nu extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qp extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==m){let g=1-o;const d=l*f+c*p+h*m+u*_,x=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){const A=Math.sqrt(v),C=Math.atan2(A,d*x);g=Math.sin(g*C)/A,o=Math.sin(o*C)/A}const b=o*x;if(l=l*g+f*b,c=c*g+p*b,h=h*g+m*b,u=u*g+_*b,g===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*f,t[e+1]=l*m+h*f+c*u-o*p,t[e+2]=c*m+h*p+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ka=new D,kc=new ws;class Wn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),xr.subVectors(this.max,Ps),Fi.subVectors(t.a,Ps),Oi.subVectors(t.b,Ps),Bi.subVectors(t.c,Ps),Xn.subVectors(Oi,Fi),qn.subVectors(Bi,Oi),hi.subVectors(Fi,Bi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-hi.z,hi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,hi.z,0,-hi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-hi.y,hi.x,0];return!Ja(e,Fi,Oi,Bi,xr)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,Fi,Oi,Bi,xr))?!1:(yr.crossVectors(Xn,qn),e=[yr.x,yr.y,yr.z],Ja(e,Fi,Oi,Bi,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Rn=[new D,new D,new D,new D,new D,new D,new D,new D],hn=new D,vr=new Wn,Fi=new D,Oi=new D,Bi=new D,Xn=new D,qn=new D,hi=new D,Ps=new D,xr=new D,yr=new D,ui=new D;function Ja(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);const o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const $p=new Wn,Ds=new D,Za=new D;class _n{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);const e=Ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(Za)),this.expandByPoint(Ds.copy(t.center).sub(Za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new D,Qa=new D,Mr=new D,$n=new D,to=new D,Sr=new D,eo=new D;class Ea{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qa.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Qa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Mr),o=$n.dot(this.direction),l=-$n.dot(Mr),c=$n.lengthSq(),h=Math.abs(1-a*a);let u,f,p,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qa).addScaledVector(Mr,f),p}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){to.subVectors(e,t),Sr.subVectors(n,t),eo.crossVectors(to,Sr);let a=this.direction.dot(eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,t);const l=o*this.direction.dot(Sr.crossVectors($n,Sr));if(l<0)return null;const c=o*this.direction.dot(to.cross($n));if(c<0||l+c>a)return null;const h=-o*$n.dot(eo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,m,_,g){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,m,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,m,_,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),a=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,m=c*h,_=c*u;e[0]=f+_*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,m=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,jp)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Yn.crossVectors(n,qe),Yn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Yn.crossVectors(n,qe)),Yn.normalize(),br.crossVectors(qe,Yn),s[0]=Yn.x,s[4]=br.x,s[8]=qe.x,s[1]=Yn.y,s[5]=br.y,s[9]=qe.y,s[2]=Yn.z,s[6]=br.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],_=n[6],g=n[10],d=n[14],x=n[3],v=n[7],b=n[11],A=n[15],C=s[0],T=s[4],L=s[8],y=s[12],M=s[1],F=s[5],P=s[9],X=s[13],w=s[2],U=s[6],I=s[10],k=s[14],B=s[3],G=s[7],j=s[11],K=s[15];return r[0]=a*C+o*M+l*w+c*B,r[4]=a*T+o*F+l*U+c*G,r[8]=a*L+o*P+l*I+c*j,r[12]=a*y+o*X+l*k+c*K,r[1]=h*C+u*M+f*w+p*B,r[5]=h*T+u*F+f*U+p*G,r[9]=h*L+u*P+f*I+p*j,r[13]=h*y+u*X+f*k+p*K,r[2]=m*C+_*M+g*w+d*B,r[6]=m*T+_*F+g*U+d*G,r[10]=m*L+_*P+g*I+d*j,r[14]=m*y+_*X+g*k+d*K,r[3]=x*C+v*M+b*w+A*B,r[7]=x*T+v*F+b*U+A*G,r[11]=x*L+v*P+b*I+A*j,r[15]=x*y+v*X+b*k+A*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],_=t[7],g=t[11],d=t[15];return m*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+_*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],_=t[13],g=t[14],d=t[15],x=u*g*c-_*f*c+_*l*p-o*g*p-u*l*d+o*f*d,v=m*f*c-h*g*c-m*l*p+a*g*p+h*l*d-a*f*d,b=h*_*c-m*u*c+m*o*p-a*_*p-h*o*d+a*u*d,A=m*u*l-h*_*l-m*o*f+a*_*f+h*o*g-a*u*g,C=e*x+n*v+s*b+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return t[0]=x*T,t[1]=(_*f*r-u*g*r-_*s*p+n*g*p+u*s*d-n*f*d)*T,t[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*d+n*l*d)*T,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*T,t[4]=v*T,t[5]=(h*g*r-m*f*r+m*s*p-e*g*p-h*s*d+e*f*d)*T,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*d-e*l*d)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*T,t[8]=b*T,t[9]=(m*u*r-h*_*r-m*n*p+e*_*p+h*n*d-e*u*d)*T,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*d+e*o*d)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*T,t[12]=A*T,t[13]=(h*_*s-m*u*s+m*n*f-e*_*f-h*n*g+e*u*g)*T,t[14]=(m*o*s-a*_*s-m*n*l+e*_*l+a*n*g-e*o*g)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,m=r*u,_=a*h,g=a*u,d=o*u,x=l*c,v=l*h,b=l*u,A=n.x,C=n.y,T=n.z;return s[0]=(1-(_+d))*A,s[1]=(p+b)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(p-b)*C,s[5]=(1-(f+d))*C,s[6]=(g+x)*C,s[7]=0,s[8]=(m+v)*T,s[9]=(g-x)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const a=ki.set(s[4],s[5],s[6]).length(),o=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);const c=1/r,h=1/a,u=1/o;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=kn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,m;if(o===kn)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ua)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,p=(n+s)*h;let m,_;if(o===kn)m=(a+r)*u,_=-2*u;else if(o===ua)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new D,un=new Wt,Yp=new D(0,0,0),jp=new D(1,1,1),Yn=new D,br=new D,qe=new D,zc=new Wt,Gc=new ws;class wa{constructor(t=0,e=0,n=0,s=wa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wa.DEFAULT_ORDER="XYZ";class Fu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kp=0;const Vc=new D,zi=new ws,Ln=new Wt,Er=new D,Is=new D,Jp=new D,Zp=new ws,Hc=new D(1,0,0),Wc=new D(0,1,0),Xc=new D(0,0,1),Qp={type:"added"},tm={type:"removed"};class ue extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ue.DEFAULT_UP.clone();const t=new D,e=new wa,n=new ws,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Vt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Is,Er,this.up):Ln.lookAt(Er,Is,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Ln),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Qp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ue.DEFAULT_UP=new D(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new D,Pn=new D,no=new D,Dn=new D,Gi=new D,Vi=new D,qc=new D,io=new D,so=new D,ro=new D;let wr=!1;class sn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Pn.subVectors(n,e),no.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(Pn),l=fn.dot(no),c=Pn.dot(Pn),h=Pn.dot(no),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getUV(t,e,n,s,r,a,o,l){return wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wr=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Pn.subVectors(t,e),fn.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),fn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wr=!0),sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Gi.subVectors(s,n),Vi.subVectors(r,n),io.subVectors(t,n);const l=Gi.dot(io),c=Vi.dot(io);if(l<=0&&c<=0)return e.copy(n);so.subVectors(t,s);const h=Gi.dot(so),u=Vi.dot(so);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gi,a);ro.subVectors(t,r);const p=Gi.dot(ro),m=Vi.dot(ro);if(m>=0&&p<=m)return e.copy(r);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Vi,o);const g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return qc.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(qc,o);const d=1/(g+_+f);return a=_*d,o=f*d,e.copy(n).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=gl(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ao(a,r,t+1/3),this.g=ao(a,r,t),this.b=ao(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Ya(t.r),this.g=Ya(t.g),this.b=Ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Jt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Te(Pe.r*255,0,255))*65536+Math.round(Te(Pe.g*255,0,255))*256+Math.round(Te(Pe.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=we){Jt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Tr);const n=Xs(jn.h,Tr.h,e),s=Xs(jn.s,Tr.s,e),r=Xs(jn.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Ft;Ft.NAMES=Ou;let em=0;class oi extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=on(),this.name="",this.type="Material",this.blending=ps,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Go,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==sa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class dn extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new D,Ar=new ut;class ln{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}}class _l extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Bu extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nm=0;const Qe=new Wt,oo=new ue,Hi=new D,$e=new Wn,Us=new Wn,be=new D;class Fe extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Du(t)?Bu:_l)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new se(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors($e.min,Us.min),$e.expandByPoint(be),be.addVectors($e.max,Us.max),$e.expandByPoint(be)):($e.expandByPoint(Us.min),$e.expandByPoint(Us.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)be.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),be.add(Hi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<o;M++)c[M]=new D,h[M]=new D;const u=new D,f=new D,p=new D,m=new ut,_=new ut,g=new ut,d=new D,x=new D;function v(M,F,P){u.fromArray(s,M*3),f.fromArray(s,F*3),p.fromArray(s,P*3),m.fromArray(a,M*2),_.fromArray(a,F*2),g.fromArray(a,P*2),f.sub(u),p.sub(u),_.sub(m),g.sub(m);const X=1/(_.x*g.y-g.x*_.y);isFinite(X)&&(d.copy(f).multiplyScalar(g.y).addScaledVector(p,-_.y).multiplyScalar(X),x.copy(p).multiplyScalar(_.x).addScaledVector(f,-g.x).multiplyScalar(X),c[M].add(d),c[F].add(d),c[P].add(d),h[M].add(x),h[F].add(x),h[P].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let M=0,F=b.length;M<F;++M){const P=b[M],X=P.start,w=P.count;for(let U=X,I=X+w;U<I;U+=3)v(n[U+0],n[U+1],n[U+2])}const A=new D,C=new D,T=new D,L=new D;function y(M){T.fromArray(r,M*3),L.copy(T);const F=c[M];A.copy(F),A.sub(T.multiplyScalar(T.dot(F))).normalize(),C.crossVectors(L,F);const X=C.dot(h[M])<0?-1:1;l[M*4]=A.x,l[M*4+1]=A.y,l[M*4+2]=A.z,l[M*4+3]=X}for(let M=0,F=b.length;M<F;++M){const P=b[M],X=P.start,w=P.count;for(let U=X,I=X+w;U<I;U+=3)y(n[U+0]),y(n[U+1]),y(n[U+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new Wt,fi=new Ea,Rr=new _n,Yc=new D,Wi=new D,Xi=new D,qi=new D,lo=new D,Cr=new D,Lr=new ut,Pr=new ut,Dr=new ut,jc=new D,Kc=new D,Jc=new D,Ir=new D,Ur=new D;class ie extends ue{constructor(t=new Fe,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(lo.fromBufferAttribute(u,t),a?Cr.addScaledVector(lo,h):Cr.addScaledVector(lo.sub(e),h))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(Rr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Rr,Yc)===null||fi.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&($c.copy(r).invert(),fi.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=x,A=v;b<A;b+=3){const C=o.getX(b),T=o.getX(b+1),L=o.getX(b+2);s=Nr(this,d,t,n,c,h,u,C,T,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const x=o.getX(g),v=o.getX(g+1),b=o.getX(g+2);s=Nr(this,a,t,n,c,h,u,x,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],d=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=x,A=v;b<A;b+=3){const C=b,T=b+1,L=b+2;s=Nr(this,d,t,n,c,h,u,C,T,L),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=m,d=_;g<d;g+=3){const x=g,v=g+1,b=g+2;s=Nr(this,a,t,n,c,h,u,x,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function im(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ur);return c<e.near||c>e.far?null:{distance:c,point:Ur.clone(),object:i}}function Nr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Wi),i.getVertexPosition(l,Xi),i.getVertexPosition(c,qi);const h=im(i,t,e,n,Wi,Xi,qi,Ir);if(h){s&&(Lr.fromBufferAttribute(s,o),Pr.fromBufferAttribute(s,l),Dr.fromBufferAttribute(s,c),h.uv=sn.getInterpolation(Ir,Wi,Xi,qi,Lr,Pr,Dr,new ut)),r&&(Lr.fromBufferAttribute(r,o),Pr.fromBufferAttribute(r,l),Dr.fromBufferAttribute(r,c),h.uv1=sn.getInterpolation(Ir,Wi,Xi,qi,Lr,Pr,Dr,new ut),h.uv2=h.uv1),a&&(jc.fromBufferAttribute(a,o),Kc.fromBufferAttribute(a,l),Jc.fromBufferAttribute(a,c),h.normal=sn.getInterpolation(Ir,Wi,Xi,qi,jc,Kc,Jc,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new D,materialIndex:0};sn.getNormal(Wi,Xi,qi,u.normal),h.face=u}return h}class hr extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(_,g,d,x,v,b,A,C,T,L,y){const M=b/T,F=A/L,P=b/2,X=A/2,w=C/2,U=T+1,I=L+1;let k=0,B=0;const G=new D;for(let j=0;j<I;j++){const K=j*F-X;for(let ot=0;ot<U;ot++){const $=ot*M-P;G[_]=$*x,G[g]=K*v,G[d]=w,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[d]=C>0?1:-1,h.push(G.x,G.y,G.z),u.push(ot/T),u.push(1-j/L),k+=1}}for(let j=0;j<L;j++)for(let K=0;K<T;K++){const ot=f+K+U*j,$=f+K+U*(j+1),Z=f+(K+1)+U*(j+1),Q=f+(K+1)+U*j;l.push(ot,$,Q),l.push($,Z,Q),B+=6}o.addGroup(p,B,y),p+=B,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function sm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){return i.getRenderTarget()===null?i.outputColorSpace:Jt.workingColorSpace}const rm={clone:Ms,merge:ze};var am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Di extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zu extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Ue extends zu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Yi=1;class lm extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ue($i,Yi,t,e);s.layers=this.layers,this.add(s);const r=new Ue($i,Yi,t,e);r.layers=this.layers,this.add(r);const a=new Ue($i,Yi,t,e);a.layers=this.layers,this.add(a);const o=new Ue($i,Yi,t,e);o.layers=this.layers,this.add(o);const l=new Ue($i,Yi,t,e);l.layers=this.layers,this.add(l);const c=new Ue($i,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Gu extends Ne{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cm extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ti?we:Je),this.texture=new Gu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Qn});r.uniforms.tEquirect.value=e;const a=new ie(s,r),o=e.minFilter;return e.minFilter===er&&(e.minFilter=Ke),new lm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const co=new D,hm=new D,um=new Vt;class gi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=co.subVectors(n,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||um.getNormalMatrix(t),s=this.coplanarPoint(co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new _n,Fr=new D;class vl{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],m=s[9],_=s[10],g=s[11],d=s[12],x=s[13],v=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,g-p,b-d).normalize(),n[1].setComponents(l+r,f+c,g+p,b+d).normalize(),n[2].setComponents(l+a,f+h,g+m,b+x).normalize(),n[3].setComponents(l-a,f-h,g-m,b-x).normalize(),n[4].setComponents(l-o,f-u,g-_,b-v).normalize(),e===kn)n[5].setComponents(l+o,f+u,g+_,b+v).normalize();else if(e===ua)n[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fm(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const u=c.array,f=c.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){const f=h.array,p=h._updateRange,m=h.updateRanges;if(i.bindBuffer(u,c),p.count===-1&&m.length===0&&i.bufferSubData(u,0,f),m.length!==0){for(let _=0,g=m.length;_<g;_++){const d=m[_];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):i.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}class mn extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],m=[],_=[],g=[];for(let d=0;d<h;d++){const x=d*f-a;for(let v=0;v<c;v++){const b=v*u-r;m.push(b,-x,0),_.push(0,0,1),g.push(v/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){const v=x+c*d,b=x+c*(d+1),A=x+1+c*(d+1),C=x+1+c*d;p.push(v,b,C),p.push(b,A,C)}this.setIndex(p),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`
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
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,f0=`struct PhysicalMaterial {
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
}`,d0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,kg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:_m,alphatest_pars_fragment:vm,aomap_fragment:xm,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:bm,beginnormal_vertex:Em,bsdfs:wm,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Pm,color_fragment:Dm,color_pars_fragment:Im,color_pars_vertex:Um,color_vertex:Nm,common:Fm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:km,displacementmap_vertex:zm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:$m,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:a0,envmap_vertex:jm,fog_vertex:Km,fog_pars_vertex:Jm,fog_fragment:Zm,fog_pars_fragment:Qm,gradientmap_pars_fragment:t0,lightmap_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:x0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:b0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:w0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:L0,normal_fragment_maps:P0,normal_pars_fragment:D0,normal_pars_vertex:I0,normal_vertex:U0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:k0,opaque_fragment:z0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:j0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:Z0,skinning_pars_vertex:Q0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:_g,depth_vert:vg,depth_frag:xg,distanceRGBA_vert:yg,distanceRGBA_frag:Mg,equirect_vert:Sg,equirect_frag:bg,linedashed_vert:Eg,linedashed_frag:wg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Lg,meshmatcap_frag:Pg,meshnormal_vert:Dg,meshnormal_frag:Ig,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:kg,points_vert:zg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Hg,sprite_vert:Wg,sprite_frag:Xg},at={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},yn={basic:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:ze([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:ze([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:ze([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:ze([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:ze([at.points,at.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:ze([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:ze([at.common,at.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:ze([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:ze([at.sprite,at.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:ze([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:ze([at.lights,at.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};yn.physical={uniforms:ze([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};const Or={r:0,b:0,g:0};function qg(i,t,e,n,s,r,a){const o=new Ft(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function m(g,d){let x=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?e:t).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Sa)?(h===void 0&&(h=new ie(new hr(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Ms(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=Jt.getTransfer(v.colorSpace)!==re,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ie(new mn(2,2),new Di({name:"BackgroundMaterial",uniforms:Ms(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(v.colorSpace)!==re,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function _(g,d){g.getRGB(Or,ku(i)),n.buffers.color.setClear(Or.r,Or.g,Or.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(g,d=1){o.set(g),l=d,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(o,l)},render:m}}function $g(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null);let c=l,h=!1;function u(w,U,I,k,B){let G=!1;if(a){const j=_(k,I,U);c!==j&&(c=j,p(c.object)),G=d(w,k,I,B),G&&x(w,k,I,B)}else{const j=U.wireframe===!0;(c.geometry!==k.id||c.program!==I.id||c.wireframe!==j)&&(c.geometry=k.id,c.program=I.id,c.wireframe=j,G=!0)}B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,L(w,U,I,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(w){return n.isWebGL2?i.bindVertexArray(w):r.bindVertexArrayOES(w)}function m(w){return n.isWebGL2?i.deleteVertexArray(w):r.deleteVertexArrayOES(w)}function _(w,U,I){const k=I.wireframe===!0;let B=o[w.id];B===void 0&&(B={},o[w.id]=B);let G=B[U.id];G===void 0&&(G={},B[U.id]=G);let j=G[k];return j===void 0&&(j=g(f()),G[k]=j),j}function g(w){const U=[],I=[],k=[];for(let B=0;B<s;B++)U[B]=0,I[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:k,object:w,attributes:{},index:null}}function d(w,U,I,k){const B=c.attributes,G=U.attributes;let j=0;const K=I.getAttributes();for(const ot in K)if(K[ot].location>=0){const Z=B[ot];let Q=G[ot];if(Q===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Z===void 0||Z.attribute!==Q||Q&&Z.data!==Q.data)return!0;j++}return c.attributesNum!==j||c.index!==k}function x(w,U,I,k){const B={},G=U.attributes;let j=0;const K=I.getAttributes();for(const ot in K)if(K[ot].location>=0){let Z=G[ot];Z===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));const Q={};Q.attribute=Z,Z&&Z.data&&(Q.data=Z.data),B[ot]=Q,j++}c.attributes=B,c.attributesNum=j,c.index=k}function v(){const w=c.newAttributes;for(let U=0,I=w.length;U<I;U++)w[U]=0}function b(w){A(w,0)}function A(w,U){const I=c.newAttributes,k=c.enabledAttributes,B=c.attributeDivisors;I[w]=1,k[w]===0&&(i.enableVertexAttribArray(w),k[w]=1),B[w]!==U&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,U),B[w]=U)}function C(){const w=c.newAttributes,U=c.enabledAttributes;for(let I=0,k=U.length;I<k;I++)U[I]!==w[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function T(w,U,I,k,B,G,j){j===!0?i.vertexAttribIPointer(w,U,I,B,G):i.vertexAttribPointer(w,U,I,k,B,G)}function L(w,U,I,k){if(n.isWebGL2===!1&&(w.isInstancedMesh||k.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const B=k.attributes,G=I.getAttributes(),j=U.defaultAttributeValues;for(const K in G){const ot=G[K];if(ot.location>=0){let $=B[K];if($===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),$!==void 0){const Z=$.normalized,Q=$.itemSize,J=e.get($);if(J===void 0)continue;const tt=J.buffer,_t=J.type,Mt=J.bytesPerElement,gt=n.isWebGL2===!0&&(_t===i.INT||_t===i.UNSIGNED_INT||$.gpuType===Su);if($.isInterleavedBufferAttribute){const Lt=$.data,z=Lt.stride,Qt=$.offset;if(Lt.isInstancedInterleavedBuffer){for(let mt=0;mt<ot.locationSize;mt++)A(ot.location+mt,Lt.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let mt=0;mt<ot.locationSize;mt++)b(ot.location+mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let mt=0;mt<ot.locationSize;mt++)T(ot.location+mt,Q/ot.locationSize,_t,Z,z*Mt,(Qt+Q/ot.locationSize*mt)*Mt,gt)}else{if($.isInstancedBufferAttribute){for(let Lt=0;Lt<ot.locationSize;Lt++)A(ot.location+Lt,$.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Lt=0;Lt<ot.locationSize;Lt++)b(ot.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Lt=0;Lt<ot.locationSize;Lt++)T(ot.location+Lt,Q/ot.locationSize,_t,Z,Q*Mt,Q/ot.locationSize*Lt*Mt,gt)}}else if(j!==void 0){const Z=j[K];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(ot.location,Z);break;case 3:i.vertexAttrib3fv(ot.location,Z);break;case 4:i.vertexAttrib4fv(ot.location,Z);break;default:i.vertexAttrib1fv(ot.location,Z)}}}}C()}function y(){P();for(const w in o){const U=o[w];for(const I in U){const k=U[I];for(const B in k)m(k[B].object),delete k[B];delete U[I]}delete o[w]}}function M(w){if(o[w.id]===void 0)return;const U=o[w.id];for(const I in U){const k=U[I];for(const B in k)m(k[B].object),delete k[B];delete U[I]}delete o[w.id]}function F(w){for(const U in o){const I=o[U];if(I[w.id]===void 0)continue;const k=I[w.id];for(const B in k)m(k[B].object),delete k[B];delete I[w.id]}}function P(){X(),h=!0,c!==l&&(c=l,p(c.object))}function X(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:P,resetDefaultState:X,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:b,disableUnusedAttributes:C}}function Yg(i,t,e,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,m;if(s)p=i,m="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f;m++)this.render(h[m],u[m]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function jg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,b=a||t.has("OES_texture_float"),A=v&&b,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:C}}function Kg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new gi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const x=r?0:n,v=x*4;let b=d.clippingState||null;l.value=b,b=h(m,f,v,p);for(let A=0;A!==v;++A)b[A]=e[A];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const d=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,b=p;v!==_;++v,b+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Jg(i){let t=new WeakMap;function e(a,o){return o===Vo?a.mapping=_s:o===Ho&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Vo||o===Ho)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cm(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Hu extends zu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const rs=4,Zc=[.125,.215,.35,.446,.526,.582],Mi=20,ho=new Hu,Qc=new Ft;let uo=null,fo=0,po=0;const _i=(1+Math.sqrt(5))/2,ji=1/_i,th=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,_i,ji),new D(0,_i,-ji),new D(ji,0,_i),new D(-ji,0,_i),new D(_i,ji,0),new D(-_i,ji,0)];class Yo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uo,fo,po),t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:nr,format:an,colorSpace:Vn,depthBuffer:!1},s=eh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Qg(r,t,e)}return s}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,ho)}_sceneToCubeUV(t,e,n,s){const o=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Qc),h.toneMapping=ti,h.autoClear=!1;const p=new dn({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new ie(new hr,p);let _=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,_=!0):(p.color.copy(Qc),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const v=this._cubeSize;Br(s,x*v,d>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===_s||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ho)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=th[(s-1)%th.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Mi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Mi;g>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Mi}`);const d=[];let x=0;for(let T=0;T<Mi;++T){const L=T/_,y=Math.exp(-L*L/2);d.push(y),T===0?x+=y:T<g&&(x+=2*y)}for(let T=0;T<d.length;T++)d[T]=d[T]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;const b=this._sizeLods[s],A=3*b*(s>v-rs?s-v+rs:0),C=4*(this._cubeSize-b);Br(e,A,C,3*b,2*b),l.setRenderTarget(e),l.render(u,ho)}}function Zg(i){const t=[],e=[],n=[];let s=i;const r=i-rs+1+Zc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-rs?l=Zc[a-i+rs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,d=1,x=new Float32Array(_*m*p),v=new Float32Array(g*m*p),b=new Float32Array(d*m*p);for(let C=0;C<p;C++){const T=C%3*2/3-1,L=C>2?0:-1,y=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(y,_*m*C),v.set(f,g*m*C);const M=[C,C,C,C,C,C];b.set(M,d*m*C)}const A=new Fe;A.setAttribute("position",new ln(x,_)),A.setAttribute("uv",new ln(v,g)),A.setAttribute("faceIndex",new ln(b,d)),t.push(A),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function eh(i,t,e){const n=new Pi(i,t,e);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qg(i,t,e){const n=new Float32Array(Mi),s=new D(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function nh(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ih(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function xl(){return`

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
	`}function t_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Vo||l===Ho,h=l===_s||l===vs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Yo(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Yo(i));const f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function e_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n_(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const _=f.morphAttributes[m];for(let g=0,d=_.length;g<d;g++)t.remove(_[g])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const m in p){const _=p[m];for(let g=0,d=_.length;g<d;g++)t.update(_[g],i.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,m=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let v=0,b=x.length;v<b;v+=3){const A=x[v+0],C=x[v+1],T=x[v+2];f.push(A,C,C,T,T,A)}}else if(m!==void 0){const x=m.array;_=m.version;for(let v=0,b=x.length/3-1;v<b;v+=3){const A=v+0,C=v+1,T=v+2;f.push(A,C,C,T,T,A)}}else return;const g=new(Du(f)?Bu:_l)(f,1);g.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,g)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function i_(i,t,e,n){const s=n.isWebGL2;let r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,m){i.drawElements(r,m,o,p*l),e.update(m,r,1)}function u(p,m,_){if(_===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](r,m,o,p*l,_),e.update(m,r,_)}function f(p,m,_){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<_;d++)this.render(p[d]/l,m[d]);else{g.multiDrawElementsWEBGL(r,m,0,o,p,0,_);let d=0;for(let x=0;x<_;x++)d+=m[x];e.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function s_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r_(i,t){return i[0]-t[0]}function a_(i,t){return Math.abs(t[1])-Math.abs(i[1])}function o_(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new Zt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){const f=c.morphTargetInfluences;if(t.isWebGL2===!0){const p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0;let _=r.get(h);if(_===void 0||_.count!==m){let w=function(){P.dispose(),r.delete(h),h.removeEventListener("dispose",w)};_!==void 0&&_.texture.dispose();const x=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],T=h.morphAttributes.color||[];let L=0;x===!0&&(L=1),v===!0&&(L=2),b===!0&&(L=3);let y=h.attributes.position.count*L,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const F=new Float32Array(y*M*4*m),P=new Nu(F,y,M,m);P.type=Bn,P.needsUpdate=!0;const X=L*4;for(let U=0;U<m;U++){const I=A[U],k=C[U],B=T[U],G=y*M*4*U;for(let j=0;j<I.count;j++){const K=j*X;x===!0&&(a.fromBufferAttribute(I,j),F[G+K+0]=a.x,F[G+K+1]=a.y,F[G+K+2]=a.z,F[G+K+3]=0),v===!0&&(a.fromBufferAttribute(k,j),F[G+K+4]=a.x,F[G+K+5]=a.y,F[G+K+6]=a.z,F[G+K+7]=0),b===!0&&(a.fromBufferAttribute(B,j),F[G+K+8]=a.x,F[G+K+9]=a.y,F[G+K+10]=a.z,F[G+K+11]=B.itemSize===4?a.w:1)}}_={count:m,texture:P,size:new ut(y,M)},r.set(h,_),h.addEventListener("dispose",w)}let g=0;for(let x=0;x<f.length;x++)g+=f[x];const d=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{const p=f===void 0?0:f.length;let m=n[h.id];if(m===void 0||m.length!==p){m=[];for(let v=0;v<p;v++)m[v]=[v,0];n[h.id]=m}for(let v=0;v<p;v++){const b=m[v];b[0]=v,b[1]=f[v]}m.sort(a_);for(let v=0;v<8;v++)v<p&&m[v][1]?(o[v][0]=m[v][0],o[v][1]=m[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(r_);const _=h.morphAttributes.position,g=h.morphAttributes.normal;let d=0;for(let v=0;v<8;v++){const b=o[v],A=b[0],C=b[1];A!==Number.MAX_SAFE_INTEGER&&C?(_&&h.getAttribute("morphTarget"+v)!==_[A]&&h.setAttribute("morphTarget"+v,_[A]),g&&h.getAttribute("morphNormal"+v)!==g[A]&&h.setAttribute("morphNormal"+v,g[A]),s[v]=C,d+=C):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}const x=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function l_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Wu extends Ne{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:wi,h!==wi&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=Jn),n===void 0&&h===xs&&(n=Ei),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Re,this.minFilter=l!==void 0?l:Re,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Xu=new Ne,qu=new Wu(1,1);qu.compareFunction=Pu;const $u=new Nu,Yu=new qp,ju=new Gu,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function Ts(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ta(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function f_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function d_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;lh.set(n),i.uniformMatrix2fv(this.addr,!1,lh),ye(e,n)}}function p_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),ye(e,n)}}function m_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),ye(e,n)}}function g_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function __(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function v_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function x_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function y_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function E_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?qu:Xu;e.setTexture2D(t||r,s)}function w_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function T_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ju,s)}function A_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$u,s)}function R_(i){switch(i){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return M_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(i,t){i.uniform1fv(this.addr,t)}function L_(i,t){const e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){const e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function D_(i,t){const e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function I_(i,t){const e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U_(i,t){const e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N_(i,t){const e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F_(i,t){i.uniform1iv(this.addr,t)}function O_(i,t){i.uniform2iv(this.addr,t)}function B_(i,t){i.uniform3iv(this.addr,t)}function k_(i,t){i.uniform4iv(this.addr,t)}function z_(i,t){i.uniform1uiv(this.addr,t)}function G_(i,t){i.uniform2uiv(this.addr,t)}function V_(i,t){i.uniform3uiv(this.addr,t)}function H_(i,t){i.uniform4uiv(this.addr,t)}function W_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xu,r[a])}function X_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function q_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ju,r[a])}function $_(i,t,e){const n=this.cache,s=t.length,r=Ta(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$u,r[a])}function Y_(i){switch(i){case 5126:return C_;case 35664:return L_;case 35665:return P_;case 35666:return D_;case 35674:return I_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return G_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return $_}}class j_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R_(e.type)}}class K_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}}class J_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function Z_(i,t,e){const n=i.name,s=n.length;for(mo.lastIndex=0;;){const r=mo.exec(n),a=mo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ch(e,c===void 0?new j_(o,i,t):new K_(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new J_(o),ch(e,u)),e=u}}}class ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Z_(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function hh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Q_=37297;let tv=0;function ev(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function nv(i){const t=Jt.getPrimaries(Jt.workingColorSpace),e=Jt.getPrimaries(i);let n;switch(t===e?n="":t===ha&&e===ca?n="LinearDisplayP3ToLinearSRGB":t===ca&&e===ha&&(n="LinearSRGBToLinearDisplayP3"),i){case Vn:case ba:return[n,"LinearTransferOETF"];case we:case ml:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ev(i.getShaderSource(t),a)}else return s}function iv(i,t){const e=nv(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sv(i,t){let e;switch(t){case ep:e="Linear";break;case np:e="Reinhard";break;case ip:e="OptimizedCineon";break;case yu:e="ACESFilmic";break;case rp:e="AgX";break;case sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function rv(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(as).join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(as).join(`
`)}function ov(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function as(i){return i!==""}function fh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(cv,uv)}const hv=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function uv(i,t){let e=Ut[t];if(e===void 0){const n=hv.get(t);if(n!==void 0)e=Ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jo(e)}const fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(fv,dv)}function dv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function pv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function mv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case vs:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function _v(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xu:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function vv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function xv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=pv(e),c=mv(e),h=gv(e),u=_v(e),f=vv(e),p=e.isWebGL2?"":rv(e),m=av(e),_=ov(r),g=s.createProgram();let d,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(as).join(`
`),d.length>0&&(d+=`
`),x=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(as).join(`
`),x.length>0&&(x+=`
`)):(d=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),x=[p,mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Ut.tonemapping_pars_fragment:"",e.toneMapping!==ti?sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,iv("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(as).join(`
`)),a=jo(a),a=fh(a,e),a=dh(a,e),o=jo(o),o=fh(o,e),o=dh(o,e),a=ph(a),o=ph(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const b=v+d+a,A=v+x+o,C=hh(s,s.VERTEX_SHADER,b),T=hh(s,s.FRAGMENT_SHADER,A);s.attachShader(g,C),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(P){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(g).trim(),w=s.getShaderInfoLog(C).trim(),U=s.getShaderInfoLog(T).trim();let I=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,T);else{const B=uh(s,C,"vertex"),G=uh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+X+`
`+B+`
`+G)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(w===""||U==="")&&(k=!1);k&&(P.diagnostics={runnable:I,programLog:X,vertexShader:{log:w,prefix:d},fragmentShader:{log:U,prefix:x}})}s.deleteShader(C),s.deleteShader(T),y=new ea(s,g),M=lv(s,g)}let y;this.getUniforms=function(){return y===void 0&&L(this),y};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,Q_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=T,this}let yv=0;class Mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Sv(t),e.set(t,n)),n}}class Sv{constructor(t){this.id=yv++,this.code=t,this.usedTimes=0}}function bv(i,t,e,n,s,r,a){const o=new Fu,l=new Mv,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return y===0?"uv":`uv${y}`}function g(y,M,F,P,X){const w=P.fog,U=X.geometry,I=y.isMeshStandardMaterial?P.environment:null,k=(y.isMeshStandardMaterial?e:t).get(y.envMap||I),B=k&&k.mapping===Sa?k.image.height:null,G=m[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=j!==void 0?j.length:0;let ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let $,Z,Q,J;if(G){const Oe=yn[G];$=Oe.vertexShader,Z=Oe.fragmentShader}else $=y.vertexShader,Z=y.fragmentShader,l.update(y),Q=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);const tt=i.getRenderTarget(),_t=X.isInstancedMesh===!0,Mt=X.isBatchedMesh===!0,gt=!!y.map,Lt=!!y.matcap,z=!!k,Qt=!!y.aoMap,mt=!!y.lightMap,bt=!!y.bumpMap,vt=!!y.normalMap,oe=!!y.displacementMap,Ot=!!y.emissiveMap,R=!!y.metalnessMap,S=!!y.roughnessMap,H=y.anisotropy>0,it=y.clearcoat>0,nt=y.iridescence>0,st=y.sheen>0,xt=y.transmission>0,ht=H&&!!y.anisotropyMap,dt=it&&!!y.clearcoatMap,Tt=it&&!!y.clearcoatNormalMap,Bt=it&&!!y.clearcoatRoughnessMap,et=nt&&!!y.iridescenceMap,Yt=nt&&!!y.iridescenceThicknessMap,Ht=st&&!!y.sheenColorMap,Ct=st&&!!y.sheenRoughnessMap,St=!!y.specularMap,pt=!!y.specularColorMap,It=!!y.specularIntensityMap,$t=xt&&!!y.transmissionMap,fe=xt&&!!y.thicknessMap,zt=!!y.gradientMap,rt=!!y.alphaMap,N=y.alphaTest>0,lt=!!y.alphaHash,ct=!!y.extensions,At=!!U.attributes.uv1,Et=!!U.attributes.uv2,te=!!U.attributes.uv3;let ee=ti;return y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ee=i.toneMapping),{isWebGL2:h,shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:Z,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Mt,instancing:_t,instancingColor:_t&&X.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Vn,map:gt,matcap:Lt,envMap:z,envMapMode:z&&k.mapping,envMapCubeUVHeight:B,aoMap:Qt,lightMap:mt,bumpMap:bt,normalMap:vt,displacementMap:f&&oe,emissiveMap:Ot,normalMapObjectSpace:vt&&y.normalMapType===xp,normalMapTangentSpace:vt&&y.normalMapType===Lu,metalnessMap:R,roughnessMap:S,anisotropy:H,anisotropyMap:ht,clearcoat:it,clearcoatMap:dt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Bt,iridescence:nt,iridescenceMap:et,iridescenceThicknessMap:Yt,sheen:st,sheenColorMap:Ht,sheenRoughnessMap:Ct,specularMap:St,specularColorMap:pt,specularIntensityMap:It,transmission:xt,transmissionMap:$t,thicknessMap:fe,gradientMap:zt,opaque:y.transparent===!1&&y.blending===ps,alphaMap:rt,alphaTest:N,alphaHash:lt,combine:y.combine,mapUv:gt&&_(y.map.channel),aoMapUv:Qt&&_(y.aoMap.channel),lightMapUv:mt&&_(y.lightMap.channel),bumpMapUv:bt&&_(y.bumpMap.channel),normalMapUv:vt&&_(y.normalMap.channel),displacementMapUv:oe&&_(y.displacementMap.channel),emissiveMapUv:Ot&&_(y.emissiveMap.channel),metalnessMapUv:R&&_(y.metalnessMap.channel),roughnessMapUv:S&&_(y.roughnessMap.channel),anisotropyMapUv:ht&&_(y.anisotropyMap.channel),clearcoatMapUv:dt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(y.sheenRoughnessMap.channel),specularMapUv:St&&_(y.specularMap.channel),specularColorMapUv:pt&&_(y.specularColorMap.channel),specularIntensityMapUv:It&&_(y.specularIntensityMap.channel),transmissionMapUv:$t&&_(y.transmissionMap.channel),thicknessMapUv:fe&&_(y.thicknessMap.channel),alphaMapUv:rt&&_(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:At,vertexUv2s:Et,vertexUv3s:te,pointsUvs:X.isPoints===!0&&!!U.attributes.uv&&(gt||rt),fog:!!w,useFog:y.fog===!0,fogExp2:w&&w.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:X.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,useLegacyLights:i._useLegacyLights,decodeVideoTexture:gt&&y.map.isVideoTexture===!0&&Jt.getTransfer(y.map.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ie,flipSided:y.side===We,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ct&&y.extensions.derivatives===!0,extensionFragDepth:ct&&y.extensions.fragDepth===!0,extensionDrawBuffers:ct&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function d(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const F in y.defines)M.push(F),M.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(x(M,y),v(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function b(y){const M=m[y.type];let F;if(M){const P=yn[M];F=rm.clone(P.uniforms)}else F=y.uniforms;return F}function A(y,M){let F;for(let P=0,X=c.length;P<X;P++){const w=c[P];if(w.cacheKey===M){F=w,++F.usedTimes;break}}return F===void 0&&(F=new xv(i,M,y,r),c.push(F)),F}function C(y){if(--y.usedTimes===0){const M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function T(y){l.remove(y)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:b,acquireProgram:A,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:L}}function Ev(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _h(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,m,_,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=_,d.group=g),t++,d}function o(u,f,p,m,_,g){const d=a(u,f,p,m,_,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,m,_,g){const d=a(u,f,p,m,_,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||wv),n.length>1&&n.sort(f||gh),s.length>1&&s.sort(f||gh)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Tv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new _h,i.set(n,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Av(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ft};break;case"SpotLight":e={position:new D,direction:new D,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Rv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cv=0;function Lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pv(i,t){const e=new Av,n=Rv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);const r=new D,a=new Wt,o=new Wt;function l(h,u){let f=0,p=0,m=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let _=0,g=0,d=0,x=0,v=0,b=0,A=0,C=0,T=0,L=0,y=0;h.sort(Lv);const M=u===!0?Math.PI:1;for(let P=0,X=h.length;P<X;P++){const w=h[P],U=w.color,I=w.intensity,k=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=U.r*I*M,p+=U.g*I*M,m+=U.b*I*M;else if(w.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(w.sh.coefficients[G],I);y++}else if(w.isDirectionalLight){const G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity*M),w.castShadow){const j=w.shadow,K=n.get(w);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,s.directionalShadow[_]=K,s.directionalShadowMap[_]=B,s.directionalShadowMatrix[_]=w.shadow.matrix,b++}s.directional[_]=G,_++}else if(w.isSpotLight){const G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(U).multiplyScalar(I*M),G.distance=k,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,s.spot[d]=G;const j=w.shadow;if(w.map&&(s.spotLightMap[T]=w.map,T++,j.updateMatrices(w),w.castShadow&&L++),s.spotLightMatrix[d]=j.matrix,w.castShadow){const K=n.get(w);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,s.spotShadow[d]=K,s.spotShadowMap[d]=B,C++}d++}else if(w.isRectAreaLight){const G=e.get(w);G.color.copy(U).multiplyScalar(I),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),s.rectArea[x]=G,x++}else if(w.isPointLight){const G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity*M),G.distance=w.distance,G.decay=w.decay,w.castShadow){const j=w.shadow,K=n.get(w);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,s.pointShadow[g]=K,s.pointShadowMap[g]=B,s.pointShadowMatrix[g]=w.shadow.matrix,A++}s.point[g]=G,g++}else if(w.isHemisphereLight){const G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(I*M),G.groundColor.copy(w.groundColor).multiplyScalar(I*M),s.hemi[v]=G,v++}}x>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=at.LTC_FLOAT_1,s.rectAreaLTC2=at.LTC_FLOAT_2):(s.rectAreaLTC1=at.LTC_HALF_1,s.rectAreaLTC2=at.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=at.LTC_FLOAT_1,s.rectAreaLTC2=at.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=at.LTC_HALF_1,s.rectAreaLTC2=at.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=m;const F=s.hash;(F.directionalLength!==_||F.pointLength!==g||F.spotLength!==d||F.rectAreaLength!==x||F.hemiLength!==v||F.numDirectionalShadows!==b||F.numPointShadows!==A||F.numSpotShadows!==C||F.numSpotMaps!==T||F.numLightProbes!==y)&&(s.directional.length=_,s.spot.length=d,s.rectArea.length=x,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=C+T-L,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=y,F.directionalLength=_,F.pointLength=g,F.spotLength=d,F.rectAreaLength=x,F.hemiLength=v,F.numDirectionalShadows=b,F.numPointShadows=A,F.numSpotShadows=C,F.numSpotMaps=T,F.numLightProbes=y,s.version=Cv++)}function c(h,u){let f=0,p=0,m=0,_=0,g=0;const d=u.matrixWorldInverse;for(let x=0,v=h.length;x<v;x++){const b=h[x];if(b.isDirectionalLight){const A=s.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(b.isSpotLight){const A=s.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),m++}else if(b.isRectAreaLight){const A=s.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){const A=s.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){const A=s.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),g++}}}return{setup:l,setupView:c,state:s}}function vh(i,t){const e=new Pv(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Dv(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new vh(i,t),e.set(r,[l])):a>=o.length?(l=new vh(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class Iv extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uv extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`;function Ov(i,t,e){let n=new vl;const s=new ut,r=new ut,a=new Zt,o=new Iv({depthPacking:vp}),l=new Uv,c={},h=e.maxTextureSize,u={[si]:We,[We]:si,[Ie]:Ie},f=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Nv,fragmentShader:Fv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new Fe;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ie(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let d=this.type;this.render=function(C,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Qn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const X=d!==Un&&this.type===Un,w=d===Un&&this.type!==Un;for(let U=0,I=C.length;U<I;U++){const k=C[U],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const G=B.getFrameExtents();if(s.multiply(G),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,B.mapSize.y=r.y)),B.map===null||X===!0||w===!0){const K=this.type!==Un?{minFilter:Re,magFilter:Re}:{};B.map!==null&&B.map.dispose(),B.map=new Pi(s.x,s.y,K),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const j=B.getViewportCount();for(let K=0;K<j;K++){const ot=B.getViewport(K);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),P.viewport(a),B.updateMatrices(k,K),n=B.getFrustum(),b(T,L,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===Un&&x(B,L),B.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,F)};function x(C,T){const L=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,L,f,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,L,p,_,null)}function v(C,T,L,y){let M=null;const F=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)M=F;else if(M=L.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const P=M.uuid,X=T.uuid;let w=c[P];w===void 0&&(w={},c[P]=w);let U=w[X];U===void 0&&(U=M.clone(),w[X]=U,T.addEventListener("dispose",A)),M=U}if(M.visible=T.visible,M.wireframe=T.wireframe,y===Un?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=i.properties.get(M);P.light=L}return M}function b(C,T,L,y,M){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Un)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const X=t.update(C),w=C.material;if(Array.isArray(w)){const U=X.groups;for(let I=0,k=U.length;I<k;I++){const B=U[I],G=w[B.materialIndex];if(G&&G.visible){const j=v(C,G,y,M);C.onBeforeShadow(i,C,T,L,X,j,B),i.renderBufferDirect(L,null,X,j,C,B),C.onAfterShadow(i,C,T,L,X,j,B)}}}else if(w.visible){const U=v(C,w,y,M);C.onBeforeShadow(i,C,T,L,X,U,null),i.renderBufferDirect(L,null,X,U,C,null),C.onAfterShadow(i,C,T,L,X,U,null)}}const P=C.children;for(let X=0,w=P.length;X<w;X++)b(P[X],T,L,y,M)}function A(C){C.target.removeEventListener("dispose",A);for(const L in c){const y=c[L],M=C.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function Bv(i,t,e){const n=e.isWebGL2;function s(){let N=!1;const lt=new Zt;let ct=null;const At=new Zt(0,0,0,0);return{setMask:function(Et){ct!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){N=Et},setClear:function(Et,te,ee,Me,Oe){Oe===!0&&(Et*=Me,te*=Me,ee*=Me),lt.set(Et,te,ee,Me),At.equals(lt)===!1&&(i.clearColor(Et,te,ee,Me),At.copy(lt))},reset:function(){N=!1,ct=null,At.set(-1,0,0,0)}}}function r(){let N=!1,lt=null,ct=null,At=null;return{setTest:function(Et){Et?Mt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!N&&(i.depthMask(Et),lt=Et)},setFunc:function(Et){if(ct!==Et){switch(Et){case qd:i.depthFunc(i.NEVER);break;case $d:i.depthFunc(i.ALWAYS);break;case Yd:i.depthFunc(i.LESS);break;case sa:i.depthFunc(i.LEQUAL);break;case jd:i.depthFunc(i.EQUAL);break;case Kd:i.depthFunc(i.GEQUAL);break;case Jd:i.depthFunc(i.GREATER);break;case Zd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Et}},setLocked:function(Et){N=Et},setClear:function(Et){At!==Et&&(i.clearDepth(Et),At=Et)},reset:function(){N=!1,lt=null,ct=null,At=null}}}function a(){let N=!1,lt=null,ct=null,At=null,Et=null,te=null,ee=null,Me=null,Oe=null;return{setTest:function(ne){N||(ne?Mt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ne){lt!==ne&&!N&&(i.stencilMask(ne),lt=ne)},setFunc:function(ne,Be,vn){(ct!==ne||At!==Be||Et!==vn)&&(i.stencilFunc(ne,Be,vn),ct=ne,At=Be,Et=vn)},setOp:function(ne,Be,vn){(te!==ne||ee!==Be||Me!==vn)&&(i.stencilOp(ne,Be,vn),te=ne,ee=Be,Me=vn)},setLocked:function(ne){N=ne},setClear:function(ne){Oe!==ne&&(i.clearStencil(ne),Oe=ne)},reset:function(){N=!1,lt=null,ct=null,At=null,Et=null,te=null,ee=null,Me=null,Oe=null}}}const o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap;let f={},p={},m=new WeakMap,_=[],g=null,d=!1,x=null,v=null,b=null,A=null,C=null,T=null,L=null,y=new Ft(0,0,0),M=0,F=!1,P=null,X=null,w=null,U=null,I=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=G>=2);let K=null,ot={};const $=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),Q=new Zt().fromArray($),J=new Zt().fromArray(Z);function tt(N,lt,ct,At){const Et=new Uint8Array(4),te=i.createTexture();i.bindTexture(N,te),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<ct;ee++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(lt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(lt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return te}const _t={};_t[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(_t[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Mt(i.DEPTH_TEST),l.setFunc(sa),Ot(!1),R(Zl),Mt(i.CULL_FACE),vt(Qn);function Mt(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function gt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Lt(N,lt){return p[N]!==lt?(i.bindFramebuffer(N,lt),p[N]=lt,n&&(N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=lt),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=lt)),!0):!1}function z(N,lt){let ct=_,At=!1;if(N)if(ct=m.get(lt),ct===void 0&&(ct=[],m.set(lt,ct)),N.isWebGLMultipleRenderTargets){const Et=N.texture;if(ct.length!==Et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let te=0,ee=Et.length;te<ee;te++)ct[te]=i.COLOR_ATTACHMENT0+te;ct.length=Et.length,At=!0}}else ct[0]!==i.COLOR_ATTACHMENT0&&(ct[0]=i.COLOR_ATTACHMENT0,At=!0);else ct[0]!==i.BACK&&(ct[0]=i.BACK,At=!0);At&&(e.isWebGL2?i.drawBuffers(ct):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ct))}function Qt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const mt={[yi]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};if(n)mt[ec]=i.MIN,mt[nc]=i.MAX;else{const N=t.get("EXT_blend_minmax");N!==null&&(mt[ec]=N.MIN_EXT,mt[nc]=N.MAX_EXT)}const bt={[Id]:i.ZERO,[Ud]:i.ONE,[Nd]:i.SRC_COLOR,[zo]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(N,lt,ct,At,Et,te,ee,Me,Oe,ne){if(N===Qn){d===!0&&(gt(i.BLEND),d=!1);return}if(d===!1&&(Mt(i.BLEND),d=!0),N!==Ld){if(N!==x||ne!==F){if((v!==yi||C!==yi)&&(i.blendEquation(i.FUNC_ADD),v=yi,C=yi),ne)switch(N){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,A=null,T=null,L=null,y.set(0,0,0),M=0,x=N,F=ne}return}Et=Et||lt,te=te||ct,ee=ee||At,(lt!==v||Et!==C)&&(i.blendEquationSeparate(mt[lt],mt[Et]),v=lt,C=Et),(ct!==b||At!==A||te!==T||ee!==L)&&(i.blendFuncSeparate(bt[ct],bt[At],bt[te],bt[ee]),b=ct,A=At,T=te,L=ee),(Me.equals(y)===!1||Oe!==M)&&(i.blendColor(Me.r,Me.g,Me.b,Oe),y.copy(Me),M=Oe),x=N,F=!1}function oe(N,lt){N.side===Ie?gt(i.CULL_FACE):Mt(i.CULL_FACE);let ct=N.side===We;lt&&(ct=!ct),Ot(ct),N.blending===ps&&N.transparent===!1?vt(Qn):vt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);const At=N.stencilWrite;c.setTest(At),At&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),H(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function R(N){N!==Rd?(Mt(i.CULL_FACE),N!==X&&(N===Zl?i.cullFace(i.BACK):N===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),X=N}function S(N){N!==w&&(B&&i.lineWidth(N),w=N)}function H(N,lt,ct){N?(Mt(i.POLYGON_OFFSET_FILL),(U!==lt||I!==ct)&&(i.polygonOffset(lt,ct),U=lt,I=ct)):gt(i.POLYGON_OFFSET_FILL)}function it(N){N?Mt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function nt(N){N===void 0&&(N=i.TEXTURE0+k-1),K!==N&&(i.activeTexture(N),K=N)}function st(N,lt,ct){ct===void 0&&(K===null?ct=i.TEXTURE0+k-1:ct=K);let At=ot[ct];At===void 0&&(At={type:void 0,texture:void 0},ot[ct]=At),(At.type!==N||At.texture!==lt)&&(K!==ct&&(i.activeTexture(ct),K=ct),i.bindTexture(N,lt||_t[N]),At.type=N,At.texture=lt)}function xt(){const N=ot[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function $t(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function fe(N,lt){let ct=u.get(lt);ct===void 0&&(ct=new WeakMap,u.set(lt,ct));let At=ct.get(N);At===void 0&&(At=i.getUniformBlockIndex(lt,N.name),ct.set(N,At))}function zt(N,lt){const At=u.get(lt).get(N);h.get(lt)!==At&&(i.uniformBlockBinding(lt,At,N.__bindingPointIndex),h.set(lt,At))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},K=null,ot={},p={},m=new WeakMap,_=[],g=null,d=!1,x=null,v=null,b=null,A=null,C=null,T=null,L=null,y=new Ft(0,0,0),M=0,F=!1,P=null,X=null,w=null,U=null,I=null,Q.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Mt,disable:gt,bindFramebuffer:Lt,drawBuffers:z,useProgram:Qt,setBlending:vt,setMaterial:oe,setFlipSided:Ot,setCullFace:R,setLineWidth:S,setPolygonOffset:H,setScissorTest:it,activeTexture:nt,bindTexture:st,unbindTexture:xt,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:St,texImage3D:pt,updateUBOMapping:fe,uniformBlockBinding:zt,texStorage2D:Ht,texStorage3D:Ct,texSubImage2D:Tt,texSubImage3D:Bt,compressedTexSubImage2D:et,compressedTexSubImage3D:Yt,scissor:It,viewport:$t,reset:rt}}function kv(i,t,e,n,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):ir("canvas")}function _(R,S,H,it){let nt=1;if((R.width>it||R.height>it)&&(nt=it/Math.max(R.width,R.height)),nt<1||S===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const st=S?fa:Math.floor,xt=st(nt*R.width),ht=st(nt*R.height);u===void 0&&(u=m(xt,ht));const dt=H?m(xt,ht):u;return dt.width=xt,dt.height=ht,dt.getContext("2d").drawImage(R,0,0,xt,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+xt+"x"+ht+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function g(R){return $o(R.width)&&$o(R.height)}function d(R){return o?!1:R.wrapS!==gn||R.wrapT!==gn||R.minFilter!==Re&&R.minFilter!==Ke}function x(R,S){return R.generateMipmaps&&S&&R.minFilter!==Re&&R.minFilter!==Ke}function v(R){i.generateMipmap(R)}function b(R,S,H,it,nt=!1){if(o===!1)return S;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=S;if(S===i.RED&&(H===i.FLOAT&&(st=i.R32F),H===i.HALF_FLOAT&&(st=i.R16F),H===i.UNSIGNED_BYTE&&(st=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(st=i.R8UI),H===i.UNSIGNED_SHORT&&(st=i.R16UI),H===i.UNSIGNED_INT&&(st=i.R32UI),H===i.BYTE&&(st=i.R8I),H===i.SHORT&&(st=i.R16I),H===i.INT&&(st=i.R32I)),S===i.RG&&(H===i.FLOAT&&(st=i.RG32F),H===i.HALF_FLOAT&&(st=i.RG16F),H===i.UNSIGNED_BYTE&&(st=i.RG8)),S===i.RGBA){const xt=nt?la:Jt.getTransfer(it);H===i.FLOAT&&(st=i.RGBA32F),H===i.HALF_FLOAT&&(st=i.RGBA16F),H===i.UNSIGNED_BYTE&&(st=xt===re?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function A(R,S,H){return x(R,H)===!0||R.isFramebufferTexture&&R.minFilter!==Re&&R.minFilter!==Ke?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){return R===Re||R===sc||R===za?i.NEAREST:i.LINEAR}function T(R){const S=R.target;S.removeEventListener("dispose",T),y(S),S.isVideoTexture&&h.delete(S)}function L(R){const S=R.target;S.removeEventListener("dispose",L),F(S)}function y(R){const S=n.get(R);if(S.__webglInit===void 0)return;const H=R.source,it=f.get(H);if(it){const nt=it[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(R),Object.keys(it).length===0&&f.delete(H)}n.remove(R)}function M(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const H=R.source,it=f.get(H);delete it[S.__cacheKey],a.memory.textures--}function F(R){const S=R.texture,H=n.get(R),it=n.get(S);if(it.__webglTexture!==void 0&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(H.__webglFramebuffer[nt]))for(let st=0;st<H.__webglFramebuffer[nt].length;st++)i.deleteFramebuffer(H.__webglFramebuffer[nt][st]);else i.deleteFramebuffer(H.__webglFramebuffer[nt]);H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer[nt])}else{if(Array.isArray(H.__webglFramebuffer))for(let nt=0;nt<H.__webglFramebuffer.length;nt++)i.deleteFramebuffer(H.__webglFramebuffer[nt]);else i.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&i.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&i.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let nt=0;nt<H.__webglColorRenderbuffer.length;nt++)H.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(H.__webglColorRenderbuffer[nt]);H.__webglDepthRenderbuffer&&i.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let nt=0,st=S.length;nt<st;nt++){const xt=n.get(S[nt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(S[nt])}n.remove(S),n.remove(R)}let P=0;function X(){P=0}function w(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function U(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function I(R,S){const H=n.get(R);if(R.isVideoTexture&&oe(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,R,S);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function k(R,S){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Q(H,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function B(R,S){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Q(H,R,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function G(R,S){const H=n.get(R);if(R.version>0&&H.__version!==R.version){J(H,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const j={[ra]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},K={[Re]:i.NEAREST,[sc]:i.NEAREST_MIPMAP_NEAREST,[za]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[op]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},ot={[yp]:i.NEVER,[Tp]:i.ALWAYS,[Mp]:i.LESS,[Pu]:i.LEQUAL,[Sp]:i.EQUAL,[wp]:i.GEQUAL,[bp]:i.GREATER,[Ep]:i.NOTEQUAL};function $(R,S,H){if(H?(i.texParameteri(R,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,j[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,K[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,K[S.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==gn||S.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,C(S.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,C(S.minFilter)),S.minFilter!==Re&&S.minFilter!==Ke&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const it=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Re||S.minFilter!==za&&S.minFilter!==er||S.type===Bn&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===nr&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(i.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function Z(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));const it=S.source;let nt=f.get(it);nt===void 0&&(nt={},f.set(it,nt));const st=U(S);if(st!==R.__cacheKey){nt[st]===void 0&&(nt[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[st].usedTimes++;const xt=nt[R.__cacheKey];xt!==void 0&&(nt[R.__cacheKey].usedTimes--,xt.usedTimes===0&&M(S)),R.__cacheKey=st,R.__webglTexture=nt[st].texture}return H}function Q(R,S,H){let it=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(it=i.TEXTURE_3D);const nt=Z(R,S),st=S.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+H);const xt=n.get(st);if(st.version!==xt.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);const ht=Jt.getPrimaries(Jt.workingColorSpace),dt=S.colorSpace===Je?null:Jt.getPrimaries(S.colorSpace),Tt=S.colorSpace===Je||ht===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Bt=d(S)&&g(S.image)===!1;let et=_(S.image,Bt,!1,s.maxTextureSize);et=Ot(S,et);const Yt=g(et)||o,Ht=r.convert(S.format,S.colorSpace);let Ct=r.convert(S.type),St=b(S.internalFormat,Ht,Ct,S.colorSpace,S.isVideoTexture);$(it,S,Yt);let pt;const It=S.mipmaps,$t=o&&S.isVideoTexture!==!0&&St!==Ru,fe=xt.__version===void 0||nt===!0,zt=A(S,et,Yt);if(S.isDepthTexture)St=i.DEPTH_COMPONENT,o?S.type===Bn?St=i.DEPTH_COMPONENT32F:S.type===Jn?St=i.DEPTH_COMPONENT24:S.type===Ei?St=i.DEPTH24_STENCIL8:St=i.DEPTH_COMPONENT16:S.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===wi&&St===i.DEPTH_COMPONENT&&S.type!==pl&&S.type!==Jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Jn,Ct=r.convert(S.type)),S.format===xs&&St===i.DEPTH_COMPONENT&&(St=i.DEPTH_STENCIL,S.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Ei,Ct=r.convert(S.type))),fe&&($t?e.texStorage2D(i.TEXTURE_2D,1,St,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,St,et.width,et.height,0,Ht,Ct,null));else if(S.isDataTexture)if(It.length>0&&Yt){$t&&fe&&e.texStorage2D(i.TEXTURE_2D,zt,St,It[0].width,It[0].height);for(let rt=0,N=It.length;rt<N;rt++)pt=It[rt],$t?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,Ht,Ct,pt.data):e.texImage2D(i.TEXTURE_2D,rt,St,pt.width,pt.height,0,Ht,Ct,pt.data);S.generateMipmaps=!1}else $t?(fe&&e.texStorage2D(i.TEXTURE_2D,zt,St,et.width,et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,Ht,Ct,et.data)):e.texImage2D(i.TEXTURE_2D,0,St,et.width,et.height,0,Ht,Ct,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$t&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,St,It[0].width,It[0].height,et.depth);for(let rt=0,N=It.length;rt<N;rt++)pt=It[rt],S.format!==an?Ht!==null?$t?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,et.depth,Ht,pt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,St,pt.width,pt.height,et.depth,0,pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,et.depth,Ht,Ct,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,St,pt.width,pt.height,et.depth,0,Ht,Ct,pt.data)}else{$t&&fe&&e.texStorage2D(i.TEXTURE_2D,zt,St,It[0].width,It[0].height);for(let rt=0,N=It.length;rt<N;rt++)pt=It[rt],S.format!==an?Ht!==null?$t?e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,Ht,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,St,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,Ht,Ct,pt.data):e.texImage2D(i.TEXTURE_2D,rt,St,pt.width,pt.height,0,Ht,Ct,pt.data)}else if(S.isDataArrayTexture)$t?(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,St,et.width,et.height,et.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Ht,Ct,et.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,et.width,et.height,et.depth,0,Ht,Ct,et.data);else if(S.isData3DTexture)$t?(fe&&e.texStorage3D(i.TEXTURE_3D,zt,St,et.width,et.height,et.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Ht,Ct,et.data)):e.texImage3D(i.TEXTURE_3D,0,St,et.width,et.height,et.depth,0,Ht,Ct,et.data);else if(S.isFramebufferTexture){if(fe)if($t)e.texStorage2D(i.TEXTURE_2D,zt,St,et.width,et.height);else{let rt=et.width,N=et.height;for(let lt=0;lt<zt;lt++)e.texImage2D(i.TEXTURE_2D,lt,St,rt,N,0,Ht,Ct,null),rt>>=1,N>>=1}}else if(It.length>0&&Yt){$t&&fe&&e.texStorage2D(i.TEXTURE_2D,zt,St,It[0].width,It[0].height);for(let rt=0,N=It.length;rt<N;rt++)pt=It[rt],$t?e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Ht,Ct,pt):e.texImage2D(i.TEXTURE_2D,rt,St,Ht,Ct,pt);S.generateMipmaps=!1}else $t?(fe&&e.texStorage2D(i.TEXTURE_2D,zt,St,et.width,et.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,Ct,et)):e.texImage2D(i.TEXTURE_2D,0,St,Ht,Ct,et);x(S,Yt)&&v(it),xt.__version=st.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function J(R,S,H){if(S.image.length!==6)return;const it=Z(R,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const st=n.get(nt);if(nt.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+H);const xt=Jt.getPrimaries(Jt.workingColorSpace),ht=S.colorSpace===Je?null:Jt.getPrimaries(S.colorSpace),dt=S.colorSpace===Je||xt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,et=[];for(let rt=0;rt<6;rt++)!Tt&&!Bt?et[rt]=_(S.image[rt],!1,!0,s.maxCubemapSize):et[rt]=Bt?S.image[rt].image:S.image[rt],et[rt]=Ot(S,et[rt]);const Yt=et[0],Ht=g(Yt)||o,Ct=r.convert(S.format,S.colorSpace),St=r.convert(S.type),pt=b(S.internalFormat,Ct,St,S.colorSpace),It=o&&S.isVideoTexture!==!0,$t=st.__version===void 0||it===!0;let fe=A(S,Yt,Ht);$(i.TEXTURE_CUBE_MAP,S,Ht);let zt;if(Tt){It&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,pt,Yt.width,Yt.height);for(let rt=0;rt<6;rt++){zt=et[rt].mipmaps;for(let N=0;N<zt.length;N++){const lt=zt[N];S.format!==an?Ct!==null?It?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N,0,0,lt.width,lt.height,Ct,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N,pt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N,0,0,lt.width,lt.height,Ct,St,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N,pt,lt.width,lt.height,0,Ct,St,lt.data)}}}else{zt=S.mipmaps,It&&$t&&(zt.length>0&&fe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,pt,et[0].width,et[0].height));for(let rt=0;rt<6;rt++)if(Bt){It?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,et[rt].width,et[rt].height,Ct,St,et[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,pt,et[rt].width,et[rt].height,0,Ct,St,et[rt].data);for(let N=0;N<zt.length;N++){const ct=zt[N].image[rt].image;It?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N+1,0,0,ct.width,ct.height,Ct,St,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N+1,pt,ct.width,ct.height,0,Ct,St,ct.data)}}else{It?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct,St,et[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,pt,Ct,St,et[rt]);for(let N=0;N<zt.length;N++){const lt=zt[N];It?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N+1,0,0,Ct,St,lt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,N+1,pt,Ct,St,lt.image[rt])}}}x(S,Ht)&&v(i.TEXTURE_CUBE_MAP),st.__version=nt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function tt(R,S,H,it,nt,st){const xt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),dt=b(H.internalFormat,xt,ht,H.colorSpace);if(!n.get(S).__hasExternalTextures){const Bt=Math.max(1,S.width>>st),et=Math.max(1,S.height>>st);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,st,dt,Bt,et,S.depth,0,xt,ht,null):e.texImage2D(nt,st,dt,Bt,et,0,xt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),vt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,nt,n.get(H).__webglTexture,0,bt(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,nt,n.get(H).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(R,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer&&!S.stencilBuffer){let it=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(H||vt(S)){const nt=S.depthTexture;nt&&nt.isDepthTexture&&(nt.type===Bn?it=i.DEPTH_COMPONENT32F:nt.type===Jn&&(it=i.DEPTH_COMPONENT24));const st=bt(S);vt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,it,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,st,it,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(S.depthBuffer&&S.stencilBuffer){const it=bt(S);H&&vt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,S.width,S.height):vt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{const it=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let nt=0;nt<it.length;nt++){const st=it[nt],xt=r.convert(st.format,st.colorSpace),ht=r.convert(st.type),dt=b(st.internalFormat,xt,ht,st.colorSpace),Tt=bt(S);H&&vt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,dt,S.width,S.height):vt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);const it=n.get(S.depthTexture).__webglTexture,nt=bt(S);if(S.depthTexture.format===wi)vt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(S.depthTexture.format===xs)vt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function gt(R){const S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Mt(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[it]),S.__webglDepthbuffer[it]=i.createRenderbuffer(),_t(S.__webglDepthbuffer[it],R,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),_t(S.__webglDepthbuffer,R,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,S,H){const it=n.get(R);S!==void 0&&tt(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&gt(R)}function z(R){const S=R.texture,H=n.get(R),it=n.get(S);R.addEventListener("dispose",L),R.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=S.version,a.memory.textures++);const nt=R.isWebGLCubeRenderTarget===!0,st=R.isWebGLMultipleRenderTargets===!0,xt=g(R)||o;if(nt){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(o&&S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let dt=0;dt<S.mipmaps.length;dt++)H.__webglFramebuffer[ht][dt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(st)if(s.drawBuffers){const ht=R.texture;for(let dt=0,Tt=ht.length;dt<Tt;dt++){const Bt=n.get(ht[dt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&vt(R)===!1){const ht=st?S:[S];H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<ht.length;dt++){const Tt=ht[dt];H.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);const Bt=r.convert(Tt.format,Tt.colorSpace),et=r.convert(Tt.type),Yt=b(Tt.internalFormat,Bt,et,Tt.colorSpace,R.isXRRenderTarget===!0),Ht=bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Yt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),$(i.TEXTURE_CUBE_MAP,S,xt);for(let ht=0;ht<6;ht++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)tt(H.__webglFramebuffer[ht][dt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else tt(H.__webglFramebuffer[ht],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);x(S,xt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){const ht=R.texture;for(let dt=0,Tt=ht.length;dt<Tt;dt++){const Bt=ht[dt],et=n.get(Bt);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),$(i.TEXTURE_2D,Bt,xt),tt(H.__webglFramebuffer,R,Bt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),x(Bt,xt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ht,it.__webglTexture),$(ht,S,xt),o&&S.mipmaps&&S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)tt(H.__webglFramebuffer[dt],R,S,i.COLOR_ATTACHMENT0,ht,dt);else tt(H.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ht,0);x(S,xt)&&v(ht),e.unbindTexture()}R.depthBuffer&&gt(R)}function Qt(R){const S=g(R)||o,H=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let it=0,nt=H.length;it<nt;it++){const st=H[it];if(x(st,S)){const xt=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ht=n.get(st).__webglTexture;e.bindTexture(xt,ht),v(xt),e.unbindTexture()}}}function mt(R){if(o&&R.samples>0&&vt(R)===!1){const S=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],H=R.width,it=R.height;let nt=i.COLOR_BUFFER_BIT;const st=[],xt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(R),dt=R.isWebGLMultipleRenderTargets===!0;if(dt)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){st.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&st.push(xt);const Bt=ht.__ignoreDepthValues!==void 0?ht.__ignoreDepthValues:!1;if(Bt===!1&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),dt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Tt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xt])),dt){const et=n.get(S[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,H,it,0,0,H,it,nt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Tt]);const Bt=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}}function bt(R){return Math.min(s.maxSamples,R.samples)}function vt(R){const S=n.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function oe(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Ot(R,S){const H=R.colorSpace,it=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===qo||H!==Vn&&H!==Je&&(Jt.getTransfer(H)===re?o===!1?t.has("EXT_sRGB")===!0&&it===an?(R.format=qo,R.minFilter=Ke,R.generateMipmaps=!1):S=Iu.sRGBToLinear(S):(it!==an||nt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}this.allocateTextureUnit=w,this.resetTextureUnits=X,this.setTexture2D=I,this.setTexture2DArray=k,this.setTexture3D=B,this.setTextureCube=G,this.rebindTextures=Lt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=vt}function zv(i,t,e){const n=e.isWebGL2;function s(r,a=Je){let o;const l=Jt.getTransfer(a);if(r===ei)return i.UNSIGNED_BYTE;if(r===bu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Eu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===lp)return i.BYTE;if(r===cp)return i.SHORT;if(r===pl)return i.UNSIGNED_SHORT;if(r===Su)return i.INT;if(r===Jn)return i.UNSIGNED_INT;if(r===Bn)return i.FLOAT;if(r===nr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===hp)return i.ALPHA;if(r===an)return i.RGBA;if(r===up)return i.LUMINANCE;if(r===fp)return i.LUMINANCE_ALPHA;if(r===wi)return i.DEPTH_COMPONENT;if(r===xs)return i.DEPTH_STENCIL;if(r===qo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===dp)return i.RED;if(r===wu)return i.RED_INTEGER;if(r===pp)return i.RG;if(r===Tu)return i.RG_INTEGER;if(r===Au)return i.RGBA_INTEGER;if(r===Ga||r===Va||r===Ha||r===Wa)if(l===re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ga)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ga)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Va)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ha)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rc||r===ac||r===oc||r===lc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===rc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ac)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===oc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===lc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ru)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===cc||r===hc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===cc)return l===re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===hc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===uc||r===fc||r===dc||r===pc||r===mc||r===gc||r===_c||r===vc||r===xc||r===yc||r===Mc||r===Sc||r===bc||r===Ec)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===uc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===dc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===mc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===_c)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===vc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bc)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ec)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xa||r===wc||r===Tc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Xa)return l===re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mp||r===Ac||r===Rc||r===Cc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Xa)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Ac)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ei?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class Gv extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class bi extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vv={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),d=this._getHandJoint(c,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Hv extends Es{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,m=null;const _=e.getContextAttributes();let g=null,d=null;const x=[],v=[],b=new ut;let A=null;const C=new Ue;C.layers.enable(1),C.viewport=new Zt;const T=new Ue;T.layers.enable(2),T.viewport=new Zt;const L=[C,T],y=new Gv;y.layers.enable(1),y.layers.enable(2);let M=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=x[$];return Z===void 0&&(Z=new go,x[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=x[$];return Z===void 0&&(Z=new go,x[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=x[$];return Z===void 0&&(Z=new go,x[$]=Z),Z.getHandSpace()};function P($){const Z=v.indexOf($.inputSource);if(Z===-1)return;const Q=x[Z];Q!==void 0&&(Q.update($.inputSource,$.frame,c||a),Q.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",w);for(let $=0;$<x.length;$++){const Z=v[$];Z!==null&&(v[$]=null,x[$].disconnect(Z))}M=null,F=null,t.setRenderTarget(g),p=null,f=null,u=null,s=null,d=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",X),s.addEventListener("inputsourceschange",w),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Z={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Pi(p.framebufferWidth,p.framebufferHeight,{format:an,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Z=null,Q=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?xs:wi,Q=_.stencil?Ei:Jn);const tt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Pi(f.textureWidth,f.textureHeight,{format:an,type:ei,depthTexture:new Wu(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});const _t=t.properties.get(d);_t.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function w($){for(let Z=0;Z<$.removed.length;Z++){const Q=$.removed[Z],J=v.indexOf(Q);J>=0&&(v[J]=null,x[J].disconnect(Q))}for(let Z=0;Z<$.added.length;Z++){const Q=$.added[Z];let J=v.indexOf(Q);if(J===-1){for(let _t=0;_t<x.length;_t++)if(_t>=v.length){v.push(Q),J=_t;break}else if(v[_t]===null){v[_t]=Q,J=_t;break}if(J===-1)break}const tt=x[J];tt&&tt.connect(Q)}}const U=new D,I=new D;function k($,Z,Q){U.setFromMatrixPosition(Z.matrixWorld),I.setFromMatrixPosition(Q.matrixWorld);const J=U.distanceTo(I),tt=Z.projectionMatrix.elements,_t=Q.projectionMatrix.elements,Mt=tt[14]/(tt[10]-1),gt=tt[14]/(tt[10]+1),Lt=(tt[9]+1)/tt[5],z=(tt[9]-1)/tt[5],Qt=(tt[8]-1)/tt[0],mt=(_t[8]+1)/_t[0],bt=Mt*Qt,vt=Mt*mt,oe=J/(-Qt+mt),Ot=oe*-Qt;Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ot),$.translateZ(oe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();const R=Mt+oe,S=gt+oe,H=bt-Ot,it=vt+(J-Ot),nt=Lt*gt/S*R,st=z*gt/S*R;$.projectionMatrix.makePerspective(H,it,nt,st,R,S),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function B($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;y.near=T.near=C.near=$.near,y.far=T.far=C.far=$.far,(M!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,F=y.far);const Z=$.parent,Q=y.cameras;B(y,Z);for(let J=0;J<Q.length;J++)B(Q[J],Z);Q.length===2?k(y,C,T):y.projectionMatrix.copy(C.projectionMatrix),G($,y,Z)};function G($,Z,Q){Q===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(Q.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ys*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)};let j=null;function K($,Z){if(h=Z.getViewerPose(c||a),m=Z,h!==null){const Q=h.views;p!==null&&(t.setRenderTargetFramebuffer(d,p.framebuffer),t.setRenderTarget(d));let J=!1;Q.length!==y.cameras.length&&(y.cameras.length=0,J=!0);for(let tt=0;tt<Q.length;tt++){const _t=Q[tt];let Mt=null;if(p!==null)Mt=p.getViewport(_t);else{const Lt=u.getViewSubImage(f,_t);Mt=Lt.viewport,tt===0&&(t.setRenderTargetTextures(d,Lt.colorTexture,f.ignoreDepthValues?void 0:Lt.depthStencilTexture),t.setRenderTarget(d))}let gt=L[tt];gt===void 0&&(gt=new Ue,gt.layers.enable(tt),gt.viewport=new Zt,L[tt]=gt),gt.matrix.fromArray(_t.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(_t.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),tt===0&&(y.matrix.copy(gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),J===!0&&y.cameras.push(gt)}}for(let Q=0;Q<x.length;Q++){const J=v[Q],tt=x[Q];J!==null&&tt!==void 0&&tt.update(J,Z,c||a)}j&&j($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}const ot=new Vu;ot.setAnimationLoop(K),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}}function Wv(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,ku(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,b)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),_(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,x,v):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===We&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===We&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const x=t.get(d).envMap;if(x&&(g.envMap.value=x,g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;const v=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*v,e(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,x,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=v*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,v){const b=v.program;n.uniformBlockBinding(x,b)}function c(x,v){let b=s[x.id];b===void 0&&(m(x),b=h(x),s[x.id]=b,x.addEventListener("dispose",g));const A=v.program;n.updateUBOMapping(x,A);const C=t.render.frame;r[x.id]!==C&&(f(x),r[x.id]=C)}function h(x){const v=u();x.__bindingPointIndex=v;const b=i.createBuffer(),A=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=s[x.id],b=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,T=b.length;C<T;C++){const L=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,M=L.length;y<M;y++){const F=L[y];if(p(F,C,y,A)===!0){const P=F.__offset,X=Array.isArray(F.value)?F.value:[F.value];let w=0;for(let U=0;U<X.length;U++){const I=X[U],k=_(I);typeof I=="number"||typeof I=="boolean"?(F.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,P+w,F.__data)):I.isMatrix3?(F.__data[0]=I.elements[0],F.__data[1]=I.elements[1],F.__data[2]=I.elements[2],F.__data[3]=0,F.__data[4]=I.elements[3],F.__data[5]=I.elements[4],F.__data[6]=I.elements[5],F.__data[7]=0,F.__data[8]=I.elements[6],F.__data[9]=I.elements[7],F.__data[10]=I.elements[8],F.__data[11]=0):(I.toArray(F.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,v,b,A){const C=x.value,T=v+"_"+b;if(A[T]===void 0)return typeof C=="number"||typeof C=="boolean"?A[T]=C:A[T]=C.clone(),!0;{const L=A[T];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return A[T]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function m(x){const v=x.uniforms;let b=0;const A=16;for(let T=0,L=v.length;T<L;T++){const y=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,F=y.length;M<F;M++){const P=y[M],X=Array.isArray(P.value)?P.value:[P.value];for(let w=0,U=X.length;w<U;w++){const I=X[w],k=_(I),B=b%A;B!==0&&A-B<k.boundary&&(b+=A-B),P.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=k.storage}}}const C=b%A;return C>0&&(b+=A-C),x.__size=b,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){const v=x.target;v.removeEventListener("dispose",g);const b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Ku{constructor(t={}){const{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;const p=new Uint32Array(4),m=new Int32Array(4);let _=null,g=null;const d=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this._useLegacyLights=!1,this.toneMapping=ti,this.toneMappingExposure=1;const v=this;let b=!1,A=0,C=0,T=null,L=-1,y=null;const M=new Zt,F=new Zt;let P=null;const X=new Ft(0);let w=0,U=e.width,I=e.height,k=1,B=null,G=null;const j=new Zt(0,0,U,I),K=new Zt(0,0,U,I);let ot=!1;const $=new vl;let Z=!1,Q=!1,J=null;const tt=new Wt,_t=new ut,Mt=new D,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Lt(){return T===null?k:1}let z=n;function Qt(E,O){for(let W=0;W<E.length;W++){const q=E[W],V=e.getContext(q,O);if(V!==null)return V}return null}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",lt,!1),z===null){const O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),z=Qt(O,E),z===null)throw Qt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let mt,bt,vt,oe,Ot,R,S,H,it,nt,st,xt,ht,dt,Tt,Bt,et,Yt,Ht,Ct,St,pt,It,$t;function fe(){mt=new e_(z),bt=new jg(z,mt,t),mt.init(bt),pt=new zv(z,mt,bt),vt=new Bv(z,mt,bt),oe=new s_(z),Ot=new Ev,R=new kv(z,mt,vt,Ot,bt,pt,oe),S=new Jg(v),H=new t_(v),it=new fm(z,bt),It=new $g(z,mt,it,bt),nt=new n_(z,it,oe,It),st=new l_(z,nt,it,oe),Ht=new o_(z,bt,R),Bt=new Kg(Ot),xt=new bv(v,S,H,mt,bt,It,Bt),ht=new Wv(v,Ot),dt=new Tv,Tt=new Dv(mt,bt),Yt=new qg(v,S,H,vt,st,f,l),et=new Ov(v,st,bt),$t=new Xv(z,oe,bt,vt),Ct=new Yg(z,mt,oe,bt),St=new i_(z,mt,oe,bt),oe.programs=xt.programs,v.capabilities=bt,v.extensions=mt,v.properties=Ot,v.renderLists=dt,v.shadowMap=et,v.state=vt,v.info=oe}fe();const zt=new Hv(v,z);this.xr=zt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(U,I,!1))},this.getSize=function(E){return E.set(U,I)},this.setSize=function(E,O,W=!0){if(zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,I=O,e.width=Math.floor(E*k),e.height=Math.floor(O*k),W===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(U*k,I*k).floor()},this.setDrawingBufferSize=function(E,O,W){U=E,I=O,k=W,e.width=Math.floor(E*W),e.height=Math.floor(O*W),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(M)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,O,W,q){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,O,W,q),vt.viewport(M.copy(j).multiplyScalar(k).floor())},this.getScissor=function(E){return E.copy(K)},this.setScissor=function(E,O,W,q){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,O,W,q),vt.scissor(F.copy(K).multiplyScalar(k).floor())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){vt.setScissorTest(ot=E)},this.setOpaqueSort=function(E){B=E},this.setTransparentSort=function(E){G=E},this.getClearColor=function(E){return E.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(E=!0,O=!0,W=!0){let q=0;if(E){let V=!1;if(T!==null){const ft=T.texture.format;V=ft===Au||ft===Tu||ft===wu}if(V){const ft=T.texture.type,yt=ft===ei||ft===Jn||ft===pl||ft===Ei||ft===bu||ft===Eu,wt=Yt.getClearColor(),Rt=Yt.getClearAlpha(),kt=wt.r,Pt=wt.g,Dt=wt.b;yt?(p[0]=kt,p[1]=Pt,p[2]=Dt,p[3]=Rt,z.clearBufferuiv(z.COLOR,0,p)):(m[0]=kt,m[1]=Pt,m[2]=Dt,m[3]=Rt,z.clearBufferiv(z.COLOR,0,m))}else q|=z.COLOR_BUFFER_BIT}O&&(q|=z.DEPTH_BUFFER_BIT),W&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),dt.dispose(),Tt.dispose(),Ot.dispose(),S.dispose(),H.dispose(),st.dispose(),It.dispose(),$t.dispose(),xt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",Oe),zt.removeEventListener("sessionend",ne),J&&(J.dispose(),J=null),Be.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=oe.autoReset,O=et.enabled,W=et.autoUpdate,q=et.needsUpdate,V=et.type;fe(),oe.autoReset=E,et.enabled=O,et.autoUpdate=W,et.needsUpdate=q,et.type=V}function lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){const O=E.target;O.removeEventListener("dispose",ct),At(O)}function At(E){Et(E),Ot.remove(E)}function Et(E){const O=Ot.get(E).programs;O!==void 0&&(O.forEach(function(W){xt.releaseProgram(W)}),E.isShaderMaterial&&xt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,W,q,V,ft){O===null&&(O=gt);const yt=V.isMesh&&V.matrixWorld.determinant()<0,wt=yd(E,O,W,q,V);vt.setMaterial(q,yt);let Rt=W.index,kt=1;if(q.wireframe===!0){if(Rt=nt.getWireframeAttribute(W),Rt===void 0)return;kt=2}const Pt=W.drawRange,Dt=W.attributes.position;let pe=Pt.start*kt,Xe=(Pt.start+Pt.count)*kt;ft!==null&&(pe=Math.max(pe,ft.start*kt),Xe=Math.min(Xe,(ft.start+ft.count)*kt)),Rt!==null?(pe=Math.max(pe,0),Xe=Math.min(Xe,Rt.count)):Dt!=null&&(pe=Math.max(pe,0),Xe=Math.min(Xe,Dt.count));const Se=Xe-pe;if(Se<0||Se===1/0)return;It.setup(V,q,wt,W,Rt);let An,le=Ct;if(Rt!==null&&(An=it.get(Rt),le=St,le.setIndex(An)),V.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*Lt()),le.setMode(z.LINES)):le.setMode(z.TRIANGLES);else if(V.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),vt.setLineWidth(Gt*Lt()),V.isLineSegments?le.setMode(z.LINES):V.isLineLoop?le.setMode(z.LINE_LOOP):le.setMode(z.LINE_STRIP)}else V.isPoints?le.setMode(z.POINTS):V.isSprite&&le.setMode(z.TRIANGLES);if(V.isBatchedMesh)le.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)le.renderInstances(pe,Se,V.count);else if(W.isInstancedBufferGeometry){const Gt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fa=Math.min(W.instanceCount,Gt);le.renderInstances(pe,Se,Fa)}else le.render(pe,Se)};function te(E,O,W){E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,gr(E,O,W),E.side=si,E.needsUpdate=!0,gr(E,O,W),E.side=Ie):gr(E,O,W)}this.compile=function(E,O,W=null){W===null&&(W=E),g=Tt.get(W),g.init(),x.push(g),W.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),E!==W&&E.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights(v._useLegacyLights);const q=new Set;return E.traverse(function(V){const ft=V.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){const wt=ft[yt];te(wt,W,V),q.add(wt)}else te(ft,W,V),q.add(ft)}),x.pop(),g=null,q},this.compileAsync=function(E,O,W=null){const q=this.compile(E,O,W);return new Promise(V=>{function ft(){if(q.forEach(function(yt){Ot.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){V(E);return}setTimeout(ft,10)}mt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ee=null;function Me(E){ee&&ee(E)}function Oe(){Be.stop()}function ne(){Be.start()}const Be=new Vu;Be.setAnimationLoop(Me),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(E){ee=E,zt.setAnimationLoop(E),E===null?Be.stop():Be.start()},zt.addEventListener("sessionstart",Oe),zt.addEventListener("sessionend",ne),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(O),O=zt.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,T),g=Tt.get(E,x.length),g.init(),x.push(g),tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(tt),Q=this.localClippingEnabled,Z=Bt.init(this.clippingPlanes,Q),_=dt.get(E,d.length),_.init(),d.push(_),vn(E,O,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(B,G),this.info.render.frame++,Z===!0&&Bt.beginShadows();const W=g.state.shadowsArray;if(et.render(W,E,O),Z===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Yt.render(_,E),g.setupLights(v._useLegacyLights),O.isArrayCamera){const q=O.cameras;for(let V=0,ft=q.length;V<ft;V++){const yt=q[V];Xl(_,E,yt,yt.viewport)}}else Xl(_,E,O);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(v,E,O),It.resetDefaultState(),L=-1,y=null,x.pop(),x.length>0?g=x[x.length-1]:g=null,d.pop(),d.length>0?_=d[d.length-1]:_=null};function vn(E,O,W,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){q&&Mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);const yt=st.update(E),wt=E.material;wt.visible&&_.push(E,yt,wt,W,Mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const yt=st.update(E),wt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Mt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Mt.copy(yt.boundingSphere.center)),Mt.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(wt)){const Rt=yt.groups;for(let kt=0,Pt=Rt.length;kt<Pt;kt++){const Dt=Rt[kt],pe=wt[Dt.materialIndex];pe&&pe.visible&&_.push(E,yt,pe,W,Mt.z,Dt)}}else wt.visible&&_.push(E,yt,wt,W,Mt.z,null)}}const ft=E.children;for(let yt=0,wt=ft.length;yt<wt;yt++)vn(ft[yt],O,W,q)}function Xl(E,O,W,q){const V=E.opaque,ft=E.transmissive,yt=E.transparent;g.setupLightsView(W),Z===!0&&Bt.setGlobalState(v.clippingPlanes,W),ft.length>0&&xd(V,ft,O,W),q&&vt.viewport(M.copy(q)),V.length>0&&mr(V,O,W),ft.length>0&&mr(ft,O,W),yt.length>0&&mr(yt,O,W),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function xd(E,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;const ft=bt.isWebGL2;J===null&&(J=new Pi(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")?nr:ei,minFilter:er,samples:ft?4:0})),v.getDrawingBufferSize(_t),ft?J.setSize(_t.x,_t.y):J.setSize(fa(_t.x),fa(_t.y));const yt=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(X),w=v.getClearAlpha(),w<1&&v.setClearColor(16777215,.5),v.clear();const wt=v.toneMapping;v.toneMapping=ti,mr(E,W,q),R.updateMultisampleRenderTarget(J),R.updateRenderTargetMipmap(J);let Rt=!1;for(let kt=0,Pt=O.length;kt<Pt;kt++){const Dt=O[kt],pe=Dt.object,Xe=Dt.geometry,Se=Dt.material,An=Dt.group;if(Se.side===Ie&&pe.layers.test(q.layers)){const le=Se.side;Se.side=We,Se.needsUpdate=!0,ql(pe,W,q,Xe,Se,An),Se.side=le,Se.needsUpdate=!0,Rt=!0}}Rt===!0&&(R.updateMultisampleRenderTarget(J),R.updateRenderTargetMipmap(J)),v.setRenderTarget(yt),v.setClearColor(X,w),v.toneMapping=wt}function mr(E,O,W){const q=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ft=E.length;V<ft;V++){const yt=E[V],wt=yt.object,Rt=yt.geometry,kt=q===null?yt.material:q,Pt=yt.group;wt.layers.test(W.layers)&&ql(wt,O,W,Rt,kt,Pt)}}function ql(E,O,W,q,V,ft){E.onBeforeRender(v,O,W,q,V,ft),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(v,O,W,q,E,ft),V.transparent===!0&&V.side===Ie&&V.forceSinglePass===!1?(V.side=We,V.needsUpdate=!0,v.renderBufferDirect(W,O,q,V,E,ft),V.side=si,V.needsUpdate=!0,v.renderBufferDirect(W,O,q,V,E,ft),V.side=Ie):v.renderBufferDirect(W,O,q,V,E,ft),E.onAfterRender(v,O,W,q,V,ft)}function gr(E,O,W){O.isScene!==!0&&(O=gt);const q=Ot.get(E),V=g.state.lights,ft=g.state.shadowsArray,yt=V.state.version,wt=xt.getParameters(E,V.state,ft,O,W),Rt=xt.getProgramCacheKey(wt);let kt=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||q.environment),kt===void 0&&(E.addEventListener("dispose",ct),kt=new Map,q.programs=kt);let Pt=kt.get(Rt);if(Pt!==void 0){if(q.currentProgram===Pt&&q.lightsStateVersion===yt)return Yl(E,wt),Pt}else wt.uniforms=xt.getUniforms(E),E.onBuild(W,wt,v),E.onBeforeCompile(wt,v),Pt=xt.acquireProgram(wt,Rt),kt.set(Rt,Pt),q.uniforms=wt.uniforms;const Dt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=Bt.uniform),Yl(E,wt),q.needsLights=Sd(E),q.lightsStateVersion=yt,q.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.lightProbe.value=V.state.probe,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.directionalShadowMap.value=V.state.directionalShadowMap,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotShadowMap.value=V.state.spotShadowMap,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMap.value=V.state.pointShadowMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Pt,q.uniformsList=null,Pt}function $l(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=ea.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Yl(E,O){const W=Ot.get(E);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function yd(E,O,W,q,V){O.isScene!==!0&&(O=gt),R.resetTextureUnits();const ft=O.fog,yt=q.isMeshStandardMaterial?O.environment:null,wt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Vn,Rt=(q.isMeshStandardMaterial?H:S).get(q.envMap||yt),kt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Pt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!W.morphAttributes.position,pe=!!W.morphAttributes.normal,Xe=!!W.morphAttributes.color;let Se=ti;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Se=v.toneMapping);const An=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=An!==void 0?An.length:0,Gt=Ot.get(q),Fa=g.state.lights;if(Z===!0&&(Q===!0||E!==y)){const Ze=E===y&&q.id===L;Bt.setState(q,E,Ze)}let de=!1;q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Fa.state.version||Gt.outputColorSpace!==wt||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||Gt.envMap!==Rt||q.fog===!0&&Gt.fog!==ft||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Bt.numPlanes||Gt.numIntersection!==Bt.numIntersection)||Gt.vertexAlphas!==kt||Gt.vertexTangents!==Pt||Gt.morphTargets!==Dt||Gt.morphNormals!==pe||Gt.morphColors!==Xe||Gt.toneMapping!==Se||bt.isWebGL2===!0&&Gt.morphTargetsCount!==le)&&(de=!0):(de=!0,Gt.__version=q.version);let li=Gt.currentProgram;de===!0&&(li=gr(q,O,V));let jl=!1,Ls=!1,Oa=!1;const Ce=li.getUniforms(),ci=Gt.uniforms;if(vt.useProgram(li.program)&&(jl=!0,Ls=!0,Oa=!0),q.id!==L&&(L=q.id,Ls=!0),jl||y!==E){Ce.setValue(z,"projectionMatrix",E.projectionMatrix),Ce.setValue(z,"viewMatrix",E.matrixWorldInverse);const Ze=Ce.map.cameraPosition;Ze!==void 0&&Ze.setValue(z,Mt.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&Ce.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ls=!0,Oa=!0)}if(V.isSkinnedMesh){Ce.setOptional(z,V,"bindMatrix"),Ce.setOptional(z,V,"bindMatrixInverse");const Ze=V.skeleton;Ze&&(bt.floatVertexTextures?(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ce.setValue(z,"boneTexture",Ze.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(Ce.setOptional(z,V,"batchingTexture"),Ce.setValue(z,"batchingTexture",V._matricesTexture,R));const Ba=W.morphAttributes;if((Ba.position!==void 0||Ba.normal!==void 0||Ba.color!==void 0&&bt.isWebGL2===!0)&&Ht.update(V,W,li),(Ls||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,Ce.setValue(z,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ci.envMap.value=Rt,ci.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Ls&&(Ce.setValue(z,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&Md(ci,Oa),ft&&q.fog===!0&&ht.refreshFogUniforms(ci,ft),ht.refreshMaterialUniforms(ci,q,k,I,J),ea.upload(z,$l(Gt),ci,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ea.upload(z,$l(Gt),ci,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(z,"center",V.center),Ce.setValue(z,"modelViewMatrix",V.modelViewMatrix),Ce.setValue(z,"normalMatrix",V.normalMatrix),Ce.setValue(z,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ze=q.uniformsGroups;for(let ka=0,bd=Ze.length;ka<bd;ka++)if(bt.isWebGL2){const Kl=Ze[ka];$t.update(Kl,li),$t.bind(Kl,li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return li}function Md(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Sd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,O,W){Ot.get(E.texture).__webglTexture=O,Ot.get(E.depthTexture).__webglTexture=W;const q=Ot.get(E);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,O){const W=Ot.get(E);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,W=0){T=E,A=O,C=W;let q=!0,V=null,ft=!1,yt=!1;if(E){const Rt=Ot.get(E);Rt.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(z.FRAMEBUFFER,null),q=!1):Rt.__webglFramebuffer===void 0?R.setupRenderTarget(E):Rt.__hasExternalTextures&&R.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);const kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(yt=!0);const Pt=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pt[O])?V=Pt[O][W]:V=Pt[O],ft=!0):bt.isWebGL2&&E.samples>0&&R.useMultisampledRTT(E)===!1?V=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[W]:V=Pt,M.copy(E.viewport),F.copy(E.scissor),P=E.scissorTest}else M.copy(j).multiplyScalar(k).floor(),F.copy(K).multiplyScalar(k).floor(),P=ot;if(vt.bindFramebuffer(z.FRAMEBUFFER,V)&&bt.drawBuffers&&q&&vt.drawBuffers(E,V),vt.viewport(M),vt.scissor(F),vt.setScissorTest(P),ft){const Rt=Ot.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,Rt.__webglTexture,W)}else if(yt){const Rt=Ot.get(E.texture),kt=O||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rt.__webglTexture,W||0,kt)}L=-1},this.readRenderTargetPixels=function(E,O,W,q,V,ft,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){vt.bindFramebuffer(z.FRAMEBUFFER,wt);try{const Rt=E.texture,kt=Rt.format,Pt=Rt.type;if(kt!==an&&pt.convert(kt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Dt=Pt===nr&&(mt.has("EXT_color_buffer_half_float")||bt.isWebGL2&&mt.has("EXT_color_buffer_float"));if(Pt!==ei&&pt.convert(Pt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Pt===Bn&&(bt.isWebGL2||mt.has("OES_texture_float")||mt.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&W>=0&&W<=E.height-V&&z.readPixels(O,W,q,V,pt.convert(kt),pt.convert(Pt),ft)}finally{const Rt=T!==null?Ot.get(T).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Rt)}}},this.copyFramebufferToTexture=function(E,O,W=0){const q=Math.pow(2,-W),V=Math.floor(O.image.width*q),ft=Math.floor(O.image.height*q);R.setTexture2D(O,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,E.x,E.y,V,ft),vt.unbindTexture()},this.copyTextureToTexture=function(E,O,W,q=0){const V=O.image.width,ft=O.image.height,yt=pt.convert(W.format),wt=pt.convert(W.type);R.setTexture2D(W,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment),O.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,q,E.x,E.y,V,ft,yt,wt,O.image.data):O.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,q,E.x,E.y,O.mipmaps[0].width,O.mipmaps[0].height,yt,O.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,q,E.x,E.y,yt,wt,O.image),q===0&&W.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(E,O,W,q,V=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ft=E.max.x-E.min.x+1,yt=E.max.y-E.min.y+1,wt=E.max.z-E.min.z+1,Rt=pt.convert(q.format),kt=pt.convert(q.type);let Pt;if(q.isData3DTexture)R.setTexture3D(q,0),Pt=z.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)R.setTexture2DArray(q,0),Pt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const Dt=z.getParameter(z.UNPACK_ROW_LENGTH),pe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Xe=z.getParameter(z.UNPACK_SKIP_PIXELS),Se=z.getParameter(z.UNPACK_SKIP_ROWS),An=z.getParameter(z.UNPACK_SKIP_IMAGES),le=W.isCompressedTexture?W.mipmaps[V]:W.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,le.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,le.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,E.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,E.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,E.min.z),W.isDataTexture||W.isData3DTexture?z.texSubImage3D(Pt,V,O.x,O.y,O.z,ft,yt,wt,Rt,kt,le.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Pt,V,O.x,O.y,O.z,ft,yt,wt,Rt,le.data)):z.texSubImage3D(Pt,V,O.x,O.y,O.z,ft,yt,wt,Rt,kt,le),z.pixelStorei(z.UNPACK_ROW_LENGTH,Dt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Se),z.pixelStorei(z.UNPACK_SKIP_IMAGES,An),V===0&&q.generateMipmaps&&z.generateMipmap(Pt),vt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){A=0,C=0,T=null,vt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ml?"display-p3":"srgb",e.unpackColorSpace=Jt.workingColorSpace===ba?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===we?Ti:Cu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ti?we:Vn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class qv extends Ku{}qv.prototype.isWebGL1Renderer=!0;class yl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new yl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ml extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class $v{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new D;class da{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new da(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ju extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ki;const Ns=new D,Ji=new D,Zi=new D,Qi=new ut,Fs=new ut,Zu=new Wt,kr=new D,Os=new D,zr=new D,xh=new ut,_o=new ut,yh=new ut;class Yv extends ue{constructor(t=new Ju){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $v(e,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new da(n,3,0,!1)),Ki.setAttribute("uv",new da(n,2,3,!1))}this.geometry=Ki,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),Zu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Zi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Gr(kr.set(-.5,-.5,0),Zi,a,Ji,s,r),Gr(Os.set(.5,-.5,0),Zi,a,Ji,s,r),Gr(zr.set(.5,.5,0),Zi,a,Ji,s,r),xh.set(0,0),_o.set(1,0),yh.set(1,1);let o=t.ray.intersectTriangle(kr,Os,zr,!1,Ns);if(o===null&&(Gr(Os.set(-.5,.5,0),Zi,a,Ji,s,r),_o.set(0,1),o=t.ray.intersectTriangle(kr,zr,Os,!1,Ns),o===null))return;const l=t.ray.origin.distanceTo(Ns);l<t.near||l>t.far||e.push({distance:l,point:Ns.clone(),uv:sn.getInterpolation(Ns,kr,Os,zr,xh,_o,yh,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Gr(i,t,e,n,s,r){Qi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Fs.x=r*Qi.x-s*Qi.y,Fs.y=s*Qi.x+r*Qi.y):Fs.copy(Qi),i.copy(t),i.x+=Fs.x,i.y+=Fs.y,i.applyMatrix4(Zu)}const Mh=new D,Sh=new Zt,bh=new Zt,jv=new D,Eh=new Wt,Vr=new D,vo=new _n,wh=new Wt,xo=new Ea;class Kv extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ic,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingBox.expandByPoint(Vr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vr),this.boundingSphere.expandByPoint(Vr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(s),t.ray.intersectsSphere(vo)!==!1&&(wh.copy(s).invert(),xo.copy(t.ray).applyMatrix4(wh),!(this.boundingBox!==null&&xo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Zt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Sh.fromBufferAttribute(s.attributes.skinIndex,t),bh.fromBufferAttribute(s.attributes.skinWeight,t),Mh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=bh.getComponent(r);if(a!==0){const o=Sh.getComponent(r);Eh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(jv.copy(Mh).applyMatrix4(Eh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Qu extends ue{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Jv extends Ne{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Re,h=Re,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Th=new Wt,Zv=new Wt;class Sl{constructor(t=[],e=[]){this.uuid=on(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:Zv;Th.multiplyMatrices(o,e[r]),Th.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Sl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Jv(e,t,t,an,Bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Qu),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class Ah extends ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ts=new Wt,Rh=new Wt,Hr=[],Ch=new Wn,Qv=new Wt,Bs=new ie,ks=new _n;class uS extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ah(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Ch.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(Ch)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),ks.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),Rh.multiplyMatrices(n,ts),Bs.matrixWorld=Rh,Bs.raycast(t,Hr);for(let a=0,o=Hr.length;a<o;a++){const l=Hr[a];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ah(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class tx extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lh=new D,Ph=new D,Dh=new Wt,yo=new Ea,Wr=new _n;class tf extends ue{constructor(t=new Fe,e=new tx){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lh.fromBufferAttribute(e,s-1),Ph.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lh.distanceTo(Ph);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;Dh.copy(s).invert(),yo.copy(t.ray).applyMatrix4(Dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new D,h=new D,u=new D,f=new D,p=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){const d=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let v=d,b=x-1;v<b;v+=p){const A=m.getX(v),C=m.getX(v+1);if(c.fromBufferAttribute(g,A),h.fromBufferAttribute(g,C),yo.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const L=t.ray.origin.distanceTo(f);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let v=d,b=x-1;v<b;v+=p){if(c.fromBufferAttribute(g,v),h.fromBufferAttribute(g,v+1),yo.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const C=t.ray.origin.distanceTo(f);C<t.near||C>t.far||e.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Ih=new D,Uh=new D;class fS extends tf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ih.fromBufferAttribute(e,s),Uh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ih.distanceTo(Uh);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dS extends tf{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ex extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nh=new Wt,Ko=new Ea,Xr=new _n,qr=new D;class pS extends ue{constructor(t=new Fe,e=new ex){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Nh.copy(s).invert(),Ko.copy(t.ray).applyMatrix4(Nh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=f,_=p;m<_;m++){const g=c.getX(m);qr.fromBufferAttribute(u,g),Fh(qr,g,l,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,_=p;m<_;m++)qr.fromBufferAttribute(u,m),Fh(qr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fh(i,t,e,n,s,r,a){const o=Ko.distanceSqToPoint(i);if(o<e){const l=new D;Ko.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class ef extends Ne{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new Wt;for(let p=0;p<=t;p++){const m=p/t;s[p]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class bl extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new ut,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nx extends bl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function El(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const $r=new D,Mo=new El,So=new El,bo=new El;class ix extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Mo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,g),So.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,g),bo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Mo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),So.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Mo.calc(l),So.calc(l),bo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Oh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function sx(i,t){const e=1-i;return e*e*t}function rx(i,t){return 2*(1-i)*i*t}function ax(i,t){return i*i*t}function $s(i,t,e,n){return sx(i,t)+rx(i,e)+ax(i,n)}function ox(i,t){const e=1-i;return e*e*e*t}function lx(i,t){const e=1-i;return 3*e*e*i*t}function cx(i,t){return 3*(1-i)*i*i*t}function hx(i,t){return i*i*i*t}function Ys(i,t,e,n,s){return ox(i,t)+lx(i,e)+cx(i,n)+hx(i,s)}class nf extends wn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ux extends wn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y),Ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sf extends wn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fx extends wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rf extends wn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($s(t,s.x,r.x,a.x),$s(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dx extends wn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($s(t,s.x,r.x,a.x),$s(t,s.y,r.y,a.y),$s(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class af extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Oh(o,l.x,c.x,h.x,u.x),Oh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var Bh=Object.freeze({__proto__:null,ArcCurve:nx,CatmullRomCurve3:ix,CubicBezierCurve:nf,CubicBezierCurve3:ux,EllipseCurve:bl,LineCurve:sf,LineCurve3:fx,QuadraticBezierCurve:rf,QuadraticBezierCurve3:dx,SplineCurve:af});class px extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Bh[s.type]().fromJSON(s))}return this}}class kh extends px{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sf(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rf(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new nf(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new af(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new bl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sr extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let m=0;const _=[],g=n/2;let d=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(p,2));function x(){const b=new D,A=new D;let C=0;const T=(e-t)/n;for(let L=0;L<=r;L++){const y=[],M=L/r,F=M*(e-t)+t;for(let P=0;P<=s;P++){const X=P/s,w=X*l+o,U=Math.sin(w),I=Math.cos(w);A.x=F*U,A.y=-M*n+g,A.z=F*I,u.push(A.x,A.y,A.z),b.set(U,T,I).normalize(),f.push(b.x,b.y,b.z),p.push(X,1-M),y.push(m++)}_.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){const M=_[y][L],F=_[y+1][L],P=_[y+1][L+1],X=_[y][L+1];h.push(M,F,X),h.push(F,P,X),C+=6}c.addGroup(d,C,0),d+=C}function v(b){const A=m,C=new ut,T=new D;let L=0;const y=b===!0?t:e,M=b===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*M,0),f.push(0,M,0),p.push(.5,.5),m++;const F=m;for(let P=0;P<=s;P++){const w=P/s*l+o,U=Math.cos(w),I=Math.sin(w);T.x=y*I,T.y=g*M,T.z=y*U,u.push(T.x,T.y,T.z),f.push(0,M,0),C.x=U*.5+.5,C.y=I*.5*M+.5,p.push(C.x,C.y),m++}for(let P=0;P<s;P++){const X=A+P,w=F+P;b===!0?h.push(w,w+1,X):h.push(w+1,w,X),L+=3}c.addGroup(d,L,b===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wl extends sr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new wl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class of extends kh{constructor(t){super(t),this.uuid=on(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new kh().fromJSON(s))}return this}}const mx={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=lf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,p;if(n&&(r=yx(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return rr(r,a,e,o,l,p,0),a}};function lf(i,t,e,n,s){let r,a;if(s===Px(i,t,e,n)>0)for(r=t;r<e;r+=n)a=zh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=zh(r,i[r],i[r+1],a);return a&&Aa(a,a.next)&&(or(a),a=a.next),a}function Ii(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Aa(e,e.next)||he(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?_x(i,n,s,r):gx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),or(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vx(Ii(i),t,e),rr(i,t,e,n,s,r,2)):a===2&&xx(i,t,e,n,s,r):rr(Ii(i),t,e,n,s,r,1);break}}}function gx(i){const t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&os(s,o,r,l,a,c,m.x,m.y)&&he(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _x(i,t,e,n){const s=i.prev,r=i,a=i.next;if(he(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,d=Jo(p,m,t,e,n),x=Jo(_,g,t,e,n);let v=i.prevZ,b=i.nextZ;for(;v&&v.z>=d&&b&&b.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&os(o,h,l,u,c,f,v.x,v.y)&&he(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=p&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&os(o,h,l,u,c,f,b.x,b.y)&&he(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&os(o,h,l,u,c,f,v.x,v.y)&&he(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=x;){if(b.x>=p&&b.x<=_&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&os(o,h,l,u,c,f,b.x,b.y)&&he(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vx(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Aa(s,r)&&cf(s,n,n.next,r)&&ar(s,r)&&ar(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),or(n),or(n.next),n=i=r),n=n.next}while(n!==i);return Ii(n)}function xx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rx(a,o)){let l=hf(a,o);a=Ii(a,a.next),l=Ii(l,l.next),rr(a,t,e,n,s,r,0),rr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yx(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Ax(c));for(s.sort(Mx),r=0;r<s.length;r++)e=Sx(s[r],e);return e}function Mx(i,t){return i.x-t.x}function Sx(i,t){const e=bx(i,t);if(!e)return t;const n=hf(e,i);return Ii(n,n.next),Ii(e,e.next)}function bx(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&os(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ar(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ex(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ex(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function wx(i,t,e,n){let s=i;do s.z===0&&(s.z=Jo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tx(s)}function Tx(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Jo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ax(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function os(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Rx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cx(i,t)&&(ar(i,t)&&ar(t,i)&&Lx(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||Aa(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Aa(i,t){return i.x===t.x&&i.y===t.y}function cf(i,t,e,n){const s=jr(he(i,t,e)),r=jr(he(i,t,n)),a=jr(he(e,n,i)),o=jr(he(e,n,t));return!!(s!==r&&a!==o||s===0&&Yr(i,e,t)||r===0&&Yr(i,n,t)||a===0&&Yr(e,i,n)||o===0&&Yr(e,t,n))}function Yr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jr(i){return i>0?1:i<0?-1:0}function Cx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ar(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function Lx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hf(i,t){const e=new Zo(i.i,i.x,i.y),n=new Zo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zh(i,t,e,n){const s=new Zo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Px(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class js{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return js.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Gh(t),Vh(n,t);let a=t.length;e.forEach(Gh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vh(n,e[l]);const o=mx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Gh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Tl extends Fe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,p=new D,m=new ut;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const d=r+g/n*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let d=0;d<n;d++){const x=d+g,v=x,b=x+n+1,A=x+n+2,C=x+1;o.push(v,b,C),o.push(b,A,C)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Al extends Fe{constructor(t=new of([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(a,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let p=f.shape;const m=f.holes;js.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,d=m.length;g<d;g++){const x=m[g];js.isClockWise(x)===!0&&(m[g]=x.reverse())}const _=js.triangulateShape(p,m);for(let g=0,d=m.length;g<d;g++){const x=m[g];p=p.concat(x)}for(let g=0,d=p.length;g<d;g++){const x=p[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,d=_.length;g<d;g++){const x=_[g],v=x[0]+u,b=x[1]+u,A=x[2]+u;n.push(v,b,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Dx(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Al(n,t.curveSegments)}}function Dx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Rl extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,f=new D,p=[],m=[],_=[],g=[];for(let d=0;d<=n;d++){const x=[],v=d/n;let b=0;d===0&&a===0?b=.5/e:d===n&&l===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){const C=A/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(C+b,1-v),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){const v=h[d][x+1],b=h[d][x],A=h[d+1][x],C=h[d+1][x+1];(d!==0||a>0)&&p.push(v,b,C),(d!==n-1||l<Math.PI)&&p.push(b,A,C)}this.setIndex(p),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fn extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mS extends Fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function Kr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ux(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Hh(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function uf(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}class Ra{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Nx extends Ra{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-n;break;case Dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,l=2*n-e;break;case Dc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,d=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,v=(-1-p)*g+(1.5+p)*_+.5*m,b=p*g-p*_;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+x*a[c+A]+v*a[l+A]+b*a[u+A];return r}}class Fx extends Ra{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class Ox extends Ra{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Tn{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ox(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ix(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{const u=o*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){const _=e[u+m];if(_!==e[f+m]||_!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=oa;class As extends Tn{}As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=aa;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class ff extends Tn{}ff.prototype.ValueTypeName="color";class pa extends Tn{}pa.prototype.ValueTypeName="number";class Bx extends Ra{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e);let c=t*o;for(let h=c+o;c!==h;c+=4)ws.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ur extends Tn{InterpolantFactoryMethodLinear(t){return new Bx(this.times,this.values,this.getValueSize(),t)}}ur.prototype.ValueTypeName="quaternion";ur.prototype.DefaultInterpolation=oa;ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Rs extends Tn{}Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=aa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class ma extends Tn{}ma.prototype.ValueTypeName="vector";class gS{constructor(t,e=-1,n,s=gp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=on(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(zx(n[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(Tn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Ux(l);l=Hh(l,1,h),c=Hh(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new pa(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,p,m,_){if(p.length!==0){const g=[],d=[];uf(p,g,d,m),g.length!==0&&_.push(new u(f,g,d))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)p[f[m].morphTargets[_]]=-1;for(const _ in p){const g=[],d=[];for(let x=0;x!==f[m].morphTargets.length;++x){const v=f[m];g.push(v.time),d.push(v.morphTarget===_?1:0)}s.push(new pa(".morphTargetInfluence["+_+"]",g,d))}l=p.length*a}else{const p=".bones["+e[u].name+"]";n(ma,p+".position",f,"pos",s),n(ur,p+".quaternion",f,"rot",s),n(ma,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function kx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pa;case"vector":case"vector2":case"vector3":case"vector4":return ma;case"color":return ff;case"quaternion":return ur;case"bool":case"boolean":return As;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function zx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=kx(i.type);if(i.times===void 0){const e=[],n=[];uf(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Zn={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Gx{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}}const Vx=new Gx;class fr{constructor(t){this.manager=t!==void 0?t:Vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}fr.DEFAULT_MATERIAL_NAME="__DEFAULT";const In={};class Hx extends Error{constructor(t,e){super(t),this.response=e}}class _S extends fr{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Zn.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(In[t]!==void 0){In[t].push({onLoad:e,onProgress:n,onError:s});return}In[t]=[],In[t].push({onLoad:e,onProgress:n,onError:s});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=In[t],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=f?parseInt(f):0,m=p!==0;let _=0;const g=new ReadableStream({start(d){x();function x(){u.read().then(({done:v,value:b})=>{if(v)d.close();else{_+=b.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let C=0,T=h.length;C<T;C++){const L=h[C];L.onProgress&&L.onProgress(A)}d.enqueue(b),x()}})}}});return new Response(g)}else throw new Hx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Zn.add(t,c);const h=In[t];delete In[t];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=In[t];if(h===void 0)throw this.manager.itemError(t),c;delete In[t];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Wx extends fr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Zn.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ir("img");function l(){h(),Zn.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class vS extends fr{constructor(t){super(t)}load(t,e,n,s){const r=new Ne,a=new Wx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ca extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class df extends Ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Eo=new Wt,Wh=new D,Xh=new D;class Cl{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Xx extends Cl{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ys*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class xS extends Ca{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Xx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const qh=new Wt,zs=new D,wo=new D;class qx extends Cl{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(zs),wo.copy(n.position),wo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(wo),n.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh)}}class yS extends Ca{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $x extends Cl{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ls extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new $x}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class MS{static decodeText(t){if(typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class SS extends fr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Zn.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zn.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Zn.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Zn.add(t,l),r.manager.itemStart(t)}}const Ll="\\[\\]\\.:\\/",Yx=new RegExp("["+Ll+"]","g"),Pl="[^"+Ll+"]",jx="[^"+Ll.replace("\\.","")+"]",Kx=/((?:WC+[\/:])*)/.source.replace("WC",Pl),Jx=/(WCOD+)?/.source.replace("WCOD",jx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),Qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),ty=new RegExp("^"+Kx+Jx+Zx+Qx+"$"),ey=["material","materials","bones","map"];class ny{constructor(t,e,n){const s=n||Kt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Kt{constructor(t,e,n){this.path=e,this.parsedPath=n||Kt.parseTrackName(e),this.node=Kt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Kt.Composite(t,e,n):new Kt(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(t){const e=ty.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Kt.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[s];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Kt.Composite=ny;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);const pf="legend-road.settings.v1",mf={quality:"auto",volume:70,muted:!1,control:"standard",slow:"normal",installHintClosed:!1};let na={...mf};try{na={...mf,...JSON.parse(localStorage.getItem(pf)||"{}")}}catch{}const $h=new Set,me={get:i=>na[i],set(i,t){na[i]=t;try{localStorage.setItem(pf,JSON.stringify(na))}catch{}$h.forEach(e=>e(i,t))},onChange:i=>$h.add(i)};let Qo=12345;const gf=i=>{Qo=i},ve=()=>(Qo=Qo*16807%2147483647)/2147483647,Ee=(i,t)=>{const e=document.createElement("canvas");return e.width=i,e.height=t,e};let _f=1;const iy=i=>{_f=i};function He(i,t){const e=new ef(i);return e.colorSpace=we,e.anisotropy=_f,t&&(e.wrapS=e.wrapT=ra),e}const sy={high:{dpr:2,shadow:!0},mid:{dpr:1.5,shadow:!0},low:{dpr:1,shadow:!1}};class ry{constructor(t){this.renderer=new Ku({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=yu,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.type=vu,iy(Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),this.scene=null,this.camera=null,this.update=null,this.level=me.get("quality")==="auto"?"high":me.get("quality"),this.fps=0,this._frames=[],this._autoChecked=0,this.apply(),addEventListener("resize",()=>this.resize()),me.onChange((e,n)=>{e==="quality"&&(this.level=n==="auto"?"high":n,this._autoChecked=0,this.apply())}),document.addEventListener("visibilitychange",()=>{document.hidden||(this._last=performance.now())}),this._last=performance.now(),this.renderer.setAnimationLoop(e=>this.tick(e))}apply(){var e;const t=sy[this.level];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.shadowMap.enabled!==t.shadow&&(this.renderer.shadowMap.enabled=t.shadow,(e=this.scene)==null||e.traverse(n=>{n.material&&(n.material.needsUpdate=!0)})),this.resize()}resize(){const{w:t,h:e}=Ma();this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}show(t,e,n){this.scene=t,this.camera=e,this.update=n,this.scene.traverse(s=>{s.material&&(s.material.needsUpdate=!0)}),this.resize()}frame(t){var e;return(e=this.update)==null||e.call(this,t,0),this.resize(),this.renderer.render(this.scene,this.camera),this.renderer.domElement}clear(){this.scene=null,this.camera=null,this.update=null}tick(t){var n;if(document.hidden||!this.scene||this.paused)return;const e=Math.min(.05,(t-this._last)/1e3);this._last=t,this._frames.push(e),this._frames.length>60&&this._frames.shift(),this.fps=this._frames.length/this._frames.reduce((s,r)=>s+r,1e-4),(n=this.update)==null||n.call(this,e,t/1e3),this.renderer.render(this.scene,this.camera),me.get("quality")==="auto"&&this._frames.length===60&&t-this._autoChecked>2e3&&(this._autoChecked=t,this.fps<40&&this.level!=="low"&&(this.level=this.level==="high"?"mid":"low",this._frames=[],this.apply()))}}const ay={W:68,L:105};function vf(i,t={}){const e=t.quality||"high",n=t.homeColors||["#d0111f","#a80d18","#e8323c"],s=e==="low"?10:20,{W:r,L:a}=ay;{const d=Ee(8,512),x=d.getContext("2d"),v=x.createLinearGradient(0,0,0,512);v.addColorStop(0,"#0a1630"),v.addColorStop(.5,"#142a52"),v.addColorStop(1,"#27406e"),x.fillStyle=v,x.fillRect(0,0,8,512),i.background=He(d),i.fog=new yl(660002,90,300)}{const d=Ee(r*s,a*s),x=d.getContext("2d");for(let B=0;B<20;B++)x.fillStyle=B%2?"#2c8440":"#34964a",x.fillRect(0,B*a*s/20,r*s,a*s/20+1);const v=e==="low"?2e4:9e4;for(let B=0;B<v;B++)x.fillStyle=ve()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.07)",x.fillRect(ve()*r*s,ve()*a*s,2,4);x.strokeStyle="rgba(255,255,255,0.95)",x.fillStyle="rgba(255,255,255,0.95)";const b=.12*s,A=b/2;x.lineWidth=b;const C=r*s/2,T=a*s/2,L=B=>C+B*s,y=B=>{x.beginPath(),B.forEach(([G,j],K)=>K?x.lineTo(G,j):x.moveTo(G,j)),x.stroke()},M=(B,G)=>{x.beginPath(),x.arc(B,G,.11*s,0,7),x.fill()};x.strokeRect(A,A,r*s-b,a*s-b),y([[0,T],[r*s,T]]),x.beginPath(),x.arc(C,T,9.15*s-A,0,7),x.stroke(),M(C,T);for(const[B,G,j]of[[0,0,0],[r*s,0,Math.PI/2],[r*s,a*s,Math.PI],[0,a*s,-Math.PI/2]])x.beginPath(),x.arc(B,G,1*s-A,j,j+Math.PI/2),x.stroke();const F=Math.asin((5.5*s-A)/(9.15*s-A));for(const B of[!0,!1]){const G=B?1:-1,j=B?0:a*s,K=ot=>j+G*ot*s;y([[L(-20.16)+A,K(0)],[L(-20.16)+A,K(16.5)-G*A],[L(20.16)-A,K(16.5)-G*A],[L(20.16)-A,K(0)]]),y([[L(-9.16)+A,K(0)],[L(-9.16)+A,K(5.5)-G*A],[L(9.16)-A,K(5.5)-G*A],[L(9.16)-A,K(0)]]),M(C,K(11)),x.beginPath(),x.arc(C,K(11),9.15*s-A,B?F:Math.PI+F,B?Math.PI-F:-F),x.stroke()}const P=new ie(new mn(r,a).rotateX(-Math.PI/2),new Fn({map:He(d),roughness:.92}));P.position.y=.01,P.receiveShadow=!0,i.add(P);const X=Ee(256,256),w=X.getContext("2d");w.fillStyle="#2a7f3d",w.fillRect(0,0,256,256);for(let B=0;B<4e3;B++)w.fillStyle=ve()<.5?"rgba(255,255,220,0.05)":"rgba(0,30,0,0.08)",w.fillRect(ve()*256,ve()*256,2,4);const U=He(X,!0);U.repeat.set(14,18);const I=new ie(new mn(84,122).rotateX(-Math.PI/2),new Fn({map:U,roughness:.95}));if(I.receiveShadow=!0,i.add(I),e!=="low"){const B=Ee(256,256),G=B.getContext("2d");for(let ot=0;ot<2600;ot++)G.fillStyle=ve()<.5?"rgba(210,255,170,0.16)":"rgba(0,40,10,0.2)",G.fillRect(ve()*256,ve()*256,1.5,5+ve()*5);const j=He(B,!0);j.repeat.set(40,60);const K=new ie(new mn(84,122).rotateX(-Math.PI/2),new dn({map:j,transparent:!0,depthWrite:!1}));K.position.y=.02,i.add(K)}const k=new ie(new mn(400,400).rotateX(-Math.PI/2),new Fn({color:2764602,roughness:1}));k.position.y=-.02,i.add(k)}const o=(d,x)=>{const v=new bi,b=new Fn({color:16777215,roughness:.4});for(const y of[-3.72,3.72]){const M=new ie(new sr(.06,.06,2.5,12),b);M.position.set(y,1.25,0),M.castShadow=!0,v.add(M)}const A=new ie(new sr(.06,.06,7.56,12).rotateZ(Math.PI/2),b);A.position.y=2.5,A.castShadow=!0,v.add(A);const C=Ee(128,128),T=C.getContext("2d");T.strokeStyle="rgba(255,255,255,0.75)",T.lineWidth=3;for(let y=0;y<=128;y+=16)T.beginPath(),T.moveTo(y,0),T.lineTo(y,128),T.moveTo(0,y),T.lineTo(128,y),T.stroke();const L=(y,M,F,P,X,w,U)=>{const I=He(C,!0);I.repeat.set(y*2.2,M*2.2);const k=new ie(new mn(y,M),new dn({map:I,transparent:!0,side:Ie,depthWrite:!1}));k.rotation.set(F,P,0),k.position.set(X,w,U),v.add(k)};L(7.44,2.5,0,0,0,1.25,-2*x),L(7.44,2,Math.PI/2,0,0,2.5,-1*x),L(2,2.5,0,Math.PI/2,-3.72,1.25,-1*x),L(2,2.5,0,Math.PI/2,3.72,1.25,-1*x),v.position.z=d-Math.sign(d)*.06,i.add(v)};o(-a/2,1),o(a/2,-1);const l=44,c=62,h=18,u=10,f=d=>{const x=[],v=[[l-h,-44,-Math.PI/2],[l-h,c-h,0],[-26,c-h,Math.PI/2],[-26,-44,Math.PI]];for(const[b,A,C]of v)for(let T=0;T<=u;T++){const L=C+T/u*Math.PI/2;x.push([b+Math.cos(L)*(h+d),A+Math.sin(L)*(h+d)])}return x.push(x[0]),x},p=(d,x,v,b,A,C,T)=>{const L=f(d),y=f(v),M=f((d+v)/2),F=[],P=[],X=[];let w=0;for(let k=0;k<L.length;k++)if(k&&(w+=Math.hypot(M[k][0]-M[k-1][0],M[k][1]-M[k-1][1])),F.push(L[k][0],x,L[k][1],y[k][0],b,y[k][1]),P.push(w/C,0,w/C,T),k){const B=k*2;X.push(B-2,B-1,B,B,B-1,B+1)}const U=new Fe;U.setAttribute("position",new se(F,3)),U.setAttribute("uv",new se(P,2)),U.setIndex(X),U.computeVertexNormals();const I=new ie(U,A);return i.add(I),I};{const d=Ee(512,512),x=d.getContext("2d");x.fillStyle="#141a26",x.fillRect(0,0,512,512);const v=[...n,...n,"#f2f2f2","#16161a","#c9a227"],b=["#e8c4a0","#d9a77f","#f0d2b4","#b98562"];for(let I=0;I<26;I++)for(let k=0;k<37;k++){if(ve()<.07)continue;const B=k*14+I%2*7+ve()*3,G=I*20+4;x.fillStyle=v[ve()*v.length|0],x.fillRect(B,G+7,11,12),x.fillStyle=b[ve()*4|0],x.beginPath(),x.arc(B+5.5,G+4,4,0,7),x.fill(),ve()<.5&&(x.fillStyle="#1a1512",x.beginPath(),x.arc(B+5.5,G+2.5,4,Math.PI,0),x.fill())}const A=I=>{const k=He(d,!0);return k.repeat.set(1,I),new dn({map:k,side:Ie,color:10263708})},C=new Fn({color:1053983,roughness:.9,side:Ie});p(0,0,0,2.2,C,20,1),p(0,2.2,15,10.5,A(1.4),19,1),p(15,10.5,15,13.5,C,20,1),p(15.5,13.5,38,34,A(2.4),19,1),p(38,34,38,38,C,20,1);const T=Ee(256,64),L=T.getContext("2d");L.fillStyle="#3b4658",L.fillRect(0,0,256,64),L.fillStyle="#566379",L.fillRect(0,0,10,64),L.fillRect(128,0,10,64),L.fillStyle="#4a566b",L.fillRect(0,28,256,5),p(21,40,39,37.5,new dn({map:He(T,!0),side:Ie}),12,1);const y=Ee(1024,32),M=y.getContext("2d");M.fillStyle="#b3121f",M.fillRect(0,0,1024,32),M.fillStyle="#fff",M.font="bold 22px sans-serif";for(let I=0;I<4;I++)M.fillText("LEGEND ROAD   ★   WE ARE ONE   ★",20+I*520,24);p(14.9,11.2,14.9,12.6,new dn({map:He(y,!0),side:Ie}),60,1),p(21,39.7,22.6,39.5,new dn({color:16777215,side:Ie,fog:!1}),20,1);const F=Ee(128,128),P=F.getContext("2d"),X=P.createRadialGradient(64,64,0,64,64,64);X.addColorStop(0,"rgba(255,255,255,1)"),X.addColorStop(.2,"rgba(225,235,255,0.55)"),X.addColorStop(1,"rgba(200,220,255,0)"),P.fillStyle=X,P.fillRect(0,0,128,128);const w=He(F),U=f(21.5);for(let I=0;I<U.length-1;I++){const k=new Yv(new Ju({map:w,blending:ko,depthWrite:!1,fog:!1,opacity:.9}));k.position.set(U[I][0],39.3,U[I][1]),k.scale.setScalar(I%2?9:16),i.add(k)}}{const d=Ee(2048,64),x=d.getContext("2d"),v=["LEGEND ROAD","SOI SPORTS","YUTY DRINK","NIGHT GAME TV","KICKOFF BANK","J CAREER"],b=["#0d2d6b","#ffffff","#111111","#0b6b3a","#ffffff","#7a0d17"],A=["#ffffff","#b3121f","#f5c451","#ffffff","#0d2d6b","#ffffff"];x.font="bold 40px sans-serif",x.textBaseline="middle",x.textAlign="center";for(let T=0;T<6;T++)x.fillStyle=b[T],x.fillRect(T*341.4,0,342,64),x.fillStyle=A[T],x.fillText(v[T],T*341.4+170,34);const C=(T,L,y,M)=>{const F=He(d,!0);F.repeat.set(T/60,1);const P=new ie(new mn(T,1),new dn({map:F}));P.position.set(L,.5,y),P.rotation.y=M,i.add(P)};C(60,0,-a/2-5.5,0),C(60,0,a/2+5.5,Math.PI),C(100,-r/2-4.5,0,Math.PI/2),C(100,r/2+4.5,0,-Math.PI/2)}i.add(new df(13623551,2375724,1.25));const m=new ls(16777215,2.1);m.castShadow=e!=="low",m.shadow.mapSize.set(e==="high"?2048:1024,e==="high"?2048:1024),Object.assign(m.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:200}),m.shadow.bias=-5e-4,m.shadow.radius=3,i.add(m,m.target);const _=new ls(14674175,.7);_.position.set(40,50,-30),i.add(_);const g=(d,x)=>{m.position.set(d-28,70,x+34),m.target.position.set(d,0,x)};return g(0,0),{aimLight:g}}const ga=[["hips",-1,0,.96,0],["spine",0,0,.12,0],["chest",1,0,.17,0],["neck",2,0,.27,0],["head",3,0,.075,0],["armL",2,-.18,.215,0],["foreL",5,0,-.3,0],["handL",6,0,-.265,0],["armR",2,.18,.215,0],["foreR",8,0,-.3,0],["handR",9,0,-.265,0],["legL",0,-.092,-.045,0],["shinL",11,0,-.42,0],["footL",12,0,-.415,0],["legR",0,.092,-.045,0],["shinR",14,0,-.42,0],["footR",15,0,-.415,0]],oy=Object.fromEntries(ga.map((i,t)=>[i[0],t])),La=["skin","hair","shorts","socks","boots","sleeve","cuff","upperArm","forearm","hand","shortsTrim","sockTrim","ear","bootSole","bootAccent","spare"],ly=Object.fromEntries(La.map((i,t)=>[i,t])),Ai=[.875,1.535],Ri=[1.572,1.803],vi=8/1024,cy=i=>{const t=ly[i];return[(t%8+.5)/8,t<8?.1875:.0625]};class hy{constructor(){this.pos=[],this.uv=[],this.si=[],this.sw=[],this.idx=[]}vert(t,e,n){this.pos.push(t[0],t[1],t[2]),this.uv.push(e[0],e[1]);const s=n.slice(0,4),r=s.reduce((a,o)=>a+o[1],0);for(let a=0;a<4;a++)this.si.push(s[a]?oy[s[a][0]]:0),this.sw.push(s[a]?s[a][1]/r:0);return this.pos.length/3-1}ring(t,e,n,s,r,a){const o=this.pos.length/3,l=t.x||0,c=t.y,h=t.z||0,u=t.e||1,f=t.rf??t.rz??t.r,p=t.rb??t.rz??t.r,m=t.rx??t.r,_=t.rxf??m;for(let g=0;g<=n;g++){const d=s+g/n*Math.PI*2,x=-Math.sin(d),v=-Math.cos(d),b=Math.sign(x)*Math.abs(x)**u,A=Math.sign(v)*Math.abs(v)**u,C=b*(v<0?m+(_-m)*-v:m),T=A*(v<0?f:p),L=[l+r[0]*C+a[0]*T,c+r[1]*C+a[1]*T,h+r[2]*C+a[2]*T],y=e.pal?cy(e.pal):[e.wrap[0]+(e.wrap[1]-e.wrap[0])*(g/n),e.v];this.vert(L,y,typeof t.w=="function"?t.w(x,v):t.w)}return o}tube(t,e,n={}){const s=n.a0||0,r=n.U||[1,0,0],a=n.V||[0,0,1],o=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],l=t[0],c=t[t.length-1],h=[(c.x||0)-(l.x||0),c.y-l.y,(c.z||0)-(l.z||0)],u=h[0]*o[0]+h[1]*o[1]+h[2]*o[2]<0,f=m=>m.pal||"wrap";let p=null;t.forEach((m,_)=>{const g=this.ring(m,m,e,s,r,a);p!==null&&this.band(p,g,e,u),p=g;const d=t[_+1];if(d&&f(d)!==f(m)){const x=this.ring(d,m,e,s,r,a);this.band(p,x,e,u),p=null}})}band(t,e,n,s){for(let r=0;r<n;r++){const a=t+r,o=t+r+1,l=e+r,c=e+r+1;s?this.idx.push(a,o,l,o,c,l):this.idx.push(a,l,o,o,l,c)}}blob(t,e,n,s,r=8,a=5){const o=[];for(let l=0;l<=a;l++){const c=Math.PI*l/a,h=Math.max(.02,Math.sin(c));o.push({x:t[0],y:t[1]+e[1]*Math.cos(c),z:t[2],rx:e[0]*h,rz:e[2]*h,w:n,pal:s})}this.tube(o,r)}geometry(){const t=new Fe;t.setAttribute("position",new se(this.pos,3)),t.setAttribute("uv",new se(this.uv,2)),t.setAttribute("skinIndex",new _l(this.si,4)),t.setAttribute("skinWeight",new se(this.sw,4)),t.setIndex(this.idx),t.computeVertexNormals();const e=t.attributes.normal,n=new Map;for(let s=0;s<e.count;s++){const r=`${Math.round(this.pos[s*3]*2e3)},${Math.round(this.pos[s*3+1]*2e3)},${Math.round(this.pos[s*3+2]*2e3)}`;let a=n.get(r);a||n.set(r,a={n:[0,0,0],ids:[]}),a.n[0]+=e.getX(s),a.n[1]+=e.getY(s),a.n[2]+=e.getZ(s),a.ids.push(s)}for(const s of n.values()){const r=Math.hypot(...s.n)||1;for(const a of s.ids)e.setXYZ(a,s.n[0]/r,s.n[1]/r,s.n[2]/r)}return t.boundingSphere=new _n(new D(0,.9,0),1.5),t.boundingBox=new Wn(new D(-1.2,-.3,-1.2),new D(1.2,2.2,1.2)),t}}const To=new Map;function uy(i="short"){if(To.has(i))return To.get(i);const t=new hy,e=c=>.5+vi+(.5-vi)*(c-Ai[0])/(Ai[1]-Ai[0]),n=c=>.25+vi+(.25-2*vi)*(c-Ri[0])/(Ri[1]-Ri[0]),s=(c,h,u,f,p,m=0)=>({y:c,rx:h,rf:u,rb:f,z:m,w:p,wrap:[0,1],v:e(c),e:.92});t.tube([s(.875,.186,.124,.13,[["hips",1]]),s(.93,.18,.118,.124,[["hips",.85],["spine",.15]]),s(.99,.166,.107,.11,[["hips",.6],["spine",.4]]),s(1.06,.153,.1,.102,[["hips",.25],["spine",.75]]),s(1.14,.156,.104,.102,[["spine",.7],["chest",.3]]),s(1.24,.168,.113,.106,[["spine",.25],["chest",.75]],-.004),s(1.33,.178,.121,.11,[["chest",1]],-.006),s(1.41,.18,.116,.11,[["chest",1]],-.004),s(1.462,.17,.1,.102,[["chest",1]]),s(1.5,.128,.082,.09,[["chest",.85],["neck",.15]],.004),s(1.535,.073,.069,.075,[["chest",.5],["neck",.5]],.006)],20,{a0:-Math.PI/2});const r=c=>(h,u)=>{const f=Math.max(0,u);return[["head",c+(1-c)*(1-f)],["neck",(1-c)*f]]},a=(c,h,u,f,p,m,_)=>({y:c,rx:h,rxf:u,rf:f,rb:p,z:m,w:_,pal:"skin"}),o=(c,h,u,f,p,m,_=[["head",1]])=>({y:c,rx:h,rxf:u,rf:f,rb:p,z:m,w:_,wrap:[vi,.5-vi],v:n(c)});t.tube([a(1.5,.07,.07,.06,.068,.008,[["chest",.6],["neck",.4]]),a(1.53,.064,.064,.056,.064,.008,[["chest",.25],["neck",.75]]),a(1.556,.058,.058,.052,.06,.006,[["neck",1]]),a(1.566,.06,.034,.072,.062,0,r(.45)),o(1.572,.062,.026,.088,.064,-.002,r(.6)),o(1.588,.066,.03,.092,.068,-.002,r(.75)),o(1.606,.068,.04,.09,.074,-.002,r(.9)),o(1.632,.07,.058,.09,.086,-.002),o(1.668,.074,.074,.093,.094,0),o(1.706,.077,.077,.096,.1,.004),o(1.744,.074,.074,.092,.1,.006),o(1.776,.06,.06,.074,.084,.008),o(1.795,.036,.036,.044,.052,.008),o(1.803,.004,.004,.004,.004,.008)],16,{a0:Math.PI}),t.blob([0,1.666,-.0945],[.009,.017,.011],[["head",1]],"skin",6,4);for(const c of[-1,1])t.blob([c*.077,1.684,.012],[.009,.026,.015],[["head",1]],"ear",6,4);{const c={short:{off:.008,top:.008,max:1.62},buzz:{off:.003,top:0,max:1.6},volume:{off:.012,top:.032,max:1.64}}[i]||{},h=.62,u=[0,Math.cos(h),Math.sin(h)],f=[0,-Math.sin(h),Math.cos(h)],p=[0,1.7,.006],m=[],_=9;for(let g=0;g<=_;g++){const d=Math.max(.03,c.max*g/_),x=g===_,v=x?0:c.off,b=(.104+v+c.top*Math.cos(d)**2)*Math.cos(d),A=Math.sin(d);m.push({x:0,y:p[1]+u[1]*b,z:p[2]+u[2]*b,rx:(.077+v)*A,rf:(.098+v)*A,rb:(.1+v)*A,w:[["head",1]],pal:"hair"})}t.tube(m,16,{U:[1,0,0],V:f})}for(const c of[-1,1]){const h=c<0,u=h?"armL":"armR",f=h?"foreL":"foreR",p=h?"handL":"handR",m=h?"legL":"legR",_=h?"shinL":"shinR",g=h?"footL":"footR",d=c*.18;t.tube([{x:d-c*.03,y:1.499,r:.012,w:[["chest",.7],[u,.3]],pal:"sleeve"},{x:d-c*.012,y:1.491,r:.036,w:[["chest",.5],[u,.5]],pal:"sleeve"},{x:d,y:1.468,r:.053,w:[["chest",.25],[u,.75]],pal:"sleeve"},{x:d+c*.003,y:1.43,r:.058,w:[[u,1]],pal:"sleeve"},{x:d+c*.003,y:1.37,r:.056,w:[[u,1]],pal:"sleeve"},{x:d,y:1.31,r:.054,w:[[u,1]],pal:"cuff"},{x:d,y:1.295,r:.054,w:[[u,1]],pal:"upperArm"},{x:d,y:1.292,r:.049,w:[[u,1]],pal:"upperArm"},{x:d,y:1.24,r:.048,w:[[u,1]],pal:"upperArm"},{x:d,y:1.195,r:.043,w:[[u,.8],[f,.2]],pal:"upperArm"},{x:d,y:1.165,r:.04,w:[[u,.5],[f,.5]],pal:"forearm"},{x:d,y:1.135,r:.042,w:[[u,.2],[f,.8]],pal:"forearm"},{x:d,y:1.08,r:.044,w:[[f,1]],pal:"forearm"},{x:d,y:.99,r:.036,w:[[f,1]],pal:"forearm"},{x:d,y:.915,rx:.026,rz:.029,w:[[f,.7],[p,.3]],pal:"hand"},{x:d,y:.885,rx:.019,rz:.036,w:[[p,1]],pal:"hand"},{x:d,y:.84,rx:.018,rz:.043,w:[[p,1]],pal:"hand"},{x:d-c*.004,y:.79,rx:.015,rz:.038,z:-.004,w:[[p,1]],pal:"hand"},{x:d-c*.008,y:.745,rx:.011,rz:.026,z:-.008,w:[[p,1]],pal:"hand"},{x:d-c*.01,y:.728,rx:.003,rz:.006,z:-.01,w:[[p,1]],pal:"hand"}],10);const x=c*.092;t.tube([{x:x*.92,y:.93,rx:.078,rz:.092,w:[["hips",.7],[m,.3]],pal:"shorts"},{x,y:.86,rx:.085,rz:.1,w:[["hips",.4],[m,.6]],pal:"shorts"},{x,y:.78,rx:.09,rz:.1,w:[[m,1]],pal:"shorts"},{x,y:.68,rx:.087,rz:.095,w:[[m,1]],pal:"shortsTrim"},{x,y:.662,rx:.087,rz:.095,w:[[m,1]],pal:"skin"},{x,y:.658,rx:.071,rz:.079,w:[[m,1]],pal:"skin"},{x,y:.59,rx:.064,rz:.071,w:[[m,1]],pal:"skin"},{x,y:.535,rx:.056,rz:.061,w:[[m,.8],[_,.2]],pal:"skin"},{x,y:.495,rx:.053,rz:.057,z:-.003,w:[[m,.5],[_,.5]],pal:"skin"},{x,y:.458,rx:.049,rz:.052,w:[[m,.2],[_,.8]],pal:"sockTrim"},{x,y:.425,rx:.05,rz:.053,w:[[_,1]],pal:"socks"},{x,y:.35,rx:.054,rf:.052,rb:.064,w:[[_,1]],pal:"socks"},{x,y:.25,rx:.045,rf:.046,rb:.05,w:[[_,1]],pal:"socks"},{x,y:.15,rx:.036,rz:.039,w:[[_,1]],pal:"socks"},{x,y:.1,rx:.034,rz:.038,w:[[_,.7],[g,.3]],pal:"socks"},{x,y:.07,rx:.034,rz:.04,w:[[_,.4],[g,.6]],pal:"socks"}],12);const v=(b,A,C,T,L)=>({x,y:A,z:b,rx:C,rf:L,rb:T,w:[[g,1]],pal:"boots",e:.8});t.tube([v(.074,.04,.01,.016,.014),v(.066,.046,.028,.04,.038),v(.04,.052,.037,.052,.052),v(0,.056,.041,.054,.056),v(-.05,.048,.045,.046,.048),v(-.11,.036,.047,.032,.036),v(-.16,.029,.041,.022,.029),v(-.188,.024,.026,.014,.022),v(-.198,.02,.006,.004,.006)],10,{U:[1,0,0],V:[0,1,0]})}t.tube([{y:1,rx:.146,rz:.096,w:[["hips",.6],["spine",.4]],pal:"shorts"},{y:.93,rx:.164,rz:.104,w:[["hips",1]],pal:"shorts"},{y:.87,rx:.16,rz:.098,w:c=>[["hips",.6],[c<0?"legL":"legR",.4]],pal:"shorts"},{y:.83,rx:.11,rz:.08,w:c=>[["hips",.6],[c<0?"legL":"legR",.4]],pal:"shorts"},{y:.808,rx:.045,rz:.055,w:[["hips",1]],pal:"shorts"},{y:.802,rx:.004,rz:.004,w:[["hips",1]],pal:"shorts"}],16);const l=t.geometry();return To.set(i,l),l}function fy(){const i=ga.map(([t,,e,n,s])=>{const r=new Qu;return r.name=t,r.position.set(e,n,s),r});return ga.forEach(([,t],e)=>{t>=0&&i[t].add(i[e])}),{list:i,by:Object.fromEntries(i.map(t=>[t.name,t]))}}const xf=(i,t=700)=>`${t} ${i}px Oswald, "Arial Narrow", "Helvetica Neue", sans-serif`,Yh=i=>{const t=parseInt(i.slice(1),16);return[t>>16&255,t>>8&255,t&255]},xn=(i,t,e)=>{const n=Yh(i),s=Yh(t);return"#"+n.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")},Ao=new WeakMap;function dy(i){if(Ao.has(i))return Ao.get(i);const t=Ee(i.width,i.height),e=t.getContext("2d");return e.fillStyle="#808080",e.fillRect(0,0,t.width,t.height),e.drawImage(i,0,0),Ao.set(i,t),t}const jh=new WeakMap;function py(i,t,e){let n=jh.get(i);n||jh.set(i,n=new Map);const s=t+"x"+e;if(n.has(s))return n.get(s);const r=Ee(t,e),a=r.getContext("2d");a.drawImage(i,0,0,t,e);const o=a.getImageData(0,0,t,e),l=o.data;for(let c=0;c<l.length;c+=4){const h=(l[c]*.3+l[c+1]*.59+l[c+2]*.11)*(l[c+3]/255);l[c]=l[c+1]=l[c+2]=255,l[c+3]=h}return a.putImageData(o,0,0),n.set(s,r),r}function Kh(i,t){const e=i.width,n=i.getContext("2d"),s=e,r=e/2,a=t.shirt,o=t.shirt2||t.trim,l=t.trim,c=t.ink||"#ffffff",h=vi*e,u=L=>(r-h)*(1-(L-Ai[0])/(Ai[1]-Ai[0]));if(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e,e),n.fillStyle=a,n.fillRect(0,0,s,r),t.pattern==="stripes"){n.fillStyle=o;const L=12;for(let y=0;y<L;y+=2)n.fillRect((y+.5)*s/L,0,s/L,r)}if(t.pattern==="hoops"){n.fillStyle=o;const L=(r-u(1.44))/7;for(let y=0;y<7;y+=2)n.fillRect(0,u(1.44)+L*y,s,L)}t.pattern==="yoke"&&(n.fillStyle=o,n.fillRect(0,0,s,u(1.4))),t.pattern==="band"&&(n.fillStyle=o,n.fillRect(0,u(1.36),s,u(1.24)-u(1.36))),n.fillStyle=l;for(const L of[0,.5,1])n.fillRect(L*s-s*.006,u(1.4),s*.012,r);n.fillRect(0,0,s,u(1.515));for(const L of[0,.5,1]){const y=n.createLinearGradient((L-.11)*s,0,(L+.11)*s,0);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(.5,"rgba(0,0,0,0.2)"),y.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=y,n.fillRect((L-.11)*s,u(1.44),.22*s,r)}{const L=n.createLinearGradient(0,0,0,r);L.addColorStop(0,"rgba(255,255,255,0.07)"),L.addColorStop(.45,"rgba(0,0,0,0)"),L.addColorStop(1,"rgba(0,0,0,0.13)"),n.fillStyle=L,n.fillRect(0,0,s,r)}const f=(L,y,M,F,P={})=>{const X=(u(M-F/2)-u(M+F/2))/.72|0;n.save(),n.translate(y,u(M-F/2)),n.scale(1.2,1),n.font=xf(X),n.textAlign="center",n.textBaseline="alphabetic",P.spacing&&"letterSpacing"in n&&(n.letterSpacing=`${X*P.spacing}px`),(t.pattern==="stripes"||t.pattern==="hoops"||P.outline)&&(n.lineJoin="round",n.lineWidth=X*.16,n.strokeStyle=P.outline||a,n.strokeText(L,0,0)),n.fillStyle=c,n.fillText(L,0,0),n.restore()};t.num!=null&&(f(String(t.num),.75*s,1.29,.2),f(String(t.num),.25*s,1.275,.085)),t.name&&f(t.name,.75*s,1.428,.036,{spacing:.12});{const L=.312*s,y=u(1.385),M=s*.011;n.fillStyle=c,n.beginPath(),n.moveTo(L-M,y-M),n.lineTo(L+M,y-M),n.lineTo(L+M,y+M*.3),n.lineTo(L,y+M*1.3),n.lineTo(L-M,y+M*.3),n.closePath(),n.fill()}const p=0,m=e/2,_=e/2,g=e/4,d=p+_/2,x=L=>m+h+(g-2*h)*(1-(L-Ri[0])/(Ri[1]-Ri[0])),v=L=>d+L/(Math.PI*2)*(_-2*h);n.fillStyle=t.skin,n.fillRect(p,m,_,g);const b=(L,y)=>{L&&(n.save(),n.globalCompositeOperation=y,n.drawImage(L,p,m,_,g),n.restore())};if(b(t.headDetail,"soft-light"),t.face)b(t.face,"source-over");else{const L=_/256;for(const y of[-1,1]){const M=v(y*.415),F=x(1.703);n.fillStyle="#f4efe9",n.beginPath(),n.ellipse(M,F,5*L,2.2*L,0,0,7),n.fill(),n.fillStyle="#2a1a12",n.beginPath(),n.arc(M,F,2.1*L,0,7),n.fill(),n.strokeStyle=xn(t.skin,"#1a0f0a",.7),n.lineWidth=1.3*L,n.lineCap="round",n.beginPath(),n.moveTo(M-5.4*L,F-1.4*L),n.quadraticCurveTo(M,F-3.6*L,M+5.4*L,F-1.4*L),n.stroke(),n.strokeStyle=xn(t.hair,"#120c08",.3),n.lineWidth=2.6*L,n.beginPath(),n.moveTo(v(y*.19),x(1.722)),n.quadraticCurveTo(v(y*.42),x(1.731),v(y*.66),x(1.722)),n.stroke()}n.strokeStyle=xn(t.skin,"#5a1f1a",.55),n.lineWidth=1.6*L,n.beginPath(),n.moveTo(v(-.21),x(1.628)),n.quadraticCurveTo(v(0),x(1.624),v(.21),x(1.628)),n.stroke()}if(b(t.beard,"source-over"),t.scalp){const L=py(t.scalp,_,g),y=Ee(_,g),M=y.getContext("2d");M.fillStyle=t.hair,M.fillRect(0,0,_,g),M.globalCompositeOperation="destination-in",M.drawImage(L,0,0),n.drawImage(y,p,m)}else{const L=[[0,1.758],[.45,1.757],[.8,1.748],[1,1.722],[1.12,1.69],[1.2,1.668],[1.34,1.664],[1.42,1.7],[1.62,1.712],[1.86,1.69],[2.1,1.655],[2.5,1.632],[Math.PI,1.628]];n.fillStyle=t.hairStyle==="buzz"?xn(t.hair,t.skin,.28):t.hair,n.beginPath(),n.moveTo(p,m);for(let y=L.length-1;y>=0;y--)n.lineTo(v(-L[y][0]),x(L[y][1]));for(let y=1;y<L.length;y++)n.lineTo(v(L[y][0]),x(L[y][1]));n.lineTo(p+_,m),n.closePath(),n.fill()}{const L=e/2,y=e/2,M=e/4,F=e/4,P=t.hairStyle==="buzz"?xn(t.hair,t.skin,.28):t.hair;n.fillStyle=P,n.fillRect(L,y,M,F),t.hairStrands&&(n.save(),n.globalCompositeOperation="soft-light",n.drawImage(dy(t.hairStrands),L,y,M,F),n.restore());const X=e*.75;if(t.eyes)n.drawImage(t.eyes,X,y,M,F);else{const w=X+M/2,U=y+F/2,I=M*.42,k=M*.2,B=n.createRadialGradient(w,U,k,w,U,I*1.05);B.addColorStop(0,"#efebe6"),B.addColorStop(.6,"#ddd5ce"),B.addColorStop(1,"#b89d94"),n.fillStyle=B,n.fillRect(X,y,M,F);const G=t.eyeColor||"#6a4428",j=n.createRadialGradient(w,U,k*.3,w,U,k);j.addColorStop(0,G),j.addColorStop(.72,xn(G,"#1a0f08",.4)),j.addColorStop(1,"#140c08"),n.fillStyle=j,n.beginPath(),n.arc(w,U,k,0,7),n.fill(),n.fillStyle="#080504",n.beginPath(),n.arc(w,U,k*.4,0,7),n.fill(),n.fillStyle="rgba(255,255,255,0.9)",n.beginPath(),n.arc(w-k*.34,U-k*.36,k*.17,0,7),n.fill(),n.fillStyle="rgba(255,255,255,0.35)",n.beginPath(),n.arc(w+k*.3,U+k*.34,k*.1,0,7),n.fill()}}const A=!!t.gk,C=t.sleeve||a,T={skin:t.skin,hair:t.hairStyle==="buzz"?xn(t.hair,t.skin,.28):t.hair,shorts:t.shorts,socks:t.socks,boots:t.boots||"#f2f2f2",sleeve:C,cuff:l,upperArm:A||t.longSleeve?C:t.skin,forearm:A||t.longSleeve?C:t.skin,hand:A?t.glove||"#f4f4f4":t.skin,shortsTrim:t.shortsTrim||t.shorts,sockTrim:t.sockTrim||t.socks,ear:xn(t.skin,"#7a3b2a",.12),bootSole:t.bootSole||xn(t.boots||"#f2f2f2","#1a1a1a",.55),bootAccent:t.bootAccent||xn(t.boots||"#f2f2f2","#1a1a1a",.25),spare:"#808080"};return La.forEach((L,y)=>{n.fillStyle=T[L]||"#ff00ff",n.fillRect(y%8*e/8,(y<8?.75:.875)*e,e/8,e/8)}),i}let yf=typeof document>"u"||!document.fonts?Promise.resolve():document.fonts.load(xf(64)).catch(()=>{}),Mf=!1;yf.then(()=>{Mf=!0});const es={shirt:.74,head:.56,hairtex:.5,eyes:.1,skin:.58,hair:.5,shorts:.68,socks:.9,boots:.32,sleeve:.74,cuff:.74,upperArm:.58,forearm:.58,hand:.6,shortsTrim:.68,sockTrim:.9,ear:.56,bootSole:.7,bootAccent:.4,spare:.8},Ro=new Map;function my({flipY:i=!0,gk:t=!1,longSleeve:e=!1}={}){const n=`${i}|${t}|${e}`;if(Ro.has(n))return Ro.get(n);const s=256,r=Ee(s,s),a=r.getContext("2d"),o=(h,u,f,p,m)=>{const _=Math.round(h*255);a.fillStyle=`rgb(${_},${_},${_})`,a.fillRect(u,f,p,m)};o(es.shirt,0,0,s,s/2),o(es.head,0,s/2,s/2,s/4),o(es.hairtex,s/2,s/2,s/4,s/4),o(es.eyes,s*.75,s/2,s/4,s/4);const l=h=>(t||e)&&(h==="upperArm"||h==="forearm")?es.sleeve:t&&h==="hand"?.8:es[h];La.forEach((h,u)=>o(l(h),u%8*s/8,(u<8?.75:.875)*s,s/8,s/8));const c=new ef(r);return c.flipY=i,c.colorSpace=Je,c.generateMipmaps=!1,c.minFilter=Ke,Ro.set(n,c),c}function gy(i,t=512){const e=Ee(t,t);Kh(e,i);const n=He(e);return Mf||yf.then(()=>{Kh(e,i),n.needsUpdate=!0}),n}const Jh=new Wt,Gs=new D,Sf=["hipsRx","hipsRy","hipsRz","spineRx","spineRy","spineRz","chestRx","chestRy","chestRz","neckRx","neckRy","headRx","headRy","armLx","armLy","armLz","foreL","armRx","armRy","armRz","foreR","legLx","legLy","legLz","shinL","footL","flatL","legRx","legRy","legRz","shinR","footR","flatR"],Y=Object.fromEntries(Sf.map((i,t)=>[i,t])),ns=Sf.length,_y=[["armLx","armRx"],["armLy","armRy"],["armLz","armRz"],["foreL","foreR"],["legLx","legRx"],["legLy","legRy"],["legLz","legRz"],["shinL","shinR"],["footL","footR"],["flatL","flatR"]],vy=["hipsRy","hipsRz","spineRy","spineRz","chestRy","chestRz","neckRy","headRy"],Ks=Math.PI*2,Kn=(i,t,e)=>Math.max(t,Math.min(e,i)),Ye=(i,t,e)=>{const n=Kn((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ve=(i,t,e)=>i+(t-i)*e,Jr=[.9,3.2,6,8.6],Co={thA:[.34,.46,.62,.7],thO:[.02,.12,.22,.28],knS:[1,1.35,1.8,2.1],knT:[.12,.3,.38,.44],lean:[.03,.1,.17,.25],arA:[.3,.55,.85,1.05],elb:[.35,1.25,1.5,1.55],pY:[.07,.1,.14,.17],air:[0,.015,.03,.04],heel:[1,.6,.2,0],fs:[0,.26,.35,.4],ft:[1.12,1,.97,.95]};function xy(i,t){let e=0;for(;e<2&&i>Jr[e+1];)e++;const n=Kn((i-Jr[e])/(Jr[e+1]-Jr[e]),0,1);for(const s in Co)t[s]=Ve(Co[s][e],Co[s][e+1],n);return t}const Zh=i=>1.25+.37*i,ia=i=>(i%Ks+Ks)%Ks/Math.PI,tl=(i,t)=>i>=t.fs&&i<=t.ft;function Qh(i,t,e,n,s){const r=ia(e);if(tl(r,n)){const a=(r-n.fs)/(n.ft-n.fs);i[Y["leg"+t+"x"]]=n.thO+n.thA*Math.cos(Math.PI*r),i[Y["shin"+t]]=.5*n.knT+.5*n.knT*Math.sin(Math.PI*a)+s,i[Y["flat"+t]]=1,i[Y["foot"+t]]=.3*n.heel*(1-Ye(0,.18,a))-.7*Ye(.6,1,a)}else{const a=(r>n.ft?r-n.ft:r+2-n.ft)/(2+n.fs-n.ft),o=1-Ye(0,.2,a),l=Ye(.78,1,a),c=r>n.ft?r:r+2,h=c+.16*Math.sin(Math.PI*Kn((c-n.ft)/(2-n.ft),0,1));i[Y["leg"+t+"x"]]=n.thO+n.thA*Math.cos(Math.PI*h),i[Y["shin"+t]]=.5*n.knT+n.knS*Math.sin(Math.PI*a**.72)+s*l,i[Y["flat"+t]]=o+l,i[Y["foot"+t]]=-.7*o-.35*(1-o)*(1-l)+.3*n.heel*l}}const tu=(i,t)=>{if(t<=0||t>=i.length-1)return 0;const e=i[t][0]-i[t-1][0],n=i[t+1][0]-i[t][0],s=(i[t][1]-i[t-1][1])/e,r=(i[t+1][1]-i[t][1])/n;if(s*r<=0)return 0;const a=2*n+e,o=n+2*e;return(a+o)/(a/s+o/r)},yy=(i,t)=>{const e=t.length;if(i<=t[0][0])return t[0][1];if(i>=t[e-1][0])return t[e-1][1];let n=1;for(;t[n][0]<i;)n++;const[s,r]=t[n-1],[a,o]=t[n],l=a-s,c=(i-s)/l,h=c*c,u=h*c;return(2*u-3*h+1)*r+(u-2*h+c)*l*tu(t,n-1)+(-2*u+3*h)*o+(u-h)*l*tu(t,n)},My={shot:i=>({dur:.92,hit:.33,gate:1.45,ground:[[.05,"air",.025],[.13,"L"],[.45,"air",.045*i],[.6,"R"],[.76,"both"]],k:{legRx:[[0,.2],[.08,-.35],[.13,-.55],[.22,-.65-.2*i],[.28,-.1],[.33,.5],[.44,.85+.75*i],[.52,1.1],[.6,.32],[.76,.1],[.92,.15]],shinR:[[0,.3],[.08,.5],[.13,1],[.22,1.5+.45*i],[.28,1.75],[.33,1.1],[.44,.4],[.52,.55],[.6,.35],[.76,.45],[.92,.3]],footR:[[0,0],[.08,-.5],[.22,-.6],[.28,-.55],[.33,-.25],[.38,-.4],[.44,-.55],[.52,-.3],[.6,.12],[.7,0]],flatR:[[.56,0],[.62,1]],legRz:[[0,.03],[.22,.12],[.33,.02],[.44,-.1],[.6,.03]],legRy:[[0,0],[.22,.15],[.33,.05],[.6,0]],legLx:[[0,.45],[.08,.55],[.13,.42],[.22,.25],[.33,.05],[.44,-.15],[.52,-.4],[.6,-.35],[.76,.25],[.92,.1]],shinL:[[0,.9],[.08,.35],[.13,.15],[.22,.38],[.33,.38],[.44,.3],[.52,.9],[.6,1],[.76,1.2],[.92,.4]],footL:[[0,-.2],[.08,.15],[.13,.1],[.18,0],[.38,0],[.5,-.45],[.6,-.5],[.76,-.2],[.92,0]],flatL:[[.11,0],[.17,1],[.38,1],[.48,0]],legLz:[[0,.05]],legLy:[[0,.12]],hipsRy:[[0,-.05],[.13,-.2],[.22,-.35*i],[.28,-.05],[.33,.18],[.44,.42*i],[.6,.2],[.92,0]],hipsRx:[[0,0],[.13,.04],[.22,.02],[.33,-.05],[.44,-.03],[.92,0]],hipsRz:[[0,0],[.22,.06],[.33,.08],[.6,0],[.92,0]],spineRx:[[0,-.05],[.13,.04],[.22,.05],[.33,-.07],[.44,-.03],[.6,-.06],[.92,-.04]],chestRx:[[0,-.05],[.13,.03],[.22,.04],[.33,-.05],[.44,-.02],[.6,-.05],[.92,-.04]],spineRy:[[0,0],[.22,-.06],[.33,.04],[.44,.08],[.6,.03],[.92,0]],chestRy:[[0,0],[.22,-.12],[.33,.08],[.44,.15],[.6,.05],[.92,0]],spineRz:[[0,0],[.22,-.06],[.33,-.08],[.6,0],[.92,0]],chestRz:[[0,0],[.22,-.05],[.33,-.04],[.6,0]],neckRx:[[0,.1],[.13,-.15],[.22,-.25],[.33,-.32],[.44,-.18],[.6,.05],[.92,.1]],headRx:[[0,.04],[.22,-.1],[.33,-.12],[.5,0],[.92,.04]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.13,-.1],[.22,-.2],[.33,.15],[.44,-.35],[.6,-.2],[.76,.2],[.92,0]],armLz:[[0,.2],[.13,.8],[.22,1.3],[.33,.95],[.44,.6],[.6,.45],[.92,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.13,.6],[.22,.35],[.33,.5],[.44,.7],[.6,.9],[.92,1]],armRx:[[0,.3],[.13,-.2],[.22,-.45],[.33,-.25],[.44,.35],[.6,.25],[.76,-.2],[.92,0]],armRz:[[0,.15],[.22,.35],[.33,.3],[.44,.25],[.92,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.22,.5],[.33,.55],[.44,.8],[.92,1]]}}),pass:i=>({dur:.66,hit:.24,gate:1.45,ground:[[.04,"air",.015],[.11,"L"],[.4,"both"]],k:{legRx:[[0,.2],[.06,-.15],[.11,-.3],[.18,-.3-.15*i],[.24,.2],[.34,.3+.25*i],[.48,.2],[.66,.15]],shinR:[[0,.3],[.06,.5],[.11,.6],[.18,.62],[.24,.56],[.34,.45],[.48,.38],[.66,.3]],footR:[[0,0],[.11,.1],[.18,.2],[.34,.2],[.44,.05],[.66,0]],flatR:[[.36,0],[.42,1]],legRy:[[0,.05],[.11,.3],[.18,.95],[.3,1],[.4,.85],[.5,.2],[.66,.05]],legRz:[[0,.03],[.18,.15],[.24,.12],[.34,.06],[.5,.03]],legLx:[[0,.45],[.06,.5],[.11,.35],[.18,.18],[.24,.05],[.34,-.05],[.48,-.15],[.66,.05]],shinL:[[0,.9],[.06,.3],[.11,.18],[.18,.3],[.24,.3],[.34,.28],[.48,.4],[.66,.3]],footL:[[0,-.2],[.06,.12],[.11,.1],[.16,0],[.4,0],[.48,-.2],[.66,0]],flatL:[[.09,0],[.15,1]],legLz:[[0,.04]],legLy:[[0,.1]],hipsRy:[[0,-.03],[.11,-.1],[.18,-.18],[.24,.05],[.34,.2],[.5,.08],[.66,0]],hipsRx:[[0,0],[.24,-.05],[.66,0]],hipsRz:[[0,0],[.24,.05],[.66,0]],spineRx:[[0,-.05],[.24,-.08],[.66,-.03]],chestRx:[[0,-.05],[.24,-.07],[.66,-.03]],spineRy:[[0,0],[.18,-.04],[.34,.06],[.66,0]],chestRy:[[0,0],[.18,-.06],[.34,.08],[.66,0]],spineRz:[[0,0]],chestRz:[[0,0]],neckRx:[[0,.08],[.11,-.15],[.24,-.3],[.4,-.05],[.66,.06]],headRx:[[0,.03],[.24,-.1],[.4,0],[.66,.03]],neckRy:[[0,0]],headRy:[[0,0]],armLx:[[0,-.3],[.11,0],[.18,.1],[.34,-.2],[.66,0]],armLz:[[0,.2],[.11,.45],[.18,.6],[.34,.45],[.66,.18]],armLy:[[0,0]],foreL:[[0,1.2],[.18,.5],[.66,.9]],armRx:[[0,.3],[.11,-.1],[.18,-.25],[.34,.2],[.66,0]],armRz:[[0,.15],[.18,.35],[.34,.25],[.66,.15]],armRy:[[0,0]],foreR:[[0,1.2],[.18,.55],[.66,.9]]}})},eu=[[0,-.08,.066],[0,-.08,-.11],[0,-.058,-.196]];class Sy{constructor(t,e){this.root=t,this.B=e,this.p=new Float32Array(ns),this.q=new Float32Array(ns),this.g={},this.phase=0,this.t=Math.random()*10,this.v=0,this.vs=0,this.acc=0,this.turn=0,this.yaw=t.rotation.y;const n=e.hips.position.y,s=-e.legL.position.y,r=-e.shinL.position.y,a=-e.footL.position.y;this.dim={hy:n,L1:r,L2:a,base:n-s-r-a+s},this.mode="move",this.jw=0,this.gw=0,this.k=null,this.onKick=null,this.y=n,this.yT=n,this._slide=new D,this.lock=null,this.yA=n;for(const o of["armL","armR","legL","legR"])e[o].rotation.order="XZY";e.hips.rotation.order="YXZ"}kick({type:t="shot",foot:e="R",power:n=1}={}){const s=My[t](Kn(n,.3,1)),r=e==="L";let a=0;if(this.vs>1.2){const o=ia(this.phase+(r?Math.PI:0)),l=s.gate-.1,c=s.gate+.3;(o<l||o>c)&&(a=((s.gate-o)%2+2)%2*Math.PI/(Ks*this.vs/Zh(this.vs))),a>.35&&(a=0)}return this.k={t:-a,d:s,left:r,done:!1,seg:-1},this.lock=null,a+s.hit}get slide(){return this._slide}instep(t="R",e=new D){return this.root.updateMatrixWorld(!0),e.set(0,-.045,-.1).applyMatrix4(this.B["foot"+t].matrixWorld)}get kicking(){return!!this.k}update(t,e=0){var F;const n=this.p,s=this.B;if(t>0){this.acc+=((e-this.v)/t-this.acc)*Math.min(1,t*6);let P=this.root.rotation.y-this.yaw;P=Math.atan2(Math.sin(P),Math.cos(P)),this.turn+=(Kn(P/t,-6,6)-this.turn)*Math.min(1,t*5)}this.yaw=this.root.rotation.y,this.v=e,this.t+=t,this.vs+=(e-this.vs)*Math.min(1,t*8);const r=this.vs,a=this.t;this.phase+=Ks*e*t/Zh(Math.max(e,.6));const o=this.phase,l=Math.cos(o),c=Math.sin(o),h=Ye(2,9,-this.acc)*Ye(.5,3,r+1),u=Ye(2,7,this.acc),f=Ye(.15,1.1,r),p=Ye(1.6,5,r),m=xy(r,this.g);m.thA*=1-.3*h,m.thO+=.07*u,n.fill(0),Qh(n,"L",o,m,.3*h),Qh(n,"R",o+Math.PI,m,.3*h);const _=m.lean+.16*u-.2*h;n[Y.hipsRx]=-.3*_,n[Y.spineRx]=-.35*_,n[Y.chestRx]=-.35*_,n[Y.neckRx]=.4*_,n[Y.headRx]=.2*_,n[Y.hipsRy]=-m.pY*l,n[Y.spineRy]=.9*m.pY*l,n[Y.chestRy]=.9*m.pY*l,n[Y.hipsRz]=-.035*c,n[Y.spineRz]=.025*c;const g=-m.arA*l,d=m.arA*l,x=.45+.3*Ye(4,8,r);if(n[Y.armLx]=(g>0?g*x:g)-.1*p,n[Y.armRx]=(d>0?d*x:d)-.1*p,n[Y.foreL]=m.elb*(1+.28*(g/m.arA)),n[Y.foreR]=m.elb*(1+.28*(d/m.arA)),n[Y.armLz]=n[Y.armRz]=.13+.05*p+.3*h,n[Y.armLy]=.3*p*Math.max(0,g),n[Y.armRy]=.3*p*Math.max(0,d),f<1){const P=this.q,X=Math.sin(a*1.7),w=Math.sin(a*.43);P.fill(0),P[Y.legLx]=.05+.01*w,P[Y.legRx]=-.02-.01*w,P[Y.shinL]=.1,P[Y.shinR]=.05,P[Y.flatL]=P[Y.flatR]=1,P[Y.legLz]=P[Y.legRz]=.035,P[Y.legLy]=P[Y.legRy]=.12,P[Y.hipsRz]=.015*w,P[Y.spineRz]=-.012*w,P[Y.chestRx]=.012*X,P[Y.spineRx]=-.02,P[Y.neckRy]=.1*Math.sin(a*.31),P[Y.headRy]=.08*Math.sin(a*.31),P[Y.armLx]=.04,P[Y.armRx]=-.02,P[Y.armLz]=P[Y.armRz]=.14+.012*X,P[Y.foreL]=.24,P[Y.foreR]=.2,P[Y.armLy]=P[Y.armRy]=.25;for(let U=0;U<ns;U++)n[U]=Ve(P[U],n[U],f)}this.jw+=((this.mode==="jockey"?1:0)-this.jw)*Math.min(1,t*7+(t===0?1:0)),this.gw+=((this.mode==="gk"?1:0)-this.gw)*Math.min(1,t*7+(t===0?1:0));const v=Math.max(this.jw,this.gw);if(v>.001){const P=this.q,X=this.gw/(this.jw+this.gw),w=Math.sin(a*3.1)*.03,U=.5*f;P.fill(0),P[Y.legLx]=.58+w+U*.3*l,P[Y.legRx]=.5+w-U*.3*l,P[Y.shinL]=.95+2*w+U*.3*Math.max(0,-c),P[Y.shinR]=.85+2*w+U*.3*Math.max(0,c),P[Y.flatL]=P[Y.flatR]=1,P[Y.legLz]=P[Y.legRz]=Ve(.26,.34,X),P[Y.legLy]=P[Y.legRy]=.2,P[Y.hipsRx]=-.12,P[Y.spineRx]=-.2,P[Y.chestRx]=-.14,P[Y.neckRx]=.3,P[Y.headRx]=.12,P[Y.armLx]=Ve(.2,.55,X),P[Y.armRx]=Ve(.3,.55,X),P[Y.armLz]=Ve(.55,.5,X),P[Y.armRz]=Ve(.5,.5,X),P[Y.foreL]=Ve(.95,1,X),P[Y.foreR]=Ve(1,1,X),P[Y.armLy]=P[Y.armRy]=Ve(.2,-.2,X);for(let I=0;I<ns;I++)n[I]=Ve(n[I],P[I],v)}if(this.k&&(this.k.t+=t)>0){const P=this.k,X=P.d,w=this.q;!P.done&&P.t>=X.hit&&(P.done=!0,(F=this.onKick)==null||F.call(this,P));const U=Ye(0,.09,P.t)*(1-Ye(X.dur-.2,X.dur,P.t));for(let I=0;I<ns;I++)w[I]=n[I];for(const I in X.k)w[Y[I]]=yy(P.t,X.k[I]);if(P.left){for(const[I,k]of _y){const B=w[Y[I]];w[Y[I]]=w[Y[k]],w[Y[k]]=B}for(const I of vy)w[Y[I]]=-w[Y[I]]}for(let I=0;I<ns;I++)n[I]=Ve(n[I],w[I],U);P.t>=X.dur&&(this.k=null)}const b=Kn(this.turn*r*.035,-.32,.32);s.hips.rotation.set(n[Y.hipsRx],n[Y.hipsRy],n[Y.hipsRz]+b),s.spine.rotation.set(n[Y.spineRx],n[Y.spineRy],n[Y.spineRz]),s.chest.rotation.set(n[Y.chestRx],n[Y.chestRy],n[Y.chestRz]-b*.4),s.neck.rotation.set(n[Y.neckRx],n[Y.neckRy],-b*.4),s.head.rotation.set(n[Y.headRx],n[Y.headRy],0),s.armL.rotation.set(n[Y.armLx],-n[Y.armLy],-n[Y.armLz]),s.armR.rotation.set(n[Y.armRx],n[Y.armRy],n[Y.armRz]),s.foreL.rotation.x=n[Y.foreL],s.foreR.rotation.x=n[Y.foreR],s.legL.rotation.set(n[Y.legLx],n[Y.legLy],-n[Y.legLz]),s.legR.rotation.set(n[Y.legRx],-n[Y.legRy],n[Y.legRz]),s.shinL.rotation.x=-n[Y.shinL],s.shinR.rotation.x=-n[Y.shinR],s.footL.rotation.x=n[Y.flatL]*(n[Y.shinL]-n[Y.legLx]-n[Y.hipsRx])+n[Y.footL],s.footR.rotation.x=n[Y.flatR]*(n[Y.shinR]-n[Y.legRx]-n[Y.hipsRx])+n[Y.footR];const A=this.plant();let C=A;this._slide.set(0,0,0);const T=this.k&&this.k.t>0?this.groundMode():null;if(T){const P=this.k;if(T.side)this.y=C=this.plant(T.side),s.hips.position.y=C,this.footLock(T.side,T.i);else if(T.air){P.seg!==T.i&&(P.seg=T.i,this.yA=this.y);const X=Kn((P.t-T.t0)/(T.t1-T.t0),0,1),w=T.next?this.plant(T.next):A;this.y=C=Math.max(A,Ve(this.yA,w,Ye(0,1,X))+T.hop*Math.sin(Math.PI*X)),this.lock=null}else this.lock=null,this.y=t>0?Math.max(A,this.y+(A-this.y)*Math.min(1,t*20)):A;T.side&&(P.seg=T.i),s.hips.position.y=this.y,this.yT=this.y;return}this.lock=null;const L=ia(o),y=ia(o+Math.PI);if(f>.5&&v<.5&&!(this.k&&this.k.t>0)&&!tl(L,m)&&!tl(y,m)){const P=L>m.ft&&L<1+m.fs?L:y,X=Kn((P-m.ft)/(1+m.fs-m.ft),0,1),w=m.thO+m.thA*Math.cos(Math.PI*m.fs)+n[Y.hipsRx],U=this.dim.base+this.dim.L1*Math.cos(w)+this.dim.L2*Math.cos(w-.5*m.knT);C=Math.max(A,Ve(this.yT,U,X)+m.air*Math.sin(Math.PI*X))}else this.yT=A;this.y=t>0?Math.max(A,this.y+(C-this.y)*Math.min(1,t*30)):C,s.hips.position.y=this.y}groundMode(){var h,u;const t=this.k,e=t.d.ground,n=f=>t.left&&(f==="L"||f==="R")?f==="L"?"R":"L":f;let s=-1;for(let f=0;f<e.length;f++)t.t>=e[f][0]&&(s=f);if(s<0)return null;const[r,a,o=0]=e[s],l=((h=e[s+1])==null?void 0:h[0])??t.d.dur,c=(u=e[s+1])==null?void 0:u[1];return a==="both"?{i:s,both:!0}:a==="air"?{i:s,air:!0,t0:r,t1:l,hop:o,next:c==="L"||c==="R"?n(c):null}:{i:s,side:n(a)}}footLock(t,e){this.root.updateMatrixWorld(!0),Gs.set(...eu[1]).applyMatrix4(this.B["foot"+t].matrixWorld),!this.lock||this.lock.seg!==e?this.lock={seg:e,side:t,x:Gs.x,z:Gs.z}:this._slide.set(Gs.x-this.lock.x,0,Gs.z-this.lock.z)}plant(t){const e=this.B;let n=9;e.hips.position.y=this.dim.hy,e.hips.updateMatrix();for(const s of t?[t]:["L","R"]){const r=e["leg"+s],a=e["shin"+s],o=e["foot"+s];r.updateMatrix(),a.updateMatrix(),o.updateMatrix(),Jh.multiplyMatrices(e.hips.matrix,r.matrix).multiply(a.matrix).multiply(o.matrix);const l=Jh.elements;for(const[c,h,u]of eu)n=Math.min(n,l[1]*c+l[5]*h+l[9]*u+l[13])}return this.dim.hy-n}}let Lo=null;function by(){if(!Lo){const t=Ee(64,64),e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"rgba(0,0,0,0.55)"),n.addColorStop(.6,"rgba(0,0,0,0.22)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),Lo=He(t)}const i=new ie(new mn(1.1,.8).rotateX(-Math.PI/2),new dn({map:Lo,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.6}));return i.position.y=.022,i.renderOrder=1,i}function bf(i){const t=new bi,{list:e,by:n}=fy(),s=new Fn({map:gy(i,i.res||256),roughness:1,roughnessMap:my({gk:!!i.gk,longSleeve:!!i.longSleeve}),metalness:0,envMapIntensity:i.envIntensity??.45});i.envMap&&(s.envMap=i.envMap);const r=new Kv(uy(i.hairStyle||"short"),s);r.add(n.hips),r.bind(new Sl(e)),r.castShadow=!0,r.frustumCulled=!0,r.boundingSphere=new _n(new D(0,.9,0),1.5);const a=(i.height||1.8)/1.8,o=a*(i.build||1);r.scale.set(o,a,o),t.add(r,by()),t.position.set(i.x||0,0,i.z||0);const l=new Sy(t,n);return t.userData={anim:l,bones:n,mesh:r},l.update(0,0),t}const Sn={white:{shirt:"#f4f6fa",trim:"#8f0f24",sleeve:"#8f0f24",shorts:"#f4f6fa",shortsTrim:"#8f0f24",socks:"#8f0f24",sockTrim:"#f4f6fa",ink:"#8f0f24"},red:{shirt:"#d0111f",trim:"#1a1a1e",shorts:"#f4f4f4",shortsTrim:"#d0111f",socks:"#1a1a1e",sockTrim:"#d0111f",ink:"#ffffff"},keeper:{shirt:"#e3c21a",trim:"#1a1a1e",shorts:"#1a1a1e",socks:"#e3c21a",sockTrim:"#1a1a1e",ink:"#1a1a1e",gk:1},keeper2:{shirt:"#2e7d32",trim:"#0f2a12",shorts:"#2e7d32",socks:"#2e7d32",ink:"#f4f6fa",gk:1}},el=[{id:"short",name:"ショート",scalp:"full",strands:"straight"},{id:"volume",name:"アップバング",scalp:"full",strands:"straight"},{id:"fade",name:"フェード",scalp:"fade",strands:"straight"},{id:"twoblock",name:"ツーブロック",scalp:"fade",strands:"straight"},{id:"mash",name:"マッシュ",scalp:"full",strands:"straight"},{id:"curly",name:"パーマ",scalp:"full",strands:"curly"},{id:"mohawk",name:"ソフトモヒカン",scalp:"full",strands:"straight"},{id:"buzz",name:"ぼうず",scalp:"buzz",strands:null}],nu=[{id:"black",name:"黒",hex:"#17130f"},{id:"darkbrown",name:"こげ茶",hex:"#2e1f15"},{id:"brown",name:"茶",hex:"#553a24"},{id:"lightbrown",name:"明るい茶",hex:"#86603a"},{id:"blond",name:"金",hex:"#cfae6c"},{id:"ash",name:"アッシュ",hex:"#a39c92"},{id:"red",name:"赤茶",hex:"#74301f"}],Ey=[{id:"a",name:"標準"},{id:"b",name:"シャープ"},{id:"c",name:"やわらか"},{id:"d",name:"がっしり"},{id:"e",name:"彫りが深い"},{id:"f",name:"厚いくちびる"}],Po=[{id:"light",name:"明るい",hex:"#e8c4a0"},{id:"fair",name:"やや明るい",hex:"#e2b48e"},{id:"medium",name:"ふつう",hex:"#d9a77f"},{id:"tan",name:"日焼け",hex:"#c99672"},{id:"brown",name:"褐色",hex:"#a9744f"},{id:"dark",name:"濃い",hex:"#7c4f35"}],wy=i=>el.find(t=>t.id===i)||el[0];function Ef(i,t={}){const e=(l,c)=>{let h=i()*c.reduce((u,f)=>u+f,0);for(let u=0;u<l.length;u++)if(h-=c[u],h<0)return l[u];return l[0]},n=e(Ey,[30,20,18,16,8,8]).id,s=n==="e"||n==="f",r=n==="f"?e(Po,[0,0,1,3,10,10]):n==="e"?e(Po,[8,8,5,4,2,0]):e(Po,[3,8,12,7,1,0]),a=s?e(nu,[8,6,5,3,3,1,1]):e(nu,[40,22,12,6,5,3,2]),o=e(el,n==="f"?[4,2,8,2,0,8,3,8]:[20,14,12,14,12,7,6,5]);return{faceShape:n,skin:r.hex,hair:a.hex,hairStyle:o.id,...t}}const nl="./models/";let pn=null;const pi=i=>new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error(i)),n.src=nl+i});async function wf(){if(pn)return pn;const{loadPlayerModel:i,playerFromGLTF:t}=await zn(async()=>{const{loadPlayerModel:u,playerFromGLTF:f}=await import("./gltfPlayer-BvyLXJcl.js");return{loadPlayerModel:u,playerFromGLTF:f}},[],import.meta.url),[e,n,s,r,a,o,l,c,h]=await Promise.all([i(nl+"player.glb"),i(nl+"player_hi.glb").catch(()=>null),pi("face_01.png"),pi("head_detail.png"),pi("scalp_full.png"),pi("scalp_fade.png"),pi("scalp_buzz.png"),pi("hair_strands.png"),pi("hair_strands_curly.png")]);return pn={game:e,hi:n||e,make:t,images:{face:s,headDetail:r},scalp:{full:a,fade:o,buzz:l},strands:{straight:c,curly:h}},pn}function Tf(i,t="game"){if(!pn)return bf(i);const e=wy(i.hairStyle);return pn.make(t==="hi"?pn.hi:pn.game,{res:t==="far"?512:1024,...i,hairStyle:e.id,...pn.images,scalp:pn.scalp[e.scalp],hairStrands:e.strands?pn.strands[e.strands]:null,lod:t==="far"})}const Ty=Object.freeze(Object.defineProperty({__proto__:null,loadModels:wf,spawnPlayer:Tf},Symbol.toStringTag,{value:"Module"})),il=()=>{const{w:i,h:t}=Ma();return i/t},Do=13172526,Io=(i,t=.95)=>new dn({color:i,transparent:!0,opacity:t,depthWrite:!1,fog:!1,side:Ie,toneMapped:!1});function Si(i,t,e,n,s,r={},a="far"){const o=Tf({...t,num:e,x:n,z:s,...Ef(ve),boots:["#e9e9e9","#f5c451","#30d5c8","#111111"][ve()*4|0],height:1.72+ve()*.16,build:.96+ve()*.09,...r},a);return i.add(o),o}const Js=(i,t,e)=>{i.rotation.y=Math.atan2(-0,-e)};function Af(i){const t=Ee(128,64),e=t.getContext("2d");e.fillStyle="#fafafa",e.fillRect(0,0,128,64),e.fillStyle="#1b1b1f";for(let s=0;s<9;s++)e.beginPath(),e.arc(s*37%128,10+s*23%50,7,0,7),e.fill();const n=new ie(new Rl(.11,20,14),new Fn({map:He(t),roughness:.4}));return n.castShadow=!0,i.add(n),n}function Ay(i){const t=new bi,e=new ie(new Tl(.7,.8,48).rotateX(-Math.PI/2),Io(Do));e.position.y=.05,t.add(e);const n=new of,s=.5;n.moveTo(0,s),n.lineTo(s,-s*.35),n.lineTo(s*.45,-s*.35),n.lineTo(0,s*.25),n.lineTo(-s*.45,-s*.35),n.lineTo(-s,-s*.35),n.closePath();const r=new ie(new Al(n).rotateX(-Math.PI/2),Io(Do));r.position.set(0,.06,-1.35),t.add(r);const a=new ie(new wl(.12,.22,3).rotateX(Math.PI),Io(Do));return a.position.y=2.2,t.add(a),t.renderOrder=5,i.add(t),t}const Zr=(i,t)=>Math.atan2(-i,-t);function Uo(i,t,e,n=7){let s=t-i.rotation.y;s=Math.atan2(Math.sin(s),Math.cos(s)),i.rotation.y+=s*Math.min(1,e*n)}const sl={name:"YUTY",skin:"#d9a77f",hair:"#17130f",hairStyle:"short",faceShape:"a",boots:"#f2f2f2",height:1.8,build:1,res:1024};function Ry(i){gf(12345);const t=new Ml,e=vf(t,{quality:i});let n=Si(t,Sn.white,30,0,6,{...sl,res:2048},"hi");Js(n,0,-1),Af(t).position.set(.3,.11,5.45),e.aimLight(0,0);const r=new Ue(66,il(),.3,600);let a="title",o=0,l=0,c=null,h={top:0,bottom:.4};const u=(f,p)=>{if(n.userData.anim.update(f,0),r.aspect=il(),a==="title")r.clearViewOffset(),r.fov=66,r.position.set(.75+Math.sin(p*.11)*.25,1.35+Math.sin(p*.07)*.08,9.6+Math.sin(p*.09)*.25),r.lookAt(-.15+Math.sin(p*.05)*.6,3.6,-30);else{l+=f*.25,o+=(Math.sin(l)*.5-o)*Math.min(1,f*2);const[m,_,g]=a==="face"?[.42,1.66,26]:[2.05,.98,30],d=Math.max(.2,h.bottom-h.top-.06),x=m/(.86*d*2*Math.tan(g*Math.PI/360));r.fov=g,r.position.set(Math.sin(o)*x,_+(a==="face"?.02:.12),6-Math.cos(o)*x),r.lookAt(0,_,6);const v=1e3,b=Math.round(v/r.aspect),A=(h.top+h.bottom)/2+.02;r.setViewOffset(v,b,0,Math.round((.5-A)*b),v,b)}r.updateProjectionMatrix()};return u(0,0),{scene:t,camera:r,update:u,view(f,p){a=f,p&&(h=p)},setMe(f){const p=JSON.stringify(f);p!==c&&(c=p,t.remove(n),n=Si(t,Sn.white,30,0,6,{...sl,...f,res:2048},"hi"),Js(n,0,-1))}}}function Cy(i,t,e){gf(777);const n=new Ml,s=vf(n,{quality:i}),r=Si(n,Sn.white,30,0,10,sl,"game"),a=Af(n),o=Ay(n),l=[[-21,-8],[20,-4],[3,-16],[-9,18],[10,22],[-24,26],[24,28],[0,34],[-6,40],[6,40]].map(([w,U],I)=>Si(n,Sn.white,[11,7,9,8,6,3,2,4,5,14][I],w,U)),c=[[-3,-8],[-7,-28],[7,-29],[-19,-24],[19,-22],[-11,-14],[11,-12],[0,-2],[-15,4],[15,6]].map(([w,U],I)=>Si(n,Sn.red,[6,4,5,2,3,8,14,10,7,11][I],w,U)),h=Si(n,Sn.keeper,1,0,-50.5,{height:1.88});Js(h,0,1),h.userData.anim.mode="gk";const u=Si(n,Sn.keeper2,1,0,50,{height:1.88});Js(u,0,-1);const f=new Ue(70,il(),.3,600),p=new D,m=new D,_=[...l,...c],g=_.map(w=>({x:w.position.x,z:w.position.z,v:0})),d=6.6,x=45.5,v=9.8,b=w=>{const U=1-Math.min(1,Math.max(0,(w-26)/18))**2;return{x:Math.sin(w*.09)*6*U-2,z:10-w}};let A,C,T,L,y,M;const F=new D,P=()=>{A=0,C=0,T="run",L=0,y=null,M=null,F.set(0,0,0),p.set(0,0,0),m.set(0,0,0),_.forEach((U,I)=>{U.position.set(g[I].x,0,g[I].z),g[I].v=0});const w=b(0);r.position.set(w.x,0,w.z),Js(r,0,-1)};P();const X=w=>{const U=r.userData.anim;T==="run"?(C=Math.min(d,C+5.5*w),A>=x&&(T="shoot",M={t:0,hit:U.kick({type:"shot",foot:"R",power:1}),from:a.position.clone()})):T==="shoot"?C=Math.max(2.4,C-7*w):(C=Math.max(0,C-8*w),L+=w,L>3.4&&P()),A+=C*w;const I=b(A),k=b(A+.5),B=k.x-I.x,G=k.z-I.z,j=Math.hypot(B,G)||1,K=B/j,ot=G/j;if(I.x+=F.x,I.z+=F.z,r.position.x=I.x,r.position.z=I.z,Uo(r,Zr(B,G),w,9),U.update(w,C),(U.slide.x||U.slide.z)&&(F.x-=U.slide.x,F.z-=U.slide.z,I.x-=U.slide.x,I.z-=U.slide.z,r.position.x=I.x,r.position.z=I.z),T==="run"){const Q=A%2.9/2.9,J=.6+.95*Math.sin(Math.min(1,Q*1.4)*Math.PI/2)-.3*Q;a.position.set(I.x+K*J-ot*.12,.11,I.z+ot*J+K*.12),a.rotation.x-=C*w/.11}else if(T==="shoot"){M.t+=w;const Q=U.lock,J=M.hit-M.t;if(Q&&Q.side==="L"){const tt=r.rotation.y,_t=-Math.sin(tt),Mt=-Math.cos(tt),gt=Math.cos(tt),Lt=-Math.sin(tt),z=Q.x+_t*.18+gt*.2,Qt=Q.z+Mt*.18+Lt*.2,mt=J>w?w/J:1;a.position.x+=(z-a.position.x)*mt,a.position.z+=(Qt-a.position.z)*mt}else a.position.x+=K*C*.9*w,a.position.z+=ot*C*.9*w;if(a.rotation.x-=C*w/.11,M.t>=M.hit){const gt=Math.hypot(2.9-a.position.x,-52.9-a.position.z)/27;y=new D((2.9-a.position.x)/gt,(1.75-.11)/gt+.5*v*gt,(-52.9-a.position.z)/gt),T="after",e==null||e("shot")}}else y&&(y.y-=v*w,a.position.addScaledVector(y,w),a.rotation.x-=20*w,a.position.z<-53.9&&!M.in&&(M.in=!0,y.set(y.x*.08,0,0),e==null||e("goal")),a.position.y<.11&&(a.position.y=.11,y.y=Math.abs(y.y)*.35,y.x*=.8,y.z*=.8));o.position.set(I.x,0,I.z),o.rotation.y=r.rotation.y,o.children[1].visible=T==="run",_.forEach((Q,J)=>{const tt=g[J],_t=J>=l.length,Mt=tt.x+(I.x-tt.x)*(_t?.18:.05),gt=tt.z+(_t?-A*.35:-A*.6),Lt=Mt-Q.position.x,z=gt-Q.position.z,Qt=Math.hypot(Lt,z),mt=Qt<.25?0:Math.min(_t?4.6:5.6,Qt*1.7);tt.v+=Math.max(-7*w,Math.min(4.5*w,mt-tt.v)),Qt>.01&&(Q.position.x+=Lt/Qt*tt.v*w,Q.position.z+=z/Qt*tt.v*w);const bt=Math.hypot(I.x-Q.position.x,I.z-Q.position.z);Uo(Q,tt.v>1.2?Zr(Lt,z):Zr(a.position.x-Q.position.x,a.position.z-Q.position.z),w,6),Q.userData.anim.mode=_t&&bt<13&&tt.v<2.6?"jockey":"move",Q.userData.anim.update(w,tt.v)}),h.position.x+=(Math.max(-2.5,Math.min(2.5,a.position.x*.25))-h.position.x)*Math.min(1,w*2),Uo(h,Zr(a.position.x-h.position.x,a.position.z-h.position.z),w,5),h.userData.anim.update(w,.4),u.userData.anim.update(w,0);const $=new D(I.x+.35,3.4,I.z+6.5);p.lengthSq()===0?p.copy($):p.lerp($,Math.min(1,w*3.5));const Z=new D(I.x*.9,1.7,I.z-32);m.lengthSq()===0?m.copy(Z):m.lerp(Z,Math.min(1,w*2.5)),f.position.copy(p),f.lookAt(m),s.aimLight(I.x,I.z-12),t==null||t({me:[I.x,I.z],ball:[a.position.x,a.position.z],mates:l.map(Q=>[Q.position.x,Q.position.z]),opps:[...c,h].map(Q=>[Q.position.x,Q.position.z])})};return X(0),{scene:n,camera:f,update:X,reset:P}}const No=()=>{const{w:i,h:t}=Ma();return i/t};function Ly(){const i=new Ml;i.background=new Ft(1713976);const t=Ee(512,512),e=t.getContext("2d");e.fillStyle="#2f8a45",e.fillRect(0,0,512,512),e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=3,e.strokeRect(0,0,512,512);const n=He(t,!0);n.repeat.set(40,40);const s=new ie(new mn(40,40).rotateX(-Math.PI/2),new Fn({map:n,roughness:.95}));s.receiveShadow=!0,i.add(s),i.add(new df(13623551,2375724,1.25));const r=new ls(16777215,2.1);r.position.set(-5.6,14,6.8),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:40}),r.shadow.bias=-5e-4,i.add(r,r.target);const a=new ls(14674175,.7);a.position.set(40,50,-30),i.add(a);const o=new ls(16773602,0),l=new ls(13623551,0);o.position.set(-3,4.5,-5),l.position.set(4,3,6),i.add(o,l);const c=new Ue(30,No(),.2,100);let h=null,u=0,f=null,p=!1;const m={scene:i,camera:c,async look({env:_=!1,closeup:g=!1}={}){if(_&&!f){const{RoomEnvironment:d}=await zn(async()=>{const{RoomEnvironment:v}=await import("./RoomEnvironment-BDVPmFAh.js");return{RoomEnvironment:v}},[],import.meta.url),x=new Yo(window.__LR.stage.renderer);f=x.fromScene(new d,.04).texture,x.dispose()}m.env=_?f:null,o.intensity=g?2.2:0,l.intensity=g?1.4:0,r.intensity=g?.9:2.1},spawn(_={}){return h&&i.remove(h),h=bf({...Sn[_.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,..._}),i.add(h),m.player=h,h},view(_="side",g=6.2,d=.95,x=30,v=0){const b=(h?h.position.x:0)+v,A=h?h.position.z:0;if(c.fov=x,_==="game"){c.fov=70,c.position.set(b+.35,3.4,A+6.5),c.lookAt(b,1.7,A-26),c.aspect=No(),c.updateProjectionMatrix();return}const C={side:[1,0],back:[0,1],front:[0,-1],q:[.55,.84],qf:[.6,-.8],qfl:[-.6,-.8],left:[-1,0],qb:[-.6,.8]}[_];c.position.set(b+C[0]*g,d+g*.08,A+C[1]*g),c.lookAt(b,d,A),c.aspect=No(),c.updateProjectionMatrix()},img(_){return new Promise((g,d)=>{const x=new Image;x.onload=()=>g(x),x.onerror=d,x.src=_})},async spawnGLB(_,g={}){const{loadPlayerModel:d,playerFromGLTF:x}=await zn(async()=>{const{loadPlayerModel:b,playerFromGLTF:A}=await import("./gltfPlayer-BvyLXJcl.js");return{loadPlayerModel:b,playerFromGLTF:A}},[],import.meta.url),v=await d(_);return h&&i.remove(h),h=x(v,{...Sn[g.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#1c1612",boots:"#f2f2f2",res:1024,envMap:m.env,...g}),i.add(h),m.player=h,h},async spawnModel(_={},g="game"){const{loadModels:d,spawnPlayer:x}=await zn(async()=>{const{loadModels:v,spawnPlayer:b}=await Promise.resolve().then(()=>Ty);return{loadModels:v,spawnPlayer:b}},void 0,import.meta.url);return await d(),h&&i.remove(h),h=x({...Sn[_.kit||"white"],num:30,name:"YUTY",skin:"#d9a77f",hair:"#17130f",boots:"#f2f2f2",res:1024,envMap:m.env,..._},g),i.add(h),m.player=h,h},speed(_){u=_},move(_=!0){p=_},update(_){const g=h.userData.anim;if(!p){g.update(_,u);return}const d=h.position.x,x=h.position.z;h.position.z-=u*_,g.update(_,u),h.position.sub(g.slide),c.position.x+=h.position.x-d,c.position.z+=h.position.z-x}};return m.spawn(),m.view(),m}const Ae=(i,t=document)=>t.querySelector(i),Rf=()=>Ae("#ui");function ae(i){const t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild}let iu=0;function Hn(i){let t=Ae("#toast");t||(t=ae('<div id="toast" role="status" aria-live="polite"></div>'),document.body.append(t)),t.textContent=i,t.classList.add("show"),clearTimeout(iu),iu=setTimeout(()=>t.classList.remove("show"),2400)}function Dl(i,t,e){const n=ae(`<div class="sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-label="${i}">
    <div class="sheet-head"><h2>${i}</h2><button class="icon-btn" data-close aria-label="閉じる">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="sheet-body"></div></div></div>`);Ae(".sheet-body",n).append(t);const s=()=>{n.classList.remove("open"),setTimeout(()=>n.remove(),250),e==null||e()};return n.addEventListener("click",r=>{(r.target===n||r.target.closest("[data-close]"))&&s()}),document.body.append(n),requestAnimationFrame(()=>n.classList.add("open")),s}function Fo(i,t,e,n){const s=ae(`<div class="seg" role="radiogroup" aria-label="${i}"></div>`);for(const[r,a]of t){const o=ae(`<button role="radio" aria-checked="${r===e}">${a}</button>`);o.addEventListener("click",()=>{s.querySelectorAll("button").forEach(l=>l.setAttribute("aria-checked","false")),o.setAttribute("aria-checked","true"),n(r)}),s.append(o)}return s}function su(i,t,e="はい",n=!1){return new Promise(s=>{let r=!1;const a=ae(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all;overflow-wrap:anywhere">${t}</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn" data-close>やめる</button><button class="btn primary"${n?' style="background:#ff8a7a"':""}>${e}</button></div></div>`);a.querySelector(".primary").addEventListener("click",()=>{r=!0,o()});const o=Dl(i,a,()=>s(r))})}const Py={bed:"bed.mp3",cheer:"cheer_b.mp3",roar:"roar.mp3",ooh:"ooh.mp3",groan:"groan.mp3",swell:"swell.mp3"};let ce=null,mi=null,Vs=null,is=null;const Qr={};function ru(){return me.get("muted")?0:me.get("volume")/100}async function au(i){if(Qr[i])return Qr[i];const t=await fetch(new URL(`audio/${Py[i]}`,document.baseURI));return Qr[i]=await ce.decodeAudioData(await t.arrayBuffer()),Qr[i]}const ni={get ready(){return!!ce&&ce.state==="running"},async unlock(){if(!ce){const i=window.AudioContext||window.webkitAudioContext;if(!i)return;ce=new i,mi=ce.createGain(),mi.gain.value=ru(),mi.connect(ce.destination),me.onChange(t=>{(t==="volume"||t==="muted")&&mi&&mi.gain.setTargetAtTime(ru(),ce.currentTime,.05)})}ce.state!=="running"&&await ce.resume()},async crowdBed(i=.35){if(!ce)return;const t=await au("bed");is||(Vs=ce.createGain(),Vs.gain.value=0,Vs.connect(mi),is=ce.createBufferSource(),is.buffer=t,is.loop=!0,is.connect(Vs),is.start()),Vs.gain.setTargetAtTime(i,ce.currentTime,.6)},async play(i,t=.8){if(!ce)return;const e=await au(i),n=ce.createBufferSource(),s=ce.createGain();s.gain.value=t,n.buffer=e,n.connect(s),s.connect(mi),n.start()},suspend(){ce&&ce.state==="running"&&ce.suspend()},resume(){ce&&ce.state==="suspended"&&ce.resume()}};document.addEventListener("visibilitychange",()=>document.hidden?ni.suspend():ni.resume());const Cf=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,Dy=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;let cs=null,Nn=null,xi=null;const ou="legend-road.lastVersion",lr={version:"開発版",canInstall:()=>!!cs,async checkUpdate(){if(!Nn)return"unsupported";if(Nn.waiting)return xi==null||xi(Nn.waiting),"found";try{await Nn.update()}catch{return"offline"}const i=Nn.installing||Nn.waiting;return i?(i.state!=="installed"&&await new Promise(t=>{i.addEventListener("statechange",()=>{(i.state==="installed"||i.state==="redundant")&&t()}),setTimeout(t,2e4)}),Nn.waiting?(xi==null||xi(Nn.waiting),"found"):"latest"):"latest"}};function Iy(i){if(!i||i===lr.version)return;lr.version=i;let t=null;try{t=localStorage.getItem(ou),localStorage.setItem(ou,i)}catch{}t&&t!==i&&Hn("新しい版になりました"),dispatchEvent(new CustomEvent("lr:version",{detail:i}))}function Uy(i){if(addEventListener("beforeinstallprompt",e=>{e.preventDefault(),cs=e}),!("serviceWorker"in navigator))return;let t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{t&&location.reload()}),navigator.serviceWorker.addEventListener("message",e=>{var n;((n=e.data)==null?void 0:n.type)==="VERSION"&&Iy(e.data.version)}),navigator.serviceWorker.register("./sw.js").then(e=>{Nn=e;const n=xi=a=>i(()=>{t=!0,a.postMessage("SKIP_WAITING")});e.waiting&&navigator.serviceWorker.controller&&n(e.waiting),e.addEventListener("updatefound",()=>{const a=e.installing;a==null||a.addEventListener("statechange",()=>{a.state==="installed"&&navigator.serviceWorker.controller&&n(a)})});const s=()=>e.update().catch(()=>{});document.addEventListener("visibilitychange",()=>{document.hidden||s()}),setInterval(s,30*60*1e3);const r=()=>{var a;return(a=navigator.serviceWorker.controller)==null?void 0:a.postMessage("VERSION")};r(),navigator.serviceWorker.ready.then(r),navigator.serviceWorker.addEventListener("controllerchange",()=>{t||r()})}).catch(()=>{})}function Ny(){return Cf()||me.get("installHintClosed")?null:cs?{text:"ホーム画面に追加すると、全画面で遊べます",action:"ホーム画面に追加",run:async()=>{cs.prompt(),await cs.userChoice,cs=null}}:Dy()?{text:"Safariの共有ボタン（□に↑）→「ホーム画面に追加」で、全画面で遊べます",action:null}:/Android/.test(navigator.userAgent)?{text:"Chromeの右上「︙」→「ホーム画面に追加」で、全画面で遊べます",action:null}:null}function Fy(){me.set("installHintClosed",!0),Hn("設定からいつでも見られます")}const Oy='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',By='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';function ky({onCameraTest:i,onNew:t,onContinue:e,latest:n}){const s=Rf();s.innerHTML="";const r=ae(`<section class="screen title" aria-label="タイトル">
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
      <div class="row r3">
        <button class="btn small" id="cam">カメラ試作</button>
        <button class="btn small" id="hall">殿堂</button>
        <button class="btn small" id="set">設定</button>
      </div>
    </div>
    <div class="install" hidden></div>
    <p class="tap-hint">画面をタップすると音が鳴ります</p>
    <p class="ver"></p>
  </section>`);s.append(r);const a=Ae("#mute",r),o=()=>{a.innerHTML=me.get("muted")?By:Oy};o(),a.addEventListener("click",m=>{m.stopPropagation(),me.set("muted",!me.get("muted")),o()});const l=async()=>{var m;await ni.unlock(),ni.crowdBed(.32),(m=Ae(".tap-hint",r))==null||m.classList.add("gone"),r.removeEventListener("pointerdown",l)};r.addEventListener("pointerdown",l),Ae("#new",r).addEventListener("click",()=>{ni.play("swell",.5),t()});const c=Ae("#cont",r);n==null||n.then(m=>{!m||!c.isConnected||(c.disabled=!1,Ae("span",c).textContent=`${m.name}・総合${m.ovr}・${m.phase==="offers"?"入団先を選ぶところ":m.phase==="seasonEnd"?"シーズン終了":`第${m.round}節`}`)}),c.addEventListener("click",()=>e()),Ae("#cam",r).addEventListener("click",()=>i()),Ae("#set",r).addEventListener("click",()=>zy()),Ae("#hall",r).addEventListener("click",()=>zn(()=>import("./hall-nrmsuMKK.js"),[],import.meta.url).then(m=>m.openHall()));const h=Ae(".ver",r),u=()=>{h.textContent=`v0.2 試作 ・ 2026-12-15 ・ ${Cf()?"ホーム画面から起動中":"ブラウザで表示中"} ・ ${lr.version}`};u(),addEventListener("lr:version",u);const f=Ny(),p=Ae(".install",r);if(f){if(p.hidden=!1,p.append(ae(`<p>${f.text}</p>`)),f.action){const _=ae(`<button class="btn small primary">${f.action}</button>`);_.addEventListener("click",f.run),p.append(_)}const m=ae('<button class="icon-btn" aria-label="案内を閉じる"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>');m.addEventListener("click",()=>{p.hidden=!0,Fy()}),p.append(m)}}function zy(){const i=ae('<div class="settings"></div>'),t=(a,o,l)=>{const c=ae(`<div class="set-row"><p class="set-label">${a}</p></div>`);c.append(o),l&&c.append(ae(`<p class="set-note">${l}</p>`)),i.append(c)};t("画質",Fo("画質",[["auto","自動"],["high","高"],["mid","中"],["low","低"]],me.get("quality"),a=>me.set("quality",a)),"自動は、動きが重いときに画質を下げます");const e=ae(`<input type="range" min="0" max="100" step="5" value="${me.get("volume")}" aria-label="音量">`);e.addEventListener("input",()=>me.set("volume",+e.value)),t("音量",e),t("操作の型",Fo("操作の型",[["standard","スタンダード（両手）"],["easy","かんたん（片手）"]],me.get("control"),a=>me.set("control",a)),"試合で使えるのはフェーズ3から"),t("スローの強さ",Fo("スローの強さ",[["off","なし"],["soft","控えめ"],["normal","標準"]],me.get("slow"),a=>me.set("slow",a)));const n=ae('<button class="btn small">ホーム画面への追加の案内をもう一度出す</button>');n.addEventListener("click",()=>{me.set("installHintClosed",!1),Hn("タイトルに戻ると表示されます")}),t("ホーム画面に追加",n);const s=ae(`<div class="ver-row"><p>いまの版：<b>${lr.version}</b><br>2026-12-15 に作成</p><button class="btn small">更新を確かめる</button></div>`),r=Ae("button",s);r.addEventListener("click",async()=>{r.disabled=!0,r.textContent="確かめています…";const a=await lr.checkUpdate();r.disabled=!1,r.textContent="更新を確かめる",Hn({found:"新しい版があります。上の「更新する」を押してください",latest:"いまの版が最新です",offline:"つながっていないので確かめられません",unsupported:"開発中の画面では確かめられません"}[a])}),t("アプリの版",s),Dl("設定",i)}function Gy({onBack:i,onRestart:t}){const e=Rf();e.innerHTML="";const n=ae(`<section class="screen camtest" aria-label="試合カメラの試作">
    <div class="score"><span class="bar" style="background:#E60012"></span><span>浦和</span><span class="sc">0 - 0</span><span>鹿島</span><span class="bar" style="background:#F4F6FA"></span><span class="clock">12'</span></div>
    <button class="icon-btn back" aria-label="タイトルに戻る"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
    <canvas class="minimap" width="124" height="192" aria-label="ミニマップ"></canvas>
    <p class="fps" aria-live="off"></p>
    <div class="nameplate"><p><b>30</b> ゆうてぃー <span>OMF</span></p><div class="stam"><i></i></div></div>
    <p class="note"><span class="tag">試作</span>タップで最初から</p>
  </section>`);e.append(n),ni.crowdBed(.45),Ae(".back",n).addEventListener("click",u=>{u.stopPropagation(),i()}),n.addEventListener("click",()=>t());const s=Ae(".minimap",n),r=s.getContext("2d"),a=s.width,o=s.height,l=([u,f])=>[a/2+u/68*(a-8),o/2+f/105*(o-8)],c=(u,f,p)=>{const[m,_]=l(u);r.fillStyle=f,r.beginPath(),r.arc(m,_,p,0,7),r.fill()},h=Ae(".fps",n);return{minimap(u){r.clearRect(0,0,a,o),r.strokeStyle="rgba(255,255,255,0.45)",r.lineWidth=1.5,r.strokeRect(4,4,a-8,o-8),r.beginPath(),r.moveTo(4,o/2),r.lineTo(a-4,o/2),r.stroke(),r.strokeRect(a/2-24,4,48,26),r.strokeRect(a/2-24,o-30,48,26),u.mates.forEach(f=>c(f,"#F4F6FA",3.2)),u.opps.forEach(f=>c(f,"#E60012",3.2)),c(u.ball,"#FFFFFF",2),c(u.me,"#C8FF2E",4.6)},event(u){u==="shot"&&ni.play("swell",.5),u==="goal"&&ni.play("roar",.9)},fps(u,f){h.textContent=`${Math.round(u)} fps ・ 画質 ${{high:"高",mid:"中",low:"低"}[f]}`}}}const Vy=[{id:"kashima",name:"鹿島アントラーズ",short:"鹿島",hometown:"茨城県鹿嶋市など",colors:["#B0122C","#1B2A4A"],adj:1.05,style:"バランス",formation:"4-4-2",roster:"ok",strength:74.8},{id:"mito",name:"水戸ホーリーホック",short:"水戸",hometown:"茨城県水戸市など",colors:["#1C3F94","#FFFFFF"],adj:-1.55,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:69.9},{id:"urawa",name:"浦和レッズ",short:"浦和",hometown:"埼玉県さいたま市",colors:["#E60012","#111111"],adj:-.16,style:"バランス",formation:"4-2-3-1",roster:"ok",strength:72.6},{id:"chiba",name:"ジェフユナイテッド千葉",short:"千葉",hometown:"千葉県千葉市・市原市",colors:["#FFD400","#00733E"],adj:-1.35,style:"ハイプレス",formation:"4-4-2",roster:"ok",strength:71.1},{id:"kashiwa",name:"柏レイソル",short:"柏",hometown:"千葉県柏市",colors:["#FFE100","#111111"],adj:2.17,style:"ポゼッション",formation:"3-4-2-1",roster:"ok",strength:75.9},{id:"ftokyo",name:"FC東京",short:"FC東京",hometown:"東京都",colors:["#1B3C8D","#D7000F"],adj:2.21,style:"バランス",formation:"4-4-2",roster:"ok",strength:75.3},{id:"tokyov",name:"東京ヴェルディ",short:"東京V",hometown:"東京都",colors:["#00874A","#FFFFFF"],adj:-1.23,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:70.4},{id:"machida",name:"FC町田ゼルビア",short:"町田",hometown:"東京都町田市",colors:["#0B3B8C","#C9A227"],adj:2.13,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"kawasakif",name:"川崎フロンターレ",short:"川崎F",hometown:"神奈川県川崎市",colors:["#2B8ACD","#111111"],adj:.88,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:73.8},{id:"yokohamafm",name:"横浜F・マリノス",short:"横浜FM",hometown:"神奈川県横浜市など",colors:["#0050A0","#E60012"],adj:.29,style:"ポゼッション",formation:"4-3-3",roster:"ok",strength:72.1},{id:"shimizu",name:"清水エスパルス",short:"清水",hometown:"静岡県静岡市",colors:["#F39800","#14284B"],adj:-.88,style:"バランス",formation:"3-4-2-1",roster:"ok",strength:71.2},{id:"nagoya",name:"名古屋グランパス",short:"名古屋",hometown:"愛知県名古屋市など",colors:["#D7000F","#F5B800"],adj:-.4,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.3},{id:"kyoto",name:"京都サンガF.C.",short:"京都",hometown:"京都府京都市など",colors:["#5B2C83","#FFFFFF"],adj:-.22,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:72.1},{id:"gosaka",name:"ガンバ大阪",short:"G大阪",hometown:"大阪府吹田市など",colors:["#0050A0","#111111"],adj:-.57,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:71.9},{id:"cosaka",name:"セレッソ大阪",short:"C大阪",hometown:"大阪府大阪市など",colors:["#E4007F","#14284B"],adj:-.55,style:"ポゼッション",formation:"4-2-3-1",roster:"ok",strength:72.1},{id:"kobe",name:"ヴィッセル神戸",short:"神戸",hometown:"兵庫県神戸市",colors:["#8B0026","#111111"],adj:1.88,style:"ハイプレス",formation:"4-3-3",roster:"ok",strength:74.9},{id:"okayama",name:"ファジアーノ岡山",short:"岡山",hometown:"岡山県岡山市など",colors:["#A6192E","#14284B"],adj:-.2,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:72.1},{id:"hiroshima",name:"サンフレッチェ広島",short:"広島",hometown:"広島県広島市",colors:["#5C2D91","#FFFFFF"],adj:1.72,style:"ハイプレス",formation:"3-4-2-1",roster:"ok",strength:75.6},{id:"fukuoka",name:"アビスパ福岡",short:"福岡",hometown:"福岡県福岡市",colors:["#00205B","#B5B5B5"],adj:-2.45,style:"カウンター",formation:"3-4-2-1",roster:"ok",strength:69.4},{id:"nagasaki",name:"V・ファーレン長崎",short:"長崎",hometown:"長崎県長崎市など",colors:["#F08300","#004EA2"],adj:-2.24,style:"バランス",formation:"4-4-2",roster:"ok",strength:69.9}];function Hy(i=Date.now()){let t=i>>>0;const e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.state=()=>t,e}const rn=(i,t,e)=>t+Math.floor(i()*(e-t+1)),De=(i,t)=>i()<t;function nn(i){let t=0;for(;t===0;)t=i();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*i())}function En(i,t){if(t<=0)return 0;const e=Math.exp(-t);let n=0,s=1;do n++,s*=i();while(s>e);return n-1}function bn(i,t){return t[Math.floor(i()*t.length)]}function _a(i,t,e){let n=0;const s=t.map(a=>{const o=Math.max(0,e(a));return n+=o,o});if(n<=0)return null;let r=i()*n;for(let a=0;a<t.length;a++)if(r-=s[a],r<0)return t[a];return t[t.length-1]}function ii(i,t){const e=t.slice();for(let n=e.length-1;n>0;n--){const s=Math.floor(i()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}const Xt=(i,t,e)=>Math.max(t,Math.min(e,i)),ri=["spd","acc","sta","phy","jmp","drb","ctl","spa","lpa","sht","pow","hed","crv","def","tkl","off","cmp"],Cs=["gkr","gkc","gko","gkp","gkk"],Wy=[...ri,...Cs],bS={spd:"スピード",acc:"加速",sta:"スタミナ",phy:"フィジカル",jmp:"ジャンプ",drb:"ドリブル",ctl:"ボールコントロール",spa:"ショートパス",lpa:"ロングパス",sht:"シュート",pow:"キック力",hed:"ヘディング",crv:"カーブ",def:"守備意識",tkl:"ボール奪取",off:"攻撃センス",cmp:"落ち着き",gkr:"GK反応",gkc:"GKキャッチ",gko:"GK飛び出し",gkp:"GKポジショニング",gkk:"GKキック"},ES=[["体",["spd","acc","sta","phy","jmp"]],["技術",["drb","ctl","spa","lpa","crv"]],["攻撃",["sht","pow","hed","off","cmp"]],["守備",["def","tkl"]],["GK",Cs]],wS=[{id:"GK",name:"ゴールキーパー",line:"GK"},{id:"CB",name:"センターバック",line:"DF"},{id:"SB",name:"サイドバック",line:"DF"},{id:"DMF",name:"守備的MF",line:"MF"},{id:"CMF",name:"セントラルMF",line:"MF"},{id:"OMF",name:"攻撃的MF",line:"MF"},{id:"WG",name:"ウイング",line:"FW"},{id:"CF",name:"センターフォワード",line:"FW"}],Lf=i=>i==="GK"?"GK":["CB","SB"].includes(i)?"DF":["DMF","CMF","OMF"].includes(i)?"MF":"FW",va={CB:{spd:-6,acc:-6,sta:0,phy:6,jmp:6,drb:-14,ctl:-8,spa:-4,lpa:-2,sht:-20,pow:-4,hed:6,crv:-14,def:8,tkl:8,off:-16,cmp:0},SB:{spd:4,acc:4,sta:6,phy:-2,jmp:-4,drb:-4,ctl:-2,spa:0,lpa:0,sht:-14,pow:-4,hed:-6,crv:0,def:4,tkl:4,off:-2,cmp:-2},DMF:{spd:-4,acc:-4,sta:6,phy:4,jmp:0,drb:-6,ctl:0,spa:4,lpa:4,sht:-8,pow:0,hed:-2,crv:-4,def:6,tkl:6,off:-4,cmp:2},CMF:{spd:-2,acc:0,sta:6,phy:0,jmp:-4,drb:-2,ctl:2,spa:6,lpa:4,sht:-4,pow:0,hed:-6,crv:0,def:0,tkl:0,off:2,cmp:2},OMF:{spd:2,acc:4,sta:0,phy:-6,jmp:-8,drb:6,ctl:6,spa:4,lpa:0,sht:0,pow:-2,hed:-10,crv:4,def:-14,tkl:-12,off:6,cmp:0},WG:{spd:8,acc:8,sta:0,phy:-6,jmp:-8,drb:6,ctl:2,spa:-2,lpa:-6,sht:2,pow:0,hed:-10,crv:2,def:-18,tkl:-16,off:6,cmp:-2},SS:{spd:2,acc:4,sta:-2,phy:-2,jmp:-4,drb:4,ctl:4,spa:0,lpa:-6,sht:4,pow:0,hed:-4,crv:0,def:-18,tkl:-16,off:8,cmp:2},CF:{spd:-2,acc:-2,sta:-4,phy:6,jmp:4,drb:-4,ctl:0,spa:-6,lpa:-10,sht:6,pow:6,hed:6,crv:-6,def:-20,tkl:-18,off:8,cmp:4}},rl={gkr:3,gkc:1,gko:-2,gkp:2,gkk:-6,jmp:-6,cmp:-4},Zs={gkr:2,gkc:1.6,gko:1.2,gkp:1.6,gkk:.6,jmp:.4,cmp:.6},xa=Object.fromEntries(Object.entries(va).map(([i,t])=>[i,Object.fromEntries(ri.map(e=>[e,Xt(1+t[e]/10,.15,1.9)]))]));function Pa(i,t){let e=0,n=0;if(t==="GK")for(const s in Zs)e+=Zs[s]*(i[s]-rl[s]),n+=Zs[s];else{const s=va[t]||va.CMF,r=xa[t]||xa.CMF;for(const a of ri)e+=r[a]*(i[a]-s[a]),n+=r[a]}return Math.round(e/n)}function TS(i,t){if(t==="GK")return(Zs[i]||0)/Object.values(Zs).reduce((n,s)=>n+s,0);const e=xa[t]||xa.CMF;return(e[i]||0)/ri.reduce((n,s)=>n+e[s],0)}function Pf(i,t,e){const n={};if(i==="GK"){for(const s of ri)n[s]=Xt(t-28,20,70);for(const s in rl)n[s]=t+rl[s];n.jmp+=Math.round((e-186)*.5),n.gkr+=Math.round((e-186)*.25),n.gkc+=Math.round((e-186)*.25)}else{for(const s of ri)n[s]=t+va[i][s];n.hed+=Math.round((e-178)*.5),n.jmp+=Math.round((e-178)*.5),n.spd-=Math.round((e-178)*.25),n.acc-=Math.round((e-178)*.25);for(const s of Cs)n[s]=Xt(t-34,15,45)}for(const s of Wy)n[s]=Xt(n[s],10,99);return n}const AS=i=>i==="GK"?[...Cs,"jmp","cmp","lpa","spd","phy"]:ri,Xy=[4,6,10,20,40],qy=i=>Xy[i<60?0:i<70?1:i<80?2:i<90?3:4],$y=new Set([...Cs,"jmp","cmp"]),Yy=(i,t,e)=>qy(t)*(e==="GK"&&$y.has(i)?2:1),Df=i=>i<=23?1.2:i<=29?1:i<=32?.8:i<=34?.5:.3,Nt={clubs:[],cup:[],players:[],base:[],byClub:new Map,byId:new Map,clubById:new Map};function RS({clubs:i,players:t,cup:e=[]}){Nt.clubs=i,Nt.cup=e.map(n=>({...n,short:n.short||n.name,fict:!0})),Nt.base=t,Nt.clubById=new Map([...i.map(n=>[n.id,n]),...Nt.cup.map(n=>[n.id,n])]),hs(null)}function hs(i){var s,r;const t=(i==null?void 0:i.p)||{},e=[];for(const a of Nt.base){const o=t[a.id];if(!o){e.push({...a});continue}if(o.x)continue;const l=(o.o??a.ovr)-a.ovr,c={};for(const h in a.attrs)c[h]=Math.max(1,Math.min(99,Math.round(a.attrs[h]+l)));e.push({...a,club:o.c??a.club,num:o.n??a.num,age:o.a??a.age,ovr:o.o??a.ovr,pot:o.t??a.pot,attrs:c,_s:o.s})}const n=[];for(const a of Nt.base)(s=t[a.id])!=null&&s.x&&n.push({...a,retired:!0});for(const a of(i==null?void 0:i.add)||[]){const o=Ky(a),l=t[o.id]||{},c=(l.o??o.ovr)-o.ovr,h={};for(const u in o.attrs)h[u]=Math.max(1,Math.min(99,Math.round(o.attrs[u]+c)));(l.x?n:e).push({...o,club:l.c??o.club,num:l.n??o.num,age:l.a??o.age,ovr:l.o??o.ovr,pot:l.t??o.pot,attrs:h,_s:l.s,retired:!!l.x})}Nt.players=e,Nt.byClub=new Map(Nt.clubs.map(a=>[a.id,[]])),Nt.byId=new Map;for(const a of e)(r=Nt.byClub.get(a.club))==null||r.push(a),Nt.byId.set(a.id,a);for(const a of n)Nt.byId.set(a.id,a);for(const[,a]of Nt.byClub){const o=Math.max(1,...a.map(l=>l.min_cur+.35*l.min_old));for(const l of a)l.share=l._s??(l.min_cur+.35*l.min_old)/o}}const If=[...ri,...Cs],jy=i=>({id:i.id,c:i.club,n:i.num,nm:i.name,p:i.pos_detail,f:i.foot==="左"?"L":"R",a:i.age,h:i.height,o:i.ovr,t:i.pot,at:If.map(t=>i.attrs[t]??0),y:i.rookie});function Ky(i){if(i.attrs)return i;const t={};return If.forEach((e,n)=>{i.at[n]&&(t[e]=i.at[n])}),{id:i.id,club:i.c,num:i.n,name:i.nm,pos:Lf(i.p),pos_detail:i.p,foot:i.f==="L"?"左":"右",age:i.a,born:"",birthplace:"",height:i.h,weight:i.h-106,hg:!1,apps:0,goals:0,min_cur:0,min_old:0,ovr:i.o,pot:i.t,attrs:t,rookie:i.y}}const _e=i=>Nt.clubById.get(i),je=i=>Nt.byClub.get(i)||[],Qs=i=>Nt.byId.get(i),ya=i=>{var t;return!((t=_e(i))!=null&&t.fict)},Gn=.045,Ci=1.38,Li=1.13,Il=1.5;function Jy(i,t){var s;if(!Nt.byClub.has(i))return((s=Nt.clubById.get(i))==null?void 0:s.strength)??60;const e=je(i).map(r=>r.ovr);t&&t.club===i&&e.push(t.ovr),e.sort((r,a)=>a-r);const n=e.slice(0,14);return n.reduce((r,a)=>r+a,0)/n.length}function Zy(i,t,e){const n=t-e+nn(i)*Il;return[En(i,Ci*Math.exp(Gn*n)),En(i,Li*Math.exp(-Gn*n))]}const Uf={GK:0,CB:.05,SB:.035,DMF:.045,CMF:.075,OMF:.12,WG:.14,SS:.17,CF:.24},Nf={GK:.01,CB:.03,SB:.09,DMF:.06,CMF:.11,OMF:.19,WG:.17,SS:.13,CF:.1},Ff=i=>Math.exp(((i.sht+i.off+i.cmp)/3-72)/15),al=i=>Math.exp(((i.spa+i.crv+i.off)/3-70)/16),lu=i=>.08+i.share;function ol(i,t,e,n=null){const s=je(t).filter(a=>a.id!==n),r=[];for(let a=0;a<e;a++){const o=_a(i,s,c=>(Uf[c.pos_detail]??.05)*Ff(c.attrs)*lu(c)),l=i()<.72?_a(i,s.filter(c=>c!==o),c=>(Nf[c.pos_detail]??.05)*al(c.attrs)*lu(c)):null;r.push({s:(o==null?void 0:o.id)??null,a:(l==null?void 0:l.id)??null})}return r}function On(i,t,e,n=1){if(!t)return;const s=i[t]||(i[t]=[0,0]);s[e]+=n}function Da(i){const t=new Map(Nt.clubs.map(n=>[n.id,{id:n.id,p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0,form:[]}]));for(const n of i){if(n.hg==null)continue;const s=t.get(n.h),r=t.get(n.a);s.p++,r.p++,s.gf+=n.hg,s.ga+=n.ag,r.gf+=n.ag,r.ga+=n.hg,n.hg>n.ag?(s.w++,r.l++,s.pts+=3,s.form.push("W"),r.form.push("L")):n.hg<n.ag?(r.w++,s.l++,r.pts+=3,s.form.push("L"),r.form.push("W")):(s.d++,r.d++,s.pts++,r.pts++,s.form.push("D"),r.form.push("D"))}const e=Nt.clubs.map(n=>n.id);return[...t.values()].sort((n,s)=>s.pts-n.pts||s.gf-s.ga-(n.gf-n.ga)||s.gf-n.gf||e.indexOf(n.id)-e.indexOf(s.id)).map((n,s)=>({...n,rank:s+1,gd:n.gf-n.ga,form:n.form.slice(-5)}))}function ll(i,t,e=20){return Object.entries(i).filter(([,n])=>n[t]>0).sort(([n,s],[r,a])=>a[t]-s[t]||a[1-t]-s[1-t]||(n<r?-1:1)).slice(0,e).map(([n,s])=>({id:n,g:s[0],a:s[1]}))}const Ul=(i,t)=>Math.round(360*1.08**(i-50)*(t<=20?.8:1)/10)*10,cu=i=>i>=1e4?`${(i/1e4).toFixed(i%1e4?1:0)}億円`:`${i.toLocaleString()}万円`;function Qy(i,t,e){var a;if(t==="me"){const o=i.me,l=o.season,c=e.find(u=>u.id===o.club).rank,h=cr(l)??6;return l.g+.7*l.a+o.ovr*.12+(21-c)*.08+(h-6.3)*6*Math.min(1,l.apps/34)+l.apps/38*2}const n=Qs(t),s=i.stats[t]||[0,0],r=((a=e.find(o=>o.id===n.club))==null?void 0:a.rank)??20;return s[0]+.7*s[1]+n.ovr*.12+(21-r)*.08+n.share*2}function tM(i){var _,g;const t=Da(i.fixtures),e=i.me,n=e.season,s=(d,x=.55)=>{var v;return d==="me"?n.apps>=20:(((v=Qs(d))==null?void 0:v.share)??0)>=x},r=[...Nt.players.map(d=>d.id),"me"],a=new Map(r.map(d=>[d,Qy(i,d,t)])),o=d=>d.sort((x,v)=>a.get(v)-a.get(x))[0]??null,l=d=>d==="me"?e.pos:Qs(d).pos_detail,c=d=>d==="me"?e.age:Qs(d).age,h=d=>{const x=l(d);return x==="GK"?"GK":["CB","SB"].includes(x)?"DF":["DMF","CMF","OMF"].includes(x)?"MF":"FW"},u=r.filter(d=>s(d)),f=[];for(const[d,x]of[["GK",1],["DF",4],["MF",4],["FW",2]])f.push(...u.filter(v=>h(v)===d).sort((v,b)=>a.get(b)-a.get(v)).slice(0,x));const p={year:i.year,champion:t[0].id,mvp:o(u.filter(d=>d==="me"?n.apps>=25:!0)),scorer:ll({...i.stats},0,1)[0]||null,assist:ll({...i.stats},1,1)[0]||null,best11:f,young:o(r.filter(d=>c(d)<=21&&s(d,.3)&&(d!=="me"||n.apps>=15)))},m=[];t[0].id===e.club&&n.apps>0&&m.push({name:"J1優勝",title:!0}),p.mvp==="me"&&m.push({name:"最優秀選手（MVP）"}),((_=p.scorer)==null?void 0:_.id)==="me"&&m.push({name:`得点王（${p.scorer.g}ゴール）`}),((g=p.assist)==null?void 0:g.id)==="me"&&m.push({name:`アシスト王（${p.assist.a}アシスト）`}),f.includes("me")&&m.push({name:"ベストイレブン"}),p.young==="me"&&m.push({name:"ベストヤングプレーヤー"});for(const d of m)e.awards.push({year:i.year,...d});return p.mine=m.map(d=>d.name),p}function Nl(i,t){const e=i.me,n=i.log.filter(o=>o.rating!=null).slice(-10),s=n.length?n.reduce((o,l)=>o+l.rating,0)/n.length:6,r=e.season.apps+0,a=[];return Ss(i,o=>{for(const l of Nt.clubs){if(l.id===e.club)continue;const h=(e.ovr-(l.strength-5+Math.max(0,l.strength-72)*.6))*.45+(s-6.3)*2.5+Math.min(r,20)/20*1.2+(e.wantMove?1.2:0)-(e.age>=32?(e.age-31)*.5:0),u=1/(1+Math.exp(-h))*(t==="winter"?.12:.22)*(e.wantMove?1.8:1);De(o,u)&&a.push(l.id)}return ii(o,a).slice(0,3).map(l=>Ia(o,i,l,"transfer"))})}function Ia(i,t,e,n){const s=t.me,r=new Set(je(e).map(c=>c.num)),a=[];for(let c=2;c<=50&&a.length<8;c++)!r.has(c)&&!(s.pos!=="GK"&&[1,21,31,41].includes(c))&&a.push(c);const o=n==="loan"?0:rn(i,s.age>=31?1:2,s.age>=31?2:4),l=Math.round(Ul(s.ovr,s.age)*(n==="loan"?1:1.05+i()*.35)/10)*10;return{club:e,kind:n,years:o,salary:l,nums:a,outlook:Na(e,{...s,trust:40,cond:3}),strength:+_e(e).strength.toFixed(1)}}function eM(i){const t=i.me;return t.season.apps>=6||t.age>24?null:Ss(i,e=>{const s=Nt.clubs.filter(r=>r.id!==t.club&&r.strength<_e(t.club).strength).map(r=>r.id).filter(r=>["start","bench"].includes(Na(r,{...t,trust:45,cond:3})));return s.length?Ia(e,i,bn(e,s),"loan"):null})}function nM(i){const t=Nl(i,"winter"),e=eM(i);e&&i.pending.push({type:"loan",offers:[e]}),t.length&&i.pending.push({type:"transfer",window:"winter",offers:t}),(e||t.length)&&qt(i,e?"クラブから期限付き移籍を打診されました":`${t.length}つのクラブから移籍のオファーが届きました`)}function iM(i){var a;const t=i.me,e=Da(i.fixtures),n=e.slice(0,2).map(o=>o.id);if(t.history.push({year:i.year,club:t.club,num:t.num,age:t.age,ovr:t.ovr,apps:t.season.apps,starts:t.season.starts,g:t.season.g,a:t.season.a,avg:cr(t.season),capps:t.cup.apps,cg:t.cup.g,rank:e.find(o=>o.id===t.club).rank,awards:((a=i.lastAwards)==null?void 0:a.mine)||[]}),t.peak=Math.max(t.peak||0,t.ovr),t.loan&&(qt(i,`期限付き移籍を終えて、${_e(t.loan.from).short}に戻りました`),t.club=t.loan.from,t.num=t.loan.num,t.loan=null,t.trust=45),t.age++,Ss(i,o=>{const l=(c,h,u)=>{for(const f of c)t.attrs[f]!=null&&(t.attrs[f]=Math.max(20,t.attrs[f]-rn(o,h,u)))};t.age>=31&&t.age<33&&l(["spd","acc"],1,2),t.age>=33&&t.age<35&&(l(["spd","acc","sta"],3,6),l(["jmp","phy"],1,3)),t.age>=35&&(l(["spd","acc","sta"],5,8),l(["jmp","phy"],2,4),l(Object.keys(t.attrs).filter(c=>!["spd","acc","sta","jmp","phy"].includes(c)),0,2)),lM(i,o)}),t.ovr=Pa(t.attrs,t.pos),i.seeds=n,i.year++,t.contract.years--,i.pending=[],t.age>=40){i.pending.push({type:"retire",forced:!0}),i.phase="offseason";return}t.age>=33&&(t.ovr<=(t.peak||t.ovr)-4||t.ovr<64)&&i.pending.push({type:"retire",forced:!1});const s=Nl(i,"summer");if(t.contract.years<=0){const o=t.trust>=40||t.ovr>=_e(t.club).strength-3;o?i.pending.push({type:"renew",years:t.age>=31?1:3,salary:Math.round(Ul(t.ovr,t.age)/10)*10}):(s.length||s.push(...Ss(i,l=>{const c=[...Nt.clubs].sort((h,u)=>h.strength-u.strength).slice(0,8).map(h=>h.id).filter(h=>h!==t.club);return[Ia(l,i,bn(l,c),"transfer")]})),qt(i,`${_e(t.club).short}との契約が満了。契約は更新されませんでした`)),s.length&&i.pending.push({type:"transfer",window:"summer",offers:s,must:!o})}else s.length&&i.pending.push({type:"transfer",window:"summer",offers:s});if((cr(t.season)??0)>=6.7&&t.season.apps>=20&&t.num>11){const o=new Set(je(t.club).map(h=>h.num)),c=({GK:[1],CB:[3,4,5,2],SB:[2,5,3,6],DMF:[6,8,7,5],CMF:[8,7,6,10],OMF:[10,7,8,11],WG:[7,11,10,9],CF:[9,11,10,7]}[t.pos]||[10,7]).filter(h=>!o.has(h)&&h<t.num);c.length&&i.pending.push({type:"number",nums:c})}t.wantMove=!1,i.phase="offseason",qt(i,`オフシーズン。${t.age}歳になりました（${i.year%100}/${(i.year+1)%100}シーズンへ）`)}function sM(i,t,e){const n=i.pending[t],s=i.me;if(n){if(i.pending.splice(t,1),n.type==="retire"){if(e||n.forced)return Bf(i);qt(i,"現役を続けることにしました");return}if(n.type==="renew"){if(e)s.contract={years:n.years,salary:n.salary},qt(i,`${_e(s.club).short}と契約を更新しました（${n.years}年・${cu(n.salary)}）`);else{s.contract.years=0;const r=Nl(i,"summer");r.length||r.push(...Ss(i,a=>[Ia(a,i,bn(a,Nt.clubs.filter(o=>o.id!==s.club)).id,"transfer")])),i.pending.unshift({type:"transfer",window:"summer",offers:r,must:!0})}return}if(n.type==="number"){e&&(qt(i,`背番号を${s.num}から${e}に変えました`),s.num=e);return}if(n.type==="transfer"||n.type==="loan"){if(e==null){if(n.must){i.pending.unshift(n);return}qt(i,n.type==="loan"?"期限付き移籍の打診を断りました":"オファーを断り、残ることにしました");return}const r=n.offers[e.i];n.type==="loan"?(s.loan={from:s.club,num:s.num},qt(i,`${_e(r.club).name}へ期限付き移籍しました（シーズン終了まで）`)):(s.contract={years:r.years,salary:r.salary},qt(i,`${_e(r.club).name}へ移籍しました（${r.years}年・${cu(r.salary)}）`)),s.club=r.club,s.num=e.num??r.nums[0],s.trust=35,s.wantMove=!1,i.pending=i.pending.filter(a=>a.type!=="number"&&a.type!=="transfer"&&a.type!=="renew")}}}function rM(i){if(i.pending.length||i.phase!=="offseason")return!1;const t=i.me;return t.trust=Math.round(t.trust*.6+20),t.cond=3,t.inj=0,t.susp=0,t.suspC=0,t.seasonStartOvr=t.ovr,Bl(i,i.seeds||[]),qt(i,`${i.year%100}/${(i.year+1)%100}シーズンがはじまります`),!0}function Of(i){const t=i.career,e=cr(t)??6,n=i.awards.reduce((a,o)=>a+(o.title?o.name.startsWith("J1")?30:15:o.name.startsWith("最優秀")?30:o.name.startsWith("得点王")?18:o.name.startsWith("アシスト王")?12:o.name.startsWith("ベストイレブン")?10:o.name.startsWith("ベストヤング")?8:o.name.startsWith("月間")?3:0),0),s=Math.round(t.apps*.6+t.g*2.5+t.a*1.8+Math.max(0,e-6.2)*Math.min(t.apps,300)*.5+n+Math.max(0,(i.peak||i.ovr)-70)*4),r=s>=700?"S":s>=450?"A":s>=260?"B":s>=120?"C":"D";return{pts:s,grade:r}}function Bf(i){const t=i.me,e=Of(t);i.hall={name:ed(t),pos:t.pos,age:t.age,clubs:[...new Set(t.history.map(n=>n.club))],career:t.career,awards:t.awards,peak:t.peak||t.ovr,seasons:t.history.length,...e,at:Date.now(),look:t.look},i.phase="retired",i.pending=[],qt(i,`${t.age}歳で現役を引退しました。レジェンド度 ${e.grade}`)}const aM=["佐藤","鈴木","高橋","田中","伊藤","渡辺","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上","木村","林","斎藤","清水","山崎","森","池田","橋本","阿部","石川","山下","中島","石井","小川","前田","岡田","長谷川","藤田","後藤","近藤","村上","遠藤","青木","坂本"],oM=["大輝","颯太","蓮","陸","湊","悠真","大和","陽翔","海斗","翔太","拓海","健太","優斗","亮","駿","輝","隼人","涼介","直樹","航","光","樹","慎也","和也","晴","凌","奏太","大翔","悠斗","蒼","瑛太","遼","圭","匠","琉生","快","迅","凪","旭","泰成"],Oo={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},Bo={GK:3,CB:5,SB:4,CM:6,AM:4,WG:3,CF:3},hu={GK:1,CB:2.5,SB:2,CM:2.5,AM:1.2,WG:1.3,CF:1.5};function lM(i,t){const e=i.world||(i.world={p:{},add:[]}),n=o=>{var l,c;return(l=e.p)[c=o.id]||(l[c]={})};e.add=e.add.filter(o=>{var l;return!((l=e.p[o.id])!=null&&l.x)||(delete e.p[o.id],!1)});for(const o in e.p)e.p[o].x&&(e.p[o]={x:1});if(!e.size){e.size={};for(const o of Nt.base)e.size[o.club]=(e.size[o.club]||0)+1}for(const o of Nt.players){const l=n(o),c=o.age+1;let h=o.ovr,u=o.pot;c<=23?(h+=Math.round((u-h)*.3+nn(t)*1.2),u+=o.share>=.5?1:o.share<.15?-1:0,t()<.04&&(u+=4)):c<=28?h+=Math.round(Math.max(0,u-h)*.4+nn(t)*.9):c<=30?h+=Math.round(nn(t)*.8):c<=32?h-=Math.round(1+Math.abs(nn(t))*.8):h-=rn(t,1,3),l.a=c,l.o=Xt(h,40,88),l.t=Xt(Math.max(u,l.o),l.o,94)}for(const o of Nt.players){const l=n(o),c=l.a,h=l.o,u=c>=37?.85:c>=35?.45:c>=33?.15+(h<66?.25:0):c>=28&&h<56?.35:0;De(t,u)&&(l.x=1)}const s=Nt.players.filter(o=>!n(o).x&&n(o).a<=28&&n(o).o>=78&&De(t,.04+(n(o).o-78)*.03));for(const o of s)n(o).x=1,qt(i,`${o.name}（${_e(o.club).short}）が海外のクラブへ移籍`);hs(e);const r=(o,l)=>je(o).filter(c=>Oo[c.pos_detail]===l).length;for(const o of Nt.clubs){const l=ii(t,je(o.id).filter(c=>c.share<.5||t()<.08)).slice(0,rn(t,2,4));for(const c of l){const h=Oo[c.pos_detail],u=_a(t,Nt.clubs.filter(m=>m.id!==o.id),m=>Math.max(.2,Bo[h]+1-r(m.id,h))*(c.ovr>=74?Math.exp((m.strength-72)/3):1));if(!u)continue;const f=new Set(je(u.id).map(m=>m.num));let p=c.num;for(;f.has(p);)p=rn(t,13,49);Object.assign(n(c),{c:u.id,n:p})}}hs(e);let a=e.add.length;for(const o of Nt.clubs){const l=Object.entries(Bo).flatMap(([c,h])=>Array(Math.max(0,h-r(o.id,c))).fill(c));for(;je(o.id).length+l.length<Math.max(30,e.size[o.id]);)l.push(bn(t,["CB","CM","AM","WG","CF","SB","GK"]));for(const c of l){const h={GK:"GK",CB:"CB",SB:"SB",CM:bn(t,["DMF","CMF"]),AM:bn(t,["OMF","SS"]),WG:"WG",CF:"CF"}[c],u=t()<.6?18:22,f=Xt(Math.round((u===18?54:60)+nn(t)*3),46,68),p=Math.round((h==="GK"?186:h==="CB"?183:176)+nn(t)*4),m=Pf(h==="SS"?"OMF":h,f,p),_={};for(const v in m)_[v]=Xt(m[v]+Math.round(nn(t)*2),10,95);const g=new Set(je(o.id).map(v=>v.num));let d=rn(t,24,49);for(;g.has(d);)d=rn(t,13,60);const x=`n-${++a}`;e.add.push(jy({id:x,club:o.id,num:d,name:`${bn(t,aM)} ${bn(t,oM)}`,pos_detail:h,foot:t()<.25?"左":"右",age:u,height:p,ovr:Pa(_,h==="SS"?"OMF":h),pot:Xt(f+rn(t,6,20),f,92),attrs:_,rookie:i.year+1})),je(o.id).push({pos_detail:h,num:d})}}hs(e);for(const o of Nt.clubs)for(const l of Object.keys(Bo))je(o.id).filter(h=>Oo[h.pos_detail]===l).sort((h,u)=>u.ovr-h.ovr).forEach((h,u)=>{const f=u<hu[l]?.85-u*.05:u<hu[l]+1.5?.45:.12;n(h).s=+(.5*f+.5*Math.min(h.share,.9)).toFixed(2)});hs(e)}const Fl=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,dr=i=>{const[t,e,n]=i.split("-").map(Number);return new Date(t,e-1,n)},gs=(i,t)=>{const e=dr(i);return e.setDate(e.getDate()+t),Fl(e)},cM=["日","月","火","水","木","金","土"],CS=i=>{const t=dr(i);return`${t.getMonth()+1}月${t.getDate()}日（${cM[t.getDay()]}）`},LS=i=>{const t=dr(i);return`${t.getFullYear()}.${String(t.getMonth()+1).padStart(2,"0")}.${String(t.getDate()).padStart(2,"0")}`};function uu(i,t,e){const n=new Date(i,t-1,e);for(;n.getDay()!==6;)n.setDate(n.getDate()+1);return Fl(n)}function hM(i,t,e){const n=ii(e,i),s=n.length,r=[];for(let h=0;h<s-1;h++){const u=[];for(let f=0;f<s/2;f++){const p=n[f],m=n[s-1-f];u.push(f===0?h%2?[m,p]:[p,m]:f%2?[m,p]:[p,m])}r.push(u),n.splice(1,0,n.pop())}const a=ii(e,r.map((h,u)=>u)),o=uu(t,8,3),l=uu(t+1,2,3),c=[];return a.forEach((h,u)=>r[h].forEach(([f,p])=>c.push({r:u+1,date:gs(o,7*u),h:f,a:p}))),a.forEach((h,u)=>r[h].forEach(([f,p])=>c.push({r:u+20,date:gs(l,7*u),h:p,a:f}))),c}const fu={levain:{name:"ルヴァンカップ"},emperor:{name:"天皇杯"}},tn=(i,t,e,n)=>{const s=new Date(i,t-1,1);for(;s.getDay()!==e;)s.setDate(s.getDate()+1);return s.setDate(s.getDate()+7*(n-1)),Fl(s)},en=3;function uM(i,t,e){const n=Nt.clubs.map(o=>o.id),s=[...Nt.cup].sort((o,l)=>l.strength-o.strength).map(o=>o.id),r={name:fu.levain.name,seeds:e,stages:[{name:"1回戦",dates:[tn(t,9,en,2)]},{name:"2回戦",dates:[tn(t,9,en,4)]},{name:"3回戦",dates:[tn(t,10,en,2)]},{name:"準々決勝",dates:[tn(t,11,en,1),tn(t,11,en,2)],prime:!0},{name:"準決勝",dates:[tn(t+1,3,en,1),tn(t+1,3,en,3)],prime:!0},{name:"決勝",dates:[tn(t+1,5,en,1)],final:!0,venue:"国立競技場"}]};r.stages[0].ties=cl(i,[...n.filter(o=>!e.includes(o)),...s.slice(0,30)],r.stages[0]);const a={name:fu.emperor.name,stages:[{name:"2回戦",dates:[tn(t,8,en,4)]},{name:"3回戦",dates:[tn(t,9,en,3)]},{name:"ラウンド16",dates:[tn(t,12,en,2)]},{name:"準々決勝",dates:[tn(t,12,en,4)]},{name:"準決勝",dates:[`${t}-12-27`]},{name:"決勝",dates:[`${t+1}-01-01`],final:!0,venue:"国立競技場"}]};return a.stages[0].ties=cl(i,[...n,...s.slice(0,44)],a.stages[0]),{levain:r,emperor:a}}function cl(i,t,e){const n=ii(i,t.filter(ya)),s=ii(i,t.filter(o=>!ya(o))),r=[];for(;n.length&&s.length;)r.push([s.pop(),n.pop()]);const a=ii(i,[...n,...s]);for(;a.length>1;)r.push([a.pop(),a.pop()]);return r.map(([o,l])=>({a:o,b:l,w:null,legs:e.dates.map((c,h)=>({h:h%2?l:o,a:h%2?o:l,date:c,hg:null,ag:null}))}))}const us=(i,t)=>ya(i)?t(i):_e(i).strength;function fM(i,t,e,n){const s=us(t.h,n)-us(t.a,n)+nn(i)*Il,r=e.final?(Ci+Li)/2:Ci,a=e.final?(Ci+Li)/2:Li;t.hg=En(i,r*Math.exp(Gn*s)),t.ag=En(i,a*Math.exp(-Gn*s))}function kf(i,t,e,n){if(t.w||t.legs.some(o=>o.hg==null))return;const s=o=>t.legs.reduce((l,c)=>l+(c.h===o?c.hg:c.a===o?c.ag:0),0);let r=s(t.a),a=s(t.b);if(r===a){const o=t.legs[t.legs.length-1],l=us(o.h,n)-us(o.a,n),c=En(i,.36*Math.exp(Gn*l)),h=En(i,.3*Math.exp(-Gn*l));if(t.et=[c,h],o.hg+=c,o.ag+=h,r=s(t.a),a=s(t.b),r===a){const u=.5+Math.max(-.1,Math.min(.1,(us(t.a,n)-us(t.b,n))*.008)),f=i()<u;t.pk=f?[5,4]:[4,5],t.w=f?t.a:t.b;return}}t.w=r>a?t.a:t.b}function zf(i,t){for(let e=0;e<t.stages.length-1;e++){const n=t.stages[e],s=t.stages[e+1];if(!n.ties||s.ties||n.ties.some(a=>!a.w))continue;const r=n.ties.map(a=>a.w);s.prime&&t.seeds&&e===2&&r.push(...t.seeds),s.ties=cl(i,r,s)}}const du={GK:{fwd:8,key:.03,drb:.05,sht:0,tkl:.3,air:.5,foul:.1},CB:{fwd:16,key:.08,drb:.3,sht:.5,tkl:1.8,air:2.2,foul:1},SB:{fwd:14,key:.45,drb:1.2,sht:.4,tkl:1.6,air:.8,foul:.9},DMF:{fwd:20,key:.3,drb:.5,sht:.6,tkl:1.9,air:1.1,foul:1.2},CMF:{fwd:22,key:.55,drb:.9,sht:1,tkl:1.3,air:.6,foul:.9},OMF:{fwd:16,key:.85,drb:2,sht:1.7,tkl:.7,air:.4,foul:.7},WG:{fwd:10,key:.8,drb:2.8,sht:1.9,tkl:.6,air:.4,foul:.6},SS:{fwd:10,key:.75,drb:2,sht:2.2,tkl:.4,air:.7,foul:.7},CF:{fwd:7,key:.45,drb:1.2,sht:2.5,tkl:.3,air:2,foul:1}},ta=(i,t=68,e=.005)=>Xt(1+(i-t)*e,.6,1.4),ss=(i,t,e)=>{let n=0;for(let s=0;s<t;s++)i()<e&&n++;return n},dM={goal:1,winner:.3,assist:.6,key:.2,fwdOk:.03,fwdNg:-.05,drbOk:.15,drbNg:-.1,onT:.1,offT:-.05,bigMiss:-.3,tkl:.15,air:.05,foul:-.1,yellow:-.3,red:-1.5,error:-.6,save:.25,bigSave:.5,conceded:-.3,avoidable:-.6,cleanGK:.5,cleanDF:.3,win:.2,loss:-.2},pM={goal:"ゴール",winner:"決勝点",assist:"アシスト",key:"決定機を作るパス",fwdOk:"前へのパス成功",fwdNg:"前へのパス失敗",drbOk:"ドリブル突破",drbNg:"ドリブルでロスト",onT:"枠内シュート",offT:"枠外シュート",bigMiss:"決定機を外す",tkl:"タックル・インターセプト",air:"空中戦の勝利",foul:"ファウル",yellow:"警告",red:"退場",error:"失点に直結するミス",save:"セーブ",bigSave:"決定的なセーブ",conceded:"失点",avoidable:"防げた失点",cleanGK:"無失点（GK）",cleanDF:"無失点（DF）",win:"チームの勝ち",loss:"チームの負け"};function mM(i,{me:t,fx:e,myStr:n,oppStr:s,role:r,trust:a,neutral:o=!1}){var Q;const l=e.h===t.club,c=l?e.a:e.h,h=(l?n-s:s-n)+nn(i)*Il,u=o?(Ci+Li)/2:Ci,f=o?(Ci+Li)/2:Li;let p=En(i,u*Math.exp(Gn*h)),m=En(i,f*Math.exp(-Gn*h));const _=l?p:m;let g=l?m:p,d=null,x=null;r==="start"?(d=0,x=90,t.pos!=="GK"&&De(i,t.pos==="CB"?.1:.3)&&(x=rn(i,60,84))):r==="bench"&&De(i,t.pos==="GK"?.03:Xt(.45+(a-40)*.006,.3,.8))&&(d=t.pos==="GK"?rn(i,30,80):rn(i,56,82),x=90);const v=d==null?0:x-d,b=v/90,A=t.attrs,C=du[t.pos]||du.CMF,T={},L=(J,tt=1)=>{tt>0&&(T[J]=(T[J]||0)+tt)};let y=0;if(t.pos==="GK"&&v>0){const J=(A.gkr+A.gkc+A.gkp)/3;for(let tt=0;tt<g;tt++)De(i,Xt((J-74)*.01,0,.22)*b)&&y++}y&&(g-=y,l?m=g:p=g);const M=J=>Array.from({length:J},()=>rn(i,1,90)).sort((tt,_t)=>tt-_t),F=J=>d!=null&&J>d&&J<=x,P=(Uf[t.pos]??.05)*Ff(A)*ta(t.cond*10+35,65,.004),X=(Nf[t.pos]??.05)*al(A)/.72,w=[],U=M(_),I=M(g),k=ol(i,t.club,_,"me"),B=ol(i,c,g);U.forEach((J,tt)=>{let _t=k[tt].s,Mt=k[tt].a;F(J)&&De(i,Xt(P,0,.6))?(_t="me",Mt==="me"&&(Mt=null)):F(J)&&Mt&&De(i,Xt(X,0,.45))&&(Mt="me"),w.push({m:J,side:"my",s:_t,a:Mt})}),I.forEach((J,tt)=>w.push({m:J,side:"opp",s:B[tt].s,a:B[tt].a})),w.sort((J,tt)=>J.m-tt.m);const G=w.filter(J=>J.s==="me").length,j=w.filter(J=>J.a==="me").length,K=_>g,ot=w.filter(J=>J.side==="my");if(K&&((Q=ot[g])==null?void 0:Q.s)==="me"&&L("winner"),v>0){L("goal",G),L("assist",j);const J=(mt,bt)=>En(i,C[mt]*b*bt),tt=J("fwd",1),_t=Xt(.6+(A.spa-70)*.005+(A.lpa-70)*.002,.45,.85),Mt=ss(i,tt,_t);L("fwdOk",Mt),L("fwdNg",tt-Mt),L("key",Math.max(0,J("key",al(A))-j));const gt=J("drb",1),Lt=ss(i,gt,Xt(.42+(A.drb-70)*.006+(A.acc-70)*.002,.2,.75));L("drbOk",Lt),L("drbNg",gt-Lt);const z=t.pos==="GK"?0:J("sht",ta(A.sht,65,.005)),Qt=ss(i,z,Xt(.33+(A.sht-70)*.004,.15,.55));if(L("onT",Qt+G),L("offT",z-Qt),L("bigMiss",ss(i,z,Xt(.13-(A.cmp-65)*.003,.04,.22))),L("tkl",J("tkl",ta((A.tkl+A.def)/2))),L("air",J("air",ta((A.hed+A.jmp)/2))),L("foul",J("foul",1)),De(i,.11*b)&&L("yellow"),De(i,.004*b)&&L("red"),g>0&&De(i,(t.pos==="GK"?.06:["CB","DMF"].includes(t.pos)?.04:.015)*b)&&L("error"),t.pos==="GK"){const mt=(A.gkr+A.gkc+A.gkp)/3,bt=En(i,2.2*Math.exp(-Gn*h)*b);L("save",bt+y),L("bigSave",y+ss(i,bt,Xt(.1+(mt-70)*.004,.03,.25))),L("conceded",g),L("avoidable",ss(i,g,Xt(.16-(mt-65)*.004,.04,.3)))}g===0&&v>=60&&(t.pos==="GK"?L("cleanGK"):["CB","SB"].includes(t.pos)&&L("cleanDF")),K?L("win"):_<g&&L("loss")}const $=Object.entries(T).map(([J,tt])=>({k:J,label:pM[J],n:tt,v:+(dM[J]*tt).toFixed(2)})).sort((J,tt)=>Math.abs(tt.v)-Math.abs(J.v)),Z=v>=15?Math.round(Xt(6+$.reduce((J,tt)=>J+tt.v,0),3,10)*10)/10:null;return{r:e.r,date:e.date,opp:c,home:l,hg:p,ag:m,myG:_,opG:g,role:r,on:d,off:x,min:v,rating:Z,g:G,a:j,goals:w,breakdown:$,yellow:T.yellow||0,red:T.red||0}}const Ua=1,gM=["","絶不調","不調","ふつう","好調","絶好調"],_M={start:"先発",bench:"ベンチ",out:"メンバー外",inj:"けがで欠場",susp:"出場停止"},fs={j1:"J1",levain:"ルヴァンカップ",emperor:"天皇杯"};function ai(i,t){const e=Hy(i.rng),n=t(e);return i.rng=e.state(),n}const Ss=ai,hl={hs:{age:18,base:52,name:"高卒"},univ:{age:22,base:60,name:"大卒"}},vM=10,Gf=4;function xM(i,t=Date.now()>>>0){hs(null);const e=hl[i.origin]||hl.hs,n=Pf(i.pos,e.base,i.height);for(const[a,o]of Object.entries(i.bonus||{}))n[a]=Xt(n[a]+Xt(o,0,Gf),1,99);const s={last:i.last,first:i.first,back:i.back,pos:i.pos,foot:i.foot,height:i.height,origin:i.origin,age:e.age,look:i.look,attrs:n,ovr:Pa(n,i.pos),ovr0:0,club:null,num:null,trust:30,cond:3,gp:0,gpTotal:0,inj:0,susp:0,suspC:0,yellows:0,awards:[],history:[],season:tr(),cup:tr(),career:tr()};s.ovr0=s.ovr;const r={v:Ua,rng:t>>>0,year:2026,phase:"offers",round:1,me:s,profile:structuredClone(i),offers:[],pending:[],world:null,fixtures:[],stats:{},log:[],news:[],week:null,createdAt:Date.now()};return r.offers=ai(r,a=>Vf(a,s)),r}const tr=()=>({apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0});function Vf(i,t){const e=[...Nt.clubs].sort((o,l)=>l.strength-o.strength),n=o=>{const{rank:l,slots:c}=Ol(o.id,{...t,club:o.id,trust:30,cond:3},null);return Math.exp(-Math.max(0,l-c)/2.5)},s=[],r=e.slice(7);for(;s.length<2;){const o=_a(i,r.filter(l=>!s.includes(l)),n);s.push(o)}const a=ii(i,e.slice(0,6))[0];return[...s,a].map(o=>yM(i,o.id,t)).sort((o,l)=>o.strength-l.strength)}function yM(i,t,e){const n=new Set(je(t).map(a=>a.num)),s=[];for(let a=2;a<=50;a++)!n.has(a)&&!(e.pos!=="GK"&&[1,21,31,41].includes(a))&&s.push(a);const r=s.filter(a=>a<=40).slice(0,8);return{club:t,strength:+_e(t).strength.toFixed(1),nums:r.length?r:s.slice(0,8),outlook:Na(t,{...e,trust:30,cond:3})}}function Na(i,t){const{rank:e,slots:n,bench:s}=Ol(i,t,null);return e<n?"start":e<n+s?"bench":e<n+s+2?"squad":"hard"}const MM={start:"先発を争える",bench:"ベンチ入りを狙える",squad:"まずはメンバー入りから",hard:"出場はかなり難しい"},pu={"4-4-2":{GK:1,CB:2,SB:2,CM:2,AM:0,WG:2,CF:2},"4-2-3-1":{GK:1,CB:2,SB:2,CM:2,AM:1,WG:2,CF:1},"4-3-3":{GK:1,CB:2,SB:2,CM:3,AM:0,WG:2,CF:1},"3-4-2-1":{GK:1,CB:3,SB:2,CM:2,AM:2,WG:0,CF:1}},Hf={GK:"GK",CB:"CB",SB:"SB",DMF:"CM",CMF:"CM",OMF:"AM",SS:"AM",WG:"WG",CF:"CF"},SM={GK:[["GK",0]],CB:[["CB",0]],SB:[["SB",0],["WG",-3]],DMF:[["CM",1.5],["CB",-1.5]],CMF:[["CM",0],["AM",-2]],OMF:[["AM",0],["CM",-2],["WG",-2]],WG:[["WG",0],["AM",-1],["SB",-3]],SS:[["AM",0],["CF",-1]],CF:[["CF",0],["AM",-2]]},bM=(i,t)=>t==="CM"?3:i>=2?2:1;function EM(i,t){const e=pu[_e(i).formation]||pu["4-4-2"],n=SM[t].filter(([s])=>e[s]>0).map(([s,r])=>({g:s,pen:r,slots:e[s]}));return n.length?n:[{g:Hf[t],pen:0,slots:1}]}const mu=(i,t,e)=>i+.3*(t-50)+(e-3)*1.5;function Ol(i,t,e,n=0){const s=()=>e?nn(e)*1.2:0,r=mu(t.ovr,t.trust,t.cond);let a=null;for(const{g:o,pen:l,slots:c}of EM(i,t.pos)){const h=je(i).filter(g=>Hf[g.pos_detail]===o&&!(e&&e()<.06)).map(g=>mu(g.ovr,35+45*g.share,3)-(g.share>=.55?n:0)+s()),u=r+l+s(),f=h.filter(g=>g>u).length,p=bM(c,o),m=f<c?0:f<c+p?1:2,_={rank:f,slots:c,bench:p,g:o,key:m};(!a||m<a.key||m===a.key&&f-c<a.rank-a.slots)&&(a=_)}return a}function wM(i){var n;if(i.phase!=="trained")return(n=i.week.cur)==null?void 0:n.role;const t=i.me,e=i.week.cur;return ai(i,s=>{if(t.inj>0){e.role="inj";return}if(e.comp==="j1"&&t.susp>0){e.role="susp",t.susp--;return}if(e.comp!=="j1"&&t.suspC>0){e.role="susp",t.suspC--;return}const r=e.comp==="j1"?0:e.si<=(e.comp==="levain"?2:1)?4:1,{rank:a,slots:o,bench:l,g:c}=Ol(t.club,t,s,r);e.role=a<o?"start":a<o+l?"bench":"out",e.rank=a+1,e.slots=o,e.group=c}),i.phase="announced",e.role==="start"&&!t.career.starts&&qt(i,"はじめての先発に選ばれました"),e.role}function TM(i,t,e){const n=i.me;n.club=t,n.num=e,n.trust=30,n.contract={years:3,salary:Ul(n.ovr,n.age)},Bl(i,[...Nt.clubs].sort((s,r)=>r.strength-s.strength).slice(0,2).map(s=>s.id)),i.offers=[],delete i.profile,qt(i,`${_e(t).name}に入団しました。背番号は${e}`)}const AM=i=>{const t=dr(i).getDay();return gs(i,-((t+6)%7))};function Bl(i,t){ai(i,s=>{i.fixtures=hM(Nt.clubs.map(r=>r.id),i.year,s).map(r=>({...r,hg:null,ag:null})),i.cups=uM(s,i.year,t)});const e=[];for(let s=1;s<=38;s++)e.push({comp:"j1",r:s,date:i.fixtures.find(r=>r.r===s).date});for(const s of["levain","emperor"])i.cups[s].stages.forEach((r,a)=>r.dates.forEach((o,l)=>e.push({comp:s,si:a,li:l,date:o})));e.sort((s,r)=>s.date<r.date?-1:s.date>r.date||s.comp==="j1"?1:-1);const n=new Map;for(const s of e){const r=AM(s.date);n.has(r)||n.set(r,{mon:r,items:[]}),n.get(r).items.push(s)}i.weeks=[...n.values()].sort((s,r)=>s.mon<r.mon?-1:1),i.wk=0,i.round=1,i.stats={},i.mstats={},i.mrat=[],i.log=[],Object.assign(i.me,{season:tr(),cup:tr(),yellows:0}),i.phase="week",Wf(i)}const bs=i=>i.comp==="j1"?`j1:${i.r}`:`${i.comp}:${i.si}:${i.li}`;function Wf(i){const t=i.weeks[i.wk],e=t.items.find(n=>n.comp==="j1");e&&(i.round=e.r),i.week={mon:t.mon,train:null,cur:null,results:[],done:[]}}function Xf(i,t){const e=i.me.club;if(t.comp==="j1"){const a=i.fixtures.find(o=>o.r===t.r&&(o.h===e||o.a===e));return a?{comp:"j1",r:t.r,date:a.date,h:a.h,a:a.a,key:bs(t),role:null}:null}const n=i.cups[t.comp].stages[t.si],s=(n.ties||[]).find(a=>a.a===e||a.b===e);if(!s)return null;const r=s.legs[t.li];return{comp:t.comp,si:t.si,li:t.li,date:r.date,h:r.h,a:r.a,key:bs(t),role:null,stage:n.name,legs:s.legs.length}}const qf=(i,t)=>t.comp==="j1"?i.fixtures.find(e=>e.r===t.r&&e.h===t.h):i.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a).legs[t.li],$f=(i,t)=>t.comp==="j1"?null:i.cups[t.comp].stages[t.si].ties.find(e=>e.legs[t.li].h===t.h&&e.legs[t.li].a===t.a),Yf=i=>i.comp==="j1"?`J1 第${i.r}節`:`${fs[i.comp]} ${i.stage}${i.legs>1?`（第${i.li+1}戦）`:""}`,jf=i=>t=>Jy(t,i.me);function Kf(i,t,e,n){const s=i.me.club,r=jf(i);if(e.comp==="j1"){for(const l of i.fixtures)if(!(l.r!==e.r||l.hg!=null||n&&(l.h===s||l.a===s))){[l.hg,l.ag]=Zy(t,r(l.h),r(l.a));for(const[c,h]of[[l.h,l.hg],[l.a,l.ag]])for(const u of ol(t,c,h))On(i.stats,u.s,0),On(i.stats,u.a,1),On(i.mstats,u.s,0),On(i.mstats,u.a,1)}return}const a=i.cups[e.comp],o=a.stages[e.si];for(const l of o.ties||[]){const c=l.legs[e.li];c.hg==null&&!(n&&(l.a===s||l.b===s))&&fM(t,c,o,r)}if(e.li===o.dates.length-1)for(const l of o.ties||[])kf(t,l,o,r);zf(t,a)}function RM(i,t){for(const e of i.weeks[i.wk].items){if(i.week.done.includes(bs(e)))continue;const n=Xf(i,e);if(n)return n;Kf(i,t,e,!1),i.week.done.push(bs(e))}return null}function kl(i){const t=ai(i,e=>RM(i,e));i.week.cur=t,i.phase=t?"trained":"done"}function Jf(i){if(!i.week)return`${i.year}-07-20`;const t=i.week.cur;return i.phase==="week"?gs(i.week.mon,1):i.phase==="trained"&&t?gs(t.date,dr(t.date).getDay()===3?0:-1):(i.phase==="announced"||i.phase==="played")&&t?t.date:gs(i.week.mon,6)}const ul={shoot:{name:"シュート練習",keys:["sht","cmp","pow"]},pass:{name:"パス回し",keys:["spa","ctl","off"]},duel:{name:"1対1",keys:["drb","acc","tkl"]},defense:{name:"守備の確認",keys:["def","tkl","hed"]},physical:{name:"フィジカル",keys:["spd","sta","phy"]},gk:{name:"セービング",keys:["gkr","gkc","gkp"]}};function CM(i,t){if(i.phase!=="week")return i.week.train;const e=i.me;let n;if(e.inj>0)n={menu:"rehab",name:"リハビリ",score:null,gp:2,trust:0,cond:0};else{const s=ul[t]||ul.pass;n=ai(i,r=>{const a=s.keys.reduce((f,p)=>f+e.attrs[p],0)/s.keys.length,o=Math.round(Xt(50+(a-e.ovr)*1.2+(e.cond-3)*6+nn(r)*14,5,100)),l=Math.round((6+6*o/100)*Df(e.age)),c=Xt(Math.round((o-40)/15),-2,4);let h=0;o>=75&&De(r,.5)?h=1:o<30&&De(r,.4)&&(h=-1);const u=De(r,.003)?bn(r,[1,1,2]):0;return{menu:t,name:s.name,score:o,gp:l,trust:c,cond:h,inj:u}}),n.inj&&(e.inj=n.inj,qt(i,`練習中にけが。全治${n.inj}週間`))}return e.gp+=n.gp,e.gpTotal+=n.gp,e.trust=Xt(e.trust+n.trust,0,100),e.cond=Xt(e.cond+n.cond,1,5),i.week.train=n,kl(i),n}function LM(i){var l;if(i.phase!=="announced")return i.week.results[i.week.results.length-1];const t=i.me,e=i.week.cur,n=i.weeks[i.wk].items.find(c=>bs(c)===e.key),s=ai(i,c=>{Kf(i,c,n,!0);const h=qf(i,e),u=jf(i),f=h.h===t.club?h.a:h.h,p=e.comp==="j1"?null:i.cups[e.comp].stages[e.si],m=mM(c,{me:t,fx:{r:e.r??0,date:e.date,h:h.h,a:h.a},myStr:u(t.club),oppStr:ya(f)?u(f):_e(f).strength,role:["inj","susp"].includes(e.role)?"out":e.role,trust:t.trust,neutral:!!(p!=null&&p.final)});if(m.role=e.role,m.comp=e.comp,m.label=Yf(e),m.r=e.r??null,m.stage=e.stage??null,m.li=e.li??0,m.hid=h.h,m.aid=h.a,h.hg=m.hg,h.ag=m.ag,e.comp==="j1")for(const _ of m.goals)On(i.stats,_.s,0),On(i.stats,_.a,1),On(i.mstats,_.s,0),On(i.mstats,_.a,1);else{if(n.li===p.dates.length-1)for(const g of p.ties)kf(c,g,p,u);zf(c,i.cups[e.comp]);const _=$f(i,e);_.w&&(m.tie={w:_.w,et:_.et||null,pk:_.pk||null,won:_.w===t.club,final:!!p.final})}return m.min>0&&De(c,(.014+(t.cond<=2?.008:0))*m.min/90)&&(m.inj=bn(c,[1,1,2,2,3,4,6])),m});i.week.done.push(e.key);const r=[e.comp==="j1"?t.season:t.cup,t.career];if(s.min>0)for(const c of r)c.apps++,c.min+=s.min,c.g+=s.g,c.a+=s.a,c.yellow+=s.yellow,s.role==="start"&&c.starts++,s.rating!=null&&(c.rsum+=s.rating,c.rn++);e.comp==="j1"&&(On(i.mstats,"me",0,0),s.rating!=null&&i.mrat.push(s.rating));let a=0,o=0;return s.rating!=null?(a=Xt(Math.round((s.rating-6)*7),-5,7)+(s.role==="start"&&s.rating>=7?1:0),o=Math.round(s.min/90*Math.max(2,6+(s.rating-6)*6)*Df(t.age))):s.min>0&&(o=1),s.red&&(a-=3,e.comp==="j1"?t.susp+=1:t.suspC+=1,qt(i,`${s.label}で退場。次の${e.comp==="j1"?"J1":"カップ戦"}は出場停止`)),s.yellow&&e.comp==="j1"&&(t.yellows+=s.yellow,t.yellows%4===0&&(t.susp+=1,qt(i,`警告が${t.yellows}枚になり、次のJ1は出場停止`))),s.inj&&(t.inj=s.inj,qt(i,`${s.label}でけが。全治${s.inj}週間`)),t.trust=Xt(t.trust+a,0,100),t.gp+=o,t.gpTotal+=o,ai(i,c=>{const h=c();t.cond=Xt(t.cond+(h<.22?-1:h>.8?1:0)-(s.min>=85&&De(c,.2)?1:0),1,5)}),s.dTrust=a,s.gp=o,s.year=i.year,i.week.results.push(s),i.log.push(s),i.phase="played",s.g>0&&t.career.g===s.g&&qt(i,`プロ初ゴール！ ${_e(s.opp).short}戦`),s.rating!=null&&s.rating>=8&&qt(i,`${_e(s.opp).short}戦で評価点 ${s.rating.toFixed(1)}。チームの勝利に大きく貢献`),s.tie&&qt(i,s.tie.won?s.tie.final?`${fs[e.comp]}で優勝！`:`${fs[e.comp]}、${e.stage}を勝ち抜けました`:`${fs[e.comp]}は${e.stage}で敗退しました`),(l=s.tie)!=null&&l.final&&s.tie.won&&t.awards.push({year:i.year,name:`${fs[e.comp]}優勝`,title:!0}),s}function PM(i){i.phase==="played"&&kl(i)}function DM(i){if(i.phase==="played"&&kl(i),i.phase!=="done")return;const t=i.me,e=i.week.mon;if(t.inj>0&&(t.inj--,t.trust=Xt(t.trust-1,0,100),t.inj||qt(i,"けがが治りました。練習に戻ります")),i.wk++,i.wk>=i.weeks.length){gu(i,e),i.phase="seasonEnd",IM(i);return}if(Wf(i),i.phase="week",i.week.mon.slice(0,7)!==e.slice(0,7)&&gu(i,e),i.pending=(i.pending||[]).filter(n=>n.until==null||n.until>i.wk),i.weeks[i.wk].items.some(n=>n.comp==="j1"&&n.r===20)){const n=i.pending.length;nM(i),i.pending.slice(n).forEach(s=>{s.until=i.wk+4})}i.round===20&&i.weeks[i.wk].items.some(n=>n.comp==="j1"&&n.r===20)&&qt(i,"ウインターブレークが明けました。J1の後半戦がはじまります")}function gu(i,t){const e=i.mstats;i.mstats={};const n=i.mrat;i.mrat=[];const s=+t.slice(5,7),r=Object.entries(e).filter(([c])=>c!=="me").map(([c,h])=>({id:c,sc:h[0]+.6*h[1]}));if(!r.length)return;const a=e.me,o=n.length?n.reduce((c,h)=>c+h,0)/n.length:0;n.length>=3&&r.push({id:"me",sc:((a==null?void 0:a[0])||0)+.6*((a==null?void 0:a[1])||0)+(o-6.6)*3}),r.sort((c,h)=>h.sc-c.sc);const l=r[0];if(l.id==="me")i.me.awards.push({year:i.year,name:`月間MVP（${s}月）`}),qt(i,`${s}月の月間MVPに選ばれました！`);else{const c=Qs(l.id);c&&qt(i,`${s}月の月間MVPは ${c.name}（${_e(c.club).short}）`)}}function IM(i){const t=Da(i.fixtures),e=t.find(s=>s.id===i.me.club);i.pending=[],qt(i,`シーズン終了。${_e(i.me.club).short}は ${e.rank}位（勝点${e.pts}）。優勝は${_e(t[0].id).short}`);const n=i.lastAwards=tM(i);for(const s of n.mine)qt(i,`表彰：${s}`)}const UM=i=>{i.phase==="seasonEnd"&&iM(i)},NM=(i,t,e)=>sM(i,t,e),FM=i=>rM(i),OM=i=>Bf(i),BM=i=>Of(i);function kM(i){return i.me.wantMove?!1:(i.me.wantMove=!0,i.me.trust=Xt(i.me.trust-10,0,100),qt(i,"移籍希望を出しました。次の移籍の窓でオファーが増えます"),!0)}const Zf=31,Qf=["spd","acc","sta","jmp"],td=(i,t)=>i.age>=Zf&&Qf.includes(t);function zM(i,t){const e=i.me,n=e.attrs[t];if(n==null||n>=99||td(e,t))return!1;const s=Yy(t,n,e.pos);return e.gp<s?!1:(e.gp-=s,e.attrs[t]=n+1,e.ovr=Pa(e.attrs,e.pos),!0)}const cr=i=>i.rn?i.rsum/i.rn:null,GM=i=>Da(i.fixtures),VM=(i,t=0,e=20)=>ll(i.stats,t,e),ed=i=>`${i.last} ${i.first}`;function qt(i,t){i.news.unshift({date:Jf(i),text:t}),i.news.length=Math.min(i.news.length,80)}const HM=i=>Lf(i),WM=(i,t)=>i.fixtures.find(e=>e.r===t&&(e.h===i.me.club||e.a===i.me.club)),XM=(i,t)=>i.fixtures.filter(e=>e.r===t);function qM(i){var t,e,n;if((t=i.week)!=null&&t.cur&&i.phase!=="played")return i.week.cur;for(const s of((n=(e=i.weeks)==null?void 0:e[i.wk])==null?void 0:n.items)||[]){if(i.week.done.includes(bs(s)))continue;const r=Xf(i,s);if(r)return r}return null}const $M=i=>{var t,e;return((e=(t=i.week)==null?void 0:t.results)==null?void 0:e[i.week.results.length-1])||null};function YM(i,t){if(t.comp==="j1")return i.fixtures.filter(s=>s.r===t.r&&s.h!==t.hid&&s.a!==t.hid);const e=i.cups[t.comp],n=e.stages.find(s=>s.name===t.stage);return((n==null?void 0:n.ties)||[]).filter(s=>s.a!==i.me.club&&s.b!==i.me.club).map(s=>s.legs[t.li])}const PS=Object.freeze(Object.defineProperty({__proto__:null,AGE_LOCK:Zf,COMP:fs,COND:gM,FREE_MAX:Gf,FREE_POINTS:vM,LOCKED:Qf,ORIGIN:hl,OUTLOOK:MM,ROLE:_M,TRAINING:ul,VERSION:Ua,announce:wM,avgRating:cr,decide:NM,fullName:ed,grow:zM,join:TM,lastResult:$M,leagueFixture:WM,legend:BM,lineName:HM,locked:td,makeOffers:Vf,matchFx:qf,matchLabel:Yf,matchTie:$f,newCareer:xM,news:qt,next:PM,nextWeek:DM,offseason:UM,othersOf:YM,outlook:Na,playRound:LM,requestMove:kM,retire:OM,roundFixtures:XM,scorers:VM,setupSeason:Bl,startSeason:FM,table:GM,today:Jf,train:CM,upcoming:qM,withRngPublic:Ss},Symbol.toStringTag,{value:"Module"})),jM="legend-road",fl="saves",zl="legend-road.save.",nd=[1,2,3];let Hs=null;function KM(){return Hs||(Hs=new Promise((i,t)=>{if(typeof indexedDB>"u")return t(new Error("no indexedDB"));const e=indexedDB.open(jM,1);e.onupgradeneeded=()=>e.result.createObjectStore(fl),e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}).catch(i=>{throw Hs=null,i}),Hs)}async function Gl(i,t){const e=await KM();return new Promise((n,s)=>{const r=e.transaction(fl,i),a=r.objectStore(fl),o=t(a);r.oncomplete=()=>n(o==null?void 0:o.result),r.onerror=()=>s(r.error)})}const Vl=new Map;async function id(i,t){try{await Gl("readwrite",e=>e.put(t,i));return}catch{}try{localStorage.setItem(zl+i,JSON.stringify(t));return}catch{}Vl.set(i,t)}async function Hl(i){try{return await Gl("readonly",t=>t.get(i))??null}catch{}try{const t=localStorage.getItem(zl+i);if(t)return JSON.parse(t)}catch{}return Vl.get(i)??null}async function JM(i){try{await Gl("readwrite",t=>t.delete(i))}catch{}try{localStorage.removeItem(zl+i)}catch{}Vl.delete(i)}function sd(i){const t=i.me;return{name:`${t.last} ${t.first}`,club:t.club,pos:t.pos,ovr:t.ovr,age:t.age,year:i.year,round:i.round,phase:i.phase}}async function rd(i,t){await id(i,{v:Ua,at:Date.now(),summary:sd(t),state:t})}async function ZM(i){const t=await Hl(i);return t?od(t.state):null}async function QM(i){await JM(i)}async function Wl(){return Promise.all(nd.map(async i=>{const t=await Hl(i);return t?{slot:i,at:t.at,...t.summary}:{slot:i,empty:!0}}))}async function ad(){return(await Wl()).filter(t=>!t.empty).sort((t,e)=>e.at-t.at)[0]||null}function od(i){if(!i||typeof i!="object"||!i.me)throw new Error("セーブデータの形がちがいます");const t=i.me;return t.awards||(t.awards=[]),t.history||(t.history=[]),t.cup||(t.cup={apps:0,starts:0,min:0,g:0,a:0,rsum:0,rn:0,motm:0,yellow:0}),t.contract||(t.contract={years:3,salary:500}),i.pending||(i.pending=[]),i.world||(i.world=null),i}async function tS(i){const t=await ld();t.unshift(i),await id("hall",t.slice(0,50))}async function ld(){return await Hl("hall")||[]}function cd(i){return JSON.stringify({app:"legend-road",v:Ua,at:new Date().toISOString(),state:i})}function eS(i){const t=new Date,e=`legend-road_${i.me.last}_${t.getFullYear()}${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}.json`,n=URL.createObjectURL(new Blob([cd(i)],{type:"application/json"})),s=document.createElement("a");return s.href=n,s.download=e,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3),e}async function hd(i){const t=JSON.parse(await i.text());if(t.app!=="legend-road"||!t.state)throw new Error("LEGEND ROAD のセーブファイルではありません");return od(t.state)}const DS=Object.freeze(Object.defineProperty({__proto__:null,SLOTS:nd,addHall:tS,deleteSlot:QM,exportFile:eS,exportText:cd,importFile:hd,latestSlot:ad,listHall:ld,listSlots:Wl,loadSlot:ZM,saveSlot:rd,summary:sd},Symbol.toStringTag,{value:"Module"})),nS=i=>{var t;return((t=Vy.find(e=>e.id===i))==null?void 0:t.short)??""},iS=i=>{const t=new Date(i);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`},sS=i=>i.phase==="offers"?"入団先を選ぶところ":i.phase==="seasonEnd"?`${i.year%100}/${(i.year+1)%100}シーズン終了`:`${i.year%100}/${(i.year+1)%100}シーズン・第${i.round}節`;function ud(i){return new Promise(async t=>{let e=!1;const n=l=>{e||(e=!0,o(),t(l))},s=await Wl(),r=ae("<div></div>");r.append(ae(`<p class="muted" style="font-size:13px;line-height:1.6;margin:0 0 12px">${i==="new"?"新しい選手を作る枠を選んでください。":"続きから遊ぶ枠を選んでください。"}</p>`));const a=ae('<div class="slots"></div>');r.append(a);for(const l of s){const c=ae(l.empty?`<button class="slot empty" ${i==="load"?"disabled":""}><div><p class="t">空き</p><p class="s">セーブデータなし</p></div><p class="n">枠 ${l.slot}</p></button>`:`<button class="slot"><div><p class="t">${l.name}</p><p class="s">${nS(l.club)||"クラブ未定"}・${l.pos}・総合${l.ovr}・${sS(l)}<br>${iS(l.at)} にセーブ</p></div><p class="n">枠 ${l.slot}</p></button>`);c.addEventListener("click",async()=>{i==="new"&&!l.empty&&!await su("上書きの確認",`枠 ${l.slot} の「${l.name}」のデータは消えます。<wbr>新しい選手を作りますか？`,"上書きする",!0)||n(l.slot)}),a.append(c)}if(i==="load"){const l=ae('<input type="file" accept="application/json,.json" hidden>'),c=ae('<button class="btn small" style="margin-top:14px;width:100%">ファイルから読みこむ</button>');c.addEventListener("click",()=>l.click()),l.addEventListener("change",async()=>{const h=l.files[0];if(h)try{const u=await hd(h),f=s.find(p=>p.empty)||s.slice().sort((p,m)=>p.at-m.at)[0];if(!f.empty&&!await su("上書きの確認",`空いている枠がないので、いちばん古い枠 ${f.slot}（${f.name}）に上書きします。<wbr>よろしいですか？`,"上書きする",!0))return;await rd(f.slot,u),Hn(`枠 ${f.slot} に読みこみました`),n(f.slot)}catch(u){Hn(u.message||"読みこめませんでした")}}),r.append(c,l)}const o=Dl(i==="new"?"新しく始める":"続きから",r,()=>{e||(e=!0,t(null))})})}Ad();const cn=new ry(document.getElementById("stage")),fd=()=>cn.level==="low"?"low":"high";Uy(i=>{if(document.querySelector(".update"))return;const t=ae('<div class="update" role="status"><p>新しい版があります</p><button class="btn small primary">更新する</button></div>');t.querySelector("button").addEventListener("click",()=>{t.remove(),Hn("更新しています…"),i()}),document.body.append(t)});let ds=null;function pr(){cn.paused=!1,ds=Ry(fd()),cn.show(ds.scene,ds.camera,ds.update),ky({onCameraTest:_d,onNew:rS,onContinue:aS,latest:ad().catch(()=>null)})}let Ge=null;const dd=async()=>{if(!Ge){const i=setTimeout(()=>Hn("読み込み中…"),300);Ge=await zn(()=>import("./career-Btbw_uYu.js"),[],import.meta.url),clearTimeout(i)}return Ge};async function rS(){const i=await ud("new");i&&(await dd(),pd(i))}function pd(i,t){cn.paused=!1,zn(async()=>{const{showCreate:e}=await import("./create-D4ZB3ACT.js");return{showCreate:e}},[],import.meta.url).then(({showCreate:e})=>e({scene:ds,draft:t,onBack:()=>{ds.view("title"),pr()},onDone:async n=>{Ge.session.start(Ge.C.newCareer(n),i),md(n)}}))}function md(i){cn.paused=!0,zn(async()=>{const{showOffers:t}=await import("./offers-BD8C0f17.js");return{showOffers:t}},__vite__mapDeps([0,1]),import.meta.url).then(({showOffers:t})=>t({state:Ge.session.state,onJoin:(e,n)=>{Ge.session.act(s=>Ge.C.join(s,e,n)),Ge.session.save(),gd()},onBack:()=>{const e=Ge.session.slot;pd(e,i||Ge.session.state.profile)}}))}async function aS(){const i=await ud("load");if(i){await dd();try{await Ge.session.load(i)}catch{Hn("セーブデータを読めませんでした");return}Ge.session.state&&(Ge.session.state.phase==="offers"?md():gd())}}function gd(){cn.paused=!0,zn(async()=>{const{showCareer:i}=await import("./career-CEwlYJ40.js");return{showCareer:i}},__vite__mapDeps([2,3,1]),import.meta.url).then(({showCareer:i})=>i({onTitle:pr}))}function _d(){let i=null;const t=()=>{const n=Cy(fd(),r=>i==null?void 0:i.minimap(r),r=>i==null?void 0:i.event(r));let s=0;return cn.show(n.scene,n.camera,(r,a)=>{n.update(r,a),s+=r,s>.5&&(s=0,i==null||i.fps(cn.fps,cn.level))}),n};let e=null;i=Gy({onBack:pr,onRestart:()=>e.reset()}),e=t()}const vd=ae('<p class="boot" role="status">読み込み中…</p>');document.getElementById("ui").append(vd);Promise.race([wf().catch(i=>console.warn("選手のモデルを読めなかった",i)),new Promise(i=>setTimeout(i,8e3))]).then(()=>{vd.remove(),pr()});window.__LR={stage:cn,goTitle:pr,goCameraTest:_d,career:()=>Ge,spec:{SKELETON:ga,PALETTE:La,SHIRT_Y:Ai,HEAD_Y:Ri},looks(i,t=7){let e=t>>>0;const n=()=>(e=e*1664525+1013904223>>>0)/4294967296;return Array.from({length:i},()=>Ef(n))},lab(){const i=Ly();return document.getElementById("ui").innerHTML="",cn.paused=!0,cn.show(i.scene,i.camera,i.update),window.__lab=i}};export{Ae as $,Yf as A,LM as B,gM as C,wM as D,CM as E,Ey as F,YM as G,nu as H,fs as I,bS as J,LS as K,NM as L,tS as M,gs as N,hl as O,wS as P,Dl as Q,_M as R,Po as S,ul as T,td as U,Yy as V,VM as W,Xy as X,ES as Y,Zf as Z,zM as _,el as a,hS as a$,kM as a0,OM as a1,eS as a2,zy as a3,rd as a4,ZM as a5,hs as a6,RS as a7,Vy as a8,PS as a9,ue as aA,vS as aB,SS as aC,ln as aD,$v as aE,er as aF,za as aG,op as aH,sc as aI,Ke as aJ,Re as aK,ra as aL,Wo as aM,gn as aN,ex as aO,oi as aP,tx as aQ,Ie as aR,Kt as aS,Fe as aT,Kv as aU,fS as aV,tf as aW,dS as aX,pS as aY,bi as aZ,Ue as a_,DS as aa,Ml as ab,hr as ac,Fn as ad,We as ae,yS as af,ie as ag,dn as ah,oS as ai,cS as aj,lS as ak,fr as al,MS as am,_S as an,mS as ao,ut as ap,Ft as aq,Vn as ar,we as as,xS as at,ls as au,Wt as av,D as aw,uS as ax,ws as ay,Ah as az,vM as b,Hu as b0,Sl as b1,gS as b2,Qu as b3,aa as b4,oa as b5,da as b6,Ne as b7,ma as b8,pa as b9,ur as ba,Jt as bb,si as bc,Ra as bd,Wn as be,_n as bf,gy as bg,my as bh,by as bi,Sy as bj,Je as bk,ld as bl,Gf as c,_e as d,MM as e,ed as f,cr as g,ae as h,GM as i,UM as j,CS as k,Jf as l,Pf as m,DM as n,Pa as o,PM as p,$M as q,FM as r,AS as s,Hn as t,Rf as u,Qs as v,TS as w,su as x,cu as y,qM as z};
