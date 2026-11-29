(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bc="170",_f=0,Zc=1,Mf=2,Oh=1,bf=2,an=3,zi=0,Ye=1,rn=2,hn=0,ra=1,He=2,Jc=3,Qc=4,Sf=5,$n=100,wf=101,Ef=102,Tf=103,Af=104,Rf=200,Cf=201,kf=202,Pf=203,_l=204,Ml=205,Lf=206,Df=207,If=208,Uf=209,Nf=210,Ff=211,Of=212,Bf=213,zf=214,bl=0,Sl=1,wl=2,Xa=3,El=4,Tl=5,Al=6,Rl=7,Bh=0,Hf=1,Vf=2,Ln=0,zh=1,Hh=2,Vh=3,Gh=4,Gf=5,Wh=6,Kh=7,jh=300,Ya=301,$a=302,Cl=303,kl=304,uo=306,ua=1e3,ta=1001,Pl=1002,ti=1003,Wf=1004,tr=1005,Ie=1006,yo=1007,ln=1008,Ti=1009,qh=1010,Xh=1011,Bs=1012,Sc=1013,ha=1014,wi=1015,Ei=1016,wc=1017,Ec=1018,Za=1020,Yh=35902,$h=1021,Zh=1022,Xe=1023,Jh=1024,Qh=1025,Ha=1026,Ja=1027,Ys=1028,Tc=1029,zs=1030,Ac=1031,Rc=1033,Ir=33776,Ur=33777,Nr=33778,Fr=33779,Ll=35840,Dl=35841,Il=35842,Ul=35843,Nl=36196,Fl=37492,Ol=37496,Bl=37808,zl=37809,Hl=37810,Vl=37811,Gl=37812,Wl=37813,Kl=37814,jl=37815,ql=37816,Xl=37817,Yl=37818,$l=37819,Zl=37820,Jl=37821,Or=36492,Ql=36494,tc=36495,td=36283,ec=36284,ic=36285,nc=36286,Kf=3200,jf=3201,ed=0,qf=1,Tn="",Pe="srgb",ns="srgb-linear",ho="linear",re="srgb",ga=7680,tu=519,Xf=512,Yf=513,$f=514,id=515,Zf=516,Jf=517,Qf=518,tp=519,ac=35044,eu="300 es",cn=2e3,qr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_o=Math.PI/180,sc=180/Math.PI;function Dn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Qe(n,t,e){return Math.max(t,Math.min(e,n))}function ep(n,t){return(n%t+t)%t}function Mo(n,t,e){return(1-e)*n+e*t}function Ki(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6],this.y=a[1]*e+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,i,a,s,r,o,l,c){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c)}set(t,e,i,a,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],v=a[0],m=a[3],f=a[6],M=a[1],_=a[4],x=a[7],R=a[2],w=a[5],T=a[8];return s[0]=r*v+o*M+l*R,s[3]=r*m+o*_+l*w,s[6]=r*f+o*x+l*T,s[1]=c*v+u*M+h*R,s[4]=c*m+u*_+h*w,s[7]=c*f+u*x+h*T,s[2]=d*v+p*M+g*R,s[5]=d*m+p*_+g*w,s[8]=d*f+p*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-i*s*u+i*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,d=o*l-u*s,p=c*s-r*l,g=e*h+i*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(a*c-u*i)*v,t[2]=(o*i-a*r)*v,t[3]=d*v,t[4]=(u*e-a*l)*v,t[5]=(a*s-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(bo.makeScale(t,e)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<9;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bo=new Ft;function nd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ip(){const n=Xr("canvas");return n.style.display="block",n}const iu={};function ks(n){n in iu||(iu[n]=!0,console.warn(n))}function np(n,t,e){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function ap(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sp(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(n.r=dn(n.r),n.g=dn(n.g),n.b=dn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(n.r=Va(n.r),n.g=Va(n.g),n.b=Va(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Tn?ho:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function dn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const nu=[.64,.33,.3,.6,.15,.06],au=[.2126,.7152,.0722],su=[.3127,.329],ru=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[ns]:{primaries:nu,whitePoint:su,transfer:ho,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:au,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:nu,whitePoint:su,transfer:re,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:au,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let va;class rp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{va===void 0&&(va=Xr("canvas")),va.width=t.width,va.height=t.height;const i=va.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=va}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=dn(s[r]/255)*255;return i.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(dn(e[i]/255)*255):e[i]=dn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let op=0;class ad{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(So(a[r].image)):s.push(So(a[r]))}else s=So(a);i.url=s}return e||(t.images[this.uuid]=i),i}}function So(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lp=0;class Ve extends as{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,i=ta,a=ta,s=Ie,r=ln,o=Xe,l=Ti,c=Ve.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Dn(),this.name="",this.source=new ad(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case ta:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case ta:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=jh;Ve.DEFAULT_ANISOTROPY=1;class Wt{constructor(t=0,e=0,i=0,a=1){Wt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,a){return this.x=t,this.y=e,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,a,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(p+1)/2,R=(f+1)/2,w=(u+d)/4,T=(h+v)/4,C=(g+m)/4;return _>x&&_>R?_<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(_),a=w/i,s=T/i):x>R?x<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),i=w/a,s=C/a):R<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(R),i=T/s,a=C/s),this.set(i,a,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(d-u)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cp extends as{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Wt(0,0,t,e),this.scissorTest=!1,this.viewport=new Wt(0,0,t,e);const a={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ve(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,a=t.textures.length;i<a;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ad(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends cp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class sd extends Ve{constructor(t=null,e=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=ti,this.minFilter=ti,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class up extends Ve{constructor(t=null,e=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=ti,this.minFilter=ti,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oi{constructor(t=0,e=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=a}static slerpFlat(t,e,i,a,s,r,o){let l=i[a+0],c=i[a+1],u=i[a+2],h=i[a+3];const d=s[r+0],p=s[r+1],g=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==p||u!==g){let m=1-o;const f=l*d+c*p+u*g+h*v,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const R=Math.sqrt(_),w=Math.atan2(R,f*M);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}const x=o*M;if(l=l*m+d*x,c=c*m+p*x,u=u*m+g*x,h=h*m+v*x,m===1-o){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],h=s[r],d=s[r+1],p=s[r+2],g=s[r+3];return t[e]=o*g+u*h+l*p-c*d,t[e+1]=l*g+u*d+c*h-o*p,t[e+2]=c*g+u*p+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,a){return this._x=t,this._y=e,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),h=o(s/2),d=l(i/2),p=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,e/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-i*c,this._z=s*u+r*c+i*l-a*o,this._w=r*u-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,a=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*a+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=r*h+this._w*d,this._x=i*h+this._x*d,this._y=a*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*a,this.y=s[1]*e+s[4]*i+s[7]*a,this.z=s[2]*e+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*i),u=2*(o*e-s*a),h=2*(s*i-r*e);return this.x=e+l*c+r*h-o*u,this.y=i+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*a,this.y=s[1]*e+s[5]*i+s[9]*a,this.z=s[2]*e+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return e*e+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const a=Math.sin(e)*t;return this.x=a*Math.sin(i),this.y=Math.cos(e)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wo=new P,lu=new Oi;class $s{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ci):Ci.fromBufferAttribute(s,r),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),er.copy(i.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),ir.subVectors(this.max,ps),xa.subVectors(t.a,ps),ya.subVectors(t.b,ps),_a.subVectors(t.c,ps),vn.subVectors(ya,xa),xn.subVectors(_a,ya),zn.subVectors(xa,_a);let e=[0,-vn.z,vn.y,0,-xn.z,xn.y,0,-zn.z,zn.y,vn.z,0,-vn.x,xn.z,0,-xn.x,zn.z,0,-zn.x,-vn.y,vn.x,0,-xn.y,xn.x,0,-zn.y,zn.x,0];return!Eo(e,xa,ya,_a,ir)||(e=[1,0,0,0,1,0,0,0,1],!Eo(e,xa,ya,_a,ir))?!1:(nr.crossVectors(vn,xn),e=[nr.x,nr.y,nr.z],Eo(e,xa,ya,_a,ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zi=[new P,new P,new P,new P,new P,new P,new P,new P],Ci=new P,er=new $s,xa=new P,ya=new P,_a=new P,vn=new P,xn=new P,zn=new P,ps=new P,ir=new P,nr=new P,Hn=new P;function Eo(n,t,e,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){Hn.fromArray(n,s);const o=a.x*Math.abs(Hn.x)+a.y*Math.abs(Hn.y)+a.z*Math.abs(Hn.z),l=t.dot(Hn),c=e.dot(Hn),u=i.dot(Hn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const hp=new $s,ms=new P,To=new P;class Zs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hp.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),a=(i-this.radius)*.5;this.center.addScaledVector(ms,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(To)),this.expandByPoint(ms.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ji=new P,Ao=new P,ar=new P,yn=new P,Ro=new P,sr=new P,Co=new P;class Cc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,a){Ao.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),yn.copy(this.origin).sub(Ao);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ar),o=yn.dot(this.direction),l=-yn.dot(ar),c=yn.lengthSq(),u=Math.abs(1-r*r);let h,d,p,g;if(u>0)if(h=r*l-o,d=r*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Ao).addScaledVector(ar,d),p}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);const i=Ji.dot(this.direction),a=Ji.dot(Ji)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,a=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,a=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,a,s){Ro.subVectors(e,t),sr.subVectors(i,t),Co.crossVectors(Ro,sr);let r=this.direction.dot(Co),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;yn.subVectors(this.origin,t);const l=o*this.direction.dot(sr.crossVectors(yn,sr));if(l<0)return null;const c=o*this.direction.dot(Ro.cross(yn));if(c<0||l+c>r)return null;const u=-o*yn.dot(Co);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,a,s,r,o,l,c,u,h,d,p,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c,u,h,d,p,g,v,m)}set(t,e,i,a,s,r,o,l,c,u,h,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,a=1/Ma.setFromMatrixColumn(t,0).length(),s=1/Ma.setFromMatrixColumn(t,1).length(),r=1/Ma.setFromMatrixColumn(t,2).length();return e[0]=i[0]*a,e[1]=i[1]*a,e[2]=i[2]*a,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=r*u,p=r*h,g=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,p=l*h,g=c*u,v=c*h;e[0]=d+v*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,p=l*h,g=c*u,v=c*h;e[0]=d-v*o,e[4]=-r*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*u,e[9]=v-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,p=r*h,g=o*u,v=o*h;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+p,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=r*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,fp)}lookAt(t,e,i){const a=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),_n.crossVectors(i,li),_n.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),_n.crossVectors(i,li)),_n.normalize(),rr.crossVectors(li,_n),a[0]=_n.x,a[4]=rr.x,a[8]=li.x,a[1]=_n.y,a[5]=rr.y,a[9]=li.y,a[2]=_n.z,a[6]=rr.z,a[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],M=i[3],_=i[7],x=i[11],R=i[15],w=a[0],T=a[4],C=a[8],S=a[12],y=a[1],k=a[5],N=a[9],F=a[13],H=a[2],q=a[6],V=a[10],J=a[14],G=a[3],nt=a[7],st=a[11],St=a[15];return s[0]=r*w+o*y+l*H+c*G,s[4]=r*T+o*k+l*q+c*nt,s[8]=r*C+o*N+l*V+c*st,s[12]=r*S+o*F+l*J+c*St,s[1]=u*w+h*y+d*H+p*G,s[5]=u*T+h*k+d*q+p*nt,s[9]=u*C+h*N+d*V+p*st,s[13]=u*S+h*F+d*J+p*St,s[2]=g*w+v*y+m*H+f*G,s[6]=g*T+v*k+m*q+f*nt,s[10]=g*C+v*N+m*V+f*st,s[14]=g*S+v*F+m*J+f*St,s[3]=M*w+_*y+x*H+R*G,s[7]=M*T+_*k+x*q+R*nt,s[11]=M*C+_*N+x*V+R*st,s[15]=M*S+_*F+x*J+R*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+s*l*h-a*c*h-s*o*d+i*c*d+a*o*p-i*l*p)+v*(+e*l*p-e*c*d+s*r*d-a*r*p+a*c*u-s*l*u)+m*(+e*c*h-e*o*p-s*r*h+i*r*p+s*o*u-i*c*u)+f*(-a*o*u-e*l*h+e*o*d+a*r*h-i*r*d+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],M=h*m*c-v*d*c+v*l*p-o*m*p-h*l*f+o*d*f,_=g*d*c-u*m*c-g*l*p+r*m*p+u*l*f-r*d*f,x=u*v*c-g*h*c+g*o*p-r*v*p-u*o*f+r*h*f,R=g*h*l-u*v*l-g*o*d+r*v*d+u*o*m-r*h*m,w=e*M+i*_+a*x+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=M*T,t[1]=(v*d*s-h*m*s-v*a*p+i*m*p+h*a*f-i*d*f)*T,t[2]=(o*m*s-v*l*s+v*a*c-i*m*c-o*a*f+i*l*f)*T,t[3]=(h*l*s-o*d*s-h*a*c+i*d*c+o*a*p-i*l*p)*T,t[4]=_*T,t[5]=(u*m*s-g*d*s+g*a*p-e*m*p-u*a*f+e*d*f)*T,t[6]=(g*l*s-r*m*s-g*a*c+e*m*c+r*a*f-e*l*f)*T,t[7]=(r*d*s-u*l*s+u*a*c-e*d*c-r*a*p+e*l*p)*T,t[8]=x*T,t[9]=(g*h*s-u*v*s-g*i*p+e*v*p+u*i*f-e*h*f)*T,t[10]=(r*v*s-g*o*s+g*i*c-e*v*c-r*i*f+e*o*f)*T,t[11]=(u*o*s-r*h*s-u*i*c+e*h*c+r*i*p-e*o*p)*T,t[12]=R*T,t[13]=(u*v*a-g*h*a+g*i*d-e*v*d-u*i*m+e*h*m)*T,t[14]=(g*o*a-r*v*a-g*i*l+e*v*l+r*i*m-e*o*m)*T,t[15]=(r*h*a-u*o*a+u*i*l-e*h*l-r*i*d+e*o*d)*T,this}scale(t){const e=this.elements,i=t.x,a=t.y,s=t.z;return e[0]*=i,e[4]*=a,e[8]*=s,e[1]*=i,e[5]*=a,e[9]*=s,e[2]*=i,e[6]*=a,e[10]*=s,e[3]*=i,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,a))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),a=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,i){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,d=s*c,p=s*u,g=s*h,v=r*u,m=r*h,f=o*h,M=l*c,_=l*u,x=l*h,R=i.x,w=i.y,T=i.z;return a[0]=(1-(v+f))*R,a[1]=(p+x)*R,a[2]=(g-_)*R,a[3]=0,a[4]=(p-x)*w,a[5]=(1-(d+f))*w,a[6]=(m+M)*w,a[7]=0,a[8]=(g+_)*T,a[9]=(m-M)*T,a[10]=(1-(d+v))*T,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,i){const a=this.elements;let s=Ma.set(a[0],a[1],a[2]).length();const r=Ma.set(a[4],a[5],a[6]).length(),o=Ma.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],ki.copy(this);const c=1/s,u=1/r,h=1/o;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,e.setFromRotationMatrix(ki),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,a,s,r,o=cn){const l=this.elements,c=2*s/(e-t),u=2*s/(i-a),h=(e+t)/(e-t),d=(i+a)/(i-a);let p,g;if(o===cn)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===qr)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,a,s,r,o=cn){const l=this.elements,c=1/(e-t),u=1/(i-a),h=1/(r-s),d=(e+t)*c,p=(i+a)*u;let g,v;if(o===cn)g=(r+s)*h,v=-2*h;else if(o===qr)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<16;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ma=new P,ki=new oe,dp=new P(0,0,0),fp=new P(1,1,1),_n=new P,rr=new P,li=new P,cu=new oe,uu=new Oi;class qi{constructor(t=0,e=0,i=0,a=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,a=this._order){return this._x=t,this._y=e,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],p=a[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class rd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pp=0;const hu=new P,ba=new Oi,Qi=new oe,or=new P,gs=new P,mp=new P,gp=new Oi,du=new P(1,0,0),fu=new P(0,1,0),pu=new P(0,0,1),mu={type:"added"},vp={type:"removed"},Sa={type:"childadded",child:null},ko={type:"childremoved",child:null};class Ue extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new P,e=new qi,i=new Oi,a=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ft}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ba.setFromAxisAngle(t,e),this.quaternion.multiply(ba),this}rotateOnWorldAxis(t,e){return ba.setFromAxisAngle(t,e),this.quaternion.premultiply(ba),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?or.copy(t):or.set(t,e,i);const a=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(gs,or,this.up):Qi.lookAt(or,gs,this.up),this.quaternion.setFromRotationMatrix(Qi),a&&(Qi.extractRotation(a.matrixWorld),ba.setFromRotationMatrix(Qi),this.quaternion.premultiply(ba.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=a,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}}Ue.DEFAULT_UP=new P(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new P,tn=new P,Po=new P,en=new P,wa=new P,Ea=new P,gu=new P,Lo=new P,Do=new P,Io=new P,Uo=new Wt,No=new Wt,Fo=new Wt;class bi{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,a){a.subVectors(i,e),Pi.subVectors(t,e),a.cross(Pi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,i,a,s){Pi.subVectors(a,e),tn.subVectors(i,e),Po.subVectors(t,e);const r=Pi.dot(Pi),o=Pi.dot(tn),l=Pi.dot(Po),c=tn.dot(tn),u=tn.dot(Po),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,g=(r*u-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,a){return this.getBarycoord(t,e,i,a,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,i,a,s,r,o,l){return this.getBarycoord(t,e,i,a,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,en.x),l.addScaledVector(r,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,e,i,a,s,r){return Uo.setScalar(0),No.setScalar(0),Fo.setScalar(0),Uo.fromBufferAttribute(t,e),No.fromBufferAttribute(t,i),Fo.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(Uo,s.x),r.addScaledVector(No,s.y),r.addScaledVector(Fo,s.z),r}static isFrontFacing(t,e,i,a){return Pi.subVectors(i,e),tn.subVectors(t,e),Pi.cross(tn).dot(a)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,a){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,i,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Pi.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,a,s){return bi.getInterpolation(t,this.a,this.b,this.c,e,i,a,s)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,a=this.b,s=this.c;let r,o;wa.subVectors(a,i),Ea.subVectors(s,i),Lo.subVectors(t,i);const l=wa.dot(Lo),c=Ea.dot(Lo);if(l<=0&&c<=0)return e.copy(i);Do.subVectors(t,a);const u=wa.dot(Do),h=Ea.dot(Do);if(u>=0&&h<=u)return e.copy(a);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(i).addScaledVector(wa,r);Io.subVectors(t,s);const p=wa.dot(Io),g=Ea.dot(Io);if(g>=0&&p<=g)return e.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ea,o);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return gu.subVectors(s,a),o=(h-u)/(h-u+(p-g)),e.copy(a).addScaledVector(gu,o);const f=1/(m+v+d);return r=v*f,o=d*f,e.copy(i).addScaledVector(wa,r).addScaledVector(Ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Oo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class mt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,a=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.toWorkingColorSpace(this,a),this}setHSL(t,e,i,a=Yt.workingColorSpace){if(t=ep(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Oo(r,s,t+1/3),this.g=Oo(r,s,t),this.b=Oo(r,s,t-1/3)}return Yt.toWorkingColorSpace(this,a),this}setStyle(t,e=Pe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dn(t.r),this.g=dn(t.g),this.b=dn(t.b),this}copyLinearToSRGB(t){return this.r=Va(t.r),this.g=Va(t.g),this.b=Va(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Yt.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Qe(Ke.r*255,0,255))*65536+Math.round(Qe(Ke.g*255,0,255))*256+Math.round(Qe(Ke.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ke.copy(this),e);const i=Ke.r,a=Ke.g,s=Ke.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Pe){Yt.fromWorkingColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,a=Ke.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,e,i){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(lr);const i=Mo(Mn.h,lr.h,e),a=Mo(Mn.s,lr.s,e),s=Mo(Mn.l,lr.l,e);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*a,this.g=s[1]*e+s[4]*i+s[7]*a,this.b=s[2]*e+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new mt;mt.NAMES=od;let xp=0;class On extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Dn(),this.name="",this.blending=ra,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=Ml,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_l&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==$n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const a=e.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class kc extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=yp();function yp(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(c&8388608);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:a,mantissaTable:s,exponentTable:r,offsetTable:o}}function _p(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Qe(n,-65504,65504),on.floatView[0]=n;const t=on.uint32View[0],e=t>>23&511;return on.baseTable[e]+((t&8388607)>>on.shiftTable[e])}function Mp(n){const t=n>>10;return on.uint32View[0]=on.mantissaTable[on.offsetTable[t]+(n&1023)]+on.exponentTable[t],on.floatView[0]}const Br={toHalfFloat:_p,fromHalfFloat:Mp},Re=new P,cr=new wt;class Jt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ac,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,a){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),a=le(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),a=le(a,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}}class ld extends Jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class cd extends Jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ne extends Jt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let bp=0;const vi=new oe,Bo=new Ue,Ta=new P,ci=new $s,vs=new $s,ze=new P;class Ee extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?cd:ld)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return Bo.lookAt(t),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ne(i,3))}else{for(let i=0,a=e.count;i<a;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,a=e.length;i<a;i++){const s=e[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(ci.min,vs.min),ci.expandByPoint(ze),ze.addVectors(ci.max,vs.max),ci.expandByPoint(ze)):(ci.expandByPoint(vs.min),ci.expandByPoint(vs.max))}ci.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)ze.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared(ze));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ze.fromBufferAttribute(o,c),l&&(Ta.fromBufferAttribute(t,c),ze.add(Ta)),a=Math.max(a,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new P,l[C]=new P;const c=new P,u=new P,h=new P,d=new wt,p=new wt,g=new wt,v=new P,m=new P;function f(C,S,y){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const k=1/(p.x*g.y-g.x*p.y);isFinite(k)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(k),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(k),o[C].add(v),o[S].add(v),o[y].add(v),l[C].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const y=M[C],k=y.start,N=y.count;for(let F=k,H=k+N;F<H;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new P,x=new P,R=new P,w=new P;function T(C){R.fromBufferAttribute(a,C),w.copy(R);const S=o[C];_.copy(S),_.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(w,S);const k=x.dot(l[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,k)}for(let C=0,S=M.length;C<S;++C){const y=M[C],k=y.start,N=y.count;for(let F=k,H=k+N;F<H;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const a=new P,s=new P,r=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)a.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Jt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(a[l]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const a=t.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vu=new oe,Vn=new Cc,ur=new Zs,xu=new P,hr=new P,dr=new P,fr=new P,zo=new P,pr=new P,yu=new P,mr=new P;class Ae extends Ue{constructor(t=new Ee,e=new kc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){pr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(zo.fromBufferAttribute(h,t),r?pr.addScaledVector(zo,u):pr.addScaledVector(zo.sub(e),u))}e.add(pr)}return e}raycast(t,e){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(s),Vn.copy(t.ray).recast(t.near),!(ur.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(ur,xu)===null||Vn.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(vu.copy(s).invert(),Vn.copy(t.ray).applyMatrix4(vu),!(i.boundingBox!==null&&Vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=r[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,R=_;x<R;x+=3){const w=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);a=gr(this,f,t,i,c,u,h,w,T,C),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);a=gr(this,r,t,i,c,u,h,M,_,x),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=r[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,R=_;x<R;x+=3){const w=x,T=x+1,C=x+2;a=gr(this,f,t,i,c,u,h,w,T,C),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=m,_=m+1,x=m+2;a=gr(this,r,t,i,c,u,h,M,_,x),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}}}function Sp(n,t,e,i,a,s,r,o){let l;if(t.side===Ye?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===zi,o),l===null)return null;mr.copy(o),mr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:n}}function gr(n,t,e,i,a,s,r,o,l,c){n.getVertexPosition(o,hr),n.getVertexPosition(l,dr),n.getVertexPosition(c,fr);const u=Sp(n,t,e,i,hr,dr,fr,yu);if(u){const h=new P;bi.getBarycoord(yu,hr,dr,fr,h),a&&(u.uv=bi.getInterpolatedAttribute(a,o,l,c,h,new wt)),s&&(u.uv1=bi.getInterpolatedAttribute(s,o,l,c,h,new wt)),r&&(u.normal=bi.getInterpolatedAttribute(r,o,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};bi.getNormal(hr,dr,fr,d.normal),u.face=d,u.barycoord=h}return u}class ss extends Ee{constructor(t=1,e=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,a,r,2),g("x","z","y",1,-1,t,i,-e,a,r,3),g("x","y","z",1,-1,t,e,i,a,s,4),g("x","y","z",-1,-1,t,e,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2));function g(v,m,f,M,_,x,R,w,T,C,S){const y=x/T,k=R/C,N=x/2,F=R/2,H=w/2,q=T+1,V=C+1;let J=0,G=0;const nt=new P;for(let st=0;st<V;st++){const St=st*k-F;for(let Vt=0;Vt<q;Vt++){const ce=Vt*y-N;nt[v]=ce*M,nt[m]=St*_,nt[f]=H,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[f]=w>0?1:-1,u.push(nt.x,nt.y,nt.z),h.push(Vt/T),h.push(1-st/C),J+=1}}for(let st=0;st<C;st++)for(let St=0;St<T;St++){const Vt=d+St+q*st,ce=d+St+q*(st+1),j=d+(St+1)+q*(st+1),et=d+(St+1)+q*st;l.push(Vt,ce,et),l.push(ce,j,et),G+=6}o.addGroup(p,G,S),p+=G,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qa(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const a=n[e][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=a.clone():Array.isArray(a)?t[e][i]=a.slice():t[e][i]=a}}return t}function Je(n){const t={};for(let e=0;e<n.length;e++){const i=Qa(n[e]);for(const a in i)t[a]=i[a]}return t}function wp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ud(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const Hs={clone:Qa,merge:Je};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ae extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qa(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class hd extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bn=new P,_u=new wt,Mu=new wt;class Mi extends hd{constructor(t=50,e=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,_u,Mu),e.subVectors(Mu,_u)}setViewOffset(t,e,i,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_o*.5*this.fov)/this.zoom,i=2*e,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Aa=-90,Ra=1;class Ap extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Mi(Aa,Ra,t,e);a.layers=this.layers,this.add(a);const s=new Mi(Aa,Ra,t,e);s.layers=this.layers,this.add(s);const r=new Mi(Aa,Ra,t,e);r.layers=this.layers,this.add(r);const o=new Mi(Aa,Ra,t,e);o.layers=this.layers,this.add(o);const l=new Mi(Aa,Ra,t,e);l.layers=this.layers,this.add(l);const c=new Mi(Aa,Ra,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===cn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,a),t.render(e,s),t.setRenderTarget(i,1,a),t.render(e,r),t.setRenderTarget(i,2,a),t.render(e,o),t.setRenderTarget(i,3,a),t.render(e,l),t.setRenderTarget(i,4,a),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,a),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class dd extends Ve{constructor(t,e,i,a,s,r,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ya,super(t,e,i,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rp extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new dd(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ie}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ss(5,5,5),s=new ae({name:"CubemapFromEquirect",uniforms:Qa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:hn});s.uniforms.tEquirect.value=e;const r=new Ae(a,s),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=Ie),new Ap(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,a){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,a);t.setRenderTarget(s)}}const Ho=new P,Cp=new P,kp=new Ft;class qn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,a){return this.normal.set(t,e,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const a=Ho.subVectors(i,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ho),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||kp.getNormalMatrix(t),a=this.coplanarPoint(Ho).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gn=new Zs,vr=new P;class fo{constructor(t=new qn,e=new qn,i=new qn,a=new qn,s=new qn,r=new qn){this.planes=[t,e,i,a,s,r]}set(t,e,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=cn){const i=this.planes,a=t.elements,s=a[0],r=a[1],o=a[2],l=a[3],c=a[4],u=a[5],h=a[6],d=a[7],p=a[8],g=a[9],v=a[10],m=a[11],f=a[12],M=a[13],_=a[14],x=a[15];if(i[0].setComponents(l-s,d-c,m-p,x-f).normalize(),i[1].setComponents(l+s,d+c,m+p,x+f).normalize(),i[2].setComponents(l+r,d+u,m+g,x+M).normalize(),i[3].setComponents(l-r,d-u,m-g,x-M).normalize(),i[4].setComponents(l-o,d-h,m-v,x-_).normalize(),e===cn)i[5].setComponents(l+o,d+h,m+v,x+_).normalize();else if(e===qr)i[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){const e=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const a=e[i];if(vr.x=a.normal.x>0?t.max.x:t.min.x,vr.y=a.normal.y>0?t.max.y:t.min.y,vr.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fd(){let n=null,t=!1,e=null,i=null;function a(s,r){e(s,r),i=n.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(a),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Pp(n){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}class po extends Ee{constructor(t=1,e=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,h=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){const M=f*d-r;for(let _=0;_<c;_++){const x=_*h-s;g.push(x,-M,0),v.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const _=M+c*f,x=M+c*(f+1),R=M+1+c*(f+1),w=M+1+c*f;p.push(_,x,w),p.push(x,R,w)}this.setIndex(p),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,wm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,km=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Pm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,T0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B0=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,z0=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K0=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,j0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,q0=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,X0=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Y0=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,$0=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Z0=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,J0=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q0=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,tg=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,eg=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,ig=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,ng=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,ag=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,sg=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,rg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,og=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,ug=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Bt={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Ip,alphamap_pars_fragment:Up,alphatest_fragment:Np,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Kp,bumpmap_pars_fragment:jp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:$p,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:Qp,color_vertex:tm,common:em,cube_uv_reflection_fragment:im,defaultnormal_vertex:nm,displacementmap_pars_vertex:am,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:um,envmap_common_pars_fragment:hm,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:vm,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:_m,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:bm,lights_pars_begin:Sm,lights_toon_fragment:Em,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:km,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Km,morphnormal_vertex:jm,morphtarget_pars_vertex:qm,morphtarget_vertex:Xm,normal_fragment_begin:Ym,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Qm,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:a0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:u0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:_0,specularmap_fragment:M0,specularmap_pars_fragment:b0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:E0,transmission_pars_fragment:T0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:k0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:I0,cube_vert:U0,cube_frag:N0,depth_vert:F0,depth_frag:O0,distanceRGBA_vert:B0,distanceRGBA_frag:z0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:K0,meshbasic_frag:j0,meshlambert_vert:q0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:$0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:Q0,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ig,meshtoon_vert:ng,meshtoon_frag:ag,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:ug},it={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Gi={basic:{uniforms:Je([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Je([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new mt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Je([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Je([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Je([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new mt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Je([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Je([it.points,it.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Je([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Je([it.common,it.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Je([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Je([it.sprite,it.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Je([it.common,it.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Je([it.lights,it.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Gi.physical={uniforms:Je([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const xr={r:0,b:0,g:0},Wn=new qi,hg=new oe;function dg(n,t,e,i,a,s,r){const o=new mt(0);let l=s===!0?0:1,c,u,h=null,d=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const x=g(M);x===null?f(o,l):x&&x.isColor&&(f(x,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){const x=g(_);x&&(x.isCubeTexture||x.mapping===uo)?(u===void 0&&(u=new Ae(new ss(1,1,1),new ae({name:"BackgroundCubeMaterial",uniforms:Qa(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),Wn.copy(_.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Wn)),u.material.toneMapped=Yt.getTransfer(x.colorSpace)!==re,(h!==x||d!==x.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ae(new po(2,2),new ae({name:"BackgroundMaterial",uniforms:Qa(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(xr,ud(n)),i.buffers.color.setClear(xr.r,xr.g,xr.b,_,r)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:v,addToRenderList:m}}function fg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let s=a,r=!1;function o(y,k,N,F,H){let q=!1;const V=h(F,N,k);s!==V&&(s=V,c(s.object)),q=p(y,F,N,H),q&&g(y,F,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(y,k,N,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,k,N){const F=N.wireframe===!0;let H=i[y.id];H===void 0&&(H={},i[y.id]=H);let q=H[k.id];q===void 0&&(q={},H[k.id]=q);let V=q[F];return V===void 0&&(V=d(l()),q[F]=V),V}function d(y){const k=[],N=[],F=[];for(let H=0;H<e;H++)k[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,k,N,F){const H=s.attributes,q=k.attributes;let V=0;const J=N.getAttributes();for(const G in J)if(J[G].location>=0){const st=H[G];let St=q[G];if(St===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),st===void 0||st.attribute!==St||St&&st.data!==St.data)return!0;V++}return s.attributesNum!==V||s.index!==F}function g(y,k,N,F){const H={},q=k.attributes;let V=0;const J=N.getAttributes();for(const G in J)if(J[G].location>=0){let st=q[G];st===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));const St={};St.attribute=st,st&&st.data&&(St.data=st.data),H[G]=St,V++}s.attributes=H,s.attributesNum=V,s.index=F}function v(){const y=s.newAttributes;for(let k=0,N=y.length;k<N;k++)y[k]=0}function m(y){f(y,0)}function f(y,k){const N=s.newAttributes,F=s.enabledAttributes,H=s.attributeDivisors;N[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),H[y]!==k&&(n.vertexAttribDivisor(y,k),H[y]=k)}function M(){const y=s.newAttributes,k=s.enabledAttributes;for(let N=0,F=k.length;N<F;N++)k[N]!==y[N]&&(n.disableVertexAttribArray(N),k[N]=0)}function _(y,k,N,F,H,q,V){V===!0?n.vertexAttribIPointer(y,k,N,H,q):n.vertexAttribPointer(y,k,N,F,H,q)}function x(y,k,N,F){v();const H=F.attributes,q=N.getAttributes(),V=k.defaultAttributeValues;for(const J in q){const G=q[J];if(G.location>=0){let nt=H[J];if(nt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const st=nt.normalized,St=nt.itemSize,Vt=t.get(nt);if(Vt===void 0)continue;const ce=Vt.buffer,j=Vt.type,et=Vt.bytesPerElement,yt=j===n.INT||j===n.UNSIGNED_INT||nt.gpuType===Sc;if(nt.isInterleavedBufferAttribute){const rt=nt.data,Ct=rt.stride,Dt=nt.offset;if(rt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<G.locationSize;Gt++)f(G.location+Gt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)m(G.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Gt=0;Gt<G.locationSize;Gt++)_(G.location+Gt,St/G.locationSize,j,st,Ct*et,(Dt+St/G.locationSize*Gt)*et,yt)}else{if(nt.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)f(G.location+rt,nt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let rt=0;rt<G.locationSize;rt++)_(G.location+rt,St/G.locationSize,j,st,St*et,St/G.locationSize*rt*et,yt)}}else if(V!==void 0){const st=V[J];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(G.location,st);break;case 3:n.vertexAttrib3fv(G.location,st);break;case 4:n.vertexAttrib4fv(G.location,st);break;default:n.vertexAttrib1fv(G.location,st)}}}}M()}function R(){C();for(const y in i){const k=i[y];for(const N in k){const F=k[N];for(const H in F)u(F[H].object),delete F[H];delete k[N]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const k=i[y.id];for(const N in k){const F=k[N];for(const H in F)u(F[H].object),delete F[H];delete k[N]}delete i[y.id]}function T(y){for(const k in i){const N=i[k];if(N[y.id]===void 0)continue;const F=N[y.id];for(const H in F)u(F[H].object),delete F[H];delete N[y.id]}}function C(){S(),r=!0,s!==a&&(s=a,c(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function pg(n,t,e){let i;function a(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function r(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,i,1)}function l(c,u,h,d){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,i,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mg(n,t,e,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");a=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(T){return!(T!==Xe&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ti&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wi&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:w}}function gg(n){const t=this;let e=null,i=0,a=!1,s=!1;const r=new qn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||a;return a=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!a||g===null||g.length===0||s&&!m)s?u(null):c();else{const M=s?0:i,_=M*4;let x=f.clippingState||null;l.value=x,x=u(g,d,_,p);for(let R=0;R!==_;++R)x[R]=e[R];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,p,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,x=p;_!==v;++_,x+=4)r.copy(h[_]).applyMatrix4(M,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function vg(n){let t=new WeakMap;function e(r,o){return o===Cl?r.mapping=Ya:o===kl&&(r.mapping=$a),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Cl||o===kl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Rp(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",a),e(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Pc extends hd{constructor(t=-1,e=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fa=4,bu=[.125,.215,.35,.446,.526,.582],Zn=20,Vo=new Pc,Su=new mt;let Go=null,Wo=0,Ko=0,jo=!1;const Xn=(1+Math.sqrt(5))/2,Ca=1/Xn,wu=[new P(-Xn,Ca,0),new P(Xn,Ca,0),new P(-Ca,0,Xn),new P(Ca,0,Xn),new P(0,Xn,-Ca),new P(0,Xn,Ca),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Eu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,a=100){Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,a,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Go,Wo,Ko),this._renderer.xr.enabled=jo,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ya||t.mapping===$a?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Go=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:Ei,format:Xe,colorSpace:ns,depthBuffer:!1},a=Tu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(s)),this._blurMaterial=yg(s,t,e)}return a}_compileMaterial(t){const e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Vo)}_sceneToCubeUV(t,e,i,a){const o=new Mi(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Su),u.toneMapping=Ln,u.autoClear=!1;const p=new kc({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new Ae(new ss,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Su),v=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const _=this._cubeSize;yr(a,M*_,f>2?_:0,_,_),u.setRenderTarget(a),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,a=t.mapping===Ya||t.mapping===$a;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Ae(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;yr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Vo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wu[(a-s-1)%wu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,a,"latitudinal",s),this._halfBlur(r,t,i,i,a,"longitudinal",s)}_halfBlur(t,e,i,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ae(this._lodPlanes[a],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Zn-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Zn;m>Zn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zn}`);const f=[];let M=0;for(let T=0;T<Zn;++T){const C=T/v,S=Math.exp(-C*C/2);f.push(S),T===0?M+=S:T<m&&(M+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;const x=this._sizeLods[a],R=3*x*(a>_-Fa?a-_+Fa:0),w=4*(this._cubeSize-x);yr(e,R,w,3*x,2*x),l.setRenderTarget(e),l.render(h,Vo)}}function xg(n){const t=[],e=[],i=[];let a=n;const s=n-Fa+1+bu.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>n-Fa?l=bu[r-n+Fa-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,f=1,M=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let w=0;w<p;w++){const T=w%3*2/3-1,C=w>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(S,v*g*w),_.set(d,m*g*w);const y=[w,w,w,w,w,w];x.set(y,f*g*w)}const R=new Ee;R.setAttribute("position",new Jt(M,v)),R.setAttribute("uv",new Jt(_,m)),R.setAttribute("faceIndex",new Jt(x,f)),t.push(R),a>Fa&&a--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Tu(n,t,e){const i=new Fi(n,t,e);return i.texture.mapping=uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yr(n,t,e,i,a){n.viewport.set(t,e,i,a),n.scissor.set(t,e,i,a)}function yg(n,t,e){const i=new Float32Array(Zn),a=new P(0,1,0);return new ae({name:"SphericalGaussianBlur",defines:{n:Zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:hn,depthTest:!1,depthWrite:!1})}function Au(){return new ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:hn,depthTest:!1,depthWrite:!1})}function Ru(){return new ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function _g(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Cl||l===kl,u=l===Ya||l===$a;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Eu(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&a(p)?(e===null&&(e=new Eu(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Mg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return t[i]=a,a}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const a=e(i);return a===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function bg(n,t,e,i){const a={},s=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",r),delete a[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return a[d.id]===!0||(d.addEventListener("dispose",r),a[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(h){const d=[],p=h.index,g=h.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let _=0,x=M.length;_<x;_+=3){const R=M[_+0],w=M[_+1],T=M[_+2];d.push(R,w,w,T,T,R)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const R=_+0,w=_+1,T=_+2;d.push(R,w,w,T,T,R)}}else return;const m=new(nd(d)?cd:ld)(d,1);m.version=v;const f=s.get(h);f&&t.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Sg(n,t,e){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*r),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*r,g),e.update(p,i,g))}function u(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function h(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*v[M];e.update(f,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:i}}function Eg(n,t,e){const i=new WeakMap,a=new Wt;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*R*4*h),T=new sd(w,x,R,h);T.type=wi,T.needsUpdate=!0;const C=_*4;for(let y=0;y<h;y++){const k=m[y],N=f[y],F=M[y],H=x*R*4*y;for(let q=0;q<k.count;q++){const V=q*C;p===!0&&(a.fromBufferAttribute(k,q),w[H+V+0]=a.x,w[H+V+1]=a.y,w[H+V+2]=a.z,w[H+V+3]=0),g===!0&&(a.fromBufferAttribute(N,q),w[H+V+4]=a.x,w[H+V+5]=a.y,w[H+V+6]=a.z,w[H+V+7]=0),v===!0&&(a.fromBufferAttribute(F,q),w[H+V+8]=a.x,w[H+V+9]=a.y,w[H+V+10]=a.z,w[H+V+11]=F.itemSize===4?a.w:1)}}d={count:h,texture:T,size:new wt(x,R)},i.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Tg(n,t,e,i){let a=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(a.get(h)!==c&&(t.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class pd extends Ve{constructor(t,e,i,a,s,r,o,l,c,u=Ha){if(u!==Ha&&u!==Ja)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ha&&(i=ha),i===void 0&&u===Ja&&(i=Za),super(null,a,s,r,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const md=new Ve,Cu=new pd(1,1),gd=new sd,vd=new up,xd=new dd,ku=[],Pu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Iu=new Float32Array(4);function rs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const a=t*e;let s=ku[a];if(s===void 0&&(s=new Float32Array(a),ku[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(s,o)}return s}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mo(n,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ag(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function Pg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),Be(e,i)}}function Lg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Du.set(i),n.uniformMatrix3fv(this.addr,!1,Du),Be(e,i)}}function Dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Lu.set(i),n.uniformMatrix4fv(this.addr,!1,Lu),Be(e,i)}}function Ig(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function Ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function Og(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function Vg(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(Cu.compareFunction=id,s=Cu):s=md,e.setTexture2D(t||s,a)}function Gg(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture3D(t||vd,a)}function Wg(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTextureCube(t||xd,a)}function Kg(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture2DArray(t||gd,a)}function jg(n){switch(n){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return kg;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ig;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Kg}}function qg(n,t){n.uniform1fv(this.addr,t)}function Xg(n,t){const e=rs(t,this.size,2);n.uniform2fv(this.addr,e)}function Yg(n,t){const e=rs(t,this.size,3);n.uniform3fv(this.addr,e)}function $g(n,t){const e=rs(t,this.size,4);n.uniform4fv(this.addr,e)}function Zg(n,t){const e=rs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jg(n,t){const e=rs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Qg(n,t){const e=rs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function tv(n,t){n.uniform1iv(this.addr,t)}function ev(n,t){n.uniform2iv(this.addr,t)}function iv(n,t){n.uniform3iv(this.addr,t)}function nv(n,t){n.uniform4iv(this.addr,t)}function av(n,t){n.uniform1uiv(this.addr,t)}function sv(n,t){n.uniform2uiv(this.addr,t)}function rv(n,t){n.uniform3uiv(this.addr,t)}function ov(n,t){n.uniform4uiv(this.addr,t)}function lv(n,t,e){const i=this.cache,a=t.length,s=mo(e,a);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||md,s[r])}function cv(n,t,e){const i=this.cache,a=t.length,s=mo(e,a);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||vd,s[r])}function uv(n,t,e){const i=this.cache,a=t.length,s=mo(e,a);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||xd,s[r])}function hv(n,t,e){const i=this.cache,a=t.length,s=mo(e,a);Oe(i,s)||(n.uniform1iv(this.addr,s),Be(i,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||gd,s[r])}function dv(n){switch(n){case 5126:return qg;case 35664:return Xg;case 35665:return Yg;case 35666:return $g;case 35674:return Zg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return iv;case 35669:case 35673:return nv;case 5125:return av;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return hv}}class fv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}}class pv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dv(e.type)}}class mv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Uu(n,t){n.seq.push(t),n.map[t.id]=t}function gv(n,t,e){const i=n.name,a=i.length;for(qo.lastIndex=0;;){const s=qo.exec(i),r=qo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Uu(e,c===void 0?new fv(o,n,t):new pv(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new mv(o),Uu(e,h)),e=h}}}class zr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const s=t.getActiveUniform(e,a),r=t.getUniformLocation(e,s.name);gv(s,r,this)}}setValue(t,e,i,a){const s=this.map[e];s!==void 0&&s.setValue(t,i,a)}setOptional(t,e,i){const a=e[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,e,i,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&i.push(r)}return i}}function Nu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const vv=37297;let xv=0;function yv(n,t){const e=n.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Fu=new Ft;function _v(n){Yt._getMatrix(Fu,Yt.workingColorSpace,n);const t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ou(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=n.getShaderInfoLog(t).trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+yv(n.getShaderSource(t),r)}else return a}function Mv(n,t){const e=_v(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bv(n,t){let e;switch(t){case zh:e="Linear";break;case Hh:e="Reinhard";break;case Vh:e="Cineon";break;case Gh:e="ACESFilmic";break;case Wh:e="AgX";break;case Kh:e="Neutral";break;case Gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new P;function Sv(){Yt.getLuminanceCoefficients(_r);const n=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function Ev(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(t,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function Ps(n){return n!==""}function Bu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(n){return n.replace(Av,Cv)}const Rv=new Map;function Cv(n,t){let e=Bt[t];if(e===void 0){const i=Rv.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}const kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(n){return n.replace(kv,Pv)}function Pv(n,t,e,i){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Vu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function Dv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ya:case $a:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Iv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $a:t="ENVMAP_MODE_REFRACTION";break}return t}function Uv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case Hf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function Nv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Fv(n,t,e,i){const a=n.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Lv(e),c=Dv(e),u=Iv(e),h=Uv(e),d=Nv(e),p=wv(e),g=Ev(s),v=a.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ps).join(`
`),f.length>0&&(f+=`
`)):(m=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),f=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Mv("linearToOutputTexel",e.outputColorSpace),Sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),r=rc(r),r=Bu(r,e),r=zu(r,e),o=rc(o),o=Bu(o,e),o=zu(o,e),r=Hu(r),o=Hu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=M+m+r,x=M+f+o,R=Nu(a,a.VERTEX_SHADER,_),w=Nu(a,a.FRAGMENT_SHADER,x);a.attachShader(v,R),a.attachShader(v,w),e.index0AttributeName!==void 0?a.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function T(k){if(n.debug.checkShaderErrors){const N=a.getProgramInfoLog(v).trim(),F=a.getShaderInfoLog(R).trim(),H=a.getShaderInfoLog(w).trim();let q=!0,V=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,v,R,w);else{const J=Ou(a,R,"vertex"),G=Ou(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+N+`
`+J+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(V=!1);V&&(k.diagnostics={runnable:q,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:H,prefix:f}})}a.deleteShader(R),a.deleteShader(w),C=new zr(a,v),S=Tv(a,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(v,vv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let Ov=0;class Bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new zv(t),e.set(t,i)),i}}class zv{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}}function Hv(n,t,e,i,a,s,r){const o=new rd,l=new Bv,c=new Set,u=[],h=a.logarithmicDepthBuffer,d=a.vertexTextures;let p=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,k,N,F){const H=N.fog,q=F.geometry,V=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),G=J&&J.mapping===uo?J.image.height:null,nt=g[S.type];S.precision!==null&&(p=a.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=st!==void 0?st.length:0;let Vt=0;q.morphAttributes.position!==void 0&&(Vt=1),q.morphAttributes.normal!==void 0&&(Vt=2),q.morphAttributes.color!==void 0&&(Vt=3);let ce,j,et,yt;if(nt){const se=Gi[nt];ce=se.vertexShader,j=se.fragmentShader}else ce=S.vertexShader,j=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),yt=l.getFragmentShaderID(S);const rt=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,Gt=F.isBatchedMesh===!0,Me=!!S.map,$t=!!S.matcap,Te=!!J,U=!!S.aoMap,mi=!!S.lightMap,Kt=!!S.bumpMap,jt=!!S.normalMap,Tt=!!S.displacementMap,ge=!!S.emissiveMap,Et=!!S.metalnessMap,A=!!S.roughnessMap,b=S.anisotropy>0,O=S.clearcoat>0,X=S.dispersion>0,$=S.iridescence>0,K=S.sheen>0,Mt=S.transmission>0,ot=b&&!!S.anisotropyMap,ht=O&&!!S.clearcoatMap,Zt=O&&!!S.clearcoatNormalMap,Q=O&&!!S.clearcoatRoughnessMap,dt=$&&!!S.iridescenceMap,Rt=$&&!!S.iridescenceThicknessMap,kt=K&&!!S.sheenColorMap,ft=K&&!!S.sheenRoughnessMap,qt=!!S.specularMap,Ot=!!S.specularColorMap,ue=!!S.specularIntensityMap,L=Mt&&!!S.transmissionMap,at=Mt&&!!S.thicknessMap,W=!!S.gradientMap,Y=!!S.alphaMap,ut=S.alphaTest>0,lt=!!S.alphaHash,Ut=!!S.extensions;let Se=Ln;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Se=n.toneMapping);const Ge={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:ce,fragmentShader:j,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Gt,batchingColor:Gt&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:$t,envMap:Te,envMapMode:Te&&J.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:mi,bumpMap:Kt,normalMap:jt,displacementMap:d&&Tt,emissiveMap:ge,normalMapObjectSpace:jt&&S.normalMapType===qf,normalMapTangentSpace:jt&&S.normalMapType===ed,metalnessMap:Et,roughnessMap:A,anisotropy:b,anisotropyMap:ot,clearcoat:O,clearcoatMap:ht,clearcoatNormalMap:Zt,clearcoatRoughnessMap:Q,dispersion:X,iridescence:$,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:K,sheenColorMap:kt,sheenRoughnessMap:ft,specularMap:qt,specularColorMap:Ot,specularIntensityMap:ue,transmission:Mt,transmissionMap:L,thicknessMap:at,gradientMap:W,opaque:S.transparent===!1&&S.blending===ra&&S.alphaToCoverage===!1,alphaMap:Y,alphaTest:ut,alphaHash:lt,combine:S.combine,mapUv:Me&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:mi&&v(S.lightMap.channel),bumpMapUv:Kt&&v(S.bumpMap.channel),normalMapUv:jt&&v(S.normalMap.channel),displacementMapUv:Tt&&v(S.displacementMap.channel),emissiveMapUv:ge&&v(S.emissiveMap.channel),metalnessMapUv:Et&&v(S.metalnessMap.channel),roughnessMapUv:A&&v(S.roughnessMap.channel),anisotropyMapUv:ot&&v(S.anisotropyMap.channel),clearcoatMapUv:ht&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&v(S.sheenRoughnessMap.channel),specularMapUv:qt&&v(S.specularMap.channel),specularColorMapUv:Ot&&v(S.specularColorMap.channel),specularIntensityMapUv:ue&&v(S.specularIntensityMap.channel),transmissionMapUv:L&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:Y&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(jt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Me||Y),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ct,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&Yt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===rn,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const k in S.defines)y.push(k),y.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(M(y,S),_(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=g[S.type];let k;if(y){const N=Gi[y];k=Hs.clone(N.uniforms)}else k=S.uniforms;return k}function R(S,y){let k;for(let N=0,F=u.length;N<F;N++){const H=u[N];if(H.cacheKey===y){k=H,++k.usedTimes;break}}return k===void 0&&(k=new Fv(n,y,S,s),u.push(k)),k}function w(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:C}}function Vv(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:a,dispose:s}}function Gv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wu(){const n=[];let t=0;const e=[],i=[],a=[];function s(){t=0,e.length=0,i.length=0,a.length=0}function r(h,d,p,g,v,m){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[t]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),t++,f}function o(h,d,p,g,v,m){const f=r(h,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?a.push(f):e.push(f)}function l(h,d,p,g,v,m){const f=r(h,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?a.unshift(f):e.unshift(f)}function c(h,d){e.length>1&&e.sort(h||Gv),i.length>1&&i.sort(d||Gu),a.length>1&&a.sort(d||Gu)}function u(){for(let h=t,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:a,init:s,push:o,unshift:l,finish:u,sort:c}}function Wv(){let n=new WeakMap;function t(i,a){const s=n.get(i);let r;return s===void 0?(r=new Wu,n.set(i,[r])):a>=s.length?(r=new Wu,s.push(r)):r=s[a],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Kv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new mt};break;case"SpotLight":e={position:new P,direction:new P,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function jv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let qv=0;function Xv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Yv(n){const t=new Kv,e=jv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const a=new P,s=new oe,r=new oe;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,M=0,_=0,x=0,R=0,w=0,T=0;c.sort(Xv);for(let S=0,y=c.length;S<y;S++){const k=c[S],N=k.color,F=k.intensity,H=k.distance,q=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=N.r*F,h+=N.g*F,d+=N.b*F;else if(k.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(k.sh.coefficients[V],F);T++}else if(k.isDirectionalLight){const V=t.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const J=k.shadow,G=e.get(k);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=k.shadow.matrix,M++}i.directional[p]=V,p++}else if(k.isSpotLight){const V=t.get(k);V.position.setFromMatrixPosition(k.matrixWorld),V.color.copy(N).multiplyScalar(F),V.distance=H,V.coneCos=Math.cos(k.angle),V.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),V.decay=k.decay,i.spot[v]=V;const J=k.shadow;if(k.map&&(i.spotLightMap[R]=k.map,R++,J.updateMatrices(k),k.castShadow&&w++),i.spotLightMatrix[v]=J.matrix,k.castShadow){const G=e.get(k);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=q,x++}v++}else if(k.isRectAreaLight){const V=t.get(k);V.color.copy(N).multiplyScalar(F),V.halfWidth.set(k.width*.5,0,0),V.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=V,m++}else if(k.isPointLight){const V=t.get(k);if(V.color.copy(k.color).multiplyScalar(k.intensity),V.distance=k.distance,V.decay=k.decay,k.castShadow){const J=k.shadow,G=e.get(k);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=k.shadow.matrix,_++}i.point[g]=V,g++}else if(k.isHemisphereLight){const V=t.get(k);V.skyColor.copy(k.color).multiplyScalar(F),V.groundColor.copy(k.groundColor).multiplyScalar(F),i.hemi[f]=V,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==M||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==R||C.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=M,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=R,C.numLightProbes=T,i.version=qv++)}function l(c,u){let h=0,d=0,p=0,g=0,v=0;const m=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const _=c[f];if(_.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),h++}else if(_.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(_.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Ku(n){const t=new Yv(n),e=[],i=[];function a(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function r(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function $v(n){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new Ku(n),t.set(a,[o])):s>=r.length?(o=new Ku(n),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class Zv extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jv extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
}`;function ex(n,t,e){let i=new fo;const a=new wt,s=new wt,r=new Wt,o=new Zv({depthPacking:jf}),l=new Jv,c={},u=e.maxTextureSize,h={[zi]:Ye,[Ye]:zi,[rn]:rn},d=new ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Qv,fragmentShader:tx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let f=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),N=n.state;N.setBlending(hn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=f!==an&&this.type===an,H=f===an&&this.type!==an;for(let q=0,V=w.length;q<V;q++){const J=w[q],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const nt=G.getFrameExtents();if(a.multiply(nt),s.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/nt.x),a.x=s.x*nt.x,G.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/nt.y),a.y=s.y*nt.y,G.mapSize.y=s.y)),G.map===null||F===!0||H===!0){const St=this.type!==an?{minFilter:ti,magFilter:ti}:{};G.map!==null&&G.map.dispose(),G.map=new Fi(a.x,a.y,St),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const st=G.getViewportCount();for(let St=0;St<st;St++){const Vt=G.getViewport(St);r.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),N.viewport(r),G.updateMatrices(J,St),i=G.getFrustum(),x(T,C,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===an&&M(G,C),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,k)};function M(w,T){const C=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fi(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,C,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,C,p,v,null)}function _(w,T,C,S){let y=null;const k=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)y=k;else if(y=C.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=y.uuid,F=T.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let q=H[F];q===void 0&&(q=y.clone(),H[F]=q,T.addEventListener("dispose",R)),y=q}if(y.visible=T.visible,y.wireframe=T.wireframe,S===an?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=C}return y}function x(w,T,C,S,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===an)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const F=t.update(w),H=w.material;if(Array.isArray(H)){const q=F.groups;for(let V=0,J=q.length;V<J;V++){const G=q[V],nt=H[G.materialIndex];if(nt&&nt.visible){const st=_(w,nt,S,y);w.onBeforeShadow(n,w,T,C,F,st,G),n.renderBufferDirect(C,null,F,st,w,G),w.onAfterShadow(n,w,T,C,F,st,G)}}}else if(H.visible){const q=_(w,H,S,y);w.onBeforeShadow(n,w,T,C,F,q,null),n.renderBufferDirect(C,null,F,q,w,null),w.onAfterShadow(n,w,T,C,F,q,null)}}const N=w.children;for(let F=0,H=N.length;F<H;F++)x(N[F],T,C,S,y)}function R(w){w.target.removeEventListener("dispose",R);for(const C in c){const S=c[C],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const ix={[bl]:Sl,[wl]:Al,[El]:Rl,[Xa]:Tl,[Sl]:bl,[Al]:wl,[Rl]:El,[Tl]:Xa};function nx(n,t){function e(){let L=!1;const at=new Wt;let W=null;const Y=new Wt(0,0,0,0);return{setMask:function(ut){W!==ut&&!L&&(n.colorMask(ut,ut,ut,ut),W=ut)},setLocked:function(ut){L=ut},setClear:function(ut,lt,Ut,Se,Ge){Ge===!0&&(ut*=Se,lt*=Se,Ut*=Se),at.set(ut,lt,Ut,Se),Y.equals(at)===!1&&(n.clearColor(ut,lt,Ut,Se),Y.copy(at))},reset:function(){L=!1,W=null,Y.set(-1,0,0,0)}}}function i(){let L=!1,at=!1,W=null,Y=null,ut=null;return{setReversed:function(lt){if(at!==lt){const Ut=t.get("EXT_clip_control");at?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const Se=ut;ut=null,this.setClear(Se)}at=lt},getReversed:function(){return at},setTest:function(lt){lt?rt(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(lt){W!==lt&&!L&&(n.depthMask(lt),W=lt)},setFunc:function(lt){if(at&&(lt=ix[lt]),Y!==lt){switch(lt){case bl:n.depthFunc(n.NEVER);break;case Sl:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case Xa:n.depthFunc(n.LEQUAL);break;case El:n.depthFunc(n.EQUAL);break;case Tl:n.depthFunc(n.GEQUAL);break;case Al:n.depthFunc(n.GREATER);break;case Rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ut!==lt&&(at&&(lt=1-lt),n.clearDepth(lt),ut=lt)},reset:function(){L=!1,W=null,Y=null,ut=null,at=!1}}}function a(){let L=!1,at=null,W=null,Y=null,ut=null,lt=null,Ut=null,Se=null,Ge=null;return{setTest:function(se){L||(se?rt(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(se){at!==se&&!L&&(n.stencilMask(se),at=se)},setFunc:function(se,Ai,Yi){(W!==se||Y!==Ai||ut!==Yi)&&(n.stencilFunc(se,Ai,Yi),W=se,Y=Ai,ut=Yi)},setOp:function(se,Ai,Yi){(lt!==se||Ut!==Ai||Se!==Yi)&&(n.stencilOp(se,Ai,Yi),lt=se,Ut=Ai,Se=Yi)},setLocked:function(se){L=se},setClear:function(se){Ge!==se&&(n.clearStencil(se),Ge=se)},reset:function(){L=!1,at=null,W=null,Y=null,ut=null,lt=null,Ut=null,Se=null,Ge=null}}}const s=new e,r=new i,o=new a,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,_=null,x=null,R=null,w=null,T=new mt(0,0,0),C=0,S=!1,y=null,k=null,N=null,F=null,H=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=J>=2);let nt=null,st={};const St=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),ce=new Wt().fromArray(St),j=new Wt().fromArray(Vt);function et(L,at,W,Y){const ut=new Uint8Array(4),lt=n.createTexture();n.bindTexture(L,lt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<W;Ut++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(at+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return lt}const yt={};yt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),r.setFunc(Xa),Kt(!1),jt(Zc),rt(n.CULL_FACE),U(hn);function rt(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ct(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Dt(L,at){return h[L]!==at?(n.bindFramebuffer(L,at),h[L]=at,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=at),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Gt(L,at){let W=p,Y=!1;if(L){W=d.get(at),W===void 0&&(W=[],d.set(at,W));const ut=L.textures;if(W.length!==ut.length||W[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Ut=ut.length;lt<Ut;lt++)W[lt]=n.COLOR_ATTACHMENT0+lt;W.length=ut.length,Y=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Y=!0);Y&&n.drawBuffers(W)}function Me(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const $t={[$n]:n.FUNC_ADD,[wf]:n.FUNC_SUBTRACT,[Ef]:n.FUNC_REVERSE_SUBTRACT};$t[Tf]=n.MIN,$t[Af]=n.MAX;const Te={[Rf]:n.ZERO,[Cf]:n.ONE,[kf]:n.SRC_COLOR,[_l]:n.SRC_ALPHA,[Nf]:n.SRC_ALPHA_SATURATE,[If]:n.DST_COLOR,[Lf]:n.DST_ALPHA,[Pf]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[Uf]:n.ONE_MINUS_DST_COLOR,[Df]:n.ONE_MINUS_DST_ALPHA,[Ff]:n.CONSTANT_COLOR,[Of]:n.ONE_MINUS_CONSTANT_COLOR,[Bf]:n.CONSTANT_ALPHA,[zf]:n.ONE_MINUS_CONSTANT_ALPHA};function U(L,at,W,Y,ut,lt,Ut,Se,Ge,se){if(L===hn){v===!0&&(Ct(n.BLEND),v=!1);return}if(v===!1&&(rt(n.BLEND),v=!0),L!==Sf){if(L!==m||se!==S){if((f!==$n||x!==$n)&&(n.blendEquation(n.FUNC_ADD),f=$n,x=$n),se)switch(L){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case He:n.blendFunc(n.ONE,n.ONE);break;case Jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case He:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,_=null,R=null,w=null,T.set(0,0,0),C=0,m=L,S=se}return}ut=ut||at,lt=lt||W,Ut=Ut||Y,(at!==f||ut!==x)&&(n.blendEquationSeparate($t[at],$t[ut]),f=at,x=ut),(W!==M||Y!==_||lt!==R||Ut!==w)&&(n.blendFuncSeparate(Te[W],Te[Y],Te[lt],Te[Ut]),M=W,_=Y,R=lt,w=Ut),(Se.equals(T)===!1||Ge!==C)&&(n.blendColor(Se.r,Se.g,Se.b,Ge),T.copy(Se),C=Ge),m=L,S=!1}function mi(L,at){L.side===rn?Ct(n.CULL_FACE):rt(n.CULL_FACE);let W=L.side===Ye;at&&(W=!W),Kt(W),L.blending===ra&&L.transparent===!1?U(hn):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const Y=L.stencilWrite;o.setTest(Y),Y&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(L){y!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),y=L)}function jt(L){L!==_f?(rt(n.CULL_FACE),L!==k&&(L===Zc?n.cullFace(n.BACK):L===Mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),k=L}function Tt(L){L!==N&&(V&&n.lineWidth(L),N=L)}function ge(L,at,W){L?(rt(n.POLYGON_OFFSET_FILL),(F!==at||H!==W)&&(n.polygonOffset(at,W),F=at,H=W)):Ct(n.POLYGON_OFFSET_FILL)}function Et(L){L?rt(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function A(L){L===void 0&&(L=n.TEXTURE0+q-1),nt!==L&&(n.activeTexture(L),nt=L)}function b(L,at,W){W===void 0&&(nt===null?W=n.TEXTURE0+q-1:W=nt);let Y=st[W];Y===void 0&&(Y={type:void 0,texture:void 0},st[W]=Y),(Y.type!==L||Y.texture!==at)&&(nt!==W&&(n.activeTexture(W),nt=W),n.bindTexture(L,at||yt[L]),Y.type=L,Y.texture=at)}function O(){const L=st[nt];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kt(L){ce.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ce.copy(L))}function ft(L){j.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function qt(L,at){let W=c.get(at);W===void 0&&(W=new WeakMap,c.set(at,W));let Y=W.get(L);Y===void 0&&(Y=n.getUniformBlockIndex(at,L.name),W.set(L,Y))}function Ot(L,at){const Y=c.get(at).get(L);l.get(at)!==Y&&(n.uniformBlockBinding(at,Y,L.__bindingPointIndex),l.set(at,Y))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},nt=null,st={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,_=null,x=null,R=null,w=null,T=new mt(0,0,0),C=0,S=!1,y=null,k=null,N=null,F=null,H=null,ce.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:Ct,bindFramebuffer:Dt,drawBuffers:Gt,useProgram:Me,setBlending:U,setMaterial:mi,setFlipSided:Kt,setCullFace:jt,setLineWidth:Tt,setPolygonOffset:ge,setScissorTest:Et,activeTexture:A,bindTexture:b,unbindTexture:O,compressedTexImage2D:X,compressedTexImage3D:$,texImage2D:dt,texImage3D:Rt,updateUBOMapping:qt,uniformBlockBinding:Ot,texStorage2D:Zt,texStorage3D:Q,texSubImage2D:K,texSubImage3D:Mt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ht,scissor:kt,viewport:ft,reset:ue}}function ju(n,t,e,i){const a=ax(i);switch(e){case $h:return n*t;case Jh:return n*t;case Qh:return n*t*2;case Ys:return n*t/a.components*a.byteLength;case Tc:return n*t/a.components*a.byteLength;case zs:return n*t*2/a.components*a.byteLength;case Ac:return n*t*2/a.components*a.byteLength;case Zh:return n*t*3/a.components*a.byteLength;case Xe:return n*t*4/a.components*a.byteLength;case Rc:return n*t*4/a.components*a.byteLength;case Ir:case Ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Ll:case Il:return Math.max(n,8)*Math.max(t,8)/2;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Or:case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case td:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ic:case nc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(n){switch(n){case Ti:case qh:return{byteLength:1,components:1};case Bs:case Xh:case Ei:return{byteLength:2,components:1};case wc:case Ec:return{byteLength:2,components:4};case ha:case Sc:case wi:return{byteLength:4,components:1};case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function sx(n,t,e,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return p?new OffscreenCanvas(A,b):Xr("canvas")}function v(A,b,O){let X=1;const $=Et(A);if(($.width>O||$.height>O)&&(X=O/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(X*$.width),Mt=Math.floor(X*$.height);h===void 0&&(h=g(K,Mt));const ot=b?g(K,Mt):h;return ot.width=K,ot.height=Mt,ot.getContext("2d").drawImage(A,0,0,K,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+Mt+")."),ot}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(A,b,O,X,$=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===n.RED&&(O===n.FLOAT&&(K=n.R32F),O===n.HALF_FLOAT&&(K=n.R16F),O===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.R8UI),O===n.UNSIGNED_SHORT&&(K=n.R16UI),O===n.UNSIGNED_INT&&(K=n.R32UI),O===n.BYTE&&(K=n.R8I),O===n.SHORT&&(K=n.R16I),O===n.INT&&(K=n.R32I)),b===n.RG&&(O===n.FLOAT&&(K=n.RG32F),O===n.HALF_FLOAT&&(K=n.RG16F),O===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RG8UI),O===n.UNSIGNED_SHORT&&(K=n.RG16UI),O===n.UNSIGNED_INT&&(K=n.RG32UI),O===n.BYTE&&(K=n.RG8I),O===n.SHORT&&(K=n.RG16I),O===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGB8UI),O===n.UNSIGNED_SHORT&&(K=n.RGB16UI),O===n.UNSIGNED_INT&&(K=n.RGB32UI),O===n.BYTE&&(K=n.RGB8I),O===n.SHORT&&(K=n.RGB16I),O===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),O===n.UNSIGNED_INT&&(K=n.RGBA32UI),O===n.BYTE&&(K=n.RGBA8I),O===n.SHORT&&(K=n.RGBA16I),O===n.INT&&(K=n.RGBA32I)),b===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),b===n.RGBA){const Mt=$?ho:Yt.getTransfer(X);O===n.FLOAT&&(K=n.RGBA32F),O===n.HALF_FLOAT&&(K=n.RGBA16F),O===n.UNSIGNED_BYTE&&(K=Mt===re?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(A,b){let O;return A?b===null||b===ha||b===Za?O=n.DEPTH24_STENCIL8:b===wi?O=n.DEPTH32F_STENCIL8:b===Bs&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ha||b===Za?O=n.DEPTH_COMPONENT24:b===wi?O=n.DEPTH_COMPONENT32F:b===Bs&&(O=n.DEPTH_COMPONENT16),O}function R(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==ti&&A.minFilter!==Ie?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){const b=A.target;b.removeEventListener("dispose",w),C(b),b.isVideoTexture&&u.delete(b)}function T(A){const b=A.target;b.removeEventListener("dispose",T),y(b)}function C(A){const b=i.get(A);if(b.__webglInit===void 0)return;const O=A.source,X=d.get(O);if(X){const $=X[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(A),Object.keys(X).length===0&&d.delete(O)}i.remove(A)}function S(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const O=A.source,X=d.get(O);delete X[b.__cacheKey],r.memory.textures--}function y(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let $=0;$<b.__webglFramebuffer[X].length;$++)n.deleteFramebuffer(b.__webglFramebuffer[X][$]);else n.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)n.deleteFramebuffer(b.__webglFramebuffer[X]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=A.textures;for(let X=0,$=O.length;X<$;X++){const K=i.get(O[X]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),r.memory.textures--),i.remove(O[X])}i.remove(A)}let k=0;function N(){k=0}function F(){const A=k;return A>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+a.maxTextures),k+=1,A}function H(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function q(A,b){const O=i.get(A);if(A.isVideoTexture&&Tt(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){const X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,A,b);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function V(A,b){const O=i.get(A);if(A.version>0&&O.__version!==A.version){j(O,A,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function J(A,b){const O=i.get(A);if(A.version>0&&O.__version!==A.version){j(O,A,b);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function G(A,b){const O=i.get(A);if(A.version>0&&O.__version!==A.version){et(O,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}const nt={[ua]:n.REPEAT,[ta]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},st={[ti]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[tr]:n.NEAREST_MIPMAP_LINEAR,[Ie]:n.LINEAR,[yo]:n.LINEAR_MIPMAP_NEAREST,[ln]:n.LINEAR_MIPMAP_LINEAR},St={[Xf]:n.NEVER,[tp]:n.ALWAYS,[Yf]:n.LESS,[id]:n.LEQUAL,[$f]:n.EQUAL,[Qf]:n.GEQUAL,[Zf]:n.GREATER,[Jf]:n.NOTEQUAL};function Vt(A,b){if(b.type===wi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ie||b.magFilter===yo||b.magFilter===tr||b.magFilter===ln||b.minFilter===Ie||b.minFilter===yo||b.minFilter===tr||b.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,nt[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,nt[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,nt[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,st[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,st[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ti||b.minFilter!==tr&&b.minFilter!==ln||b.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ce(A,b){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));const X=b.source;let $=d.get(X);$===void 0&&($={},d.set(X,$));const K=H(b);if(K!==A.__cacheKey){$[K]===void 0&&($[K]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),$[K].usedTimes++;const Mt=$[A.__cacheKey];Mt!==void 0&&($[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(b)),A.__cacheKey=K,A.__webglTexture=$[K].texture}return O}function j(A,b,O){let X=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=n.TEXTURE_3D);const $=ce(A,b),K=b.source;e.bindTexture(X,A.__webglTexture,n.TEXTURE0+O);const Mt=i.get(K);if(K.version!==Mt.__version||$===!0){e.activeTexture(n.TEXTURE0+O);const ot=Yt.getPrimaries(Yt.workingColorSpace),ht=b.colorSpace===Tn?null:Yt.getPrimaries(b.colorSpace),Zt=b.colorSpace===Tn||ot===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let Q=v(b.image,!1,a.maxTextureSize);Q=ge(b,Q);const dt=s.convert(b.format,b.colorSpace),Rt=s.convert(b.type);let kt=_(b.internalFormat,dt,Rt,b.colorSpace,b.isVideoTexture);Vt(X,b);let ft;const qt=b.mipmaps,Ot=b.isVideoTexture!==!0,ue=Mt.__version===void 0||$===!0,L=K.dataReady,at=R(b,Q);if(b.isDepthTexture)kt=x(b.format===Ja,b.type),ue&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,kt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,kt,Q.width,Q.height,0,dt,Rt,null));else if(b.isDataTexture)if(qt.length>0){Ot&&ue&&e.texStorage2D(n.TEXTURE_2D,at,kt,qt[0].width,qt[0].height);for(let W=0,Y=qt.length;W<Y;W++)ft=qt[W],Ot?L&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,ft.width,ft.height,dt,Rt,ft.data):e.texImage2D(n.TEXTURE_2D,W,kt,ft.width,ft.height,0,dt,Rt,ft.data);b.generateMipmaps=!1}else Ot?(ue&&e.texStorage2D(n.TEXTURE_2D,at,kt,Q.width,Q.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,dt,Rt,Q.data)):e.texImage2D(n.TEXTURE_2D,0,kt,Q.width,Q.height,0,dt,Rt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,kt,qt[0].width,qt[0].height,Q.depth);for(let W=0,Y=qt.length;W<Y;W++)if(ft=qt[W],b.format!==Xe)if(dt!==null)if(Ot){if(L)if(b.layerUpdates.size>0){const ut=ju(ft.width,ft.height,b.format,b.type);for(const lt of b.layerUpdates){const Ut=ft.data.subarray(lt*ut/ft.data.BYTES_PER_ELEMENT,(lt+1)*ut/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,lt,ft.width,ft.height,1,dt,Ut)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ft.width,ft.height,Q.depth,dt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,kt,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,ft.width,ft.height,Q.depth,dt,Rt,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,kt,ft.width,ft.height,Q.depth,0,dt,Rt,ft.data)}else{Ot&&ue&&e.texStorage2D(n.TEXTURE_2D,at,kt,qt[0].width,qt[0].height);for(let W=0,Y=qt.length;W<Y;W++)ft=qt[W],b.format!==Xe?dt!==null?Ot?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,W,kt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,ft.width,ft.height,dt,Rt,ft.data):e.texImage2D(n.TEXTURE_2D,W,kt,ft.width,ft.height,0,dt,Rt,ft.data)}else if(b.isDataArrayTexture)if(Ot){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,kt,Q.width,Q.height,Q.depth),L)if(b.layerUpdates.size>0){const W=ju(Q.width,Q.height,b.format,b.type);for(const Y of b.layerUpdates){const ut=Q.data.subarray(Y*W/Q.data.BYTES_PER_ELEMENT,(Y+1)*W/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,dt,Rt,ut)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Rt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,Q.width,Q.height,Q.depth,0,dt,Rt,Q.data);else if(b.isData3DTexture)Ot?(ue&&e.texStorage3D(n.TEXTURE_3D,at,kt,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Rt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,kt,Q.width,Q.height,Q.depth,0,dt,Rt,Q.data);else if(b.isFramebufferTexture){if(ue)if(Ot)e.texStorage2D(n.TEXTURE_2D,at,kt,Q.width,Q.height);else{let W=Q.width,Y=Q.height;for(let ut=0;ut<at;ut++)e.texImage2D(n.TEXTURE_2D,ut,kt,W,Y,0,dt,Rt,null),W>>=1,Y>>=1}}else if(qt.length>0){if(Ot&&ue){const W=Et(qt[0]);e.texStorage2D(n.TEXTURE_2D,at,kt,W.width,W.height)}for(let W=0,Y=qt.length;W<Y;W++)ft=qt[W],Ot?L&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,dt,Rt,ft):e.texImage2D(n.TEXTURE_2D,W,kt,dt,Rt,ft);b.generateMipmaps=!1}else if(Ot){if(ue){const W=Et(Q);e.texStorage2D(n.TEXTURE_2D,at,kt,W.width,W.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Rt,Q)}else e.texImage2D(n.TEXTURE_2D,0,kt,dt,Rt,Q);m(b)&&f(X),Mt.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function et(A,b,O){if(b.image.length!==6)return;const X=ce(A,b),$=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);const K=i.get($);if($.version!==K.__version||X===!0){e.activeTexture(n.TEXTURE0+O);const Mt=Yt.getPrimaries(Yt.workingColorSpace),ot=b.colorSpace===Tn?null:Yt.getPrimaries(b.colorSpace),ht=b.colorSpace===Tn||Mt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let Y=0;Y<6;Y++)!Zt&&!Q?dt[Y]=v(b.image[Y],!0,a.maxCubemapSize):dt[Y]=Q?b.image[Y].image:b.image[Y],dt[Y]=ge(b,dt[Y]);const Rt=dt[0],kt=s.convert(b.format,b.colorSpace),ft=s.convert(b.type),qt=_(b.internalFormat,kt,ft,b.colorSpace),Ot=b.isVideoTexture!==!0,ue=K.__version===void 0||X===!0,L=$.dataReady;let at=R(b,Rt);Vt(n.TEXTURE_CUBE_MAP,b);let W;if(Zt){Ot&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,qt,Rt.width,Rt.height);for(let Y=0;Y<6;Y++){W=dt[Y].mipmaps;for(let ut=0;ut<W.length;ut++){const lt=W[ut];b.format!==Xe?kt!==null?Ot?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,lt.width,lt.height,kt,lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,qt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,lt.width,lt.height,kt,ft,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,qt,lt.width,lt.height,0,kt,ft,lt.data)}}}else{if(W=b.mipmaps,Ot&&ue){W.length>0&&at++;const Y=Et(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,qt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,dt[Y].width,dt[Y].height,kt,ft,dt[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,qt,dt[Y].width,dt[Y].height,0,kt,ft,dt[Y].data);for(let ut=0;ut<W.length;ut++){const Ut=W[ut].image[Y].image;Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Ut.width,Ut.height,kt,ft,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,qt,Ut.width,Ut.height,0,kt,ft,Ut.data)}}else{Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,kt,ft,dt[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,qt,kt,ft,dt[Y]);for(let ut=0;ut<W.length;ut++){const lt=W[ut];Ot?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,kt,ft,lt.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,qt,kt,ft,lt.image[Y])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),K.__version=$.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function yt(A,b,O,X,$,K){const Mt=s.convert(O.format,O.colorSpace),ot=s.convert(O.type),ht=_(O.internalFormat,Mt,ot,O.colorSpace),Zt=i.get(b),Q=i.get(O);if(Q.__renderTarget=b,!Zt.__hasExternalTextures){const dt=Math.max(1,b.width>>K),Rt=Math.max(1,b.height>>K);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,K,ht,dt,Rt,b.depth,0,Mt,ot,null):e.texImage2D($,K,ht,dt,Rt,0,Mt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),jt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,$,Q.__webglTexture,0,Kt(b)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,$,Q.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(A,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const X=b.depthTexture,$=X&&X.isDepthTexture?X.type:null,K=x(b.stencilBuffer,$),Mt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=Kt(b);jt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,K,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,A)}else{const X=b.textures;for(let $=0;$<X.length;$++){const K=X[$],Mt=s.convert(K.format,K.colorSpace),ot=s.convert(K.type),ht=_(K.internalFormat,Mt,ot,K.colorSpace),Zt=Kt(b);O&&jt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,ht,b.width,b.height):jt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,ht,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ht,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(b.depthTexture);X.__renderTarget=b,(!X.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const $=X.__webglTexture,K=Kt(b);if(b.depthTexture.format===Ha)jt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(b.depthTexture.format===Ja)jt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Dt(A){const b=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const X=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){const $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=X}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ct(b.__webglFramebuffer,A)}else if(O){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=n.createRenderbuffer(),rt(b.__webglDepthbuffer[X],A,!1);else{const $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),rt(b.__webglDepthbuffer,A,!1);else{const X=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(A,b,O){const X=i.get(A);b!==void 0&&yt(X.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Dt(A)}function Me(A){const b=A.texture,O=i.get(A),X=i.get(b);A.addEventListener("dispose",T);const $=A.textures,K=A.isWebGLCubeRenderTarget===!0,Mt=$.length>1;if(Mt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=b.version,r.memory.textures++),K){O.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ot]=[];for(let ht=0;ht<b.mipmaps.length;ht++)O.__webglFramebuffer[ot][ht]=n.createFramebuffer()}else O.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)O.__webglFramebuffer[ot]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let ot=0,ht=$.length;ot<ht;ot++){const Zt=i.get($[ot]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),r.memory.textures++)}if(A.samples>0&&jt(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ot=0;ot<$.length;ot++){const ht=$[ot];O.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ot]);const Zt=s.convert(ht.format,ht.colorSpace),Q=s.convert(ht.type),dt=_(ht.internalFormat,Zt,Q,ht.colorSpace,A.isXRRenderTarget===!0),Rt=Kt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,O.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,b);for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)yt(O.__webglFramebuffer[ot][ht],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else yt(O.__webglFramebuffer[ot],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(b)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ot=0,ht=$.length;ot<ht;ot++){const Zt=$[ot],Q=i.get(Zt);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture),Vt(n.TEXTURE_2D,Zt),yt(O.__webglFramebuffer,A,Zt,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,0),m(Zt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ot=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,X.__webglTexture),Vt(ot,b),b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)yt(O.__webglFramebuffer[ht],A,b,n.COLOR_ATTACHMENT0,ot,ht);else yt(O.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,ot,0);m(b)&&f(ot),e.unbindTexture()}A.depthBuffer&&Dt(A)}function $t(A){const b=A.textures;for(let O=0,X=b.length;O<X;O++){const $=b[O];if(m($)){const K=M(A),Mt=i.get($).__webglTexture;e.bindTexture(K,Mt),f(K),e.unbindTexture()}}}const Te=[],U=[];function mi(A){if(A.samples>0){if(jt(A)===!1){const b=A.textures,O=A.width,X=A.height;let $=n.COLOR_BUFFER_BIT;const K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(A),ot=b.length>1;if(ot)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[ht]);const Zt=i.get(b[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,O,X,0,0,O,X,$,n.NEAREST),l===!0&&(Te.length=0,U.length=0,Te.push(n.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Te.push(K),U.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[ht]);const Zt=i.get(b[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Kt(A){return Math.min(a.maxSamples,A.samples)}function jt(A){const b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Tt(A){const b=r.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function ge(A,b){const O=A.colorSpace,X=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==ns&&O!==Tn&&(Yt.getTransfer(O)===re?(X!==Xe||$!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Gt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=mi,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=jt}function rx(n,t){function e(i,a=Tn){let s;const r=Yt.getTransfer(a);if(i===Ti)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===Bs)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===ha)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===$h)return n.ALPHA;if(i===Zh)return n.RGB;if(i===Xe)return n.RGBA;if(i===Jh)return n.LUMINANCE;if(i===Qh)return n.LUMINANCE_ALPHA;if(i===Ha)return n.DEPTH_COMPONENT;if(i===Ja)return n.DEPTH_STENCIL;if(i===Ys)return n.RED;if(i===Tc)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Rc)return n.RGBA_INTEGER;if(i===Ir||i===Ur||i===Nr||i===Fr)if(r===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ir)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ir)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Dl||i===Il||i===Ul)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Fl||i===Ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nl||i===Fl)return r===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ol)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Kl||i===jl||i===ql||i===Xl||i===Yl||i===$l||i===Zl||i===Jl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Or||i===Ql||i===tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Or)return r===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===td||i===ec||i===ic||i===nc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Or)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Za?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class ox extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ii extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lx={type:"move"};class Xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class hx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const a=new Ve,s=t.properties.get(a);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ae({vertexShader:cx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new po(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dx extends as{constructor(t,e){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const v=new hx,m=e.getContextAttributes();let f=null,M=null;const _=[],x=[],R=new wt;let w=null;const T=new Mi;T.viewport=new Wt;const C=new Mi;C.viewport=new Wt;const S=[T,C],y=new ox;let k=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=_[j];return et===void 0&&(et=new Xo,_[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=_[j];return et===void 0&&(et=new Xo,_[j]=et),et.getGripSpace()},this.getHand=function(j){let et=_[j];return et===void 0&&(et=new Xo,_[j]=et),et.getHandSpace()};function F(j){const et=x.indexOf(j.inputSource);if(et===-1)return;const yt=_[et];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||r),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",H),a.removeEventListener("inputsourceschange",q);for(let j=0;j<_.length;j++){const et=x[j];et!==null&&(x[j]=null,_[j].disconnect(et))}k=null,N=null,v.reset(),t.setRenderTarget(f),p=null,d=null,h=null,a=null,M=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(j){if(a=j,a!==null){if(f=t.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",H),a.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),a.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,e,et),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Fi(p.framebufferWidth,p.framebufferHeight,{format:Xe,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,yt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?Ja:Ha,yt=m.stencil?Za:ha);const Ct={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};h=new XRWebGLBinding(a,e),d=h.createProjectionLayer(Ct),a.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Fi(d.textureWidth,d.textureHeight,{format:Xe,type:Ti,depthTexture:new pd(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),ce.setContext(a),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(j){for(let et=0;et<j.removed.length;et++){const yt=j.removed[et],rt=x.indexOf(yt);rt>=0&&(x[rt]=null,_[rt].disconnect(yt))}for(let et=0;et<j.added.length;et++){const yt=j.added[et];let rt=x.indexOf(yt);if(rt===-1){for(let Dt=0;Dt<_.length;Dt++)if(Dt>=x.length){x.push(yt),rt=Dt;break}else if(x[Dt]===null){x[Dt]=yt,rt=Dt;break}if(rt===-1)break}const Ct=_[rt];Ct&&Ct.connect(yt)}}const V=new P,J=new P;function G(j,et,yt){V.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(yt.matrixWorld);const rt=V.distanceTo(J),Ct=et.projectionMatrix.elements,Dt=yt.projectionMatrix.elements,Gt=Ct[14]/(Ct[10]-1),Me=Ct[14]/(Ct[10]+1),$t=(Ct[9]+1)/Ct[5],Te=(Ct[9]-1)/Ct[5],U=(Ct[8]-1)/Ct[0],mi=(Dt[8]+1)/Dt[0],Kt=Gt*U,jt=Gt*mi,Tt=rt/(-U+mi),ge=Tt*-U;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ge),j.translateZ(Tt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ct[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Et=Gt+Tt,A=Me+Tt,b=Kt-ge,O=jt+(rt-ge),X=$t*Me/A*Et,$=Te*Me/A*Et;j.projectionMatrix.makePerspective(b,O,X,$,Et,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function nt(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(a===null)return;let et=j.near,yt=j.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),y.near=C.near=T.near=et,y.far=C.far=T.far=yt,(k!==y.near||N!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),k=y.near,N=y.far),T.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,y.layers.mask=T.layers.mask|C.layers.mask;const rt=j.parent,Ct=y.cameras;nt(y,rt);for(let Dt=0;Dt<Ct.length;Dt++)nt(Ct[Dt],rt);Ct.length===2?G(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),st(j,y,rt)};function st(j,et,yt){yt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=sc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let St=null;function Vt(j,et){if(u=et.getViewerPose(c||r),g=et,u!==null){const yt=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let rt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Dt=0;Dt<yt.length;Dt++){const Gt=yt[Dt];let Me=null;if(p!==null)Me=p.getViewport(Gt);else{const Te=h.getViewSubImage(d,Gt);Me=Te.viewport,Dt===0&&(t.setRenderTargetTextures(M,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(M))}let $t=S[Dt];$t===void 0&&($t=new Mi,$t.layers.enable(Dt),$t.viewport=new Wt,S[Dt]=$t),$t.matrix.fromArray(Gt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Gt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Me.x,Me.y,Me.width,Me.height),Dt===0&&(y.matrix.copy($t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push($t)}const Ct=a.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Dt=h.getDepthInformation(yt[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,a.renderState)}}for(let yt=0;yt<_.length;yt++){const rt=x[yt],Ct=_[yt];rt!==null&&Ct!==void 0&&Ct.update(rt,et,c||r)}St&&St(j,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const ce=new fd;ce.setAnimationLoop(Vt),this.setAnimationLoop=function(j){St=j},this.dispose=function(){}}}const Kn=new qi,fx=new oe;function px(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,ud(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,M,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ye&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ye&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),_=M.envMap,x=M.envMapRotation;_&&(m.envMap.value=_,Kn.copy(x),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),m.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Kn)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ye&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function mx(n,t,e,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const x=_.program;i.uniformBlockBinding(M,x)}function c(M,_){let x=a[M.id];x===void 0&&(g(M),x=u(M),a[M.id]=x,M.addEventListener("dispose",m));const R=_.program;i.updateUBOMapping(M,R);const w=t.render.frame;s[M.id]!==w&&(d(M),s[M.id]=w)}function u(M){const _=h();M.__bindingPointIndex=_;const x=n.createBuffer(),R=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=a[M.id],x=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,T=x.length;w<T;w++){const C=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,y=C.length;S<y;S++){const k=C[S];if(p(k,w,S,R)===!0){const N=k.__offset,F=Array.isArray(k.value)?k.value:[k.value];let H=0;for(let q=0;q<F.length;q++){const V=F[q],J=v(V);typeof V=="number"||typeof V=="boolean"?(k.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,N+H,k.__data)):V.isMatrix3?(k.__data[0]=V.elements[0],k.__data[1]=V.elements[1],k.__data[2]=V.elements[2],k.__data[3]=0,k.__data[4]=V.elements[3],k.__data[5]=V.elements[4],k.__data[6]=V.elements[5],k.__data[7]=0,k.__data[8]=V.elements[6],k.__data[9]=V.elements[7],k.__data[10]=V.elements[8],k.__data[11]=0):(V.toArray(k.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,_,x,R){const w=M.value,T=_+"_"+x;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{const C=R[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return R[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(M){const _=M.uniforms;let x=0;const R=16;for(let T=0,C=_.length;T<C;T++){const S=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,k=S.length;y<k;y++){const N=S[y],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=F.length;H<q;H++){const V=F[H],J=v(V),G=x%R,nt=G%J.boundary,st=G+nt;x+=nt,st!==0&&R-st<J.storage&&(x+=R-st),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=J.storage}}}const w=x%R;return w>0&&(x+=R-w),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(a[_.id]),delete a[_.id],delete s[_.id]}function f(){for(const M in a)n.deleteBuffer(a[M]);r=[],a={},s={}}return{bind:l,update:c,dispose:f}}class gx{constructor(t={}){const{canvas:e=ip(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Ln,this.toneMappingExposure=1;const x=this;let R=!1,w=0,T=0,C=null,S=-1,y=null;const k=new Wt,N=new Wt;let F=null;const H=new mt(0);let q=0,V=e.width,J=e.height,G=1,nt=null,st=null;const St=new Wt(0,0,V,J),Vt=new Wt(0,0,V,J);let ce=!1;const j=new fo;let et=!1,yt=!1;const rt=new oe,Ct=new oe,Dt=new P,Gt=new Wt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Te(){return C===null?G:1}let U=i;function mi(E,D){return e.getContext(E,D)}try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),U===null){const D="webgl2";if(U=mi(D,E),U===null)throw mi(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Kt,jt,Tt,ge,Et,A,b,O,X,$,K,Mt,ot,ht,Zt,Q,dt,Rt,kt,ft,qt,Ot,ue,L;function at(){Kt=new Mg(U),Kt.init(),Ot=new rx(U,Kt),jt=new mg(U,Kt,t,Ot),Tt=new nx(U,Kt),jt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),ge=new wg(U),Et=new Vv,A=new sx(U,Kt,Tt,Et,jt,Ot,ge),b=new vg(x),O=new _g(x),X=new Pp(U),ue=new fg(U,X),$=new bg(U,X,ge,ue),K=new Tg(U,$,X,ge),kt=new Eg(U,jt,A),Q=new gg(Et),Mt=new Hv(x,b,O,Kt,jt,ue,Q),ot=new px(x,Et),ht=new Wv,Zt=new $v(Kt),Rt=new dg(x,b,O,Tt,K,p,l),dt=new ex(x,K,jt),L=new mx(U,ge,jt,Tt),ft=new pg(U,Kt,ge),qt=new Sg(U,Kt,ge),ge.programs=Mt.programs,x.capabilities=jt,x.extensions=Kt,x.properties=Et,x.renderLists=ht,x.shadowMap=dt,x.state=Tt,x.info=ge}at();const W=new dx(x,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,J,!1))},this.getSize=function(E){return E.set(V,J)},this.setSize=function(E,D,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,J=D,e.width=Math.floor(E*G),e.height=Math.floor(D*G),B===!0&&(e.style.width=E+"px",e.style.height=D+"px"),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(V*G,J*G).floor()},this.setDrawingBufferSize=function(E,D,B){V=E,J=D,G=B,e.width=Math.floor(E*B),e.height=Math.floor(D*B),this.setViewport(0,0,E,D)},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,D,B,z){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,D,B,z),Tt.viewport(k.copy(St).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Vt)},this.setScissor=function(E,D,B,z){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,D,B,z),Tt.scissor(N.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){Tt.setScissorTest(ce=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(E=!0,D=!0,B=!0){let z=0;if(E){let I=!1;if(C!==null){const tt=C.texture.format;I=tt===Rc||tt===Ac||tt===Tc}if(I){const tt=C.texture.type,ct=tt===Ti||tt===ha||tt===Bs||tt===Za||tt===wc||tt===Ec,gt=Rt.getClearColor(),vt=Rt.getClearAlpha(),Pt=gt.r,Nt=gt.g,xt=gt.b;ct?(g[0]=Pt,g[1]=Nt,g[2]=xt,g[3]=vt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Pt,v[1]=Nt,v[2]=xt,v[3]=vt,U.clearBufferiv(U.COLOR,0,v))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT),B&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ht.dispose(),Zt.dispose(),Et.dispose(),b.dispose(),O.dispose(),K.dispose(),ue.dispose(),L.dispose(),Mt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Gc),W.removeEventListener("sessionend",Wc),Bn.stop()};function Y(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=ge.autoReset,D=dt.enabled,B=dt.autoUpdate,z=dt.needsUpdate,I=dt.type;at(),ge.autoReset=E,dt.enabled=D,dt.autoUpdate=B,dt.needsUpdate=z,dt.type=I}function lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ut(E){const D=E.target;D.removeEventListener("dispose",Ut),Se(D)}function Se(E){Ge(E),Et.remove(E)}function Ge(E){const D=Et.get(E).programs;D!==void 0&&(D.forEach(function(B){Mt.releaseProgram(B)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,B,z,I,tt){D===null&&(D=Me);const ct=I.isMesh&&I.matrixWorld.determinant()<0,gt=vf(E,D,B,z,I);Tt.setMaterial(z,ct);let vt=B.index,Pt=1;if(z.wireframe===!0){if(vt=$.getWireframeAttribute(B),vt===void 0)return;Pt=2}const Nt=B.drawRange,xt=B.attributes.position;let Qt=Nt.start*Pt,he=(Nt.start+Nt.count)*Pt;tt!==null&&(Qt=Math.max(Qt,tt.start*Pt),he=Math.min(he,(tt.start+tt.count)*Pt)),vt!==null?(Qt=Math.max(Qt,0),he=Math.min(he,vt.count)):xt!=null&&(Qt=Math.max(Qt,0),he=Math.min(he,xt.count));const ve=he-Qt;if(ve<0||ve===1/0)return;ue.setup(I,z,gt,B,vt);let ii,te=ft;if(vt!==null&&(ii=X.get(vt),te=qt,te.setIndex(ii)),I.isMesh)z.wireframe===!0?(Tt.setLineWidth(z.wireframeLinewidth*Te()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(I.isLine){let bt=z.linewidth;bt===void 0&&(bt=1),Tt.setLineWidth(bt*Te()),I.isLineSegments?te.setMode(U.LINES):I.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else I.isPoints?te.setMode(U.POINTS):I.isSprite&&te.setMode(U.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)te.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))te.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const bt=I._multiDrawStarts,$i=I._multiDrawCounts,ee=I._multiDrawCount,Ri=vt?X.get(vt).bytesPerElement:1,ma=Et.get(z).currentProgram.getUniforms();for(let oi=0;oi<ee;oi++)ma.setValue(U,"_gl_DrawID",oi),te.render(bt[oi]/Ri,$i[oi])}else if(I.isInstancedMesh)te.renderInstances(Qt,ve,I.count);else if(B.isInstancedBufferGeometry){const bt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,$i=Math.min(B.instanceCount,bt);te.renderInstances(Qt,ve,$i)}else te.render(Qt,ve)};function se(E,D,B){E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,Qs(E,D,B),E.side=zi,E.needsUpdate=!0,Qs(E,D,B),E.side=rn):Qs(E,D,B)}this.compile=function(E,D,B=null){B===null&&(B=E),f=Zt.get(B),f.init(D),_.push(f),B.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),E!==B&&E.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(f.pushLight(I),I.castShadow&&f.pushShadow(I))}),f.setupLights();const z=new Set;return E.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const tt=I.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){const gt=tt[ct];se(gt,B,I),z.add(gt)}else se(tt,B,I),z.add(tt)}),_.pop(),f=null,z},this.compileAsync=function(E,D,B=null){const z=this.compile(E,D,B);return new Promise(I=>{function tt(){if(z.forEach(function(ct){Et.get(ct).currentProgram.isReady()&&z.delete(ct)}),z.size===0){I(E);return}setTimeout(tt,10)}Kt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Ai=null;function Yi(E){Ai&&Ai(E)}function Gc(){Bn.stop()}function Wc(){Bn.start()}const Bn=new fd;Bn.setAnimationLoop(Yi),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(E){Ai=E,W.setAnimationLoop(E),E===null?Bn.stop():Bn.start()},W.addEventListener("sessionstart",Gc),W.addEventListener("sessionend",Wc),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,D,C),f=Zt.get(E,_.length),f.init(D),_.push(f),Ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),j.setFromProjectionMatrix(Ct),yt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,yt),m=ht.get(E,M.length),m.init(),M.push(m),W.enabled===!0&&W.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&xo(tt,D,-1/0,x.sortObjects)}xo(E,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(nt,st),$t=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,$t&&Rt.addToRenderList(m,E),this.info.render.frame++,et===!0&&Q.beginShadows();const B=f.state.shadowsArray;dt.render(B,E,D),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,I=m.transmissive;if(f.setupLights(),D.isArrayCamera){const tt=D.cameras;if(I.length>0)for(let ct=0,gt=tt.length;ct<gt;ct++){const vt=tt[ct];jc(z,I,E,vt)}$t&&Rt.render(E);for(let ct=0,gt=tt.length;ct<gt;ct++){const vt=tt[ct];Kc(m,E,vt,vt.viewport)}}else I.length>0&&jc(z,I,E,D),$t&&Rt.render(E),Kc(m,E,D);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,D),ue.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(f=_[_.length-1],et===!0&&Q.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function xo(E,D,B,z){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){z&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);const ct=K.update(E),gt=E.material;gt.visible&&m.push(E,ct,gt,B,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const ct=K.update(E),gt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Gt.copy(ct.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(gt)){const vt=ct.groups;for(let Pt=0,Nt=vt.length;Pt<Nt;Pt++){const xt=vt[Pt],Qt=gt[xt.materialIndex];Qt&&Qt.visible&&m.push(E,ct,Qt,B,Gt.z,xt)}}else gt.visible&&m.push(E,ct,gt,B,Gt.z,null)}}const tt=E.children;for(let ct=0,gt=tt.length;ct<gt;ct++)xo(tt[ct],D,B,z)}function Kc(E,D,B,z){const I=E.opaque,tt=E.transmissive,ct=E.transparent;f.setupLightsView(B),et===!0&&Q.setGlobalState(x.clippingPlanes,B),z&&Tt.viewport(k.copy(z)),I.length>0&&Js(I,D,B),tt.length>0&&Js(tt,D,B),ct.length>0&&Js(ct,D,B),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function jc(E,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new Fi(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Ei:Ti,minFilter:ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const tt=f.state.transmissionRenderTarget[z.id],ct=z.viewport||k;tt.setSize(ct.z,ct.w);const gt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(H),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),$t&&Rt.render(B);const vt=x.toneMapping;x.toneMapping=Ln;const Pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),et===!0&&Q.setGlobalState(x.clippingPlanes,z),Js(E,B,z),A.updateMultisampleRenderTarget(tt),A.updateRenderTargetMipmap(tt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let xt=0,Qt=D.length;xt<Qt;xt++){const he=D[xt],ve=he.object,ii=he.geometry,te=he.material,bt=he.group;if(te.side===rn&&ve.layers.test(z.layers)){const $i=te.side;te.side=Ye,te.needsUpdate=!0,qc(ve,B,z,ii,te,bt),te.side=$i,te.needsUpdate=!0,Nt=!0}}Nt===!0&&(A.updateMultisampleRenderTarget(tt),A.updateRenderTargetMipmap(tt))}x.setRenderTarget(gt),x.setClearColor(H,q),Pt!==void 0&&(z.viewport=Pt),x.toneMapping=vt}function Js(E,D,B){const z=D.isScene===!0?D.overrideMaterial:null;for(let I=0,tt=E.length;I<tt;I++){const ct=E[I],gt=ct.object,vt=ct.geometry,Pt=z===null?ct.material:z,Nt=ct.group;gt.layers.test(B.layers)&&qc(gt,D,B,vt,Pt,Nt)}}function qc(E,D,B,z,I,tt){E.onBeforeRender(x,D,B,z,I,tt),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),I.onBeforeRender(x,D,B,z,E,tt),I.transparent===!0&&I.side===rn&&I.forceSinglePass===!1?(I.side=Ye,I.needsUpdate=!0,x.renderBufferDirect(B,D,z,I,E,tt),I.side=zi,I.needsUpdate=!0,x.renderBufferDirect(B,D,z,I,E,tt),I.side=rn):x.renderBufferDirect(B,D,z,I,E,tt),E.onAfterRender(x,D,B,z,I,tt)}function Qs(E,D,B){D.isScene!==!0&&(D=Me);const z=Et.get(E),I=f.state.lights,tt=f.state.shadowsArray,ct=I.state.version,gt=Mt.getParameters(E,I.state,tt,D,B),vt=Mt.getProgramCacheKey(gt);let Pt=z.programs;z.environment=E.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(E.isMeshStandardMaterial?O:b).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",Ut),Pt=new Map,z.programs=Pt);let Nt=Pt.get(vt);if(Nt!==void 0){if(z.currentProgram===Nt&&z.lightsStateVersion===ct)return Yc(E,gt),Nt}else gt.uniforms=Mt.getUniforms(E),E.onBeforeCompile(gt,x),Nt=Mt.acquireProgram(gt,vt),Pt.set(vt,Nt),z.uniforms=gt.uniforms;const xt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(xt.clippingPlanes=Q.uniform),Yc(E,gt),z.needsLights=yf(E),z.lightsStateVersion=ct,z.needsLights&&(xt.ambientLightColor.value=I.state.ambient,xt.lightProbe.value=I.state.probe,xt.directionalLights.value=I.state.directional,xt.directionalLightShadows.value=I.state.directionalShadow,xt.spotLights.value=I.state.spot,xt.spotLightShadows.value=I.state.spotShadow,xt.rectAreaLights.value=I.state.rectArea,xt.ltc_1.value=I.state.rectAreaLTC1,xt.ltc_2.value=I.state.rectAreaLTC2,xt.pointLights.value=I.state.point,xt.pointLightShadows.value=I.state.pointShadow,xt.hemisphereLights.value=I.state.hemi,xt.directionalShadowMap.value=I.state.directionalShadowMap,xt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,xt.spotShadowMap.value=I.state.spotShadowMap,xt.spotLightMatrix.value=I.state.spotLightMatrix,xt.spotLightMap.value=I.state.spotLightMap,xt.pointShadowMap.value=I.state.pointShadowMap,xt.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Nt,z.uniformsList=null,Nt}function Xc(E){if(E.uniformsList===null){const D=E.currentProgram.getUniforms();E.uniformsList=zr.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function Yc(E,D){const B=Et.get(E);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function vf(E,D,B,z,I){D.isScene!==!0&&(D=Me),A.resetTextureUnits();const tt=D.fog,ct=z.isMeshStandardMaterial?D.environment:null,gt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ns,vt=(z.isMeshStandardMaterial?O:b).get(z.envMap||ct),Pt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Nt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),xt=!!B.morphAttributes.position,Qt=!!B.morphAttributes.normal,he=!!B.morphAttributes.color;let ve=Ln;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ve=x.toneMapping);const ii=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=ii!==void 0?ii.length:0,bt=Et.get(z),$i=f.state.lights;if(et===!0&&(yt===!0||E!==y)){const gi=E===y&&z.id===S;Q.setState(z,E,gi)}let ee=!1;z.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==$i.state.version||bt.outputColorSpace!==gt||I.isBatchedMesh&&bt.batching===!1||!I.isBatchedMesh&&bt.batching===!0||I.isBatchedMesh&&bt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&bt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&bt.instancing===!1||!I.isInstancedMesh&&bt.instancing===!0||I.isSkinnedMesh&&bt.skinning===!1||!I.isSkinnedMesh&&bt.skinning===!0||I.isInstancedMesh&&bt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&bt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&bt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&bt.instancingMorph===!1&&I.morphTexture!==null||bt.envMap!==vt||z.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Q.numPlanes||bt.numIntersection!==Q.numIntersection)||bt.vertexAlphas!==Pt||bt.vertexTangents!==Nt||bt.morphTargets!==xt||bt.morphNormals!==Qt||bt.morphColors!==he||bt.toneMapping!==ve||bt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,bt.__version=z.version);let Ri=bt.currentProgram;ee===!0&&(Ri=Qs(z,D,I));let ma=!1,oi=!1,ds=!1;const xe=Ri.getUniforms(),Hi=bt.uniforms;if(Tt.useProgram(Ri.program)&&(ma=!0,oi=!0,ds=!0),z.id!==S&&(S=z.id,oi=!0),ma||y!==E){Tt.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),ap(rt),sp(rt),xe.setValue(U,"projectionMatrix",rt)):xe.setValue(U,"projectionMatrix",E.projectionMatrix),xe.setValue(U,"viewMatrix",E.matrixWorldInverse);const mn=xe.map.cameraPosition;mn!==void 0&&mn.setValue(U,Dt.setFromMatrixPosition(E.matrixWorld)),jt.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&xe.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,oi=!0,ds=!0)}if(I.isSkinnedMesh){xe.setOptional(U,I,"bindMatrix"),xe.setOptional(U,I,"bindMatrixInverse");const gi=I.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),xe.setValue(U,"boneTexture",gi.boneTexture,A))}I.isBatchedMesh&&(xe.setOptional(U,I,"batchingTexture"),xe.setValue(U,"batchingTexture",I._matricesTexture,A),xe.setOptional(U,I,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",I._indirectTexture,A),xe.setOptional(U,I,"batchingColorTexture"),I._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",I._colorsTexture,A));const fs=B.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&kt.update(I,B,Ri),(oi||bt.receiveShadow!==I.receiveShadow)&&(bt.receiveShadow=I.receiveShadow,xe.setValue(U,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Hi.envMap.value=vt,Hi.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Hi.envMapIntensity.value=D.environmentIntensity),oi&&(xe.setValue(U,"toneMappingExposure",x.toneMappingExposure),bt.needsLights&&xf(Hi,ds),tt&&z.fog===!0&&ot.refreshFogUniforms(Hi,tt),ot.refreshMaterialUniforms(Hi,z,G,J,f.state.transmissionRenderTarget[E.id]),zr.upload(U,Xc(bt),Hi,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(zr.upload(U,Xc(bt),Hi,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&xe.setValue(U,"center",I.center),xe.setValue(U,"modelViewMatrix",I.modelViewMatrix),xe.setValue(U,"normalMatrix",I.normalMatrix),xe.setValue(U,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const gi=z.uniformsGroups;for(let mn=0,gn=gi.length;mn<gn;mn++){const $c=gi[mn];L.update($c,Ri),L.bind($c,Ri)}}return Ri}function xf(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function yf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,D,B){Et.get(E.texture).__webglTexture=D,Et.get(E.depthTexture).__webglTexture=B;const z=Et.get(E);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,D){const B=Et.get(E);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,B=0){C=E,w=D,T=B;let z=!0,I=null,tt=!1,ct=!1;if(E){const vt=Et.get(E);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(vt.__hasExternalTextures)A.rebindTextures(E,Et.get(E.texture).__webglTexture,Et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const xt=E.depthTexture;if(vt.__boundDepthTexture!==xt){if(xt!==null&&Et.has(xt)&&(E.width!==xt.image.width||E.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ct=!0);const Nt=Et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[D])?I=Nt[D][B]:I=Nt[D],tt=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?I=Et.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?I=Nt[B]:I=Nt,k.copy(E.viewport),N.copy(E.scissor),F=E.scissorTest}else k.copy(St).multiplyScalar(G).floor(),N.copy(Vt).multiplyScalar(G).floor(),F=ce;if(Tt.bindFramebuffer(U.FRAMEBUFFER,I)&&z&&Tt.drawBuffers(E,I),Tt.viewport(k),Tt.scissor(N),Tt.setScissorTest(F),tt){const vt=Et.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,B)}else if(ct){const vt=Et.get(E.texture),Pt=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.__webglTexture,B||0,Pt)}S=-1},this.readRenderTargetPixels=function(E,D,B,z,I,tt,ct){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){Tt.bindFramebuffer(U.FRAMEBUFFER,gt);try{const vt=E.texture,Pt=vt.format,Nt=vt.type;if(!jt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-z&&B>=0&&B<=E.height-I&&U.readPixels(D,B,z,I,Ot.convert(Pt),Ot.convert(Nt),tt)}finally{const vt=C!==null?Et.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(E,D,B,z,I,tt,ct){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){const vt=E.texture,Pt=vt.format,Nt=vt.type;if(!jt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=E.width-z&&B>=0&&B<=E.height-I){Tt.bindFramebuffer(U.FRAMEBUFFER,gt);const xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.bufferData(U.PIXEL_PACK_BUFFER,tt.byteLength,U.STREAM_READ),U.readPixels(D,B,z,I,Ot.convert(Pt),Ot.convert(Nt),0);const Qt=C!==null?Et.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(U.FRAMEBUFFER,Qt);const he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await np(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,tt),U.deleteBuffer(xt),U.deleteSync(he),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,D=null,B=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,E=arguments[1]);const z=Math.pow(2,-B),I=Math.floor(E.image.width*z),tt=Math.floor(E.image.height*z),ct=D!==null?D.x:0,gt=D!==null?D.y:0;A.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,ct,gt,I,tt),Tt.unbindTexture()},this.copyTextureToTexture=function(E,D,B=null,z=null,I=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1],D=arguments[2],I=arguments[3]||0,B=null);let tt,ct,gt,vt,Pt,Nt,xt,Qt,he;const ve=E.isCompressedTexture?E.mipmaps[I]:E.image;B!==null?(tt=B.max.x-B.min.x,ct=B.max.y-B.min.y,gt=B.isBox3?B.max.z-B.min.z:1,vt=B.min.x,Pt=B.min.y,Nt=B.isBox3?B.min.z:0):(tt=ve.width,ct=ve.height,gt=ve.depth||1,vt=0,Pt=0,Nt=0),z!==null?(xt=z.x,Qt=z.y,he=z.z):(xt=0,Qt=0,he=0);const ii=Ot.convert(D.format),te=Ot.convert(D.type);let bt;D.isData3DTexture?(A.setTexture3D(D,0),bt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),bt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),bt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const $i=U.getParameter(U.UNPACK_ROW_LENGTH),ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ri=U.getParameter(U.UNPACK_SKIP_PIXELS),ma=U.getParameter(U.UNPACK_SKIP_ROWS),oi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,vt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Pt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt);const ds=E.isDataArrayTexture||E.isData3DTexture,xe=D.isDataArrayTexture||D.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Hi=Et.get(E),fs=Et.get(D),gi=Et.get(Hi.__renderTarget),mn=Et.get(fs.__renderTarget);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,gi.__webglFramebuffer),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let gn=0;gn<gt;gn++)ds&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(E).__webglTexture,I,Nt+gn),E.isDepthTexture?(xe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(D).__webglTexture,I,he+gn),U.blitFramebuffer(vt,Pt,tt,ct,xt,Qt,tt,ct,U.DEPTH_BUFFER_BIT,U.NEAREST)):xe?U.copyTexSubImage3D(bt,I,xt,Qt,he+gn,vt,Pt,tt,ct):U.copyTexSubImage2D(bt,I,xt,Qt,he+gn,vt,Pt,tt,ct);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xe?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(bt,I,xt,Qt,he,tt,ct,gt,ii,te,ve.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(bt,I,xt,Qt,he,tt,ct,gt,ii,ve.data):U.texSubImage3D(bt,I,xt,Qt,he,tt,ct,gt,ii,te,ve):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,I,xt,Qt,tt,ct,ii,te,ve.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,I,xt,Qt,ve.width,ve.height,ii,ve.data):U.texSubImage2D(U.TEXTURE_2D,I,xt,Qt,tt,ct,ii,te,ve);U.pixelStorei(U.UNPACK_ROW_LENGTH,$i),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ri),U.pixelStorei(U.UNPACK_SKIP_ROWS,ma),U.pixelStorei(U.UNPACK_SKIP_IMAGES,oi),I===0&&D.generateMipmaps&&U.generateMipmap(bt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(E,D,B=null,z=null,I=0){return E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,E=arguments[2],D=arguments[3],I=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,D,B,z,I)},this.initRenderTarget=function(E){Et.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,Tt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class vx extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[i+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new P;class Yr{constructor(t,e,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ki(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),a=le(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),a=le(a,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new Jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Un extends On{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ka;const xs=new P,Pa=new P,La=new P,Da=new wt,ys=new wt,yd=new oe,Mr=new P,_s=new P,br=new P,qu=new wt,Yo=new wt,Xu=new wt;class da extends Ue{constructor(t=new Un){if(super(),this.isSprite=!0,this.type="Sprite",ka===void 0){ka=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xx(e,5);ka.setIndex([0,1,2,0,2,3]),ka.setAttribute("position",new Yr(i,3,0,!1)),ka.setAttribute("uv",new Yr(i,2,3,!1))}this.geometry=ka,this.material=t,this.center=new wt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pa.setFromMatrixScale(this.matrixWorld),yd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),La.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pa.multiplyScalar(-La.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;Sr(Mr.set(-.5,-.5,0),La,r,Pa,a,s),Sr(_s.set(.5,-.5,0),La,r,Pa,a,s),Sr(br.set(.5,.5,0),La,r,Pa,a,s),qu.set(0,0),Yo.set(1,0),Xu.set(1,1);let o=t.ray.intersectTriangle(Mr,_s,br,!1,xs);if(o===null&&(Sr(_s.set(-.5,.5,0),La,r,Pa,a,s),Yo.set(0,1),o=t.ray.intersectTriangle(Mr,br,_s,!1,xs),o===null))return;const l=t.ray.origin.distanceTo(xs);l<t.near||l>t.far||e.push({distance:l,point:xs.clone(),uv:bi.getInterpolation(xs,Mr,_s,br,qu,Yo,Xu,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sr(n,t,e,i,a,s){Da.subVectors(n,e).addScalar(.5).multiply(i),a!==void 0?(ys.x=s*Da.x-a*Da.y,ys.y=a*Da.x+s*Da.y):ys.copy(Da),n.copy(t),n.x+=ys.x,n.y+=ys.y,n.applyMatrix4(yd)}class Bi extends Ve{constructor(t=null,e=1,i=1,a,s,r,o,l,c=ti,u=ti,h,d){super(null,r,o,l,c,u,a,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yx extends On{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $r=new P,Zr=new P,Yu=new oe,Ms=new Cc,wr=new Zs,$o=new P,$u=new P;class _x extends Ue{constructor(t=new Ee,e=new yx){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let a=1,s=e.count;a<s;a++)$r.fromBufferAttribute(e,a-1),Zr.fromBufferAttribute(e,a),i[a]=i[a-1],i[a]+=$r.distanceTo(Zr);t.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(a),wr.radius+=s,t.ray.intersectsSphere(wr)===!1)return;Yu.copy(a).invert(),Ms.copy(t.ray).applyMatrix4(Yu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=u.getX(v),M=u.getX(v+1),_=Er(this,t,Ms,l,f,M);_&&e.push(_)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(p),f=Er(this,t,Ms,l,v,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=Er(this,t,Ms,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=Er(this,t,Ms,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Er(n,t,e,i,a,s){const r=n.geometry.attributes.position;if($r.fromBufferAttribute(r,a),Zr.fromBufferAttribute(r,s),e.distanceSqToSegment($r,Zr,$o,$u)>i)return;$o.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo($o);if(!(l<t.near||l>t.far))return{distance:l,point:$u.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}class Mx extends On{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zu=new oe,oc=new Cc,Tr=new Zs,Ar=new P;class Vs extends Ue{constructor(t=new Ee,e=new Mx){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(a),Tr.radius+=s,t.ray.intersectsSphere(Tr)===!1)return;Zu.copy(a).invert(),oc.copy(t.ray).applyMatrix4(Zu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);Ar.fromBufferAttribute(h,m),Ju(Ar,m,l,a,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=d,v=p;g<v;g++)Ar.fromBufferAttribute(h,g),Ju(Ar,g,l,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ju(n,t,e,i,a,s,r){const o=oc.distanceSqToPoint(n);if(o<e){const l=new P;oc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class lc extends Ve{constructor(t,e,i,a,s,r,o,l,c){super(t,e,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gs extends Ee{constructor(t=1,e=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const u=[],h=[],d=[],p=[];let g=0;const v=[],m=i/2;let f=0;M(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2));function M(){const x=new P,R=new P;let w=0;const T=(e-t)/i;for(let C=0;C<=s;C++){const S=[],y=C/s,k=y*(e-t)+t;for(let N=0;N<=a;N++){const F=N/a,H=F*l+o,q=Math.sin(H),V=Math.cos(H);R.x=k*q,R.y=-y*i+m,R.z=k*V,h.push(R.x,R.y,R.z),x.set(q,T,V).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-y),S.push(g++)}v.push(S)}for(let C=0;C<a;C++)for(let S=0;S<s;S++){const y=v[S][C],k=v[S+1][C],N=v[S+1][C+1],F=v[S][C+1];(t>0||S!==0)&&(u.push(y,k,F),w+=3),(e>0||S!==s-1)&&(u.push(k,N,F),w+=3)}c.addGroup(f,w,0),f+=w}function _(x){const R=g,w=new wt,T=new P;let C=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let N=1;N<=a;N++)h.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const k=g;for(let N=0;N<=a;N++){const H=N/a*l+o,q=Math.cos(H),V=Math.sin(H);T.x=S*V,T.y=m*y,T.z=S*q,h.push(T.x,T.y,T.z),d.push(0,y,0),w.x=q*.5+.5,w.y=V*.5*y+.5,p.push(w.x,w.y),g++}for(let N=0;N<a;N++){const F=R+N,H=k+N;x===!0?u.push(H,H+1,F):u.push(H+1,H,F),C+=3}c.addGroup(f,C,x===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dc extends Ee{constructor(t=[],e=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:a};const s=[],r=[];o(a),c(i),u(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new P,x=new P,R=new P;for(let w=0;w<e.length;w+=3)p(e[w+0],_),p(e[w+1],x),p(e[w+2],R),l(_,x,R,M)}function l(M,_,x,R){const w=R+1,T=[];for(let C=0;C<=w;C++){T[C]=[];const S=M.clone().lerp(x,C/w),y=_.clone().lerp(x,C/w),k=w-C;for(let N=0;N<=k;N++)N===0&&C===w?T[C][N]=S:T[C][N]=S.clone().lerp(y,N/k)}for(let C=0;C<w;C++)for(let S=0;S<2*(w-C)-1;S++){const y=Math.floor(S/2);S%2===0?(d(T[C][y+1]),d(T[C+1][y]),d(T[C][y])):(d(T[C][y+1]),d(T[C+1][y+1]),d(T[C+1][y]))}}function c(M){const _=new P;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(M),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function u(){const M=new P;for(let _=0;_<s.length;_+=3){M.x=s[_+0],M.y=s[_+1],M.z=s[_+2];const x=m(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;r.push(x,1-R)}g(),h()}function h(){for(let M=0;M<r.length;M+=6){const _=r[M+0],x=r[M+2],R=r[M+4],w=Math.max(_,x,R),T=Math.min(_,x,R);w>.9&&T<.1&&(_<.2&&(r[M+0]+=1),x<.2&&(r[M+2]+=1),R<.2&&(r[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function p(M,_){const x=M*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const M=new P,_=new P,x=new P,R=new P,w=new wt,T=new wt,C=new wt;for(let S=0,y=0;S<s.length;S+=9,y+=6){M.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),w.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),C.set(r[y+4],r[y+5]),R.copy(M).add(_).add(x).divideScalar(3);const k=m(R);v(w,y+0,M,k),v(T,y+2,_,k),v(C,y+4,x,k)}}function v(M,_,x,R){R<0&&M.x===1&&(r[_]=M.x-1),x.x===0&&x.z===0&&(r[_]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.vertices,t.indices,t.radius,t.details)}}class Ws extends Dc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ws(t.radius,t.detail)}}class Ic extends Ee{constructor(t=1,e=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new P,d=new P,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const M=[],_=f/i;let x=0;f===0&&r===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const w=R/e;h.x=-t*Math.cos(a+w*s)*Math.sin(r+_*o),h.y=t*Math.cos(r+_*o),h.z=t*Math.sin(a+w*s)*Math.sin(r+_*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(w+x,1-_),M.push(c++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const _=u[f][M+1],x=u[f][M],R=u[f+1][M],w=u[f+1][M+1];(f!==0||r>0)&&p.push(_,x,w),(f!==i-1||l<Math.PI)&&p.push(x,R,w)}this.setIndex(p),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bx extends ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Sx extends On{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ed,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _d extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Zo=new oe,Qu=new P,th=new P;class wx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(th),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ex extends wx{constructor(){super(new Pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tx extends _d{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Ex}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ax extends _d{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Rx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=eh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function eh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);const Md={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Cx=new Pc(-1,1,1,-1,0,1);class kx extends Ee{constructor(){super(),this.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ne([0,2,0,0,2,0],2))}}const Px=new kx;class Uc{constructor(t){this._mesh=new Ae(Px,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Lx extends os{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hs.clone(t.uniforms),this.material=new ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Uc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ih extends os{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const a=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class Dx extends os{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ix{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new wt);this._width=i.width,this._height=i.height,e=new Fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ei}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lx(Md),this.copyPass.material.blending=hn,this.clock=new Rx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ih!==void 0&&(r instanceof ih?i=!0:r instanceof Dx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ux extends os{constructor(t,e,i=null,a=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new mt}render(t,e,i){const a=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}}const Nx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ts extends os{constructor(t,e,i,a){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Fi(s,r,{type:Ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Fi(s,r,{type:Ei});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Fi(s,r,{type:Ei});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}const o=Nx;this.highPassUniforms=Hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Md;this.copyUniforms=Hs.clone(u.uniforms),this.blendMaterial=new ae({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:He,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new mt,this.oldClearAlpha=1,this.basic=new kc,this.fsQuad=new Uc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),a=Math.round(e/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new wt(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,e,i,a,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ts.BlurDirectionX=new wt(1,0);ts.BlurDirectionY=new wt(0,1);const Fx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ox extends os{constructor(){super();const t=Fx;this.uniforms=Hs.clone(t.uniforms),this.material=new bx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Uc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const At=6371,Si=Math.PI/180;function ei(n,t,e=At,i=new P){const a=n*Si,s=t*Si,r=Math.cos(a);return i.set(e*r*Math.cos(s),e*Math.sin(a),-e*r*Math.sin(s))}function Wi(n){const t=n.length()||1;return{lat:Math.asin(Math.max(-1,Math.min(1,n.y/t)))/Si,lon:Math.atan2(-n.z,n.x)/Si}}function Bx(n,t){const e=ei(n,t,1),i=t*Si,a=new P(-Math.sin(i),0,-Math.cos(i)),s=new P().crossVectors(e,a).normalize();return{up:e,east:a,north:s}}const Jr=85.0511287798;function Jo(n,t){return n/2**t*360-180}function nh(n,t){const e=Math.PI-2*Math.PI*n/2**t;return Math.atan(Math.sinh(e))/Si}function Oa(n,t,e){const i=2**e,a=Math.max(-Jr,Math.min(Jr,n))*Si;return{x:(t+180)/360*i,y:(1-Math.log(Math.tan(a)+1/Math.cos(a))/Math.PI)/2*i}}function zx(n,t){const e=n.length(),i=t.length(),a=n.x/e-t.x/i,s=n.y/e-t.y/i,r=n.z/e-t.z/i,o=Math.sqrt(a*a+s*s+r*r);return 2*Math.asin(Math.min(1,o/2))*At}function Hx(n,t,e=At){const i=n.dot(t),a=n.lengthSq()-e*e,s=i*i-a;if(s<0)return null;const r=Math.sqrt(s),o=-i-r;if(o>0)return o;const l=-i+r;return l>0?l:null}function bd(n,t=new P){const e=Date.UTC(n.getUTCFullYear(),0,0),i=(n.getTime()-e)/864e5,a=-23.44*Math.cos(2*Math.PI/365*(i+10)),r=-15*(n.getUTCHours()+n.getUTCMinutes()/60+n.getUTCSeconds()/3600-12);return ei(a,r,1,t)}const Vi=180,En=90,Ba=48,ea=1024,Ga=8,An=128,Hr=5,Sd=`
uniform highp sampler2D uImpacts;
uniform highp sampler2D uImpCells;  // per grid cell: R = first entry in uImpList, G = count
uniform highp sampler2D uImpList;   // entries: R = impact-table index, G = reach (km)
const float RE = 6371.0;

// grid cell of a unit direction (see DamageStore.buildGrid)
ivec2 impCell(vec3 p) {
  float lat = asin(clamp(p.y, -1.0, 1.0));
  float lon = atan(-p.z, p.x);
  return ivec2(clamp(int((lon / 6.2831853 + 0.5) * ${Vi}.0), 0, ${Vi} - 1),
               clamp(int((0.5 - lat / 3.1415927) * ${En}.0), 0, ${En} - 1));
}
vec2 impEntry(int k) { return texelFetch(uImpList, ivec2(k - (k / ${ea}) * ${ea}, k / ${ea}), 0).rg; }

// 1 when the impact hit water (rocks and ice moons), from the surface flag
float impWet(float f) { return f > 2.5 ? f - 3.0 : min(f, 1.0); }

vec4 impactTexel(int i, int k) {
  int row = i / ${An};
  int col = i - row * ${An};
  return texelFetch(uImpacts, ivec2(col * ${Hr} + k, row), 0);
}

// Crater relief in km (negative = below ground). x = distance / craterR.
// Depth/rim from Pike's simple/complex crater morphometry.
float craterHeight(float x, float R) {
  float D = 2.0 * R;
  bool complexC = D >= 3.2;
  float depth = complexC ? 1.044 * pow(D, 0.301) : 0.2 * D;
  float rim = complexC ? 0.236 * pow(D, 0.399) : 0.036 * D;
  if (x < 1.0) {
    float fl = complexC ? 0.45 : 0.0;
    float xx = max(0.0, (x - fl) / (1.0 - fl));
    float h = -depth + (depth + rim) * xx * xx;
    if (complexC && x < 0.15) h += depth * 0.55 * (1.0 - x / 0.15);
    return h;
  }
  return rim * pow(x, -3.0);
}
`,wd=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Sd}

uniform vec4 uUvXform;    // imagery: offset.xy, scale.zw (ancestor texture fallback)
uniform sampler2D elevMap;
uniform vec4 uElevXform;
uniform float uHasElev;
uniform vec4 uNightXform;
uniform float uTerrainExag;
uniform float uSeaLevel;  // m relative to today's sea (ice asteroids raise it, boiling lowers it)

varying vec2 vUv;
varying vec2 vElevUv;
varying vec2 vNightUv;
varying vec3 vDir;
varying vec3 vWorld;

void main() {
  vUv = uUvXform.xy + uv * uUvXform.zw;
  vElevUv = uElevXform.xy + uv * uElevXform.zw;
  vNightUv = uNightXform.xy + uv * uNightXform.zw;
  vDir = normal;

  // terrain above the current sea surface; a drained ocean reveals its floor
  float h = max(uSeaLevel, 0.0) * 0.001 * uTerrainExag; // no elevation yet: assume sea
  if (uHasElev > 0.5) {
    float e = textureLod(elevMap, vElevUv, 0.0).r;
    if (e == 0.0 && uSeaLevel < 0.0) e = -1.0; // Terrarium's near-shore 0 m is sea, not land
    h = max(e, uSeaLevel) * 0.001 * uTerrainExag;
  }

  // crater bowls carved into the terrain
  vec2 vCellE = texelFetch(uImpCells, impCell(normalize(normal)), 0).rg;
  for (int j = 0; j < ${Ba}; j++) {
    if (j >= int(vCellE.y)) break;
    int id = int(impEntry(int(vCellE.x) + j).x);
    vec4 t0 = impactTexel(id, 0);
    float craterR = t0.w;
    if (craterR <= 0.0) continue;
    float impWater = impactTexel(id, 2).y;
    if (impWet(impWater) > 0.5 && craterR < 8.0) continue;
    float d = 2.0 * asin(min(length(normal - t0.xyz) * 0.5, 1.0)) * RE;
    float x = d / craterR;
    if (x < 3.0) h += craterHeight(x, craterR);
  }

  vec4 wp = modelMatrix * vec4(position + normal * h, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Ed=`
precision highp float;
precision highp int;
#include <common>
#include <logdepthbuf_pars_fragment>

${Sd}
uniform sampler2D map;
uniform sampler2D elevMap;
uniform float uHasElev;
uniform sampler2D nightMap;
uniform float uHasNight;
uniform float uTime;      // game clock (scaled by time controls)
uniform float uFxTime;    // animation clock: game time, but never faster than 10× (no strobing at 1 month/s)
uniform float uRealTime;  // wall clock (flashes, shock rings)
uniform vec3 uSunDir;
uniform float uCamAlt;
uniform vec4 uPrev;   // xyz = target dir, w = enabled
uniform vec4 uPrevR;  // crater, blast, thermal, light radii (km)
uniform float uDayAlways;
uniform vec4 uTgt[${Ga}];   // lock-on targets: xyz = dir, w = flight progress (<0 off)
uniform float uTgtR[${Ga}]; // footprint radius (km)
uniform float uPxScale;              // framebuffer pixels per radian of view (focal length in px)
uniform float uSeaLevel;             // m relative to today's sea
uniform sampler2D uSeaFill;          // shallow-sea colour near every point (equirectangular), see seaFill.ts
uniform sampler2D uSeaFillDeep;      // deep-sea colour near every point
uniform float uHasSeaFill;
uniform sampler2D uSick;             // plague overlay: R = sick share, G = dead share (equirectangular)
uniform float uHasSick;
uniform sampler2D uTsuTex;           // tsunami fields, 4 stacked half-degree bands: R = arrival (min), G = km pushed inland
uniform vec4 uTsuIds;                // impact-table index drawn in each band (-1 = none), see worldField.ts
uniform float uDust;                 // world dust/soot optical depth (sunlight × e^-τ), see dust.ts
uniform float uTempAnom;             // world temperature change, °C (climate.ts)
uniform float uSteam;                // cloud cover from boiled seas, 0–1
uniform float uIceMelt;              // share of the ice caps melted, 0–1
uniform sampler2D uBasin;            // where the open ocean reaches at the current sea level (worldField.updateBasins)
uniform float uHasBasin;
uniform vec4 uEjecta;                // latest planet-wide ejecta rain: xyz = ground zero, w = game time of the strike
uniform float uEjectaK;              // its strength (0 = none)
uniform float uTerrainExag;

varying vec2 vUv;
varying vec2 vElevUv;
varying vec2 vNightUv;
varying vec3 vDir;
varying vec3 vWorld;

// ---------- noise ----------
uint hashU(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v.x ^ v.y ^ v.z;
}
float hash3(vec3 p) {
  return float(hashU(uvec3(ivec3(floor(p)) + 32768))) * (1.0 / 4294967295.0);
}
float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash3(i), b = hash3(i + vec3(1,0,0)), c = hash3(i + vec3(0,1,0)), d = hash3(i + vec3(1,1,0));
  float e = hash3(i + vec3(0,0,1)), g = hash3(i + vec3(1,0,1)), h = hash3(i + vec3(0,1,1)), k = hash3(i + vec3(1,1,1));
  return mix(mix(mix(a,b,f.x), mix(c,d,f.x), f.y), mix(mix(e,g,f.x), mix(h,k,f.x), f.y), f.z);
}
// Anti-aliased fbm: octaves smaller than a pixel fade to their mean.
float fbm(vec3 p, float pix) {
  float s = 0.0, w = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    float fade = 1.0 - smoothstep(0.25, 0.6, pix);
    if (fade <= 0.0) {
      // this and every finer octave is sub-pixel: they contribute exactly their mean, so skip the noise
      float rest = 2.0 * a * (1.0 - pow(0.5, float(5 - i)));
      s += 0.5 * rest; w += rest;
      break;
    }
    s += a * mix(0.5, vnoise(p), fade);
    w += a;
    p = p * 2.03 + vec3(1.7, 9.2, 3.1);
    pix *= 2.03;
    a *= 0.5;
  }
  return s / w;
}

// Cellular noise: x = distance to the nearest feature point, y = to the second nearest, z = nearest cell's id (0..1).
vec3 worley(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int z = -1; z <= 1; z++)
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec3 g = vec3(float(x), float(y), float(z));
    uint h = hashU(uvec3(ivec3(i + g) + 32768));
    vec3 o = vec3(float(h & 1023u), float((h >> 10u) & 1023u), float((h >> 20u) & 1023u)) * (1.0 / 1023.0);
    vec3 r = g + o - f;
    float dd = dot(r, r);
    if (dd < d1) { d2 = d1; d1 = dd; id = o.x; } else if (dd < d2) { d2 = dd; }
  }
  return vec3(sqrt(d1), sqrt(d2), id);
}

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

// Heuristic: how much does this imagery pixel look like open water?
float waterness(vec3 c) {
  vec3 s = sqrt(max(c, 0.0)); // ~perceptual (sRGB-like) space
  float l = luma(s);
  float blue = s.b - max(s.r, s.g * 0.85);
  return smoothstep(0.035, 0.08, blue) * (1.0 - smoothstep(0.38, 0.55, l));
}

float ringLine(float d, float r, float px) {
  return 1.0 - smoothstep(px * 0.6, px * 1.8, abs(d - r));
}

void main() {
  #include <logdepthbuf_fragment>

  vec3 n = normalize(vDir);
  vec3 base = texture2D(map, vUv).rgb;
  vec3 col = base;
  vec3 emit = vec3(0.0);

  float elev = uHasElev > 0.5 ? texture2D(elevMap, vElevUv).r : 0.0;
  float heur = waterness(base);
  // ocean from elevation (bathymetry), lakes/rivers from the imagery heuristic
  // (Terrarium stores near-shore sea as exactly 0 m; real land is almost never exactly 0)
  float seaE = max(1.0 - smoothstep(-12.0, -3.0, elev), (1.0 - smoothstep(0.0, 0.5, abs(elev))) * 0.95);
  float lightsKill = 0.0;
  float steamCover = 0.0; // how opaque the heat-lance steam over this pixel already is

  // ---- moved sea level: flooded lowlands / exposed seafloor ----
  float water;
  if (uHasElev < 0.5) {
    water = heur;
  } else if (abs(uSeaLevel) < 0.05) {
    water = max(seaE, heur);
  } else {
    float e = elev == 0.0 ? -1.0 : elev;
    float below = 1.0 - smoothstep(uSeaLevel - 1.5, uSeaLevel + 1.5, e);  // under the current sea surface
    // closed basins: only ground the open ocean can reach floods; cut-off seas keep their water
    float reach = 1.0;
    if (uHasBasin > 0.5) {
      vec2 buv = vec2(atan(-n.z, n.x) / 6.2831853 + 0.5, clamp(0.5 - asin(clamp(n.y, -1.0, 1.0)) / 3.1415927, 0.0, 1.0));
      reach = smoothstep(0.25, 0.75, texture2D(uBasin, buv).r);
    }
    if (uSeaLevel > 0.0) below *= mix(reach, 1.0, seaE);
    float depth = uSeaLevel - e;                                          // m of water above the ground
    // relief shading from the elevation's screen-space gradient (seafloor has no imagery shadows)
    vec3 dpx = dFdx(vWorld), dpy = dFdy(vWorld);
    float ex = dFdx(e) * 0.001 * uTerrainExag, ey = dFdy(e) * 0.001 * uTerrainExag;
    vec3 bxn = cross(dpy, n), nxa = cross(n, dpx);
    float det = dot(dpx, bxn);
    vec3 grad = abs(det) > 1e-12 ? (ex * bxn + ey * nxa) / det : vec3(0.0);
    vec3 nn = normalize(n - grad * 2.5);
    vec3 L = uDayAlways > 0.5 ? normalize(n + 0.6 * normalize(cross(n, vec3(0.0, 0.0, 1.0)) + 1e-4)) : uSunDir;
    float shade = clamp(max(dot(nn, L), 0.0) / max(dot(n, L), 0.12), 0.35, 1.8);
    vec3 lp0 = n * RE;
    float pix0 = max(length(fwidth(lp0)), 1e-5);
    if (uSeaLevel > 0.0) {
      // rising sea: today's oceans stay, lowlands drown under murky, then deep water
      float flooded = below * (1.0 - seaE);
      // today's shallow coastal strip (beaches, surf, dark shoreline in the imagery) goes under the new sea
      // too, fading out by 40 m depth, so the old coastline doesn't stay drawn as an outline
      flooded = max(flooded, below * seaE * smoothstep(-40.0, -8.0, e) * smoothstep(0.0, 20.0, uSeaLevel));
      // the imagery paints its sea by depth: shelf teal, then the open ocean's blue. seaAt() gives that
      // colour for any depth from the real sea nearby (see seaFill.ts), so old and new seas blend
      vec3 fillS = vec3(0.027, 0.150, 0.200), fillD = vec3(0.002, 0.040, 0.072);
      if (uHasSeaFill > 0.5) {
        vec2 euv = vec2(atan(-n.z, n.x) / 6.2831853 + 0.5, asin(clamp(n.y, -1.0, 1.0)) / 3.1415927 + 0.5);
        fillS = texture2D(uSeaFill, euv).rgb;
        fillD = texture2D(uSeaFillDeep, euv).rgb;
      }
      #define SEA_AT(D) mix(fillS, fillD, smoothstep(30.0, 350.0, D))
      // gentle large-scale variation, like the imagery's (otherwise new seas read as flat paint)
      float wv = fbm(lp0 * 0.004 + 3.7, pix0 * 0.004);
      float wvar = 0.93 + 0.14 * wv;
      // today's sea: shift the imagery from the colour of its old depth to that of its new depth, keeping
      // its detail — a shelf under 700 m more water turns ocean-blue instead of staying a pale band
      float oldD = max(-e, 0.0);
      vec3 deeper = max(col + SEA_AT(oldD + uSeaLevel) - SEA_AT(oldD), vec3(0.0));
      col = mix(col, deeper, seaE);
      // drowned land: the sea's colour for its new depth, the drowned hills showing through as relief
      vec3 wcol = SEA_AT(depth) * wvar;
      wcol *= mix(1.0, clamp(shade, 0.8, 1.2), 0.4 * smoothstep(5.0, 40.0, depth) * exp(-depth / 2000.0));
      // the first metres: drowned land shows through turquoise shallows
      wcol = mix(wcol, base * vec3(0.40, 0.70, 0.75) + vec3(0.0, 0.03, 0.05), 0.3 * (1.0 - smoothstep(0.0, 10.0, depth)));
      float shore = (1.0 - smoothstep(0.0, 3.0, depth)) * flooded;
      col = mix(col, wcol, flooded);
      col = mix(col, vec3(0.30, 0.28, 0.22), shore * 0.2); // silty fringe
      // the new water column over everything, old seas included: the more water was added on top, the
      // less of the old seabed or drowned land shows through. Today's seas get uSeaLevel of extra water,
      // drowned land its new depth — equal at the old coast, so the veil is continuous across it and
      // continents fade out as the sea climbs (gone under kilometres of water)
      float added = clamp(uSeaLevel - max(e, 0.0), 0.0, uSeaLevel) * max(below, seaE);
      float veil = 1.0 - exp(-added / 600.0);
      vec3 deepC = SEA_AT(uSeaLevel - e) * wvar;
      // the floor's relief shows faintly through moderate depths only
      deepC *= mix(1.0, clamp(shade, 0.8, 1.2), 0.4 * exp(-added / 2500.0));
      col = mix(col, deepC, veil);
      #undef SEA_AT
      water = max(max(seaE, below), heur);
      lightsKill = max(lightsKill, flooded);
    } else {
      // draining sea: the ocean floor appears — shelf sand, slope mud, pale ooze, red clay, dark trenches
      float exposed = seaE * (1.0 - below) * reach;
      float n1 = fbm(lp0 * 0.05, pix0 * 0.05), n2 = fbm(lp0 * 0.6 + 7.0, pix0 * 0.6);
      vec3 sand = vec3(0.40, 0.34, 0.24), mud = vec3(0.21, 0.19, 0.16), ooze = vec3(0.29, 0.28, 0.26);
      vec3 clay = vec3(0.19, 0.12, 0.085), trench = vec3(0.05, 0.05, 0.06);
      vec3 floorC = mix(sand, mud, smoothstep(-150.0, -900.0, e));
      floorC = mix(floorC, ooze, smoothstep(-2500.0, -3800.0, e));
      floorC = mix(floorC, clay, smoothstep(-4300.0, -5200.0, e + (n1 - 0.5) * 900.0));
      floorC = mix(floorC, trench, smoothstep(-6200.0, -7500.0, e));
      floorC *= 0.75 + 0.5 * n2;
      // salt crusts where the water stood last; the freshly bared floor is still wet and dark
      float height = e - uSeaLevel;
      float salt = smoothstep(0.58, 0.8, fbm(lp0 * 0.12 + 3.0, pix0 * 0.12)) * (1.0 - smoothstep(5.0, 80.0, height));
      floorC = mix(floorC, vec3(0.70, 0.69, 0.64), salt * 0.45);
      floorC *= mix(0.55, 1.0, smoothstep(0.0, 25.0, height));
      col = mix(col, floorC * shade, exposed);
      water = max(seaE * max(below, 1.0 - reach), heur * (1.0 - seaE));
    }
  }
  float land = 1.0 - water;

  float sunDot = dot(n, uSunDir);
  float day = smoothstep(-0.12, 0.18, sunDot);
  if (uDayAlways > 0.5) day = 1.0;
  float sat = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
  float urban = (1.0 - smoothstep(0.03, 0.12, sat)) * smoothstep(0.02, 0.1, luma(base));

  vec2 cellE = texelFetch(uImpCells, impCell(n), 0).rg;
  for (int j = 0; j < ${Ba}; j++) {
    if (j >= int(cellE.y)) break;
    vec2 en = impEntry(int(cellE.x) + j);
    int id = int(en.x);
    vec4 t0 = impactTexel(id, 0);
    if (2.0 * asin(min(length(n - t0.xyz) * 0.5, 1.0)) * RE > en.y) continue; // cheap reject before more fetches
    vec4 t1 = impactTexel(id, 1);
    vec4 t3 = impactTexel(id, 3);
    vec4 t4 = impactTexel(id, 4);
    float iceR = t4.x, iceLife = t4.y;
    vec3 c = t0.xyz;
    float craterR = t0.w;
    float blastR = t1.x, thermalR = t1.y, lightR = t1.z, tImp = t1.w;
    float tReal = t3.x, tsuK = t3.y, tsuCap = t3.z, tsuReach = t3.w;

    vec3 dv = n - c;
    float d = 2.0 * asin(min(length(dv) * 0.5, 1.0)) * RE;
    float age = uTime - tImp;
    if (age < 0.0) continue;
    if (d > max(max(max(lightR, thermalR) * 1.6 + 1.0, tsuReach), iceR * 1.5)) continue;
    // only fetched for impacts that reach this pixel
    vec4 t2 = impactTexel(id, 2);
    float seed = t2.x, flag = t2.y, fireLife = t2.z, burstAlt = t2.w;
    float impWater = impWet(flag);                 // 1 = hit the sea
    float isIce = step(2.5, flag);                 // an ice moon's swarm: steam and snow, not fire
    float isLance = 1.0 - step(0.5, abs(flag - 2.0));
    float realAge = uRealTime - tReal;
    // a heat lance's steam ends at ~1.15 R and its blackout at 1.3 R: nothing to draw beyond that
    if (isLance > 0.5 && d > lightR) continue;

    // power grid fails well beyond the blast: lights go out
    lightsKill = max(lightsKill, 1.0 - smoothstep(0.7, 1.0, d / (lightR + 0.5)));

    vec3 lp = dv * RE + vec3(seed * 17.13, seed * 31.71, seed * 7.31); // local coords, km
    float pix = max(length(fwidth(dv * RE)), 1e-5); // km per pixel

    // ---- heat lance: a boiling, steaming disc of sea (water flag 2) ----
    if (isLance > 0.5) {
      float R = thermalR;
      float life = 1.0 - smoothstep(fireLife * 0.5, fireLife, age);
      if (life <= 0.0) continue;
      // the beam keeps burning for a while (lanceBurnS in Beam.ts): the boil spreads out from under it over
      // that time even at 1×, and the spot it hits is white-hot only while it fires
      float burnS = clamp(4.0 + 4.0 * log(max(R, 1.0)) / log(10.0), 8.0, 20.0);
      float firing = 1.0 - smoothstep(burnS - 0.5, burnS + 1.5, realAge);
      // already buried in steam from other lances: more boiling under it can't be seen, skip the noise
      if (steamCover > 0.93) {
        emit += vec3(1.0, 0.55, 0.2) * (1.0 - smoothstep(0.0, R * 0.06 + pix * 4.0, d)) * life * mix(0.4, 2.2, firing); // white-hot spot under the lance
        lightsKill = max(lightsKill, land * life * (1.0 - smoothstep(0.85, 1.1, d / R)));
        continue;
      }
      float rr = d / R, pq = pix / R, tt = uFxTime;
      float s1 = fract(seed * 0.618), s2 = fract(seed * 0.377);
      float sdir = s1 < 0.5 ? -1.0 : 1.0;                 // each lance's steam turns its own way
      vec3 o3 = vec3(seed * 0.173, seed * 0.311, seed * 0.071);
      // flat coordinates in the tangent plane at the lance, in units of R
      vec3 e1 = normalize(cross(c, abs(c.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
      vec3 e2 = cross(c, e1);
      vec2 xy = vec2(dot(dv, e1), dot(dv, e2)) * RE / R;
      // the steam spirals slowly round the lance, faster close to it
      float phi = sdir * (1.4 * rr + tt * 0.0004 / (0.25 + rr));
      float cs = cos(phi), sn = sin(phi);
      vec2 sw = vec2(xy.x * cs - xy.y * sn, xy.x * sn + xy.y * cs);
      // domain warp: banks roll and smear instead of sitting on the noise grid
      vec2 wq = vec2(fbm(vec3(sw * 2.5, 1.0) + o3, pq * 2.5), fbm(vec3(sw * 2.5, 7.3) + o3, pq * 2.5)) - 0.5;
      vec2 sq = sw + wq * 0.6;
      // plumes blown outward: radial streaks drifting away from the centre
      float ang = atan(xy.y, xy.x);
      float streak = fbm(vec3(cos(ang) * 5.0, sin(ang) * 5.0, rr * 2.0 - tt * 0.0015) + o3, pq * 5.0 / max(rr, 0.05));
      float big = fbm(vec3(sq * 2.2, tt * 0.0006) + o3, pq * 2.2);
      float bill = fbm(vec3(sq * 7.0, tt * 0.0015 + 3.0) + o3, pq * 7.0);
      float fine = fbm(vec3(sq * 30.0, tt * 0.004 + 5.0) + o3, pq * 30.0);
      float dens = big * 0.55 + bill * 0.35 + fine * 0.1 + (streak - 0.5) * 0.35 * smoothstep(0.15, 0.7, rr);

      // ragged, curling boiling front sweeping outward
      float front = min(1.0, max(max(age, 0.0) / max(30.0, R * 0.4), realAge / burnS));
      float inside = 1.0 - smoothstep(0.8, 1.0, rr / max(front, 1e-3) + (big - 0.5) * 0.55 + (bill - 0.5) * 0.15);

      // the sea itself: milky, churning, broken into convection cells with foam seams and bursting blisters
      float hot = exp(-rr * 3.0);
      col = mix(col, mix(col, vec3(0.30, 0.42, 0.44), 0.55) * (0.85 + 0.3 * bill), inside * life * water);
      float cellK = 16.0 + 10.0 * s2;
      float cellsFade = (1.0 - smoothstep(0.15, 0.5, pq * cellK)) * inside * life * water;
      float foam = 0.0;
      if (cellsFade > 0.0) {
        vec3 wc = worley(vec3(sq * cellK, tt * 0.003) + o3 * 3.0);
        float seam = 1.0 - smoothstep(0.0, 0.14, wc.y - wc.x);
        float pop = fract(tt * (0.03 + 0.04 * wc.z) + wc.z * 7.0);       // each cell blisters and bursts on its own beat
        float burst = ringLine(wc.x, pop * 0.7, 0.05) * (1.0 - pop) * step(0.55, fract(wc.z * 13.0));
        foam = (seam * (0.1 + 0.75 * smoothstep(0.42, 0.68, bill) * smoothstep(0.35, 0.6, big)) + burst) * cellsFade;
        // finer bubbling once zoomed in
        float fineFade = (1.0 - smoothstep(0.15, 0.5, pq * cellK * 6.0)) * cellsFade;
        if (fineFade > 0.0) {
          vec3 wf = worley(vec3(sq * cellK * 6.0, tt * 0.01) + o3 * 5.0);
          foam += (1.0 - smoothstep(0.0, 0.1, wf.y - wf.x)) * 0.45 * fineFade * smoothstep(0.45, 0.7, fine + (bill - 0.5) * 0.6);
        }
      }
      col = mix(col, vec3(0.86, 0.90, 0.90), clamp(foam, 0.0, 1.0) * 0.7);
      // foamy, bright rim on the advancing front
      col = mix(col, vec3(0.92), inside * (1.0 - inside) * 4.0 * (1.0 - front) * 0.6 * water);
      // rolling boil glints, hottest near the lance
      emit += vec3(1.0, 0.65, 0.35) * foam * hot * hot * 0.3;

      // steam: thick near the lance, breaking into banks with clear lanes further out, tearing apart as it dies
      float thr = 0.41 + 0.12 * smoothstep(0.2, 1.0, rr) + 0.3 * (1.0 - life) + (s2 - 0.5) * 0.08;
      float bank = smoothstep(thr, thr + 0.12, dens);
      float haze = (0.12 + 0.2 * hot) * smoothstep(thr - 0.25, thr, dens);
      float steam = clamp(mix(haze, 1.0, bank), 0.0, 1.0) * inside * life;
      // self-shadowed banks: compare with the density a little towards the sun
      vec2 sunT = uDayAlways > 0.5 ? vec2(0.6, 0.8) : vec2(dot(uSunDir, e1), dot(uSunDir, e2));
      sunT = vec2(sunT.x * cs - sunT.y * sn, sunT.x * sn + sunT.y * cs);
      float bigS = fbm(vec3((sq + sunT * 0.05) * 2.2, tt * 0.0006) + o3, pq * 2.2);
      float lit = clamp(0.8 + (bigS - big) * 7.0 + (bill - 0.5) * 0.5, 0.35, 1.2);
      vec3 steamC = mix(vec3(0.36, 0.41, 0.49), vec3(0.88, 0.89, 0.90), smoothstep(0.35, 1.15, lit)) * (0.9 + 0.16 * fine);
      col = mix(col, steamC, steam * (water + land * 0.5));
      // steam layers composite like alpha: after two or three lances the sea is hidden
      steamCover = 1.0 - (1.0 - steamCover) * (1.0 - clamp(steam * water + land * inside * life, 0.0, 1.0));
      // the lance lights its own steam from below; a white-hot, turbulent spot where it hits
      emit += vec3(1.0, 0.42, 0.12) * steam * exp(-rr * 9.0) * life * 0.3 * (0.4 + lit);
      emit += vec3(1.0, 0.4, 0.1) * exp(-rr * rr * 150.0) * life * mix(0.15, 0.7, firing) * (0.5 + bill);
      emit += vec3(1.0, 0.55, 0.2) * (1.0 - smoothstep(0.0, R * 0.06 + pix * 4.0, d)) * life * mix(0.4, 2.2, firing);
      // while it fires: a seething, flickering crater of light in the water around the spot
      float seethe = exp(-rr * 7.0) * firing * (0.6 + 0.8 * fine) * (0.7 + 0.3 * sin(uRealTime * 23.0 + rr * 40.0));
      emit += vec3(1.0, 0.5, 0.18) * seethe * 0.8;
      // scalded coasts
      col = mix(col, col * vec3(0.8, 0.7, 0.62), inside * land * 0.45 * smoothstep(0.0, 900.0, age));
      lightsKill = max(lightsKill, inside * land * life);
      continue;
    }

    // ---- light damage: dust film ----
    if (d < lightR) {
      float e = 1.0 - smoothstep(0.6, 1.0, d / lightR);
      col = mix(col, col * vec3(1.05, 0.95, 0.85), 0.25 * e * land);
    }

    // ---- thermal zone: charring + fires ----
    if (d < thermalR) {
      float edgeN = fbm(lp / thermalR * 5.0, pix / thermalR * 5.0) - 0.5;
      float e = 1.0 - smoothstep(0.7, 1.0, d / thermalR + edgeN * 0.35);
      float charN = fbm(lp / thermalR * 14.0, pix / thermalR * 14.0);
      float charAmt = e * land * (0.45 + 0.4 * smoothstep(0.4, 0.7, charN)) * smoothstep(0.0, 6.0, age) * (1.0 - isIce);
      col = mix(col, col * vec3(0.22, 0.19, 0.17) + vec3(0.012, 0.010, 0.008), charAmt);
      lightsKill = max(lightsKill, e);

      // fires: large burning regions + fine flame detail (visible at city zoom)
      float fT = age / fireLife;
      float env = smoothstep(0.0, 0.02, fT) * (1.0 - smoothstep(0.35, 1.0, fT)) * (1.0 - isIce);
      if (env > 0.0) {
        float region = fbm(lp / thermalR * 7.0 + vec3(0.0, 0.0, uFxTime * 0.01), pix / thermalR * 7.0);
        vec3 fp = lp * 25.0 + vec3(0.0, uFxTime * 0.6, uFxTime * 0.25);
        float detail = fbm(fp, pix * 25.0);
        float mid = fbm(lp * 3.0 + vec3(uFxTime * 0.02, 0.0, 0.0), pix * 3.0);
        float fire = smoothstep(0.42, 0.68, region) * (0.12 + 1.3 * smoothstep(0.54, 0.74, mid)) * (0.35 + 1.5 * smoothstep(0.52, 0.78, detail));
        fire *= e * land * (0.55 + 0.9 * urban);
        float flick = 0.75 + 0.25 * sin(uFxTime * 9.0 + detail * 40.0);
        emit += vec3(1.0, 0.32, 0.05) * fire * env * flick * 2.2;
        // embers / afterglow
        emit += vec3(0.6, 0.12, 0.02) * e * land * (1.0 - isIce) * smoothstep(0.3, 1.0, fT) * (1.0 - smoothstep(1.0, 2.5, fT)) * smoothstep(0.6, 0.8, detail) * 0.8;
      }
    }

    // ---- blast zone: ruins ----
    if (d < blastR) {
      float edgeN = fbm(lp / blastR * 6.0, pix / blastR * 6.0) - 0.5;
      float e = 1.0 - smoothstep(0.75, 1.0, d / blastR + edgeN * 0.25);
      float g = luma(col);
      vec3 ash = vec3(g) * vec3(0.9, 0.84, 0.78) + vec3(0.01, 0.009, 0.008);
      col = mix(col, ash, 0.85 * e * land);
      float rubble = fbm(lp * 90.0, pix * 90.0);         // ~11 m rubble
      float blocks = fbm(lp * 18.0, pix * 18.0);         // ~55 m wrecked blocks
      float rub = 0.3 + 1.5 * rubble * (0.5 + 0.8 * blocks);
      col *= mix(1.0, rub, e * land);
      col = mix(col, vec3(0.09, 0.075, 0.06) * (0.5 + rubble), smoothstep(0.6, 0.75, blocks) * 0.5 * e * land);
      float scorch = smoothstep(0.52, 0.7, fbm(lp * 6.0 + 3.0, pix * 6.0));
      col *= 1.0 - 0.8 * scorch * e * land;
    }

    // ---- crater ----
    if (craterR > 0.0) {
      float x = d / craterR;
      float vis = mix(1.0, smoothstep(8.0, 40.0, craterR), impWater);
      if (x < 2.8 && vis > 0.0) {
        vec3 rdir = dv - c * dot(dv, c);
        float rl = length(rdir);
        rdir = rl > 1e-9 ? rdir / rl : vec3(0.0);

        float wob = (fbm(rdir * 2.5 + seed, 0.0) - 0.5) * 0.18 + (vnoise(rdir * 9.0 + seed) - 0.5) * 0.05;
        float xr = x * (1.0 + wob);

        // ejecta rays
        if (xr > 0.95) {
          float rays = fbm(rdir * 7.0 + seed * 3.0 + vec3(0.0, 0.0, xr * 0.15), 0.0);
          float cover = (1.0 - smoothstep(1.0, 2.6, xr - rays * 0.6)) * smoothstep(0.35, 0.6, rays + 0.2);
          float grain = fbm(lp / craterR * 30.0, pix / craterR * 30.0);
          vec3 ej = vec3(0.13, 0.105, 0.08) * (0.6 + 0.8 * grain);
          col = mix(col, ej, cover * 0.85 * vis);
        }
        // bowl, rim and central peak lit by the real sun: the slope is the carved crater's own profile
        // (craterHeight, Pike morphometry), and a low sun lets the upsun rim shadow the floor
        float exag = uTerrainExag * mix(2.5, 6.0, smoothstep(3.0, 30.0, craterR)); // big craters are shallow: steepen their shading
        float eps = 0.02;
        float slope = (craterHeight(xr + eps, craterR) - craterHeight(max(xr - eps, 0.0), craterR)) / ((xr + eps - max(xr - eps, 0.0)) * craterR) * exag;
        vec3 Ls = uDayAlways > 0.5 ? normalize(n + 0.7 * normalize(cross(n, vec3(0.0, 0.0, 1.0)) + 1e-4)) : uSunDir;
        vec3 nn = normalize(n - rdir * slope);
        float sunC = max(dot(n, Ls), 0.05);
        float relief = clamp(max(dot(nn, Ls), 0.0) / sunC, 0.15, 2.2);
        if (xr < 1.0) {
          // shadow cast by the rim between this point and the sun
          vec3 sh = Ls - n * dot(Ls, n);
          float shl = length(sh);
          if (shl > 1e-4) {
            sh /= shl;
            float px = dot(rdir, sh) * xr;                       // position along the sun azimuth, in crater radii
            float t = -px + sqrt(max(px * px - xr * xr + 1.0, 0.0)); // distance to the rim toward the sun
            float rimH = craterHeight(1.0, craterR) - craterHeight(xr, craterR);
            float tanAlt = max(dot(Ls, n), 0.0) / shl;
            float shadow = smoothstep(0.85, 1.15, (rimH * exag) / max(t * craterR * tanAlt, 1e-4));
            relief *= mix(1.0, 0.28, shadow);
          }
        }
        float inside = 1.0 - smoothstep(0.97, 1.05, xr);
        float floorN = fbm(lp / craterR * 20.0, pix / craterR * 20.0);
        vec3 rock = vec3(0.07, 0.062, 0.055) * (0.6 + 0.8 * floorN);
        col = mix(col, rock, inside * vis);
        float rimZone = inside + (1.0 - smoothstep(1.0, 1.5, xr)) * (1.0 - inside);
        col *= mix(1.0, relief, rimZone * vis);

        // molten floor, cooling with age
        float moltenLife = fireLife * 1.5;
        float hot = (1.0 - smoothstep(0.0, moltenLife, age)) * (1.0 - smoothstep(0.3, 0.95, xr)) * (1.0 - isIce);
        float cracks = smoothstep(0.45, 0.75, fbm(lp / craterR * 12.0 + vec3(0, 0, uFxTime * 0.05), pix / craterR * 12.0));
        emit += vec3(1.0, 0.28, 0.04) * hot * (0.4 + 2.2 * cracks) * vis;
        // permanently glowing cracks for really big craters (magma)
        emit += vec3(0.5, 0.08, 0.01) * (1.0 - isIce) * smoothstep(20.0, 120.0, craterR) * (1.0 - smoothstep(0.0, 0.6, xr)) * cracks * 0.6;
      }
    }

    // ---- secondary craters: big blocks of ejecta land in clusters and chains along the rays ----
    if (craterR > 2.5 && (impWater < 0.5 || craterR > 8.0) && isIce < 0.5 && d > craterR * 1.25 && d < craterR * 9.0) {
      vec3 e1 = normalize(cross(c, abs(c.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
      vec3 e2 = cross(c, e1);
      vec2 q = vec2(dot(dv, e1), dot(dv, e2)) * RE / craterR;     // position in crater radii
      const float CELL = 0.32;
      vec2 cid = floor(q / CELL);
      float h1 = fract(sin(dot(cid, vec2(127.1, 311.7)) + seed) * 43758.5453);
      float h2 = fract(sin(dot(cid, vec2(269.5, 183.3)) + seed) * 43758.5453);
      float h3 = fract(sin(dot(cid, vec2(419.2, 371.9)) + seed) * 43758.5453);
      float xq = length(q);
      // denser near the rim and along the ejecta rays
      vec3 rdq = normalize(e1 * q.x + e2 * q.y);
      float rayK = fbm(rdq * 7.0 + seed * 3.0 + vec3(0.0, 0.0, xq * 0.15), 0.0);
      // clusters: a coarser cell decides whether a whole patch of the ray got a salvo of blocks
      float clump = fract(sin(dot(floor(q / (CELL * 3.0)), vec2(63.7, 157.3)) + seed * 1.7) * 43758.5453);
      float chance = 0.85 * exp(-(xq - 1.3) / 1.6) * smoothstep(0.5, 0.72, rayK) * step(0.45, clump);
      float rs = CELL * (0.06 + 0.2 * h3 * h3 * h3);              // radius, crater radii (mostly small, a few big)
      if (h1 < chance && rs * craterR > pix * 2.0 && land > 0.5) {
        vec2 ctr = (cid + 0.5) * CELL + (vec2(h2, h3) - 0.5) * (CELL - 2.0 * rs);
        vec2 dq = q - ctr;
        float xs = length(dq) / rs;
        if (xs < 2.2) {
          vec3 rd3 = normalize(e1 * dq.x + e2 * dq.y + 1e-6);
          // simple bowl: depth 0.2 D, rim 0.036 D; slope in km/km, steepened like the main crater
          float D = 2.0 * rs * craterR;
          float sl = xs < 1.0 ? (2.0 * (0.2 + 0.036) * D * xs) / (rs * craterR) : -3.0 * 0.036 * D * pow(xs, -4.0) / (rs * craterR);
          vec3 Lq = uDayAlways > 0.5 ? normalize(n + 0.7 * normalize(cross(n, vec3(0.0, 0.0, 1.0)) + 1e-4)) : uSunDir;
          vec3 nq = normalize(n - rd3 * sl * uTerrainExag * 1.2);
          float rel = clamp(max(dot(nq, Lq), 0.0) / max(dot(n, Lq), 0.05), 0.2, 2.0);
          float inS = 1.0 - smoothstep(0.9, 1.05, xs);
          float halo = (1.0 - smoothstep(1.0, 2.2, xs)) * (1.0 - inS);
          col = mix(col, vec3(0.08, 0.07, 0.06), inS * 0.6);
          col = mix(col, vec3(0.14, 0.115, 0.09), halo * 0.35);
          col *= mix(1.0, rel, (1.0 - smoothstep(1.2, 1.8, xs)));
        }
      }
    }

    // ---- water impact: steam / churn ----
    if (impWater > 0.5) {
      float steamR = max(craterR * 4.0, max(blastR * 0.6, 0.3));
      float steamLife = fireLife * 0.8;
      float churn = fbm(lp / steamR * 8.0 + vec3(0.0, uFxTime * 0.1, 0.0), pix / steamR * 8.0);
      float steam = (1.0 - smoothstep(0.0, steamLife, age)) * (1.0 - smoothstep(0.3, 1.0, d / steamR + (churn - 0.5) * 0.4));
      col = mix(col, vec3(0.75, 0.78, 0.8) * (0.7 + 0.4 * churn), steam * water * 0.85);
    }

    // ---- ice moon: the swarm strews a wide field with floes, slush and snow that melt over days ----
    if (isIce > 0.5 && d < iceR * 1.5) {
      float x = d / iceR;
      // the fragments come down over the first few seconds, from the middle outwards
      float arrived = smoothstep(-0.04, 0.08, realAge / 3.5 - x);
      // ragged, lobed rim: the swarm is no neat circle, and the floes drift out in tongues
      float edgeN = fbm(lp / iceR * 2.2, pix / iceR * 2.2) - 0.5;
      float edgeF = fbm(lp / iceR * 9.0 + 2.0, pix / iceR * 9.0) - 0.5;
      // (lobes may reach out to 1.5 R; the fade keeps them inside the shader's reach)
      float cover = (1.0 - smoothstep(0.3, 0.95, x + edgeN * 0.9 + edgeF * 0.3)) * (1.0 - smoothstep(1.2, 1.48, x)) * arrived;
      // melting: the rim goes first, holes open everywhere, the thick middle lasts longest
      float melt = clamp(age / max(iceLife, 1.0), 0.0, 1.0);
      float holes = fbm(lp / iceR * 10.0 + 5.0, pix / iceR * 10.0);
      float keep = smoothstep(melt - 0.05, melt + 0.05, holes * 0.5 + (1.0 - x) * 0.5);
      float ice = cover * keep;
      float fB = fbm(lp * 1.3 + 9.0, pix * 1.3);               // km-scale texture
      if (ice > 0.001) {
        // sea: broken floes in grey-green slush, packed solid near ground zero, loosening as they melt
        float fA = fbm(lp / iceR * 45.0, pix / iceR * 45.0);
        float pack = (1.0 - smoothstep(0.0, 0.35, x)) * (1.0 - melt);
        // floes too small to see blur into a grey-white average instead of sparkling
        float blur = 0.03 + clamp(pix * 45.0 / iceR, 0.0, 1.0) * 0.25;
        float thr = 0.5 + x * 0.1 + melt * 0.2 - pack * 0.3;
        float floe = smoothstep(thr - blur, thr + blur, fA * 0.7 + fB * 0.3);
        vec3 slush = mix(col, vec3(0.16, 0.25, 0.29), 0.5);
        vec3 floeC = vec3(0.80, 0.87, 0.92) * (0.82 + 0.25 * fB);
        vec3 sea = mix(slush, floeC, floe);
        // land: snow and hail, drifting into patches as it thaws
        float drift = smoothstep(0.35, 0.6, fB + keep * 0.35 - melt * 0.3);
        vec3 snow = mix(col, vec3(0.88, 0.91, 0.95) * (0.9 + 0.12 * fB), 0.9 * drift);
        col = mix(col, mix(snow, sea, water), ice);
        lightsKill = max(lightsKill, ice * land * drift);
      }
      // fragment strikes peppering the field: one per noise cell, flashing as they land
      float cs = iceR * 0.08;
      vec3 cp = lp / cs;
      vec3 ci = floor(cp);
      float hA = hash3(ci + seed), hB = hash3(ci + seed + 17.0), hC = hash3(ci + seed + 41.0);
      vec3 pt = ci + 0.25 + 0.5 * vec3(hA, hB, hC);
      float pd = length(cp - pt) * cs;                         // km to this cell's fragment
      float pr = cs * (0.03 + 0.06 * hA) + pix;                // its splash / crater radius
      float hitT = x * 3.5 * (0.7 + 0.3 * hB);                 // lands when the front passes
      if (hC < 0.75 && x < 0.95 && realAge > hitT) {
        float since = realAge - hitT;
        float spot = 1.0 - smoothstep(pr * 0.6, pr, pd);
        // a pockmark under the snow on land, a fading ring of foam at sea
        col = mix(col, vec3(0.10, 0.10, 0.11), spot * land * 0.6 * (1.0 - melt));
        float ringR = pr * (1.0 + since * 1.5);
        float foam = exp(-pow((pd - ringR) / max(pr * 0.35, pix * 1.5), 2.0)) * exp(-since * 0.35);
        col = mix(col, vec3(0.85, 0.90, 0.94), clamp(foam * water + spot * water * (1.0 - melt), 0.0, 1.0) * 0.8);
        emit += vec3(0.7, 0.85, 1.0) * spot * exp(-since * 2.0) * 2.0;
      }
      // a steam veil over the strike zone for the first hours
      float steamV = (1.0 - smoothstep(0.0, 0.03 * iceLife, age)) * cover;
      float churn = fbm(lp / iceR * 6.0 + vec3(0.0, uFxTime * 0.03, 0.0), pix / iceR * 6.0);
      col = mix(col, vec3(0.86, 0.89, 0.92) * (0.85 + 0.2 * churn), steamV * smoothstep(0.35, 0.7, churn) * 0.55);
    }

    // ---- tsunami: crest travelling at ~200 m/s, floods land below the runup height ----
    if (tsuK > 0.0 && d < tsuReach) {
      const float SPEED = 0.2; // km/s (deep-ocean shallow-water wave speed)
      float waveR = age * SPEED;
      // arrival time: from the travel-time field over real ocean depths when this tsunami has one
      // (continents block it, shallow seas slow it), else a plain circle
      float tArr = d / SPEED, inland = 0.0, loss = 1.0;
      float slot = -1.0;
      for (int s = 0; s < 4; s++) if (abs(uTsuIds[s] - float(id)) < 0.5) slot = float(s);
      if (slot >= 0.0) {
        float v = clamp(0.5 - asin(clamp(n.y, -1.0, 1.0)) / 3.1415927, 0.5 / 360.0, 1.0 - 0.5 / 360.0);
        vec2 tf = texture2D(uTsuTex, vec2(atan(-n.z, n.x) / 6.2831853 + 0.5, (slot + v) * 0.25)).rg;
        tArr = tf.r * 60.0;
        inland = tf.g;
        loss = min(1.0, pow(d / max(tArr * SPEED, 1e-3), 2.0)); // detour round a continent: weaker (detourLoss)
      }
      float A = min(tsuK / max(d, 0.5), tsuCap) * loss;  // amplitude (m), ~1/r decay
      float runup = 2.2 * A;
      // the flood loses height as it pushes inland (inlandHeight); the coarse field's first ~80 km (1½ cells) count as coast
      runup *= exp(-max(0.0, inland - 80.0) / max(0.5, runup * 0.15));
      float wn = fbm(lp * 0.8, pix * 0.8);
      // crest over open water
      float crestW = max(pix * 2.0, 0.4 + waveR * 0.006);
      float crest = exp(-pow((age - tArr) * SPEED / crestW, 2.0)) * clamp(A / 4.0, 0.0, 0.9);
      col = mix(col, vec3(0.82, 0.88, 0.94), crest * water * (0.6 + 0.4 * wn));
      // flooding of low land once the wave has arrived
      float elevS = elev - uSeaLevel; // height above the current sea
      if (uHasElev > 0.5 && age > tArr && elevS > -3.0) {
        float since = age - tArr;                                // game seconds since arrival
        float wet = (1.0 - smoothstep(runup * 0.75, runup, elevS + (wn - 0.5) * runup * 0.3)) * land;
        float fresh = 1.0 - smoothstep(900.0, 5400.0, since);    // muddy water recedes after ~1 h
        float g = luma(col);
        vec3 scour = vec3(g) * vec3(0.62, 0.55, 0.45) + vec3(0.02, 0.018, 0.014);
        vec3 flood = vec3(0.10, 0.095, 0.075) * (0.7 + 0.6 * wn);
        col = mix(col, mix(scour, flood, fresh), wet * 0.9);
        col = mix(col, vec3(0.92, 0.94, 0.96), wet * exp(-since / 40.0) * 0.85); // foam at the front
        lightsKill = max(lightsKill, wet);
      }
    }

    // ---- shockwave ring + initial flash ----
    if (realAge >= 0.0 && realAge < 6.0) {
      float ringR = lightR * 1.1 * (1.0 - exp(-realAge / 0.9));
      // the front isn't a perfect circle: lobes from an uneven blast, wrinkles from the ground, and it
      // lags where it has to climb over mountains
      vec3 rdS = dv - c * dot(dv, c);
      rdS = rdS / max(length(rdS), 1e-9);
      float lobe = fbm(rdS * 2.2 + seed, 0.0) - 0.5;
      float wrinkle = vnoise(rdS * 14.0 + seed * 3.0) - 0.5;
      float climb = smoothstep(200.0, 3000.0, elev);
      float ringL = ringR * (1.0 + 0.14 * lobe + 0.035 * wrinkle - 0.07 * climb);
      float ringW = max(pix * 2.5, ringL * 0.03 + 0.01);
      float fade = 1.0 - smoothstep(0.5, 4.5, realAge);
      // ragged brightness: the front flares in streaks and gaps
      float streak = fbm(vec3(rdS.xy * 9.0, realAge * 0.6) + rdS.z * 5.0 + seed, 0.0);
      float front = exp(-pow((d - ringL) / ringW, 2.0)) * (0.3 + 1.0 * smoothstep(0.3, 0.75, streak));
      // a weaker second front (the reflection off the ground) a little behind
      float ring2L = ringL * 0.86 - ringW * 2.0;
      float front2 = exp(-pow((d - ring2L) / (ringW * 1.6), 2.0)) * 0.3 * smoothstep(0.35, 0.65, streak + 0.1);
      emit += vec3(1.0, 0.92, 0.8) * (front + front2) * fade * 1.4;
      // dust kicked up just behind the front: a churning brown-grey wake that settles
      if (d < ringL && land > 0.5) {
        float behind = (ringL - d) / max(ringW * 9.0, 1e-3);
        float churn = fbm(lp / max(ringW * 3.0, pix * 4.0) + vec3(0.0, realAge * 0.5, 0.0), pix / max(ringW * 3.0, pix * 4.0));
        float wake = exp(-behind) * smoothstep(0.35, 0.7, churn) * (1.0 - smoothstep(0.8, 5.5, realAge));
        col = mix(col, vec3(0.42, 0.37, 0.31) * (0.7 + 0.5 * churn), wake * 0.55);
      }
      float flashR = max(thermalR, 0.2);
      emit += mix(vec3(1.0, 0.85, 0.6), vec3(0.7, 0.85, 1.0), isIce) * exp(-realAge * 2.5) * (1.0 - smoothstep(0.0, flashR, d)) * 2.5;
    }
  }

  // ---- targeting preview ----
  if (uPrev.w > 0.5) {
    vec3 dv = n - uPrev.xyz;
    float d = 2.0 * asin(min(length(dv) * 0.5, 1.0)) * RE;
    float px = max(length(fwidth(dv * RE)), 1e-5);
    float pulse = 0.75 + 0.25 * sin(uRealTime * 6.0);
    if (uPrevR.x > 0.0) emit += vec3(1.0, 0.1, 0.1) * ringLine(d, uPrevR.x, px) * 1.2 * pulse;
    emit += vec3(1.0, 0.45, 0.05) * ringLine(d, uPrevR.y, px) * 1.0 * pulse;
    emit += vec3(1.0, 0.85, 0.1) * ringLine(d, uPrevR.z, px) * 0.8 * pulse;
    emit += vec3(0.6, 0.8, 1.0) * ringLine(d, uPrevR.w, px) * 0.5 * pulse;
    col = mix(col, col * vec3(1.2, 0.7, 0.6), 0.25 * (1.0 - smoothstep(uPrevR.y * 0.95, uPrevR.y, d)));
    // crosshair dot
    emit += vec3(1.0, 0.2, 0.2) * (1.0 - smoothstep(px * 2.0, px * 4.0, d));
  }

  // ---- lock-on reticles for incoming meteors (always visible: sized in screen pixels) ----
  // km per screen pixel from camera distance: smooth (fwidth jitters on terrain, and is unreliable in loops)
  float tpx = max(distance(cameraPosition, vWorld) / uPxScale, 1e-5);
  for (int i = 0; i < ${Ga}; i++) {
    vec4 tg = uTgt[i];
    if (tg.w < 0.0) continue;
    vec3 dv = n - tg.xyz;
    float d = 2.0 * asin(min(length(dv) * 0.5, 1.0)) * RE;
    float px = tpx;
    if (d > max(uTgtR[i] * 1.05, px * 100.0)) continue;
    float p = tg.w;
    float blink = 0.65 + 0.35 * step(0.5, fract(uRealTime * (2.0 + p * 8.0)));
    // spinning brackets close in from 90 px to 22 px: readable at any zoom
    float baseR = uTgtR[i];
    float R = px * mix(90.0, 22.0, smoothstep(0.0, 0.9, p));
    vec3 e1 = normalize(cross(tg.xyz, abs(tg.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0)));
    vec3 e2 = cross(tg.xyz, e1);
    float ang = atan(dot(dv, e2), dot(dv, e1)) + uRealTime * 1.5;
    float arc = step(0.42, fract(ang / 1.5707963)); // four brackets with gaps
    float w = px * 3.2;
    float bracket = (1.0 - smoothstep(w * 0.5, w, abs(d - R))) * arc;
    // fixed inner footprint ring, centre cross and dot
    float ring = 1.0 - smoothstep(px * 0.6, px * 1.6, abs(d - baseR));
    float crossL = (1.0 - smoothstep(px * 0.7, px * 1.5, min(abs(dot(dv, e1)), abs(dot(dv, e2))) * RE))
      * step(px * 5.0, d) * step(d, px * 15.0);
    float dot0 = 1.0 - smoothstep(px * 1.5, px * 3.0, d);
    // kept below the bloom threshold so thin lines stay crisp from orbit
    float lines = min(1.0, bracket * 0.95 + ring * 0.6 + crossL * 0.9 + dot0);
    col = mix(col, vec3(0.04, 0.0, 0.0), lines * 0.8);
    emit += vec3(0.95, 0.1, 0.06) * lines * blink;
    col = mix(col, col * vec3(1.1, 0.75, 0.7), 0.25 * (1.0 - smoothstep(baseR * 0.95, baseR, d)));
  }

  // ---- plague: tendrils of sickness creeping over the land, abandoned, greying cities where people died ----
  if (uHasSick > 0.5) {
    vec3 lpS = n * RE;
    float pixS = max(length(fwidth(lpS)), 1e-5);
    vec2 suv = vec2(atan(-n.z, n.x) / 6.2831853 + 0.5, asin(clamp(n.y, -1.0, 1.0)) / 3.1415927 + 0.5);
    // domain-warp the lookup so outbreaks grow as lobes, not discs (≈ ±150 km)
    vec2 warp = vec2(fbm(lpS * 0.004, pixS * 0.004), fbm(lpS * 0.004 + 5.3, pixS * 0.004)) - 0.5;
    vec3 sd3 = texture2D(uSick, suv + warp * vec2(0.012, 0.024)).rgb;
    vec2 sd = sd3.rg;
    if (sd3.r + sd3.g + sd3.b > 0.003) {
      float mott = fbm(lpS * 0.02 + vec3(0.0, uFxTime * 0.0005, 0.0), pixS * 0.02);
      // veins: zero-crossings of noise form a branching network (two scales: big runners, fine capillaries)
      float rnA = 1.0 - abs(2.0 * fbm(lpS * 0.008 + 7.0, pixS * 0.008) - 1.0);
      float rnB = 1.0 - abs(2.0 * fbm(lpS * 0.035 + 2.0, pixS * 0.035) - 1.0);
      float veins = max(smoothstep(0.88, 0.97, rnA), 0.8 * smoothstep(0.89, 0.975, rnB) * smoothstep(0.8, 0.93, rnA + 0.1));
      // solid infected core with a frayed edge; out in the fringe only the veins are infected
      float core = smoothstep(0.10, 0.22, sd.r + (mott - 0.5) * 0.18 + (rnA - 0.75) * 0.12);
      // tendrils thin out towards the tip of the reach halo
      float reach = smoothstep(0.0, 0.5, sd3.b);
      veins *= smoothstep(0.0, 1.0, sd3.b * 1.6 + rnA - 0.95) * land;
      float cover = max(core, veins * reach) * land;
      float blot = smoothstep(0.35, 0.75, fbm(lpS * 0.12 + 11.0, pixS * 0.12));
      // drain the colour out of the infected land first, so a plague never reads as forest or farmland
      col = mix(col, vec3(luma(col)) * vec3(0.95, 0.95, 0.85), clamp(cover * 0.85, 0.0, 0.85));
      // then a bright, toxic chartreuse bloom with spore-like blotches: far lighter and yellower than any vegetation
      float spores = smoothstep(0.42, 0.8, fbm(lpS * 0.07 + 3.0, pixS * 0.07));
      vec3 toxic = vec3(0.80, 0.95, 0.16) * (0.85 + 0.3 * mott);
      float hz = clamp(cover * (0.35 + 0.2 * blot + 0.9 * sd.r) + veins * reach * 0.35, 0.0, 0.8);
      col = mix(col, toxic, hz * (0.7 + 0.3 * spores));
      // a glowing, pulsing front where the core frays into tendrils; the veins glow faintly at night
      float front = core * (1.0 - core) * 4.0 * land;
      float pulse = 0.55 + 0.45 * sin(uRealTime * 3.0 - rnA * 6.0);
      emit += vec3(0.55, 1.0, 0.12) * (front * 0.8 + veins * reach * (1.0 - core) * 0.6) * pulse * mix(0.2, 0.45, 1.0 - day) * land;
      emit += toxic * hz * 0.06 * day;
      // where people died: dull, grey-brown, unlit land; cities go ashen
      float gone = sd.g * land;
      vec3 deadland = vec3(luma(col)) * vec3(0.75, 0.68, 0.6) * 0.8;
      col = mix(col, deadland, gone * (0.35 + 0.45 * urban));
      lightsKill = max(lightsKill, clamp(gone * 1.4, 0.0, 1.0));
      emit += vec3(0.15, 0.5, 0.05) * hz * hz * 0.08 * (1.0 - day); // faint green glow on the night side
    }
  }

  // ---- climate: snow and sea ice spreading from the poles in the cold, ice caps melting and land browning in the heat ----
  {
    float latD = abs(asin(clamp(n.y, -1.0, 1.0))) * 57.29578;
    vec3 lpC = n * RE;
    float pixC = max(length(fwidth(lpC)), 1e-5);
    if (uTempAnom < -0.5) {
      float cold = -uTempAnom;
      float edge = (fbm(lpC * 0.003, pixC * 0.003) - 0.5) * 9.0 + (fbm(lpC * 0.03 + 4.0, pixC * 0.03) - 0.5) * 3.0;
      // snow line: today ~62°, ~1.5° closer to the equator per degree of cooling; mountains get it first
      float snowLine = 62.0 - cold * 1.5;
      float effLat = latD + max(elev, 0.0) / 1000.0 * 6.0 + edge;
      float snow = smoothstep(snowLine - 2.0, snowLine + 2.0, effLat) * land * smoothstep(0.5, 3.0, cold);
      float drift = fbm(lpC * 0.08 + 9.0, pixC * 0.08);
      col = mix(col, vec3(0.86, 0.89, 0.93) * (0.88 + 0.18 * drift), snow * 0.88);
      // sea ice: today ~72°, creeping to lower latitudes, broken into floes near its edge
      float iceLine = 74.0 - cold * 1.7;
      float pack = smoothstep(iceLine - 2.5, iceLine + 2.5, latD + edge * 1.7 + (fbm(lpC * 0.012 + 6.0, pixC * 0.012) - 0.5) * 5.0);
      float floes = smoothstep(0.35, 0.55, fbm(lpC * 0.05 + 2.0, pixC * 0.05) + (pack - 0.5) * 1.2);
      col = mix(col, vec3(0.80, 0.86, 0.92) * (0.85 + 0.2 * drift), pack * floes * water * smoothstep(0.5, 3.0, cold) * 0.9);
    } else if (uTempAnom > 0.5) {
      // the ice sheets (bright, grey-white polar land) retreat: low, coastal ice goes first
      float mxC = max(base.r, max(base.g, base.b));
      float white = smoothstep(0.45, 0.7, luma(base)) * (1.0 - smoothstep(0.18, 0.32, (mxC - min(base.r, min(base.g, base.b))) / max(mxC, 1e-3)))
                  * smoothstep(55.0, 62.0, latD);
      // sea ice (no elevation data at the poles, or over the sea) breaks up into dark open water first
      float seaIce = white * (uHasElev < 0.5 ? 1.0 : 1.0 - smoothstep(-8.0, 2.0, elev));
      float openW = smoothstep(0.5, 4.0, uTempAnom) * smoothstep(0.35, 0.6, fbm(lpC * 0.02 + 5.0, pixC * 0.02) + smoothstep(1.0, 6.0, uTempAnom) * 0.6);
      col = mix(col, vec3(0.015, 0.05, 0.08), seaIce * openW);
      float ice = white * land * (uHasElev < 0.5 ? 0.0 : smoothstep(2.0, 20.0, elev));
      float order = fbm(lpC * 0.006 + 1.0, pixC * 0.006) * 0.45 + clamp(max(elev, 0.0) / 3500.0, 0.0, 1.0) * 0.55;
      // Greenland and the Arctic glaciers (a tenth of the ice, far warmer) go about four times faster than Antarctica
      float mShare = n.y > 0.0 ? min(1.0, uIceMelt * 4.0) : uIceMelt;
      float gone = ice * (1.0 - smoothstep(mShare * 1.15 - 0.06, mShare * 1.15 + 0.06, order));
      // bared bedrock and tundra: grey-brown rock, darker moss in the lows, meltwater lakes
      float rk = fbm(lpC * 0.005 + 3.0, pixC * 0.005) * 0.6 + fbm(lpC * 0.06 + 3.0, pixC * 0.06) * 0.4;
      float rk2 = fbm(lpC * 0.02 + 8.0, pixC * 0.02) * 0.5 + fbm(lpC * 0.4 + 8.0, pixC * 0.4) * 0.5;
      vec3 bare = mix(vec3(0.16, 0.15, 0.13), vec3(0.46, 0.42, 0.35), smoothstep(0.2, 0.8, rk * 0.75 + rk2 * 0.25));
      bare = mix(bare, vec3(0.17, 0.2, 0.13), smoothstep(0.55, 0.7, rk2) * (1.0 - smoothstep(300.0, 1200.0, elev)) * 0.6);
      bare = mix(bare, vec3(0.03, 0.08, 0.12), smoothstep(0.72, 0.8, fbm(lpC * 0.15 + 2.0, pixC * 0.15)) * 0.8);
      col = mix(col, bare, gone);
      // heat browns the green land
      float green = smoothstep(0.01, 0.06, base.g - max(base.r, base.b) * 0.95) * land;
      float scorch = smoothstep(6.0, 30.0, uTempAnom);
      col = mix(col, vec3(luma(col)) * vec3(1.25, 1.0, 0.68), green * scorch * 0.75);
    }
  }

  // ---- ejecta re-entry: debris thrown out of the atmosphere rains back, a red-hot sky racing round the world ----
  if (uEjectaK > 0.0) {
    float dE = 2.0 * asin(min(length(n - uEjecta.xyz) * 0.5, 1.0)) * RE;
    float sE = uTime - uEjecta.w - dE / 6.0;  // s since the rain began here (it fans out at ~6 km/s)
    if (sE > 0.0 && sE < 30000.0) {
      vec3 lpE = n * RE;
      float pixE = max(length(fwidth(lpE)), 1e-5);
      float g = uEjectaK * (1.0 - exp(-sE / 240.0)) * exp(-sE / 5400.0);
      float front = uEjectaK * exp(-pow((sE - 90.0) / 120.0, 2.0));
      // streaks of shooting stars when zoomed in, a mottled glow from space
      float mott = fbm(lpE * 0.004 + vec3(0.0, uFxTime * 0.002, 0.0), pixE * 0.004);
      float streak = smoothstep(0.78, 0.95, vnoise(vec3(lpE.xz * 0.35, uRealTime * 2.0) + lpE.y * 0.1)) * (1.0 - smoothstep(0.3, 3.0, pixE));
      emit += vec3(1.0, 0.36, 0.1) * (g * (0.5 + 0.8 * mott) + front * 1.2 + streak * g * 2.0) * mix(1.0, 0.35, day);
    }
  }

  // ---- steam clouds from boiled seas: swirling white banks, a white planet when an ocean has boiled ----
  if (uSteam > 0.01) {
    vec3 lpS = n * RE;
    float pixS = max(length(fwidth(lpS)), 1e-5);
    // banded like real weather (stretched along the latitude lines by the winds), swirled by a domain warp
    vec3 q = vec3(lpS.x, lpS.y * 2.2, lpS.z) * 0.00045 + vec3(uFxTime * 0.00002, 0.0, uFxTime * 0.000013);
    vec3 w = vec3(fbm(q * 1.3 + 3.1, pixS * 0.0006), fbm(q * 1.3 + 7.7, pixS * 0.0006), fbm(q * 1.3 + 1.9, pixS * 0.0006)) - 0.5;
    vec3 qw = q + w * 1.8;
    float cl = fbm(qw * 2.0, pixS * 0.0009) * 0.6 + fbm(qw * 6.0 + 2.0, pixS * 0.0027) * 0.28 + fbm(qw * 20.0 + 5.0, pixS * 0.009) * 0.12;
    float cov = smoothstep(1.0 - uSteam - 0.12, 1.0 - uSteam + 0.22, cl);
    col = mix(col, vec3(0.88, 0.89, 0.91) * (0.85 + 0.25 * cl), cov * 0.92);
  }

  // ---- lighting: day / night; impact dust and soot dim the sun ----
  float sunK = exp(-uDust);
  vec3 lit = col * mix(0.035, 1.0, day * mix(0.08, 1.0, sunK)) + vec3(0.0, 0.002, 0.006) * (1.0 - day);
  float dustV = 1.0 - exp(-uDust * 0.7);
  if (dustV > 0.002) {
    vec3 lpD = n * RE;
    float pixD = max(length(fwidth(lpD)), 1e-5);
    float pall = fbm(lpD * 0.0012 + vec3(uFxTime * 0.0004, 0.0, 0.0), pixD * 0.0012);
    vec3 dustC = vec3(0.30, 0.24, 0.19) * (0.7 + 0.6 * pall) * mix(0.06, 0.9, day * mix(0.25, 1.0, sunK));
    lit = mix(lit, dustC, dustV * 0.62 * (0.85 + 0.3 * pall)); // capped: the continents stay faintly readable
  }

  // ---- city lights (NASA Black Marble); destroyed areas go dark ----
  if (uHasNight > 0.5 && day < 0.999) {
    vec3 nl = texture2D(nightMap, vNightUv).rgb;
    float li = pow(smoothstep(0.04, 0.9, luma(nl)), 1.6);
    float flicker = lightsKill > 0.05 && lightsKill < 0.95 ? step(0.5, vnoise(vec3(vNightUv * 900.0, uRealTime * 6.0))) : 1.0;
    emit += vec3(1.0, 0.6, 0.26) * li * 0.85 * (1.0 - day) * (1.0 - lightsKill) * flicker * (1.0 - water * 0.8) * exp(-uDust * 0.5);
  }

  // atmospheric haze toward the limb when seen from space
  vec3 viewDir = normalize(cameraPosition - vWorld);
  float mu = clamp(dot(n, viewDir), 0.0, 1.0);
  float hazeAmt = pow(1.0 - mu, 3.0) * 0.75 * smoothstep(200.0, 2500.0, uCamAlt);
  float hazeDay = smoothstep(-0.3, 0.3, sunDot);
  if (uDayAlways > 0.5) hazeDay = 1.0;
  lit = mix(lit, mix(vec3(0.3, 0.5, 0.95), vec3(0.34, 0.26, 0.19), dustV) * hazeDay * mix(0.3, 1.0, sunK), hazeAmt);

  gl_FragColor = vec4(lit + emit, 1.0);
  #include <colorspace_fragment>
}
`,Vx=(n,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${n}/${t}/${e}.png`,Gx=15,ke=256;let Qo=null,Rr=null;function Wx(){if(!Rr)if(typeof OffscreenCanvas<"u")Qo=new OffscreenCanvas(ke,ke),Rr=Qo.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});else{const n=document.createElement("canvas");n.width=n.height=ke,Qo=n,Rr=n.getContext("2d",{willReadFrequently:!0})}return Rr}async function Td(n,t,e){const i=await fetch(Vx(n,t,e),{mode:"cors"});if(!i.ok)throw new Error(String(i.status));const a=await createImageBitmap(await i.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=Wx();s.clearRect(0,0,ke,ke),s.drawImage(a,0,0,ke,ke),a.close();const r=s.getImageData(0,0,ke,ke).data,o=new Float32Array(ke*ke);for(let l=0,c=0;l<o.length;l++,c+=4)o[l]=r[c]*256+r[c+1]+r[c+2]/256-32768;return o}function Kx(n){const t=new Uint16Array(n.length);for(let i=0;i<n.length;i++)t[i]=Br.toHalfFloat(n[i]);const e=new Bi(t,ke,ke,Ys,Ei);return e.minFilter=Ie,e.magFilter=Ie,e.generateMipmaps=!1,e.needsUpdate=!0,e}function jx(n,t=64){const e=new Float32Array(t*t),i=ke/t;for(let a=0;a<t;a++)for(let s=0;s<t;s++)e[a*t+s]=n[Math.floor(a*i+i/2)*ke+Math.floor(s*i+i/2)];return e}const Yn=new Map;let Ad=Td,Rd=Gx;function qx(n,t){Ad=n,Rd=t,Yn.clear()}function Cd(n,t,e){const i=Math.min(e,Rd),a=Oa(n,t,i),s=Math.floor(a.x),r=Math.floor(a.y),o=`${i}/${s}/${r}`;let l=Yn.get(o);return l||(l=Ad(i,s,r),Yn.set(o,l),l.catch(()=>Yn.delete(o)),Yn.size>48&&Yn.delete(Yn.keys().next().value)),l.then(c=>({data:c,z:i,x:s,y:r}))}function kd(n,t,e){const i=Oa(t,e,n.z),a=Math.min(ke-1,Math.max(0,Math.floor((i.x-n.x)*ke))),s=Math.min(ke-1,Math.max(0,Math.floor((i.y-n.y)*ke)));return n.data[s*ke+a]}const ah=6,Ia=64,Xx=18,bs=2,sh=10,rh=450,ni=32;class oh{constructor(t,e,i,a,s){this.z=t,this.x=e,this.y=i,this.parent=a;const{geometry:r,center:o,radius:l}=Zx(t,e,i);this.center=o,this.radius=l,this.sphere=r.boundingSphere.clone().translate(o),this.sphere.radius+=9,this.material=new ae({vertexShader:wd,fragmentShader:Ed,uniforms:{...s,map:{value:null},uUvXform:{value:new Wt(0,0,1,1)},...Pd()}}),this.mesh=new Ae(r,this.material),this.mesh.position.copy(o),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1,this.mesh.updateMatrix(),this.mesh.visible=!1}children=null;mesh;material;center;radius;sphere;texture=null;bitmap=null;thumb=null;state=0;missing=!1;lastUsed=0;aux={elev:{state:0,tex:null,small:null},night:{state:0,tex:null}};get key(){return`${this.z}/${this.x}/${this.y}`}dispose(){this.unloadTexture(),this.mesh.geometry.dispose(),this.material.dispose(),this.mesh.removeFromParent()}unloadAux(){for(const t of["elev","night"]){const e=this.aux[t];e.tex?.dispose(),e.tex=null,e.small=null,e.state===2&&(e.state=0)}}unloadTexture(){this.unloadAux(),this.texture?.dispose(),this.bitmap?.close(),this.texture=null,this.bitmap=null,this.thumb=null,this.state===2&&(this.state=0)}}const Yx=(()=>{const n=new Bi(new Uint16Array([0]),1,1,Ys,Ei);return n.needsUpdate=!0,n})(),$x=(()=>{const n=new Bi(new Uint8Array([0,0,0,255]),1,1,Xe);return n.needsUpdate=!0,n})();function Pd(){return{elevMap:{value:Yx},uElevXform:{value:new Wt(0,0,1,1)},uHasElev:{value:0},nightMap:{value:$x},uNightXform:{value:new Wt(0,0,1,1)},uHasNight:{value:0}}}function Zx(n,t,e){const i=n<=2?40:n<=5?24:n<=8?16:24,a=nh(e+.5,n),s=Jo(t+.5,n),r=ei(a,s),o=i+1,l=o*o+4*o,c=new Float32Array(l*3),u=new Float32Array(l*3),h=new Float32Array(l*2),d=new P;let p=0;const g=2*Math.PI*At/2**n,v=Math.min(Math.max(g*.05,.8),60),m=(w,T,C,S,y,k)=>{ei(T,C,k,d);const N=d.x/k,F=d.y/k,H=d.z/k;c[w*3]=d.x-r.x,c[w*3+1]=d.y-r.y,c[w*3+2]=d.z-r.z,u[w*3]=N,u[w*3+1]=F,u[w*3+2]=H,h[w*2]=S,h[w*2+1]=y,k===At&&(p=Math.max(p,d.distanceTo(r)))},f=[];for(let w=0;w<o;w++)f.push(nh(e+w/i,n));for(let w=0;w<o;w++)for(let T=0;T<o;T++)m(w*o+T,f[w],Jo(t+T/i,n),T/i,w/i,At);const M=[[],[],[],[]];let _=o*o;for(let w=0;w<o;w++){const T=[[0,w,0],[i,w,1],[w,0,2],[w,i,3]];for(const[C,S,y]of T)m(_,f[C],Jo(t+S/i,n),S/i,C/i,At-v),M[y].push([C*o+S,_]),_++}const x=[];for(let w=0;w<i;w++)for(let T=0;T<i;T++){const C=w*o+T,S=C+1,y=C+o,k=y+1;x.push(C,y,S,S,y,k)}for(const w of M)for(let T=0;T<w.length-1;T++){const[C,S]=w[T],[y,k]=w[T+1];x.push(C,S,y,y,S,k,C,y,S,y,k,S)}const R=new Ee;return R.setAttribute("position",new Jt(c,3)),R.setAttribute("normal",new Jt(u,3)),R.setAttribute("uv",new Jt(h,2)),R.setIndex(x),R.computeBoundingSphere(),{geometry:R,center:r,radius:p}}function lh(n,t,e){const s=n?1:-1,r=ei(s*90,0),o=[],l=[],c=[],u=[],h=new P;for(let v=0;v<=6;v++){const m=s*(Jr+(90-Jr)*v/6);for(let f=0;f<=96;f++){const M=-180+360*f/96;ei(m,M,At,h),o.push(h.x-r.x,h.y-r.y,h.z-r.z),l.push(h.x/At,h.y/At,h.z/At),c.push(.5,.5)}}for(let v=0;v<6;v++)for(let m=0;m<96;m++){const f=v*97+m,M=f+1,_=f+96+1,x=_+1;u.push(f,_,M,M,_,x,f,M,_,M,x,_)}const d=new Ee;d.setAttribute("position",new Jt(new Float32Array(o),3)),d.setAttribute("normal",new Jt(new Float32Array(l),3)),d.setAttribute("uv",new Jt(new Float32Array(c),2)),d.setIndex(u);const p=new ae({vertexShader:wd,fragmentShader:Ed,uniforms:{...t,map:{value:e},uUvXform:{value:new Wt(0,0,1,1)},...Pd()}}),g=new Ae(d,p);return g.position.copy(r),g}function tl(n,t,e){const i=new Bi(new Uint8Array([n,t,e,255]),1,1,Xe);return i.colorSpace=Pe,i.magFilter=Ie,i.needsUpdate=!0,i}class Jx{constructor(t,e,i){if(this.shared=e,this.src=i,this.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.root=new oh(0,0,0,null,e),this.group.add(this.root.mesh),this.group.add(lh(!0,e,tl(225,232,240))),this.group.add(lh(!1,e,tl(236,240,246))),typeof OffscreenCanvas<"u")this.thumbCanvas=new OffscreenCanvas(ni,ni),this.thumbCtx=this.thumbCanvas.getContext("2d",{willReadFrequently:!0});else{const a=document.createElement("canvas");a.width=a.height=ni,this.thumbCanvas=a,this.thumbCtx=a.getContext("2d",{willReadFrequently:!0})}}group=new Ii;root;frame=0;drawn=[];prevDrawn=[];wanted=[];wantedAux=new Map;active=0;activeAux=0;loaded=new Set;frustum=new fo;projView=new oe;camPos=new P;pixelScale=1;placeholder=tl(12,22,48);thumbCanvas;thumbCtx;anisotropy;splitPx=380;stats={drawn:0,loaded:0,active:0,maxZ:0};update(t,e){this.frame++,t.getWorldPosition(this.camPos),this.projView.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView),this.pixelScale=e/(2*Math.tan(t.fov*Math.PI/360)),this.prevDrawn=this.drawn,this.drawn=[],this.wanted.length=0,this.visit(this.root);for(const a of this.prevDrawn)a.mesh.visible=!1;this.wantedAux.clear();for(const a of this.drawn)a.mesh.visible=!0,this.bindTexture(a),this.bindAux(a,"elev",this.src.elev.maxZ),this.bindAux(a,"night",this.src.night.maxZ);this.processQueue(),this.processAux(),this.frame%30===0&&this.evict(),this.frame%120===0&&this.prune(this.root);let i=0;for(const a of this.drawn)i=Math.max(i,a.z);this.stats={drawn:this.drawn.length,loaded:this.loaded.size,active:this.active,maxZ:i}}visible(t){const e=this.camPos,i=e.length();return t.center.dot(e)+t.sphere.radius*i<At*At*.999&&t.z>0?!1:this.frustum.intersectsSphere(t.sphere)}wantsSplit(t){if(t.z<bs)return!0;if(t.z>=Xx||t.missing)return!1;const e=Math.max(this.camPos.distanceTo(t.center)-t.radius,.01);return 2*t.radius/e*this.pixelScale>this.splitPx}visit(t){if(this.visible(t)){if(t.lastUsed=this.frame,this.wantsSplit(t)){if(!t.children){t.children=[];for(let e=0;e<2;e++)for(let i=0;i<2;i++){const a=new oh(t.z+1,t.x*2+i,t.y*2+e,t,this.shared);t.children.push(a),this.group.add(a.mesh)}}t.z>=bs&&t.z<=this.src.imagery.maxZ&&t.state===0&&this.request(t,t.z<=5?t.z-10:t.z*10+5);for(const e of t.children)this.visit(e);return}if(this.drawn.push(t),t.state===0&&t.z<=this.src.imagery.maxZ){const e=this.camPos.distanceTo(t.center);this.request(t,t.z+e/(t.radius*50))}}}request(t,e){this.wanted.push({tile:t,pri:e})}processQueue(){if(!(this.active>=sh||this.wanted.length===0)){this.wanted.sort((t,e)=>t.pri-e.pri);for(const{tile:t}of this.wanted){if(this.active>=sh)break;t.state===0&&this.load(t)}}}async load(t){t.state=1,this.active++;try{const e=await this.src.imagery.load(t.z,t.x,t.y);if(t.state!==1){e.close();return}this.thumbCtx.clearRect(0,0,ni,ni),this.thumbCtx.drawImage(e,0,0,ni,ni);const i=this.thumbCtx.getImageData(0,0,ni,ni).data;if(Qx(i)){e.close(),t.state=3,t.missing=!0;return}const a=new Ve(e);a.colorSpace=Pe,a.flipY=!1,a.minFilter=ln,a.magFilter=Ie,a.anisotropy=this.anisotropy,a.generateMipmaps=!0,a.needsUpdate=!0,t.bitmap=e,t.texture=a,t.thumb=i,t.state=2,this.loaded.add(t)}catch{t.state=3,t.z>12&&(t.missing=!0)}finally{this.active--}}bindTexture(t){const e=t.material.uniforms;let i=t;for(;i&&!i.texture;)i=i.parent;if(!i){e.map.value=this.placeholder,e.uUvXform.value.set(0,0,1,1);return}if(e.map.value!==i.texture){const a=t.z-i.z,s=1/2**a;e.uUvXform.value.set((t.x-i.x*2**a)*s,(t.y-i.y*2**a)*s,s,s),e.map.value=i.texture}i.lastUsed=this.frame}bindAux(t,e,i){let a=t;for(;a.z>i&&a.parent;)a=a.parent;let s=a;for(;s.z>Math.min(7,i)&&s.parent;)s=s.parent;for(const[h,d]of[[s,-20],[a,0]]){if(h.z<bs||h.aux[e].state!==0)continue;const p=`${e}:${h.key}`;if(!this.wantedAux.has(p)){const g=d+h.z+this.camPos.distanceTo(h.center)/(h.radius*50)+(e==="night"?.5:0);this.wantedAux.set(p,{tile:h,layer:e,pri:g})}}const r=t.material.uniforms;let o=a;for(;o&&!o.aux[e].tex;)o=o.parent;const l=e==="elev"?"elevMap":"nightMap",c=e==="elev"?"uElevXform":"uNightXform",u=e==="elev"?"uHasElev":"uHasNight";if(!o){r[u].value=0;return}if(o.lastUsed=this.frame,r[l].value!==o.aux[e].tex){const h=t.z-o.z,d=1/2**h;r[c].value.set((t.x-o.x*2**h)*d,(t.y-o.y*2**h)*d,d,d),r[l].value=o.aux[e].tex}r[u].value=1}processAux(){if(this.activeAux>=ah||this.wantedAux.size===0)return;const t=[...this.wantedAux.values()].sort((e,i)=>e.pri-i.pri);for(const e of t){if(this.activeAux>=ah)break;e.tile.aux[e.layer].state===0&&this.loadAux(e.tile,e.layer)}}async loadAux(t,e){const i=t.aux[e];i.state=1,this.activeAux++;try{if(e==="elev"){const a=await this.src.elev.load(t.z,t.x,t.y);if(i.state!==1)return;i.tex=Kx(a),i.small=jx(a,Ia)}else{const a=await this.src.night.load(t.z,t.x,t.y);if(i.state!==1){a.close();return}const s=new Ve(a);s.colorSpace=Pe,s.flipY=!1,s.minFilter=ln,s.magFilter=Ie,s.generateMipmaps=!0,s.needsUpdate=!0,i.tex=s}i.state=2,this.loaded.add(t)}catch{i.state=3}finally{this.activeAux--}}sampleElevation(t,e){let i=null;const a=c=>{if(c.aux.elev.small&&(i=c),!c.children)return;const u=Oa(t,e,c.z+1),h=c.children[(Math.floor(u.y)-c.y*2)*2+(Math.floor(u.x)-c.x*2)];h&&a(h)};if(a(this.root),!i)return null;const s=i,r=Oa(t,e,s.z),o=Math.min(Ia-1,Math.max(0,Math.floor((r.x-s.x)*Ia))),l=Math.min(Ia-1,Math.max(0,Math.floor((r.y-s.y)*Ia)));return s.aux.elev.small[l*Ia+o]}evict(){if(this.loaded.size<=rh)return;const t=[...this.loaded].filter(i=>i.lastUsed<this.frame-2&&i.z>bs);t.sort((i,a)=>i.lastUsed-a.lastUsed);let e=this.loaded.size-Math.floor(rh*.85);for(const i of t){if(e--<=0)break;i.unloadTexture(),this.loaded.delete(i)}}prune(t){if(!t.children)return;if(t.children.every(i=>i.lastUsed<this.frame-300&&!this.subtreeHasRecent(i))&&t.z>=bs){for(const i of t.children)this.disposeSubtree(i);t.children=null;return}for(const i of t.children)this.prune(i)}subtreeHasRecent(t){return t.lastUsed>=this.frame-300?!0:t.children?t.children.some(e=>this.subtreeHasRecent(e)):!1}disposeSubtree(t){if(t.children)for(const e of t.children)this.disposeSubtree(e);t.state===1&&(t.state=3);for(const e of["elev","night"])t.aux[e].state===1&&(t.aux[e].state=3);this.loaded.delete(t),t.dispose()}sampleColor(t,e){let i=null;const a=u=>{if(u.thumb&&(i=u),!u.children)return;const h=Oa(t,e,u.z+1),d=Math.floor(h.x)-u.x*2,p=Math.floor(h.y)-u.y*2,g=u.children[p*2+d];g&&a(g)};if(a(this.root),!i)return null;const s=i,r=Oa(t,e,s.z),o=Math.min(ni-1,Math.max(0,Math.floor((r.x-s.x)*ni))),c=(Math.min(ni-1,Math.max(0,Math.floor((r.y-s.y)*ni)))*ni+o)*4;return[s.thumb[c],s.thumb[c+1],s.thumb[c+2]]}}function Qx(n){let t=0,e=0,i=0,a=0;const s=n.length/4;for(let h=0;h<n.length;h+=4){t+=n[h],e+=n[h+1],i+=n[h+2];const d=(n[h]+n[h+1]+n[h+2])/3;a+=d*d}const r=t/s,o=e/s,l=i/s,c=(r+o+l)/3;return Math.sqrt(Math.max(0,a/s-c*c))<10&&Math.abs(r-o)<6&&Math.abs(o-l)<6&&c>170&&c<236}const zt=1024,Ce=512,cc=3,el=1<<cc,Li=256;async function ty(n){const t=el*Li,e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d",{willReadFrequently:!0}),a=new Float32Array(t*t).fill(1),s=[];for(let h=0;h<el;h++)for(let d=0;d<el;d++)s.push(n.imagery.load(cc,d,h).then(p=>{i.drawImage(p,d*Li,h*Li,Li,Li)}).catch(()=>{})),s.push(n.elev.load(cc,d,h).then(p=>{const g=Math.round(Math.sqrt(p.length));for(let v=0;v<Li;v++)for(let m=0;m<Li;m++)a[(h*Li+v)*t+d*Li+m]=p[Math.floor(v*g/Li)*g+Math.floor(m*g/Li)]}).catch(()=>{}));await Promise.all(s);const r=i.getImageData(0,0,t,t).data,o=new Float32Array(zt*Ce*3),l=new Float32Array(zt*Ce),c=new Float32Array(zt*Ce*3),u=new Float32Array(zt*Ce);for(let h=0;h<Ce;h++){const d=-90+(h+.5)*180/Ce,p=Math.max(-85,Math.min(85,d))*(Math.PI/180),g=(1-Math.log(Math.tan(p)+1/Math.cos(p))/Math.PI)/2*t,v=Math.min(t-1,Math.max(0,Math.floor(g)));for(let m=0;m<zt;m++){const f=Math.min(t-1,Math.floor((m+.5)/zt*t)),M=v*t+f,_=r[M*4],x=r[M*4+1],R=r[M*4+2];if(!(R>=_+10&&x>=_&&.3*_+.59*x+.11*R<120)||Math.abs(d)>=80)continue;const T=a[M],C=h*zt+m,[S,y]=T<-2500?[c,u]:T<-15&&T>-250?[o,l]:[null,null];!S||!y||(S[C*3]=_,S[C*3+1]=x,S[C*3+2]=R,y[C]=1)}}return ch(o,l),ch(c,u),{shallow:uh(o),deep:uh(c)}}function ch(n,t){const e=new Int32Array(zt*Ce).fill(-1),i=new Float32Array(zt*Ce).fill(1/0);for(let o=0;o<zt*Ce;o++)t[o]>0&&(e[o]=o,i[o]=0);const a=(o,l,c)=>{if(c<0||c>=Ce)return;const u=c*zt+(l+zt)%zt,h=e[u];if(h<0)return;let d=Math.abs(h%zt-o%zt);d=Math.min(d,zt-d);const p=Math.floor(h/zt)-Math.floor(o/zt),g=d*d+p*p;g<i[o]&&(i[o]=g,e[o]=h)};for(let o=0;o<2;o++){for(let l=0;l<Ce;l++)for(let c=0;c<zt;c++){const u=l*zt+c;a(u,c-1,l),a(u,c-1,l-1),a(u,c,l-1),a(u,c+1,l-1)}for(let l=Ce-1;l>=0;l--)for(let c=zt-1;c>=0;c--){const u=l*zt+c;a(u,c+1,l),a(u,c+1,l+1),a(u,c,l+1),a(u,c-1,l+1)}}for(let o=0;o<zt*Ce;o++){const l=e[o];l>=0&&l!==o&&(n[o*3]=n[l*3],n[o*3+1]=n[l*3+1],n[o*3+2]=n[l*3+2])}const s=8,r=new Float32Array(zt*Ce*3);for(let o=0;o<2;o++){for(let l=0;l<Ce;l++)for(let c=0;c<3;c++){let u=0;for(let h=-s;h<=s;h++)u+=n[(l*zt+(h+zt)%zt)*3+c];for(let h=0;h<zt;h++)r[(l*zt+h)*3+c]=u/(2*s+1),u+=n[(l*zt+(h+s+1)%zt)*3+c]-n[(l*zt+(h-s+zt)%zt)*3+c]}for(let l=0;l<zt;l++)for(let c=0;c<3;c++)for(let u=0;u<Ce;u++){let h=0,d=0;for(let p=Math.max(0,u-s);p<=Math.min(Ce-1,u+s);p++)h+=r[(p*zt+l)*3+c],d++;n[(u*zt+l)*3+c]=h/d}}}function uh(n){const t=new Uint8Array(zt*Ce*4);for(let i=0;i<zt*Ce;i++)t[i*4]=n[i*3],t[i*4+1]=n[i*3+1],t[i*4+2]=n[i*3+2],t[i*4+3]=255;const e=new Bi(t,zt,Ce,Xe,Ti);return e.colorSpace=Pe,e.magFilter=e.minFilter=Ie,e.wrapS=ua,e.needsUpdate=!0,e}const ey=(n,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${n}/${e}/${t}`,iy=(n,t,e)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${n}/${e}/${t}.png`;async function hh(n){const t=await fetch(n,{mode:"cors"});if(!t.ok)throw new Error(String(t.status));return createImageBitmap(await t.blob())}function ny(){return{imagery:{maxZ:18,load:(n,t,e)=>hh(ey(n,t,e))},elev:{maxZ:15,load:Td},night:{maxZ:8,load:(n,t,e)=>hh(iy(n,t,e))},attribution:"Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community · Terrain: AWS Terrain Tiles · Night lights: NASA Black Marble · Population: CIESIN GPWv4 (CC BY 2.0)",credit:"© Esri, Maxar, Earthstar Geographics · AWS · NASA · CIESIN",offline:!1}}const ay=.25,sy=9e4;class ry{constructor(t,e){this.camera=t,this.el=e,e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerup",this.onUp),e.addEventListener("pointercancel",this.onUp),e.addEventListener("pointerleave",()=>this.onHover(null,null)),e.addEventListener("wheel",this.onWheel,{passive:!1}),e.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("keydown",this.onKey)}lat=20;lon=0;range=22e3;heading=0;pitch=0;onTap=()=>{};terrainAt=()=>0;tElev=0;onHover=()=>{};pointers=new Map;anchor=null;vel={lat:0,lon:0};lastMoveT=0;pinch=null;fly=null;shake=new P;get altitude(){return this.camera.position.length()-At}setShake(t){Number.isFinite(t.x+t.y+t.z)&&this.shake.copy(t)}flyTo(t,e,i,a=2.5){const s={lat:this.lat,lon:this.lon,range:this.range,heading:this.heading,pitch:this.pitch};let r=e;for(;r-this.lon>180;)r-=360;for(;r-this.lon<-180;)r+=360;this.fly={from:s,to:{lat:t,lon:r,range:i,heading:0,pitch:i<300?.6:0},t:0,dur:a},this.vel.lat=this.vel.lon=0}update(t){if(this.fly){const e=this.fly;e.t+=t/e.dur;const i=Math.min(1,e.t),a=i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;this.lat=e.from.lat+(e.to.lat-e.from.lat)*a,this.lon=e.from.lon+(e.to.lon-e.from.lon)*a;const s=Math.max(e.from.range,e.to.range,Math.min(18e3,oy(e.from,e.to)*At*1.2)),r=Math.log(e.from.range)*(1-a)+Math.log(e.to.range)*a,o=Math.sin(Math.PI*a)*Math.max(0,Math.log(s)-Math.max(Math.log(e.from.range),Math.log(e.to.range)));this.range=Math.exp(r+o),this.heading=e.from.heading+(e.to.heading-e.from.heading)*a,this.pitch=e.from.pitch+(e.to.pitch-e.from.pitch)*a,i>=1&&(this.fly=null)}else if(this.pointers.size===0){this.lat+=this.vel.lat*t,this.lon+=this.vel.lon*t;const e=Math.exp(-t*4);this.vel.lat*=e,this.vel.lon*=e}this.clamp(),this.apply()}good={lat:0,lon:0,range:2e4,pitch:0,heading:0};clamp(){[this.lat,this.lon,this.range,this.pitch,this.heading].every(Number.isFinite)||(Object.assign(this,this.good),this.fly=null,this.vel.lat=this.vel.lon=0),this.lat=Math.max(-89.5,Math.min(89.5,this.lat)),this.lon=((this.lon+180)%360+360)%360-180,this.range=Math.max(ay,Math.min(sy,this.range));const t=this.maxPitch();this.pitch=Math.max(0,Math.min(t,this.pitch)),this.good={lat:this.lat,lon:this.lon,range:this.range,pitch:this.pitch,heading:this.heading}}maxPitch(){return 78*(1-Math.min(1,Math.max(0,(Math.log10(this.range)-2.5)/1.3)))*Si}apply(){const{up:t,east:e,north:i}=Bx(this.lat,this.lon),a=this.terrainAt(this.lat,this.lon);Number.isFinite(a)&&(this.tElev+=(a-this.tElev)*.15),Number.isFinite(this.tElev)||(this.tElev=0);const s=ei(this.lat,this.lon,At+this.tElev),r=i.clone().multiplyScalar(Math.cos(this.heading)).addScaledVector(e,Math.sin(this.heading)),o=t.clone().multiplyScalar(Math.cos(this.pitch)).addScaledVector(r,-Math.sin(this.pitch)),l=s.clone().addScaledVector(o,this.range),c=Wi(l),u=At+this.terrainAt(c.lat,c.lon)+.05;l.length()<u&&l.setLength(u),l.add(this.shake),this.camera.position.copy(l),this.camera.up.copy(r.multiplyScalar(Math.cos(this.pitch)).addScaledVector(t,Math.sin(this.pitch))),this.camera.lookAt(s);const h=Math.max(.01,l.length()-u+.05);this.camera.near=Math.max(.002,h*.05),this.camera.far=4e6,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}pick(t,e){const i=this.el.getBoundingClientRect(),a=new wt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),s=this.camera.position.clone(),o=new P(a.x,a.y,.5).unproject(this.camera).sub(s).normalize(),l=Hx(s,o,At+this.tElev);return l===null?null:s.addScaledVector(o,l)}onDown=t=>{if(this.el.setPointerCapture(t.pointerId),this.fly=null,this.pointers.set(t.pointerId,{id:t.pointerId,x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,t0:performance.now(),button:t.button}),this.vel.lat=this.vel.lon=0,this.pointers.size===1&&t.button===0&&!t.ctrlKey&&!t.shiftKey){const e=this.pick(t.clientX,t.clientY);this.anchor=e?Wi(e):null}else this.anchor=null;this.pointers.size===2&&(this.pinch=this.pinchState())};onMove=t=>{const e=this.pointers.get(t.pointerId);if(!e){t.pointerType==="mouse"&&this.onHover(t.clientX,t.clientY);return}const i=t.clientX-e.x,a=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,this.pointers.size===2){const r=this.pinchState();if(this.pinch&&r){const o=this.midpoint();this.zoomAt(o.x,o.y,this.pinch.dist/r.dist);let l=r.angle-this.pinch.angle;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),this.heading-=l,this.pitch+=(r.midY-this.pinch.midY)/this.el.clientHeight*2}this.pinch=r;return}if(e.button===2||e.button===1||t.ctrlKey||t.shiftKey){this.heading-=i/this.el.clientWidth*Math.PI*1.5,this.pitch+=a/this.el.clientHeight*2;return}this.pan(t.clientX,t.clientY,i,a)};pan(t,e,i,a){const s=performance.now(),r=this.lat,o=this.lon;if(this.anchor)for(let u=0;u<2;u++){this.apply();const h=this.pick(t,e);if(!h){this.anchor=null;break}const d=Wi(h);let p=this.anchor.lon-d.lon;p>180&&(p-=360),p<-180&&(p+=360),this.lat+=this.anchor.lat-d.lat,this.lon+=p,this.clamp()}if(!this.anchor){const u=2*this.range*Math.tan(this.camera.fov*Si/2)/this.el.clientHeight,h=Math.cos(this.heading),d=Math.sin(this.heading),p=(a*h+i*d)*u,g=(-i*h+a*d)*u;this.lat+=p/At/Si,this.lon+=g/(At*Math.max(.05,Math.cos(this.lat*Si)))/Si}const l=Math.max(1,s-this.lastMoveT)/1e3;this.lastMoveT=s;let c=this.lon-o;c>180&&(c-=360),c<-180&&(c+=360),this.vel.lat=.6*this.vel.lat+.4*((this.lat-r)/l),this.vel.lon=.6*this.vel.lon+.4*(c/l)}onUp=t=>{const e=this.pointers.get(t.pointerId);if(!e)return;this.pointers.delete(t.pointerId);const i=Math.hypot(t.clientX-e.startX,t.clientY-e.startY),a=performance.now()-e.t0;if(this.pointers.size===0&&i<8&&a<450&&e.button===0&&!this.pinch&&(this.vel.lat=this.vel.lon=0,this.onTap(t.clientX,t.clientY)),performance.now()-this.lastMoveT>80&&(this.vel.lat=this.vel.lon=0),this.pointers.size<2&&(this.pinch=null),this.pointers.size===0)this.anchor=null;else{const s=[...this.pointers.values()][0],r=this.pick(s.x,s.y);this.anchor=r?Wi(r):null}};onWheel=t=>{t.preventDefault(),this.fly=null;const e=t.deltaMode===1?t.deltaY*33:t.deltaY;this.zoomAt(t.clientX,t.clientY,Math.exp(e*.0015))};onKey=t=>{if(t.target?.tagName==="INPUT")return;const e=.12;switch(t.key){case"q":this.heading+=e;break;case"e":this.heading-=e;break;case"r":this.pitch+=e;break;case"f":this.pitch-=e;break;case"n":this.heading=0,this.pitch=0;break;case"+":case"=":this.range*=.7;break;case"-":this.range/=.7;break}};zoomAt(t,e,i){const a=this.pick(t,e);if(this.range*=i,this.clamp(),!a)return;this.apply();const s=this.pick(t,e);if(!s)return;const r=Wi(a),o=Wi(s);let l=r.lon-o.lon;l>180&&(l-=360),l<-180&&(l+=360),this.lat+=r.lat-o.lat,this.lon+=l,this.clamp()}midpoint(){const[t,e]=[...this.pointers.values()];return{x:(t.x+e.x)/2,y:(t.y+e.y)/2}}pinchState(){if(this.pointers.size!==2)return null;const[t,e]=[...this.pointers.values()];return{dist:Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x),midY:(t.y+e.y)/2}}}function oy(n,t){const e=ei(n.lat,n.lon,1),i=ei(t.lat,t.lon,1);return Math.acos(Math.max(-1,Math.min(1,e.dot(i))))}const ly="drchaos",Wa="kv",Qr=["drchaos.impacts.v2","drchaos.pop.v1","drchaos.flood.v1","drchaos.plague.v1","drchaos.dust.v1","drchaos.clock.v1"],Ld="dr-chaos-world",ji=new Map,oa=new Set;let la=null,Ks=0;const dh=n=>new Promise((t,e)=>{n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)});function cy(){return new Promise((n,t)=>{const e=indexedDB.open(ly,1);e.onupgradeneeded=()=>e.result.createObjectStore(Wa),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("blocked"))})}async function uy(){try{la=await Promise.race([cy(),new Promise((i,a)=>setTimeout(()=>a(new Error("timeout")),3e3))]);const n=la.transaction(Wa,"readonly"),t=await dh(n.objectStore(Wa).getAllKeys()),e=await dh(n.objectStore(Wa).getAll());t.forEach((i,a)=>ji.set(String(i),String(e[a])));for(const i of Qr){let a=null;try{a=localStorage.getItem(i)}catch{}if(a!==null){ji.has(i)||(ji.set(i,a),oa.add(i));try{localStorage.removeItem(i)}catch{}}}oa.size&&await ls()}catch{la=null;for(const n of Qr)try{const t=localStorage.getItem(n);t!==null&&ji.set(n,t)}catch{}}}function Jn(n){return ji.get(n)??null}function Rn(n,t){if(ji.get(n)!==t){if(ji.set(n,t),!la){try{localStorage.setItem(n,t)}catch{}return}oa.add(n),Ks||(Ks=window.setTimeout(()=>{ls()},400))}}function Dd(n){if(ji.delete(n),!la){try{localStorage.removeItem(n)}catch{}return}oa.add(n),Ks||(Ks=window.setTimeout(()=>{ls()},400))}async function ls(){if(Ks=0,!la||!oa.size)return;const n=la.transaction(Wa,"readwrite"),t=n.objectStore(Wa);for(const e of oa){const i=ji.get(e);i===void 0?t.delete(e):t.put(i,e)}oa.clear(),await new Promise(e=>{n.oncomplete=()=>e(),n.onerror=()=>e(),n.onabort=()=>e()})}function hy(){const n={};for(const t of Qr){const e=ji.get(t);e!==void 0&&(n[t]=e)}return JSON.stringify({format:Ld,version:1,savedAt:new Date().toISOString(),data:n})}async function dy(n){const t=JSON.parse(n);if(t?.format!==Ld||!t.data||typeof t.data!="object")throw new Error("not a world file");const e=t.data["drchaos.impacts.v2"];if(typeof e!="string"||!Array.isArray(JSON.parse(e)))throw new Error("no impacts");for(const i of Qr){const a=t.data[i];typeof a=="string"?Rn(i,a):Dd(i)}await ls()}const uc=32,fy=An*uc,il="drchaos.impacts.v2";class to{impacts=[];version=0;texture;data;nextId=1;v=new P;cellData=new Float32Array(Vi*En*2);listData=new Float32Array(ea*Math.ceil(Vi*En*Ba/ea)*2);cellTex=new Bi(this.cellData,Vi,En,zs,wi);listTex=new Bi(this.listData,ea,Math.ceil(Vi*En*Ba/ea),zs,wi);constructor(){this.data=new Float32Array(An*Hr*uc*4),this.texture=new Bi(this.data,An*Hr,uc,Xe,wi),this.texture.minFilter=this.texture.magFilter=ti,this.texture.needsUpdate=!0;for(const t of[this.cellTex,this.listTex])t.minFilter=t.magFilter=ti,t.needsUpdate=!0}touch(){this.save()}add(t){this.impacts.length>=fy&&this.impacts.shift();const e={...t,id:this.nextId++};return this.impacts.push(e),this.rebuild(),e}truncate(t){this.impacts=this.impacts.slice(0,t),this.rebuild(),this.save()}clear(){this.impacts=[],this.rebuild(),Dd(il)}rebuild(){this.data.fill(0),this.impacts.forEach((t,e)=>this.write(e,t)),this.texture.needsUpdate=!0,this.buildGrid(),this.version++}write(t,e){const i=Math.floor(t/An),a=t%An,s=(i*An+a)*Hr*4,r=this.data;r.set([e.dir[0],e.dir[1],e.dir[2],e.craterR],s),r.set([e.blastR,e.thermalR,e.lightR,e.t0],s+4);const o=e.kind==="boil"?2:(e.kind==="ice"?3:0)+(e.water?1:0);r.set([e.seed,o,e.fireLife,e.burstAltKm],s+8),r.set([e.tReal0,e.tsuK,e.tsuCap,e.tsuReach],s+12),r.set([e.iceR??0,e.iceLife??0,0,0],s+16)}static reach(t){return t.kind==="boil"?t.lightR+1:Math.max(Math.max(t.lightR,t.thermalR)*1.6+1,t.tsuReach,(t.iceR??0)*1.5,t.craterR*9.5)}buildGrid(){const t=this.cellData,e=this.listData,i=360/Vi,a=Array.from({length:Vi*En},()=>[]),s=i*.75*111.2,r=this.v;this.impacts.forEach((c,u)=>{const h=to.reach(c)+s,d=h/111.2,p=h>=Math.PI*At?-2:Math.cos(h/At),g=c.lat,v=Math.max(0,Math.floor((90-g-d)/i)),m=Math.min(En-1,Math.floor((90-g+d)/i));for(let f=v;f<=m;f++){const M=90-(f+.5)*i;for(let _=0;_<Vi;_++){const x=-180+(_+.5)*i,R=M*Math.PI/180,w=x*Math.PI/180;r.set(Math.cos(R)*Math.cos(w),Math.sin(R),-Math.cos(R)*Math.sin(w)),r.x*c.dir[0]+r.y*c.dir[1]+r.z*c.dir[2]>p&&a[f*Vi+_].push(u)}}});const o=c=>this.impacts[c].blastR+this.impacts[c].craterR*4+c*.001;let l=0;for(let c=0;c<a.length;c++){const u=a[c];u.length>Ba&&(u.sort((h,d)=>o(d)-o(h)),u.length=Ba),t[c*2]=l,t[c*2+1]=u.length;for(const h of u)e[l*2]=h,e[l*2+1]=to.reach(this.impacts[h]),l++}this.cellTex.needsUpdate=!0,this.listTex.needsUpdate=!0}save(){try{Rn(il,JSON.stringify(this.impacts))}catch{}}load(){try{const t=Jn(il);if(!t)return!1;const e=JSON.parse(t);return this.impacts=e.map(i=>({...i,t0:-1e6,tReal0:-1e6})),this.nextId=e.reduce((i,a)=>Math.max(i,a.id),0)+1,this.rebuild(),this.impacts.length>0}catch{return!1}}}const py={JP:{en:"Japan",fi:"Japani"},IN:{en:"India",fi:"Intia"},CN:{en:"China",fi:"Kiina"},BD:{en:"Bangladesh",fi:"Bangladesh"},BR:{en:"Brazil",fi:"Brasilia"},EG:{en:"Egypt",fi:"Egypti"},MX:{en:"Mexico",fi:"Meksiko"},US:{en:"the United States",fi:"Yhdysvallat"},PK:{en:"Pakistan",fi:"Pakistan"},CD:{en:"DR Congo",fi:"Kongon demokraattinen tasavalta"},NG:{en:"Nigeria",fi:"Nigeria"},TR:{en:"Turkey",fi:"Turkki"},AR:{en:"Argentina",fi:"Argentiina"},PH:{en:"the Philippines",fi:"Filippiinit"},RU:{en:"Russia",fi:"Venäjä"},CO:{en:"Colombia",fi:"Kolumbia"},FR:{en:"France",fi:"Ranska"},ID:{en:"Indonesia",fi:"Indonesia"},PE:{en:"Peru",fi:"Peru"},TH:{en:"Thailand",fi:"Thaimaa"},KR:{en:"South Korea",fi:"Etelä-Korea"},GB:{en:"the United Kingdom",fi:"Britannia"},IR:{en:"Iran",fi:"Iran"},VN:{en:"Vietnam",fi:"Vietnam"},AO:{en:"Angola",fi:"Angola"},MY:{en:"Malaysia",fi:"Malesia"},HK:{en:"Hong Kong",fi:"Hongkong"},SA:{en:"Saudi Arabia",fi:"Saudi-Arabia"},IQ:{en:"Iraq",fi:"Irak"},TZ:{en:"Tanzania",fi:"Tansania"},TW:{en:"Taiwan",fi:"Taiwan"},CL:{en:"Chile",fi:"Chile"},ES:{en:"Spain",fi:"Espanja"},CA:{en:"Canada",fi:"Kanada"},SD:{en:"Sudan",fi:"Sudan"},ZA:{en:"South Africa",fi:"Etelä-Afrikka"},SG:{en:"Singapore",fi:"Singapore"},MM:{en:"Myanmar",fi:"Myanmar"},CI:{en:"Ivory Coast",fi:"Norsunluurannikko"},AU:{en:"Australia",fi:"Australia"},ET:{en:"Ethiopia",fi:"Etiopia"},KE:{en:"Kenya",fi:"Kenia"},AF:{en:"Afghanistan",fi:"Afganistan"},IT:{en:"Italy",fi:"Italia"},IL:{en:"Israel",fi:"Israel"},MA:{en:"Morocco",fi:"Marokko"},UG:{en:"Uganda",fi:"Uganda"},DE:{en:"Germany",fi:"Saksa"},MG:{en:"Madagascar",fi:"Madagaskar"},AE:{en:"the UAE",fi:"Arabiemiirikunnat"},SN:{en:"Senegal",fi:"Senegal"},GR:{en:"Greece",fi:"Kreikka"},KP:{en:"North Korea",fi:"Pohjois-Korea"},KW:{en:"Kuwait",fi:"Kuwait"},UA:{en:"Ukraine",fi:"Ukraina"},PT:{en:"Portugal",fi:"Portugali"},ZM:{en:"Zambia",fi:"Sambia"},DZ:{en:"Algeria",fi:"Algeria"},VE:{en:"Venezuela",fi:"Venezuela"},GH:{en:"Ghana",fi:"Ghana"},UZ:{en:"Uzbekistan",fi:"Uzbekistan"},NL:{en:"the Netherlands",fi:"Alankomaat"},QA:{en:"Qatar",fi:"Qatar"},LK:{en:"Sri Lanka",fi:"Sri Lanka"},CU:{en:"Cuba",fi:"Kuuba"},BE:{en:"Belgium",fi:"Belgia"},KZ:{en:"Kazakhstan",fi:"Kazakstan"},ZW:{en:"Zimbabwe",fi:"Zimbabwe"},AT:{en:"Austria",fi:"Itävalta"},BY:{en:"Belarus",fi:"Valko-Venäjä"},EC:{en:"Ecuador",fi:"Ecuador"},PL:{en:"Poland",fi:"Puola"},HU:{en:"Hungary",fi:"Unkari"},RO:{en:"Romania",fi:"Romania"},UY:{en:"Uruguay",fi:"Uruguay"},SE:{en:"Sweden",fi:"Ruotsi"},NZ:{en:"New Zealand",fi:"Uusi-Seelanti"},MN:{en:"Mongolia",fi:"Mongolia"},NP:{en:"Nepal",fi:"Nepal"},DK:{en:"Denmark",fi:"Tanska"},FI:{en:"Finland",fi:"Suomi"},IE:{en:"Ireland",fi:"Irlanti"},NO:{en:"Norway",fi:"Norja"},IS:{en:"Iceland",fi:"Islanti"},CH:{en:"Switzerland",fi:"Sveitsi"},CZ:{en:"Czechia",fi:"Tšekki"},EE:{en:"Estonia",fi:"Viro"},LV:{en:"Latvia",fi:"Latvia"},LT:{en:"Lithuania",fi:"Liettua"},GT:{en:"Guatemala",fi:"Guatemala"},DO:{en:"the Dominican Republic",fi:"Dominikaaninen tasavalta"},HT:{en:"Haiti",fi:"Haiti"},PR:{en:"Puerto Rico",fi:"Puerto Rico"},PA:{en:"Panama",fi:"Panama"},CR:{en:"Costa Rica",fi:"Costa Rica"},BO:{en:"Bolivia",fi:"Bolivia"},PY:{en:"Paraguay",fi:"Paraguay"},RS:{en:"Serbia",fi:"Serbia"},BG:{en:"Bulgaria",fi:"Bulgaria"},HR:{en:"Croatia",fi:"Kroatia"},SK:{en:"Slovakia",fi:"Slovakia"},SY:{en:"Syria",fi:"Syyria"},LB:{en:"Lebanon",fi:"Libanon"},JO:{en:"Jordan",fi:"Jordania"},YE:{en:"Yemen",fi:"Jemen"},OM:{en:"Oman",fi:"Oman"},AZ:{en:"Azerbaijan",fi:"Azerbaidžan"},GE:{en:"Georgia",fi:"Georgia"},AM:{en:"Armenia",fi:"Armenia"},KG:{en:"Kyrgyzstan",fi:"Kirgisia"},TJ:{en:"Tajikistan",fi:"Tadžikistan"},TM:{en:"Turkmenistan",fi:"Turkmenistan"},KH:{en:"Cambodia",fi:"Kambodža"},LA:{en:"Laos",fi:"Laos"},CM:{en:"Cameroon",fi:"Kamerun"},ML:{en:"Mali",fi:"Mali"},BF:{en:"Burkina Faso",fi:"Burkina Faso"},NE:{en:"Niger",fi:"Niger"},GN:{en:"Guinea",fi:"Guinea"},SO:{en:"Somalia",fi:"Somalia"},RW:{en:"Rwanda",fi:"Ruanda"},MZ:{en:"Mozambique",fi:"Mosambik"},TN:{en:"Tunisia",fi:"Tunisia"},LY:{en:"Libya",fi:"Libya"},PG:{en:"Papua New Guinea",fi:"Papua-Uusi-Guinea"}},my=[["Tokyo","Tokio",35.69,139.69,37.4,"JP"],["Delhi","",28.61,77.21,32.9,"IN"],["Shanghai","",31.23,121.47,29.2,"CN"],["Dhaka","",23.81,90.41,23.2,"BD"],["São Paulo","",-23.55,-46.63,22.6,"BR"],["Cairo","Kairo",30.04,31.24,22.2,"EG"],["Mexico City","",19.43,-99.13,22.3,"MX"],["Beijing","Peking",39.9,116.4,21.8,"CN"],["Mumbai","",19.08,72.88,21.3,"IN"],["Osaka","",34.69,135.5,19,"JP"],["New York","",40.71,-74.01,18.9,"US"],["Chongqing","",29.56,106.55,17.3,"CN"],["Karachi","",24.86,67.01,17.2,"PK"],["Kinshasa","",-4.44,15.27,16.3,"CD"],["Lagos","",6.52,3.38,15.9,"NG"],["Istanbul","",41.01,28.98,15.8,"TR"],["Buenos Aires","",-34.6,-58.38,15.5,"AR"],["Kolkata","Kalkutta",22.57,88.36,15.3,"IN"],["Manila","",14.6,120.98,14.7,"PH"],["Guangzhou","",23.13,113.26,14.3,"CN"],["Tianjin","",39.34,117.36,14,"CN"],["Lahore","",31.55,74.34,13.9,"PK"],["Rio de Janeiro","",-22.91,-43.17,13.7,"BR"],["Bangalore","",12.97,77.59,13.6,"IN"],["Shenzhen","",22.54,114.06,13.1,"CN"],["Moscow","Moskova",55.76,37.62,12.7,"RU"],["Los Angeles","",34.05,-118.24,12.5,"US"],["Chennai","",13.08,80.27,11.8,"IN"],["Bogotá","",4.71,-74.07,11.5,"CO"],["Paris","Pariisi",48.86,2.35,11.2,"FR"],["Jakarta","",-6.21,106.85,11.2,"ID"],["Lima","",-12.05,-77.04,11.2,"PE"],["Bangkok","",13.76,100.5,11.1,"TH"],["Hyderabad","",17.39,78.49,10.9,"IN"],["Seoul","Soul",37.57,126.98,10,"KR"],["London","Lontoo",51.51,-.13,9.6,"GB"],["Nagoya","",35.18,136.91,9.5,"JP"],["Chengdu","",30.57,104.07,9.5,"CN"],["Tehran","Teheran",35.69,51.39,9.5,"IR"],["Nanjing","",32.06,118.8,9.4,"CN"],["Ho Chi Minh City","Ho Chi Minhin kaupunki",10.82,106.63,9.3,"VN"],["Luanda","",-8.84,13.23,9,"AO"],["Chicago","",41.88,-87.63,8.9,"US"],["Wuhan","",30.59,114.31,8.6,"CN"],["Xi'an","",34.34,108.94,8.6,"CN"],["Ahmedabad","",23.02,72.57,8.6,"IN"],["Kuala Lumpur","",3.14,101.69,8.6,"MY"],["Hangzhou","",30.27,120.16,8.2,"CN"],["Surat","",21.17,72.83,7.8,"IN"],["Hong Kong","Hongkong",22.32,114.17,7.6,"HK"],["Riyadh","Riad",24.71,46.68,7.5,"SA"],["Baghdad","Bagdad",33.31,44.36,7.5,"IQ"],["Dar es Salaam","",-6.79,39.21,7.4,"TZ"],["Suzhou","",31.3,120.59,7.4,"CN"],["Pune","",18.52,73.86,7.2,"IN"],["Taipei","",25.03,121.57,7,"TW"],["Santiago","",-33.45,-70.67,6.9,"CL"],["Madrid","",40.42,-3.7,6.7,"ES"],["Houston","",29.76,-95.37,6.7,"US"],["Harbin","",45.8,126.53,6.6,"CN"],["Dallas","",32.78,-96.8,6.6,"US"],["Toronto","",43.65,-79.38,6.3,"CA"],["Miami","",25.76,-80.19,6.2,"US"],["Belo Horizonte","",-19.92,-43.94,6.2,"BR"],["Khartoum","Khartum",15.5,32.56,6.2,"SD"],["Qingdao","",36.07,120.38,6.2,"CN"],["Philadelphia","",39.95,-75.17,6.1,"US"],["Johannesburg","",-26.2,28.05,6.1,"ZA"],["Atlanta","",33.75,-84.39,6,"US"],["Singapore","",1.35,103.82,5.9,"SG"],["Barcelona","",41.39,2.17,5.6,"ES"],["Dalian","",38.91,121.6,5.6,"CN"],["Fukuoka","",33.59,130.4,5.5,"JP"],["Saint Petersburg","Pietari",59.93,30.36,5.5,"RU"],["Yangon","",16.84,96.17,5.5,"MM"],["Alexandria","Aleksandria",31.2,29.92,5.5,"EG"],["Abidjan","",5.36,-4.01,5.5,"CI"],["Washington","",38.91,-77.04,5.4,"US"],["Jinan","",36.65,117.12,5.3,"CN"],["Guadalajara","",20.66,-103.35,5.3,"MX"],["Ankara","",39.93,32.86,5.3,"TR"],["Chittagong","",22.36,91.78,5.3,"BD"],["Sydney","",-33.87,151.21,5.3,"AU"],["Addis Ababa","Addis Abeba",9.03,38.74,5.2,"ET"],["Melbourne","",-37.81,144.96,5.1,"AU"],["Monterrey","",25.69,-100.32,5.1,"MX"],["Nairobi","",-1.29,36.82,5.1,"KE"],["Hanoi","",21.03,105.85,5,"VN"],["Boston","",42.36,-71.06,4.9,"US"],["Brasília","",-15.79,-47.88,4.8,"BR"],["Cape Town","Kapkaupunki",-33.92,18.42,4.8,"ZA"],["Phoenix","",33.45,-112.07,4.8,"US"],["Jeddah","Jidda",21.49,39.19,4.7,"SA"],["San Francisco","",37.77,-122.42,4.7,"US"],["Kabul","",34.56,69.21,4.6,"AF"],["Rome","Rooma",41.9,12.5,4.3,"IT"],["Montreal","Montréal",45.5,-73.57,4.3,"CA"],["Tel Aviv","",32.09,34.78,4.2,"IL"],["Seattle","",47.61,-122.33,4,"US"],["Casablanca","",33.57,-7.59,3.8,"MA"],["Kampala","",.35,32.58,3.7,"UG"],["Berlin","Berliini",52.52,13.4,3.6,"DE"],["Antananarivo","",-18.88,47.51,3.6,"MG"],["Dubai","",25.2,55.27,3.5,"AE"],["Dakar","",14.72,-17.47,3.3,"SN"],["Athens","Ateena",37.98,23.73,3.2,"GR"],["Milan","Milano",45.46,9.19,3.1,"IT"],["Naples","Napoli",40.85,14.27,3.1,"IT"],["Pyongyang","Pjongjang",39.04,125.76,3.1,"KP"],["Kuwait City","Kuwait",29.38,47.99,3.1,"KW"],["Kyiv","Kiova",50.45,30.52,3,"UA"],["Lisbon","Lissabon",38.72,-9.14,3,"PT"],["Denver","",39.74,-104.99,3,"US"],["Lusaka","",-15.39,28.32,3,"ZM"],["Algiers","Alger",36.75,3.06,2.9,"DZ"],["Caracas","",10.48,-66.9,2.9,"VE"],["Manchester","",53.48,-2.24,2.8,"GB"],["Accra","",5.6,-.19,2.6,"GH"],["Tashkent","Taškent",41.3,69.24,2.6,"UZ"],["Munich","München",48.14,11.58,2.6,"DE"],["Vancouver","",49.28,-123.12,2.6,"CA"],["Brisbane","",-27.47,153.03,2.6,"AU"],["Amsterdam","",52.37,4.9,2.5,"NL"],["Doha","",25.29,51.53,2.4,"QA"],["Las Vegas","",36.17,-115.14,2.3,"US"],["Colombo","",6.93,79.86,2.3,"LK"],["Lyon","",45.76,4.84,2.3,"FR"],["Frankfurt","",50.11,8.68,2.3,"DE"],["Havana","Havanna",23.11,-82.37,2.1,"CU"],["Brussels","Bryssel",50.85,4.35,2.1,"BE"],["Almaty","",43.24,76.89,2.1,"KZ"],["Perth","",-31.95,115.86,2.1,"AU"],["Harare","",-17.83,31.05,2.1,"ZW"],["Vienna","Wien",48.21,16.37,2,"AT"],["Minsk","",53.9,27.57,2,"BY"],["Quito","",-.18,-78.47,2,"EC"],["Marseille","",43.3,5.37,1.9,"FR"],["Hamburg","Hampuri",53.55,9.99,1.9,"DE"],["Warsaw","Varsova",52.23,21.01,1.8,"PL"],["Budapest","",47.5,19.04,1.8,"HU"],["Bucharest","Bukarest",44.43,26.1,1.8,"RO"],["Montevideo","",-34.9,-56.16,1.8,"UY"],["Stockholm","Tukholma",59.33,18.07,1.7,"SE"],["Auckland","",-36.85,174.76,1.7,"NZ"],["Ulaanbaatar","",47.89,106.91,1.6,"MN"],["Novosibirsk","",55.01,82.93,1.6,"RU"],["Kathmandu","",27.72,85.32,1.5,"NP"],["Copenhagen","Kööpenhamina",55.68,12.57,1.4,"DK"],["Zürich","",47.37,8.54,1.4,"CH"],["Helsinki","",60.17,24.94,1.3,"FI"],["Dublin","",53.35,-6.26,1.3,"IE"],["Prague","Praha",50.08,14.44,1.3,"CZ"],["Oslo","",59.91,10.75,1.1,"NO"],["Gothenburg","Göteborg",57.71,11.97,1,"SE"],["Glasgow","",55.86,-4.25,1,"GB"],["Honolulu","",21.31,-157.86,1,"US"],["Riga","Riika",56.95,24.11,.6,"LV"],["Vladivostok","",43.12,131.89,.6,"RU"],["Vilnius","Vilna",54.69,25.28,.55,"LT"],["Edinburgh","",55.95,-3.19,.55,"GB"],["Tallinn","Tallinna",59.44,24.75,.45,"EE"],["Tampere","",61.5,23.76,.42,"FI"],["Anchorage","",61.22,-149.9,.4,"US"],["Turku","",60.45,22.27,.33,"FI"],["Bergen","",60.39,5.32,.29,"NO"],["Reykjavik","Reykjavík",64.15,-21.94,.24,"IS"],["Oulu","",65.01,25.47,.21,"FI"],["Jyväskylä","",62.24,25.75,.15,"FI"],["Kuopio","",62.89,27.68,.12,"FI"],["Rovaniemi","",66.5,25.73,.065,"FI"],["San Diego","",32.72,-117.16,3.3,"US"],["Minneapolis","",44.98,-93.27,3.7,"US"],["Detroit","",42.33,-83.05,4.3,"US"],["Tampa","",27.95,-82.46,3.2,"US"],["St. Louis","",38.63,-90.2,2.8,"US"],["Baltimore","",39.29,-76.61,2.8,"US"],["Portland","",45.52,-122.68,2.5,"US"],["San Antonio","",29.42,-98.49,2.6,"US"],["Orlando","",28.54,-81.38,2.7,"US"],["Austin","",30.27,-97.74,2.4,"US"],["New Orleans","",29.95,-90.07,1.3,"US"],["Salt Lake City","",40.76,-111.89,1.3,"US"],["Kansas City","",39.1,-94.58,2.2,"US"],["Nashville","",36.16,-86.78,2,"US"],["Calgary","",51.05,-114.07,1.6,"CA"],["Ottawa","",45.42,-75.7,1.5,"CA"],["Edmonton","",53.55,-113.49,1.5,"CA"],["Winnipeg","",49.9,-97.14,.85,"CA"],["Puebla","",19.04,-98.2,3.2,"MX"],["Tijuana","",32.51,-117.04,2.2,"MX"],["León","",21.12,-101.68,1.9,"MX"],["Mérida","",20.97,-89.62,1.3,"MX"],["Cancún","",21.16,-86.85,.9,"MX"],["Guatemala City","Guatemala",14.63,-90.51,3,"GT"],["Santo Domingo","",18.49,-69.93,3.5,"DO"],["Port-au-Prince","",18.59,-72.31,2.8,"HT"],["San Juan","",18.47,-66.11,2,"PR"],["Panama City","Panamá",8.98,-79.52,2,"PA"],["San José","",9.93,-84.08,1.4,"CR"],["Medellín","",6.24,-75.58,4,"CO"],["Cali","",3.45,-76.53,2.8,"CO"],["Barranquilla","",10.96,-74.8,2.3,"CO"],["Guayaquil","",-2.17,-79.92,3.1,"EC"],["La Paz","",-16.5,-68.15,1.9,"BO"],["Santa Cruz","",-17.78,-63.18,1.8,"BO"],["Asunción","",-25.26,-57.58,2.4,"PY"],["Córdoba","",-31.42,-64.18,1.6,"AR"],["Rosario","",-32.95,-60.65,1.4,"AR"],["Recife","",-8.05,-34.88,4.1,"BR"],["Salvador","",-12.97,-38.5,3.9,"BR"],["Fortaleza","",-3.73,-38.53,4.1,"BR"],["Porto Alegre","",-30.03,-51.23,4.3,"BR"],["Curitiba","",-25.43,-49.27,3.7,"BR"],["Manaus","",-3.12,-60.02,2.3,"BR"],["Belém","",-1.46,-48.5,2.5,"BR"],["Valparaíso","",-33.05,-71.62,1,"CL"],["Maracaibo","",10.65,-71.64,2.3,"VE"],["Arequipa","",-16.41,-71.54,1.1,"PE"],["Birmingham","",52.49,-1.89,2.9,"GB"],["Rotterdam","",51.92,4.48,1,"NL"],["Cologne","Köln",50.94,6.96,2.1,"DE"],["Stuttgart","",48.78,9.18,2.8,"DE"],["Düsseldorf","",51.23,6.78,1.5,"DE"],["Turin","Torino",45.07,7.69,1.7,"IT"],["Seville","Sevilla",37.39,-5.98,1.5,"ES"],["Valencia","",39.47,-.38,1.6,"ES"],["Porto","",41.15,-8.61,1.7,"PT"],["Toulouse","",43.6,1.44,1.4,"FR"],["Kraków","Krakova",50.06,19.94,1.4,"PL"],["Belgrade","Belgrad",44.79,20.45,1.7,"RS"],["Sofia","",42.7,23.32,1.5,"BG"],["Zagreb","",45.81,15.98,1.1,"HR"],["Bratislava","",48.15,17.11,.7,"SK"],["Kharkiv","Harkova",49.99,36.23,1.4,"UA"],["Odesa","Odessa",46.48,30.72,1,"UA"],["Kazan","",55.8,49.11,1.3,"RU"],["Yekaterinburg","Jekaterinburg",56.84,60.61,1.5,"RU"],["Nizhny Novgorod","Nižni Novgorod",56.33,44,1.2,"RU"],["Murmansk","",68.97,33.07,.27,"RU"],["Thessaloniki","",40.64,22.94,1,"GR"],["Izmir","",38.42,27.14,4.4,"TR"],["Bursa","",40.19,29.06,2,"TR"],["Antalya","",36.9,30.7,1.3,"TR"],["Damascus","Damaskos",33.51,36.29,2.6,"SY"],["Aleppo","",36.2,37.16,2.1,"SY"],["Beirut","",33.89,35.5,2.4,"LB"],["Amman","",31.95,35.93,4,"JO"],["Jerusalem","",31.77,35.21,1.2,"IL"],["Sanaa","Sana",15.37,44.19,3,"YE"],["Muscat","Masqat",23.59,58.41,1.6,"OM"],["Mecca","Mekka",21.39,39.86,2,"SA"],["Basra","",30.51,47.81,1.4,"IQ"],["Mashhad","Mašhad",36.3,59.6,3.3,"IR"],["Isfahan","",32.65,51.67,2.2,"IR"],["Tabriz","",38.08,46.29,1.6,"IR"],["Baku","",40.41,49.87,2.3,"AZ"],["Tbilisi","",41.72,44.79,1.2,"GE"],["Yerevan","Jerevan",40.18,44.51,1.1,"AM"],["Bishkek","Biškek",42.87,74.59,1.1,"KG"],["Dushanbe","Dušanbe",38.56,68.77,.9,"TJ"],["Ashgabat","Ašgabat",37.95,58.38,1,"TM"],["Jaipur","",26.91,75.79,4.1,"IN"],["Lucknow","",26.85,80.95,3.9,"IN"],["Kanpur","",26.45,80.33,3.2,"IN"],["Nagpur","",21.15,79.09,2.9,"IN"],["Patna","",25.59,85.14,2.5,"IN"],["Kochi","",9.93,76.27,2.4,"IN"],["Varanasi","",25.32,82.97,1.6,"IN"],["Faisalabad","",31.42,73.08,3.6,"PK"],["Rawalpindi","",33.6,73.05,2.3,"PK"],["Islamabad","",33.68,73.05,1.2,"PK"],["Peshawar","",34.01,71.58,2.3,"PK"],["Khulna","",22.85,89.54,1,"BD"],["Xi'an","",34.34,108.94,9,"CN"],["Shenyang","",41.8,123.43,7.9,"CN"],["Zhengzhou","",34.75,113.62,7.6,"CN"],["Changsha","",28.23,112.94,5.6,"CN"],["Kunming","",25.04,102.71,5,"CN"],["Xiamen","",24.48,118.09,4,"CN"],["Fuzhou","",26.07,119.3,4,"CN"],["Ürümqi","",43.83,87.62,3.5,"CN"],["Lhasa","",29.65,91.17,.6,"CN"],["Hefei","",31.82,117.23,5.1,"CN"],["Nanning","",22.82,108.32,4,"CN"],["Busan","",35.18,129.08,3.4,"KR"],["Incheon","",37.46,126.71,3,"KR"],["Sapporo","",43.06,141.35,2.7,"JP"],["Hiroshima","",34.39,132.46,1.4,"JP"],["Sendai","",38.27,140.87,1.6,"JP"],["Kaohsiung","",22.63,120.3,2.7,"TW"],["Surabaya","",-7.25,112.75,3,"ID"],["Bandung","",-6.92,107.61,2.6,"ID"],["Medan","",3.6,98.67,2.4,"ID"],["Makassar","",-5.15,119.43,1.6,"ID"],["Denpasar","",-8.65,115.22,.9,"ID"],["Cebu","",10.32,123.89,3,"PH"],["Davao","",7.19,125.46,1.8,"PH"],["Phnom Penh","",11.56,104.92,2.3,"KH"],["Vientiane","",17.98,102.63,.9,"LA"],["Mandalay","",21.96,96.08,1.5,"MM"],["Da Nang","",16.05,108.2,1.2,"VN"],["Chiang Mai","",18.79,98.98,1.2,"TH"],["Kano","",12,8.52,4.3,"NG"],["Ibadan","",7.38,3.95,3.6,"NG"],["Abuja","",9.08,7.4,3.6,"NG"],["Port Harcourt","",4.82,7.03,3.2,"NG"],["Douala","",4.05,9.77,3.9,"CM"],["Yaoundé","",3.85,11.5,4.3,"CM"],["Bamako","",12.64,-8,2.8,"ML"],["Ouagadougou","",12.37,-1.52,3,"BF"],["Niamey","",13.51,2.11,1.4,"NE"],["Conakry","",9.64,-13.58,2,"GN"],["Mogadishu","",2.05,45.32,2.6,"SO"],["Kigali","",-1.95,30.06,1.2,"RW"],["Maputo","",-25.97,32.57,1.8,"MZ"],["Durban","",-29.86,31.02,3.2,"ZA"],["Pretoria","",-25.75,28.19,2.8,"ZA"],["Tunis","",36.81,10.18,2.4,"TN"],["Tripoli","",32.89,13.19,1.2,"LY"],["Rabat","",34.02,-6.84,1.9,"MA"],["Marrakesh","Marrakech",31.63,-8.01,1,"MA"],["Mombasa","",-4.04,39.67,1.3,"KE"],["Lubumbashi","",-11.66,27.48,2.6,"CD"],["Kumasi","",6.69,-1.62,3.6,"GH"],["Adelaide","",-34.93,138.6,1.4,"AU"],["Wellington","",-41.29,174.78,.4,"NZ"],["Christchurch","",-43.53,172.64,.4,"NZ"],["Port Moresby","",-9.44,147.18,.4,"PG"]],fh={Paris:{en:"the Eiffel Tower",fi:"Eiffel-torni"},"New York":{en:"the Statue of Liberty",fi:"Vapaudenpatsas"},London:{en:"Big Ben",fi:"Big Ben"},Rome:{en:"the Colosseum",fi:"Colosseum"},Moscow:{en:"the Kremlin",fi:"Kreml"},Beijing:{en:"the Forbidden City",fi:"Kielletty kaupunki"},Cairo:{en:"the Pyramids of Giza",fi:"Gizan pyramidit"},Sydney:{en:"the Opera House",fi:"Sydneyn oopperatalo"},"Rio de Janeiro":{en:"Christ the Redeemer",fi:"Kristus-patsas"},Tokyo:{en:"Tokyo Tower",fi:"Tokion torni"},Athens:{en:"the Acropolis",fi:"Akropolis"},Barcelona:{en:"the Sagrada Família",fi:"Sagrada Família"},Dubai:{en:"the Burj Khalifa",fi:"Burj Khalifa"},Berlin:{en:"the Brandenburg Gate",fi:"Brandenburgin portti"},Istanbul:{en:"the Hagia Sophia",fi:"Hagia Sofia"},Washington:{en:"the White House",fi:"Valkoinen talo"},"San Francisco":{en:"the Golden Gate Bridge",fi:"Golden Gate -silta"},Seattle:{en:"the Space Needle",fi:"Space Needle"},Toronto:{en:"the CN Tower",fi:"CN Tower"},"Las Vegas":{en:"the Strip",fi:"Las Vegasin Strip"},Singapore:{en:"Marina Bay Sands",fi:"Marina Bay Sands"},"Kuala Lumpur":{en:"the Petronas Towers",fi:"Petronas-tornit"},Mumbai:{en:"the Gateway of India",fi:"Intian portti"},Delhi:{en:"the Red Fort",fi:"Punainen linnake"},Amsterdam:{en:"the canal ring",fi:"kanavarengas"},Copenhagen:{en:"the Little Mermaid",fi:"Pieni merenneito"},Stockholm:{en:"the Vasa Museum",fi:"Vasa-museo"},Oslo:{en:"the Opera House",fi:"Oslon oopperatalo"},Helsinki:{en:"Helsinki Cathedral",fi:"Tuomiokirkko"},Tampere:{en:"the Näsinneula tower",fi:"Näsinneula"},Turku:{en:"Turku Castle",fi:"Turun linna"},Oulu:{en:"the Toripolliisi statue",fi:"Toripolliisi"},Rovaniemi:{en:"Santa Claus Village",fi:"Joulupukin Pajakylä"},Tallinn:{en:"the Old Town",fi:"Tallinnan vanhakaupunki"},Prague:{en:"Charles Bridge",fi:"Kaarlen silta"},Vienna:{en:"Schönbrunn Palace",fi:"Schönbrunnin linna"},Madrid:{en:"the Royal Palace",fi:"Madridin kuninkaanlinna"},Lisbon:{en:"the Belém Tower",fi:"Belémin torni"},"Hong Kong":{en:"Victoria Harbour",fi:"Victorian satama"},Shanghai:{en:"the Bund",fi:"Bund-rantakatu"},Seoul:{en:"Gyeongbokgung Palace",fi:"Gyeongbokgungin palatsi"},"Los Angeles":{en:"the Hollywood sign",fi:"Hollywood-kyltti"},Chicago:{en:"the Bean",fi:'Chicagon "Papu"'},Reykjavik:{en:"Hallgrímskirkja",fi:"Hallgrímskirkja"},Pyongyang:{en:"the Ryugyong Hotel",fi:"Ryugyong-hotelli"}};function Vr(n,t){return n>66?"arctic":n<-55?"southern":n>30&&n<46&&t>-6&&t<36?"med":t>=20&&t<120&&n<30?t>100&&n>0?"pacific":"indian":t>=120||t<-70?t<-70&&t>-100&&n>8?"atlantic":"pacific":"atlantic"}const De=2880,sn=1440,ui=360/De,Ka=Math.PI*At/180,Cr=ui*Ka,ia=Math.PI/180,nl=[0,.4,2.8,12,85,480,1600],ph=6;function eo(n,t){if(t<n.craterR)return 1;let e=0;return t<n.blastR&&(e=Math.max(e,.92-.35*(t/n.blastR)**2)),t<n.thermalR&&(e=Math.max(e,.45*(1-(t/n.thermalR)**2)+.05)),t<n.lightR&&(e=Math.max(e,.04*(1-t/n.lightR))),e}class Nc{constructor(t,e){this.codes=t;let i=0,a=0;for(let r=0;r<sn;r++){const o=this.cellArea(r);for(let l=0;l<De;l++){const c=t[r*De+l];c===ph?a+=nl[c]*o:i+=nl[c]*o}}const s=i>0?Math.max(.5,(e-a)/i):0;this.dens=Float64Array.from(nl,(r,o)=>o===ph?r:r*s)}dens;static async load(t,e){const i=await(await fetch(t)).blob(),a=await createImageBitmap(i,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=document.createElement("canvas");s.width=De,s.height=sn;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(a,0,0);const o=r.getImageData(0,0,De,sn).data,l=new Uint8Array(De*sn);for(let c=0;c<l.length;c++)l[c]=Math.min(6,Math.round(o[c*4]/36));return new Nc(l,e)}cellArea(t){const e=90-(t+.5)*ui;return Cr*Cr*Math.cos(e*ia)}peopleIn(t,e){const i=this.codes[t*De+e];return i?this.dens[i]*this.cellArea(t):0}densityAt(t,e){const i=Math.min(sn-1,Math.max(0,Math.floor((90-t)/ui))),a=(Math.floor((e+180)/ui)%De+De)%De;return this.dens[this.codes[i*De+a]]}blastDeaths(t,e,i=1){const a=t.lightR;if(!(a>0))return 0;const s=t.lat,r=t.lon,o=Math.cos(s*ia),l=e.filter(p=>p.lightR>0&&al(s,r,p.lat,p.lon)<a+p.lightR),c=Math.max(1,Math.floor(a/(Cr*110))),u=Math.max(0,Math.floor((90-s-a/Ka)/ui)),h=Math.min(sn-1,Math.ceil((90-s+a/Ka)/ui));let d=0;for(let p=u;p<=h;p+=c){const g=90-(p+.5*c)*ui,v=Math.max(.001,Math.cos(g*ia)),m=a/(Ka*v),f=m/ui+c>=De/2,M=f?0:Math.ceil(m/ui)+c,_=f?0:Math.floor((r+180)/ui),x=this.cellArea(Math.min(sn-1,p))*c*c;for(let R=f?0:-M;f?R<De:R<=M;R+=c){const w=((_+R)%De+De)%De,T=this.codes[Math.min(sn-1,p)*De+w];if(!T)continue;const C=-180+(w+.5*c)*ui,S=al(s,r,g,C),y=Cr*c;if(S>a+y)continue;const k=this.dens[T]*x*i,N=S<t.blastR+y*1.5&&t.blastR<y*3?6:1;let F=0;for(let H=0;H<N;H++)for(let q=0;q<N;q++){const V=N===1?g:g+((H+.5)/N-.5)*ui*c,J=N===1?C:C+((q+.5)/N-.5)*ui*c,G=N===1?S:mh(s,r,o,V,J);let nt=1;for(const st of l)nt*=1-eo(st,N===1?al(st.lat,st.lon,V,J):mh(st.lat,st.lon,Math.cos(st.lat*ia),V,J));F+=nt*eo(t,G)}d+=k*(F/(N*N))}}return d}}function al(n,t,e,i){const a=n*ia,s=e*ia,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-t)*ia/2)**2;return 2*At*Math.asin(Math.min(1,Math.sqrt(r)))}function mh(n,t,e,i,a){let s=a-t;return s>180?s-=360:s<-180&&(s+=360),Math.hypot((i-n)*Ka,s*Ka*e)}const un=81e8,gy=149e6,vy=4500,xy=169;class yy{cities;ruralAlive;winterPending=0;ruralDensity;ruralInit;localRural=0;grid=null;constructor(){this.cities=my.map(([e,i,a,s,r,o])=>{const l=r*1e6;return{name:e,nameFi:i||e,cc:o,lat:a,lon:s,pop0:l,alive:l,radiusKm:Math.sqrt(l/vy/Math.PI),dir:ei(a,s,1)}});const t=this.cities.reduce((e,i)=>e+i.pop0,0);this.ruralAlive=un-t,this.ruralDensity=this.ruralAlive/gy,this.ruralInit=this.ruralAlive}get alive(){return this.ruralAlive+this.cities.reduce((t,e)=>t+e.alive,0)}get dead(){return un-this.alive}applyImpact(t,e=[]){const i=new P(...t.dir),a={total:0,cities:[],rural:0,global:0},s=new P;for(const o of this.cities){if(o.alive<1)continue;const l=Math.acos(Math.max(-1,Math.min(1,i.dot(o.dir))))*At;if(l>t.lightR+o.radiusKm)continue;let c=eo(t,l),u=1;for(let d=1;d<=2;d++){const p=o.radiusKm*d/2.2;for(let g=0;g<6;g++){const v=g/6*Math.PI*2+d;s.set(l+p*Math.cos(v),p*Math.sin(v),0),c+=eo(t,s.length()),u++}}const h=Math.round(o.alive*(c/u));h>0&&(o.alive-=h,a.cities.push({city:o,killed:h}),a.total+=h)}let r;if(this.grid){const o=Math.min(1,this.ruralAlive/Math.max(1,this.ruralInit-this.localRural)),l=this.grid.blastDeaths(t,e,o);r=Math.round(Math.min(this.ruralAlive,Math.max(0,l-a.total)))}else r=this.flatRural(t);return this.localRural+=r,this.ruralAlive-=r,a.rural=r,a.total+=r,a.cities.sort((o,l)=>l.killed-o.killed),a}flatRural(t){const e=r=>Math.PI*r*r,i=e(t.craterR)*1+(e(t.blastR)-e(t.craterR))*.7+Math.max(0,e(t.thermalR)-e(t.blastR))*.25,a=Math.min(1,Math.max(0,(Math.log10(Math.max(t.lightR,1))-2.3)/1.2)),s=(t.water?.03:.85)*(1-a)+.29*a;return Math.min(this.ruralAlive,Math.round(Math.min(i,4*Math.PI*At**2)*s*this.ruralDensity))}queueGlobal(t){this.winterPending+=this.alive*t}tickGlobal(t){if(this.winterPending<1)return 0;const e=Math.min(this.winterPending,Math.max(1,this.winterPending*t*.15));this.winterPending-=e;const i=this.alive;if(i<=0)return this.winterPending=0,0;const a=Math.min(1,e/i);for(const s of this.cities)s.alive*=1-a;return this.ruralAlive*=1-a,e}get winterActive(){return this.winterPending>=1}ruralShare(){return Math.min(1,this.ruralAlive/Math.max(1,this.ruralInit))}serialize(){return{r:this.ruralAlive,c:this.cities.map(t=>Math.round(t.alive)),w:this.winterPending,l:Math.round(this.localRural),k:this.cities.length}}restore(t){this.ruralAlive=t.r,t.c.forEach((i,a)=>{this.cities[a]&&(this.cities[a].alive=i)});const e=t.k??xy;if(e<this.cities.length){const i=un-this.cities.slice(0,e).reduce((s,r)=>s+r.pop0,0),a=Math.min(1,Math.max(0,t.r/i));for(let s=e;s<this.cities.length;s++){const r=this.cities[s];r.alive=Math.min(r.pop0,t.c[s]??r.pop0*a,r.pop0*a),this.ruralAlive-=r.alive}this.ruralAlive=Math.max(0,this.ruralAlive)}this.winterPending=t.w??0,this.localRural=t.l??0}replay(t,e){this.reset();const i=new Map(this.cities.map(a=>[a.name,a]));t.forEach((a,s)=>{this.applyImpact(a,t.slice(0,s));for(const[o,l]of Object.entries(a.tsunamiHits??{})){const c=i.get(o);c&&(c.alive*=1-l)}a.tsunamiRural&&(this.ruralAlive=Math.max(0,this.ruralAlive-a.tsunamiRural));const r=e[s]??0;if(r>0){const o=r;for(const l of this.cities)l.alive*=1-o;this.ruralAlive*=1-o}}),this.winterPending=0}reset(){for(const t of this.cities)t.alive=t.pop0;this.ruralAlive=un-this.cities.reduce((t,e)=>t+e.pop0,0),this.winterPending=0,this.localRural=0}}const _y=""+new URL("popdensity-CSRwUbLg.png",import.meta.url).href,Id={"num.million":"{n} million","num.billion":"{n} billion","geo.N":"N","geo.S":"S","geo.E":"E","geo.W":"W","status.sub":"Planetary Disruption Console","status.pop":"World population","status.dead":"Casualties","status.cities":"Cities lost","status.impacts":"Impacts","status.winter":"IMPACT WINTER IN PROGRESS","status.sea":"Sea","status.sick":"Sick","status.sun":"Sunlight","status.temp":"Climate","ticker.tag":"CHAOS NEWS","ticker.breaking":"BREAKING","ticker.fly":"Fly there","tools.search":"Target city…","tools.sun":"Real-time sun / eternal daylight","tools.sound":"Sound on / off","tools.home":"Return to orbit","tools.time":"Time Machine","tools.help":"Briefing","tools.lang":"Suomeksi","tab.asteroids":"Asteroids","tab.ice":"Ice","tab.plagues":"Plagues","tab.oceans":"Boil Oceans","tab.atmo":"Atmosphere","tab.locked":"<b>{name}</b> — still in the lab, Doctor. Asteroids only for now.","detail.tune":"Tune","detail.custom.name":"Custom impactor","detail.custom.blurb":"Hand-crafted for maximum chaos.","detail.threat":"Threat","detail.hint":"Click Earth to launch","detail.hintTouch":"Tap Earth to launch","threat.1":"Nuisance","threat.2":"Local","threat.3":"City","threat.4":"Nation","threat.5":"Extinction","tune.diameter":"Diameter","tune.velocity":"Velocity","tune.angle":"Angle","tune.comp":"Composition","comp.stony":"Stony","comp.iron":"Iron","comp.comet":"Comet","comp.ice":"Ice","stat.energy":"Energy","stat.airburst":"Airburst","stat.airburstAlt":"{alt} km up","stat.crater":"Crater ⌀","stat.collapse":"Collapse","stat.fire":"Firestorm","stat.glass":"Glass","stat.quake":"Quake","stat.winter":"global winter kills ~{pct} %","stat.water":"Meltwater","stat.sea":"Sea level","stat.boiled":"Boiled off","stat.scald":"Steam zone","stat.steam":"steam greenhouse kills ~{pct} %","preset.spark.name":"Spark","preset.spark.blurb":"A pretty fireball. Mostly harmless. Mostly.","preset.window.name":"Window Breaker","preset.window.blurb":"Explodes high up. Every window for 50 km.","preset.forest.name":"Forest Flattener","preset.forest.blurb":"An airburst that flattens 2,000 km² of anything.","preset.iron.name":"Iron Spike","preset.iron.blurb":"Too dense to break up. Leaves a crater.","preset.city.name":"City Killer","preset.city.blurb":"Erases a metropolis. Makes headlines.","preset.region.name":"Region Razer","preset.region.blurb":"Obliterates a small country.","preset.country.name":"Continent Cracker","preset.country.blurb":"Global climate catastrophe included.","preset.dino.name":"Dino Killer","preset.dino.blurb":"Worked last time.","preset.wrecker.name":"Planet Wrecker","preset.wrecker.blurb":"Nothing survives. Not even the bacteria.","preset.glacier.name":"Glacier Drop","preset.glacier.blurb":"A 50 km iceberg from the outer system. A rounding error for the oceans — but a start.","preset.berg.name":"Iceberg Moon","preset.berg.blurb":"Enough meltwater to nudge every coastline on Earth.","preset.europa.name":"Europa Chip","preset.europa.blurb":"Borrowed from Jupiter. Goodbye, coastal cities.","preset.core.name":"Ice Giant Core","preset.core.blurb":"The lowlands of every continent become sea.","preset.deluge.name":"The Deluge","preset.deluge.blurb":"Only the mountains will remain. Bring a boat.","preset.kettle.name":"Kettle","preset.kettle.blurb":"Boils a bay. Fish soup for the whole coast.","preset.cauldron.name":"Cauldron","preset.cauldron.blurb":"A sea the size of a country turns to steam.","preset.seaboil.name":"Sea Boiler","preset.seaboil.blurb":"Boils a whole sea to the bottom. Shipping disrupted.","preset.oceanboil.name":"Ocean Kettle","preset.oceanboil.blurb":"An ocean basin goes up in steam. The air turns to sauna.","preset.planetboil.name":"Planet Boiler","preset.planetboil.blurb":"Boils every ocean dry. The seafloor sees the sun.","cat.rock":"Asteroids","cat.ice":"Ice moons — raise the seas","cat.boil":"Heat lance — boil the oceans","detail.ice":"{vol} of water · sea {sea}","detail.boil":"Boils {vol} · sea {sea}","detail.plague":"Kills {ifr} of the infected · could take {toll}","cat.plague":"Designer plagues — release patient zero","tune.r0":"Contagion R₀","tune.ifr":"Lethality","tune.travel":"Travel","travel.0":"homebody","travel.1":"commuter","travel.2":"frequent flyer","travel.3":"jet set","stat.toll":"Projected toll","preset.sniffles.name":"The Sniffles","preset.sniffles.blurb":"A cold that spreads everywhere. Mostly an insult.","preset.redcough.name":"Red Cough","preset.redcough.blurb":"A nasty flu with a body count. Hospitals fill up.","preset.greyfever.name":"Grey Fever","preset.greyfever.blurb":"One in seven of the infected never get up again.","preset.nightbloom.name":"Night Bloom","preset.nightbloom.blurb":"Spreads on every flight. Nearly half of the sick die.","preset.omega.name":"Omega Strain","preset.omega.blurb":"The last disease humanity will ever catch.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % of {x}","cmp.0":"a large conventional bomb","cmp.1":"the Hiroshima bomb","cmp.2":"the 2013 Chelyabinsk airburst","cmp.3":"the 1908 Tunguska event","cmp.4":"the Tsar Bomba","cmp.5":"the 1883 Krakatoa eruption","cmp.6":"the world's entire nuclear arsenal","cmp.7":"a mass-extinction warm-up","cmp.8":"the dinosaur killer","cmp.9":"sterilising the surface","cmp.10":"remelting the crust","log.impact":"<b>{energy}</b> impact — {where}","log.airburst":"<b>{energy}</b> airburst — {where}","log.dead":"<b>{n}</b> dead","log.none":"no casualties","log.winter":"Dust and soot blot out the sun. ~<b>{pct} %</b> of survivors will perish.","log.dayOn":"Eternal daylight engaged.","log.dayOff":"Real-time sun restored.","log.rewound":"Timeline restored to <b>{label}</b>.","log.exported":"World saved to a file.","log.climate":"World temperature: <b>{temp}</b>.","log.iceMelt":"Ice caps <b>{pct} %</b> melted — sea <b>{sea}</b>.","log.importBad":"That file is not a Dr. Chaos world.","where.near":"{d} km from {city}","ocean.pacific":"the Pacific Ocean","ocean.atlantic":"the Atlantic Ocean","ocean.indian":"the Indian Ocean","ocean.arctic":"the Arctic Ocean","ocean.southern":"the Southern Ocean","ocean.med":"the Mediterranean","ocean.open":"the open sea","help.title":"Mission briefing","help.p1":"Choose an impactor, then click or tap anywhere on Earth to launch it. Craters, burning cities and ruins are permanent. Zoom all the way in to admire your work.","help.c1":"<b>Drag</b> — spin the globe","help.c2":"<b>Wheel / pinch</b> — zoom down to street level","help.c3":"<b>Right-drag / Ctrl-drag / two-finger twist</b> — rotate &amp; tilt","help.c4":"<b>1–9</b> — select impactor · <b>Q/E R/F N</b> — rotate, tilt, north-up","help.c5":"<b>Hover</b> — preview the crater (red), collapse (orange), firestorm (yellow) and shattered glass (blue)","help.c6":"<b>Z · X · C · V</b> — asteroids, <b>ice moons</b> (raise the sea), the <b>heat lance</b> (boil it away) and <b>designer plagues</b> (tap a city). Seas and plagues unfold over hours and days: speed up time (1 h · 1 d · 1 mo per second) to watch","help.note":"Physics: simplified Collins et al. (2005) impact scaling and cube-root blast scaling. Populations are approximate.","help.go":"Begin the chaos","tm.title":"Time Machine","tm.model":"CHRONO-DISPLACEMENT ENGINE MK.III","tm.desc":"Even the Doctor occasionally regrets a crater. Choose a moment in the timeline and the Time Machine will un-happen everything after it. You alone will remember.","tm.timeline":"Timeline","tm.pristine":"Pristine Earth","tm.entry":"#{n} · {where}","tm.target":"Destination: {label}","tm.before":"before impact #{n}","tm.engage":"Engage","tm.cancel":"Stay in the present","tm.empty":"The timeline is boringly intact. Nothing to undo.","tm.warp":"TEMPORAL DISPLACEMENT IN PROGRESS","readout.alt":"alt {alt} km","menu.open":"Menu","menu.daylight":"Eternal daylight","menu.sound":"Sound","menu.install":"Install as an app","quality.label":"Graphics","quality.auto":"Auto","quality.low":"Low","quality.medium":"Medium","quality.high":"High","log.quality":"Graphics quality: <b>{q}</b>.","menu.export":"Save world","menu.exportT":"Download this world as a file","menu.import":"Load world","menu.importT":"Replace this world with one from a file","time.label":"Time speed (Space = pause)","time.pause":"Pause","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 d","speed.3s":"1 mo","speed.0t":"1 game second per second (real time)","speed.1t":"1 game hour per second","speed.2t":"1 game day per second","speed.3t":"1 game month per second","speed.0":"real time","speed.1":"1 hour per second","speed.2":"1 day per second","speed.3":"1 month per second","time.clock":"T+{t}","log.speed":"Time flows at <b>{n}</b>.","log.paused":"Time <b>frozen</b>. Even the fires hold their breath.","log.tsunami":"Tsunami hits <b>{city}</b> — {runup} m wave, <b>{n}</b> drowned","log.ice":"Ice moon shatters over {where} — <b>{vol}</b> of meltwater, sea level heading to <b>{sea}</b>","log.boil":"Heat lance boils {where} — <b>{vol}</b> of sea turns to steam, sea level heading to <b>{sea}</b>","log.boilLand":"The heat lance needs open water, Doctor.","log.flooded":"<b>{city}</b> goes under — <b>{n}</b> drowned","log.steam":"Steam greenhouse: <b>{pct} %</b> of humanity will cook","log.plague":"☣ <b>{name}</b> released in <b>{city}</b> — patient zero is walking to the airport","log.plagueNobody":"Nobody to infect out here, Doctor. Aim at a city.","log.plagueSpread":"☣ Outbreak in <b>{city}</b> — arrived from {from}","log.plagueCity":"☣ <b>{city}</b> overwhelmed — hospitals have collapsed","log.plagueEnd":"☣ The plague has burnt out. <b>{n}</b> dead.","log.plagueHint":"☣ Plagues take game days — try 1 d or 1 mo per second in the menu"},My={"num.million":"{n} miljoonaa","num.billion":"{n} miljardia","geo.N":"P","geo.S":"E","geo.E":"I","geo.W":"L","status.sub":"Planetaarinen tuhokonsoli","status.pop":"Maailman väkiluku","status.dead":"Uhrit","status.cities":"Menetetyt kaupungit","status.impacts":"Iskut","status.winter":"TÖRMÄYSTALVI KÄYNNISSÄ","status.sea":"Meri","status.sick":"Sairaat","status.sun":"Auringonvalo","status.temp":"Ilmasto","ticker.tag":"KAAOSUUTISET","ticker.breaking":"TUOREIMMAT","ticker.fly":"Lennä paikalle","tools.search":"Kohdekaupunki…","tools.sun":"Todellinen aurinko / ikuinen päivä","tools.sound":"Äänet päälle / pois","tools.home":"Takaisin kiertoradalle","tools.time":"Aikakone","tools.help":"Tehtävänanto","tools.lang":"In English","tab.asteroids":"Asteroidit","tab.ice":"Jää","tab.plagues":"Rutot","tab.oceans":"Keitä meret","tab.atmo":"Ilmakehä","tab.locked":"<b>{name}</b> on vielä laboratoriossa, tohtori. Toistaiseksi vain asteroideja.","detail.tune":"Säädä","detail.custom.name":"Mittatilauskappale","detail.custom.blurb":"Käsityönä viritetty maksimaaliseen kaaokseen.","detail.threat":"Uhka","detail.hint":"Laukaise klikkaamalla Maata","detail.hintTouch":"Laukaise napauttamalla Maata","threat.1":"Kiusa","threat.2":"Paikallinen","threat.3":"Kaupunki","threat.4":"Valtio","threat.5":"Sukupuutto","tune.diameter":"Halkaisija","tune.velocity":"Nopeus","tune.angle":"Kulma","tune.comp":"Koostumus","comp.stony":"Kivi","comp.iron":"Rauta","comp.comet":"Komeetta","comp.ice":"Jää","stat.energy":"Energia","stat.airburst":"Ilmaräjähdys","stat.airburstAlt":"{alt} km korkeudessa","stat.crater":"Kraatteri ⌀","stat.collapse":"Romahdus","stat.fire":"Tulimyrsky","stat.glass":"Lasit","stat.quake":"Järistys","stat.winter":"maailmanlaajuinen talvi tappaa ~{pct} %","stat.water":"Sulamisvesi","stat.sea":"Merenpinta","stat.boiled":"Höyrystyy","stat.scald":"Höyryvyöhyke","stat.steam":"höyrykasvihuone tappaa ~{pct} %","preset.spark.name":"Kipinä","preset.spark.blurb":"Kaunis tulipallo. Enimmäkseen vaaraton. Enimmäkseen.","preset.window.name":"Ikkunan­rikkoja","preset.window.blurb":"Räjähtää korkealla. Jokainen ikkuna 50 km:n säteellä.","preset.forest.name":"Metsän­kaataja","preset.forest.blurb":"Ilmaräjähdys, joka kaataa kaiken 2 000 km²:n alueelta.","preset.iron.name":"Rauta­piikki","preset.iron.blurb":"Liian tiheä hajotakseen. Jättää kraatterin.","preset.city.name":"Kaupungin­tappaja","preset.city.blurb":"Pyyhkii suurkaupungin. Pääsee otsikoihin.","preset.region.name":"Maakunta­murskain","preset.region.blurb":"Hävittää pienen valtion.","preset.country.name":"Mantereen­halkoja","preset.country.blurb":"Maailmanlaajuinen ilmastokatastrofi kaupan päälle.","preset.dino.name":"Dinosaurus­tappaja","preset.dino.blurb":"Toimi viimeksikin.","preset.wrecker.name":"Planeetta­murskain","preset.wrecker.blurb":"Mikään ei selviä. Eivät edes bakteerit.","preset.glacier.name":"Jäätikkö­pudotus","preset.glacier.blurb":"50 kilometrin jäävuori aurinkokunnan laidalta. Valtamerille pyöristysvirhe – mutta alku.","preset.berg.name":"Jäävuori­kuu","preset.berg.blurb":"Sulamisvettä tarpeeksi siirtämään jokaista rantaviivaa.","preset.europa.name":"Europan siru","preset.europa.blurb":"Lainattu Jupiterilta. Hyvästi, rannikkokaupungit.","preset.core.name":"Jääjättiläisen ydin","preset.core.blurb":"Jokaisen mantereen alangot muuttuvat mereksi.","preset.deluge.name":"Vedenpaisumus","preset.deluge.blurb":"Vain vuoret jäävät. Ota vene mukaan.","preset.kettle.name":"Vedenkeitin","preset.kettle.blurb":"Keittää lahden. Kalakeittoa koko rannikolle.","preset.cauldron.name":"Pata","preset.cauldron.blurb":"Valtion kokoinen meri muuttuu höyryksi.","preset.seaboil.name":"Merenkeitin","preset.seaboil.blurb":"Keittää kokonaisen meren pohjaa myöten. Laivaliikenteessä häiriöitä.","preset.oceanboil.name":"Valtameri­kattila","preset.oceanboil.blurb":"Kokonainen valtameren allas höyrystyy. Ilma muuttuu saunaksi.","preset.planetboil.name":"Planeetan­keitin","preset.planetboil.blurb":"Keittää kaikki valtameret kuiviin. Merenpohja näkee auringon.","cat.rock":"Asteroidit","cat.ice":"Jääkuut – nosta merenpintaa","cat.boil":"Lämpökeihäs – keitä meret","detail.ice":"{vol} vettä · meri {sea}","detail.boil":"Keittää {vol} · meri {sea}","detail.plague":"Tappaa {ifr} tartunnan saaneista · voi viedä {toll}","cat.plague":"Suunnittelijarutot – vapauta potilas nolla","tune.r0":"Tarttuvuus R₀","tune.ifr":"Tappavuus","tune.travel":"Matkailu","travel.0":"kotihiiri","travel.1":"työmatkalainen","travel.2":"kanta-asiakas","travel.3":"jet set","stat.toll":"Ennustettu uhriluku","preset.sniffles.name":"Nuha","preset.sniffles.blurb":"Flunssa, joka leviää kaikkialle. Lähinnä loukkaus.","preset.redcough.name":"Punayskä","preset.redcough.blurb":"Ilkeä influenssa, joka tappaa. Sairaalat täyttyvät.","preset.greyfever.name":"Harmaa kuume","preset.greyfever.blurb":"Joka seitsemäs sairastunut ei enää nouse.","preset.nightbloom.name":"Yökukka","preset.nightbloom.blurb":"Leviää jokaisella lennolla. Lähes puolet sairaista kuolee.","preset.omega.name":"Omega­kanta","preset.omega.blurb":"Viimeinen tauti, jonka ihmiskunta koskaan saa.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % vertailukohdasta: {x}","cmp.0":"suuri tavanomainen pommi","cmp.1":"Hiroshiman pommi","cmp.2":"Tšeljabinskin ilmaräjähdys 2013","cmp.3":"Tunguskan tapahtuma 1908","cmp.4":"Tsar Bomba","cmp.5":"Krakataun purkaus 1883","cmp.6":"koko maailman ydinasearsenaali","cmp.7":"joukkosukupuuton lämmittely","cmp.8":"dinosaurusten tappaja","cmp.9":"pinnan sterilointi","cmp.10":"maankuoren uudelleensulatus","log.impact":"<b>{energy}</b> isku — {where}","log.airburst":"<b>{energy}</b> ilmaräjähdys — {where}","log.dead":"<b>{n}</b> kuollutta","log.none":"ei uhreja","log.winter":"Pöly ja noki pimentävät auringon. ~<b>{pct} %</b> eloonjääneistä menehtyy.","log.dayOn":"Ikuinen päivä kytketty.","log.dayOff":"Todellinen aurinko palautettu.","log.rewound":"Aikajana palautettu hetkeen: <b>{label}</b>.","log.exported":"Maailma tallennettu tiedostoksi.","log.climate":"Maailman lämpötila: <b>{temp}</b>.","log.iceMelt":"Jäätiköistä sulanut <b>{pct} %</b> – meri <b>{sea}</b>.","log.importBad":"Tiedosto ei ole Tohtori Kaaoksen maailma.","where.near":"{d} km päässä kaupungista {city}","ocean.pacific":"Tyynimeri","ocean.atlantic":"Atlantti","ocean.indian":"Intian valtameri","ocean.arctic":"Pohjoinen jäämeri","ocean.southern":"Eteläinen jäämeri","ocean.med":"Välimeri","ocean.open":"avomeri","help.title":"Tehtävänanto","help.p1":"Valitse törmäyskappale ja klikkaa tai napauta mitä tahansa kohtaa Maapallolla. Kraatterit, palavat kaupungit ja rauniot jäävät pysyviksi. Zoomaa katutasolle ihailemaan kättesi jälkiä.","help.c1":"<b>Vedä</b> — pyöritä maapalloa","help.c2":"<b>Rulla / nipistys</b> — zoomaa katutasolle asti","help.c3":"<b>Oikea veto / Ctrl-veto / kahden sormen kierto</b> — kierrä ja kallista","help.c4":"<b>1–9</b> — valitse kappale · <b>Q/E R/F N</b> — kierrä, kallista, pohjoinen ylös","help.c5":"<b>Osoita</b> — esikatsele kraatteri (punainen), romahdus (oranssi), tulimyrsky (keltainen) ja lasivauriot (sininen)","help.c6":"<b>Z · X · C · V</b> — asteroidit, <b>jääkuut</b> (nostavat merenpintaa), <b>lämpökeihäs</b> (keittää meret) ja <b>suunnittelijarutot</b> (napauta kaupunkia). Meret ja rutot etenevät tuntien ja päivien kuluessa: nopeuta aikaa (1 h · 1 vrk · 1 kk sekunnissa)","help.note":"Fysiikka: yksinkertaistettu Collins ym. (2005) -törmäysskaalaus ja paineaallon kuutiojuuriskaalaus. Väkiluvut ovat arvioita.","help.go":"Aloitetaan kaaos","tm.title":"Aikakone","tm.model":"KRONOSIIRTOMOOTTORI MK.III","tm.desc":"Tohtorikin katuu joskus kraatteria. Valitse hetki aikajanalta, niin Aikakone tekee kaiken sen jälkeisen tapahtumattomaksi. Vain sinä muistat.","tm.timeline":"Aikajana","tm.pristine":"Koskematon Maa","tm.entry":"#{n} · {where}","tm.target":"Määränpää: {label}","tm.before":"ennen iskua #{n}","tm.engage":"Käynnistä","tm.cancel":"Pysy nykyhetkessä","tm.empty":"Aikajana on tylsän ehjä. Ei mitään peruttavaa.","tm.warp":"AJALLINEN SIIRTYMÄ KÄYNNISSÄ","readout.alt":"kork. {alt} km","menu.open":"Valikko","menu.daylight":"Ikuinen päivä","menu.sound":"Äänet","menu.install":"Asenna sovelluksena","quality.label":"Grafiikka","quality.auto":"Auto","quality.low":"Matala","quality.medium":"Keski","quality.high":"Korkea","log.quality":"Grafiikan laatu: <b>{q}</b>.","menu.export":"Tallenna maailma","menu.exportT":"Lataa tämä maailma tiedostoksi","menu.import":"Avaa maailma","menu.importT":"Korvaa tämä maailma tiedostosta","time.label":"Ajan nopeus (välilyönti = tauko)","time.pause":"Tauko","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 vrk","speed.3s":"1 kk","speed.0t":"1 pelisekunti sekunnissa (reaaliaika)","speed.1t":"1 pelitunti sekunnissa","speed.2t":"1 pelivuorokausi sekunnissa","speed.3t":"1 pelikuukausi sekunnissa","speed.0":"reaaliajassa","speed.1":"tunnin sekunnissa","speed.2":"vuorokauden sekunnissa","speed.3":"kuukauden sekunnissa","time.clock":"T+{t}","log.speed":"Aika kulkee <b>{n}</b>.","log.paused":"Aika <b>pysäytetty</b>. Liekitkin pidättävät henkeään.","log.tsunami":"Tsunami iskee: <b>{city}</b> — {runup} m aalto, <b>{n}</b> hukkunutta","log.ice":"Jääkuu hajoaa: {where} — <b>{vol}</b> sulamisvettä, merenpinta kohti <b>{sea}</b>","log.boil":"Lämpökeihäs keittää: {where} — <b>{vol}</b> merta höyrystyy, merenpinta kohti <b>{sea}</b>","log.boilLand":"Lämpökeihäs tarvitsee avovettä, tohtori.","log.flooded":"Veden alle: <b>{city}</b> — <b>{n}</b> hukkunutta","log.steam":"Höyrykasvihuone: <b>{pct} %</b> ihmiskunnasta kypsyy","log.plague":"☣ <b>{name}</b> vapautettu: <b>{city}</b> — potilas nolla kävelee lentokentälle","log.plagueNobody":"Täällä ei ole ketään tartutettavaa, tohtori. Tähtää kaupunkiin.","log.plagueSpread":"☣ Taudinpurkaus: <b>{city}</b> — tartunta tuli kaupungista {from}","log.plagueCity":"☣ <b>{city}</b> on romahtanut — sairaalat eivät enää toimi","log.plagueEnd":"☣ Rutto on hiipunut. Kuolleita <b>{n}</b>.","log.plagueHint":"☣ Rutto etenee pelipäivissä – kokeile valikosta 1 vrk tai 1 kk sekunnissa"},by={en:Id,fi:My},Ud="drchaos.lang",Nd=new Set;function Sy(){try{const n=localStorage.getItem(Ud);if(n==="en"||n==="fi")return n}catch{}return typeof navigator<"u"&&navigator.language?.toLowerCase().startsWith("fi")?"fi":"en"}let es=Sy();function In(){return es}function wy(n){if(n!==es){es=n;try{localStorage.setItem(Ud,n)}catch{}typeof document<"u"&&(document.documentElement.lang=n,Hd()),Nd.forEach(t=>t(n))}}function Fd(n){Nd.add(n)}function Z(n,t){const e=by[es][n]??Id[n]??n;return t?Od(e,t):e}function Od(n,t){return n.replace(/\{(\w+)\}/g,(e,i)=>i in t?String(t[i]):e)}const Bd=()=>es==="fi"?"fi-FI":"en-US";function Le(n){return Math.round(n).toLocaleString(Bd())}function ye(n,t=1){return n.toLocaleString(Bd(),{minimumFractionDigits:t,maximumFractionDigits:t})}function Ui(n){const t=Math.abs(n);return t>=1e9?Z("num.billion",{n:ye(n/1e9,t>=1e10?0:1)}):t>=1e6?Z("num.million",{n:ye(n/1e6,t>=1e7?0:1)}):t>=1e4?Le(Math.round(n/1e3)*1e3):Le(n)}function zd(n,t){const e=n>=0?Z("geo.N"):Z("geo.S"),i=t>=0?Z("geo.E"):Z("geo.W");return`${ye(Math.abs(n),3)}°${e} ${ye(Math.abs(t),3)}°${i}`}function Hd(n=document){n.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=Z(t.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(t=>{t.innerHTML=Z(t.dataset.i18nHtml)}),n.querySelectorAll("[data-i18n-title]").forEach(t=>{t.title=Z(t.dataset.i18nTitle),t.setAttribute("aria-label",t.title)}),n.querySelectorAll("[data-i18n-placeholder]").forEach(t=>{t.placeholder=Z(t.dataset.i18nPlaceholder)})}typeof document<"u"&&(document.documentElement.lang=es);function Ey(n){if(n<=1)return 0;let t=.9;for(let e=0;e<60;e++)t=1-Math.exp(-n*t);return t}const Ty=n=>Ey(n.r0)*n.ifr,Ay=300,Ry=12;class Cy{constructor(t){this.pop=t;const e=t.cities.reduce((a,s)=>a+s.pop0,0);this.nodes=t.cities.map(a=>({city:a,ruralShare:a.pop0/e}));const i=this.nodes.length;this.s=new Float64Array(i).fill(1),this.e=new Float64Array(i),this.i=new Float64Array(i),this.r=new Float64Array(i),this.dead=new Float64Array(i),this.firstAt=new Float64Array(i).fill(-1),this.wave0=new Float64Array(i),this.W=new Float32Array(i*i);for(let a=0;a<i;a++){let s=0;for(let r=0;r<i;r++){if(r===a)continue;const o=this.nodes[a].city,l=this.nodes[r].city,c=Math.acos(Math.max(-1,Math.min(1,o.dir.dot(l.dir))))*At,u=Math.sqrt(o.pop0/1e6*(l.pop0/1e6))/Math.pow(c+300,.8),h=c<1e3?.05*(1-c/1e3)*Math.sqrt(l.pop0/1e6):0,d=u+h;this.W[a*i+r]=d,s+=d}for(let r=0;r<i;r++)this.W[a*i+r]/=s||1}}nodes;strain=null;s;e;i;r;dead;firstAt;totalDead=0;W;overwhelmed=new Set;wave0;clock=0;onSpread=()=>{};onOverwhelmed=()=>{};onBurnout=()=>{};get active(){return this.strain!==null&&this.infectedPersons()>=1}N(t){return this.nodes[t].city.alive+this.pop.ruralAlive*this.nodes[t].ruralShare}infectedPersons(){let t=0;for(let e=0;e<this.nodes.length;e++)t+=(this.e[e]+this.i[e])*this.N(e);return t}citiesReached(){let t=0;for(const e of this.firstAt)e>=0&&t++;return t}levels(t){return{sick:this.e[t]+this.i[t],dead:this.dead[t]/Math.max(1,this.dead[t]+this.N(t))}}nearest(t,e=1500){let i=-1,a=1/0;return this.nodes.forEach((s,r)=>{const o=s.city.dir,l=Math.acos(Math.max(-1,Math.min(1,o.x*t.x+o.y*t.y+o.z*t.z)))*At;l<a&&s.city.alive>1e3&&(a=l,i=r)}),a<=e?i:-1}release(t,e,i){this.active||this.newWave(),this.strain={...t};const a=this.N(e),s=Math.min(this.s[e],Ry/Math.max(a,1));this.s[e]-=s,this.e[e]+=s,this.firstAt[e]<0&&(this.firstAt[e]=i,this.onSpread(this.nodes[e].city,null))}update(t,e){if(!this.strain||t<=0)return 0;this.clock+=t;let i=0;const a=Math.min(1800,Math.max(Ay,t/24));for(;this.clock>=a;)this.clock-=a,i+=this.step(a,e);return this.infectedPersons()<1&&(this.strain=null,this.onBurnout()),i}step(t,e){const i=this.strain,a=this.nodes.length,s=t/3600,r=1/i.infectH,o=1/i.incubH,l=i.r0*r,c=.004+.06*i.travel,u=new Float64Array(a);for(let d=0;d<a;d++)u[d]=this.N(d);let h=0;for(let d=0;d<a;d++){if(u[d]<1)continue;let p=0,g=-1,v=0;const m=d*a;for(let k=0;k<a;k++){const N=this.W[m+k]*this.i[k];N>0&&(p+=N,N>v&&(v=N,g=k))}const f=this.dead[d]-this.wave0[d],M=f/Math.max(1,u[d]+f),_=1-.5*ky(.002,.03,M),x=l*_*((1-c)*this.i[d]+c*p);let R=Math.min(this.s[d],x*this.s[d]*s);const w=this.firstAt[d]>=0;if(!w){const k=R*u[d];k<1&&(Math.random()<k?R=Math.min(this.s[d],1/u[d]):R=0),R>0&&(this.firstAt[d]=e,this.onSpread(this.nodes[d].city,g>=0?this.nodes[g].city:null))}const T=this.e[d]*Math.min(1,o*s),C=this.i[d]*Math.min(1,r*s),S=C*i.ifr;this.s[d]-=R,this.e[d]+=R-T,this.i[d]+=T-C,this.r[d]+=C-S;const y=S*u[d];if(y>0){const k=this.nodes[d].city,N=k.alive/u[d];k.alive=Math.max(0,k.alive-y*N),this.pop.ruralAlive=Math.max(0,this.pop.ruralAlive-y*(1-N)),this.dead[d]+=y,this.totalDead+=y,h+=y;const F=1/Math.max(1e-9,1-S);this.s[d]*=F,this.e[d]*=F,this.i[d]*=F,this.r[d]*=F,!this.overwhelmed.has(d)&&this.dead[d]-this.wave0[d]>.1*(k.pop0+this.pop.ruralAlive*this.nodes[d].ruralShare)&&(this.overwhelmed.add(d),this.onOverwhelmed(k))}this.e[d]+this.i[d]<.25/u[d]&&w&&(this.r[d]+=this.e[d]+this.i[d],this.e[d]=this.i[d]=0)}return h}newWave(){for(let t=0;t<this.nodes.length;t++)this.s[t]=1,this.e[t]=0,this.i[t]=0,this.r[t]=0;this.firstAt.fill(-1),this.wave0.set(this.dead),this.overwhelmed.clear(),this.clock=0}reset(){this.strain=null,this.s.fill(1),this.e.fill(0),this.i.fill(0),this.r.fill(0),this.dead.fill(0),this.wave0.fill(0),this.firstAt.fill(-1),this.totalDead=0,this.overwhelmed.clear(),this.clock=0}serialize(){const t=e=>Array.from(e,i=>+i.toPrecision(7));return{st:this.strain,s:t(this.s),e:t(this.e),i:t(this.i),r:t(this.r),d:t(this.dead),f:Array.from(this.firstAt),t:this.totalDead,o:[...this.overwhelmed],w:t(this.wave0)}}restore(t){this.reset(),t&&(this.strain=t.st,this.s.set(t.s),this.e.set(t.e),this.i.set(t.i),this.r.set(t.r),this.dead.set(t.d),this.firstAt.set(t.f),this.totalDead=t.t,this.overwhelmed=new Set(t.o),t.w&&this.wave0.set(t.w))}}function ky(n,t,e){const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)}const Py={stony:3e3,iron:7800,comet:1e3,ice:917},Ly={stony:60,iron:15,comet:130,ice:120},Vd=4184e12,Ss=19900;function gh(n){const t=Py[n.composition],e=n.diameterM,i=n.velocityKms*1e3,a=t*(4/3)*Math.PI*(e/2)**3,s=.5*a*i*i,r=s/Vd,o=r*1e3,l=e<Ly[n.composition],c=n.composition==="iron"?.4:n.composition==="stony"?1:1.4,u=l?Math.min(60,50*Math.exp(-e/35)*c+2):0,h=Math.cbrt(o),d=S=>Math.sqrt(Math.max(0,S*S-u*u));let p=d(.65*h*(l?1.2:1)),g=d(3.2*h),v=d(.7*Math.pow(o,.41));const m=Math.max(.002*Math.cbrt(s)/1e3,.01),f=Math.log10(Math.max(r,1e-9)),M=sl((f-6)/3);v=v+(Ss-v)*Math.pow(M,1.3);const _=sl((f-8)/3);p=p+(Ss*.6-p)*_,g=Math.max(g,p*1.5);let x=0,R=0;if(!l){const k=Math.sin(Math.max(5,n.angleDeg)*Math.PI/180),F=1.161*Math.cbrt(t/2500)*Math.pow(e,.78)*Math.pow(i,.44)*Math.pow(9.81,-.22)*Math.cbrt(k)/1e3;R=F;const H=3.2;x=(F*1.25<H?F*1.25:1.17*Math.pow(F,1.13)/Math.pow(H,.13))/2}p=Math.min(p,Ss),v=Math.min(Math.max(v,x*1.5),Ss),g=Math.min(Math.max(g,p*1.2,v),Ss),p=Math.max(p,x*1.3);const w=.67*Math.log10(Math.max(s,1))-5.87,T=Math.min(900,90+60*Math.log10(1+r)),C=Math.min(.995,Math.pow(sl((f-4)/4.2),2));return{massKg:a,energyJ:s,energyMt:r,airburst:l,burstAltKm:u,craterR:x,transientKm:R,blastR:p,thermalR:v,lightR:g,fireballR:m,magnitude:w,fireLife:T,globalKill:C}}function sl(n){return Math.max(0,Math.min(1,n))}function Dy(n,t){if(!t||n.airburst||n.transientKm<=0)return{K:0,cap:0,reach:0};const e=n.transientKm*Math.cbrt(2500/1e3),i=Math.min(e/3,4)*1e3,a=e/2,s=i/2*a,r=i/2,o=Math.min(2e4,2.2*s/.5);return{K:s,cap:r,reach:o}}const vh=[5e-4,.015,.5,12,50,200,3e3,1e5,1e8,1e10,1/0];function Iy(n){for(let t=0;t<vh.length;t++){const e=vh[t];if(n<=e*1.5){const i=Z(`cmp.${t}`),a=n/e;return a>.67||!isFinite(e)?Z("cmp.approx",{x:i}):Z("cmp.pct",{pct:ye(a*100,a<.1?1:0),x:i})}}return""}function Uy(n){return n.globalKill>.2?5:n.blastR>60||n.globalKill>.01?4:n.blastR>4?3:n.blastR>.5||n.lightR>5?2:1}function js(n){return n<.001?`${ye(n*1e6,1)} t TNT`:n<1?`${ye(n*1e3,1)} kt TNT`:n<1e3?`${ye(n,1)} Mt TNT`:n<1e6?`${ye(n/1e3,1)} Gt TNT`:n<1e9?`${ye(n/1e6,n<1e7?1:0)} Tt TNT`:`${ye(n/1e9,1)} Pt TNT`}function Ua(n){return n<=0?"—":n<1?`${Le(n*1e3)} m`:n<100?`${ye(n,1)} km`:`${Le(n)} km`}function Gr(n){if(n<1e3)return`${Le(n)} m`;const t=n/1e3;return`${ye(t,Number.isInteger(+t.toFixed(1))?0:1)} km`}const ws={diameterM:1,composition:"comet",velocityKms:0,angleDeg:90},hc=[{id:"spark",kind:"rock",spec:{diameterM:8,composition:"stony",velocityKms:18,angleDeg:45}},{id:"window",kind:"rock",spec:{diameterM:20,composition:"stony",velocityKms:19,angleDeg:20}},{id:"forest",kind:"rock",spec:{diameterM:55,composition:"stony",velocityKms:15,angleDeg:40}},{id:"iron",kind:"rock",spec:{diameterM:50,composition:"iron",velocityKms:13,angleDeg:60}},{id:"city",kind:"rock",spec:{diameterM:150,composition:"stony",velocityKms:20,angleDeg:45}},{id:"region",kind:"rock",spec:{diameterM:450,composition:"stony",velocityKms:20,angleDeg:45}},{id:"country",kind:"rock",spec:{diameterM:1500,composition:"stony",velocityKms:20,angleDeg:45}},{id:"dino",kind:"rock",spec:{diameterM:1e4,composition:"stony",velocityKms:20,angleDeg:60}},{id:"wrecker",kind:"rock",spec:{diameterM:1e5,composition:"stony",velocityKms:25,angleDeg:70}},{id:"glacier",kind:"ice",spec:{diameterM:5e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"berg",kind:"ice",spec:{diameterM:15e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"europa",kind:"ice",spec:{diameterM:4e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"core",kind:"ice",spec:{diameterM:9e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"deluge",kind:"ice",spec:{diameterM:18e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"kettle",kind:"boil",spec:{diameterM:6e4,composition:"ice",velocityKms:0,angleDeg:90},depthM:100},{id:"cauldron",kind:"boil",spec:{diameterM:6e5,composition:"ice",velocityKms:0,angleDeg:90},depthM:500},{id:"seaboil",kind:"boil",spec:{diameterM:2e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:3e3},{id:"oceanboil",kind:"boil",spec:{diameterM:6e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:4e3},{id:"planetboil",kind:"boil",spec:{diameterM:2e7,composition:"ice",velocityKms:0,angleDeg:90},depthM:11e3},{id:"sniffles",kind:"plague",spec:ws,strain:{r0:2.5,ifr:.001,travel:.35,incubH:12,infectH:36}},{id:"redcough",kind:"plague",spec:ws,strain:{r0:4,ifr:.02,travel:.5,incubH:10,infectH:30}},{id:"greyfever",kind:"plague",spec:ws,strain:{r0:6,ifr:.15,travel:.6,incubH:8,infectH:24}},{id:"nightbloom",kind:"plague",spec:ws,strain:{r0:9,ifr:.45,travel:.8,incubH:6,infectH:20}},{id:"omega",kind:"plague",spec:ws,strain:{r0:14,ifr:.9,travel:1,incubH:4,infectH:16}}],Es=n=>hc.filter(t=>t.kind===n);function Ny(n){return{diameterM:Math.round(Math.min(400,Math.max(60,n*.002))),composition:"ice",velocityKms:12,angleDeg:30}}function Ls(n){const t=n/1e3;return{r:Math.min(2600,Math.max(90,t*2.4)),life:86400*(1.5+2*Math.log10(Math.max(1,t/10)))}}const Fy=1335e6,Oy=1e12*(226e4+4186*85);function xh(n,t,e=0,i){if(n==="plague")return{kind:n,waterKm3:0,massKg:0,energyJ:0,energyMt:0,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:0,lightR:0,fireballR:0,magnitude:0,fireLife:0,globalKill:0,toll:i?Ty(i):0};if(n==="ice")return{...gh(Ny(t.diameterM)),kind:n,waterKm3:Math.PI/6*(t.diameterM/1e3)**3*.917};if(n==="boil"){const a=t.diameterM/2e3,s=Math.min(Fy,Math.PI*a*a*(e/1e3)*(a>500?.7:1)),r=s*Oy,o=Math.min(.995,Math.pow(s/2e8,.8));return{kind:n,waterKm3:-s,massKg:s*1e12,energyJ:r,energyMt:r/Vd,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:a,lightR:a*1.3,fireballR:0,magnitude:0,fireLife:3600*(2+Math.log10(1+s)*.6),globalKill:o}}return{...gh(t),kind:n,waterKm3:0}}function By(n,t){if(n.kind==="rock")return Uy(n);if(n.kind==="plague"){const a=n.toll??0;return a<1e-4?1:a<.01?2:a<.1?3:a<.5?4:5}const e=Math.abs(t),i=e<.5?1:e<5?2:e<50?3:e<500?4:5;return Math.max(i,n.globalKill>.2?5:n.globalKill>.01?4:1)}const rl=n=>Z(`preset.${n}.name`),yh=n=>Z(`preset.${n}.blurb`),ie=720,Ze=360,ai=180/Ze,Ds=Math.PI/180,ol=Math.PI*At/180,io=6e4,zy=.015,jn=4,ne=1440,xi=720,Hy=[[41.1,29.05,-35],[40.95,28.9,-35],[40.25,26.45,-60],[40,26.2,-60],[35.95,-5.6,-280],[35.95,-5.85,-280],[55.9,12.7,-8],[55.3,10.9,-18],[54.9,10.4,-18],[12.6,43.4,-137],[12.75,43.3,-137],[45.3,36.6,-5],[1.3,103.8,-25]];class Fc{elev=new Float32Array(ie*Ze);pop=new Float32Array(ie*Ze);hypsoH=new Float32Array(0);hypsoP=new Float32Array(0);subStart=new Int32Array(ie*Ze+1);subElev=new Float32Array(0);subPop=new Float32Array(0);tsuTex;basinE=new Float32Array(ne*xi);basinTex;basinData=new Uint8Array(ne*xi);basinLevel=NaN;tsuData=new Uint16Array(ie*Ze*jn*2);slotIds=new Int32Array(jn).fill(-1);nextSlot=0;slotT=new Array(jn).fill(null);slotX=new Array(jn).fill(null);constructor(){const t=Br.toHalfFloat(io);for(let e=0;e<this.tsuData.length;e+=2)this.tsuData[e]=t;this.tsuTex=new Bi(this.tsuData,ie,Ze*jn,zs,Ei),this.tsuTex.magFilter=this.tsuTex.minFilter=Ie,this.tsuTex.wrapS=ua,this.tsuTex.needsUpdate=!0,this.basinData.fill(255),this.basinTex=new Bi(this.basinData,ne,xi,Ys,Ti),this.basinTex.magFilter=this.basinTex.minFilter=Ie,this.basinTex.wrapS=ua,this.basinTex.needsUpdate=!0}static async build(t,e){const i=new Fc,a=3,s=1<<a,r=new Array(s*s).fill(null);await Promise.all(Array.from({length:s*s},(v,m)=>t.load(a,m%s,Math.floor(m/s)).then(f=>{r[m]=f}).catch(()=>{})));const o=(v,m)=>{const f=Math.max(-85,Math.min(85,v))*Ds,M=(m+180)/360*s,_=(1-Math.log(Math.tan(f)+1/Math.cos(f))/Math.PI)/2*s,x=Math.min(s-1,Math.max(0,Math.floor(M))),R=Math.min(s-1,Math.max(0,Math.floor(_))),w=r[R*s+x];if(!w)return 0;const T=Math.round(Math.sqrt(w.length)),C=Math.min(T-1,Math.floor((M-x)*T)),S=Math.min(T-1,Math.floor((_-R)*T));return w[S*T+C]};for(let v=0;v<Ze;v++){const m=90-(v+.5)*ai;for(let f=0;f<ie;f++){const M=-180+(f+.5)*ai;i.elev[v*ie+f]=o(m,M)}}const l=180/xi;for(let v=0;v<xi;v++)for(let m=0;m<ne;m++){let f=1/0;for(let M=0;M<3;M++)for(let _=0;_<3;_++){const x=o(90-(v+(M+.5)/3)*l,-180+(m+(_+.5)/3)*l);x<f&&(f=x)}i.basinE[v*ne+m]=f}for(const[v,m,f]of Hy){const M=Math.floor((90-v)/l),_=Math.floor((m+180)/l);for(let x=-1;x<=1;x++)for(let R=-1;R<=1;R++){const w=(M+x)*ne+(_+R+ne)%ne;i.basinE[w]=Math.min(i.basinE[w],f)}}const c=De/ie,u=[],h=[];let d=0;for(let v=0;v<Ze;v++)for(let m=0;m<ie;m++){const f=v*ie+m;i.subStart[f]=u.length;for(let M=v*c;M<(v+1)*c;M++){const _=90-(M+.5)*180/sn;for(let x=m*c;x<(m+1)*c;x++){const R=e.peopleIn(M,x);if(R<=0)continue;const w=-180+(x+.5)*360/De;u.push(Math.max(.5,o(_,w))),h.push(R),i.pop[f]+=R,d+=R}}}i.subStart[ie*Ze]=u.length,i.subElev=Float32Array.from(u),i.subPop=Float32Array.from(h);const p=Array.from(u.keys()).sort((v,m)=>u[v]-u[m]);i.hypsoH=Float32Array.from(p,v=>u[v]);let g=0;return i.hypsoP=Float32Array.from(p,v=>(g+=h[v])/Math.max(1,d)),i}peopleBelow(t,e){let i=0;for(let a=this.subStart[t];a<this.subStart[t+1];a++)this.subElev[a]<e&&(i+=this.subPop[a]);return i}updateBasins(t){const e=this.basinE,i=this.basinData;i.fill(0);const a=new Int32Array(ne*xi);let s=0,r=0;const o=180/xi;for(const[c,u]of[[0,-150],[-30,-20],[-40,80]]){const h=Math.floor((90-c)/o)*ne+Math.floor((u+180)/o);e[h]<t&&!i[h]&&(i[h]=255,a[r++]=h)}for(;s<r;){const c=a[s++],u=Math.floor(c/ne),h=c-u*ne;for(let d=0;d<4;d++){const p=d===0?u-1:d===1?u+1:u;if(p<0||p>=xi)continue;const g=d===2?(h+ne-1)%ne:d===3?(h+1)%ne:h,v=p*ne+g;i[v]||e[v]>=t||(i[v]=255,a[r++]=v)}}const l=Uint8Array.from(i);for(let c=0;c<ne*xi;c++){if(i[c])continue;const u=Math.floor(c/ne),h=c-u*ne;(u>0&&i[c-ne]||u<xi-1&&i[c+ne]||i[u*ne+(h+1)%ne]||i[u*ne+(h+ne-1)%ne])&&(l[c]=255)}i.set(l),this.basinLevel=t,this.basinTex.needsUpdate=!0}oceanReaches(t,e){if(Number.isNaN(this.basinLevel))return!0;const i=180/xi,a=Math.min(xi-1,Math.max(0,Math.floor((90-t)/i))),s=(Math.floor((e+180)/i)%ne+ne)%ne;return this.basinData[a*ne+s]>0}popBelow(t){const e=this.hypsoH;if(t<=0||!e.length)return 0;let i=0,a=e.length;for(;i<a;){const s=i+a>>1;e[s]<t?i=s+1:a=s}return i===0?0:this.hypsoP[i-1]}travel(t,e,i){const a=ie*Ze,s=this.elev,r=new Float64Array(a).fill(1/0),o=new Float32Array(a),l=new Uint8Array(a);for(let v=0;v<a;v++)l[v]=s[v]<i-1?1:0;const c=v=>l[v]?Math.sqrt(9.81*Math.max(30,i-s[v]))/1e3:zy,u=new Vy(a),h=Math.floor((90-t)/ai),d=Math.floor((e+180)/ai);for(let v=-3;v<=3;v++)for(let m=-3;m<=3;m++){const f=h+v;if(f<0||f>=Ze)continue;const M=((d+m)%ie+ie)%ie,_=f*ie+M,x=Gd(t,e,90-(f+.5)*ai,-180+(M+.5)*ai);if(x>120||!l[_])continue;const R=x/.2;R<r[_]&&(r[_]=R,u.push(_,R))}const p=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(;u.size;){const v=u.pop();if(u.last>r[v])continue;const m=r[v],f=Math.floor(v/ie),M=v%ie,_=90-(f+.5)*ai,x=Math.max(.02,Math.cos(_*Ds)),R=c(v);for(const[w,T]of p){const C=f+T;if(C<0||C>=Ze)continue;const S=(M+w+ie)%ie,y=C*ie+S;if(!l[v]&&l[y])continue;const k=w*ai*ol*x,N=T*ai*ol,F=Math.hypot(k,N),H=m+F/(.5*(R+c(y)));H<r[y]&&(r[y]=H,o[y]=l[y]?0:o[v]+F,u.push(y,H))}}const g=new Float32Array(a);for(let v=0;v<a;v++)g[v]=Math.min(io,r[v]/60);return{T:g,x:o}}addTsunami(t,e,i,a){const{T:s,x:r}=this.travel(e,i,a),o=this.nextSlot;this.nextSlot=(o+1)%jn,this.slotIds[o]=t,this.slotT[o]=s,this.slotX[o]=r;const l=o*ie*Ze*2;for(let c=0;c<ie*Ze;c++)this.tsuData[l+c*2]=Br.toHalfFloat(s[c]),this.tsuData[l+c*2+1]=Br.toHalfFloat(Math.min(6e4,r[c]));return this.tsuTex.needsUpdate=!0,{T:s,x:r}}prune(t){for(let e=0;e<jn;e++)this.slotIds[e]>=0&&!t(this.slotIds[e])&&(this.slotIds[e]=-1,this.slotT[e]=this.slotX[e]=null)}at(t,e,i,a){const s=Math.min(Ze-1,Math.max(0,Math.floor((90-i)/ai))),r=(Math.floor((a+180)/ai)%ie+ie)%ie;return{t:t[s*ie+r],x:e[s*ie+r]}}cellLat(t){return 90-(Math.floor(t/ie)+.5)*ai}cellLon(t){return-180+(t%ie+.5)*ai}cellKm(t){return ai*ol}}function _h(n,t){return n*Math.exp(-t/Math.max(.5,n*.15))}function Mh(n,t){const e=t*60*.2;return e<=0?1:Math.min(1,(n/e)**2)}function Gd(n,t,e,i){const a=n*Ds,s=e*Ds,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-t)*Ds/2)**2;return 2*At*Math.asin(Math.min(1,Math.sqrt(r)))}class Vy{k;v;size=0;last=0;constructor(t){this.k=new Int32Array(t*4),this.v=new Float64Array(t*4)}push(t,e){if(this.size>=this.k.length){const a=new Int32Array(this.k.length*2);a.set(this.k),this.k=a;const s=new Float64Array(this.v.length*2);s.set(this.v),this.v=s}let i=this.size++;for(;i>0;){const a=i-1>>1;if(this.v[a]<=e)break;this.k[i]=this.k[a],this.v[i]=this.v[a],i=a}this.k[i]=t,this.v[i]=e}pop(){const t=this.k[0];this.last=this.v[0];const e=this.k[--this.size],i=this.v[this.size];let a=0;for(;;){let s=2*a+1;if(s>=this.size||(s+1<this.size&&this.v[s+1]<this.v[s]&&s++,this.v[s]>=i))break;this.k[a]=this.k[s],this.v[a]=this.v[s],a=s}return this.k[a]=e,this.v[a]=i,t}}const Gy=.2,bh=2.2,Sh=.55,wh=80;class Wy{constructor(t,e){this.pop=t,this.onHit=e}pending=[];rural=[];seaLevel=()=>0;field=null;async onImpact(t){if(t.tsuK<=0)return;const e=this.seaLevel(),i=this.field?this.field.addTsunami(t.id,t.lat,t.lon,e):null,a=ei(t.lat,t.lon,1),s=[];let r=0;for(const o of this.pop.cities){const l=Math.acos(Math.max(-1,Math.min(1,a.dot(o.dir))))*At;if(l>t.tsuReach||l<t.blastR*.5)continue;let c=bh*Math.min(t.tsuK/Math.max(l,.5),t.tsuCap),u=t.t0+l/Gy;if(i&&this.field){const h=this.field.at(i.T,i.x,o.lat,o.lon);if(h.t>=io)continue;c=_h(c*Mh(l,h.t),Math.max(0,h.x-wh)),u=t.t0+h.t*60}c<1||s.push(this.exposure(o,c).then(h=>{if(h<=0)return;const d=Math.min(.95,h*Sh);r+=o.alive*d,this.pending.push({impactId:t.id,city:o,at:u,frac:d,runup:c})}).catch(()=>{}))}await Promise.all(s),i&&this.field&&this.ruralDeaths(t,i.T,i.x,e,r)}ruralDeaths(t,e,i,a,s){const r=this.field,o=this.pop.ruralShare(),l=new Map;let c=0;for(let h=0;h<e.length;h++){if(r.pop[h]<=0||e[h]>=io)continue;const p=r.cellLat(h),g=r.cellLon(h),v=Gd(t.lat,t.lon,p,g);if(v>t.tsuReach)continue;const m=bh*Math.min(t.tsuK/Math.max(v,.5),t.tsuCap)*Mh(v,e[h]);if(m<1)continue;const f=_h(m,Math.max(0,i[h]-wh));if(f<.5)continue;const M=r.peopleBelow(h,a+f)-(a>0?r.peopleBelow(h,a):0);if(M<=0)continue;const _=M*o*Sh,x=Math.round(e[h]/10);l.set(x,(l.get(x)??0)+_),c+=_}const u=c>0?Math.max(0,c-s)/c:0;for(const[h,d]of l)d*u>=1&&this.rural.push({impactId:t.id,at:t.t0+h*600,n:d*u})}async exposure(t,e){const i=Math.max(t.radiusKm,4),a=Math.cos(t.lat*Math.PI/180),s=Math.max(6,Math.min(11,Math.floor(Math.log2(40075*a/(2.6*i))))),r=await Cd(t.lat,t.lon,s),o=this.seaLevel(),l=14;let c=0,u=0,h=0;for(let d=0;d<l;d++)for(let p=0;p<l;p++){const g=d/(l-1)*2-1,v=p/(l-1)*2-1,m=Math.hypot(g,v);if(m>1.25)continue;const f=t.lat+v*i*1.25/111.2,M=t.lon+g*i*1.25/(111.2*Math.max(.05,a)),_=kd(r,f,M);if(_<o-3||_===0&&o>=0){h++;continue}m>1||(c++,_<o+e&&u++)}return h===0||c===0?0:u/c}update(t,e){let i=0;if(this.rural.length)for(let a=this.rural.length-1;a>=0;a--){const s=this.rural[a];if(s.at>t)continue;this.rural.splice(a,1);const r=e(s.impactId);if(!r)continue;const o=Math.round(Math.min(this.pop.ruralAlive,s.n));this.pop.ruralAlive-=o,i+=o,r.tsunamiRural=(r.tsunamiRural??0)+o}if(!this.pending.length)return i;for(this.pending.sort((a,s)=>a.at-s.at);this.pending.length&&this.pending[0].at<=t;){const a=this.pending.shift(),s=e(a.impactId);if(!s)continue;const r=Math.round(a.city.alive*a.frac);a.city.alive-=r,s.tsunamiHits={...s.tsunamiHits??{},[a.city.name]:a.frac},r>0&&this.onHit(a.city,r,a.runup,s)}return i}clear(){this.pending=[],this.rural=[]}}const Wd=51e7,Ky=1335e6,jy=[[-11e3,-7e3,.2],[-7e3,-6e3,1.1],[-6e3,-5e3,16.3],[-5e3,-4e3,23.3],[-4e3,-3e3,13.8],[-3e3,-2e3,4.6],[-2e3,-1e3,3],[-1e3,-200,3],[-200,-100,1.5],[-100,0,4],[0,100,3.5],[100,200,3.5],[200,500,6.5],[500,1e3,7.4],[1e3,2e3,4.5],[2e3,3e3,2.2],[3e3,4e3,1.1],[4e3,5e3,.4],[5e3,6e3,.08],[6e3,9e3,.02]],ja=-11e3,Kd=9e3,za=5;function qy(n){let t=0;for(const[e,i,a]of jy)t+=a*Math.min(1,Math.max(0,(n-e)/(i-e)));return t/100}const qa=(Kd-ja)/za+1,hi=new Float64Array(qa);{const n=(0-ja)/za,t=i=>Wd*qy(i)*(za/1e3);for(let i=n+1;i<qa;i++)hi[i]=hi[i-1]+t(ja+(i-.5)*za);for(let i=n-1;i>=0;i--)hi[i]=hi[i+1]-t(ja+(i+.5)*za);const e=Ky/-hi[0];for(let i=0;i<qa;i++)hi[i]*=e}function Is(n){if(n<=hi[0])return ja;if(n>=hi[qa-1])return Kd+(n-hi[qa-1])/Wd*1e3;let t=0,e=qa-1;for(;e-t>1;){const i=t+e>>1;hi[i]<=n?t=i:e=i}return ja+(t+(n-hi[t])/(hi[e]-hi[t]))*za}const ll=[[0,0],[10,.11],[50,.25],[100,.33],[200,.45],[500,.68],[1e3,.84],[2e3,.95],[3e3,.99],[5e3,1]];function Xy(n){if(n<=0)return 0;for(let t=1;t<ll.length;t++){const[e,i]=ll[t];if(n<=e){const[a,s]=ll[t-1];return s+(i-s)*(n-a)/(e-a)}}return 1}const Yy=2*3600,$y=7;class Zy{targetKm3=0;currentKm3=0;level=0;get targetLevel(){return Is(this.targetKm3)}get settling(){return this.targetKm3!==this.currentKm3}add(t){this.targetKm3+=t}snap(t=this.targetKm3){this.targetKm3=t,this.currentKm3=t,this.level=Is(t)}update(t,e=0){if(t<=0||this.currentKm3===this.targetKm3)return;const i=this.targetKm3-this.currentKm3,a=Math.max(t/Yy,e/$y),s=this.currentKm3+i*(1-Math.exp(-a));this.currentKm3=Math.abs(this.targetKm3-s)<Math.max(1,Math.abs(this.targetKm3)*.005)?this.targetKm3:s,this.level=Is(this.currentKm3)}}function no(n){const t=n>.05?"+":n<-.05?"−":"±",e=Math.abs(n);return`${t}${e>=10?Le(e):ye(e,1)} °C`}function Di(n){const t=n>.005?"+":n<-.005?"−":"±",e=Math.abs(n),i=e>=1e3?`${ye(e/1e3,1)} km`:e>=10?`${Le(e)} m`:e>=.1?`${ye(e,1)} m`:`${Le(e*100)} cm`;return`${t}${i}`}const Eh=.5,Ts=.5;class Us{constructor(t,e){this.pop=t,this.onFlooded=e}samples=new Map;coastal=new Set;loading=!1;applied=new Map;ruralLevel=0;underwater=new Set;field=null;load(){if(!this.loading){this.loading=!0;for(const t of this.pop.cities)this.sampleCity(t).then(e=>{e.length&&this.samples.set(t.name,e)}).catch(()=>{})}}async sampleCity(t){const e=await Cd(t.lat,t.lon,8),i=Math.max(t.radiusKm,3),a=Math.max(.05,Math.cos(t.lat*Math.PI/180)),s=[],r=11;let o=0;for(let l=0;l<r;l++)for(let c=0;c<r;c++){const u=l/(r-1)*2-1,h=c/(r-1)*2-1,d=u*u+h*h;if(d>2.25)continue;const p=kd(e,t.lat+h*i/111.2,t.lon+u*i/(111.2*a));if(p<-3||p===0){o++;continue}d<=1&&s.push(p)}return o>0&&this.coastal.add(t),Float32Array.from(s).sort()}static below(t,e){let i=0,a=t.length;for(;i<a;){const s=i+a>>1;t[s]<e?i=s+1:a=s}return i/t.length}submerged(t,e){if(e<Ts||this.field&&!this.field.oceanReaches(t.lat,t.lon))return 0;const i=this.samples.get(t.name);return i?Us.below(i,e):0}update(t){if(Math.abs(t)>=Ts&&this.load(),t<Ts)return 0;let e=0;for(const i of this.pop.cities){const a=this.samples.get(i.name);if(!a||this.field&&!this.field.oceanReaches(i.lat,i.lon))continue;const s=this.applied.get(i.name)??0;if(t<s+Ts)continue;const r=Us.below(a,s),o=Us.below(a,t);if(this.applied.set(i.name,t),o<=r||i.alive<1)continue;const l=Math.round(i.alive*((o-r)/Math.max(.05,1-r))*Eh);i.alive-=l,e+=l,o>=.5&&!this.underwater.has(i.name)&&(this.underwater.add(i.name),this.onFlooded(i,Math.round(i.pop0-i.alive)))}if(t>=this.ruralLevel+Ts){const i=o=>this.field?this.field.popBelow(o):Xy(o),a=i(this.ruralLevel),s=i(t),r=Math.round(this.pop.ruralAlive*((s-a)/Math.max(.05,1-a))*Eh);this.pop.ruralAlive-=r,e+=r,this.ruralLevel=t}return e}reset(){this.applied.clear(),this.underwater.clear(),this.ruralLevel=0}serialize(){return{r:this.ruralLevel,c:Object.fromEntries(this.applied),u:[...this.underwater]}}restore(t){this.ruralLevel=t.r??0,this.applied=new Map(Object.entries(t.c??{})),this.underwater=new Set(t.u??[])}}const Jy=3*86400,Qy=6,t_=1.5*365*86400,Th=1e5;function e_(n,t){return n>0?Math.pow(n/2e5,.8)*(t?.4:1):0}class i_{inj=[];tau=0;add(t,e){const i=e_(t,e);i>=.005&&this.inj.push({tau:i,age:0,spread:0})}update(t,e){let i=0;for(let a=this.inj.length-1;a>=0;a--){const s=this.inj[a];s.age+=t,s.spread=Math.max(1-Math.exp(-s.age/Jy),Math.min(1,s.spread+e/Qy));const r=s.tau*s.spread*Math.exp(-s.age/t_);if(r<.002&&s.spread>=1){this.inj.splice(a,1);continue}i+=r}this.tau=i}get sunlight(){return Math.exp(-this.tau)}serialize(){return this.inj.map(t=>[t.tau,Math.round(t.age),t.spread])}restore(t){this.inj=Array.isArray(t)?t.map(([e,i,a])=>({tau:e,age:i,spread:a})):[],this.update(0,0)}reset(){this.inj=[],this.tau=0}}const n_=20*86400,a_=3*365*86400,s_=365*86400,cl=295e5,Ah=.917;class r_{dT=0;vapour=0;melted=0;target(t){const e=-22*(1-Math.exp(-t*.8)),i=9*Math.log2(1+this.vapour/3e5);return e+i}addVapour(t){t>0&&(this.vapour+=t)}update(t,e){if(t<=0||(this.dT+=(this.target(e)-this.dT)*(1-Math.exp(-t/n_)),Math.abs(this.dT)<1e-4&&(this.dT=0),this.vapour*=Math.exp(-t/a_),this.vapour<1&&(this.vapour=0),this.dT<=1.5||this.melted>=cl))return 0;const i=3e4*Math.pow(this.dT-1.5,1.6),a=Math.min(cl-this.melted,i*t/s_);return this.melted+=a,a*Ah}get meltWaterKm3(){return this.melted*Ah}get meltShare(){return this.melted/cl}get steamCover(){return 1-Math.exp(-this.vapour/4e6)}serialize(){return{t:+this.dT.toFixed(3),v:Math.round(this.vapour),m:Math.round(this.melted)}}restore(t){const e=t&&typeof t=="object"?t:{};this.dT=e.t??0,this.vapour=e.v??0,this.melted=e.m??0}reset(){this.dT=0,this.vapour=0,this.melted=0}}const jd={low:{dpr:1,bloom:!1,splitPx:560,cloudSteps:.6},medium:{dpr:1.5,bloom:!0,splitPx:460,cloudSteps:.8},high:{dpr:2,bloom:!0,splitPx:380,cloudSteps:1}},Rh=["low","medium","high"],qd="drchaos.quality";function o_(){try{const n=localStorage.getItem(qd);if(n==="auto"||n==="low"||n==="medium"||n==="high")return n}catch{}return"auto"}function l_(n){try{localStorage.setItem(qd,n)}catch{}}function Xd(){const n=navigator,t=n.hardwareConcurrency??4,e=n.deviceMemory??8,i=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,a=Math.min(screen.width,screen.height)<600;return e<=2||t<=2?"low":i||a||e<=4||t<=4?"medium":"high"}function c_(n){const t=Rh.indexOf(n);return t>0?Rh[t-1]:null}class u_{samples=[];t=0;cooldown=10;tick(t){if(this.t+=t,this.cooldown>0)return this.cooldown-=t,this.t=0,this.samples=[],!1;if(document.hidden||(this.samples.push(t),this.t<4))return!1;const e=this.samples.sort((a,s)=>a-s),i=e[Math.floor(e.length/2)];return this.samples=[],this.t=0,i>1/28?(this.cooldown=12,!0):!1}}let As=null;function qs(){if(As)return As;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.15,"rgba(255,240,210,0.85)"),e.addColorStop(.4,"rgba(255,170,80,0.3)"),e.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),As=new lc(n),As.colorSpace=Pe,As}function h_(n,t,e,i){const a=new ae({side:Ye,transparent:!0,blending:He,depthWrite:!1,uniforms:{uSunDir:n,uCamAlt:t,uDayAlways:e,...i},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vN; varying vec3 vWN; varying vec3 vWP;
      void main() {
        vN = normalize(normalMatrix * normal);
        vWN = normalize(normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWP = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uSunDir; uniform float uCamAlt; uniform float uDayAlways;
      uniform float uDust; uniform vec4 uEjecta; uniform float uEjectaK; uniform float uTime; uniform float uSteam;
      varying vec3 vN; varying vec3 vWN; varying vec3 vWP;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 viewDir = normalize(vWP - cameraPosition);
        float x = dot(normalize(vWN), viewDir); // 0 at the shell's silhouette, grows inward
        float rim = pow(smoothstep(0.0, 0.32, x), 2.2) * 1.2 + 0.0 * vN.x;
        float day = uDayAlways > 0.5 ? 1.0 : smoothstep(-0.35, 0.35, dot(vWN, uSunDir));
        vec3 col = mix(vec3(0.02, 0.03, 0.08), vec3(0.3, 0.55, 1.0), day);
        // steam: a pale, milky sky
        col = mix(col, vec3(0.75, 0.78, 0.82) * mix(0.1, 1.0, day), uSteam * 0.7);
        // impact dust: a dim, brown, thicker sky
        float dustV = 1.0 - exp(-uDust * 0.7);
        col = mix(col, vec3(0.30, 0.20, 0.12) * mix(0.15, 1.0, day), dustV) * mix(0.35, 1.0, exp(-uDust * 0.5));
        // ejecta rain: the sky glows red where the debris is falling back
        if (uEjectaK > 0.0) {
          float dE = acos(clamp(dot(normalize(vWN), uEjecta.xyz), -1.0, 1.0)) * 6371.0;
          float sE = uTime - uEjecta.w - dE / 6.0;
          if (sE > 0.0) col += vec3(1.0, 0.3, 0.08) * uEjectaK * (1.0 - exp(-sE / 240.0)) * exp(-sE / 5400.0) * 0.9;
        }
        float fade = smoothstep(80.0, 1200.0, uCamAlt);
        gl_FragColor = vec4(col * rim * 1.4 * fade, 1.0);
        #include <colorspace_fragment>
      }`}),s=new Ae(new Ic(At*1.028,128,64),a);return s.renderOrder=1,s}function d_(n=6e3){const t=new Float32Array(n*3),e=new Float32Array(n*3),i=new P,a=new mt;for(let l=0;l<n;l++){i.randomDirection().multiplyScalar(2e6),t.set([i.x,i.y,i.z],l*3);const c=Math.random();a.setHSL(c<.7?.6:.08,.4*Math.random(),.6+.4*Math.random());const u=Math.pow(Math.random(),3)*1.2+.15;e.set([a.r*u,a.g*u,a.b*u],l*3)}const s=new Ee;s.setAttribute("position",new Jt(t,3)),s.setAttribute("color",new Jt(e,3));const r=new ae({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:1}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 color; varying vec3 vC;
      void main() { vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = 1.0 + 2.0 * max(color.r, color.b);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uOpacity; varying vec3 vC;
      void main() {
        #include <logdepthbuf_fragment>
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(vC, (1.0 - smoothstep(0.3, 0.5, d)) * uOpacity);
        #include <colorspace_fragment>
      }`}),o=new Vs(s,r);return o.frustumCulled=!1,o}function f_(n){return new ae({transparent:!0,depthWrite:!1,blending:He,uniforms:{uAge:{value:0},uScale:{value:1},uPxScale:{value:800},uSun:{value:1},uFade:{value:1},uEmber:{value:new P(2.5,.9,.2)}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float uAge, uScale, uPxScale;
      attribute vec3 aVel; attribute vec4 aParams;
      varying float vLife; varying float vKind; varying float vSeed;
      void main() {
        float t = uAge - aParams.x;
        float life = aParams.y;
        vLife = t / life; vKind = aParams.w; vSeed = fract(aParams.z * 13.7);
        vec3 p;
        float size;
        if (aParams.w < 0.5) {
          // smoke column with mushroom cap: aVel.y is target height fraction, xz spread
          float g = 1.0 - exp(-max(t, 0.0) / (life * 0.18));
          float h = aVel.y * g;
          float spread = 0.12 + 1.1 * pow(aVel.y, 2.5) * g;
          p = vec3(aVel.x * spread, h, aVel.z * spread) * uScale;
          size = aParams.z * uScale * (0.2 + 0.6 * g);
        } else {
          float tt = max(t, 0.0);
          p = aVel * tt * uScale * 0.6;
          p.y -= 0.5 * 0.9 * tt * tt * uScale * 0.3;
          size = aParams.z * uScale * 0.04;
          if (p.y < 0.0) vLife = 2.0;
        }
        if (t < 0.0) vLife = 2.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(size * uPxScale / max(-mv.z, 1e-4), 1.0, 512.0);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uSun, uFade; uniform vec3 uEmber;
      varying float vLife; varying float vKind; varying float vSeed;
      void main() {
        #include <logdepthbuf_fragment>
        if (vLife > 1.0 || vLife < 0.0) discard;
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float soft = 1.0 - smoothstep(0.4, 1.0, d);
        vec4 c;
        if (vKind < 0.5) {
          float heat = exp(-vLife * 14.0);
          vec3 smoke = mix(vec3(0.16, 0.14, 0.13), vec3(0.45, 0.42, 0.4), vSeed) * mix(0.25, 1.0, uSun);
          vec3 col = mix(smoke, vec3(2.0, 0.8, 0.2), heat);
          float a = soft * smoothstep(0.0, 0.05, vLife) * (1.0 - smoothstep(0.35, 1.0, vLife)) * 0.4;
          c = vec4(col, a);
        } else {
          float glow = 1.0 - vLife;
          c = vec4(uEmber * glow, soft * glow);
        }
        c.a *= uFade;
        gl_FragColor = c;
        #include <colorspace_fragment>
      }`})}const Ch=15e5;function p_(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.42,"rgba(255,252,240,1)"),e.addColorStop(.5,"rgba(255,230,190,0.6)"),e.addColorStop(.62,"rgba(255,200,140,0.08)"),e.addColorStop(1,"rgba(255,180,120,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new lc(n);i.colorSpace=Pe;const a=new da(new Un({map:i,color:new mt(4,3.8,3.4),blending:He,depthWrite:!1,transparent:!0,fog:!1})),s=document.createElement("canvas");s.width=s.height=128;const r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,250,0.9)"),o.addColorStop(.12,"rgba(255,250,235,0.45)"),o.addColorStop(.35,"rgba(255,240,215,0.12)"),o.addColorStop(1,"rgba(255,235,210,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);const l=new lc(s);l.colorSpace=Pe;const c=new da(new Un({map:l,color:new mt(1.3,1.2,1.05),blending:He,depthWrite:!1,transparent:!0,fog:!1})),u=new Ii;u.add(c,a),u.renderOrder=-1;const h=Ch*.028,d=new mt;return{group:u,place(p,g,v){u.position.copy(p).addScaledVector(g,Ch);const m=Math.max(.05,v);a.scale.setScalar(h),c.scale.setScalar(h*5*(.6+.4*m)),a.material.opacity=Math.min(1,.15+m),d.setRGB(1.3,1.2*(.6+.4*m),1.05*(.35+.65*m)),c.material.color.copy(d),c.material.opacity=.25+.5*m}}}const m_=new P(0,1,0),Sn=1.3,g_=2.6;function v_(n){return Math.min(20,Math.max(8,4+4*Math.log10(Math.max(1,n))))}class kh{constructor(t,e,i,a="heat"){this.radiusKm=e,this.onImpact=i,this.tint=a,this.up=t.clone().normalize(),this.group.position.copy(t),this.burn=a==="bio"?g_:v_(e),this.mat=new ae({transparent:!0,depthWrite:!1,blending:He,uniforms:{uA:{value:0},uBio:{value:a==="bio"?1:0},uT:{value:0},uSeed:{value:this.seed}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uA, uBio, uT, uSeed; varying vec2 vUv;
        float h1(float x) { return fract(sin(x * 91.17 + uSeed) * 43758.5453); }
        float n1(float x) { float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.0), f * f * (3.0 - 2.0 * f)); }
        void main() {
          #include <logdepthbuf_fragment>
          float across = abs(vUv.x - 0.5) * 2.0;           // cylinder wraps u around
          float edge = 1.0 - smoothstep(0.0, 1.0, abs(across - 0.5) * 2.0);
          float fade = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.6, 1.0, vUv.y));
          // energy pulses racing down the beam, and a crawling shimmer along it
          float pulses = 0.75 + 0.5 * pow(0.5 + 0.5 * sin(vUv.y * 90.0 + uT * 38.0), 6.0);
          float crawl = 0.8 + 0.4 * n1(vUv.y * 40.0 - uT * 25.0 + vUv.x * 6.0);
          vec3 c = mix(vec3(3.0, 0.9, 0.25), vec3(3.0, 2.6, 2.0), edge);
          c = mix(c, mix(vec3(0.6, 2.6, 0.4), vec3(1.8, 3.0, 1.6), edge), uBio);
          float k = edge * fade * uA * mix(pulses * crawl, 1.0, uBio);
          gl_FragColor = vec4(c * k, k);
          #include <colorspace_fragment>
        }`});const s=new Gs(1,1,1,24,1,!0);s.translate(0,.5,0);const r=new Oi().setFromUnitVectors(m_,this.up);if(this.core=new Ae(s,this.mat),this.core.quaternion.copy(r),this.group.add(this.core),this.glow=new da(new Un({map:qs(),color:a==="bio"?new mt(.8,2.6,.6):new mt(3,1.6,.7),blending:He,depthWrite:!1,transparent:!0})),this.group.add(this.glow),this.flare=new da(new Un({map:qs(),color:new mt(4,3,2),blending:He,depthWrite:!1,transparent:!0})),this.flare.visible=!1,this.group.add(this.flare),a==="heat"){this.steamMat=new ae({transparent:!0,depthWrite:!1,blending:ra,uniforms:{uA:{value:0},uT:{value:0},uSeed:{value:this.seed}},vertexShader:`
          #include <common>
          #include <logdepthbuf_pars_vertex>
          varying vec2 vUv; varying vec3 vN; varying vec3 vV;
          void main() { vUv = uv; vN = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; gl_Position = projectionMatrix * mv;
            #include <logdepthbuf_vertex>
          }`,fragmentShader:`
          #include <common>
          #include <logdepthbuf_pars_fragment>
          uniform float uA, uT, uSeed; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
          float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7)) + uSeed) * 43758.5453); }
          float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
          void main() {
            #include <logdepthbuf_fragment>
            vec2 p = vec2(vUv.x * 9.0, vUv.y * 4.0 - uT * 0.35);
            float n = n2(p) * 0.55 + n2(p * 2.1 + 4.0) * 0.28 + n2(p * 4.3 + 9.0) * 0.12 + n2(p * 8.7 + 2.0) * 0.05;
            float side = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 0.6); // soft at the silhouette
            float a = smoothstep(0.25, 0.85, n + 0.25 * (1.0 - vUv.y)) * (1.0 - smoothstep(0.3, 1.0, vUv.y)) * side * uA;
            // lit orange-pink from the beam inside, low down
            vec3 c = mix(vec3(0.86, 0.88, 0.9), vec3(1.0, 0.62, 0.42), (1.0 - vUv.y) * 0.6) * (0.75 + 0.35 * n);
            gl_FragColor = vec4(c, a * 0.75);
            #include <colorspace_fragment>
          }`});const o=new Gs(.45,1,1,32,1,!0);o.translate(0,.5,0),this.steam=new Ae(o,this.steamMat),this.steam.quaternion.copy(r),this.steam.visible=!1,this.group.add(this.steam)}}group=new Ii;duration=Sn;done=!1;t=0;mat;core;glow;flare;steam=null;steamMat=null;up;burn;seed=Math.random()*100;get progress(){return this.done?1:Math.min(1,this.t/Sn)}update(t,e,i){this.t+=t;const a=this.t,s=i.position.distanceTo(this.group.position),r=Math.max(Math.min(this.radiusKm*.04,60),s*(this.tint==="bio"?.0022:.004)),o=a-Sn;let l,c=r;if(a<Sn)l=.25+.5*(a/Sn)+.15*Math.sin(a*40),c=r*(.3+.7*a/Sn);else if(this.tint==="bio")l=Math.max(0,1-o/this.burn);else{const d=this.burn-o;l=(.9+.1*Math.sin(a*53)*Math.sin(a*17.3)+.06*Math.sin(a*3.1))*(d>.5?1:Math.max(0,d/.5)),c=r*(1+.12*Math.sin(a*2.3)+.05*Math.sin(a*31))*(d>.8?1:Math.max(.05,d/.8))}this.mat.uniforms.uA.value=l,this.mat.uniforms.uT.value=a;const u=Math.max(3e3,s*2);if(this.core.scale.set(c,u,c),this.glow.scale.setScalar(c*(6+3*Math.sin(a*25))*Math.min(1,l*1.5)),this.glow.position.copy(this.up).multiplyScalar(c*.5),this.tint==="heat"&&o>0){const d=this.burn-o,p=Math.min(1,o/2),g=d<.4&&d>0?1+(.4-d)*6:1;if(this.flare.visible=d>0,this.flare.scale.setScalar(Math.max(r*10,this.radiusKm*.25)*p*(.9+.2*Math.sin(a*19))*g),this.flare.material.opacity=Math.min(1,l*.8*g),this.steam&&this.steamMat){const v=Math.min(1,o/Math.max(3,this.burn*.6)),m=Math.max(r*4,this.radiusKm*.12);this.steam.visible=!0,this.steam.scale.set(m*(.6+.4*v),Math.max(m*1.2,Math.min(this.radiusKm*.5,300))*(.3+.7*v),m*(.6+.4*v)),this.steamMat.uniforms.uA.value=Math.min(1,o/1.5)*(d>0?1:Math.max(0,1+d/2.5)),this.steamMat.uniforms.uT.value=a}}!this.done&&a>=Sn&&(this.done=!0,this.onImpact());const h=this.tint==="heat"?2.5:0;return a<Sn+this.burn+h}get burnSeconds(){return this.burn}dispose(){this.group.removeFromParent(),this.core.geometry.dispose(),this.mat.dispose(),this.glow.material.dispose(),this.flare.material.dispose(),this.steam&&(this.steam.geometry.dispose(),this.steamMat?.dispose())}}const yi=512,nn=256;class x_{texture;data=new Uint8Array(yi*nn*4);sick=new Float32Array(yi*nn);dead=new Float32Array(yi*nn);reach=new Float32Array(yi*nn);dirty=!1;constructor(){this.texture=new Bi(this.data,yi,nn,Xe,Ti),this.texture.magFilter=this.texture.minFilter=Ie,this.texture.wrapS=ua,this.texture.needsUpdate=!0}update(t){this.sick.fill(0),this.dead.fill(0),this.reach.fill(0);let e=!1;if(t.nodes.forEach((i,a)=>{const s=t.levels(a);if(s.sick<1e-6&&s.dead<1e-4)return;e=!0;const r=Math.min(1,Math.sqrt(s.sick)*2.4),o=Math.min(1,Math.sqrt(s.dead)*1.5),l=(140+75*Math.sqrt(i.city.pop0/1e6))*1.9,{lat:c,lon:u}=i.city,h=l/111.2*(nn/180),d=l/(111.2*Math.max(.15,Math.cos(c*Math.PI/180)))*(yi/360),p=(c+90)/180*nn,g=(u+180)/360*yi;for(let v=Math.floor(p-h);v<=Math.ceil(p+h);v++)if(!(v<0||v>=nn))for(let m=Math.floor(g-d);m<=Math.ceil(g+d);m++){const f=(m-g)/d,M=(v-p)/h,_=f*f+M*M;if(_>1)continue;const x=1-Math.sqrt(_),R=_*3.61,w=R<1?(1-R)*(1-R):0,T=(m%yi+yi)%yi,C=v*yi+T;this.sick[C]=Math.max(this.sick[C],r*w),this.dead[C]=Math.max(this.dead[C],o*w),this.reach[C]=Math.max(this.reach[C],Math.min(1,r*3+.25*Math.min(1,r*20))*x)}}),!(!e&&!this.dirty)){for(let i=0;i<yi*nn;i++)this.data[i*4]=this.sick[i]*255,this.data[i*4+1]=this.dead[i]*255,this.data[i*4+2]=this.reach[i]*255;this.texture.needsUpdate=!0,this.dirty=e}}}class y_{group=new Ii;arcs=[];add(t,e,i){const s=new Float32Array(192),r=new Float32Array(64),o=t.clone().normalize(),l=e.clone().normalize(),c=Math.acos(Math.max(-1,Math.min(1,o.dot(l)))),u=Math.min(700,c*At*.1),h=new P;for(let v=0;v<64;v++){const m=v/63,f=Math.sin(c)||1;h.copy(o).multiplyScalar(Math.sin((1-m)*c)/f).addScaledVector(l,Math.sin(m*c)/f).normalize(),h.multiplyScalar(At+5+u*4*m*(1-m)),s.set([h.x,h.y,h.z],v*3),r[v]=m}const d=new Ee;d.setAttribute("position",new Jt(s,3)),d.setAttribute("aT",new Jt(r,1));const p=new ae({transparent:!0,depthWrite:!1,blending:He,uniforms:{uAge:{value:0}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute float aT; varying float vT;
        void main() { vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uAge; varying float vT;
        void main() {
          #include <logdepthbuf_fragment>
          float head = clamp(uAge / 1.4, 0.0, 1.0);           // the infection travels along the arc
          float drawn = step(vT, head);
          float glow = exp(-pow((vT - head) * 9.0, 2.0)) * 2.0;
          float fade = 1.0 - smoothstep(3.0, 7.0, uAge);
          gl_FragColor = vec4(vec3(0.45, 1.0, 0.3) * (0.5 + glow), (0.55 + glow * 0.4) * drawn * fade);
          #include <colorspace_fragment>
        }`}),g=new _x(d,p);for(g.frustumCulled=!1,this.group.add(g),this.arcs.push({line:g,mat:p,born:i});this.arcs.length>40;)this.remove(0)}remove(t){const e=this.arcs[t];e.line.removeFromParent(),e.line.geometry.dispose(),e.mat.dispose(),this.arcs.splice(t,1)}update(t){for(let e=this.arcs.length-1;e>=0;e--){const i=t-this.arcs[e].born;this.arcs[e].mat.uniforms.uAge.value=i,i>7&&this.remove(e)}}clear(){for(;this.arcs.length;)this.remove(0)}}const Ph=new P(0,1,0),kr=160,Rs=140;class __{constructor(t,e,i,a,s,r,o){this.burstAltKm=e,this.diameterM=i,this.onImpact=r;const l=t.clone().normalize(),c=s.position.distanceTo(t),u=Math.min(14e3,Math.max(25,c*.9)),h=new P().setFromMatrixColumn(s.matrixWorld,0),d=h.addScaledVector(l,-h.dot(l));d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize().applyAxisAngle(l,(Math.random()-.5)*1.2).multiplyScalar(Math.random()<.5?-1:1);const p=(35+Math.random()*20)*(Math.PI/180),g=l.clone().multiplyScalar(Math.cos(p)).addScaledVector(d,Math.sin(p)).normalize();this.end=t.clone().addScaledVector(l,e),this.start=this.end.clone().addScaledVector(g,u),this.dir=this.end.clone().sub(this.start).normalize(),this.duration=1.5+.45*Math.log10(u/25+1),this.origin=t.clone(),this.group.position.copy(this.origin);const v=a==="ice"||a==="comet",m=v?new mt(.6,.8,1):a==="iron"?new mt(.35,.33,.32):new mt(.3,.25,.2),f=new Ws(1,2),M=f.attributes.position;for(let T=0;T<M.count;T++){const C=new P().fromBufferAttribute(M,T);C.multiplyScalar(.75+Math.random()*.4),M.setXYZ(T,C.x,C.y,C.z)}f.computeVertexNormals(),this.rock=new Ae(f,new Sx({color:m,roughness:v?.5:.95,emissive:v?new mt(.35,.6,.9):new mt(.8,.25,.05),emissiveIntensity:0})),this.group.add(this.rock);const _=v?new mt(1.5,2.2,3.2):new mt(3,2,1.2);this.glow=new da(new Un({map:qs(),color:_,blending:He,depthWrite:!1,transparent:!0})),this.group.add(this.glow),this.trailMat=new ae({transparent:!0,depthWrite:!1,blending:He,uniforms:{uHeat:{value:0},uIce:{value:v?1:0},uT:{value:0},uSeed:{value:Math.random()*50}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        void main() { vUv = uv; vN = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uHeat, uIce, uT, uSeed; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7)) + uSeed) * 43758.5453); }
        float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          #include <logdepthbuf_fragment>
          float along = vUv.y;                                   // 1 at the head, 0 at the end
          float face = abs(dot(normalize(vN), normalize(vV)));   // 1 facing us, 0 at the tail's silhouette
          vec2 q = vec2(vUv.x * 7.0, along * 9.0 - uT * 7.0);
          float turb = n2(q) * 0.55 + n2(q * 2.3 + 3.1) * 0.3 + n2(q * 5.1 + 8.7) * 0.15;
          // flames eat into the tail from its edges and its end
          float body = smoothstep(0.0, 0.55, face * 0.9 + along * 0.7 - 0.35 + (turb - 0.5) * 0.7);
          float len = smoothstep(0.0, 0.35, along + (turb - 0.5) * 0.35);
          float k = body * len * pow(along, 0.8) * (0.7 + 0.6 * turb);
          vec3 c = mix(vec3(1.3, 0.18, 0.04), vec3(3.0, 1.1, 0.25), smoothstep(0.15, 0.6, along + (turb - 0.5) * 0.3));
          c = mix(c, vec3(3.6, 3.0, 2.2), smoothstep(0.72, 0.97, along) * face);
          c = mix(c, mix(vec3(0.5, 1.2, 2.4), vec3(2.4, 3.0, 3.6), along), uIce);
          gl_FragColor = vec4(c * k * uHeat, k * uHeat);
          #include <colorspace_fragment>
        }`});const x=new Gs(1,1.6,1,20,1,!0);x.translate(0,-.5,0),this.trail=new Ae(x,this.trailMat),this.group.add(this.trail);const R=new Ee;R.setAttribute("position",new Jt(new Float32Array(kr*3),3)),R.setAttribute("aAge",new Jt(this.smokeAge,1)),R.setAttribute("aSize",new Jt(new Float32Array(kr),1)),R.setDrawRange(0,0),this.smokeMat=new ae({transparent:!0,depthWrite:!1,uniforms:{uPx:{value:800},uNow:{value:0},uSmoke:{value:v?new mt(.88,.92,.96):new mt(.75,.72,.7)}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform float uPx, uNow; attribute float aAge; attribute float aSize; varying float vA;
        void main() { float age = uNow - aAge; vA = age;
          vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * (1.0 + age * 0.15) * uPx / max(-mv.z, 1e-4), 1.0, 256.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform vec3 uSmoke; varying float vA;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = (1.0 - smoothstep(0.3, 1.0, d)) * exp(-vA / 25.0) * 0.35;
          gl_FragColor = vec4(uSmoke, a);
          #include <colorspace_fragment>
        }`}),this.smoke=new Vs(R,this.smokeMat),this.smoke.frustumCulled=!1,this.group.add(this.smoke);const w=new Ee;if(w.setAttribute("position",new Jt(this.sparkPos,3)),w.setAttribute("aLife",new Jt(this.sparkLife,1)),this.sparkMat=new ae({transparent:!0,depthWrite:!1,blending:He,uniforms:{uSize:{value:3},uIce:{value:v?1:0}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform float uSize; attribute float aLife; varying float vL;
        void main() { vL = aLife; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = aLife > 0.0 ? uSize * (0.5 + aLife) : 0.0;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uIce; varying float vL;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = (1.0 - smoothstep(0.0, 1.0, d)) * vL;
          vec3 c = mix(mix(vec3(1.4, 0.3, 0.05), vec3(3.0, 2.0, 0.9), vL), vec3(1.6, 2.2, 3.0), uIce);
          gl_FragColor = vec4(c * a, a);
          #include <colorspace_fragment>
        }`}),this.sparks=new Vs(w,this.sparkMat),this.sparks.frustumCulled=!1,this.group.add(this.sparks),o){const T=new P().crossVectors(l,d).normalize(),C=new Un({map:qs(),color:_,blending:He,depthWrite:!1,transparent:!0});for(let S=0;S<o.count;S++){const y=Math.sqrt(Math.random())*.9,k=Math.random()*Math.PI*2,N=l.clone().applyAxisAngle(d,y*o.fieldR*Math.cos(k)/At).applyAxisAngle(T,y*o.fieldR*Math.sin(k)/At).multiplyScalar(At),F=N.clone().addScaledVector(N.clone().normalize(),Math.max(0,e*.5)).sub(this.origin),H=F.clone().addScaledVector(g,u*(.85+.3*Math.random())),q=new Ae(x,this.trailMat),V=new da(C);q.visible=V.visible=!1,this.group.add(q,V),this.frags.push({start:H,end:F,arrive:this.duration+y*3.5*(.7+.3*Math.random()),size:.3+.7*Math.random(),trail:q,glow:V,landed:!1})}}}group=new Ii;rock;glow;trail;trailMat;smoke;smokeMat;smokeCount=0;smokeAge=new Float32Array(kr);start;end;dir;t=0;duration;done=!1;origin;lastPuff=-1;frags=[];sparks;sparkMat;sparkPos=new Float32Array(Rs*3);sparkVel=new Float32Array(Rs*3);sparkLife=new Float32Array(Rs);sparkNext=0;updateFragments(t){const e=new Oi().setFromUnitVectors(Ph,this.dir);for(const i of this.frags){if(i.landed)continue;const a=Math.min(1,(this.t-(i.arrive-this.duration))/this.duration);if(a<0)continue;const s=a*a*(.6+.4*a),r=i.start.clone().lerp(i.end,s),o=r.clone().add(this.origin).length()-At,l=1-Math.min(1,Math.max(0,(o-20)/120)),c=Math.max(this.diameterM/2e3*.08,t.position.distanceTo(r.clone().add(this.origin))*.0022)*i.size;i.glow.visible=i.trail.visible=!0,i.glow.position.copy(r),i.glow.scale.setScalar(c*(5+8*l)),i.trail.position.copy(r),i.trail.quaternion.copy(e),i.trail.scale.set(c*.8,c*(20+40*l),c*.8),a>=1&&(i.landed=!0,i.glow.visible=i.trail.visible=!1)}}emitSparks(t,e,i,a){const s=Math.round(a*90*i);for(let r=0;r<s;r++){const o=this.sparkNext;this.sparkNext=(o+1)%Rs;const l=new P().randomDirection().multiplyScalar(e*.6);this.sparkPos.set([t.x+l.x,t.y+l.y,t.z+l.z],o*3);const c=this.dir.clone().multiplyScalar(-e*(2+4*Math.random())).add(new P().randomDirection().multiplyScalar(e*2.2));this.sparkVel.set([c.x,c.y,c.z],o*3),this.sparkLife[o]=.6+.4*Math.random()}}stepSparks(t,e,i){let a=!1;for(let r=0;r<Rs;r++)if(!(this.sparkLife[r]<=0)){a=!0,this.sparkLife[r]=Math.max(0,this.sparkLife[r]-t*1.4);for(let o=0;o<3;o++)this.sparkPos[r*3+o]+=this.sparkVel[r*3+o]*t}if(this.sparks.visible=a,!a)return;this.sparks.geometry.attributes.position.needsUpdate=!0,this.sparks.geometry.attributes.aLife.needsUpdate=!0;const s=i.position.distanceTo(this.group.position);this.sparkMat.uniforms.uSize.value=Math.min(9,Math.max(2.5,e/800*4*Math.min(2,2e3/Math.max(s,1))))}get progress(){return this.done?1:Math.min(1,this.t/this.duration)}update(t,e,i,a){if(this.smokeMat.uniforms.uNow.value=e,this.smokeMat.uniforms.uPx.value=a,this.trailMat.uniforms.uT.value=e,this.stepSparks(t,a,i),this.done)return this.t+=t,this.updateFragments(i),e-this.lastPuff<60;this.t+=t,this.updateFragments(i);const s=Math.min(1,this.t/this.duration),r=s*s*(.6+.4*s),o=this.start.clone().lerp(this.end,r),l=o.clone().sub(this.origin),c=o.length()-At,u=i.position.distanceTo(o),h=this.diameterM/2e3,d=Math.max(h,u*.0035);this.rock.position.copy(l),this.rock.scale.setScalar(d),this.rock.rotation.x+=t*2,this.rock.rotation.y+=t*1.3;const p=1-Math.min(1,Math.max(0,(c-20)/120)),g=.55+.75*p;this.rock.material.emissiveIntensity=g*1.5,this.glow.position.copy(l),this.glow.scale.setScalar(d*(4+8*g));const v=new Oi().setFromUnitVectors(Ph,this.dir);this.trail.position.copy(l),this.trail.quaternion.copy(v);const m=1+.08*Math.sin(e*37)+.05*Math.sin(e*61),f=d*(34+60*p)*m;if(this.trail.scale.set(d*1.05*m,f,d*1.05*m),this.trailMat.uniforms.uHeat.value=g,this.emitSparks(l,d,g,t),p>.05&&e-this.lastPuff>.03&&this.smokeCount<kr){const M=this.smoke.geometry.attributes.position,_=this.smoke.geometry.attributes.aSize;M.setXYZ(this.smokeCount,l.x,l.y,l.z),this.smokeAge[this.smokeCount]=e,_.setX(this.smokeCount,Math.max(h*3,d*1.2)),this.smokeCount++,M.needsUpdate=!0,_.needsUpdate=!0,this.smoke.geometry.attributes.aAge.needsUpdate=!0,this.smoke.geometry.setDrawRange(0,this.smokeCount),this.lastPuff=e}return s>=1&&(this.done=!0,this.lastPuff=e,this.rock.visible=this.glow.visible=this.trail.visible=!1,this.onImpact()),this.burstAltKm,!0}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{const e=t;e.geometry?.dispose(),e.material?.dispose?.()})}}function Yd(n){const t=Math.min(1500,Math.max(.8,25*Math.pow(Math.max(n,1e-7),.22))),e=t*(.3+.6*ao(12,50,t)+.2*ao(80,300,t));return{H:t,capR:e}}const M_=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,Lh=M_?22:34,wn=5;let b_=0;class fa{constructor(t,e,i,a,s,r=!1){this.riseT=e,this.life=i,this.surface=s,this.steam=r;const o=Math.random,{H:l,capR:c}=Yd(t);this.H=l*(.9+.2*o()),this.capR=c*(.88+.24*o()),this.riseT=e*(.8+.4*o()),this.capK=.8+.45*o(),this.stemK=.7+.65*o(),this.torK=.42+.1*o(),this.flare=1.5+1.4*o(),this.wind=o()*Math.PI*2,this.leanK=.05+.2*o(),this.seed=new P(o()*97,o()*97,o()*97);const u=new ss(1,1,1);u.translate(0,.5,0);const h=()=>Array.from({length:wn},()=>new Wt);this.mat=new ae({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:zi,uniforms:{uCam:{value:new P},uSize:{value:new P(1,1,1)},uOff:{value:new P},uMA:{value:h()},uMB:{value:h()},uMC:{value:h()},uMD:{value:h()},uMN:{value:1},uSteps:{value:Math.round(Lh*fa.quality)},uNoiseS:{value:1},uHot:{value:1},uSeed:{value:this.seed.clone()},uAge:{value:0},uSun:{value:new P(0,1,0)},uDay:{value:1},uDust:{value:r?new P(.93,.95,.98):a?new P(.74,.76,.8):new P(.4,.34,.29)}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform vec3 uSize, uOff;
        varying vec3 vP;
        void main() {
          vP = uOff + position * uSize; // km in the cloud frame
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform vec3 uCam, uSize, uOff, uSun, uDust, uSeed;
        uniform vec4 uMA[${wn}], uMB[${wn}], uMC[${wn}], uMD[${wn}];
        uniform int uMN, uSteps;
        uniform float uAge, uDay, uNoiseS, uHot;
        varying vec3 vP;

        float hsh(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }
        float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }
        float fbm3(vec3 p) { return vn(p) * 0.55 + vn(p * 2.07 + 3.1) * 0.3 + vn(p * 4.3 + 7.7) * 0.15; }
        float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }

        // a column's axis at height y: leaning with the wind and towards merging neighbours
        vec2 axis(float y, vec4 A, vec4 B, vec4 C) { return A.xz + C.xy * smoothstep(0.0, B.x, y - A.y); }

        // one cloud (km): squashed torus (the rolling vortex ring) under a dome, stem, base surge
        float shapeSdf(vec3 p, vec4 A, vec4 B, vec4 C, vec4 D) {
          float cR = A.w, capY = B.x, cT = B.y, stemR = B.z;
          vec3 q = p - A.xyz;
          vec2 h = p.xz - axis(p.y, A, B, C);
          float rxz = length(h);
          float torus = length(vec2(rxz - cR * 0.5, (q.y - capY) * 1.25)) - cR * C.z;
          vec3 e = vec3(h.x, q.y - capY - cT * 0.35, h.y) / vec3(cR * 0.85, cT, cR * 0.85);
          float dome = (length(e) - 1.0) * min(cT, cR * 0.85);
          float d = smin(torus, dome, cR * 0.2);
          float fl = 1.0 + C.w * (1.0 - smoothstep(0.0, capY * 0.35, q.y));
          float stem = max(rxz - stemR * fl, max(-q.y, q.y - capY));
          d = smin(d, stem, cR * 0.12);
          // base surge: a sheet hugging the ground, which curves away below the cloud frame's flat floor
          // (a 300 km surge would otherwise float off into space at its rim, and its far side would be cut
          // off by the globe in a hard circle)
          float rq = length(q.xz);
          if (B.w > 0.0) d = smin(d, max(rq - B.w, abs(q.y + rq * rq * ${(.5/6371).toFixed(8)}) - D.z - cR * 0.03), cR * 0.1);
          // a fading cloud thins away
          return d + (1.0 - D.y) * cR * 0.5;
        }

        // size, cap and fade of the clouds here, blended by nearness (for density scale and shading)
        float gR, gCapY, gCT, gFade, gD;
        float density(vec3 p) {
          float d = 1e9;
          vec4 acc = vec4(0.0); float ws = 0.0;
          for (int i = 0; i < ${wn}; i++) {
            if (i >= uMN) break;
            // cheap bound first: the distance to the member's enclosing cylinder, if that's well clear of it
            vec4 A = uMA[i];
            float top = A.y + uMB[i].x + uMB[i].y * 1.4 + A.w * 0.3;
            float rb = length(p.xz - A.xz);
            float bound = max(rb - uMD[i].w, max(A.y - rb * rb * ${(.5/6371).toFixed(8)} - uMD[i].z - p.y, p.y - top));
            float di = bound > A.w * 0.5 ? bound : shapeSdf(p, A, uMB[i], uMC[i], uMD[i]);
            float w = exp(-clamp(di / (uMA[i].w * 0.2), -20.0, 20.0));
            acc += w * vec4(uMA[i].w, uMA[i].y + uMB[i].x, uMB[i].y, uMD[i].y); ws += w;
            d = i == 0 ? di : smin(d, di, min(uMA[0].w, uMA[i].w) * 0.25);
          }
          acc /= ws;
          gR = acc.x; gCapY = acc.y; gCT = acc.z; gFade = acc.w;
          gD = d;
          if (d > gR * 0.35) return 0.0;
          // billowing: one noise for the whole group, advected up the stems and rolling round the caps
          float n = fbm3(p / uNoiseS + uSeed + vec3(0.0, -uAge * 0.05, 0.0)) - 0.5;
          d += n * gR * 0.42;
          return clamp(-d / (gR * 0.09), 0.0, 1.0) * min(1.0, gFade * 3.0);
        }

        void main() {
          #include <logdepthbuf_fragment>
          vec3 ro = uCam, rd = normalize(vP - uCam);
          // ray / box
          vec3 bmin = uOff - vec3(uSize.x * 0.5, 0.0, uSize.z * 0.5), bmax = uOff + vec3(uSize.x * 0.5, uSize.y, uSize.z * 0.5);
          vec3 inv = 1.0 / rd;
          vec3 t0 = (bmin - ro) * inv, t1 = (bmax - ro) * inv;
          vec3 tmn = min(t0, t1), tmx = max(t0, t1);
          float ta = max(max(max(tmn.x, tmn.y), tmn.z), 0.0);
          float tb = min(min(tmx.x, tmx.y), tmx.z);
          if (tb <= ta) discard;
          float dt = (tb - ta) / float(uSteps);
          float t = ta + dt * hsh(vec3(gl_FragCoord.xy, uAge));
          float T = 1.0;
          vec3 acc = vec3(0.0);
          for (int i = 0; i < 64; i++) {
            if (i >= uSteps) break;
            vec3 p = ro + rd * t;
            float dens = density(p);
            if (dens > 0.002) {
              float cR = gR, capY = gCapY, cT = gCT;
              // one shadow tap towards the sun
              float sh = density(p + uSun * cR * 0.3);
              float lit = exp(-sh * 2.2) * max(uSun.y + 0.25, 0.0) / 1.25;
              vec3 c = uDust * (0.16 + 0.8 * lit * uDay) + uDust * 0.05;
              // darker, sootier underside and stem
              c *= mix(0.7, 1.0, smoothstep(capY - cT, capY + cT, p.y));
              // incandescent cores while young
              for (int k = 0; k < ${wn}; k++) {
                if (k >= uMN || uHot < 0.005) break;
                vec4 A = uMA[k];
                float cy = A.y + uMB[k].x;
                vec3 core = vec3(axis(cy, A, uMB[k], uMC[k]), cy).xzy;
                c += vec3(2.4, 0.75, 0.18) * uMD[k].x * exp(-length(p - core) / (A.w * 0.4)) * 1.6;
              }
              float a = 1.0 - exp(-dens * 2.6 / max(cR * 0.18, 1e-3) * dt);
              acc += T * a * c;
              T *= 1.0 - a;
              if (T < 0.02) break;
            }
            // empty space: jump ahead by the distance to the nearest cloud (less what the billows can add)
            t += dens > 0.0 ? dt : max(dt, gD - gR * 0.25);
            if (t > tb) break;
          }
          float alpha = 1.0 - T;
          if (alpha < 0.003) discard;
          gl_FragColor = vec4(acc, alpha);
          #include <colorspace_fragment>
        }`}),this.mesh=new Ae(u,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}static quality=1;mesh;mat;H;capR;baseY=0;id=b_++;inv=new oe;frame=new oe;cam=new P;A=new Wt;B=new Wt;C=new Wt;D=new Wt;age=0;cR=1;leanL=0;capK;stemK;torK;flare;wind;leanK;seed;update(t,e,i,a){const s=this.mat.uniforms;this.age=t;const r=1-Math.exp(-t/this.riseT*2.2),o=1+.35*Math.max(0,t-this.riseT)/this.life,l=this.cR=this.capR*(.3+.7*r)*o,c=l*.36*this.capK,u=l*.5+(this.H-c-l*.5)*r,h=1-Math.min(1,Math.max(0,(t-this.life*.55)/(this.life*.45)));return this.A.set(0,0,0,l),this.B.set(u,c,l*.16*this.stemK,this.surface?l*1.15*ao(0,.6,r):0),this.leanL=l*this.leanK*r,this.C.set(Math.cos(this.wind)*this.leanL,Math.sin(this.wind)*this.leanL,this.torK,this.flare),this.D.set(this.steam?0:Math.exp(-t/(this.riseT*.22)),h,this.H*.035,0),this.D.w=Math.max(l*1.3+this.leanL,this.B.w+l*.25),s.uSun.value.copy(i),s.uDay.value=a,this.mesh.parent.updateMatrixWorld(),this.frame.copy(this.mesh.parent.matrixWorld).multiply(new oe().makeTranslation(0,this.baseY,0)),this.inv.copy(this.frame).invert(),this.cam.copy(e.position).applyMatrix4(this.inv),this.draw([{c:this,p:new P}]),h>0}draw(t){const e=this.mat.uniforms,i=new P(1/0,1/0,1/0),a=new P(-1/0,-1/0,-1/0);let s=0;t.forEach(({c:u,p:h},d)=>{e.uMA.value[d].set(h.x,h.y,h.z,u.cR),e.uMB.value[d].copy(u.B),e.uMC.value[d].copy(u.C),e.uMD.value[d].copy(u.D);const p=Math.max(u.cR*1.3+Math.hypot(u.C.x,u.C.y),u.B.w+u.cR*.25);e.uMD.value[d].w=p,s=Math.max(s,u.D.x),i.min(new P(h.x-p,h.y-p*p/(2*6371)-u.D.z-u.cR*.03,h.z-p)),a.max(new P(h.x+p,h.y+u.B.x+u.B.y*1.4+u.cR*.3,h.z+p))}),e.uMN.value=t.length,e.uHot.value=s,e.uSteps.value=Math.round(Math.min(64,Lh*fa.quality*(1+.25*(t.length-1))));const r=e.uSize.value.subVectors(a,i),o=e.uOff.value.set((i.x+a.x)/2,i.y,(i.z+a.z)/2);this.mesh.position.set(o.x,o.y+this.baseY,o.z),this.mesh.scale.copy(r),e.uNoiseS.value=this.cR*.32,e.uAge.value=this.age,e.uCam.value.copy(this.cam);const l=this.cam,c=l.x>i.x&&l.x<a.x&&l.z>i.z&&l.z<a.z&&l.y>i.y&&l.y<a.y;this.mat.side=c?Ye:zi,this.mat.depthTest=!c,this.mesh.visible=!0}static link(t){if(t.length<2)return;const e=[...t].sort((s,r)=>r.life-r.age-(s.life-s.age)||s.id-r.id),i=new Set,a=new P;for(const s of e){if(i.has(s))continue;i.add(s);const r=[{c:s,p:new P}];for(let o=!0;o&&r.length<wn;){o=!1;let l=null,c=1/0,u=new P;for(const h of e)if(!i.has(h)&&(a.setFromMatrixPosition(h.frame).applyMatrix4(s.inv),!(Math.abs(a.y)>Math.max(s.H,h.H))))for(const d of r){const p=Math.hypot(a.x-d.p.x,a.z-d.p.z);p<(d.c.cR+h.cR)*1.35+d.c.leanL+h.leanL&&p<c&&(l=h,c=p,u=a.clone())}l&&(i.add(l),r.push({c:l,p:u}),o=!0)}if(!(r.length<2)){for(const o of r){let l=Math.cos(s.wind)*o.c.leanL,c=Math.sin(s.wind)*o.c.leanL;for(const u of r){if(u===o)continue;const h=u.p.x-o.p.x,d=u.p.z-o.p.z,p=Math.hypot(h,d)||1,g=1-ao((o.c.cR+u.c.cR)*.7,(o.c.cR+u.c.cR)*1.35,p);l+=h/p*o.c.cR*.22*g,c+=d/p*o.c.cR*.22*g}o.c.C.x=l,o.c.C.y=c}s.draw(r);for(const o of r)o.c!==s&&(o.c.mesh.visible=!1)}}}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}}function ao(n,t,e){const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const ul=new P(0,1,0);class S_{constructor(t,e,i,a){this.r=e;const s=t.clone().normalize();this.group.position.copy(t).addScaledVector(s,e.burstAltKm),this.group.quaternion.copy(new Oi().setFromUnitVectors(ul,s)),this.scale=Math.min(600,Math.max(.4,e.blastR*.9+e.craterR*1.5)),this.fbR=Math.max(e.fireballR*2,this.scale*.07),this.life=Math.min(240,35+25*Math.log10(1+e.energyMt));const{H:r}=Yd(e.energyMt);if(!(e.airburst&&e.burstAltKm>r*.6)){const o=Math.log10(1+e.energyMt),l=Math.min(35,6+5*o),c=Math.min(300,60+30*o);this.cloud=new fa(e.energyMt,l,c,i,!e.airburst,!!a),this.cloud.baseY=-e.burstAltKm,this.group.add(this.cloud.mesh),this.life=Math.max(this.life,c)}if(a&&this.addPlumes(t,e,i,a.fieldR),this.flash=new da(new Un({map:qs(),color:a?new mt(3.5,4.5,6):new mt(6,5,4),blending:He,depthWrite:!1,depthTest:!1,transparent:!0})),this.group.add(this.flash),this.fireMat=new ae({transparent:!0,depthWrite:!1,side:zi,uniforms:{uAge:{value:0},uLife:{value:Math.min(this.life,12+4*Math.log10(1+e.energyMt))},uIce:{value:a?1:0}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec3 vN; varying vec3 vP; varying vec3 vV;
        void main() { vN = normalize(normalMatrix * normal); vP = position;
          vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz;
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uAge, uLife, uIce; varying vec3 vN; varying vec3 vP; varying vec3 vV;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        void main() {
          #include <logdepthbuf_fragment>
          float k = uAge / uLife;
          float n = n3(vP * 3.0 + uAge * 0.4) * 0.6 + n3(vP * 7.0 - uAge * 0.7) * 0.4;
          float heat = exp(-uAge * 0.9) * 1.0 + exp(-uAge * 0.15) * 0.35;
          vec3 fire = mix(vec3(0.9, 0.18, 0.02), vec3(2.2, 1.6, 1.0), clamp(heat * (0.6 + n), 0.0, 1.0)) * (0.5 + heat * 1.2);
          vec3 smoke = vec3(0.14, 0.12, 0.11) * (0.6 + 0.8 * n);
          vec3 col = mix(smoke, fire, clamp(heat * 1.6 * (0.5 + n), 0.0, 1.0));
          // an ice moon: a ball of flash-boiled steam, glowing blue-white, then plain white
          vec3 steamC = mix(vec3(0.82, 0.86, 0.9) * (0.75 + 0.4 * n), vec3(1.5, 1.9, 2.4), clamp(heat * 1.2 * (0.5 + n), 0.0, 1.0));
          col = mix(col, steamC, uIce);
          float rim = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
          float a = (0.55 + 0.45 * rim) * (1.0 - smoothstep(0.5, 1.0, k));
          gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`}),this.fireball=new Ae(new Ws(1,4),this.fireMat),this.group.add(this.fireball),this.domeMat=new ae({transparent:!0,depthWrite:!1,blending:He,uniforms:{uA:{value:1},uAge:{value:0},uSeed:{value:Math.random()*100}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform float uSeed, uAge;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        void main(){
          vec3 q = position + uSeed;
          float lump = (n3(q * 2.2) - 0.5) * 0.16 + (n3(q * 5.5 + uAge * 0.3) - 0.5) * 0.05;
          vec3 p = position * (1.0 + lump);
          p.y *= 0.8;                                   // flattened: the front hugs the ground (Mach stem)
          vP = position;
          vN = normalize(normalMatrix * (normal * vec3(1.0, 1.25, 1.0))); // the squashed shell's normal
          vec4 mv = modelViewMatrix * vec4(p, 1.0); vV = -mv.xyz;
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uA, uAge, uSeed; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
        void main(){
          #include <logdepthbuf_fragment>
          float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
          vec3 q = vP * 4.0 + uSeed;
          // patchy, shimmering skin: brighter where the front is compressed, torn thin elsewhere
          float patch = n3(q + vec3(0.0, uAge * 0.8, 0.0)) * 0.65 + n3(q * 2.7 - uAge * 1.3) * 0.35;
          float skin = pow(f, 3.0) * (0.35 + 1.3 * smoothstep(0.3, 0.8, patch));
          // condensation veil: milky, mottled, only in the first instants and only low over the ground
          float veil = smoothstep(0.35, 0.75, n3(vP * 6.0 + uSeed * 2.0)) * (1.0 - smoothstep(0.0, 0.45, vP.y))
                     * exp(-uAge * 2.2) * (0.25 + 0.5 * pow(f, 1.5));
          vec3 col = vec3(0.9, 0.95, 1.0) * skin + vec3(0.75, 0.78, 0.8) * veil;
          gl_FragColor = vec4(col * uA, 1.0);
          #include <colorspace_fragment>
        }`}),this.dome=new Ae(new Ws(1,4),this.domeMat),this.group.add(this.dome),!e.airburst){const o=i?120:260,l=new Float32Array(o*3),c=new Float32Array(o*4);for(let d=0;d<o;d++){const p=Math.random()*Math.PI*2,g=(30+Math.random()*50)*(Math.PI/180),v=.6+Math.random()*1.2;l.set([Math.cos(p)*Math.cos(g)*v,Math.sin(g)*v,Math.sin(p)*Math.cos(g)*v],d*3),c.set([Math.random()*.3,2+Math.random()*3,.5+Math.random(),1],d*4)}const u=new Ee;u.setAttribute("position",new Jt(new Float32Array(o*3),3)),u.setAttribute("aVel",new Jt(l,3)),u.setAttribute("aParams",new Jt(c,4));const h=f_();a&&h.uniforms.uEmber.value.set(1.3,1.6,2),this.embers=new Vs(u,h),this.embers.frustumCulled=!1,this.group.add(this.embers)}}group=new Ii;age=0;flash;fireball;fireMat;dome;domeMat;cloud=null;plumes=[];get clouds(){const t=this.cloud?[this.cloud]:[];for(const e of this.plumes)this.age>=e.delay&&t.push(e.cloud);return t}sunLocal=new P;invQ=new Oi;embers=null;life;scale;fbR;update(t,e,i,a,s,r){this.age+=t;const o=this.age,l=this.r,c=Math.max(l.thermalR*1.4,e*.08)*Math.min(1.5,.4+.15*Math.log10(1+l.energyMt*1e3));this.flash.scale.setScalar(c*(1+o*2)),this.flash.material.opacity=Math.exp(-o*3.5),this.flash.visible=o<2;const u=1-Math.exp(-o*2.5);this.fireball.scale.setScalar(this.fbR*(.2+.8*u)*(1+o*.01)),this.fireball.position.y=this.fbR*.3*Math.min(o,25)*.15,this.fireMat.uniforms.uAge.value=o,this.fireball.visible=o<this.fireMat.uniforms.uLife.value;const h=l.lightR*1.1*(1-Math.exp(-o/.9));this.dome.scale.setScalar(Math.max(.01,h*.6)),this.domeMat.uniforms.uA.value=.8*(1-Math.min(1,o/3)),this.domeMat.uniforms.uAge.value=o,this.dome.visible=o<3,this.cloud&&(this.invQ.copy(this.group.quaternion).invert(),this.sunLocal.copy(r).applyQuaternion(this.invQ),this.cloud.update(o,s,this.sunLocal,a));for(const d of this.plumes)d.frame.visible=o>=d.delay,d.frame.visible&&(this.invQ.copy(this.group.quaternion).multiply(d.frame.quaternion).invert(),this.sunLocal.copy(r).applyQuaternion(this.invQ),d.cloud.update(o-d.delay,s,this.sunLocal,a));for(const d of[this.embers]){if(!d)continue;const p=d.material.uniforms;p.uAge.value=o,p.uScale.value=this.scale*.6,p.uPxScale.value=i,p.uSun.value=a}return o<this.life}addPlumes(t,e,i,a){const s=t.clone().normalize(),r=new P().crossVectors(s,Math.abs(s.y)<.9?ul:new P(1,0,0)).normalize(),o=new P().crossVectors(s,r),l=this.group.quaternion.clone().invert(),c=Math.round(Math.min(7,Math.max(2,a/160))),u=Math.log10(1+e.energyMt);for(let h=0;h<c;h++){const d=.2+.6*Math.sqrt(Math.random()),p=(h+Math.random()*.7)/c*Math.PI*2,g=d*a/At,v=s.clone().multiplyScalar(Math.cos(g)).addScaledVector(r,Math.sin(g)*Math.cos(p)).addScaledVector(o,Math.sin(g)*Math.sin(p)).normalize(),m=new Ii;m.position.copy(v).multiplyScalar(At).sub(this.group.position).applyQuaternion(l),m.quaternion.copy(l).multiply(new Oi().setFromUnitVectors(ul,v));const f=e.energyMt*(.15+.5*Math.random()),M=new fa(f,Math.min(35,6+5*u),Math.min(300,60+30*u),i,!0,!0);m.add(M.mesh),m.visible=!1,this.group.add(m),this.plumes.push({frame:m,cloud:M,delay:d*3.5})}}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{const e=t;e.geometry?.dispose(),e.material?.dispose?.()})}}class w_{constructor(t,e,i){this.cities=t;const a=t.length,s=new Float32Array(a*3),r=new Float32Array(a);this.alive=new Float32Array(a).fill(1),this.dry=new Float32Array(a).fill(1),t.forEach((l,c)=>{const u=l.dir.clone().multiplyScalar(At+.3);s.set([u.x,u.y,u.z],c*3),r[c]=2.5+Math.sqrt(l.pop0/1e6)*1.1});const o=new Ee;o.setAttribute("position",new Jt(s,3)),o.setAttribute("aSize",new Jt(r,1)),o.setAttribute("aAlive",new Jt(this.alive,1)),o.setAttribute("aDry",new Jt(this.dry,1)),this.mat=new ae({transparent:!0,depthWrite:!1,blending:He,uniforms:{uOpacity:{value:1},uTime:{value:0},uSunDir:e,uDayAlways:i,uDpr:{value:1}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        uniform vec3 uSunDir; uniform float uDayAlways; uniform float uDpr;
        attribute float aSize; attribute float aAlive; attribute float aDry;
        varying float vAlive; varying float vNight; varying float vDry;
        void main() {
          vAlive = aAlive; vDry = aDry;
          vNight = uDayAlways > 0.5 ? 0.0 : 1.0 - smoothstep(-0.15, 0.1, dot(normalize(position), uSunDir));
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uDpr * (0.7 + 0.6 * vNight);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uOpacity; uniform float uTime;
        varying float vAlive; varying float vNight; varying float vDry;
        void main() {
          #include <logdepthbuf_fragment>
          if (vDry < 0.01) discard;
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float core = 1.0 - smoothstep(0.0, 1.0, d);
          vec3 live = vec3(1.0, 0.8, 0.45) * (0.5 + 0.9 * vNight);
          vec3 dying = vec3(1.0, 0.15, 0.05) * (0.7 + 0.3 * sin(uTime * 6.0));
          float dead = 1.0 - vAlive;
          vec3 col = mix(live, dying, smoothstep(0.02, 0.4, dead));
          // healthy cities are shown by real night lights; markers only flag the wounded and the dead
          float a = core * uOpacity * smoothstep(0.02, 0.12, dead) * mix(1.0, 0.35, smoothstep(0.9, 1.0, dead)) * vDry;
          gl_FragColor = vec4(col * a * 1.4, a);
          #include <colorspace_fragment>
        }`}),this.points=new Vs(o,this.mat),this.points.frustumCulled=!1}points;alive;dry;mat;update(t,e,i,a){this.cities.forEach((s,r)=>{this.alive[r]=s.alive/s.pop0,this.dry[r]=a?1-Math.min(1,Math.max(0,(a(s)-.3)/.5)):1}),this.points.geometry.attributes.aAlive.needsUpdate=!0,this.points.geometry.attributes.aDry.needsUpdate=!0,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uDpr.value=i,this.mat.uniforms.uOpacity.value=Math.min(1,Math.max(0,(e-250)/1500)),this.points.visible=e>250}}class E_{ctx=null;master=null;noise=null;enabled=!0;unlock(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7;const e=this.ctx.createDynamicsCompressor();this.master.connect(e).connect(this.ctx.destination);const i=this.ctx.sampleRate*4;this.noise=this.ctx.createBuffer(1,i,this.ctx.sampleRate);const a=this.noise.getChannelData(0);let s=0;for(let r=0;r<i;r++)s=.97*s+.03*(Math.random()*2-1),a[r]=s*6+(Math.random()*2-1)*.15}src(){const t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t}whoosh(t,e){if(!this.enabled||!this.ctx||!this.master)return;const i=this.ctx.currentTime,a=this.src(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=1.2,s.frequency.setValueAtTime(300,i),s.frequency.exponentialRampToValueAtTime(1800-e*1200,i+t);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.35+e*.3,i+t*.95),r.gain.exponentialRampToValueAtTime(1e-4,i+t+.05),a.connect(s).connect(r).connect(this.master),a.start(i,Math.random()*2),a.stop(i+t+.1)}sizzle(t){if(!this.enabled||!this.ctx||!this.master)return;const e=this.ctx.currentTime,i=this.src(),a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=900;const s=this.ctx.createGain(),r=this.ctx.createOscillator();r.frequency.value=13;const o=this.ctx.createGain();o.gain.value=.12,r.connect(o).connect(s.gain),s.gain.value=.22;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(1,e+.6),l.gain.setValueAtTime(1,e+t-.4),l.gain.exponentialRampToValueAtTime(1e-4,e+t),i.connect(a).connect(s).connect(l).connect(this.master);const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.value=55;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=220;const h=this.ctx.createGain();h.gain.value=.08,c.connect(u).connect(h).connect(l),i.start(e,Math.random()*2),r.start(e),c.start(e),i.stop(e+t+.05),r.stop(e+t+.05),c.stop(e+t+.05)}rewind(){if(!this.enabled||!this.ctx||!this.master)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(900,t),e.frequency.exponentialRampToValueAtTime(60,t+1.8);const i=this.ctx.createOscillator();i.frequency.value=9;const a=this.ctx.createGain();a.gain.value=60,i.connect(a).connect(e.frequency);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1800;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.18,t+.3),r.gain.exponentialRampToValueAtTime(1e-4,t+1.9),e.connect(s).connect(r).connect(this.master),e.start(t),i.start(t),e.stop(t+2),i.stop(t+2);const o=this.src(),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(2500,t),l.frequency.exponentialRampToValueAtTime(200,t+1.6);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(.5,t+1.4),c.gain.exponentialRampToValueAtTime(1e-4,t+1.7),o.connect(l).connect(c).connect(this.master),o.start(t),o.stop(t+1.8)}boom(t,e){if(!this.enabled||!this.ctx||!this.master)return;const i=this.ctx.currentTime,a=Math.min(1,.25+.75*e)*(.4+.6*t),s=1.5+t*6,r=this.src(),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(2500*(.3+e),i),o.frequency.exponentialRampToValueAtTime(80,i+s);const l=this.ctx.createGain();l.gain.setValueAtTime(a,i),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o).connect(l).connect(this.master),r.start(i,Math.random()*2),r.stop(i+s);const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(70,i),c.frequency.exponentialRampToValueAtTime(28,i+s*.6);const u=this.ctx.createGain();u.gain.setValueAtTime(a*.9,i),u.gain.exponentialRampToValueAtTime(1e-4,i+s*.7),c.connect(u).connect(this.master),c.start(i),c.stop(i+s)}}const je=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,so={target:je('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>'),time:je('<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3 3.5v4.2h4.2"/><path d="M12 7.5V12l3.2 2"/>'),sun:je('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),sound:je('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),mute:je('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),orbit:je('<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(-25 12 12)"/>'),help:je('<path d="M9.2 9a2.9 2.9 0 1 1 3.9 2.7c-.7.3-1.1.9-1.1 1.6v.7"/><circle cx="12" cy="17.6" r=".6" fill="currentColor"/><path d="M12 2.5l8.3 4.8v9.4L12 21.5l-8.3-4.8V7.3z"/>'),tune:je('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),asteroid:je('<path d="M8 5.5l5-1.5 5 3 1.5 5-2.5 5.5-6 2-5-3-1-6z"/><circle cx="10" cy="10" r="1.3"/><circle cx="14.5" cy="14" r="1.8"/>'),ice:je('<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>'),virus:je('<circle cx="12" cy="12" r="5"/><path d="M12 2.5V7M12 17v4.5M2.5 12H7M17 12h4.5M5.3 5.3l3.2 3.2M15.5 15.5l3.2 3.2M5.3 18.7l3.2-3.2M15.5 8.5l3.2-3.2"/>'),wave:je('<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M9 10c0-3 3-3 3-6 0 3 3 3 3 6a3 3 0 0 1-6 0z"/>'),atom:je('<circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'),menu:je('<path d="M5 7h14M5 12h14M5 17h14" stroke-width="2.2"/>'),pause:je('<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>'),skull:je('<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.3 3 5.3V19h9v-3.2c1.7-1 3-2.7 3-5.3A7.5 7.5 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.6" fill="currentColor"/><circle cx="15" cy="11" r="1.6" fill="currentColor"/><path d="M10.5 19v-2M13.5 19v-2"/>')};function T_(n=document){n.querySelectorAll("[data-icon]").forEach(t=>{const e=so[t.dataset.icon];e&&(t.innerHTML=e)})}const A_={stony:["#a08670","#5a4535","#251a12"],iron:["#b7b4b0","#6b6662","#26221f"],comet:["#cfe6ff","#6f8fb5","#1c2a40"],ice:["#e6f6ff","#8ec5e8","#22445e"]};function R_(n,t,e,i){const a=n.getContext("2d"),s=n.width,r=n.height;a.clearRect(0,0,s,r);let o=i*9301+49297;const l=()=>(o=(o*9301+49297)%233280)/233280,c=s/2,u=r/2,h=s*(.2+.24*t);if(t>.35){const _=a.createRadialGradient(c,u,h*.8,c,u,h*1.7);_.addColorStop(0,`rgba(255,${e==="ice"||e==="comet"?200:110},40,${.15+t*.45})`),_.addColorStop(1,"rgba(255,60,20,0)"),a.fillStyle=_,a.fillRect(0,0,s,r)}const d=14,p=[];for(let _=0;_<d;_++){const x=_/d*Math.PI*2,R=h*(.78+l()*.3);p.push([c+Math.cos(x)*R,u+Math.sin(x)*R*.92])}a.beginPath();for(let _=0;_<d;_++){const[x,R]=p[_],[w,T]=p[(_+1)%d],C=(x+w)/2,S=(R+T)/2;_===0?a.moveTo(C,S):a.quadraticCurveTo(x,R,C,S)}a.quadraticCurveTo(p[0][0],p[0][1],(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2),a.closePath();const[g,v,m]=A_[e],f=a.createRadialGradient(c-h*.4,u-h*.45,h*.1,c,u,h*1.1);f.addColorStop(0,g),f.addColorStop(.55,v),f.addColorStop(1,m),a.fillStyle=f,a.fill(),a.save(),a.clip();for(let _=0;_<7;_++){const x=c+(l()-.5)*h*1.4,R=u+(l()-.5)*h*1.4,w=h*(.08+l()*.16),T=a.createRadialGradient(x+w*.3,R+w*.3,0,x,R,w);T.addColorStop(0,"rgba(0,0,0,0.45)"),T.addColorStop(.8,"rgba(0,0,0,0.2)"),T.addColorStop(1,"rgba(255,255,255,0.12)"),a.fillStyle=T,a.beginPath(),a.arc(x,R,w,0,Math.PI*2),a.fill()}const M=a.createLinearGradient(c+h,u+h,c,u);M.addColorStop(0,`rgba(255,120,30,${.25+t*.5})`),M.addColorStop(.5,"rgba(255,60,10,0)"),a.fillStyle=M,a.fillRect(0,0,s,r),a.restore()}function C_(n,t,e){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);let r=e*7919+104729;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s*.58,u=a*(.16+.3*t),h=i.createRadialGradient(l,c,u*.1,l,c,u*1.25);h.addColorStop(0,"rgba(255,230,170,0.95)"),h.addColorStop(.35,"rgba(255,120,40,0.85)"),h.addColorStop(.75,"rgba(60,90,120,0.75)"),h.addColorStop(1,"rgba(20,40,70,0)"),i.fillStyle=h,i.beginPath(),i.ellipse(l,c,u*1.25,u*.62,0,0,Math.PI*2),i.fill();for(let p=0;p<10+t*14;p++){const g=o()*Math.PI*2,v=Math.sqrt(o())*u;i.strokeStyle=`rgba(255,240,220,${.35+o()*.4})`,i.lineWidth=1.2,i.beginPath(),i.arc(l+Math.cos(g)*v,c+Math.sin(g)*v*.5,1+o()*2.5,0,Math.PI*2),i.stroke()}for(let p=0;p<3;p++){const g=l+(o()-.5)*u*1.4,v=i.createLinearGradient(g,c,g,c-s*.45);v.addColorStop(0,"rgba(230,235,240,0.55)"),v.addColorStop(1,"rgba(230,235,240,0)"),i.fillStyle=v,i.beginPath(),i.ellipse(g,c-s*.2,a*.06+u*.12,s*.22,0,0,Math.PI*2),i.fill()}const d=i.createLinearGradient(l-3,0,l+3,0);d.addColorStop(0,"rgba(255,90,40,0)"),d.addColorStop(.5,"rgba(255,240,200,0.95)"),d.addColorStop(1,"rgba(255,90,40,0)"),i.fillStyle=d,i.fillRect(l-3-t*2,0,6+t*4,c)}function k_(n,t,e){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);let r=e*4211+977;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s/2,u=a*(.2+.08*t),h=110-t*90,d=i.createRadialGradient(l,c,u*.6,l,c,u*2);d.addColorStop(0,`hsla(${h},90%,55%,${.15+t*.4})`),d.addColorStop(1,`hsla(${h},90%,55%,0)`),i.fillStyle=d,i.fillRect(0,0,a,s);const p=12+Math.round(t*6);i.strokeStyle=`hsl(${h},70%,62%)`,i.fillStyle=`hsl(${h},80%,70%)`,i.lineWidth=2;for(let v=0;v<p;v++){const m=v/p*Math.PI*2+o()*.2,f=u*(1.35+o()*.25);i.beginPath(),i.moveTo(l+Math.cos(m)*u*.9,c+Math.sin(m)*u*.9),i.lineTo(l+Math.cos(m)*f,c+Math.sin(m)*f),i.stroke(),i.beginPath(),i.arc(l+Math.cos(m)*f,c+Math.sin(m)*f,2.4,0,Math.PI*2),i.fill()}const g=i.createRadialGradient(l-u*.35,c-u*.35,u*.1,l,c,u);g.addColorStop(0,`hsl(${h},70%,75%)`),g.addColorStop(.6,`hsl(${h},60%,40%)`),g.addColorStop(1,`hsl(${h},60%,18%)`),i.fillStyle=g,i.beginPath(),i.arc(l,c,u,0,Math.PI*2),i.fill();for(let v=0;v<5;v++){const m=o()*Math.PI*2,f=o()*u*.6;i.fillStyle=`hsla(${h-20},60%,25%,0.55)`,i.beginPath(),i.arc(l+Math.cos(m)*f,c+Math.sin(m)*f,u*(.1+o()*.12),0,Math.PI*2),i.fill()}}const _t=n=>document.getElementById(n),dc={rock:[0,5.3],ice:[4,6.4],boil:[4.5,7.3],plague:[0,1]},ro=1e-4,$d=.99,P_=n=>ro*Math.pow($d/ro,n/1e3),L_=n=>Math.round(Math.log(n/ro)/Math.log($d/ro)*1e3);function Pr(n){const t=n*100;return`${t<.1?ye(t,2):t<10?ye(t,1):Le(t)} %`}const hl=n=>{if(n.kind==="plague")return Math.min(1,(n.strain?.ifr??0)**.35);const[t,e]=dc[n.kind];return Math.min(1,Math.max(0,(Math.log10(n.spec.diameterM)-t)/(e-t)))};class D_{kind="rock";spec;result;preset;depthM=0;strain={r0:4,ifr:.02,travel:.5,incubH:10,infectH:30};lastOf;onChange=()=>{};seaKm3=()=>0;shownDead=0;targetDead=0;constructor(){this.preset=hc.find(a=>a.id==="city"),this.lastOf={rock:this.preset,ice:Es("ice")[1],boil:Es("boil")[1],plague:Es("plague")[2]},this.spec={...this.preset.spec},this.result=xh("rock",this.spec),_t("cats").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>this.setKind(a.dataset.kind))),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT")return;const s=Es(this.kind),r=Number(a.key);r>=1&&r<=s.length&&this.select(s[r-1]);const o={z:"rock",x:"ice",c:"boil",v:"plague"};o[a.key.toLowerCase()]&&this.setKind(o[a.key.toLowerCase()])}),_t("btnTune").addEventListener("click",()=>{_t("tune").classList.toggle("hidden"),_t("btnTune").classList.toggle("on",!_t("tune").classList.contains("hidden"))}),_t("wName").addEventListener("click",()=>_t("btnTune").click());const t=_t("sDiam"),e=_t("sVel"),i=_t("sAng");t.addEventListener("input",()=>{this.spec.diameterM=this.sliderToDiam(+t.value),this.custom()}),e.addEventListener("input",()=>{this.spec.velocityKms=+e.value,this.custom()}),i.addEventListener("input",()=>{this.spec.angleDeg=+i.value,this.custom()}),_t("sComp").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{this.spec.composition=a.dataset.v,this.custom()})),_t("sR0").addEventListener("input",a=>{this.strain.r0=+a.target.value,this.custom()}),_t("sIfr").addEventListener("input",a=>{this.strain.ifr=P_(+a.target.value),this.custom()}),_t("sTravel").addEventListener("input",a=>{this.strain.travel=+a.target.value/100,this.custom()}),Fd(()=>this.refreshText()),this.buildSlots(),this.select(this.preset)}setKind(t){t!==this.kind&&(this.kind=t,this.buildSlots(),this.select(this.lastOf[t]))}buildSlots(){const t=_t("weapons");t.innerHTML="",Es(this.kind).forEach((e,i)=>{const a=document.createElement("button");a.className="weapon",a.dataset.id=e.id,a.innerHTML='<canvas width="72" height="72"></canvas><span class="sz"></span>';const s=a.querySelector("canvas");e.kind==="boil"?C_(s,hl(e),i+3):e.kind==="plague"?k_(s,hl(e),i+3):R_(s,hl(e),e.spec.composition,i+3+(e.kind==="ice"?20:0)),a.addEventListener("click",()=>this.select(e)),t.appendChild(a)}),_t("cats").querySelectorAll("button").forEach(e=>e.classList.toggle("on",e.dataset.kind===this.kind)),_t("tune").dataset.kind=this.kind,_t("arsenal").dataset.kind=this.kind,this.refreshText()}select(t){this.preset=t,this.lastOf[t.kind]=t,this.spec={...t.spec},this.depthM=t.depthM??0,t.strain&&(this.strain={...t.strain}),document.querySelectorAll(".weapon").forEach(e=>e.classList.toggle("active",e.dataset.id===t.id)),this.syncSliders(),this.recompute()}custom(){this.preset=null,document.querySelectorAll(".weapon").forEach(t=>t.classList.remove("active")),this.syncSliders(),this.recompute()}sliderToDiam(t){const[e,i]=dc[this.kind],a=Math.pow(10,e+(i-e)*t/1e3);return a<100?Math.round(a):a<1e4?Math.round(a/10)*10:Math.round(a/1e3)*1e3}diamToSlider(t){const[e,i]=dc[this.kind];return Math.round((Math.log10(t)-e)/(i-e)*1e3)}syncSliders(){_t("sDiam").value=String(this.diamToSlider(this.spec.diameterM)),_t("sVel").value=String(this.spec.velocityKms),_t("sAng").value=String(this.spec.angleDeg),_t("sComp").querySelectorAll("button").forEach(t=>t.classList.toggle("on",t.dataset.v===this.spec.composition)),_t("vDiam").textContent=Gr(this.spec.diameterM),_t("vVel").textContent=`${this.spec.velocityKms} km/s`,_t("vAng").textContent=`${this.spec.angleDeg}°`,_t("sR0").value=String(this.strain.r0),_t("sIfr").value=String(L_(this.strain.ifr)),_t("sTravel").value=String(Math.round(this.strain.travel*100)),_t("vR0").textContent=ye(this.strain.r0,1),_t("vIfr").textContent=Pr(this.strain.ifr),_t("vTravel").textContent=Z(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`)}recompute(){this.result=xh(this.kind,this.spec,this.depthM,this.strain),this.refreshText(),this.onChange()}seaDelta(){if(!this.result.waterKm3)return 0;const t=this.seaKm3();return Is(t+this.result.waterKm3)-Is(t)}refreshText(){const t=this.result,e=this.seaDelta();document.querySelectorAll(".weapon").forEach(o=>{const l=hc.find(c=>c.id===o.dataset.id);o.querySelector(".sz").textContent=l.strain?Pr(l.strain.ifr):Gr(l.spec.diameterM),o.title=`${rl(l.id)} — ${yh(l.id)}`,o.setAttribute("aria-label",o.title)}),_t("cats").querySelectorAll("button").forEach(o=>{o.title=Z(`cat.${o.dataset.kind}`),o.setAttribute("aria-label",o.title)}),_t("wName").textContent=this.preset?rl(this.preset.id):Z("detail.custom.name"),_t("wName").title=this.preset?yh(this.preset.id):Z("detail.custom.blurb"),_t("wSize").textContent=t.kind==="plague"?`R₀ ${ye(this.strain.r0,1)}`:Gr(this.spec.diameterM);const i=By(t,e);_t("wThreat").innerHTML=Array.from({length:5},(o,l)=>`<i class="${l<i?"on":""}">${so.skull}</i>`).join(""),_t("wThreat").title=`${Z("detail.threat")}: ${Z(`threat.${i}`)}`,_t("wThreat").dataset.level=String(i);const a=`${Ui(Math.abs(t.waterKm3))} km³`;t.kind==="rock"?_t("wCmp").textContent=`${Z(`comp.${this.spec.composition}`)} · ${Iy(t.energyMt)}`:t.kind==="ice"?_t("wCmp").textContent=Z("detail.ice",{vol:a,sea:Di(e)}):t.kind==="boil"?_t("wCmp").textContent=Z("detail.boil",{vol:a,sea:Di(e)}):_t("wCmp").textContent=Z("detail.plague",{ifr:Pr(this.strain.ifr),toll:Ui((t.toll??0)*un)});let s;t.kind==="plague"?s=[[Z("tune.r0"),ye(this.strain.r0,1),"c3"],[Z("tune.ifr"),Pr(this.strain.ifr),"c1"],[Z("tune.travel"),Z(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`),""],[Z("stat.toll"),Ui((t.toll??0)*un),"c2"]]:t.kind==="boil"?s=[[Z("stat.boiled"),a,"c3"],[Z("stat.sea"),Di(e),""],[Z("stat.energy"),js(t.energyMt),""],[Z("stat.scald"),Ua(t.thermalR),"c3"]]:(s=[[Z("stat.energy"),js(t.energyMt),""],t.airburst?[Z("stat.airburst"),Z("stat.airburstAlt",{alt:Le(t.burstAltKm)}),""]:[Z("stat.crater"),Ua(t.craterR*2),"c1"],[Z("stat.collapse"),Ua(t.blastR),"c2"],[Z("stat.fire"),Ua(t.thermalR),"c3"]],t.kind==="ice"?s.push([Z("stat.water"),a,""],[Z("stat.sea"),Di(e),""]):s.push([Z("stat.glass"),Ua(t.lightR),"c4"],[Z("stat.quake"),`M${ye(Math.max(0,t.magnitude),1)}`,""]));let r=s.map(([o,l,c])=>`<div class="${c}"><span>${o}</span><b>${l}</b></div>`).join("");t.globalKill>.01&&(r+=`<div class="wide">${Z(t.kind==="boil"?"stat.steam":"stat.winter",{pct:Le(t.globalKill*100)})}</div>`),_t("stats").innerHTML=r}setPopulation(t,e,i,a,s,r){_t("pop").textContent=Le(t),this.targetDead=e,_t("citiesLost").textContent=String(a),_t("impactCount").textContent=String(s),_t("winter").classList.toggle("hidden",!r),_t("deadBar").style.width=`${Math.min(100,e/i*100)}%`}setSea(t,e){const i=_t("seaGauge"),a=Math.abs(t)>=.05||Math.abs(e)>=.05;if(i.classList.toggle("hidden",!a),!a)return;const s=e>t+.05?"▲":e<t-.05?"▼":"";i.querySelector("b").textContent=`${Di(t)} ${s}`.trim(),i.classList.toggle("rising",s==="▲"),i.classList.toggle("falling",s==="▼")}setTemp(t){const e=_t("tempGauge"),i=Math.abs(t)>=.5;e.classList.toggle("hidden",!i),i&&(e.querySelector("b").textContent=no(t),e.classList.toggle("cold",t<0))}setSun(t){const e=_t("sunGauge"),i=t<.9;e.classList.toggle("hidden",!i),i&&(e.querySelector("b").textContent=`${Math.round(t*100)} %`)}setSick(t){const e=_t("sickGauge");e.classList.toggle("hidden",t<1),t>=1&&(e.querySelector("b").textContent=Ui(t))}get weaponName(){return this.preset?rl(this.preset.id):Z("detail.custom.name")}tick(t){if(this.shownDead!==this.targetDead){const e=this.targetDead-this.shownDead;this.shownDead+=e*Math.min(1,t*3)+Math.sign(e),Math.abs(this.targetDead-this.shownDead)<2&&(this.shownDead=this.targetDead),_t("dead").textContent=Le(Math.max(0,this.shownDead))}}dateText="";setDate(t){const e=new Date(t),i=In()==="fi",a=e.toLocaleDateString(i?"fi-FI":"en-GB",{day:"numeric",month:i?"numeric":"short",year:"numeric"}),s=e.toLocaleTimeString(i?"fi-FI":"en-GB",{hour:"2-digit",minute:"2-digit"}),r=i?`${a} klo ${s}`:`${a} · ${s}`;r!==this.dateText&&(this.dateText=r,_t("worldDate").textContent=r)}setReadout(t){_t("readout").textContent=t}log(t,e="impact"){const i=document.createElement("div");i.className=`entry ${e}`,i.innerHTML=t;const a=_t("log");for(a.prepend(i);a.children.length>4;)a.lastElementChild.remove();setTimeout(()=>{i.style.opacity="0"},8e3),setTimeout(()=>i.remove(),9e3)}flash(t){const e=_t("flash");e.style.transition="none",e.style.opacity=String(Math.min(.95,t)),e.offsetWidth,e.style.transition=`opacity ${.6+t*1.5}s ease-out`,e.style.opacity="0"}}class I_{track=document.getElementById("tickerTrack");viewport=this.track.parentElement;tag=document.getElementById("ticker");pending=[];onTap=null;constructor(){this.track.addEventListener("click",t=>{const e=t.target.closest(".tick[data-lat]");!e||!this.onTap||(e.classList.add("tapped"),this.onTap(Number(e.dataset.lat),Number(e.dataset.lon)))})}offset=0;breakingT=0;push(t,e=!1,i){e?this.pending.unshift({text:t,breaking:e,where:i}):this.pending.push({text:t,breaking:e,where:i}),this.pending.length>12&&(this.pending.length=12)}refreshTag(){document.getElementById("tickerTag").textContent=Z(this.tag.classList.contains("is-breaking")?"ticker.breaking":"ticker.tag")}clear(){this.pending=[],this.track.innerHTML="",this.offset=this.viewport.clientWidth}update(t){const e=this.viewport.clientWidth;this.track.childElementCount===0&&(this.offset=Math.max(this.offset,e*.6));const i=this.offset+this.track.scrollWidth;if(this.pending.length&&i<e-30){const l=this.pending.shift(),c=document.createElement("span");c.className=`tick${l.breaking?" breaking":""}`,c.textContent=l.text,l.where&&(c.dataset.lat=String(l.where.lat),c.dataset.lon=String(l.where.lon),c.title=Z("ticker.fly")),this.track.childElementCount===0&&(this.offset=e),this.track.appendChild(c),l.breaking&&(this.breakingT=6)}const a=this.pending.some(l=>l.breaking),s=(70+Math.min(4,this.pending.length)*25)*(a?3:1);this.offset-=s*t;const r=this.track.firstElementChild;r&&this.offset+r.offsetWidth<0&&(this.offset+=r.offsetWidth,r.remove()),this.track.style.transform=`translate3d(${this.offset.toFixed(1)}px,0,0)`,this.breakingT=Math.max(0,this.breakingT-t);const o=this.breakingT>0;o!==this.tag.classList.contains("is-breaking")&&(this.tag.classList.toggle("is-breaking",o),this.refreshTag())}}class U_{constructor(t,e,i){this.impacts=t,this.describe=e,this.onEngage=i;const a=this.modal.querySelector(".ticks");for(let s=0;s<12;s++){const r=s/12*Math.PI*2,o=document.createElementNS("http://www.w3.org/2000/svg","line");o.setAttribute("x1",String(50+Math.cos(r)*38)),o.setAttribute("y1",String(50+Math.sin(r)*38)),o.setAttribute("x2",String(50+Math.cos(r)*43)),o.setAttribute("y2",String(50+Math.sin(r)*43)),a.appendChild(o)}this.slider.addEventListener("input",()=>this.select(+this.slider.value)),document.getElementById("tmCancel").addEventListener("click",()=>this.close()),this.modal.addEventListener("click",s=>{s.target===this.modal&&this.close()}),this.engage.addEventListener("click",()=>{const s=+this.slider.value;s>=this.n||(this.close(),this.onEngage(s))})}modal=document.getElementById("timeMachine");list=document.getElementById("tmList");slider=document.getElementById("tmSlider");target=document.getElementById("tmTarget");engage=document.getElementById("tmEngage");n=0;open(){const t=this.impacts();this.n=t.length,this.list.innerHTML="";const e=(i,a,s="")=>{const r=document.createElement("button");r.className=`tm-row ${s}`,r.dataset.k=String(i),r.innerHTML=a,r.addEventListener("click",()=>this.select(i)),this.list.appendChild(r)};e(0,`<span class="dot"></span>${Z("tm.pristine")}`,"pristine"),t.forEach((i,a)=>e(a+1,`<span class="dot"></span>${Z("tm.entry",{n:a+1,where:this.describe(i)})}`)),this.slider.max=String(this.n),this.slider.disabled=this.n===0,this.select(Math.max(0,this.n-1)),this.n===0&&(this.target.textContent=Z("tm.empty")),this.modal.classList.remove("hidden"),this.list.lastElementChild?.scrollIntoView({block:"nearest"})}close(){this.modal.classList.add("hidden")}select(t){this.slider.value=String(t),this.list.querySelectorAll(".tm-row").forEach(a=>{const s=+a.dataset.k;a.classList.toggle("erased",s>t),a.classList.toggle("sel",s===t)});const e=t===0?Z("tm.pristine"):Z("tm.before",{n:t+1});this.target.textContent=this.n===0?Z("tm.empty"):Z("tm.target",{label:e}),this.engage.disabled=t>=this.n;const i=this.modal.querySelector(".h1");i&&(i.style.transform=`rotate(${-(this.n-t)*40}deg)`)}labelFor(t){return t===0?Z("tm.pristine"):Z("tm.before",{n:t+1})}}function N_(n){return n>7e3?1/0:n>3500?12e6:n>1800?4e6:n>900?15e5:n>350?5e5:0}class F_{root=document.createElement("div");els=new Map;order;v=new P;camDir=new P;placed=[];lang="";timer=0;hud=[];constructor(t){this.root.id="cityLabels",document.getElementById("stage").after(this.root),this.order=[...t].sort((e,i)=>i.pop0-e.pop0)}el(t){let e=this.els.get(t);return e||(e=document.createElement("div"),e.className="clabel",e.innerHTML="<i></i><span></span>",this.root.appendChild(e),this.els.set(t,e)),e}update(t,e,i,a,s,r){this.timer-=t;const o=this.timer<=0||this.lang!==In();o&&(this.timer=.5,this.lang=In(),this.hud=["ticker","status","btnMenu","menu","arsenal","log"].flatMap(d=>{const p=document.getElementById(d);if(!p||p.classList.contains("hidden"))return[];const g=d==="log"&&p.lastElementChild?p.lastElementChild.getBoundingClientRect():p.getBoundingClientRect(),v=d==="log"&&p.firstElementChild?p.firstElementChild.getBoundingClientRect().top:g.top;return g.width>0?[{x0:g.left-4,y0:v-4,x1:g.right+4,y1:g.bottom+4}]:[]}));const l=N_(i),c=e.position.length();this.camDir.copy(e.position).normalize();const u=At/c;this.placed.length=0,this.placed.push(...this.hud);let h=0;for(const d of this.order){const p=this.els.get(d),g=()=>{p&&p.style.display!=="none"&&(p.style.display="none")};if(d.pop0<l||h>=60){g();continue}if(d.dir.dot(this.camDir)<u+.01){g();continue}if(this.v.copy(d.dir).multiplyScalar(At+.5).project(e),this.v.z>1||Math.abs(this.v.x)>1.05||Math.abs(this.v.y)>1.05){g();continue}const v=(this.v.x*.5+.5)*a,m=(-this.v.y*.5+.5)*s,f=In()==="fi"?d.nameFi:d.name,M=f.length*7.5+22,_=18,x={x0:v-6,y0:m-_/2,x1:v-6+M,y1:m+_/2};if(this.placed.some(w=>x.x0<w.x1&&x.x1>w.x0&&x.y0<w.y1&&x.y1>w.y0)){g();continue}this.placed.push(x),h++;const R=this.el(d);if(o||R.style.display==="none"){const w=d.alive/d.pop0,T=r(d)>.5?"drowned":w<.05?"dead":w<.6?"hurt":"";R.className=`clabel ${T}`,R.querySelector("span").textContent=f,R.classList.toggle("big",d.pop0>=8e6)}R.style.display="",R.style.transform=`translate(${v.toFixed(1)}px, ${m.toFixed(1)}px)`}}setVisible(t){this.root.style.display=t?"":"none"}}const Lt={en:"President",fi:"presidentti"},Xt={en:"Prime Minister",fi:"pääministeri"},Dh={en:"Chancellor",fi:"liittokansleri"},O_={en:"King",fi:"kuningas"},Ih={en:"Emir",fi:"emiiri"},B_={US:Lt,BR:Lt,MX:Lt,AR:Lt,CO:Lt,PE:Lt,CL:Lt,VE:Lt,EC:Lt,UY:Lt,CU:Lt,FR:Lt,KR:Lt,PH:Lt,ID:Lt,EG:Lt,NG:Lt,TR:Lt,RU:Lt,IR:Lt,ZA:Lt,KE:Lt,UA:Lt,FI:Lt,CN:Lt,TW:Lt,AO:Lt,TZ:Lt,UG:Lt,GH:Lt,SN:Lt,CI:Lt,DZ:Lt,ZM:Lt,ZW:Lt,CD:Lt,AF:Lt,UZ:Lt,KZ:Lt,BY:Lt,LK:Lt,MG:Lt,SD:{en:"General",fi:"kenraali"},MM:{en:"Junta leader",fi:"juntan johtaja"},JP:Xt,IN:Xt,GB:Xt,PK:Xt,TH:Xt,MY:Xt,ES:Xt,CA:Xt,AU:Xt,IT:Xt,IL:Xt,NL:Xt,SE:Xt,NO:Xt,DK:Xt,BD:Xt,GR:Xt,PT:Xt,NZ:Xt,HU:Xt,PL:Xt,CZ:Xt,BE:Xt,NP:Xt,SG:Xt,VN:Xt,ET:Xt,IQ:Xt,RO:Xt,MN:Xt,EE:Xt,LV:Xt,LT:Xt,IS:Xt,IE:{en:"Taoiseach",fi:"pääministeri"},DE:Dh,AT:Dh,MA:O_,SA:{en:"Crown Prince",fi:"kruununprinssi"},QA:Ih,KW:Ih,AE:Lt,KP:{en:"Supreme Leader",fi:"korkein johtaja"},HK:{en:"Chief Executive",fi:"hallintojohtaja"},CH:{en:"Federal Council",fi:"liittoneuvosto"}},z_={US:"PBS NewsHour",GB:"BBC",FI:"Yle",SE:"SVT",NO:"NRK",DK:"DR",IS:"RÚV",EE:"ERR",DE:"Tagesschau",AT:"ORF",CH:"SRF",FR:"France 24",BE:"RTBF",NL:"NOS",IE:"RTÉ",ES:"RTVE",PT:"RTP",IT:"RAI",GR:"ERT",PL:"TVP",CZ:"ČT24",HU:"M1",RO:"TVR",UA:"Suspilne",RU:"Channel One",BY:"Belarus-1",TR:"TRT",JP:"NHK",KR:"KBS",KP:"KCTV",CN:"CCTV",HK:"RTHK",TW:"PTS",IN:"Doordarshan",PK:"PTV",BD:"BTV",LK:"Rupavahini",NP:"NTV",TH:"Thai PBS",VN:"VTV",MY:"RTM",SG:"CNA",ID:"TVRI",PH:"PTV-4",AU:"ABC",NZ:"RNZ",CA:"CBC",MX:"Canal Once",BR:"TV Brasil",AR:"TV Pública",CL:"TVN",CO:"RTVC",PE:"TV Perú",VE:"VTV Venezuela",EC:"Ecuador TV",UY:"TNU",CU:"Cubavisión",EG:"Nile TV",SA:"Al Arabiya",AE:"Dubai TV",QA:"Al Jazeera",KW:"KTV",IQ:"Al Iraqiya",IR:"IRIB",IL:"Kan",MA:"2M",DZ:"EPTV",NG:"NTA",GH:"GBC",KE:"KBC",ET:"EBC",ZA:"SABC",TZ:"TBC",UG:"UBC",ZW:"ZBC",ZM:"ZNBC",AO:"TPA",SN:"RTS",CI:"RTI",CD:"RTNC",SD:"Sudan TV",MG:"TVM",AF:"RTA",UZ:"Uzbekistan 24",KZ:"Khabar",MN:"MNB",MM:"MRTV",LV:"LSM",LT:"LRT"},H_={en:"Head of state",fi:"valtionpäämies"},V_={en:"State TV",fi:"Valtion tv"},G_={plagueZero:['Mystery illness in {city}: doctors report a fever "unlike anything we have seen"',"{city} hospital isolates traveller with unknown virus — staff told not to speak to press",'"{virus}"? Leaked lab memo names new pathogen found in {city}','{country} health ministry: "No cause for alarm" over cluster of cases in {city}',"Patient zero? Airport cleaner in {city} is first known case of {virus}"],plagueSpread:["{virus} reaches {city} — first case linked to a flight from {second}","{city} confirms {virus} infection; {country} closes schools","Passengers from {second} quarantined at {city} airport, but the virus is already out","{country} reports first {virus} cases in {city}. Masks sold out within an hour",'"We thought we had more time": {city} mayor as {virus} arrives from {second}'],plagueCity:["{city} OVERWHELMED: hospitals turn people away as {virus} deaths reach {dead}","Mass graves dug in the parks of {city}; {country} army takes over funerals","Streets of {city} empty — the only traffic is ambulances. {dead} dead of {virus}","{refuge} closes its roads to refugees from plague-stricken {city}","Night falls on {city} and the lights stay off: whole districts abandoned to {virus}"],plagueWave:["{virus} PANDEMIC: {sick} infected worldwide, {dead} dead","WHO: {virus} now in every continent. {sick} sick, no vaccine in sight","Global economy halts as {sick} lie ill with {virus}; supply chains collapse","Airlines ground every flight on Earth. Too late: {sick} already infected"],plagueEnd:["{virus} burns out — survivors count {dead} dead and bury them in silence","Last {virus} patient in {city} discharged. The world is quiet now","Plague over: {dead} gone. Scientists still cannot explain where {virus} came from"],iceStrike:["ICE MOON SHATTERS over the {ocean}: {vol} of meltwater will raise every sea by {sea}","Hail the size of houses falls near {city} — scientists warn the seas will rise {sea}",'"It is just water," insists {country} official as {vol} of alien ice rains down near {city}',"Astronomers confirm the slush cloud over the {ocean} was a moon. Coastal {country} told to pack","Insurers suspend flood cover worldwide after ice strike near {city}"],boilStart:["{ocean} BOILING: steam column off {city} rises above the jet stream","Beam from orbit turns the sea off {city} into soup — {vol} of water gone as steam",'Fishing fleet of {country} returns with a pre-cooked catch. Ministry: "We did not do this"','Sauna weather in {city}: 100 % humidity, sea surface "rolling like a pot"','Shipping lanes in the {ocean} closed: "The water is literally boiling," says coast guard'],seaRise:["SEA LEVEL {sea}: waves lap at the doors of {city}","Seas now {sea} above normal — {country} moves its parliament to higher ground",'Beachfront property in {city} is now just "front". Sea level: {sea}',"Mass exodus from {city} as the tide stops going out. Sea level: {sea}","Atlases reprinted worldwide as the sea reaches {sea}; {country} loses its coast"],seaFall:["Sea level {sea}: ships in the harbour of {city} sit on mud","The {ocean} retreats — {city} wakes up kilometres from the coast","{country} claims the newly dry seabed. Neighbours object. Sea level: {sea}","Treasure hunters swarm the exposed seafloor off {city} (sea level {sea})","Port of {city} declared an inland city after the sea drops to {sea}"],shelfDry:["Ice Age déjà vu: you can now walk from {city} across the dry continental shelf","Land bridges return! Sea level {sea} exposes the shelves off {country}","Oil rigs off {country} now stand in a desert of salt and mud"],waterWorld:["WATER WORLD: with the sea at {sea}, only the peaks of {country} remain above the waves","The last dry land in {country} is a ridge of rock. Sea level {sea}","Humanity's remaining {alive} cling to mountaintops as the sea reaches {sea}"],dryWorld:["THE OCEANS ARE GONE. The last puddle of the {ocean} boiled off at {sea}","From orbit, Earth looks like Mars: salt plains where the {ocean} used to be","Survivors gaze into the empty {ocean} basin — 11 km deep and bone dry"],cityFlooded:["{city} GOES UNDER: {dead} drowned as the sea pours into the streets","Water closes over {city} — {country} declares the city lost","Divers report the skyline of {city} is now a reef. {dead} dead","Last boat leaves {city} as the sea reaches the rooftops","{refuge} braces for refugees from drowned {city}"],tsunamiHit:["TSUNAMI REACHES {city}: {runup}-metre wave sweeps the waterfront, {dead} dead","Wall of water from {ocean} strikes {city} — streets turn into rivers, {dead} drowned","{city} hit by {runup} m wave hours after the impact; {country} coast guard overwhelmed","Harbour of {city} emptied seconds before the wave arrived. {dead} did not make it","Aerial footage: {city} lowlands under water after {runup} m tsunami"],foreshadow:['{media}: amateur astronomers near {city} film "a new star that keeps getting brighter"',"Dogs howling across {city} tonight; owners baffled",'{city} observatory requests "urgent call" with {country} defence ministry','Strange light in the sky over {city} — "probably a weather balloon", officials say','{media} interrupts broadcast: object on approach "may" be heading toward {country}'],afterHours:['{media} LIVE: rescue teams reach the edge of the {city} zone; "nothing left to search"',"{leader} of {country} lands near {city}, tours the devastation by helicopter","Hours after the strike, fires still burn around {city}. Toll revised to {dead}","Blood banks in {refuge} run dry as survivors from {city} arrive",'Phone networks around {city} collapse under the weight of a million "are you alive?" messages'],afterDay:["{country} declares a national day of mourning for {city}","The day after: {media} shows the first ground images of what used to be {city}",'{leader} of {country}: "We will rebuild {city}". Engineers: "Rebuild it where?"',"Death toll for {city} revised again: {dead}. Search teams stand down","World sends aid to {country}; first planes land in {refuge}"],afterWeek:["One week on: tent cities around {refuge} house the survivors of {city}",'Crater tours near {city} sold out; officials in {country} "disgusted but interested"',"{media} documentary on the {city} strike breaks viewing records",'Insurers rule {city} strike an "act of villain", refuse all claims',"{leader} of {country} unveils a memorial for {city}. It is very large. So was the rock."],coldSnap:["Snow in July: {city} wakes up to frost as the world cools by {temp}","Harvests fail across {country} under a sky that never clears",'{media}: "Wear everything you own." {city} records its coldest summer day ever',"Supermarkets in {city} ration bread as the impact winter bites ({temp})"],deepFreeze:["THE LONG NIGHT: world temperature {temp}; the sea freezes at {city}",'Glaciers creep down the valleys around {city}. Scientists: "This is an ice age"',"{leader} of {country} orders every forest cut for firewood","Polar bears seen walking south past {city}"],heatWave:["Steam greenhouse: the world is {temp} warmer and {city} swelters","Crops wither in {country}; reservoirs around {city} turn to cracked mud","{media}: tarmac melts in {city}, trains halted as rails buckle","Air conditioners sold out from {city} to {refuge}"],scorch:["HOTHOUSE EARTH: {temp} and rising; {city} evacuated to the mountains","Forests burn on every continent; the sky over {city} is orange at noon","Nights in {city} no longer cool below 40 °C. {leader} of {country} declares a state of emergency","The tropics are uninhabitable, say scientists. {country} begins moving north"],iceMelt:["The ice caps are going: the sea has reached {sea}; {city} builds walls","Greenland is turning green. Sea level {sea} and climbing","Antarctic ice shelves collapse one after another; {city} harbour floods at every tide","Mapmakers give up: coastlines redrawn weekly as the sea passes {sea}"],cityDirect:["{city} WIPED OFF THE MAP: {energy} impact leaves {dead} dead","Direct hit on {city} — {country} declares national emergency as death toll reaches {dead}",'"There is no {city} anymore," says shaken {country} official after {energy} strike',"{crater}-wide crater now sits where downtown {city} used to be","Sirens fall silent in {city}: {dead} feared dead after rock from space hits the city centre","Satellite images show {city} reduced to ash; {country} begs the world for help","{media} loses contact with its {city} studio mid-sentence. {dead} feared dead"],cityNight:["{city} hit at {time} local time — most of the {dead} victims were asleep","Night turns to day over {city} as {energy} fireball strikes at {time}",'Insomniacs in {city} report "a second sun" seconds before impact. {dead} dead'],cityNear:["Impact {dist} km from {city}: {dead} killed, windows shattered across {country}","{city} survives — barely. Strike {dist} km away kills {dead}","Shockwave rolls into {city} from impact site {dist} km away; {dead} dead","Residents of {city} watched the fireball from their balconies. {dead} did not survive",'"We heard it before we saw it": {city} shaken by strike {dist} km out of town'],rural:["Remote {country} struck: villages near {city} flattened, {dead} dead",'Farmers {dist} km from {city} report "the sky fell". Rescue teams count {dead} dead',"Countryside of {country} ablaze after impact; {city} braces for refugees"],ocean:["Rock plunges into {ocean} — steam column visible from orbit","{ocean} boils as {energy} impactor hits open water",'Ships report "a wall of water" after impact in {ocean}',"Fishermen in {ocean} witness the sea open up; coastal alarms ring in {city}"],harmless:['Fireball over {country} lights up the night; experts say "nothing to worry about"','Meteorite near {city} damages one (1) shed. Owner "furious"',"{city} residents film spectacular bolide — videos rack up millions of views","Small space rock lands {dist} km from {city}; local museum already bidding"],airburstShow:["Sky explodes over {city}: airburst visible from {second}","Every window in {city} shattered by {energy} blast high above the clouds","Dashcams across {country} capture fireball streaking toward {city}"],landmark:["{landmark} is gone. {city} mourns its most famous sight","Last photo of {landmark} taken seconds before impact goes viral",'Tourists who visited {landmark} last week "deeply unsettled"',"UNESCO confirms: {landmark} no longer exists"],repeat:['{country} struck again — {hits} impacts so far. "Why us?" asks the nation',"Again?! {country} reels from yet another strike, this time near {city}",'Experts baffled: {country} appears to be "specifically targeted"'],global:["GLOBAL CATASTROPHE: debris re-entry sets skies on fire across the planet","Sun disappears behind soot; crops failing worldwide","UN emergency session cancelled — nobody could make it",'Scientists confirm "impact winter"; humanity has months, not years'],extinction:["Last radio station on Earth signs off",'Remaining humans: {alive}. Experts: "This is fine" (experts deceased)',"Cockroaches announce provisional government"],fires:["Firestorm engulfs what remains of {city}; smoke reaches {refuge}","Fire brigades from across {country} unable to approach the burning zone near {city}","Ash falls like snow over {refuge} as {city} burns",'Satellites see the fires of {city} from space — "like a second sunset"'],refugees:["Highways jammed as survivors flee {city} toward {refuge}","{refuge} opens schools and stadiums to survivors of {city}","Refugee crisis: {refuge} population swells overnight",'Mayor of {refuge}: "We will take everyone. Please stop dropping rocks."'],markets:["Stock markets plunge {drop} % — insurers and real estate in free fall",'Shares in umbrella makers soar after "rocks from the sky" panic',"{country} currency collapses; gold, bunkers and canned beans at record highs",'Investors flee to "safe asset": bunkers in Finnish bedrock'],expert:['{expert}: "Energy release was about {energy}. Nothing natural behaves like this."','{expert} on the {city} strike: "The trajectory was deliberate. Someone is aiming."','{expert}: "If it had been {diam} wider, we would not be having this conversation."','{expert} warns: "The next one could be bigger. Do not ask how I know."'],politics:["{country} president addresses nation from undisclosed bunker",'{leader} of {country} cancels all appointments, "including the one with destiny"',"{media} asks {leader} of {country} if the government saw it coming. Long silence.",'Opposition blames {country} government for "failing to stop space rocks"',"Emergency summit on asteroid defence ends without agreement on lunch",'World leaders demand Dr. Chaos "stop immediately"; Dr. Chaos declines'],social:["#PrayFor{tag} trending worldwide","Influencer livestreams the {city} impact, gains 2 million followers, loses house",'"Was this AI?" — conspiracy videos about {city} flood social media','Memes about {city} strike "too soon", says everyone'],quake:["Magnitude {mag} shock felt as far as {refuge}","Seismographs worldwide record {city} impact as M{mag} earthquake","Buildings sway in {refuge} — M{mag} tremor follows the strike"],tsunami:["TSUNAMI WARNING for coasts near {city} after {ocean} impact","Wave heading for {city}; residents ordered to higher ground",'Ocean recedes from beaches near {city} — "run," says coast guard'],crater:["New {crater} crater near {city} already listed on tourist maps",'Geologists queue at the {city} crater: "A once-in-a-lifetime opportunity"','Locals name the crater near {city} "Chaos Hole"'],animals:["Birds fled {city} minutes before impact, wildlife experts say","Zoo animals from {city} spotted roaming the highways toward {refuge}","Dog in {refuge} has howled toward {city} since the impact"],sports:['{city} derby postponed "indefinitely"',"Olympic committee quietly removes {city} from future host list","{country} league suspended; stadium now a crater"],conspiracy:['Online theory: "{city} never existed anyway"','Flat-Earthers explain {city} impact: "it slid off the edge"','Forum user claims to have predicted {city} strike "in a dream"'],insurance:['Insurers in {country}: asteroid damage "an act of Dr. Chaos", not covered',"Home insurance premiums near {refuge} up 4,000 %"],neighbor:["{second} also hit hard: rescuers overwhelmed","Damage reports from {second} as blast wave spreads","Hospitals in {second} at capacity treating burn victims"],winter:["Snow in July: soot from the {city} strike circles the globe","Temperatures fall worldwide; harvests fail across {country}",'Grey skies over {refuge} for the third day — "we have forgotten the colour blue"'],calm:['Scientists insist the sky is "perfectly safe"',"Local cat elected mayor in small Finnish village","World population hits {alive}; demographers pleased",'Astronomers report "unusually busy" asteroid traffic, call it coincidence',"Weather: sunny, with a negligible chance of meteors","New study: people who look up more often are happier"],uneasy:["Sales of telescopes up 900 %",'Survey: 64 % of people now "look up nervously" several times a day','Planetary defence agency asks for budget increase "right now, please"',"Who is Dr. Chaos? Interpol releases blurry photo",'Helmet sales skyrocket despite experts calling them "useless against asteroids"'],panic:['Governments urge citizens to "stay indoors and think positive thoughts"',"Bunker prices exceed those of islands",'Billionaires race to Mars; rocket launch window "suddenly very popular"',"{pct} % of humanity lost. Remaining population: {alive}","Churches, mosques and temples report record attendance"],endtimes:["This may be the last broadcast. It was a pleasure, Earth.","Survivors: {alive}. The planet is quiet.","Final weather report: ash, followed by more ash"],lore:[`Dr. Chaos's former landlord: "Always paid rent on time. Very polite."`,`Dr. Chaos's mother: "He was such a quiet boy"`,'Leaked Dr. Chaos memo reveals plans for "Phase Two"','Dr. Chaos spotted buying "very large magnets" online',`Dr. Chaos's old school: "He failed astronomy. Out of spite, apparently."`],rewind:['Strange déjà vu reported worldwide; {city} residents "remember dying"',"Physicists baffled as crater near {city} vanishes overnight",'Calendars disagree: millions report "losing a day"']},W_={plagueZero:['Arvoitustauti: {city} – lääkärit kertovat kuumeesta, "jollaista ei ole ennen nähty"',"{city}: sairaala eristi matkustajan tuntemattoman viruksen takia – henkilökuntaa kielletty puhumasta","Vuotanut laboratoriomuistio nimeää uuden taudinaiheuttajan: {virus}. Löytöpaikka {city}",'{country}: terveysministeriön mukaan tautiryppäs ei anna "aihetta huoleen". Kaupunki: {city}',"Potilas nolla? Lentokentän siivooja on ensimmäinen tunnettu {virus}-tapaus. Kaupunki: {city}"],plagueSpread:["Tauti saapui: {city} – {virus} tuli lennolla kaupungista {second}","{city} vahvistaa tartunnan ({virus}). {country} sulkee koulut","Lennon matkustajat karanteeniin, mutta virus on jo liikkeellä. Kaupunki: {city}","{country}: ensimmäiset {virus}-tapaukset todettu, kaupunki {city}. Maskit loppuivat tunnissa",'"Luulimme, että meillä on enemmän aikaa": pormestari, {city}. Tartunta tuli kaupungista {second}'],plagueCity:["ROMAHDUS: {city} – sairaalat käännyttävät ihmisiä, kuolleita jo {dead}","Joukkohautoja kaivetaan puistoihin, {city}. {country}: armeija hoitaa hautajaiset","Kadut tyhjenivät: {city} – liikkeellä vain ambulansseja. Kuolleita {dead}","{refuge} sulkee tiensä pakolaisilta. Ruton runtelema kaupunki: {city}","Yö laskeutuu ja valot pysyvät sammuksissa: {city} – kokonaisia kaupunginosia hylätty"],plagueWave:["PANDEMIA: {virus} – {sick} tartunnan saanutta maailmalla, {dead} kuollutta","WHO: {virus} on nyt kaikilla mantereilla. Sairaita {sick}, rokotetta ei näköpiirissä","Maailmantalous pysähtyi, sairaita {sick}. Toimitusketjut romahtavat","Lentoyhtiöt maadoittavat kaikki koneet. Liian myöhään: tartunnan saaneita jo {sick}"],plagueEnd:["Rutto hiipui ({virus}). Eloonjääneet laskevat {dead} kuollutta ja hautaavat heidät hiljaisuudessa","Viimeinen potilas kotiutettu, {city}. Maailma on nyt hiljainen","Rutto on ohi: {dead} menehtyi. Tutkijat eivät vieläkään tiedä, mistä {virus} tuli"],iceStrike:["JÄÄKUU HAJOSI, kohde {ocean}: {vol} sulamisvettä nostaa kaikkia meriä {sea}","Talon kokoisia rakeita, lähin kaupunki {city} – tutkijat varoittavat: meret nousevat {sea}",'"Se on vain vettä", vakuuttaa viranomainen. {country}: {vol} avaruusjäätä satoi taivaalta',"Tähtitieteilijät vahvistavat: sohjopilvi oli kuu. {country}: rannikon asukkaita kehotetaan pakkaamaan","Vakuutusyhtiöt lopettavat tulvaturvan maailmanlaajuisesti. Jääisku osui lähelle: {city}"],boilStart:["MERI KIEHUU: {ocean} – höyrypatsas nousee yli suihkuvirtauksen. Lähin kaupunki {city}","Säde avaruudesta keitti meren keitoksi. {city}: {vol} vettä haihtui höyrynä",'Kalastuslaivasto palasi valmiiksi keitetyn saaliin kanssa. {country}: "Emme tehneet tätä"','Saunasää: {city} – ilmankosteus 100 %, merenpinta "kuplii kuin kattila"','Laivareitit suljettu, alue {ocean}: "Vesi kirjaimellisesti kiehuu", sanoo rannikkovartiosto'],seaRise:["MERENPINTA {sea}: aallot loiskivat ovilla. Kaupunki: {city}","Meri on nyt {sea} normaalin yläpuolella. {country} siirtää parlamenttinsa korkeammalle","{city}: rantatonteilta puuttuu nyt ranta. Merenpinta {sea}","Joukkopako: {city} – laskuvesi ei enää tule. Merenpinta {sea}","Kartastot painetaan uusiksi, meri on {sea}. {country} menetti rannikkonsa"],seaFall:["Merenpinta {sea}: laivat seisovat mudassa. Satamakaupunki: {city}","Meri vetäytyy ({ocean}). {city} heräsi kilometrien päästä rannasta","{country} julisti kuivuneen merenpohjan omakseen. Naapurit vastustavat. Merenpinta {sea}","Aarteenetsijät parveilevat paljastuneella merenpohjalla. {city}: merenpinta {sea}","Satama julistettiin sisämaakaupungiksi meren laskettua tasolle {sea}. Kaupunki: {city}"],shelfDry:["Jääkauden déjà vu: kaupungista {city} voi nyt kävellä kuivaa mannerjalustaa pitkin","Maasillat palasivat! Merenpinta {sea} paljasti mannerjalustat. {country} kasvoi","Öljynporauslautat seisovat suola- ja mutaerämaassa. {country} ihmettelee"],waterWorld:["VESIMAAILMA: meri on {sea}. {country}: vain vuorenhuiput ovat pinnan yläpuolella","Viimeinen kuiva maa on kallioharjanne. {country}: merenpinta {sea}","Ihmiskunnan jäljellä olevat {alive} takertuvat vuorenhuippuihin. Merenpinta {sea}"],dryWorld:["VALTAMERET OVAT POISSA. Viimeinen lätäkkö haihtui: {ocean}, merenpinta {sea}","Kiertoradalta Maa näyttää Marsilta: suola-aavikkoa siellä, missä oli {ocean}","Eloonjääneet tuijottavat tyhjää allasta – {ocean} on 11 kilometriä syvä ja rutikuiva"],cityFlooded:["VEDEN ALLE: {city} – {dead} hukkui meren tulvahtaessa kaduille","Vesi sulkeutui kaupungin ylle. {country}: {city} on menetetty","Sukeltajat: {city} on nyt riutta. Kuolleita {dead}","Viimeinen vene lähti, vesi ylsi katoille. Kaupunki: {city}","{refuge} valmistautuu pakolaisiin. Hukkunut kaupunki: {city}"],tsunamiHit:["TSUNAMI SAAPUI: {city} – {runup} metrin aalto pyyhkäisi rantakadut, {dead} kuollutta","Vesiseinä iski kaupunkiin {city} – kadut muuttuivat joiksi, {dead} hukkui","{city}: {runup} metrin aalto iski tunteja iskun jälkeen. {country}: rannikkovartiosto ylikuormitettu","{city}: satama tyhjeni sekunteja ennen aaltoa. {dead} ei ehtinyt pakoon","Ilmakuvat: {city} on veden vallassa {runup} metrin tsunamin jälkeen"],foreshadow:['{media}: harrastajatähtitieteilijät kuvasivat lähellä kaupunkia {city} "uuden tähden, joka vain kirkastuu"',"{city}: koirat ulvovat kaikkialla tänä yönä – omistajat ihmeissään",'{city}: observatorio pyytää "kiireellistä puhelua" puolustusministeriön kanssa. Maa: {country}','Outo valo taivaalla kaupungin {city} yllä – "luultavasti sääpallo", viranomaiset sanovat','{media} keskeytti lähetyksen: lähestyvä kappale "saattaa" olla matkalla kohti maata {country}'],afterHours:['{media} SUORA: pelastajat pääsivät tuhoalueen reunalle – {city}: "ei ole enää mitään etsittävää"',"{country}: {leader} laskeutui lähelle kaupunkia {city} ja kiersi tuhoalueen helikopterilla","Tunteja iskun jälkeen palot riehuvat yhä. {city}: kuolonuhreja nyt {dead}","{refuge}: veripankit tyhjenivät, kun eloonjääneitä saapuu kaupungista {city}",'Puhelinverkot romahtivat miljooniin "oletko elossa?" -viesteihin. Kaupunki: {city}'],afterDay:["{country} julisti kansallisen surupäivän – {city} on poissa","Päivä iskun jälkeen: {media} näyttää ensimmäiset maakuvat raunioista. {city}",'{country}: {leader} lupaa rakentaa kaupungin {city} uudelleen. Insinöörit: "Mihin?"',"Kuolonuhrien määrä tarkentui jälleen: {city}, {dead}. Etsinnät lopetetaan","Maailma lähettää apua: ensimmäiset koneet laskeutuivat. Kaupunki: {refuge}"],afterWeek:["Viikko iskusta: telttakaupungit kaupungin {refuge} ympärillä täyttyvät. {city} ei palaa",'Kraatteriretket lähellä kaupunkia {city} myytiin loppuun – hallitus "inhoaa mutta kiinnostuu"',"{media}-dokumentti iskusta rikkoi katsojaennätykset. {city}",'Vakuutusyhtiöt: {city} tuhoutui "konnan teon" vuoksi, korvauksia ei makseta',"{country}: {leader} paljasti muistomerkin. Se on hyvin suuri. Niin oli kivikin."],coldSnap:["Lunta heinäkuussa: {city} heräsi pakkaseen, maailma on viilentynyt {temp}","Sato tuhoutuu – {country}: taivas ei kirkastu koskaan",'{media}: "Pukekaa päälle kaikki mitä omistatte." {city}: kylmin kesäpäivä ikinä',"{city}: kaupat säännöstelevät leipää, törmäystalvi kiristyy ({temp})"],deepFreeze:["PITKÄ YÖ: maailman lämpötila {temp}, meri jäätyy. Kaupunki: {city}",'Jäätiköt ryömivät laaksoihin kaupungin {city} ympärillä. Tutkijat: "Tämä on jääkausi"',"{country}: {leader} määrää kaikki metsät kaadettavaksi polttopuiksi","Jääkarhuja nähty vaeltamassa etelään. Kaupunki: {city}"],heatWave:["Höyrykasvihuone: maailma on {temp} lämpimämpi, {city} hikoilee","Sadot kuihtuvat – {country}: tekojärvet halkeilevaksi mudaksi","{media}: asfaltti sulaa, junat pysähtyivät kiskojen vääntyessä. Kaupunki: {city}","Ilmastointilaitteet loppuivat kaupoista. {city}, {refuge}"],scorch:["KUUMA MAAPALLO: {temp} ja nousee – {city} evakuoidaan vuorille","Metsät palavat joka mantereella, taivas on keskipäivällä oranssi. {city}","{country}: {leader} julisti hätätilan – yöt eivät enää viilene alle 40 asteen","Tropiikki on asumiskelvoton, sanovat tutkijat. {country} alkaa muuttaa pohjoiseen"],iceMelt:["Jäätiköt katoavat: meri on noussut {sea} – {city} rakentaa muureja","Grönlanti vihertyy. Merenpinta {sea} ja nousee yhä","Etelämantereen jäähyllyt romahtavat yksi toisensa jälkeen. {city}: satama tulvii joka nousuvedellä","Kartantekijät luovuttavat: rantaviivat piirretään uusiksi viikoittain, meri {sea}"],cityDirect:["{city} PYYHITTY KARTALTA: {energy} isku, {dead} kuollutta","Suora osuma: {city} tuhoutui – {country} julisti kansallisen hätätilan, kuolleita {dead}",'"Kaupunkia nimeltä {city} ei enää ole", sanoo järkyttynyt viranomainen',"{crater} levyinen kraatteri on nyt siinä, missä oli kaupunki {city}","{city}: hälytyssireenit vaikenivat – {dead} pelätään kuolleen","Satelliittikuvat: {city} on tuhkana. {country} pyytää maailmalta apua","{media} menetti yhteyden studioonsa kesken lauseen. {city}: {dead} pelätään kuolleen"],cityNight:["{city}: isku osui kello {time} paikallista aikaa – suurin osa {dead} uhrista nukkui","Yö muuttui päiväksi: {energy} tulipallo osui kaupunkiin {city} kello {time}",'Unettomat kertovat "toisesta auringosta" ennen iskua. {city}: {dead} kuollutta'],cityNear:["Isku {dist} km päässä kaupungista {city}: {dead} kuollutta, ikkunoita rikki koko maassa","{city} selvisi – nipin napin. {dist} km päässä osunut isku tappoi {dead}","Paineaalto vyöryi kaupunkiin {city} {dist} km päästä. Kuolleita {dead}","Asukkaat katselivat tulipalloa parvekkeilta. {city}: {dead} ei selvinnyt",'"Kuulimme sen ennen kuin näimme sen" – {city} tärisi, kun isku osui {dist} km päähän'],rural:["Syrjäseudulle osui: kylät tuhoutuivat lähellä kaupunkia {city}, {dead} kuollutta",'Maanviljelijät {dist} km päässä kaupungista {city}: "taivas putosi". Kuolleita {dead}',"{country}: maaseutu liekeissä. {city} valmistautuu pakolaisvirtaan"],ocean:["Kivi syöksyi mereen ({ocean}) – höyrypatsas näkyy avaruuteen","{ocean} kiehuu: {energy} kappale osui avomerelle",'Laivat raportoivat "vesiseinästä" iskun jälkeen. Alue: {ocean}',"Kalastajat näkivät meren aukeavan. Rannikkohälytys kaupungissa {city}"],harmless:['Tulipallo valaisi taivaan – asiantuntijat: "ei syytä huoleen"',"Meteoriitti vaurioitti yhtä (1) vajaa lähellä kaupunkia {city}. Omistaja raivoissaan","{city}: asukkaat kuvasivat upean tulipallon – videoilla miljoonia katselukertoja","Pieni avaruuskivi putosi {dist} km päähän kaupungista {city}. Paikallismuseo tarjoaa jo"],airburstShow:["Taivas räjähti: {city} – ilmaräjähdys näkyi kaupunkiin {second} asti","{city}: jokainen ikkuna säpäleinä {energy} räjähdyksen jälkeen pilvien yllä","Kojelautakamerat tallensivat tulipallon matkalla kohti kaupunkia {city}"],landmark:["{landmark} on poissa. {city} suree tunnetuinta nähtävyyttään","Viimeinen kuva: {landmark} sekunteja ennen iskua – kuva leviää somessa",'Viime viikolla kohteessa {landmark} vierailleet turistit "syvästi järkyttyneitä"',"UNESCO vahvistaa: {landmark} ei ole enää olemassa"],repeat:['{country} sai jo {hits}. osuman – "Miksi juuri me?"',"Taasko?! {country} horjuu uudesta iskusta, nyt lähellä kaupunkia {city}",'Asiantuntijat ymmällään: {country} näyttää olevan "erityisen tähtäimen alla"'],global:["MAAILMANLAAJUINEN KATASTROFI: palaavat roskat sytyttävät taivaan koko planeetalla","Aurinko katosi noen taakse – sadot epäonnistuvat kaikkialla","YK:n hätäkokous peruttu – kukaan ei päässyt paikalle",'Tutkijat vahvistavat "törmäystalven": ihmiskunnalla on kuukausia, ei vuosia'],extinction:["Maapallon viimeinen radioasema lopettaa lähetyksensä",'Ihmisiä jäljellä: {alive}. Asiantuntijat: "Kaikki hyvin" (asiantuntijat menehtyneet)',"Torakat ilmoittavat väliaikaisesta hallituksesta"],fires:["Tulimyrsky nielee kaupungin {city} jäänteet – savu ulottuu kaupunkiin {refuge}","Palokunnat eivät pääse lähellekään paloaluetta. {city} palaa yhä","Tuhkaa sataa kuin lunta: {refuge} peittyy, kun {city} palaa",'Satelliitit näkevät palon avaruuteen: {city} hehkuu "kuin toinen auringonlasku"'],refugees:["Moottoritiet tukossa: eloonjääneet pakenevat kohti kaupunkia {refuge}","{refuge} avaa koulut ja stadionit evakoille","Pakolaiskriisi: {refuge} kasvoi yhdessä yössä",'Pormestari ({refuge}): "Otamme kaikki vastaan. Lopettakaa kivien pudottelu."'],markets:["Pörssit romahtivat {drop} % – vakuutus- ja kiinteistöosakkeet vapaassa pudotuksessa",'Sateenvarjovalmistajien osakkeet nousuun "taivaalta putoavien kivien" paniikissa',"{country}: valuutta romahti – kulta, bunkkerit ja hernekeitto ennätyshinnoissa",'Sijoittajat pakenevat "turvasatamaan": bunkkereihin suomalaisessa kalliossa'],expert:['{expert}: "Energiaa vapautui noin {energy}. Mikään luonnollinen ei käyttäydy näin."','{expert}: "Lentorata oli tarkoituksellinen. Joku tähtää."','{expert}: "Jos kappale olisi ollut {diam} leveämpi, emme kävisi tätä keskustelua."','{expert} varoittaa: "Seuraava voi olla suurempi. Älkää kysykö, mistä tiedän."'],politics:["{country}: presidentti puhui kansalle salaisesta bunkkerista",'{country}: {leader} perui kaikki tapaamiset, "myös sen kohtalon kanssa"',"{media} kysyi, näkikö hallitus iskun tulevan. {country}: {leader} vaikeni pitkään.",'Oppositio syyttää hallitusta: "avaruuskiviä ei pysäytetty"',"Asteroidipuolustuksen huippukokous päättyi – lounaastakaan ei päästy sopuun","Maailman johtajat vaativat tohtori Kaaosta lopettamaan heti. Tohtori kieltäytyi"],social:["#PrayFor{tag} trendaa maailmanlaajuisesti","Vaikuttaja livestriimasi iskun, sai 2 miljoonaa seuraajaa ja menetti talonsa",'"Oliko tämä tekoälyä?" – salaliittovideot tulvivat someen. Kohde: {city}','Meemit iskusta "liian aikaisin", sanovat kaikki'],quake:["Magnitudin {mag} järistys tuntui kaupunkiin {refuge} asti","Seismografit ympäri maailmaa rekisteröivät iskun M{mag}-järistyksenä","Rakennukset huojuvat, {refuge}: M{mag}-järistys seurasi iskua"],tsunami:["TSUNAMIVAROITUS rannikoille – lähin suurkaupunki {city}","Aalto matkalla: {city} käskee asukkaat korkeammalle maalle",'Meri vetäytyy rannoilta lähellä kaupunkia {city} – rannikkovartiosto: "juoskaa"'],crater:["Uusi {crater} kraatteri lähellä kaupunkia {city} on jo turistikartoissa",'Geologit jonottavat kraatterille: "kerran elämässä -tilaisuus"','Paikalliset nimesivät kraatterin "Kaaoskuopaksi"'],animals:["Linnut pakenivat minuutteja ennen iskua, kertovat eläintutkijat. Alue: {city}","Eläintarhan eläimiä nähty moottoritiellä matkalla kohti kaupunkia {refuge}","Koira ulvoo iskupaikan suuntaan herkeämättä, {refuge}"],sports:['Paikallisottelu peruttu "toistaiseksi" – kotikaupunki {city} on kraatteri',"Olympiakomitea poisti hiljaa kaupungin {city} tulevien isäntien listalta","{country}: sarja keskeytetty, kotistadion on nyt kraatteri"],conspiracy:['Netin teoria: "Kaupunkia nimeltä {city} ei koskaan ollutkaan"','Litteän maan kannattajat: kaupunki {city} "liukui reunan yli"','Keskustelupalstan käyttäjä väittää nähneensä iskun "unessa"'],insurance:['Vakuutusyhtiöt: asteroidivahinko on "tohtori Kaaoksen teko", ei korvata',"Kotivakuutusmaksut nousivat 4 000 %, {refuge}"],neighbor:["Myös {second} sai kovan osuman – pelastajat uupuvat","Vahinkoraportteja, {second}: paineaalto leviää","{second}: sairaalat täynnä palovammapotilaita"],winter:["Lunta heinäkuussa: iskun noki kiertää maapalloa","Lämpötilat laskevat kaikkialla – {country}: sadot menetetty",'Harmaa taivas jo kolmatta päivää, {refuge}: "olemme unohtaneet sinisen värin"'],calm:['Tutkijat vakuuttavat: taivas on "täysin turvallinen"',"Kissa valittiin kunnanjohtajaksi pienessä suomalaiskylässä","Maailman väkiluku {alive} – väestötieteilijät tyytyväisiä",'Tähtitieteilijät raportoivat "poikkeuksellisen vilkkaasta" asteroidiliikenteestä, puhuvat sattumasta',"Sää: aurinkoista, meteorien mahdollisuus mitätön","Tutkimus: useammin ylös katsovat ihmiset ovat onnellisempia"],uneasy:["Kaukoputkien myynti kasvoi 900 %","Kysely: 64 % ihmisistä vilkuilee nyt hermostuneena taivaalle useita kertoja päivässä",'Planeettapuolustusvirasto pyytää lisää määrärahoja "nyt heti, kiitos"',"Kuka on tohtori Kaaos? Interpol julkaisi epätarkan kuvan",'Kypärien myynti räjähti, vaikka asiantuntijoiden mukaan ne ovat "hyödyttömiä asteroideja vastaan"'],panic:['Hallitukset kehottavat pysymään sisällä ja "ajattelemaan positiivisesti"',"Bunkkerien hinnat ohittivat yksityissaarten hinnat",'Miljardöörit kilpaa Marsiin – laukaisuikkuna "yllättäen hyvin suosittu"',"Ihmiskunnasta menetetty {pct} %. Jäljellä: {alive}","Kirkot, moskeijat ja temppelit raportoivat ennätysmäärästä kävijöitä"],endtimes:["Tämä voi olla viimeinen lähetys. Oli ilo, Maapallo.","Eloonjääneitä: {alive}. Planeetta on hiljainen.","Viimeinen sääennuste: tuhkaa, sen jälkeen lisää tuhkaa"],lore:['Tohtori Kaaoksen entinen vuokranantaja: "Maksoi aina ajallaan. Hyvin kohtelias."','Tohtori Kaaoksen äiti: "Hän oli niin hiljainen poika"','Vuotanut muistio paljastaa tohtori Kaaoksen "Vaiheen kaksi"','Tohtori Kaaos tilasi verkosta "hyvin suuria magneetteja"','Tohtori Kaaoksen vanha koulu: "Hän reputti tähtitieteen. Kuulemma kiusallaan."'],rewind:['Outoa déjà vuta kaikkialla – asukkaat "muistavat kuolleensa". Kaupunki: {city}',"Fyysikot ymmällään: kraatteri lähellä kaupunkia {city} katosi yön aikana",'Kalenterit eivät täsmää: miljoonat kertovat "kadottaneensa päivän"']},K_={en:G_,fi:W_},Lr={en:["Dr. Helena Ruiz, astrophysicist","Prof. Arjun Mehta of the Planetary Institute","retired general Walt Krieger","impact geologist Dr. Sofia Lind","disaster sociologist Prof. Amara Okafor","Dr. Kenji Watanabe, orbital dynamicist"],fi:["Tähtitieteen dosentti Aino Lehtonen","Professori Kalle Mäkelä","Eläkkeellä oleva kenraali Pertti Hirvonen","Törmäysgeologi Sofia Lindqvist","Katastrofitutkija Mervi Koskinen","Ratadynamiikan tutkija Jussi Heikkilä"]};class j_{constructor(t,e,i){this.cities=t,this.publish=e,this.world=i}time=0;queue=[];nextAmbient=6;used=new Map;countryHits=new Map;lastCtx=null;gameQueue=[];gameNow=0;onImpact(t,e=-1){const i=ei(t.lat,t.lon,1),a=this.cities.map(w=>({c:w,d:Math.acos(Math.max(-1,Math.min(1,i.dot(w.dir))))*At})).sort((w,T)=>w.d-T.d),s=a[0],r=t.report.cities,o=r[0]&&r[0].killed>t.report.total*.3?r[0].city:s.c,l=a.find(w=>w.c===o).d,c=r[1]?.city??a.find(w=>w.c!==o&&w.d<Math.max(600,t.lightR))?.c,u=a.find(w=>w.c!==o&&w.c!==c&&w.c.alive>w.c.pop0*.6&&w.d>t.blastR)?.c,h=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+t.lon/15)%24+24)%24,d=(this.countryHits.get(o.cc)??0)+(l<800?1:0);l<800&&this.countryHits.set(o.cc,d);const p={city:o,dist:l,second:c,refuge:u,ocean:Vr(t.lat,t.lon),energyMt:t.energyMt,craterKm:t.craterR*2,diameterM:t.diameterM,dead:t.report.total,mag:t.magnitude,hour:Math.floor(h),minute:Math.floor(h%1*60),hits:d,expert:Math.floor(Math.random()*Lr.en.length),drop:Math.round(3+Math.min(60,Math.log10(1+t.report.total)*4+Math.random()*6))};this.lastCtx=p;const g=t.report.cities.find(w=>w.city===o),v=l<Math.max(t.blastR,o.radiusKm)&&(g?.killed??0)>5e3;let m;t.water&&t.report.total<1e3?m="ocean":t.report.total<50?m=t.airburst&&l<t.lightR?"airburstShow":"harmless":v?m=p.hour<5?"cityNight":"cityDirect":t.airburst&&l<t.lightR&&t.report.total<1e5?m="airburstShow":l<400?m="cityNear":m="rural",this.schedule(.2,m,p,!0);const f=["expert"],M=t.report.total;v&&fh[o.name]&&this.schedule(4,"landmark",p,!0),d>=2&&f.push("repeat"),!t.water&&M>100&&t.thermalR>1&&f.push("fires"),M>1e4&&u&&f.push("refugees","animals"),M>1e5&&f.push("markets","insurance"),M>1e5&&!t.water&&f.push("sports"),M>1e3&&f.push("politics","social","conspiracy"),t.magnitude>=5.5&&u&&f.push("quake"),t.water&&t.energyMt>5&&l<2500&&f.push("tsunami","tsunami"),t.craterR>.15&&!t.water&&f.push("crater"),c&&M>1e4&&f.push("neighbor"),t.globalKill>.005&&f.push("winter"),dl(f);const _=Math.min(f.length,M>1e6?5:M>1e3?4:2),x=new Set;let R=6;for(const w of f){if(x.size>=_)break;x.has(w)||(x.add(w),this.schedule(R,w,p,w==="tsunami"),R+=6+Math.random()*6)}t.globalKill>.05&&this.schedule(2.5,"global",p,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+R+15),M>5e3&&!t.water&&(this.scheduleGame(3600*(2+Math.random()*3),"afterHours",p,e),this.scheduleGame(3600*(22+Math.random()*6),"afterDay",p,e),M>2e5&&this.scheduleGame(3600*24*(6+Math.random()*2),"afterWeek",p,e))}onIncoming(t,e,i){const a=ei(t,e,1);let s,r=1/0;for(const l of this.cities){const c=Math.acos(Math.max(-1,Math.min(1,a.dot(l.dir))))*At;c<r&&(r=c,s=l)}if(!s||r>Math.max(60,i)||s.alive<s.pop0*.3)return;const o={...this.lastCtx??this.emptyCtx(),city:s,dist:r,dead:0};this.schedule(0,"foreshadow",o,!1)}onTsunamiHit(t,e,i,a,s){const o={...this.lastCtx??this.emptyCtx(),city:t,dead:e,runup:i,ocean:Vr(a,s),dist:0};this.schedule(0,"tsunamiHit",o,!0)}onIce(t,e,i,a,s){const r=this.placeCtx(t,e,s.total);r.sea=a,r.vol=i,this.schedule(.2,"iceStrike",r,!0);const o=["expert","markets","politics","social","conspiracy"];dl(o),o.slice(0,2).forEach((l,c)=>this.schedule(8+c*9,l,r,!1)),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onBoil(t,e,i,a,s,r){const o=this.placeCtx(t,e,s.total);o.sea=a,o.vol=i,this.schedule(.2,"boilStart",o,!0);const l=["expert","animals","markets","conspiracy","social"];dl(l),l.slice(0,2).forEach((c,u)=>this.schedule(8+u*9,c,o,!1)),r>.05&&this.schedule(4,"global",o,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onSeaLevel(t,e,i,a){const s=this.cities.filter(d=>d.alive>d.pop0*.2),r=a?s.filter(d=>a.has(d)):[],o=(r.length?r:s).slice(0,60),l=o[Math.floor(Math.random()*o.length)]??this.cities[0],c=this.lastCtx??this.emptyCtx(),u={...c,city:l,refuge:c.refuge,sea:t,dist:0};let h;e?h=i>=2500?"waterWorld":"seaRise":i<=-1e4?h="dryWorld":i===-130?h="shelfDry":h="seaFall",this.schedule(.5,h,u,!0)}onCityFlooded(t,e,i){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==t&&r.cc===t.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"cityFlooded",{...a,city:t,refuge:s,dead:e,sea:i,dist:0},!0)}onClimate(t,e,i){const a=this.cities.filter(u=>u.alive>u.pop0*.2),s=t==="coldSnap"||t==="deepFreeze"?a.filter(u=>Math.abs(u.lat)>40):t==="heatWave"||t==="scorch"?a.filter(u=>Math.abs(u.lat)<35):a,r=s.length?s:a.length?a:this.cities,o=r[Math.floor(Math.random()*Math.min(r.length,50))],l=this.lastCtx??this.emptyCtx(),c=this.cities.find(u=>u!==o&&u.cc===o.cc&&u.alive>u.pop0*.5)??l.refuge;this.schedule(.5,t,{...l,city:o,refuge:c,temp:e,sea:i,dist:0},!0)}placeCtx(t,e,i){const a=ei(t,e,1),s=this.cities.map(l=>({c:l,d:Math.acos(Math.max(-1,Math.min(1,a.dot(l.dir))))*At})).sort((l,c)=>l.d-c.d),r=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+e/15)%24+24)%24,o={city:s[0].c,dist:s[0].d,second:s[1].c,refuge:s.find(l=>l.c.alive>l.c.pop0*.6&&l.d>300)?.c,ocean:Vr(t,e),energyMt:0,craterKm:0,diameterM:0,dead:i,mag:0,hour:Math.floor(r),minute:Math.floor(r%1*60),hits:0,expert:Math.floor(Math.random()*Lr.en.length),drop:Math.round(4+Math.random()*12)};return this.lastCtx=o,o}onPlagueRelease(t,e){const i={...this.placeCtx(t.lat,t.lon,0),city:t,virus:e};this.schedule(4,"plagueZero",i,!0)}onPlagueSpread(t,e,i){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueSpread",{...a,city:t,second:e??a.second,virus:i,dist:0},!0)}onPlagueCity(t,e,i){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==t&&r.cc===t.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"plagueCity",{...a,city:t,refuge:s,dead:e,virus:i,dist:0},!0)}onPlagueWave(t,e,i){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueWave",{...a,sick:t,dead:e,virus:i},!0)}onPlagueEnd(t,e,i){const a=this.lastCtx??this.emptyCtx();this.schedule(1,"plagueEnd",{...a,city:i??a.city,dead:t,virus:e},!0)}onRewind(){this.queue=[],this.gameQueue=[],this.countryHits.clear(),this.lastCtx&&this.schedule(1.5,"rewind",this.lastCtx,!0)}update(t,e=this.gameNow,i=()=>!0){this.time+=t,this.gameNow=e;for(let a=this.gameQueue.length-1;a>=0;a--){const s=this.gameQueue[a];s.gameAt>e||(this.gameQueue.splice(a,1),(s.impactId<0||i(s.impactId))&&this.schedule(Math.random()*3,s.cat,s.ctx,!1))}for(this.queue.sort((a,s)=>a.at-s.at);this.queue.length&&this.queue[0].at<=this.time;){const a=this.queue.shift(),s=a.ctx.city;this.publish(this.render(a.cat,a.ctx),a.breaking,a.where??(s?{lat:s.lat,lon:s.lon}:void 0))}if(this.time>=this.nextAmbient&&this.queue.length===0){const a=this.world(),s=a.dead/a.total;let r;a.alive<a.total*.03?r=Math.random()<.5?"extinction":"endtimes":Math.random()<.2&&s>0?r="lore":s<1e-5?r="calm":s<.02?r="uneasy":s<.7?r="panic":r="endtimes";const o=this.lastCtx??this.emptyCtx(),l=r!=="calm"&&r!=="extinction"&&r!=="endtimes"&&r!=="lore"&&o.city;this.publish(this.render(r,o),!1,l?{lat:o.city.lat,lon:o.city.lon}:void 0),this.nextAmbient=this.time+18+Math.random()*20}}schedule(t,e,i,a){this.queue.push({at:this.time+t,cat:e,ctx:i,breaking:a})}scheduleGame(t,e,i,a){this.gameQueue.push({gameAt:this.gameNow+t,cat:e,ctx:{...i},impactId:a})}emptyCtx(){const t=this.cities[Math.floor(Math.random()*40)];return{city:t,dist:0,refuge:t,ocean:"pacific",energyMt:0,craterKm:0,diameterM:0,dead:0,mag:0,hour:12,minute:0,hits:0,expert:0,drop:5}}render(t,e){const i=In(),a=K_[i][t],s=`${i}:${t}`,r=this.used.get(s)??[];let o=Math.floor(Math.random()*a.length);for(let g=0;g<6&&r.includes(o);g++)o=Math.floor(Math.random()*a.length);r.push(o),r.length>Math.max(1,a.length-2)&&r.shift(),this.used.set(s,r);const l=g=>g?i==="fi"?g.nameFi:g.name:"—",c=this.world(),u=e.city?fh[e.city.name]:void 0,h=e.city?py[e.city.cc]:void 0,d={city:l(e.city),country:h?h[i]:"—",dead:Ui(e.dead),energy:js(e.energyMt),crater:Ua(e.craterKm),dist:Math.round(e.dist),landmark:u?u[i]:l(e.city),time:i==="fi"?`${e.hour}.${String(e.minute).padStart(2,"0")}`:`${e.hour}:${String(e.minute).padStart(2,"0")}`,second:l(e.second??e.refuge),refuge:l(e.refuge??e.second),ocean:Z(`ocean.${e.ocean}`),mag:ye(Math.max(0,e.mag),1),hits:e.hits,expert:Lr[i][e.expert%Lr[i].length],diam:Gr(Math.max(10,e.diameterM*.1)),tag:(e.city?.name??"Earth").replace(/[^A-Za-z0-9]/g,""),alive:Ui(c.alive),pct:ye(c.dead/c.total*100,1),drop:e.drop,runup:ye(e.runup??0,0),sea:Di(e.sea??0),vol:`${Ui(e.vol??0)} km³`,virus:e.virus??"—",sick:Ui(e.sick??0),temp:no(e.temp??0),leader:(B_[e.city?.cc??""]??H_)[i],media:z_[e.city?.cc??""]??V_[i]};let p=Od(a[o],d);return p=p.charAt(0).toUpperCase()+p.slice(1),p}}function dl(n){for(let t=n.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}}await uy();Hd();T_();const q_=document.getElementById("stage"),fi=new gx({antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});let ca=Math.min(window.devicePixelRatio,2);fi.setPixelRatio(ca);fi.setSize(window.innerWidth,window.innerHeight);fi.outputColorSpace=Pe;q_.appendChild(fi.domElement);const pi=new vx;pi.background=new mt(0,0,0);const _e=new Mi(45,window.innerWidth/window.innerHeight,.01,4e6),Nn=new Ix(fi);Nn.addPass(new Ux(pi,_e));const Oc=new ts(new wt(window.innerWidth/2,window.innerHeight/2),.8,.55,1);Nn.addPass(Oc);Nn.addPass(new Ox);let kn=o_(),is=kn==="auto"?Xd():kn;const X_=new u_;let Bc=n=>{};function zc(){const n=jd[is];ca=Math.min(window.devicePixelRatio,n.dpr),fi.setPixelRatio(ca),fi.setSize(window.innerWidth,window.innerHeight),Nn.setPixelRatio(ca),Nn.setSize(window.innerWidth,window.innerHeight),Oc.enabled=n.bloom,fa.quality=n.cloudSteps,Bc(n),document.querySelectorAll("#qualCtl button").forEach(t=>t.classList.toggle("on",t.dataset.q===kn))}zc();const be=new to,pe=new yy,Zd=Nc.load(_y,un);Zd.then(n=>{pe.grid=n}).catch(n=>console.warn("population grid",n));const It=new D_,cs=new I_,Fe=new j_(pe.cities,(n,t,e)=>cs.push(n,t,e),()=>({alive:pe.alive,dead:pe.dead,total:un})),Xi=n=>In()==="fi"?n.nameFi:n.name,us=new Wy(pe,(n,t,e,i)=>{It.log(Z("log.tsunami",{city:Xi(n),runup:Math.round(e),n:Le(t)}),"global"),Fe.onTsunamiHit(n,t,e,i.lat,i.lon),Fn()}),ri=new E_,Ht=new Zy,qe=new i_,de=new r_;us.seaLevel=()=>Ht.level;const na=[];let fl=0;function Hc(n,t){na.push({prio:n,run:t}),na.sort((e,i)=>i.prio-e.prio),na.length=Math.min(na.length,8)}function Y_(n){fl-=n,!(fl>0||!na.length)&&(na.shift().run(),fl=5)}const di=new Us(pe,(n,t)=>Hc(n.pop0,()=>{It.log(Z("log.flooded",{city:Xi(n),n:Le(t)}),"global"),Fe.onCityFlooded(n,t,Ht.level)})),fe=new Cy(pe),oo=new x_,go=new y_;let pn="",Ni=Date.now();{const n=Number(Jn("drchaos.clock.v1"));n>0&&(Ni=n)}let Wr=0;const $_=[1e6,1e8,1e9];let fc=0;fe.onSpread=(n,t)=>{t&&go.add(t.dir,n.dir,aa),Wr++,t&&(Wr<=4||n.pop0>12e6)&&Hc(n.pop0*(Wr<=4?10:1),()=>{It.log(Z("log.plagueSpread",{city:Xi(n),from:Xi(t)}),"global"),Fe.onPlagueSpread(n,t,pn)})};fe.onOverwhelmed=n=>Hc(n.pop0*2,()=>{It.log(Z("log.plagueCity",{city:Xi(n)}),"global"),Fe.onPlagueCity(n,Math.round(n.pop0-n.alive),pn)});fe.onBurnout=()=>{It.log(Z("log.plagueEnd",{n:Ui(fe.totalDead)}),"global"),Fe.onPlagueEnd(fe.totalDead,pn),Fn()};const pt={uImpacts:{value:be.texture},uImpCells:{value:be.cellTex},uImpList:{value:be.listTex},uTime:{value:0},uSunDir:{value:bd(new Date(Ni))},uCamAlt:{value:2e4},uPrev:{value:new Wt(1,0,0,0)},uPrevR:{value:new Wt},uDayAlways:{value:0},uRealTime:{value:0},uFxTime:{value:0},uTerrainExag:{value:1},uTgt:{value:Array.from({length:Ga},()=>new Wt(1,0,0,-1))},uTgtR:{value:new Array(Ga).fill(0)},uPxScale:{value:800},uSeaLevel:{value:0},uSeaFill:{value:null},uSeaFillDeep:{value:null},uHasSeaFill:{value:0},uSick:{value:null},uHasSick:{value:0},uTsuTex:{value:null},uDust:{value:0},uTempAnom:{value:0},uSteam:{value:0},uIceMelt:{value:0},uBasin:{value:null},uHasBasin:{value:0},uEjecta:{value:new Wt(1,0,0,0)},uEjectaK:{value:0},uTsuIds:{value:new Wt(-1,-1,-1,-1)}};let Qn=null;const pa=ny();qx(pa.elev.load,pa.elev.maxZ);document.getElementById("attrib").textContent=pa.credit;document.getElementById("attribFull").textContent=pa.attribution;pt.uSick.value=oo.texture;const fn=new Jx(fi,pt,pa);Bc=n=>{fn.splitPx=n.splitPx};Bc(jd[is]);setTimeout(()=>ty(pa).then(n=>{pt.uSeaFill.value=n.shallow,pt.uSeaFillDeep.value=n.deep,pt.uHasSeaFill.value=1}).catch(n=>console.warn("sea fill",n)),4e3);pi.add(fn.group);setTimeout(()=>Zd.then(n=>Fc.build(pa.elev,n)).then(n=>{us.field=n,di.field=n,pt.uTsuTex.value=n.tsuTex,pt.uBasin.value=n.basinTex,Qn=n}).catch(n=>console.warn("world field",n)),5e3);pi.add(h_(pt.uSunDir,pt.uCamAlt,pt.uDayAlways,{uDust:pt.uDust,uEjecta:pt.uEjecta,uEjectaK:pt.uEjectaK,uTime:pt.uTime,uSteam:pt.uSteam}));const Jd=d_();pi.add(Jd);const pc=p_();pi.add(pc.group);const Uh=new P;pi.add(go.group);const Qd=new w_(pe.cities,pt.uSunDir,pt.uDayAlways);pi.add(Qd.points);const Z_=new F_(pe.cities),Ns=new Tx(16777215,2.5);pi.add(Ns,Ns.target,new Ax(4210768,1.2));const mc=n=>n.reduce((t,e)=>t+(e.waterKm3??0),0);if(be.load()){try{const n=JSON.parse(Jn("drchaos.pop.v1")||"null");n&&pe.restore(n);const t=JSON.parse(Jn("drchaos.flood.v1")||"null");t&&di.restore(t),qe.restore(JSON.parse(Jn("drchaos.dust.v1")||"null")),de.restore(JSON.parse(Jn("drchaos.climate.v1")||"null"));const e=JSON.parse(Jn("drchaos.plague.v1")||"null");e&&(fe.restore(e.e),pn=e.name??"")}catch{}Ht.snap(mc(be.impacts)+de.meltWaterKm3)}const we=new ry(_e,fi.domElement);cs.onTap=(n,t)=>{ri.unlock(),we.flyTo(n,t,Math.min(Math.max(we.range,600),2500),2.5)};const tf=()=>21e3*Math.max(1,.85/_e.aspect);{const n=Wi(pt.uSunDir.value);we.lat=25,we.lon=n.lon,we.range=7e4,we.flyTo(25,n.lon+10,tf(),3.5)}let _i=0,aa=0,si=1,pl=0;const Pn=[],sa=[];let Fs=0;function J_(n,t){const e=fn.sampleColor(n,t);let i=!1;if(e){const[r,o,l]=e,c=.2126*r+.7152*o+.0722*l;i=l>r+12&&l>o*.85&&c<120}const a=fn.sampleElevation(n,t);if(a===null)return i;const s=Ht.level;return s<-.05?a<s&&a!==0:a<-10||a===0||a<2&&i||s>.05&&a<s}function ef(n,t){let e=pe.cities[0],i=1/0;for(const r of pe.cities){const o=zx(n,r.dir);o<i&&(i=o,e=r)}if(i<40)return Xi(e);if(i<400)return Z("where.near",{d:Math.round(i),city:Xi(e)});const{lat:a,lon:s}=Wi(n);return t?Z(`ocean.${Vr(a,s)}`):zd(a,s)}const Q_=n=>{const t=ef(new P(...n.dir),n.water);return n.kind==="plague"?`${t} · ☣ ${n.label??""}`:n.kind==="ice"||n.kind==="boil"?`${t} · ${n.kind==="ice"?"❄":"♨"} ${Ui(Math.abs(n.waterKm3??0))} km³`:`${t} · ${js(n.energyMt)}`},Cn=[];function tM(){for(let e=Cn.length-1;e>=0;e--)Cn[e].m.done&&Cn.splice(e,1);const n=pt.uTgt.value,t=pt.uTgtR.value;for(let e=0;e<Ga;e++){const i=Cn[Cn.length-1-e];i?(n[e].set(i.dir.x,i.dir.y,i.dir.z,i.m.progress),t[e]=i.r):n[e].w=-1}}function nf(n){const t={...It.spec},e=It.result,{lat:i,lon:a}=Wi(n),s=J_(i,a);let r;if(e.kind==="plague"){const o=fe.nearest(n.clone().normalize(),1500);if(o<0){It.log(Z("log.plagueNobody"),"info");return}const l=fe.nodes[o].city,c=ei(l.lat,l.lon,At+Math.max(0,fn.sampleElevation(l.lat,l.lon)??0)/1e3),u={...It.strain},h=It.weaponName;r=new kh(c,30,()=>eM(o,u,h),"bio"),Pn.push(r),Cn.push({m:r,dir:c.clone().normalize(),r:0}),pi.add(r.group),ri.whoosh(r.duration,.2);return}if(e.kind==="boil"){if(!s){It.log(Z("log.boilLand"),"info");return}r=new kh(n,e.thermalR,()=>{Nh(n,e,t.diameterM,s),ri.sizzle(r.burnSeconds)})}else{const o=e.kind==="ice"?Math.min(t.diameterM,8e5):t.diameterM,l=e.kind==="ice"?{fieldR:Ls(t.diameterM).r,count:14+Math.round(Math.min(26,Ls(t.diameterM).r/60))}:void 0;r=new __(n,e.burstAltKm,o,t.composition,_e,()=>Nh(n,e,t.diameterM,s),l),e.kind==="rock"&&e.lightR>20&&r.duration>2.5&&Fe.onIncoming(i,a,e.blastR)}Pn.push(r),Cn.push({m:r,dir:n.clone().normalize(),r:e.kind==="boil"?e.thermalR:Math.max(e.blastR,e.craterR)}),pi.add(r.group),ri.whoosh(r.duration,e.kind==="boil"?.5:Math.min(1,Math.log10(t.diameterM)/5))}function af(){const n=be.impacts[be.impacts.length-400];return n&&delete n.snap,JSON.stringify({p:pe.serialize(),e:fe.strain||fe.totalDead>0?fe.serialize():null,f:di.serialize(),v:pn,d:Ni,u:qe.serialize(),k:de.serialize()})}function eM(n,t,e){const i=fe.nodes[n].city,a=af();be.add({lat:i.lat,lon:i.lon,dir:[i.dir.x,i.dir.y,i.dir.z],t0:_i,tReal0:aa,tsuK:0,tsuCap:0,tsuReach:0,craterR:0,blastR:0,thermalR:0,lightR:0,burstAltKm:0,fireLife:0,water:!1,seed:0,energyMt:0,name:e,kind:"plague",label:e,snap:a}),fe.strain||(Wr=0,fc=0),pn=e,fe.release(t,n,_i),It.log(Z("log.plague",{name:e,city:Xi(i)}),"global"),Fe.onPlagueRelease(i,e),si<86400&&setTimeout(()=>It.log(Z("log.plagueHint"),"info"),3e3),Fn()}function Nh(n,t,e,i){const{lat:a,lon:s}=Wi(n),r=n.clone().normalize(),o=Dy(t,i),l=af(),c=be.add({lat:a,lon:s,dir:[r.x,r.y,r.z],t0:_i,tReal0:aa,tsuK:o.K,tsuCap:o.cap,tsuReach:o.reach,craterR:t.craterR,blastR:t.blastR,thermalR:t.thermalR,lightR:t.lightR,burstAltKm:t.burstAltKm,fireLife:t.fireLife,water:i,seed:Math.random()*1e3,energyMt:t.energyMt,name:`${e} m`,globalKill:t.globalKill,kind:t.kind,waterKm3:t.waterKm3,snap:l,...t.kind==="ice"?{iceR:Ls(e).r,iceLife:Ls(e).life}:{}});if(t.kind!=="boil"){const _=new S_(n,t,i,t.kind==="ice"?{fieldR:Ls(e).r}:void 0);pi.add(_.group),sa.push({fx:_,pos:n.clone()})}t.kind==="rock"&&(qe.add(t.energyMt,i),t.energyMt>=Th&&(pt.uEjecta.value.set(r.x,r.y,r.z,_i),pt.uEjectaK.value=Math.min(1,.35+Math.log10(t.energyMt/Th)/3))),t.kind==="boil"&&de.addVapour(-t.waterKm3);const u=Ht.targetLevel;t.waterKm3&&(Ht.add(t.waterKm3),It.refreshText());const h=pe.applyImpact(c,be.impacts.filter(_=>_!==c)),d=ef(r,i),p=`${Ui(Math.abs(t.waterKm3))} km³`;let g=t.kind==="ice"?Z("log.ice",{where:d,vol:p,sea:Di(Ht.targetLevel)}):t.kind==="boil"?Z("log.boil",{where:d,vol:p,sea:Di(Ht.targetLevel)}):Z(t.airburst?"log.airburst":"log.impact",{energy:js(t.energyMt),where:d});g+=" — "+(h.total>0?Z("log.dead",{n:Le(h.total)}):Z("log.none")),h.cities.length&&(g+=`<br>${h.cities.slice(0,3).map(_=>`${Xi(_.city)} −${Le(_.killed)}`).join(", ")}`),It.log(g),t.globalKill>.005&&(pe.queueGlobal(t.globalKill),It.log(Z(t.kind==="boil"?"log.steam":"log.winter",{pct:Le(t.globalKill*100)}),"global")),us.onImpact(c),t.kind==="ice"?Fe.onIce(a,s,t.waterKm3,Ht.targetLevel-u,h):t.kind==="boil"?Fe.onBoil(a,s,-t.waterKm3,Ht.targetLevel-u,h,t.globalKill):Fe.onImpact({lat:a,lon:s,water:i,airburst:t.airburst,energyMt:t.energyMt,craterR:t.craterR,blastR:t.blastR,thermalR:t.thermalR,lightR:t.lightR,diameterM:e,magnitude:t.magnitude,globalKill:t.globalKill,report:h},c.id);const v=_e.position.distanceTo(n),m=n.dot(_e.position.clone().sub(n))>0,f=t.kind==="boil"?.35:Math.min(1,Math.max(0,(Math.log10(t.energyMt)+3)/11)),M=t.kind==="boil"?.3:Math.min(1,(t.lightR*2+50)/v);m&&It.flash(Math.min(.9,f*.9*(.3+M))),Fs=Math.max(Fs,f*M),ri.boom(f,M),Fn()}function Fn(){be.save();try{Rn("drchaos.pop.v1",JSON.stringify(pe.serialize())),Rn("drchaos.flood.v1",JSON.stringify(di.serialize())),Rn("drchaos.plague.v1",JSON.stringify({e:fe.serialize(),name:pn})),Rn("drchaos.dust.v1",JSON.stringify(qe.serialize())),Rn("drchaos.climate.v1",JSON.stringify(de.serialize()))}catch{}vo()}function vo(){Rn("drchaos.clock.v1",String(Math.round(Ni)))}setInterval(vo,1e4);window.addEventListener("pagehide",()=>{vo(),ls()});document.addEventListener("visibilitychange",()=>{document.hidden&&(vo(),ls())});const sf=[1,5,20,60,150,400,1e3,2500,5e3],rf=[-5,-60,-130,-1e3,-3e3,-6e3,-1e4];let gc=0,vc=0;function of(){gc=Math.max(0,...sf.filter(n=>Ht.level>=n)),vc=Math.min(0,...rf.filter(n=>Ht.level<=n))}of();function iM(){const n=sf.filter(e=>e>gc&&Ht.level>=e).pop();n!==void 0&&(gc=n,Fe.onSeaLevel(Ht.level,!0,n,di.coastal),It.log(`${Z("stat.sea")}: <b>${Di(Ht.level)}</b>`,"global"));const t=rf.filter(e=>e<vc&&Ht.level<=e).pop();t!==void 0&&(vc=t,Fe.onSeaLevel(Ht.level,!1,t,di.coastal),It.log(`${Z("stat.sea")}: <b>${Di(Ht.level)}</b>`,"global"))}const lf=[-3,-10,-18],cf=[4,15,40],uf=[.1,.5,.99];let xc=0,yc=0,_c=0;function hf(){xc=Math.min(0,...lf.filter(n=>de.dT<=n)),yc=Math.max(0,...cf.filter(n=>de.dT>=n)),_c=Math.max(0,...uf.filter(n=>de.meltShare>=n))}hf();function nM(){const n=lf.filter(i=>i<xc&&de.dT<=i).pop();n!==void 0&&(xc=n,Fe.onClimate(n<=-10?"deepFreeze":"coldSnap",de.dT,Ht.level),It.log(Z("log.climate",{temp:no(de.dT)}),"global"));const t=cf.filter(i=>i>yc&&de.dT>=i).pop();t!==void 0&&(yc=t,Fe.onClimate(t>=15?"scorch":"heatWave",de.dT,Ht.level),It.log(Z("log.climate",{temp:no(de.dT)}),"global"));const e=uf.filter(i=>i>_c&&de.meltShare>=i).pop();e!==void 0&&(_c=e,Fe.onClimate("iceMelt",de.dT,Ht.level),It.log(Z("log.iceMelt",{pct:Le(de.meltShare*100),sea:Di(Ht.targetLevel)}),"global"))}we.onTap=(n,t)=>{ri.unlock();const e=we.pick(n,t);e&&(nf(e),df(e))};we.onHover=(n,t)=>{if(n===null||t===null){pt.uPrev.value.w=0;return}const e=we.pick(n,t);e?df(e):pt.uPrev.value.w=0};function df(n){const t=n.clone().normalize();pt.uPrev.value.set(t.x,t.y,t.z,1)}function ff(){const n=It.result;pt.uPrevR.value.set(n.craterR,n.blastR,n.thermalR,n.lightR)}It.onChange=ff;It.seaKm3=()=>Ht.targetKm3;ff();window.addEventListener("pointerdown",()=>ri.unlock(),{once:!0});const me=n=>document.getElementById(n),Xs=me("menu"),hs=n=>{Xs.classList.toggle("hidden",!n),me("btnMenu").setAttribute("aria-expanded",String(n)),me("btnMenu").classList.toggle("on",n)};me("btnMenu").addEventListener("click",n=>{n.stopPropagation(),hs(Xs.classList.contains("hidden"))});Xs.addEventListener("click",n=>n.stopPropagation());window.addEventListener("pointerdown",n=>{!Xs.classList.contains("hidden")&&!Xs.contains(n.target)&&n.target!==me("btnMenu")&&!me("btnMenu").contains(n.target)&&hs(!1)});for(const n of["btnTime","btnHelp","btnHome"])me(n).addEventListener("click",()=>hs(!1));me("btnSun").addEventListener("click",()=>{pt.uDayAlways.value=pt.uDayAlways.value?0:1,me("btnSun").classList.toggle("on",!!pt.uDayAlways.value),It.log(Z(pt.uDayAlways.value?"log.dayOn":"log.dayOff"),"info")});me("btnSound").addEventListener("click",()=>{ri.enabled=!ri.enabled,me("btnSound").querySelector("span").innerHTML=ri.enabled?so.sound:so.mute,me("btnSound").classList.toggle("on",ri.enabled)});me("btnHome").addEventListener("click",()=>we.flyTo(we.lat,we.lon,tf(),2));const pf=new U_(()=>be.impacts,Q_,n=>{ri.unlock(),ri.rewind(),document.body.classList.add("warping"),setTimeout(()=>{for(const i of Pn)i.dispose();Pn.length=0;for(const i of sa)i.fx.dispose();sa.length=0;for(const i of Cn)i.m.done=!0;const t=be.impacts[n];let e=null;try{e=t?.snap?JSON.parse(t.snap):null}catch{e=null}be.truncate(n),us.clear(),go.clear(),na.length=0,pt.uEjectaK.value=0,e?(pe.restore(e.p),fe.restore(e.e),di.restore(e.f),pn=e.v??"",e.d&&(Ni=e.d),qe.restore(e.u??[]),de.restore(e.k),Ht.snap(mc(be.impacts)+de.meltWaterKm3)):(pe.replay(be.impacts,be.impacts.map(i=>i.globalKill??0)),fe.reset(),de.reset(),Ht.snap(mc(be.impacts)),di.reset(),di.update(Ht.level),qe.reset()),oo.dirty=!0,of(),hf(),It.refreshText(),Fn(),Fe.onRewind(),It.log(Z("log.rewound",{label:pf.labelFor(n)}),"info")},900),setTimeout(()=>document.body.classList.remove("warping"),1900)});me("btnTime").addEventListener("click",()=>pf.open());document.querySelectorAll("#qualCtl button").forEach(n=>n.addEventListener("click",()=>{kn=n.dataset.q,l_(kn),is=kn==="auto"?Xd():kn,zc(),It.log(Z("log.quality",{q:Z(`quality.${is}`)}),"info")}));"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});let Mc=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Mc=n,me("btnInstall").classList.remove("hidden")});me("btnInstall").addEventListener("click",()=>{hs(!1),Mc?.prompt(),Mc=null,me("btnInstall").classList.add("hidden")});window.addEventListener("appinstalled",()=>me("btnInstall").classList.add("hidden"));me("btnExport").addEventListener("click",()=>{Fn();const n=new Blob([hy()],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n);const e=new Date(Ni).toISOString().slice(0,10);t.download=`dr-chaos-world-${e}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),It.log(Z("log.exported"),"info"),hs(!1)});const Kr=me("importFile");me("btnImport").addEventListener("click",()=>Kr.click());Kr.addEventListener("change",async()=>{const n=Kr.files?.[0];if(Kr.value="",!!n)try{await dy(await n.text()),location.reload()}catch{It.log(Z("log.importBad"),"info")}});function aM(){const n=me("cityList");n.innerHTML="";for(const t of pe.cities.map(Xi).sort((e,i)=>e.localeCompare(i,In()))){const e=document.createElement("option");e.value=t,n.appendChild(e)}}function mf(){document.querySelectorAll(".langseg button").forEach(n=>n.classList.toggle("on",n.dataset.lang===In())),aM(),cs.refreshTag()}document.querySelectorAll(".langseg button").forEach(n=>n.addEventListener("click",()=>wy(n.dataset.lang)));Fd(()=>{mf(),cs.clear()});mf();const lo=me("help");me("btnHelp").addEventListener("click",()=>lo.classList.remove("hidden"));me("btnHelpClose").addEventListener("click",()=>{lo.classList.add("hidden"),ri.unlock()});try{localStorage.getItem("drchaos.seenHelp")||(lo.classList.remove("hidden"),localStorage.setItem("drchaos.seenHelp","1"))}catch{lo.classList.remove("hidden")}const Dr=me("search");Dr.addEventListener("change",()=>{const n=Dr.value.trim().toLowerCase(),t=pe.cities.find(e=>e.name.toLowerCase()===n||e.nameFi.toLowerCase()===n);t&&(we.flyTo(t.lat,t.lon,45,3.5),Dr.value="",Dr.blur(),hs(!1))});const Na=[0,1,3600,86400,2592e3],Os=864e5;let co=null,gf=1;function jr(n){n>0&&(gf=n),si=n,co=n>=86400?co??(Ni%Os+Os)%Os:null,document.querySelectorAll("#timeCtl button").forEach(t=>t.classList.toggle("on",Number(t.dataset.speed)===n)),It.log(n===0?Z("log.paused"):Z("log.speed",{n:Z(`speed.${Na.indexOf(n)}`)}),"info")}document.querySelectorAll("#timeCtl button").forEach(n=>n.addEventListener("click",()=>jr(Number(n.dataset.speed))));window.addEventListener("keydown",n=>{n.target?.tagName!=="INPUT"&&(n.code==="Space"&&(n.preventDefault(),jr(si===0?gf:0)),n.key==="."&&jr(Na[Math.min(Na.length-1,Na.indexOf(si)+1)]),n.key===","&&jr(Na[Math.max(0,Na.indexOf(si)-1)]))});function sM(n){const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=Math.floor(n%60);return`${t}:${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}we.terrainAt=(n,t)=>Math.max(Ht.level,fn.sampleElevation(n,t)??0)/1e3*pt.uTerrainExag.value;window.addEventListener("resize",()=>{_e.aspect=window.innerWidth/window.innerHeight,_e.updateProjectionMatrix(),fi.setSize(window.innerWidth,window.innerHeight),Nn.setSize(window.innerWidth,window.innerHeight),Oc.resolution.set(window.innerWidth/2,window.innerHeight/2)});let ml=performance.now(),gl=0,vl=0,xl=0,yl=0;const rM=new mt(.32,.55,.95),oM=new mt(.36,.26,.17),Fh=new mt,Cs=new P;function Vc(n){const t=Math.max(0,Math.min(.1,(n-ml)/1e3));ml=Math.max(ml,n),aa+=t,_i+=t*si,Ni+=t*si*1e3,pl+=t*Math.min(si,10),pt.uFxTime.value=pl,pt.uTime.value=_i,pt.uRealTime.value=aa,gl-=t*Math.max(1,si),gl<=0&&(bd(new Date(co===null?Ni:Math.floor(Ni/Os)*Os+co),pt.uSunDir.value),gl=5),It.setDate(Ni),Fs*=Math.exp(-t*2.5);const e=Math.max(.01,_e.position.length()-At);Fs>.002?(Cs.randomDirection().multiplyScalar(Fs*Math.min(e,we.range)*.015),we.setShake(Cs)):we.setShake(Cs.set(0,0,0)),we.update(t),pt.uCamAlt.value=e;const i=pt.uDayAlways.value?_e.position.clone().normalize():pt.uSunDir.value;if(Ns.position.copy(_e.position).addScaledVector(i,1e3),pt.uDayAlways.value){const g=_e.matrixWorld.elements;Uh.set(-g[8],-g[9],-g[10]).addScaledVector(Cs.set(g[0],g[1],g[2]),-.42).addScaledVector(Cs.set(g[4],g[5],g[6]),.24).normalize(),pc.place(_e.position,Uh,qe.sunlight)}else pc.place(_e.position,pt.uSunDir.value,qe.sunlight);Ns.target.position.copy(_e.position);const a=1-Math.min(1,Math.max(0,(e-15)/120)),s=pt.uDayAlways.value?1:Math.min(1,Math.max(0,_e.position.clone().normalize().dot(pt.uSunDir.value)*3+.3));Fh.copy(rM).lerp(oM,1-Math.exp(-qe.tau*.7)).multiplyScalar(Math.max(.08,qe.sunlight)),pi.background.setRGB(0,0,0).lerp(Fh,a*s),Ns.intensity=2.5*Math.max(.1,qe.sunlight),Jd.material.uniforms.uOpacity.value=1-a*s,fn.update(_e,fi.domElement.height/ca*Math.min(ca,1.5));const r=fi.domElement.height/(2*Math.tan(_e.fov*Math.PI/360));pt.uPxScale.value=r,tM();for(let g=Pn.length-1;g>=0;g--)Pn[g].update(t,aa,_e,r)||(Pn[g].dispose(),Pn.splice(g,1));for(let g=sa.length-1;g>=0;g--){const v=sa[g],m=pt.uDayAlways.value?1:Math.min(1,Math.max(.1,v.pos.clone().normalize().dot(pt.uSunDir.value)*3+.5));v.fx.update(t,_e.position.distanceTo(v.pos),r,m,_e,pt.uDayAlways.value?_e.position.clone().normalize():pt.uSunDir.value)||(v.fx.dispose(),sa.splice(g,1))}fa.link(sa.flatMap(g=>g.fx.clouds)),Ht.update(t*si,t),qe.update(t*si,t),pt.uDust.value=qe.tau;const o=de.update(t*si,qe.tau);if(o>0&&Ht.add(o),pt.uTempAnom.value=de.dT,pt.uSteam.value=de.steamCover,pt.uIceMelt.value=de.meltShare,nM(),pt.uEjectaK.value>0&&_i-pt.uEjecta.value.w>3e4&&(pt.uEjectaK.value=0),pt.uSeaLevel.value=Ht.level,xl-=t,Qn&&xl<=0&&Math.abs(Ht.level)>=.5){const g=Ht.level,v=Qn.basinLevel;(Number.isNaN(v)||Math.abs(g-v)>Math.max(.5,Math.abs(v)*.02))&&(Qn.updateBasins(g),pt.uHasBasin.value=1),xl=.4}Math.abs(Ht.level)<.5&&(pt.uHasBasin.value=0);const l=di.update(Ht.level),c=fe.update(t*si,_i);if(Y_(t),go.update(aa),yl-=t,yl<=0){yl=.25,(fe.strain||oo.dirty)&&oo.update(fe),pt.uHasSick.value=fe.totalDead>0||fe.strain?1:0;const g=fe.strain?fe.infectedPersons():0;It.setSick(g);const v=$_.filter(m=>m>fc&&g>=m).pop();v&&(fc=v,Fe.onPlagueWave(g,fe.totalDead,pn))}iM(),vl-=t,vl<=0&&(It.setSea(Ht.level,Ht.targetLevel),It.setSun(qe.sunlight),It.setTemp(de.dT),vl=.25);const u=pe.tickGlobal(t*si),h=us.update(_i,g=>be.impacts.find(v=>v.id===g));if(Qn){const g=pt.uTsuIds.value;for(let v=0;v<4;v++){const m=Qn.slotIds[v];g.setComponent(v,m<0?-1:be.impacts.findIndex(f=>f.id===m))}}Qd.update(pl,e,ca,g=>di.submerged(g,Ht.level)),Z_.update(t,_e,e,window.innerWidth,window.innerHeight,g=>di.submerged(g,Ht.level));const d=pe.cities.filter(g=>g.alive<g.pop0*.5).length;It.setPopulation(pe.alive,pe.dead,un,d,be.impacts.length,pe.winterActive),It.tick(t),Fe.update(t,_i,g=>be.impacts.some(v=>v.id===g)),cs.update(t),h>0&&Fn(),(u>0||l>0||c>0)&&Math.random()<t*.2&&Fn();const p=fn.stats;if(It.setReadout(`${Z("time.clock",{t:sM(_i)})} · ${zd(we.lat,we.lon)} · ${Z("readout.alt",{alt:e<10?e.toFixed(2):Le(e)})} · z${p.maxZ}`),kn==="auto"&&X_.tick(t)){const g=c_(is);g&&(is=g,zc(),It.log(Z("log.quality",{q:Z(`quality.${g}`)}),"info"))}Nn.render(),requestAnimationFrame(Vc)}requestAnimationFrame(Vc);window.drChaos={climate:de,dust:qe,ticker:cs,news:Fe,tsunami:us,flood:di,get field(){return Qn},shared:pt,controls:we,store:be,population:pe,globe:fn,sea:Ht,epidemic:fe,camera:_e,launch:nf,hud:It,renderer:fi,composer:Nn,frame:Vc,get gameTime(){return _i}};
