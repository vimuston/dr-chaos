(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zc="170",Hf=0,gu=1,Vf=2,ad=1,Gf=2,dn=3,ji=0,ii=1,pn=2,yn=0,da=1,Wt=2,vu=3,xu=4,Wf=5,na=100,Kf=101,jf=102,qf=103,Xf=104,Yf=200,$f=201,Zf=202,Jf=203,Bl=204,zl=205,Qf=206,ep=207,tp=208,ip=209,np=210,ap=211,sp=212,rp=213,op=214,Hl=0,Vl=1,Gl=2,ns=3,Wl=4,Kl=5,jl=6,ql=7,sd=0,lp=1,cp=2,Bn=0,rd=1,od=2,ld=3,cd=4,up=5,ud=6,hd=7,dd=300,as=301,ss=302,Xl=303,Yl=304,bo=306,Vn=1e3,oa=1001,$l=1002,ri=1003,hp=1004,cr=1005,Nt=1006,Io=1007,gn=1008,Ii=1009,fd=1010,pd=1011,$s=1012,Hc=1013,ya=1014,Ci=1015,vi=1016,Vc=1017,Gc=1018,rs=1020,md=35902,gd=1021,vd=1022,ei=1023,xd=1024,yd=1025,$a=1026,os=1027,fs=1028,Wc=1029,Zs=1030,Kc=1031,jc=1033,Wr=33776,Kr=33777,jr=33778,qr=33779,Zl=35840,Jl=35841,Ql=35842,ec=35843,tc=36196,ic=37492,nc=37496,ac=37808,sc=37809,rc=37810,oc=37811,lc=37812,cc=37813,uc=37814,hc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,vc=37821,Xr=36492,xc=36494,yc=36495,Md=36283,Mc=36284,_c=36285,bc=36286,dp=3200,fp=3201,_d=0,pp=1,In="",It="srgb",ps="srgb-linear",So="linear",ut="srgb",Ea=7680,yu=519,mp=512,gp=513,vp=514,bd=515,xp=516,yp=517,Mp=518,_p=519,Sc=35044,Mu="300 es",vn=2e3,to=2001;class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uo=Math.PI/180,wc=180/Math.PI;function zn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function si(n,e,t){return Math.max(e,Math.min(t,n))}function bp(n,e){return(n%e+e)%e}function No(n,e,t){return(1-t)*n+t*e}function $i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(si(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,i,a,s,r,o,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c)}set(e,t,i,a,s,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],v=i[8],g=a[0],m=a[3],p=a[6],_=a[1],M=a[4],x=a[7],C=a[2],w=a[5],T=a[8];return s[0]=r*g+o*_+l*C,s[3]=r*m+o*M+l*w,s[6]=r*p+o*x+l*T,s[1]=c*g+u*_+h*C,s[4]=c*m+u*M+h*w,s[7]=c*p+u*x+h*T,s[2]=d*g+f*_+v*C,s[5]=d*m+f*M+v*w,s[8]=d*p+f*x+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*s*u+i*o*l+a*s*c-a*r*l}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,d=o*l-u*s,f=c*s-r*l,v=t*h+i*d+a*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=h*g,e[1]=(a*c-u*i)*g,e[2]=(o*i-a*r)*g,e[3]=d*g,e[4]=(u*t-a*l)*g,e[5]=(a*s-o*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(r*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new Oe;function Sd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sp(){const n=io("canvas");return n.style.display="block",n}const _u={};function Fs(n){n in _u||(_u[n]=!0,console.warn(n))}function wp(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Ep(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ze={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(n.r=Mn(n.r),n.g=Mn(n.g),n.b=Mn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(n.r=Za(n.r),n.g=Za(n.g),n.b=Za(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===In?So:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const bu=[.64,.33,.3,.6,.15,.06],Su=[.2126,.7152,.0722],wu=[.3127,.329],Eu=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze.define({[ps]:{primaries:bu,whitePoint:wu,transfer:So,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:Su,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:bu,whitePoint:wu,transfer:ut,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:Su,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});let Ta;class Ap{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ta===void 0&&(Ta=io("canvas")),Ta.width=e.width,Ta.height=e.height;const i=Ta.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ta}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=io("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Mn(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mn(t[i]/255)*255):t[i]=Mn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rp=0;class wd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Oo(a[r].image)):s.push(Oo(a[r]))}else s=Oo(a);i.url=s}return t||(e.images[this.uuid]=i),i}}function Oo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ap.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kp=0;class Kt extends ms{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,i=oa,a=oa,s=Nt,r=gn,o=ei,l=Ii,c=Kt.DEFAULT_ANISOTROPY,u=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=zn(),this.name="",this.source=new wd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case oa:e.x=e.x<0?0:1;break;case $l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case oa:e.y=e.y<0?0:1;break;case $l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=dd;Kt.DEFAULT_ANISOTROPY=1;class je{constructor(e=0,t=0,i=0,a=1){je.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,x=(f+1)/2,C=(p+1)/2,w=(u+d)/4,T=(h+g)/4,k=(v+m)/4;return M>x&&M>C?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=w/i,s=T/i):x>C?x<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),i=w/a,s=k/a):C<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(C),i=T/s,a=k/s),this.set(i,a,s,t),this}let _=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(h-g)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cp extends ms{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);const a={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Kt(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new wd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends Cp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ed extends Kt{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ri,this.minFilter=ri,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pp extends Kt{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=ri,this.minFilter=ri,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,o){let l=i[a+0],c=i[a+1],u=i[a+2],h=i[a+3];const d=s[r+0],f=s[r+1],v=s[r+2],g=s[r+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=v,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==v){let m=1-o;const p=l*d+c*f+u*v+h*g,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),w=Math.atan2(C,p*_);m=Math.sin(m*w)/C,o=Math.sin(o*w)/C}const x=o*_;if(l=l*m+d*x,c=c*m+f*x,u=u*m+v*x,h=h*m+g*x,m===1-o){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],h=s[r],d=s[r+1],f=s[r+2],v=s[r+3];return e[t]=o*v+u*h+l*f-c*d,e[t+1]=l*v+u*d+c*h-o*f,e[t+2]=c*v+u*f+o*d-l*h,e[t+3]=u*v-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),h=o(s/2),d=l(i/2),f=l(a/2),v=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"YXZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"ZXY":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"ZYX":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"YZX":this._x=d*u*h+c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h-d*f*v;break;case"XZY":this._x=d*u*h-c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-a)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-a)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(si(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,s=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-i*c,this._z=s*u+r*c+i*l-a*o,this._w=r*u-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,a=this._y,s=this._z,r=this._w;let o=r*e._w+i*e._x+a*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*i+t*this._x,this._y=f*a+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=r*h+this._w*d,this._x=i*h+this._x*d,this._y=a*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*i),u=2*(o*t-s*a),h=2*(s*i-r*t);return this.x=t+l*c+r*h-o*u,this.y=i+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,s=e.z,r=t.x,o=t.y,l=t.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(si(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new P,Au=new Ki;class sr{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Fi):Fi.fromBufferAttribute(s,r),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ur.copy(i.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),hr.subVectors(this.max,ws),Aa.subVectors(e.a,ws),Ra.subVectors(e.b,ws),ka.subVectors(e.c,ws),wn.subVectors(Ra,Aa),En.subVectors(ka,Ra),jn.subVectors(Aa,ka);let t=[0,-wn.z,wn.y,0,-En.z,En.y,0,-jn.z,jn.y,wn.z,0,-wn.x,En.z,0,-En.x,jn.z,0,-jn.x,-wn.y,wn.x,0,-En.y,En.x,0,-jn.y,jn.x,0];return!zo(t,Aa,Ra,ka,hr)||(t=[1,0,0,0,1,0,0,0,1],!zo(t,Aa,Ra,ka,hr))?!1:(dr.crossVectors(wn,En),t=[dr.x,dr.y,dr.z],zo(t,Aa,Ra,ka,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const rn=[new P,new P,new P,new P,new P,new P,new P,new P],Fi=new P,ur=new sr,Aa=new P,Ra=new P,ka=new P,wn=new P,En=new P,jn=new P,ws=new P,hr=new P,dr=new P,qn=new P;function zo(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){qn.fromArray(n,s);const o=a.x*Math.abs(qn.x)+a.y*Math.abs(qn.y)+a.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),u=i.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Lp=new sr,Es=new P,Ho=new P;class rr{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Lp.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Es,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Ho)),this.expandByPoint(Es.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const on=new P,Vo=new P,fr=new P,Tn=new P,Go=new P,pr=new P,Wo=new P;class qc{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){Vo.copy(e).add(t).multiplyScalar(.5),fr.copy(t).sub(e).normalize(),Tn.copy(this.origin).sub(Vo);const s=e.distanceTo(t)*.5,r=-this.direction.dot(fr),o=Tn.dot(this.direction),l=-Tn.dot(fr),c=Tn.lengthSq(),u=Math.abs(1-r*r);let h,d,f,v;if(u>0)if(h=r*l-o,d=r*o-l,v=s*u,h>=0)if(d>=-v)if(d<=v){const g=1/u;h*=g,d*=g,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Vo).addScaledVector(fr,d),f}intersectSphere(e,t){on.subVectors(e.center,this.origin);const i=on.dot(this.direction),a=on.dot(on)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,i,a,s){Go.subVectors(t,e),pr.subVectors(i,e),Wo.crossVectors(Go,pr);let r=this.direction.dot(Wo),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Tn.subVectors(this.origin,e);const l=o*this.direction.dot(pr.crossVectors(Tn,pr));if(l<0)return null;const c=o*this.direction.dot(Go.cross(Tn));if(c<0||l+c>r)return null;const u=-o*Tn.dot(Wo);return u<0?null:this.at(u/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,i,a,s,r,o,l,c,u,h,d,f,v,g,m){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,o,l,c,u,h,d,f,v,g,m)}set(e,t,i,a,s,r,o,l,c,u,h,d,f,v,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=a,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,a=1/Ca.setFromMatrixColumn(e,0).length(),s=1/Ca.setFromMatrixColumn(e,1).length(),r=1/Ca.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=r*u,f=r*h,v=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+v*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=v+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,v=c*u,g=c*h;t[0]=d+g*o,t[4]=v*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-v,t[6]=g+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,v=c*u,g=c*h;t[0]=d-g*o,t[4]=-r*h,t[8]=v+f*o,t[1]=f+v*o,t[5]=r*u,t[9]=g-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*u,f=r*h,v=o*u,g=o*h;t[0]=l*u,t[4]=v*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,v=o*l,g=o*c;t[0]=l*u,t[4]=g-d*h,t[8]=v*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+v,t[10]=d-g*h}else if(e.order==="XZY"){const d=r*l,f=r*c,v=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=r*u,t[9]=f*h-v,t[2]=v*h-f,t[6]=o*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Ip)}lookAt(e,t,i){const a=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),An.crossVectors(i,fi),An.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),An.crossVectors(i,fi)),An.normalize(),mr.crossVectors(fi,An),a[0]=An.x,a[4]=mr.x,a[8]=fi.x,a[1]=An.y,a[5]=mr.y,a[9]=fi.y,a[2]=An.z,a[6]=mr.z,a[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],_=i[3],M=i[7],x=i[11],C=i[15],w=a[0],T=a[4],k=a[8],S=a[12],y=a[1],A=a[5],D=a[9],I=a[13],B=a[2],j=a[6],H=a[10],J=a[14],G=a[3],ie=a[7],ne=a[11],Ee=a[15];return s[0]=r*w+o*y+l*B+c*G,s[4]=r*T+o*A+l*j+c*ie,s[8]=r*k+o*D+l*H+c*ne,s[12]=r*S+o*I+l*J+c*Ee,s[1]=u*w+h*y+d*B+f*G,s[5]=u*T+h*A+d*j+f*ie,s[9]=u*k+h*D+d*H+f*ne,s[13]=u*S+h*I+d*J+f*Ee,s[2]=v*w+g*y+m*B+p*G,s[6]=v*T+g*A+m*j+p*ie,s[10]=v*k+g*D+m*H+p*ne,s[14]=v*S+g*I+m*J+p*Ee,s[3]=_*w+M*y+x*B+C*G,s[7]=_*T+M*A+x*j+C*ie,s[11]=_*k+M*D+x*H+C*ne,s[15]=_*S+M*I+x*J+C*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+s*l*h-a*c*h-s*o*d+i*c*d+a*o*f-i*l*f)+g*(+t*l*f-t*c*d+s*r*d-a*r*f+a*c*u-s*l*u)+m*(+t*c*h-t*o*f-s*r*h+i*r*f+s*o*u-i*c*u)+p*(-a*o*u-t*l*h+t*o*d+a*r*h-i*r*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],v=e[12],g=e[13],m=e[14],p=e[15],_=h*m*c-g*d*c+g*l*f-o*m*f-h*l*p+o*d*p,M=v*d*c-u*m*c-v*l*f+r*m*f+u*l*p-r*d*p,x=u*g*c-v*h*c+v*o*f-r*g*f-u*o*p+r*h*p,C=v*h*l-u*g*l-v*o*d+r*g*d+u*o*m-r*h*m,w=t*_+i*M+a*x+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=_*T,e[1]=(g*d*s-h*m*s-g*a*f+i*m*f+h*a*p-i*d*p)*T,e[2]=(o*m*s-g*l*s+g*a*c-i*m*c-o*a*p+i*l*p)*T,e[3]=(h*l*s-o*d*s-h*a*c+i*d*c+o*a*f-i*l*f)*T,e[4]=M*T,e[5]=(u*m*s-v*d*s+v*a*f-t*m*f-u*a*p+t*d*p)*T,e[6]=(v*l*s-r*m*s-v*a*c+t*m*c+r*a*p-t*l*p)*T,e[7]=(r*d*s-u*l*s+u*a*c-t*d*c-r*a*f+t*l*f)*T,e[8]=x*T,e[9]=(v*h*s-u*g*s-v*i*f+t*g*f+u*i*p-t*h*p)*T,e[10]=(r*g*s-v*o*s+v*i*c-t*g*c-r*i*p+t*o*p)*T,e[11]=(u*o*s-r*h*s-u*i*c+t*h*c+r*i*f-t*o*f)*T,e[12]=C*T,e[13]=(u*g*a-v*h*a+v*i*d-t*g*d-u*i*m+t*h*m)*T,e[14]=(v*o*a-r*g*a-v*i*l+t*g*l+r*i*m-t*o*m)*T,e[15]=(r*h*a-u*o*a+u*i*l-t*h*l-r*i*d+t*o*d)*T,this}scale(e){const t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,u=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,s=t._x,r=t._y,o=t._z,l=t._w,c=s+s,u=r+r,h=o+o,d=s*c,f=s*u,v=s*h,g=r*u,m=r*h,p=o*h,_=l*c,M=l*u,x=l*h,C=i.x,w=i.y,T=i.z;return a[0]=(1-(g+p))*C,a[1]=(f+x)*C,a[2]=(v-M)*C,a[3]=0,a[4]=(f-x)*w,a[5]=(1-(d+p))*w,a[6]=(m+_)*w,a[7]=0,a[8]=(v+M)*T,a[9]=(m-_)*T,a[10]=(1-(d+g))*T,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;let s=Ca.set(a[0],a[1],a[2]).length();const r=Ca.set(a[4],a[5],a[6]).length(),o=Ca.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),e.x=a[12],e.y=a[13],e.z=a[14],Oi.copy(this);const c=1/s,u=1/r,h=1/o;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=h,Oi.elements[9]*=h,Oi.elements[10]*=h,t.setFromRotationMatrix(Oi),i.x=s,i.y=r,i.z=o,this}makePerspective(e,t,i,a,s,r,o=vn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-a),h=(t+e)/(t-e),d=(i+a)/(i-a);let f,v;if(o===vn)f=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===to)f=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,a,s,r,o=vn){const l=this.elements,c=1/(t-e),u=1/(i-a),h=1/(r-s),d=(t+e)*c,f=(i+a)*u;let v,g;if(o===vn)v=(r+s)*h,g=-2*h;else if(o===to)v=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ca=new P,Oi=new dt,Dp=new P(0,0,0),Ip=new P(1,1,1),An=new P,mr=new P,fi=new P,Ru=new dt,ku=new Ki;class tn{constructor(e=0,t=0,i=0,a=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(si(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-si(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(si(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-si(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(si(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-si(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class Td{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Up=0;const Cu=new P,Pa=new Ki,ln=new dt,gr=new P,Ts=new P,Np=new P,Fp=new Ki,Pu=new P(1,0,0),Lu=new P(0,1,0),Du=new P(0,0,1),Iu={type:"added"},Op={type:"removed"},La={type:"childadded",child:null},Ko={type:"childremoved",child:null};class Ot extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new P,t=new tn,i=new Ki,a=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new dt},normalMatrix:{value:new Oe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pa.setFromAxisAngle(e,t),this.quaternion.multiply(Pa),this}rotateOnWorldAxis(e,t){return Pa.setFromAxisAngle(e,t),this.quaternion.premultiply(Pa),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gr.copy(e):gr.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Ts,gr,this.up):ln.lookAt(gr,Ts,this.up),this.quaternion.setFromRotationMatrix(ln),a&&(ln.extractRotation(a.matrixWorld),Pa.setFromRotationMatrix(ln),this.quaternion.premultiply(Pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),La.child=e,this.dispatchEvent(La),La.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),La.child=e,this.dispatchEvent(La),La.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),v=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=a,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}}Ot.DEFAULT_UP=new P(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new P,cn=new P,jo=new P,un=new P,Da=new P,Ia=new P,Uu=new P,qo=new P,Xo=new P,Yo=new P,$o=new je,Zo=new je,Jo=new je;class Ai{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Bi.subVectors(e,t),a.cross(Bi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){Bi.subVectors(a,t),cn.subVectors(i,t),jo.subVectors(e,t);const r=Bi.dot(Bi),o=Bi.dot(cn),l=Bi.dot(jo),c=cn.dot(cn),u=cn.dot(jo),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,v=(r*u-o*l)*d;return s.set(1-f-v,v,f)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(e,t,i,a,s,r,o,l){return this.getBarycoord(e,t,i,a,un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,un.x),l.addScaledVector(r,un.y),l.addScaledVector(o,un.z),l)}static getInterpolatedAttribute(e,t,i,a,s,r){return $o.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),$o.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,i),Jo.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector($o,s.x),r.addScaledVector(Zo,s.y),r.addScaledVector(Jo,s.z),r}static isFrontFacing(e,t,i,a){return Bi.subVectors(i,t),cn.subVectors(e,t),Bi.cross(cn).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Bi.cross(cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,s=this.c;let r,o;Da.subVectors(a,i),Ia.subVectors(s,i),qo.subVectors(e,i);const l=Da.dot(qo),c=Ia.dot(qo);if(l<=0&&c<=0)return t.copy(i);Xo.subVectors(e,a);const u=Da.dot(Xo),h=Ia.dot(Xo);if(u>=0&&h<=u)return t.copy(a);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(i).addScaledVector(Da,r);Yo.subVectors(e,s);const f=Da.dot(Yo),v=Ia.dot(Yo);if(v>=0&&f<=v)return t.copy(s);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Ia,o);const m=u*v-f*h;if(m<=0&&h-u>=0&&f-v>=0)return Uu.subVectors(s,a),o=(h-u)/(h-u+(f-v)),t.copy(a).addScaledVector(Uu,o);const p=1/(m+g+d);return r=g*p,o=d*p,t.copy(i).addScaledVector(Da,r).addScaledVector(Ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Qo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,i,a=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.toWorkingColorSpace(this,a),this}setHSL(e,t,i,a=Ze.workingColorSpace){if(e=bp(e,1),t=si(t,0,1),i=si(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Qo(r,s,e+1/3),this.g=Qo(r,s,e),this.b=Qo(r,s,e-1/3)}return Ze.toWorkingColorSpace(this,a),this}setStyle(e,t=It){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const i=Ad[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}copyLinearToSRGB(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Ze.fromWorkingColorSpace(Jt.copy(this),e),Math.round(si(Jt.r*255,0,255))*65536+Math.round(si(Jt.g*255,0,255))*256+Math.round(si(Jt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Jt.copy(this),t);const i=Jt.r,a=Jt.g,s=Jt.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=It){Ze.fromWorkingColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,a=Jt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(vr);const i=No(Rn.h,vr.h,t),a=No(Rn.s,vr.s,t),s=No(Rn.l,vr.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new ve;ve.NAMES=Ad;let Bp=0;class Wn extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=zn(),this.name="",this.blending=da,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=zl,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==da&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==zl&&(i.blendDst=this.blendDst),this.blendEquation!==na&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ea&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ea&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ea&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xc extends Wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=zp();function zp(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(c&8388608);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:a,mantissaTable:s,exponentTable:r,offsetTable:o}}function Hp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=si(n,-65504,65504),mn.floatView[0]=n;const e=mn.uint32View[0],t=e>>23&511;return mn.baseTable[t]+((e&8388607)>>mn.shiftTable[t])}function Vp(n){const e=n>>10;return mn.uint32View[0]=mn.mantissaTable[mn.offsetTable[e]+(n&1023)]+mn.exponentTable[e],mn.floatView[0]}const fa={toHalfFloat:Hp,fromHalfFloat:Vp},Pt=new P,xr=new Ae;class it{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sc,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),a=ft(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),a=ft(a,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sc&&(e.usage=this.usage),e}}class Rd extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class kd extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Bt extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Gp=0;const bi=new dt,el=new Ot,Ua=new P,pi=new sr,As=new sr,Vt=new P;class kt extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?kd:Rd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,a=t.count;i<a;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const s=t[i];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(pi.min,As.min),pi.expandByPoint(Vt),Vt.addVectors(pi.max,As.max),pi.expandByPoint(Vt)):(pi.expandByPoint(As.min),pi.expandByPoint(As.max))}pi.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Vt.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Vt));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vt.fromBufferAttribute(o,c),l&&(Ua.fromBufferAttribute(e,c),Vt.add(Ua)),a=Math.max(a,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<i.count;k++)o[k]=new P,l[k]=new P;const c=new P,u=new P,h=new P,d=new Ae,f=new Ae,v=new Ae,g=new P,m=new P;function p(k,S,y){c.fromBufferAttribute(i,k),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),d.fromBufferAttribute(s,k),f.fromBufferAttribute(s,S),v.fromBufferAttribute(s,y),u.sub(c),h.sub(c),f.sub(d),v.sub(d);const A=1/(f.x*v.y-v.x*f.y);isFinite(A)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(A),o[k].add(g),o[S].add(g),o[y].add(g),l[k].add(m),l[S].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let k=0,S=_.length;k<S;++k){const y=_[k],A=y.start,D=y.count;for(let I=A,B=A+D;I<B;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new P,x=new P,C=new P,w=new P;function T(k){C.fromBufferAttribute(a,k),w.copy(C);const S=o[k];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(w,S);const A=x.dot(l[k])<0?-1:1;r.setXYZW(k,M.x,M.y,M.z,A)}for(let k=0,S=_.length;k<S;++k){const y=_[k],A=y.start,D=y.count;for(let I=A,B=A+D;I<B;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const a=new P,s=new P,r=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const v=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)a.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let p=0;p<u;p++)d[v++]=c[f++]}return new it(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(a[l]=u,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const a=e.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nu=new dt,Xn=new qc,yr=new rr,Fu=new P,Mr=new P,_r=new P,br=new P,tl=new P,Sr=new P,Ou=new P,wr=new P;class Rt extends Ot{constructor(e=new kt,t=new Xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){Sr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(tl.fromBufferAttribute(h,e),r?Sr.addScaledVector(tl,u):Sr.addScaledVector(tl.sub(t),u))}t.add(Sr)}return t}raycast(e,t){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(s),Xn.copy(e.ray).recast(e.near),!(yr.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(yr,Fu)===null||Xn.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Nu.copy(s).invert(),Xn.copy(e.ray).applyMatrix4(Nu),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=M;x<C;x+=3){const w=o.getX(x),T=o.getX(x+1),k=o.getX(x+2);a=Er(this,p,e,i,c,u,h,w,T,k),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const _=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);a=Er(this,r,e,i,c,u,h,_,M,x),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=M;x<C;x+=3){const w=x,T=x+1,k=x+2;a=Er(this,p,e,i,c,u,h,w,T,k),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const _=m,M=m+1,x=m+2;a=Er(this,r,e,i,c,u,h,_,M,x),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Wp(n,e,t,i,a,s,r,o){let l;if(e.side===ii?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===ji,o),l===null)return null;wr.copy(o),wr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:n}}function Er(n,e,t,i,a,s,r,o,l,c){n.getVertexPosition(o,Mr),n.getVertexPosition(l,_r),n.getVertexPosition(c,br);const u=Wp(n,e,t,i,Mr,_r,br,Ou);if(u){const h=new P;Ai.getBarycoord(Ou,Mr,_r,br,h),a&&(u.uv=Ai.getInterpolatedAttribute(a,o,l,c,h,new Ae)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,o,l,c,h,new Ae)),r&&(u.normal=Ai.getInterpolatedAttribute(r,o,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};Ai.getNormal(Mr,_r,br,d.normal),u.face=d,u.barycoord=h}return u}class gs extends kt{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;v("z","y","x",-1,-1,i,t,e,r,s,0),v("z","y","x",1,-1,i,t,-e,r,s,1),v("x","z","y",1,1,e,i,t,a,r,2),v("x","z","y",1,-1,e,i,-t,a,r,3),v("x","y","z",1,-1,e,t,i,a,s,4),v("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function v(g,m,p,_,M,x,C,w,T,k,S){const y=x/T,A=C/k,D=x/2,I=C/2,B=w/2,j=T+1,H=k+1;let J=0,G=0;const ie=new P;for(let ne=0;ne<H;ne++){const Ee=ne*A-I;for(let We=0;We<j;We++){const mt=We*y-D;ie[g]=mt*_,ie[m]=Ee*M,ie[p]=B,c.push(ie.x,ie.y,ie.z),ie[g]=0,ie[m]=0,ie[p]=w>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(We/T),h.push(1-ne/k),J+=1}}for(let ne=0;ne<k;ne++)for(let Ee=0;Ee<T;Ee++){const We=d+Ee+j*ne,mt=d+Ee+j*(ne+1),X=d+(Ee+1)+j*(ne+1),te=d+(Ee+1)+j*ne;l.push(We,mt,te),l.push(mt,X,te),G+=6}o.addGroup(f,G,S),f+=G,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ls(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function ai(n){const e={};for(let t=0;t<n.length;t++){const i=ls(n[t]);for(const a in i)e[a]=i[a]}return e}function Kp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Js={clone:ls,merge:ai};var jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class st extends Wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Pd extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new P,Bu=new Ae,zu=new Ae;class Ei extends Pd{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wc*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kn.x,kn.y).multiplyScalar(-e/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kn.x,kn.y).multiplyScalar(-e/kn.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,zu),t.subVectors(zu,Bu)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,t-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Na=-90,Fa=1;class Xp extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Ei(Na,Fa,e,t);a.layers=this.layers,this.add(a);const s=new Ei(Na,Fa,e,t);s.layers=this.layers,this.add(s);const r=new Ei(Na,Fa,e,t);r.layers=this.layers,this.add(r);const o=new Ei(Na,Fa,e,t);o.layers=this.layers,this.add(o);const l=new Ei(Na,Fa,e,t);l.layers=this.layers,this.add(l);const c=new Ei(Na,Fa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,o,l]=t;for(const c of t)this.remove(c);if(e===vn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,s),e.setRenderTarget(i,1,a),e.render(t,r),e.setRenderTarget(i,2,a),e.render(t,o),e.setRenderTarget(i,3,a),e.render(t,l),e.setRenderTarget(i,4,a),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,a),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Ld extends Kt{constructor(e,t,i,a,s,r,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:as,super(e,t,i,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yp extends Wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Ld(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new gs(5,5,5),s=new st({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:yn});s.uniforms.tEquirect.value=t;const r=new Rt(a,s),o=t.minFilter;return t.minFilter===gn&&(t.minFilter=Nt),new Xp(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,a){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}const il=new P,$p=new P,Zp=new Oe;class ea{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=il.subVectors(i,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(il),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zp.getNormalMatrix(e),a=this.coplanarPoint(il).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yn=new rr,Tr=new P;class wo{constructor(e=new ea,t=new ea,i=new ea,a=new ea,s=new ea,r=new ea){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vn){const i=this.planes,a=e.elements,s=a[0],r=a[1],o=a[2],l=a[3],c=a[4],u=a[5],h=a[6],d=a[7],f=a[8],v=a[9],g=a[10],m=a[11],p=a[12],_=a[13],M=a[14],x=a[15];if(i[0].setComponents(l-s,d-c,m-f,x-p).normalize(),i[1].setComponents(l+s,d+c,m+f,x+p).normalize(),i[2].setComponents(l+r,d+u,m+v,x+_).normalize(),i[3].setComponents(l-r,d-u,m-v,x-_).normalize(),i[4].setComponents(l-o,d-h,m-g,x-M).normalize(),t===vn)i[5].setComponents(l+o,d+h,m+g,x+M).normalize();else if(t===to)i[5].setComponents(o,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(e){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Tr.x=a.normal.x>0?e.max.x:e.min.x,Tr.y=a.normal.y>0?e.max.y:e.min.y,Tr.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dd(){let n=null,e=!1,t=null,i=null;function a(s,r){t(s,r),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Jp(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<h.length;f++){const v=h[d],g=h[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,v=h.length;f<v;f++){const g=h[f];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}class Eo extends kt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const s=e/2,r=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,h=e/o,d=t/l,f=[],v=[],g=[],m=[];for(let p=0;p<u;p++){const _=p*d-r;for(let M=0;M<c;M++){const x=M*h-s;v.push(x,-_,0),g.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const M=_+c*p,x=_+c*(p+1),C=_+1+c*(p+1),w=_+1+c*p;f.push(M,x,w),f.push(x,C,w)}this.setIndex(f),this.setAttribute("position",new Bt(v,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.width,e.height,e.widthSegments,e.heightSegments)}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,xg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Qp,alphahash_pars_fragment:em,alphamap_fragment:tm,alphamap_pars_fragment:im,alphatest_fragment:nm,alphatest_pars_fragment:am,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:um,bsdfs:hm,iridescence_fragment:dm,bumpmap_pars_fragment:fm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:vm,color_fragment:xm,color_pars_fragment:ym,color_pars_vertex:Mm,color_vertex:_m,common:bm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Em,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Rm,colorspace_fragment:km,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Dm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Km,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:zm,lightmap_pars_fragment:Hm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Wm,lights_toon_fragment:jm,lights_toon_pars_fragment:qm,lights_phong_fragment:Xm,lights_phong_pars_fragment:Ym,lights_physical_fragment:$m,lights_physical_pars_fragment:Zm,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:e0,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:a0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:u0,morphinstance_vertex:h0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:v0,normal_pars_fragment:x0,normal_pars_vertex:y0,normal_vertex:M0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:k0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:z0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:K0,transmission_fragment:j0,transmission_pars_fragment:q0,uv_pars_fragment:X0,uv_pars_vertex:Y0,uv_vertex:$0,worldpos_vertex:Z0,background_vert:J0,background_frag:Q0,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ig,cube_frag:ng,depth_vert:ag,depth_frag:sg,distanceRGBA_vert:rg,distanceRGBA_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:ug,linedashed_frag:hg,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:vg,meshnormal_vert:xg,meshnormal_frag:yg,meshphong_vert:Mg,meshphong_frag:_g,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Rg,shadow_frag:kg,sprite_vert:Cg,sprite_frag:Pg},ae={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Yi={basic:{uniforms:ai([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:ai([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ve(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:ai([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:ai([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:ai([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ve(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:ai([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:ai([ae.points,ae.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:ai([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:ai([ae.common,ae.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:ai([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:ai([ae.sprite,ae.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:ai([ae.common,ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:ai([ae.lights,ae.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Yi.physical={uniforms:ai([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Ar={r:0,b:0,g:0},$n=new tn,Lg=new dt;function Dg(n,e,t,i,a,s,r){const o=new ve(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function v(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function g(_){let M=!1;const x=v(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,M){const x=v(M);x&&(x.isCubeTexture||x.mapping===bo)?(u===void 0&&(u=new Rt(new gs(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:ls(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),$n.copy(M.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler($n)),u.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ut,(h!==x||d!==x.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Rt(new Eo(2,2),new st({name:"BackgroundMaterial",uniforms:ls(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Ar,Cd(n)),i.buffers.color.setClear(Ar.r,Ar.g,Ar.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:m}}function Ig(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let s=a,r=!1;function o(y,A,D,I,B){let j=!1;const H=h(I,D,A);s!==H&&(s=H,c(s.object)),j=f(y,I,D,B),j&&v(y,I,D,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,x(y,A,D,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,A,D){const I=D.wireframe===!0;let B=i[y.id];B===void 0&&(B={},i[y.id]=B);let j=B[A.id];j===void 0&&(j={},B[A.id]=j);let H=j[I];return H===void 0&&(H=d(l()),j[I]=H),H}function d(y){const A=[],D=[],I=[];for(let B=0;B<t;B++)A[B]=0,D[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:I,object:y,attributes:{},index:null}}function f(y,A,D,I){const B=s.attributes,j=A.attributes;let H=0;const J=D.getAttributes();for(const G in J)if(J[G].location>=0){const ne=B[G];let Ee=j[G];if(Ee===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Ee=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Ee=y.instanceColor)),ne===void 0||ne.attribute!==Ee||Ee&&ne.data!==Ee.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function v(y,A,D,I){const B={},j=A.attributes;let H=0;const J=D.getAttributes();for(const G in J)if(J[G].location>=0){let ne=j[G];ne===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor));const Ee={};Ee.attribute=ne,ne&&ne.data&&(Ee.data=ne.data),B[G]=Ee,H++}s.attributes=B,s.attributesNum=H,s.index=I}function g(){const y=s.newAttributes;for(let A=0,D=y.length;A<D;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){const D=s.newAttributes,I=s.enabledAttributes,B=s.attributeDivisors;D[y]=1,I[y]===0&&(n.enableVertexAttribArray(y),I[y]=1),B[y]!==A&&(n.vertexAttribDivisor(y,A),B[y]=A)}function _(){const y=s.newAttributes,A=s.enabledAttributes;for(let D=0,I=A.length;D<I;D++)A[D]!==y[D]&&(n.disableVertexAttribArray(D),A[D]=0)}function M(y,A,D,I,B,j,H){H===!0?n.vertexAttribIPointer(y,A,D,B,j):n.vertexAttribPointer(y,A,D,I,B,j)}function x(y,A,D,I){g();const B=I.attributes,j=D.getAttributes(),H=A.defaultAttributeValues;for(const J in j){const G=j[J];if(G.location>=0){let ie=B[J];if(ie===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),ie!==void 0){const ne=ie.normalized,Ee=ie.itemSize,We=e.get(ie);if(We===void 0)continue;const mt=We.buffer,X=We.type,te=We.bytesPerElement,_e=X===n.INT||X===n.UNSIGNED_INT||ie.gpuType===Hc;if(ie.isInterleavedBufferAttribute){const re=ie.data,Pe=re.stride,Ue=ie.offset;if(re.isInstancedInterleavedBuffer){for(let Ke=0;Ke<G.locationSize;Ke++)p(G.location+Ke,re.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ke=0;Ke<G.locationSize;Ke++)m(G.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Ke=0;Ke<G.locationSize;Ke++)M(G.location+Ke,Ee/G.locationSize,X,ne,Pe*te,(Ue+Ee/G.locationSize*Ke)*te,_e)}else{if(ie.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)p(G.location+re,ie.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let re=0;re<G.locationSize;re++)m(G.location+re);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let re=0;re<G.locationSize;re++)M(G.location+re,Ee/G.locationSize,X,ne,Ee*te,Ee/G.locationSize*re*te,_e)}}else if(H!==void 0){const ne=H[J];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(G.location,ne);break;case 3:n.vertexAttrib3fv(G.location,ne);break;case 4:n.vertexAttrib4fv(G.location,ne);break;default:n.vertexAttrib1fv(G.location,ne)}}}}_()}function C(){k();for(const y in i){const A=i[y];for(const D in A){const I=A[D];for(const B in I)u(I[B].object),delete I[B];delete A[D]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const A=i[y.id];for(const D in A){const I=A[D];for(const B in I)u(I[B].object),delete I[B];delete A[D]}delete i[y.id]}function T(y){for(const A in i){const D=i[A];if(D[y.id]===void 0)continue;const I=D[y.id];for(const B in I)u(I[B].object),delete I[B];delete D[y.id]}}function k(){S(),r=!0,s!==a&&(s=a,c(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:k,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Ug(n,e,t){let i;function a(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function r(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let v=0;v<h;v++)f+=u[v];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)r(c[v],u[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*d[g];t.update(v,i,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ng(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(T){return!(T!==ei&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const k=T===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ii&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ci&&!k)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:w}}function Fg(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new ea,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||a;return a=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!a||v===null||v.length===0||s&&!m)s?u(null):c();else{const _=s?0:i,M=_*4;let x=p.clippingState||null;l.value=x,x=u(v,d,M,f);for(let C=0;C!==M;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,v){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==g;++M,x+=4)r.copy(h[M]).applyMatrix4(_,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Og(n){let e=new WeakMap;function t(r,o){return o===Xl?r.mapping=as:o===Yl&&(r.mapping=ss),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Xl||o===Yl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Yp(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",a),t(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Yc extends Pd{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ja=4,Hu=[.125,.215,.35,.446,.526,.582],aa=20,nl=new Yc,Vu=new ve;let al=null,sl=0,rl=0,ol=!1;const ta=(1+Math.sqrt(5))/2,Oa=1/ta,Gu=[new P(-ta,Oa,0),new P(ta,Oa,0),new P(-Oa,0,ta),new P(Oa,0,ta),new P(0,ta,-Oa),new P(0,ta,Oa),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Wu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100){al=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,a,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(al,sl,rl),this._renderer.xr.enabled=ol,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),al=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:vi,format:ei,colorSpace:ps,depthBuffer:!1},a=Ku(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(s)),this._blurMaterial=zg(s,e,t)}return a}_compileMaterial(e){const t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,nl)}_sceneToCubeUV(e,t,i,a){const o=new Ei(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Vu),u.toneMapping=Bn,u.autoClear=!1;const f=new Xc({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),v=new Rt(new gs,f);let g=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Vu),g=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Rr(a,_*M,p>2?M:0,M,M),u.setRenderTarget(a),g&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===as||e.mapping===ss;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Rt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Rr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,nl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gu[(a-s-1)%Gu.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,a,"latitudinal",s),this._halfBlur(r,e,i,i,a,"longitudinal",s)}_halfBlur(e,t,i,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Rt(this._lodPlanes[a],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*aa-1),g=s/v,m=isFinite(s)?1+Math.floor(u*g):aa;m>aa&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${aa}`);const p=[];let _=0;for(let T=0;T<aa;++T){const k=T/g,S=Math.exp(-k*k/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-i;const x=this._sizeLods[a],C=3*x*(a>M-ja?a-M+ja:0),w=4*(this._cubeSize-x);Rr(t,C,w,3*x,2*x),l.setRenderTarget(t),l.render(h,nl)}}function Bg(n){const e=[],t=[],i=[];let a=n;const s=n-ja+1+Hu.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);t.push(o);let l=1/o;r>n-ja?l=Hu[r-n+ja-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,v=6,g=3,m=2,p=1,_=new Float32Array(g*v*f),M=new Float32Array(m*v*f),x=new Float32Array(p*v*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,k=w>2?0:-1,S=[T,k,0,T+2/3,k,0,T+2/3,k+1,0,T,k,0,T+2/3,k+1,0,T,k+1,0];_.set(S,g*v*w),M.set(d,m*v*w);const y=[w,w,w,w,w,w];x.set(y,p*v*w)}const C=new kt;C.setAttribute("position",new it(_,g)),C.setAttribute("uv",new it(M,m)),C.setAttribute("faceIndex",new it(x,p)),e.push(C),a>ja&&a--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ku(n,e,t){const i=new Wi(n,e,t);return i.texture.mapping=bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function zg(n,e,t){const i=new Float32Array(aa),a=new P(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:aa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:$c(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function ju(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function qu(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function $c(){return`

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
	`}function Hg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Xl||l===Yl,u=l===as||l===ss;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Wu(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&a(f)?(t===null&&(t=new Wu(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function Vg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Fs("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Gg(n,e,t,i){const a={},s=new WeakMap;function r(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",r),delete a[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return a[d.id]===!0||(d.addEventListener("dispose",r),a[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const v in d)e.update(d[v],n.ARRAY_BUFFER);const f=h.morphAttributes;for(const v in f){const g=f[v];for(let m=0,p=g.length;m<p;m++)e.update(g[m],n.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,v=h.attributes.position;let g=0;if(f!==null){const _=f.array;g=f.version;for(let M=0,x=_.length;M<x;M+=3){const C=_[M+0],w=_[M+1],T=_[M+2];d.push(C,w,w,T,T,C)}}else if(v!==void 0){const _=v.array;g=v.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const C=M+0,w=M+1,T=M+2;d.push(C,w,w,T,T,C)}}else return;const m=new(Sd(d)?kd:Rd)(d,1);m.version=g;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Wg(n,e,t){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*r),t.update(f,i,1)}function c(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,s,d*r,v),t.update(f,i,v))}function u(d,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];t.update(m,i,1)}function h(d,f,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,g,0,v);let p=0;for(let _=0;_<v;_++)p+=f[_]*g[_];t.update(p,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Kg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function jg(n,e,t){const i=new WeakMap,a=new je;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let x=o.attributes.position.count*M,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*C*4*h),T=new Ed(w,x,C,h);T.type=Ci,T.needsUpdate=!0;const k=M*4;for(let y=0;y<h;y++){const A=m[y],D=p[y],I=_[y],B=x*C*4*y;for(let j=0;j<A.count;j++){const H=j*k;f===!0&&(a.fromBufferAttribute(A,j),w[B+H+0]=a.x,w[B+H+1]=a.y,w[B+H+2]=a.z,w[B+H+3]=0),v===!0&&(a.fromBufferAttribute(D,j),w[B+H+4]=a.x,w[B+H+5]=a.y,w[B+H+6]=a.z,w[B+H+7]=0),g===!0&&(a.fromBufferAttribute(I,j),w[B+H+8]=a.x,w[B+H+9]=a.y,w[B+H+10]=a.z,w[B+H+11]=I.itemSize===4?a.w:1)}}d={count:h,texture:T,size:new Ae(x,C)},i.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function qg(n,e,t,i){let a=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==c&&(e.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}class Id extends Kt{constructor(e,t,i,a,s,r,o,l,c,u=$a){if(u!==$a&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===$a&&(i=ya),i===void 0&&u===os&&(i=rs),super(null,a,s,r,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ud=new Kt,Xu=new Id(1,1),Nd=new Ed,Fd=new Pp,Od=new Ld,Yu=[],$u=[],Zu=new Float32Array(16),Ju=new Float32Array(9),Qu=new Float32Array(4);function vs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=Yu[a];if(s===void 0&&(s=new Float32Array(a),Yu[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(s,o)}return s}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function To(n,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function $g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function Jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,i))return;Qu.set(i),n.uniformMatrix2fv(this.addr,!1,Qu),Ht(t,i)}}function Qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,i))return;Ju.set(i),n.uniformMatrix3fv(this.addr,!1,Ju),Ht(t,i)}}function ev(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,i))return;Zu.set(i),n.uniformMatrix4fv(this.addr,!1,Zu),Ht(t,i)}}function tv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function sv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function cv(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(Xu.compareFunction=bd,s=Xu):s=Ud,t.setTexture2D(e||s,a)}function uv(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||Fd,a)}function hv(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Od,a)}function dv(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Nd,a)}function fv(n){switch(n){case 5126:return Xg;case 35664:return Yg;case 35665:return $g;case 35666:return Zg;case 35674:return Jg;case 35675:return Qg;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return iv;case 35668:case 35672:return nv;case 35669:case 35673:return av;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return dv}}function pv(n,e){n.uniform1fv(this.addr,e)}function mv(n,e){const t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function gv(n,e){const t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function vv(n,e){const t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function xv(n,e){const t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yv(n,e){const t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mv(n,e){const t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _v(n,e){n.uniform1iv(this.addr,e)}function bv(n,e){n.uniform2iv(this.addr,e)}function Sv(n,e){n.uniform3iv(this.addr,e)}function wv(n,e){n.uniform4iv(this.addr,e)}function Ev(n,e){n.uniform1uiv(this.addr,e)}function Tv(n,e){n.uniform2uiv(this.addr,e)}function Av(n,e){n.uniform3uiv(this.addr,e)}function Rv(n,e){n.uniform4uiv(this.addr,e)}function kv(n,e,t){const i=this.cache,a=e.length,s=To(t,a);zt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==a;++r)t.setTexture2D(e[r]||Ud,s[r])}function Cv(n,e,t){const i=this.cache,a=e.length,s=To(t,a);zt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||Fd,s[r])}function Pv(n,e,t){const i=this.cache,a=e.length,s=To(t,a);zt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||Od,s[r])}function Lv(n,e,t){const i=this.cache,a=e.length,s=To(t,a);zt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||Nd,s[r])}function Dv(n){switch(n){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return vv;case 35674:return xv;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return _v;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}class Iv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fv(t.type)}}class Uv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dv(t.type)}}class Nv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,t[o.id],i)}}}const ll=/(\w+)(\])?(\[|\.)?/g;function eh(n,e){n.seq.push(e),n.map[e.id]=e}function Fv(n,e,t){const i=n.name,a=i.length;for(ll.lastIndex=0;;){const s=ll.exec(i),r=ll.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){eh(t,c===void 0?new Iv(o,n,e):new Uv(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Nv(o),eh(t,h)),t=h}}}class Yr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const s=e.getActiveUniform(t,a),r=e.getUniformLocation(t,s.name);Fv(s,r,this)}}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function th(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ov=37297;let Bv=0;function zv(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const ih=new Oe;function Hv(n){Ze._getMatrix(ih,Ze.workingColorSpace,n);const e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case So:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=n.getShaderInfoLog(e).trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+zv(n.getShaderSource(e),r)}else return a}function Vv(n,e){const t=Hv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gv(n,e){let t;switch(e){case rd:t="Linear";break;case od:t="Reinhard";break;case ld:t="Cineon";break;case cd:t="ACESFilmic";break;case ud:t="AgX";break;case hd:t="Neutral";break;case up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new P;function Wv(){Ze.getLuminanceCoefficients(kr);const n=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function jv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Os(n){return n!==""}function ah(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(Xv,$v)}const Yv=new Map;function $v(n,e){let t=He[e];if(t===void 0){const i=Yv.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ec(t)}const Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(n){return n.replace(Zv,Jv)}function Jv(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function oh(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Qv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===dn&&(e="SHADOWMAP_TYPE_VSM"),e}function ex(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case ss:e="ENVMAP_TYPE_CUBE";break;case bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function ix(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sd:e="ENVMAP_BLENDING_MULTIPLY";break;case lp:e="ENVMAP_BLENDING_MIX";break;case cp:e="ENVMAP_BLENDING_ADD";break}return e}function nx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ax(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Qv(t),c=ex(t),u=tx(t),h=ix(t),d=nx(t),f=Kv(t),v=jv(s),g=a.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Os).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(m=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?He.tonemapping_pars_fragment:"",t.toneMapping!==Bn?Gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Vv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),r=Ec(r),r=ah(r,t),r=sh(r,t),o=Ec(o),o=ah(o,t),o=sh(o,t),r=rh(r),o=rh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+r,x=_+p+o,C=th(a,a.VERTEX_SHADER,M),w=th(a,a.FRAGMENT_SHADER,x);a.attachShader(g,C),a.attachShader(g,w),t.index0AttributeName!==void 0?a.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){const D=a.getProgramInfoLog(g).trim(),I=a.getShaderInfoLog(C).trim(),B=a.getShaderInfoLog(w).trim();let j=!0,H=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,g,C,w);else{const J=nh(a,C,"vertex"),G=nh(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+J+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||B==="")&&(H=!1);H&&(A.diagnostics={runnable:j,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:B,prefix:p}})}a.deleteShader(C),a.deleteShader(w),k=new Yr(a,g),S=qv(a,g)}let k;this.getUniforms=function(){return k===void 0&&T(this),k};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(g,Ov)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=w,this}let sx=0;class rx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ox(e),t.set(e,i)),i}}class ox{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}}function lx(n,e,t,i,a,s,r){const o=new Td,l=new rx,c=new Set,u=[],h=a.logarithmicDepthBuffer,d=a.vertexTextures;let f=a.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,A,D,I){const B=D.fog,j=I.geometry,H=S.isMeshStandardMaterial?D.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),G=J&&J.mapping===bo?J.image.height:null,ie=v[S.type];S.precision!==null&&(f=a.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ne=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ee=ne!==void 0?ne.length:0;let We=0;j.morphAttributes.position!==void 0&&(We=1),j.morphAttributes.normal!==void 0&&(We=2),j.morphAttributes.color!==void 0&&(We=3);let mt,X,te,_e;if(ie){const ct=Yi[ie];mt=ct.vertexShader,X=ct.fragmentShader}else mt=S.vertexShader,X=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),_e=l.getFragmentShaderID(S);const re=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,Ke=I.isBatchedMesh===!0,Et=!!S.map,Qe=!!S.matcap,Ct=!!J,F=!!S.aoMap,Mi=!!S.lightMap,qe=!!S.bumpMap,Xe=!!S.normalMap,ke=!!S.displacementMap,bt=!!S.emissiveMap,Re=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,O=S.clearcoat>0,Y=S.dispersion>0,Z=S.iridescence>0,q=S.sheen>0,be=S.transmission>0,oe=b&&!!S.anisotropyMap,de=O&&!!S.clearcoatMap,et=O&&!!S.clearcoatNormalMap,Q=O&&!!S.clearcoatRoughnessMap,fe=Z&&!!S.iridescenceMap,Ce=Z&&!!S.iridescenceThicknessMap,Le=q&&!!S.sheenColorMap,pe=q&&!!S.sheenRoughnessMap,Ye=!!S.specularMap,ze=!!S.specularColorMap,vt=!!S.specularIntensityMap,L=be&&!!S.transmissionMap,se=be&&!!S.thicknessMap,K=!!S.gradientMap,$=!!S.alphaMap,ue=S.alphaTest>0,le=!!S.alphaHash,Ne=!!S.extensions;let Tt=Bn;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Tt=n.toneMapping);const $t={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:mt,fragmentShader:X,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:_e,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ke,batchingColor:Ke&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ps,alphaToCoverage:!!S.alphaToCoverage,map:Et,matcap:Qe,envMap:Ct,envMapMode:Ct&&J.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Mi,bumpMap:qe,normalMap:Xe,displacementMap:d&&ke,emissiveMap:bt,normalMapObjectSpace:Xe&&S.normalMapType===pp,normalMapTangentSpace:Xe&&S.normalMapType===_d,metalnessMap:Re,roughnessMap:R,anisotropy:b,anisotropyMap:oe,clearcoat:O,clearcoatMap:de,clearcoatNormalMap:et,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:Z,iridescenceMap:fe,iridescenceThicknessMap:Ce,sheen:q,sheenColorMap:Le,sheenRoughnessMap:pe,specularMap:Ye,specularColorMap:ze,specularIntensityMap:vt,transmission:be,transmissionMap:L,thicknessMap:se,gradientMap:K,opaque:S.transparent===!1&&S.blending===da&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:ue,alphaHash:le,combine:S.combine,mapUv:Et&&g(S.map.channel),aoMapUv:F&&g(S.aoMap.channel),lightMapUv:Mi&&g(S.lightMap.channel),bumpMapUv:qe&&g(S.bumpMap.channel),normalMapUv:Xe&&g(S.normalMap.channel),displacementMapUv:ke&&g(S.displacementMap.channel),emissiveMapUv:bt&&g(S.emissiveMap.channel),metalnessMapUv:Re&&g(S.metalnessMap.channel),roughnessMapUv:R&&g(S.roughnessMap.channel),anisotropyMapUv:oe&&g(S.anisotropyMap.channel),clearcoatMapUv:de&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:et&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(S.sheenRoughnessMap.channel),specularMapUv:Ye&&g(S.specularMap.channel),specularColorMapUv:ze&&g(S.specularColorMap.channel),specularIntensityMapUv:vt&&g(S.specularIntensityMap.channel),transmissionMapUv:L&&g(S.transmissionMap.channel),thicknessMapUv:se&&g(S.thicknessMap.channel),alphaMapUv:$&&g(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xe||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!j.attributes.uv&&(Et||$),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Pe,skinning:I.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:We,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Et&&S.map.isVideoTexture===!0&&Ze.getTransfer(S.map.colorSpace)===ut,decodeVideoTextureEmissive:bt&&S.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(S.emissiveMap.colorSpace)===ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===ii,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const A in S.defines)y.push(A),y.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(_(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=v[S.type];let A;if(y){const D=Yi[y];A=Js.clone(D.uniforms)}else A=S.uniforms;return A}function C(S,y){let A;for(let D=0,I=u.length;D<I;D++){const B=u[D];if(B.cacheKey===y){A=B,++A.usedTimes;break}}return A===void 0&&(A=new ax(n,y,S,s),u.push(A)),A}function w(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:k}}function cx(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function ux(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function lh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ch(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(h,d,f,v,g,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function o(h,d,f,v,g,m){const p=r(h,d,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?a.push(p):t.push(p)}function l(h,d,f,v,g,m){const p=r(h,d,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?a.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||ux),i.length>1&&i.sort(d||lh),a.length>1&&a.sort(d||lh)}function u(){for(let h=e,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:o,unshift:l,finish:u,sort:c}}function hx(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new ch,n.set(i,[r])):a>=s.length?(r=new ch,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function dx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ve};break;case"SpotLight":t={position:new P,direction:new P,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function fx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let px=0;function mx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gx(n){const e=new dx,t=fx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const a=new P,s=new dt,r=new dt;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,_=0,M=0,x=0,C=0,w=0,T=0;c.sort(mx);for(let S=0,y=c.length;S<y;S++){const A=c[S],D=A.color,I=A.intensity,B=A.distance,j=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*I,h+=D.g*I,d+=D.b*I;else if(A.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(A.sh.coefficients[H],I);T++}else if(A.isDirectionalLight){const H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,G=t.get(A);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=A.shadow.matrix,_++}i.directional[f]=H,f++}else if(A.isSpotLight){const H=e.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(D).multiplyScalar(I),H.distance=B,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,i.spot[g]=H;const J=A.shadow;if(A.map&&(i.spotLightMap[C]=A.map,C++,J.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[g]=J.matrix,A.castShadow){const G=t.get(A);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=j,x++}g++}else if(A.isRectAreaLight){const H=e.get(A);H.color.copy(D).multiplyScalar(I),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=H,m++}else if(A.isPointLight){const H=e.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){const J=A.shadow,G=t.get(A);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=j,i.pointShadowMatrix[v]=A.shadow.matrix,M++}i.point[v]=H,v++}else if(A.isHemisphereLight){const H=e.get(A);H.skyColor.copy(A.color).multiplyScalar(I),H.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const k=i.hash;(k.directionalLength!==f||k.pointLength!==v||k.spotLength!==g||k.rectAreaLength!==m||k.hemiLength!==p||k.numDirectionalShadows!==_||k.numPointShadows!==M||k.numSpotShadows!==x||k.numSpotMaps!==C||k.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,k.directionalLength=f,k.pointLength=v,k.spotLength=g,k.rectAreaLength=m,k.hemiLength=p,k.numDirectionalShadows=_,k.numPointShadows=M,k.numSpotShadows=x,k.numSpotMaps=C,k.numLightProbes=T,i.version=px++)}function l(c,u){let h=0,d=0,f=0,v=0,g=0;const m=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const M=c[p];if(M.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function uh(n){const e=new gx(n),t=[],i=[];function a(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function r(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function vx(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new uh(n),e.set(a,[o])):s>=r.length?(o=new uh(n),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class xx extends Wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yx extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`;function bx(n,e,t){let i=new wo;const a=new Ae,s=new Ae,r=new je,o=new xx({depthPacking:fp}),l=new yx,c={},u=t.maxTextureSize,h={[ji]:ii,[ii]:ji,[pn]:pn},d=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Mx,fragmentShader:_x}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new kt;v.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Rt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let p=this.type;this.render=function(w,T,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),D=n.state;D.setBlending(yn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==dn&&this.type===dn,B=p===dn&&this.type!==dn;for(let j=0,H=w.length;j<H;j++){const J=w[j],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const ie=G.getFrameExtents();if(a.multiply(ie),s.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/ie.x),a.x=s.x*ie.x,G.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/ie.y),a.y=s.y*ie.y,G.mapSize.y=s.y)),G.map===null||I===!0||B===!0){const Ee=this.type!==dn?{minFilter:ri,magFilter:ri}:{};G.map!==null&&G.map.dispose(),G.map=new Wi(a.x,a.y,Ee),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const ne=G.getViewportCount();for(let Ee=0;Ee<ne;Ee++){const We=G.getViewport(Ee);r.set(s.x*We.x,s.y*We.y,s.x*We.z,s.y*We.w),D.viewport(r),G.updateMatrices(J,Ee),i=G.getFrustum(),x(T,k,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===dn&&_(G,k),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,A)};function _(w,T){const k=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Wi(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,k,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,k,f,g,null)}function M(w,T,k,S){let y=null;const A=k.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)y=A;else if(y=k.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=y.uuid,I=T.uuid;let B=c[D];B===void 0&&(B={},c[D]=B);let j=B[I];j===void 0&&(j=y.clone(),B[I]=j,T.addEventListener("dispose",C)),y=j}if(y.visible=T.visible,y.wireframe=T.wireframe,S===dn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=n.properties.get(y);D.light=k}return y}function x(w,T,k,S,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===dn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld);const I=e.update(w),B=w.material;if(Array.isArray(B)){const j=I.groups;for(let H=0,J=j.length;H<J;H++){const G=j[H],ie=B[G.materialIndex];if(ie&&ie.visible){const ne=M(w,ie,S,y);w.onBeforeShadow(n,w,T,k,I,ne,G),n.renderBufferDirect(k,null,I,ne,w,G),w.onAfterShadow(n,w,T,k,I,ne,G)}}}else if(B.visible){const j=M(w,B,S,y);w.onBeforeShadow(n,w,T,k,I,j,null),n.renderBufferDirect(k,null,I,j,w,null),w.onAfterShadow(n,w,T,k,I,j,null)}}const D=w.children;for(let I=0,B=D.length;I<B;I++)x(D[I],T,k,S,y)}function C(w){w.target.removeEventListener("dispose",C);for(const k in c){const S=c[k],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Sx={[Hl]:Vl,[Gl]:jl,[Wl]:ql,[ns]:Kl,[Vl]:Hl,[jl]:Gl,[ql]:Wl,[Kl]:ns};function wx(n,e){function t(){let L=!1;const se=new je;let K=null;const $=new je(0,0,0,0);return{setMask:function(ue){K!==ue&&!L&&(n.colorMask(ue,ue,ue,ue),K=ue)},setLocked:function(ue){L=ue},setClear:function(ue,le,Ne,Tt,$t){$t===!0&&(ue*=Tt,le*=Tt,Ne*=Tt),se.set(ue,le,Ne,Tt),$.equals(se)===!1&&(n.clearColor(ue,le,Ne,Tt),$.copy(se))},reset:function(){L=!1,K=null,$.set(-1,0,0,0)}}}function i(){let L=!1,se=!1,K=null,$=null,ue=null;return{setReversed:function(le){if(se!==le){const Ne=e.get("EXT_clip_control");se?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const Tt=ue;ue=null,this.setClear(Tt)}se=le},getReversed:function(){return se},setTest:function(le){le?re(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(le){K!==le&&!L&&(n.depthMask(le),K=le)},setFunc:function(le){if(se&&(le=Sx[le]),$!==le){switch(le){case Hl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case jl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=le}},setLocked:function(le){L=le},setClear:function(le){ue!==le&&(se&&(le=1-le),n.clearDepth(le),ue=le)},reset:function(){L=!1,K=null,$=null,ue=null,se=!1}}}function a(){let L=!1,se=null,K=null,$=null,ue=null,le=null,Ne=null,Tt=null,$t=null;return{setTest:function(ct){L||(ct?re(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(ct){se!==ct&&!L&&(n.stencilMask(ct),se=ct)},setFunc:function(ct,Ui,an){(K!==ct||$!==Ui||ue!==an)&&(n.stencilFunc(ct,Ui,an),K=ct,$=Ui,ue=an)},setOp:function(ct,Ui,an){(le!==ct||Ne!==Ui||Tt!==an)&&(n.stencilOp(ct,Ui,an),le=ct,Ne=Ui,Tt=an)},setLocked:function(ct){L=ct},setClear:function(ct){$t!==ct&&(n.clearStencil(ct),$t=ct)},reset:function(){L=!1,se=null,K=null,$=null,ue=null,le=null,Ne=null,Tt=null,$t=null}}}const s=new t,r=new i,o=new a,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,_=null,M=null,x=null,C=null,w=null,T=new ve(0,0,0),k=0,S=!1,y=null,A=null,D=null,I=null,B=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=J>=2);let ie=null,ne={};const Ee=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),mt=new je().fromArray(Ee),X=new je().fromArray(We);function te(L,se,K,$){const ue=new Uint8Array(4),le=n.createTexture();n.bindTexture(L,le),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<K;Ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(se+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return le}const _e={};_e[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),re(n.DEPTH_TEST),r.setFunc(ns),qe(!1),Xe(gu),re(n.CULL_FACE),F(yn);function re(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Pe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Ue(L,se){return h[L]!==se?(n.bindFramebuffer(L,se),h[L]=se,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=se),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Ke(L,se){let K=f,$=!1;if(L){K=d.get(se),K===void 0&&(K=[],d.set(se,K));const ue=L.textures;if(K.length!==ue.length||K[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Ne=ue.length;le<Ne;le++)K[le]=n.COLOR_ATTACHMENT0+le;K.length=ue.length,$=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,$=!0);$&&n.drawBuffers(K)}function Et(L){return v!==L?(n.useProgram(L),v=L,!0):!1}const Qe={[na]:n.FUNC_ADD,[Kf]:n.FUNC_SUBTRACT,[jf]:n.FUNC_REVERSE_SUBTRACT};Qe[qf]=n.MIN,Qe[Xf]=n.MAX;const Ct={[Yf]:n.ZERO,[$f]:n.ONE,[Zf]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[np]:n.SRC_ALPHA_SATURATE,[tp]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Jf]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[ip]:n.ONE_MINUS_DST_COLOR,[ep]:n.ONE_MINUS_DST_ALPHA,[ap]:n.CONSTANT_COLOR,[sp]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[op]:n.ONE_MINUS_CONSTANT_ALPHA};function F(L,se,K,$,ue,le,Ne,Tt,$t,ct){if(L===yn){g===!0&&(Pe(n.BLEND),g=!1);return}if(g===!1&&(re(n.BLEND),g=!0),L!==Wf){if(L!==m||ct!==S){if((p!==na||x!==na)&&(n.blendEquation(n.FUNC_ADD),p=na,x=na),ct)switch(L){case da:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wt:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,M=null,C=null,w=null,T.set(0,0,0),k=0,m=L,S=ct}return}ue=ue||se,le=le||K,Ne=Ne||$,(se!==p||ue!==x)&&(n.blendEquationSeparate(Qe[se],Qe[ue]),p=se,x=ue),(K!==_||$!==M||le!==C||Ne!==w)&&(n.blendFuncSeparate(Ct[K],Ct[$],Ct[le],Ct[Ne]),_=K,M=$,C=le,w=Ne),(Tt.equals(T)===!1||$t!==k)&&(n.blendColor(Tt.r,Tt.g,Tt.b,$t),T.copy(Tt),k=$t),m=L,S=!1}function Mi(L,se){L.side===pn?Pe(n.CULL_FACE):re(n.CULL_FACE);let K=L.side===ii;se&&(K=!K),qe(K),L.blending===da&&L.transparent===!1?F(yn):F(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const $=L.stencilWrite;o.setTest($),$&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(L){y!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),y=L)}function Xe(L){L!==Hf?(re(n.CULL_FACE),L!==A&&(L===gu?n.cullFace(n.BACK):L===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),A=L}function ke(L){L!==D&&(H&&n.lineWidth(L),D=L)}function bt(L,se,K){L?(re(n.POLYGON_OFFSET_FILL),(I!==se||B!==K)&&(n.polygonOffset(se,K),I=se,B=K)):Pe(n.POLYGON_OFFSET_FILL)}function Re(L){L?re(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function R(L){L===void 0&&(L=n.TEXTURE0+j-1),ie!==L&&(n.activeTexture(L),ie=L)}function b(L,se,K){K===void 0&&(ie===null?K=n.TEXTURE0+j-1:K=ie);let $=ne[K];$===void 0&&($={type:void 0,texture:void 0},ne[K]=$),($.type!==L||$.texture!==se)&&(ie!==K&&(n.activeTexture(K),ie=K),n.bindTexture(L,se||_e[L]),$.type=L,$.texture=se)}function O(){const L=ne[ie];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ce(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(L){mt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),mt.copy(L))}function pe(L){X.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Ye(L,se){let K=c.get(se);K===void 0&&(K=new WeakMap,c.set(se,K));let $=K.get(L);$===void 0&&($=n.getUniformBlockIndex(se,L.name),K.set(L,$))}function ze(L,se){const $=c.get(se).get(L);l.get(se)!==$&&(n.uniformBlockBinding(se,$,L.__bindingPointIndex),l.set(se,$))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,ne={},h={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,_=null,M=null,x=null,C=null,w=null,T=new ve(0,0,0),k=0,S=!1,y=null,A=null,D=null,I=null,B=null,mt.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:re,disable:Pe,bindFramebuffer:Ue,drawBuffers:Ke,useProgram:Et,setBlending:F,setMaterial:Mi,setFlipSided:qe,setCullFace:Xe,setLineWidth:ke,setPolygonOffset:bt,setScissorTest:Re,activeTexture:R,bindTexture:b,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:fe,texImage3D:Ce,updateUBOMapping:Ye,uniformBlockBinding:ze,texStorage2D:et,texStorage3D:Q,texSubImage2D:q,texSubImage3D:be,compressedTexSubImage2D:oe,compressedTexSubImage3D:de,scissor:Le,viewport:pe,reset:vt}}function hh(n,e,t,i){const a=Ex(i);switch(t){case gd:return n*e;case xd:return n*e;case yd:return n*e*2;case fs:return n*e/a.components*a.byteLength;case Wc:return n*e/a.components*a.byteLength;case Zs:return n*e*2/a.components*a.byteLength;case Kc:return n*e*2/a.components*a.byteLength;case vd:return n*e*3/a.components*a.byteLength;case ei:return n*e*4/a.components*a.byteLength;case jc:return n*e*4/a.components*a.byteLength;case Wr:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jr:case qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:case ec:return Math.max(n,16)*Math.max(e,8)/4;case Zl:case Ql:return Math.max(n,8)*Math.max(e,8)/2;case tc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xr:case xc:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Md:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ex(n){switch(n){case Ii:case fd:return{byteLength:1,components:1};case $s:case pd:case vi:return{byteLength:2,components:1};case Vc:case Gc:return{byteLength:2,components:4};case ya:case Hc:case Ci:return{byteLength:4,components:1};case md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Tx(n,e,t,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,b){return f?new OffscreenCanvas(R,b):io("canvas")}function g(R,b,O){let Y=1;const Z=Re(R);if((Z.width>O||Z.height>O)&&(Y=O/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(Y*Z.width),be=Math.floor(Y*Z.height);h===void 0&&(h=v(q,be));const oe=b?v(q,be):h;return oe.width=q,oe.height=be,oe.getContext("2d").drawImage(R,0,0,q,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+be+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,b,O,Y,Z=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=b;if(b===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),b===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),b===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),b===n.RGBA){const be=Z?So:Ze.getTransfer(Y);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=be===ut?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(R,b){let O;return R?b===null||b===ya||b===rs?O=n.DEPTH24_STENCIL8:b===Ci?O=n.DEPTH32F_STENCIL8:b===$s&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ya||b===rs?O=n.DEPTH_COMPONENT24:b===Ci?O=n.DEPTH_COMPONENT32F:b===$s&&(O=n.DEPTH_COMPONENT16),O}function C(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ri&&R.minFilter!==Nt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function w(R){const b=R.target;b.removeEventListener("dispose",w),k(b),b.isVideoTexture&&u.delete(b)}function T(R){const b=R.target;b.removeEventListener("dispose",T),y(b)}function k(R){const b=i.get(R);if(b.__webglInit===void 0)return;const O=R.source,Y=d.get(O);if(Y){const Z=Y[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(R),Object.keys(Y).length===0&&d.delete(O)}i.remove(R)}function S(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const O=R.source,Y=d.get(O);delete Y[b.__cacheKey],r.memory.textures--}function y(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let Z=0;Z<b.__webglFramebuffer[Y].length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Y][Z]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let Y=0,Z=O.length;Y<Z;Y++){const q=i.get(O[Y]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),r.memory.textures--),i.remove(O[Y])}i.remove(R)}let A=0;function D(){A=0}function I(){const R=A;return R>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),A+=1,R}function B(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function j(R,b){const O=i.get(R);if(R.isVideoTexture&&ke(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,R,b);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function H(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){X(O,R,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function J(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){X(O,R,b);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function G(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){te(O,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}const ie={[Vn]:n.REPEAT,[oa]:n.CLAMP_TO_EDGE,[$l]:n.MIRRORED_REPEAT},ne={[ri]:n.NEAREST,[hp]:n.NEAREST_MIPMAP_NEAREST,[cr]:n.NEAREST_MIPMAP_LINEAR,[Nt]:n.LINEAR,[Io]:n.LINEAR_MIPMAP_NEAREST,[gn]:n.LINEAR_MIPMAP_LINEAR},Ee={[mp]:n.NEVER,[_p]:n.ALWAYS,[gp]:n.LESS,[bd]:n.LEQUAL,[vp]:n.EQUAL,[Mp]:n.GEQUAL,[xp]:n.GREATER,[yp]:n.NOTEQUAL};function We(R,b){if(b.type===Ci&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Nt||b.magFilter===Io||b.magFilter===cr||b.magFilter===gn||b.minFilter===Nt||b.minFilter===Io||b.minFilter===cr||b.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ie[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ie[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ie[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ne[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ne[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ri||b.minFilter!==cr&&b.minFilter!==gn||b.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function mt(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",w));const Y=b.source;let Z=d.get(Y);Z===void 0&&(Z={},d.set(Y,Z));const q=B(b);if(q!==R.__cacheKey){Z[q]===void 0&&(Z[q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Z[q].usedTimes++;const be=Z[R.__cacheKey];be!==void 0&&(Z[R.__cacheKey].usedTimes--,be.usedTimes===0&&S(b)),R.__cacheKey=q,R.__webglTexture=Z[q].texture}return O}function X(R,b,O){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);const Z=mt(R,b),q=b.source;t.bindTexture(Y,R.__webglTexture,n.TEXTURE0+O);const be=i.get(q);if(q.version!==be.__version||Z===!0){t.activeTexture(n.TEXTURE0+O);const oe=Ze.getPrimaries(Ze.workingColorSpace),de=b.colorSpace===In?null:Ze.getPrimaries(b.colorSpace),et=b.colorSpace===In||oe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Q=g(b.image,!1,a.maxTextureSize);Q=bt(b,Q);const fe=s.convert(b.format,b.colorSpace),Ce=s.convert(b.type);let Le=M(b.internalFormat,fe,Ce,b.colorSpace,b.isVideoTexture);We(Y,b);let pe;const Ye=b.mipmaps,ze=b.isVideoTexture!==!0,vt=be.__version===void 0||Z===!0,L=q.dataReady,se=C(b,Q);if(b.isDepthTexture)Le=x(b.format===os,b.type),vt&&(ze?t.texStorage2D(n.TEXTURE_2D,1,Le,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,Le,Q.width,Q.height,0,fe,Ce,null));else if(b.isDataTexture)if(Ye.length>0){ze&&vt&&t.texStorage2D(n.TEXTURE_2D,se,Le,Ye[0].width,Ye[0].height);for(let K=0,$=Ye.length;K<$;K++)pe=Ye[K],ze?L&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,pe.width,pe.height,fe,Ce,pe.data):t.texImage2D(n.TEXTURE_2D,K,Le,pe.width,pe.height,0,fe,Ce,pe.data);b.generateMipmaps=!1}else ze?(vt&&t.texStorage2D(n.TEXTURE_2D,se,Le,Q.width,Q.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,fe,Ce,Q.data)):t.texImage2D(n.TEXTURE_2D,0,Le,Q.width,Q.height,0,fe,Ce,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ze&&vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,Le,Ye[0].width,Ye[0].height,Q.depth);for(let K=0,$=Ye.length;K<$;K++)if(pe=Ye[K],b.format!==ei)if(fe!==null)if(ze){if(L)if(b.layerUpdates.size>0){const ue=hh(pe.width,pe.height,b.format,b.type);for(const le of b.layerUpdates){const Ne=pe.data.subarray(le*ue/pe.data.BYTES_PER_ELEMENT,(le+1)*ue/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,le,pe.width,pe.height,1,fe,Ne)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,pe.width,pe.height,Q.depth,fe,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Le,pe.width,pe.height,Q.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,pe.width,pe.height,Q.depth,fe,Ce,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Le,pe.width,pe.height,Q.depth,0,fe,Ce,pe.data)}else{ze&&vt&&t.texStorage2D(n.TEXTURE_2D,se,Le,Ye[0].width,Ye[0].height);for(let K=0,$=Ye.length;K<$;K++)pe=Ye[K],b.format!==ei?fe!==null?ze?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Le,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?L&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,pe.width,pe.height,fe,Ce,pe.data):t.texImage2D(n.TEXTURE_2D,K,Le,pe.width,pe.height,0,fe,Ce,pe.data)}else if(b.isDataArrayTexture)if(ze){if(vt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,Le,Q.width,Q.height,Q.depth),L)if(b.layerUpdates.size>0){const K=hh(Q.width,Q.height,b.format,b.type);for(const $ of b.layerUpdates){const ue=Q.data.subarray($*K/Q.data.BYTES_PER_ELEMENT,($+1)*K/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,fe,Ce,ue)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ce,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,Q.width,Q.height,Q.depth,0,fe,Ce,Q.data);else if(b.isData3DTexture)ze?(vt&&t.texStorage3D(n.TEXTURE_3D,se,Le,Q.width,Q.height,Q.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ce,Q.data)):t.texImage3D(n.TEXTURE_3D,0,Le,Q.width,Q.height,Q.depth,0,fe,Ce,Q.data);else if(b.isFramebufferTexture){if(vt)if(ze)t.texStorage2D(n.TEXTURE_2D,se,Le,Q.width,Q.height);else{let K=Q.width,$=Q.height;for(let ue=0;ue<se;ue++)t.texImage2D(n.TEXTURE_2D,ue,Le,K,$,0,fe,Ce,null),K>>=1,$>>=1}}else if(Ye.length>0){if(ze&&vt){const K=Re(Ye[0]);t.texStorage2D(n.TEXTURE_2D,se,Le,K.width,K.height)}for(let K=0,$=Ye.length;K<$;K++)pe=Ye[K],ze?L&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,fe,Ce,pe):t.texImage2D(n.TEXTURE_2D,K,Le,fe,Ce,pe);b.generateMipmaps=!1}else if(ze){if(vt){const K=Re(Q);t.texStorage2D(n.TEXTURE_2D,se,Le,K.width,K.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ce,Q)}else t.texImage2D(n.TEXTURE_2D,0,Le,fe,Ce,Q);m(b)&&p(Y),be.__version=q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function te(R,b,O){if(b.image.length!==6)return;const Y=mt(R,b),Z=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);const q=i.get(Z);if(Z.version!==q.__version||Y===!0){t.activeTexture(n.TEXTURE0+O);const be=Ze.getPrimaries(Ze.workingColorSpace),oe=b.colorSpace===In?null:Ze.getPrimaries(b.colorSpace),de=b.colorSpace===In||be===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const et=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let $=0;$<6;$++)!et&&!Q?fe[$]=g(b.image[$],!0,a.maxCubemapSize):fe[$]=Q?b.image[$].image:b.image[$],fe[$]=bt(b,fe[$]);const Ce=fe[0],Le=s.convert(b.format,b.colorSpace),pe=s.convert(b.type),Ye=M(b.internalFormat,Le,pe,b.colorSpace),ze=b.isVideoTexture!==!0,vt=q.__version===void 0||Y===!0,L=Z.dataReady;let se=C(b,Ce);We(n.TEXTURE_CUBE_MAP,b);let K;if(et){ze&&vt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,se,Ye,Ce.width,Ce.height);for(let $=0;$<6;$++){K=fe[$].mipmaps;for(let ue=0;ue<K.length;ue++){const le=K[ue];b.format!==ei?Le!==null?ze?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,le.width,le.height,Le,le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,Ye,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,le.width,le.height,Le,pe,le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,Ye,le.width,le.height,0,Le,pe,le.data)}}}else{if(K=b.mipmaps,ze&&vt){K.length>0&&se++;const $=Re(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,se,Ye,$.width,$.height)}for(let $=0;$<6;$++)if(Q){ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,fe[$].width,fe[$].height,Le,pe,fe[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,fe[$].width,fe[$].height,0,Le,pe,fe[$].data);for(let ue=0;ue<K.length;ue++){const Ne=K[ue].image[$].image;ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,Ne.width,Ne.height,Le,pe,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,Ye,Ne.width,Ne.height,0,Le,pe,Ne.data)}}else{ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Le,pe,fe[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,Le,pe,fe[$]);for(let ue=0;ue<K.length;ue++){const le=K[ue];ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,Le,pe,le.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,Ye,Le,pe,le.image[$])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),q.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _e(R,b,O,Y,Z,q){const be=s.convert(O.format,O.colorSpace),oe=s.convert(O.type),de=M(O.internalFormat,be,oe,O.colorSpace),et=i.get(b),Q=i.get(O);if(Q.__renderTarget=b,!et.__hasExternalTextures){const fe=Math.max(1,b.width>>q),Ce=Math.max(1,b.height>>q);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,q,de,fe,Ce,b.depth,0,be,oe,null):t.texImage2D(Z,q,de,fe,Ce,0,be,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,Q.__webglTexture,0,qe(b)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,Q.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(R,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const Y=b.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,q=x(b.stencilBuffer,Z),be=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=qe(b);Xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,q,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,R)}else{const Y=b.textures;for(let Z=0;Z<Y.length;Z++){const q=Y[Z],be=s.convert(q.format,q.colorSpace),oe=s.convert(q.type),de=M(q.internalFormat,be,oe,q.colorSpace),et=qe(b);O&&Xe(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,de,b.width,b.height):Xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,de,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,de,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const Z=Y.__webglTexture,q=qe(b);if(b.depthTexture.format===$a)Xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(b.depthTexture.format===os)Xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ue(R){const b=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=Y}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pe(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),re(b.__webglDepthbuffer[Y],R,!1);else{const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),re(b.__webglDepthbuffer,R,!1);else{const Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(R,b,O){const Y=i.get(R);b!==void 0&&_e(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ue(R)}function Et(R){const b=R.texture,O=i.get(R),Y=i.get(b);R.addEventListener("dispose",T);const Z=R.textures,q=R.isWebGLCubeRenderTarget===!0,be=Z.length>1;if(be||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,r.memory.textures++),q){O.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[oe]=[];for(let de=0;de<b.mipmaps.length;de++)O.__webglFramebuffer[oe][de]=n.createFramebuffer()}else O.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)O.__webglFramebuffer[oe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(be)for(let oe=0,de=Z.length;oe<de;oe++){const et=i.get(Z[oe]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&Xe(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let oe=0;oe<Z.length;oe++){const de=Z[oe];O.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[oe]);const et=s.convert(de.format,de.colorSpace),Q=s.convert(de.type),fe=M(de.internalFormat,et,Q,de.colorSpace,R.isXRRenderTarget===!0),Ce=qe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,fe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,O.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),re(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),We(n.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)_e(O.__webglFramebuffer[oe][de],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else _e(O.__webglFramebuffer[oe],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let oe=0,de=Z.length;oe<de;oe++){const et=Z[oe],Q=i.get(et);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),We(n.TEXTURE_2D,et),_e(O.__webglFramebuffer,R,et,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,0),m(et)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Y.__webglTexture),We(oe,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)_e(O.__webglFramebuffer[de],R,b,n.COLOR_ATTACHMENT0,oe,de);else _e(O.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,oe,0);m(b)&&p(oe),t.unbindTexture()}R.depthBuffer&&Ue(R)}function Qe(R){const b=R.textures;for(let O=0,Y=b.length;O<Y;O++){const Z=b[O];if(m(Z)){const q=_(R),be=i.get(Z).__webglTexture;t.bindTexture(q,be),p(q),t.unbindTexture()}}}const Ct=[],F=[];function Mi(R){if(R.samples>0){if(Xe(R)===!1){const b=R.textures,O=R.width,Y=R.height;let Z=n.COLOR_BUFFER_BIT;const q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(R),oe=b.length>1;if(oe)for(let de=0;de<b.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let de=0;de<b.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[de]);const et=i.get(b[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,Z,n.NEAREST),l===!0&&(Ct.length=0,F.length=0,Ct.push(n.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ct.push(q),F.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let de=0;de<b.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,be.__webglColorRenderbuffer[de]);const et=i.get(b[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function qe(R){return Math.min(a.maxSamples,R.samples)}function Xe(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ke(R){const b=r.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function bt(R,b){const O=R.colorSpace,Y=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==ps&&O!==In&&(Ze.getTransfer(O)===ut?(Y!==ei||Z!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=j,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Ke,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=Mi,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Xe}function Ax(n,e){function t(i,a=In){let s;const r=Ze.getTransfer(a);if(i===Ii)return n.UNSIGNED_BYTE;if(i===Vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===md)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return n.BYTE;if(i===pd)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===Hc)return n.INT;if(i===ya)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===gd)return n.ALPHA;if(i===vd)return n.RGB;if(i===ei)return n.RGBA;if(i===xd)return n.LUMINANCE;if(i===yd)return n.LUMINANCE_ALPHA;if(i===$a)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===fs)return n.RED;if(i===Wc)return n.RED_INTEGER;if(i===Zs)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===Wr||i===Kr||i===jr||i===qr)if(r===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===Ql||i===ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Zl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===ic||i===nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tc||i===ic)return r===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ac||i===sc||i===rc||i===oc||i===lc||i===cc||i===uc||i===hc||i===dc||i===fc||i===pc||i===mc||i===gc||i===vc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ac)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xr||i===xc||i===yc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xr)return r===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Md||i===Mc||i===_c||i===bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Rx extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Pi extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kx={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`;class Lx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const a=new Kt,s=e.properties.get(a);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new st({vertexShader:Cx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Eo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dx extends ms{constructor(e,t){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,v=null;const g=new Lx,m=t.getContextAttributes();let p=null,_=null;const M=[],x=[],C=new Ae;let w=null;const T=new Ei;T.viewport=new je;const k=new Ei;k.viewport=new je;const S=[T,k],y=new Rx;let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=M[X];return te===void 0&&(te=new cl,M[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=M[X];return te===void 0&&(te=new cl,M[X]=te),te.getGripSpace()},this.getHand=function(X){let te=M[X];return te===void 0&&(te=new cl,M[X]=te),te.getHandSpace()};function I(X){const te=x.indexOf(X.inputSource);if(te===-1)return;const _e=M[te];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||r),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){a.removeEventListener("select",I),a.removeEventListener("selectstart",I),a.removeEventListener("selectend",I),a.removeEventListener("squeeze",I),a.removeEventListener("squeezestart",I),a.removeEventListener("squeezeend",I),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",j);for(let X=0;X<M.length;X++){const te=x[X];te!==null&&(x[X]=null,M[X].disconnect(te))}A=null,D=null,g.reset(),e.setRenderTarget(p),f=null,d=null,h=null,a=null,_=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(p=e.getRenderTarget(),a.addEventListener("select",I),a.addEventListener("selectstart",I),a.addEventListener("selectend",I),a.addEventListener("squeeze",I),a.addEventListener("squeezestart",I),a.addEventListener("squeezeend",I),a.addEventListener("end",B),a.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),a.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,t,te),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Wi(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,_e=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?os:$a,_e=m.stencil?rs:ya);const Pe={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};h=new XRWebGLBinding(a,t),d=h.createProjectionLayer(Pe),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Wi(d.textureWidth,d.textureHeight,{format:ei,type:Ii,depthTexture:new Id(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),mt.setContext(a),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(X){for(let te=0;te<X.removed.length;te++){const _e=X.removed[te],re=x.indexOf(_e);re>=0&&(x[re]=null,M[re].disconnect(_e))}for(let te=0;te<X.added.length;te++){const _e=X.added[te];let re=x.indexOf(_e);if(re===-1){for(let Ue=0;Ue<M.length;Ue++)if(Ue>=x.length){x.push(_e),re=Ue;break}else if(x[Ue]===null){x[Ue]=_e,re=Ue;break}if(re===-1)break}const Pe=M[re];Pe&&Pe.connect(_e)}}const H=new P,J=new P;function G(X,te,_e){H.setFromMatrixPosition(te.matrixWorld),J.setFromMatrixPosition(_e.matrixWorld);const re=H.distanceTo(J),Pe=te.projectionMatrix.elements,Ue=_e.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),Et=Pe[14]/(Pe[10]+1),Qe=(Pe[9]+1)/Pe[5],Ct=(Pe[9]-1)/Pe[5],F=(Pe[8]-1)/Pe[0],Mi=(Ue[8]+1)/Ue[0],qe=Ke*F,Xe=Ke*Mi,ke=re/(-F+Mi),bt=ke*-F;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(bt),X.translateZ(ke),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Pe[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Re=Ke+ke,R=Et+ke,b=qe-bt,O=Xe+(re-bt),Y=Qe*Et/R*Re,Z=Ct*Et/R*Re;X.projectionMatrix.makePerspective(b,O,Y,Z,Re,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ie(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let te=X.near,_e=X.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),y.near=k.near=T.near=te,y.far=k.far=T.far=_e,(A!==y.near||D!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,D=y.far),T.layers.mask=X.layers.mask|2,k.layers.mask=X.layers.mask|4,y.layers.mask=T.layers.mask|k.layers.mask;const re=X.parent,Pe=y.cameras;ie(y,re);for(let Ue=0;Ue<Pe.length;Ue++)ie(Pe[Ue],re);Pe.length===2?G(y,T,k):y.projectionMatrix.copy(T.projectionMatrix),ne(X,y,re)};function ne(X,te,_e){_e===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=wc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let Ee=null;function We(X,te){if(u=te.getViewerPose(c||r),v=te,u!==null){const _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let re=!1;_e.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let Ue=0;Ue<_e.length;Ue++){const Ke=_e[Ue];let Et=null;if(f!==null)Et=f.getViewport(Ke);else{const Ct=h.getViewSubImage(d,Ke);Et=Ct.viewport,Ue===0&&(e.setRenderTargetTextures(_,Ct.colorTexture,d.ignoreDepthValues?void 0:Ct.depthStencilTexture),e.setRenderTarget(_))}let Qe=S[Ue];Qe===void 0&&(Qe=new Ei,Qe.layers.enable(Ue),Qe.viewport=new je,S[Ue]=Qe),Qe.matrix.fromArray(Ke.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Ke.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(Et.x,Et.y,Et.width,Et.height),Ue===0&&(y.matrix.copy(Qe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(Qe)}const Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ue=h.getDepthInformation(_e[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(e,Ue,a.renderState)}}for(let _e=0;_e<M.length;_e++){const re=x[_e],Pe=M[_e];re!==null&&Pe!==void 0&&Pe.update(re,te,c||r)}Ee&&Ee(X,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),v=null}const mt=new Dd;mt.setAnimationLoop(We),this.setAnimationLoop=function(X){Ee=X},this.dispose=function(){}}}const Zn=new tn,Ix=new dt;function Ux(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Cd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ii&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ii&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Zn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ii&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Nx(n,e,t,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const x=M.program;i.uniformBlockBinding(_,x)}function c(_,M){let x=a[_.id];x===void 0&&(v(_),x=u(_),a[_.id]=x,_.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(_,C);const w=e.render.frame;s[_.id]!==w&&(d(_),s[_.id]=w)}function u(_){const M=h();_.__bindingPointIndex=M;const x=n.createBuffer(),C=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=a[_.id],x=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,T=x.length;w<T;w++){const k=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,y=k.length;S<y;S++){const A=k[S];if(f(A,w,S,C)===!0){const D=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let B=0;for(let j=0;j<I.length;j++){const H=I[j],J=g(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,D+B,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,M,x,C){const w=_.value,T=M+"_"+x;if(C[T]===void 0)return typeof w=="number"||typeof w=="boolean"?C[T]=w:C[T]=w.clone(),!0;{const k=C[T];if(typeof w=="number"||typeof w=="boolean"){if(k!==w)return C[T]=w,!0}else if(k.equals(w)===!1)return k.copy(w),!0}return!1}function v(_){const M=_.uniforms;let x=0;const C=16;for(let T=0,k=M.length;T<k;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,A=S.length;y<A;y++){const D=S[y],I=Array.isArray(D.value)?D.value:[D.value];for(let B=0,j=I.length;B<j;B++){const H=I[B],J=g(H),G=x%C,ie=G%J.boundary,ne=G+ie;x+=ie,ne!==0&&C-ne<J.storage&&(x+=C-ne),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=J.storage}}}const w=x%C;return w>0&&(x+=C-w),_.__size=x,_.__cache={},this}function g(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function p(){for(const _ in a)n.deleteBuffer(a[_]);r=[],a={},s={}}return{bind:l,update:c,dispose:p}}class Fx{constructor(e={}){const{canvas:t=Sp(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=Bn,this.toneMappingExposure=1;const x=this;let C=!1,w=0,T=0,k=null,S=-1,y=null;const A=new je,D=new je;let I=null;const B=new ve(0);let j=0,H=t.width,J=t.height,G=1,ie=null,ne=null;const Ee=new je(0,0,H,J),We=new je(0,0,H,J);let mt=!1;const X=new wo;let te=!1,_e=!1;const re=new dt,Pe=new dt,Ue=new P,Ke=new je,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function Ct(){return k===null?G:1}let F=i;function Mi(E,U){return t.getContext(E,U)}try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zc}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){const U="webgl2";if(F=Mi(U,E),F===null)throw Mi(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let qe,Xe,ke,bt,Re,R,b,O,Y,Z,q,be,oe,de,et,Q,fe,Ce,Le,pe,Ye,ze,vt,L;function se(){qe=new Vg(F),qe.init(),ze=new Ax(F,qe),Xe=new Ng(F,qe,e,ze),ke=new wx(F,qe),Xe.reverseDepthBuffer&&d&&ke.buffers.depth.setReversed(!0),bt=new Kg(F),Re=new cx,R=new Tx(F,qe,ke,Re,Xe,ze,bt),b=new Og(x),O=new Hg(x),Y=new Jp(F),vt=new Ig(F,Y),Z=new Gg(F,Y,bt,vt),q=new qg(F,Z,Y,bt),Le=new jg(F,Xe,R),Q=new Fg(Re),be=new lx(x,b,O,qe,Xe,vt,Q),oe=new Ux(x,Re),de=new hx,et=new vx(qe),Ce=new Dg(x,b,O,ke,q,f,l),fe=new bx(x,q,Xe),L=new Nx(F,bt,Xe,ke),pe=new Ug(F,qe,bt),Ye=new Wg(F,qe,bt),bt.programs=be.programs,x.capabilities=Xe,x.extensions=qe,x.properties=Re,x.renderLists=de,x.shadowMap=fe,x.state=ke,x.info=bt}se();const K=new Dx(x,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(H,J,!1))},this.getSize=function(E){return E.set(H,J)},this.setSize=function(E,U,z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,J=U,t.width=Math.floor(E*G),t.height=Math.floor(U*G),z===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(H*G,J*G).floor()},this.setDrawingBufferSize=function(E,U,z){H=E,J=U,G=z,t.width=Math.floor(E*z),t.height=Math.floor(U*z),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,U,z,V){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,U,z,V),ke.viewport(A.copy(Ee).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,U,z,V){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,U,z,V),ke.scissor(D.copy(We).multiplyScalar(G).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(E){ke.setScissorTest(mt=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(E=!0,U=!0,z=!0){let V=0;if(E){let N=!1;if(k!==null){const ee=k.texture.format;N=ee===jc||ee===Kc||ee===Wc}if(N){const ee=k.texture.type,ce=ee===Ii||ee===ya||ee===$s||ee===rs||ee===Vc||ee===Gc,xe=Ce.getClearColor(),ye=Ce.getClearAlpha(),De=xe.r,Fe=xe.g,Me=xe.b;ce?(v[0]=De,v[1]=Fe,v[2]=Me,v[3]=ye,F.clearBufferuiv(F.COLOR,0,v)):(g[0]=De,g[1]=Fe,g[2]=Me,g[3]=ye,F.clearBufferiv(F.COLOR,0,g))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT),z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",le,!1),de.dispose(),et.dispose(),Re.dispose(),b.dispose(),O.dispose(),q.dispose(),vt.dispose(),L.dispose(),be.dispose(),K.dispose(),K.removeEventListener("sessionstart",lu),K.removeEventListener("sessionend",cu),Kn.stop()};function $(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=bt.autoReset,U=fe.enabled,z=fe.autoUpdate,V=fe.needsUpdate,N=fe.type;se(),bt.autoReset=E,fe.enabled=U,fe.autoUpdate=z,fe.needsUpdate=V,fe.type=N}function le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ne(E){const U=E.target;U.removeEventListener("dispose",Ne),Tt(U)}function Tt(E){$t(E),Re.remove(E)}function $t(E){const U=Re.get(E).programs;U!==void 0&&(U.forEach(function(z){be.releaseProgram(z)}),E.isShaderMaterial&&be.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,z,V,N,ee){U===null&&(U=Et);const ce=N.isMesh&&N.matrixWorld.determinant()<0,xe=Of(E,U,z,V,N);ke.setMaterial(V,ce);let ye=z.index,De=1;if(V.wireframe===!0){if(ye=Z.getWireframeAttribute(z),ye===void 0)return;De=2}const Fe=z.drawRange,Me=z.attributes.position;let nt=Fe.start*De,xt=(Fe.start+Fe.count)*De;ee!==null&&(nt=Math.max(nt,ee.start*De),xt=Math.min(xt,(ee.start+ee.count)*De)),ye!==null?(nt=Math.max(nt,0),xt=Math.min(xt,ye.count)):Me!=null&&(nt=Math.max(nt,0),xt=Math.min(xt,Me.count));const St=xt-nt;if(St<0||St===1/0)return;vt.setup(N,V,xe,z,ye);let oi,rt=pe;if(ye!==null&&(oi=Y.get(ye),rt=Ye,rt.setIndex(oi)),N.isMesh)V.wireframe===!0?(ke.setLineWidth(V.wireframeLinewidth*Ct()),rt.setMode(F.LINES)):rt.setMode(F.TRIANGLES);else if(N.isLine){let Se=V.linewidth;Se===void 0&&(Se=1),ke.setLineWidth(Se*Ct()),N.isLineSegments?rt.setMode(F.LINES):N.isLineLoop?rt.setMode(F.LINE_LOOP):rt.setMode(F.LINE_STRIP)}else N.isPoints?rt.setMode(F.POINTS):N.isSprite&&rt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Se=N._multiDrawStarts,sn=N._multiDrawCounts,ot=N._multiDrawCount,Ni=ye?Y.get(ye).bytesPerElement:1,wa=Re.get(V).currentProgram.getUniforms();for(let di=0;di<ot;di++)wa.setValue(F,"_gl_DrawID",di),rt.render(Se[di]/Ni,sn[di])}else if(N.isInstancedMesh)rt.renderInstances(nt,St,N.count);else if(z.isInstancedBufferGeometry){const Se=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,sn=Math.min(z.instanceCount,Se);rt.renderInstances(nt,St,sn)}else rt.render(nt,St)};function ct(E,U,z){E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=ii,E.needsUpdate=!0,lr(E,U,z),E.side=ji,E.needsUpdate=!0,lr(E,U,z),E.side=pn):lr(E,U,z)}this.compile=function(E,U,z=null){z===null&&(z=E),p=et.get(z),p.init(U),M.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==z&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const V=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ee=N.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){const xe=ee[ce];ct(xe,z,N),V.add(xe)}else ct(ee,z,N),V.add(ee)}),M.pop(),p=null,V},this.compileAsync=function(E,U,z=null){const V=this.compile(E,U,z);return new Promise(N=>{function ee(){if(V.forEach(function(ce){Re.get(ce).currentProgram.isReady()&&V.delete(ce)}),V.size===0){N(E);return}setTimeout(ee,10)}qe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ui=null;function an(E){Ui&&Ui(E)}function lu(){Kn.stop()}function cu(){Kn.start()}const Kn=new Dd;Kn.setAnimationLoop(an),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(E){Ui=E,K.setAnimationLoop(E),E===null?Kn.stop():Kn.start()},K.addEventListener("sessionstart",lu),K.addEventListener("sessionend",cu),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,U,k),p=et.get(E,M.length),p.init(U),M.push(p),Pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(Pe),_e=this.localClippingEnabled,te=Q.init(this.clippingPlanes,_e),m=de.get(E,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){const ee=x.xr.getDepthSensingMesh();ee!==null&&Do(ee,U,-1/0,x.sortObjects)}Do(E,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ie,ne),Qe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Qe&&Ce.addToRenderList(m,E),this.info.render.frame++,te===!0&&Q.beginShadows();const z=p.state.shadowsArray;fe.render(z,E,U),te===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ee=U.cameras;if(N.length>0)for(let ce=0,xe=ee.length;ce<xe;ce++){const ye=ee[ce];hu(V,N,E,ye)}Qe&&Ce.render(E);for(let ce=0,xe=ee.length;ce<xe;ce++){const ye=ee[ce];uu(m,E,ye,ye.viewport)}}else N.length>0&&hu(V,N,E,U),Qe&&Ce.render(E),uu(m,E,U);k!==null&&(R.updateMultisampleRenderTarget(k),R.updateRenderTargetMipmap(k)),E.isScene===!0&&E.onAfterRender(x,E,U),vt.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],te===!0&&Q.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Do(E,U,z,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){V&&Ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);const ce=q.update(E),xe=E.material;xe.visible&&m.push(E,ce,xe,z,Ke.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const ce=q.update(E),xe=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ke.copy(E.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ke.copy(ce.boundingSphere.center)),Ke.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(xe)){const ye=ce.groups;for(let De=0,Fe=ye.length;De<Fe;De++){const Me=ye[De],nt=xe[Me.materialIndex];nt&&nt.visible&&m.push(E,ce,nt,z,Ke.z,Me)}}else xe.visible&&m.push(E,ce,xe,z,Ke.z,null)}}const ee=E.children;for(let ce=0,xe=ee.length;ce<xe;ce++)Do(ee[ce],U,z,V)}function uu(E,U,z,V){const N=E.opaque,ee=E.transmissive,ce=E.transparent;p.setupLightsView(z),te===!0&&Q.setGlobalState(x.clippingPlanes,z),V&&ke.viewport(A.copy(V)),N.length>0&&or(N,U,z),ee.length>0&&or(ee,U,z),ce.length>0&&or(ce,U,z),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function hu(E,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Wi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?vi:Ii,minFilter:gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const ee=p.state.transmissionRenderTarget[V.id],ce=V.viewport||A;ee.setSize(ce.z,ce.w);const xe=x.getRenderTarget();x.setRenderTarget(ee),x.getClearColor(B),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),Qe&&Ce.render(z);const ye=x.toneMapping;x.toneMapping=Bn;const De=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),te===!0&&Q.setGlobalState(x.clippingPlanes,V),or(E,z,V),R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Me=0,nt=U.length;Me<nt;Me++){const xt=U[Me],St=xt.object,oi=xt.geometry,rt=xt.material,Se=xt.group;if(rt.side===pn&&St.layers.test(V.layers)){const sn=rt.side;rt.side=ii,rt.needsUpdate=!0,du(St,z,V,oi,rt,Se),rt.side=sn,rt.needsUpdate=!0,Fe=!0}}Fe===!0&&(R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee))}x.setRenderTarget(xe),x.setClearColor(B,j),De!==void 0&&(V.viewport=De),x.toneMapping=ye}function or(E,U,z){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ee=E.length;N<ee;N++){const ce=E[N],xe=ce.object,ye=ce.geometry,De=V===null?ce.material:V,Fe=ce.group;xe.layers.test(z.layers)&&du(xe,U,z,ye,De,Fe)}}function du(E,U,z,V,N,ee){E.onBeforeRender(x,U,z,V,N,ee),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(x,U,z,V,E,ee),N.transparent===!0&&N.side===pn&&N.forceSinglePass===!1?(N.side=ii,N.needsUpdate=!0,x.renderBufferDirect(z,U,V,N,E,ee),N.side=ji,N.needsUpdate=!0,x.renderBufferDirect(z,U,V,N,E,ee),N.side=pn):x.renderBufferDirect(z,U,V,N,E,ee),E.onAfterRender(x,U,z,V,N,ee)}function lr(E,U,z){U.isScene!==!0&&(U=Et);const V=Re.get(E),N=p.state.lights,ee=p.state.shadowsArray,ce=N.state.version,xe=be.getParameters(E,N.state,ee,U,z),ye=be.getProgramCacheKey(xe);let De=V.programs;V.environment=E.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(E.isMeshStandardMaterial?O:b).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",Ne),De=new Map,V.programs=De);let Fe=De.get(ye);if(Fe!==void 0){if(V.currentProgram===Fe&&V.lightsStateVersion===ce)return pu(E,xe),Fe}else xe.uniforms=be.getUniforms(E),E.onBeforeCompile(xe,x),Fe=be.acquireProgram(xe,ye),De.set(ye,Fe),V.uniforms=xe.uniforms;const Me=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Me.clippingPlanes=Q.uniform),pu(E,xe),V.needsLights=zf(E),V.lightsStateVersion=ce,V.needsLights&&(Me.ambientLightColor.value=N.state.ambient,Me.lightProbe.value=N.state.probe,Me.directionalLights.value=N.state.directional,Me.directionalLightShadows.value=N.state.directionalShadow,Me.spotLights.value=N.state.spot,Me.spotLightShadows.value=N.state.spotShadow,Me.rectAreaLights.value=N.state.rectArea,Me.ltc_1.value=N.state.rectAreaLTC1,Me.ltc_2.value=N.state.rectAreaLTC2,Me.pointLights.value=N.state.point,Me.pointLightShadows.value=N.state.pointShadow,Me.hemisphereLights.value=N.state.hemi,Me.directionalShadowMap.value=N.state.directionalShadowMap,Me.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Me.spotShadowMap.value=N.state.spotShadowMap,Me.spotLightMatrix.value=N.state.spotLightMatrix,Me.spotLightMap.value=N.state.spotLightMap,Me.pointShadowMap.value=N.state.pointShadowMap,Me.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Fe,V.uniformsList=null,Fe}function fu(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Yr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function pu(E,U){const z=Re.get(E);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Of(E,U,z,V,N){U.isScene!==!0&&(U=Et),R.resetTextureUnits();const ee=U.fog,ce=V.isMeshStandardMaterial?U.environment:null,xe=k===null?x.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ps,ye=(V.isMeshStandardMaterial?O:b).get(V.envMap||ce),De=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Fe=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Me=!!z.morphAttributes.position,nt=!!z.morphAttributes.normal,xt=!!z.morphAttributes.color;let St=Bn;V.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(St=x.toneMapping);const oi=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,rt=oi!==void 0?oi.length:0,Se=Re.get(V),sn=p.state.lights;if(te===!0&&(_e===!0||E!==y)){const _i=E===y&&V.id===S;Q.setState(V,E,_i)}let ot=!1;V.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==sn.state.version||Se.outputColorSpace!==xe||N.isBatchedMesh&&Se.batching===!1||!N.isBatchedMesh&&Se.batching===!0||N.isBatchedMesh&&Se.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Se.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Se.instancing===!1||!N.isInstancedMesh&&Se.instancing===!0||N.isSkinnedMesh&&Se.skinning===!1||!N.isSkinnedMesh&&Se.skinning===!0||N.isInstancedMesh&&Se.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Se.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Se.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Se.instancingMorph===!1&&N.morphTexture!==null||Se.envMap!==ye||V.fog===!0&&Se.fog!==ee||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==Q.numPlanes||Se.numIntersection!==Q.numIntersection)||Se.vertexAlphas!==De||Se.vertexTangents!==Fe||Se.morphTargets!==Me||Se.morphNormals!==nt||Se.morphColors!==xt||Se.toneMapping!==St||Se.morphTargetsCount!==rt)&&(ot=!0):(ot=!0,Se.__version=V.version);let Ni=Se.currentProgram;ot===!0&&(Ni=lr(V,U,N));let wa=!1,di=!1,bs=!1;const wt=Ni.getUniforms(),qi=Se.uniforms;if(ke.useProgram(Ni.program)&&(wa=!0,di=!0,bs=!0),V.id!==S&&(S=V.id,di=!0),wa||y!==E){ke.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),Ep(re),Tp(re),wt.setValue(F,"projectionMatrix",re)):wt.setValue(F,"projectionMatrix",E.projectionMatrix),wt.setValue(F,"viewMatrix",E.matrixWorldInverse);const bn=wt.map.cameraPosition;bn!==void 0&&bn.setValue(F,Ue.setFromMatrixPosition(E.matrixWorld)),Xe.logarithmicDepthBuffer&&wt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&wt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,di=!0,bs=!0)}if(N.isSkinnedMesh){wt.setOptional(F,N,"bindMatrix"),wt.setOptional(F,N,"bindMatrixInverse");const _i=N.skeleton;_i&&(_i.boneTexture===null&&_i.computeBoneTexture(),wt.setValue(F,"boneTexture",_i.boneTexture,R))}N.isBatchedMesh&&(wt.setOptional(F,N,"batchingTexture"),wt.setValue(F,"batchingTexture",N._matricesTexture,R),wt.setOptional(F,N,"batchingIdTexture"),wt.setValue(F,"batchingIdTexture",N._indirectTexture,R),wt.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&wt.setValue(F,"batchingColorTexture",N._colorsTexture,R));const Ss=z.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&Le.update(N,z,Ni),(di||Se.receiveShadow!==N.receiveShadow)&&(Se.receiveShadow=N.receiveShadow,wt.setValue(F,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qi.envMap.value=ye,qi.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(qi.envMapIntensity.value=U.environmentIntensity),di&&(wt.setValue(F,"toneMappingExposure",x.toneMappingExposure),Se.needsLights&&Bf(qi,bs),ee&&V.fog===!0&&oe.refreshFogUniforms(qi,ee),oe.refreshMaterialUniforms(qi,V,G,J,p.state.transmissionRenderTarget[E.id]),Yr.upload(F,fu(Se),qi,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Yr.upload(F,fu(Se),qi,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&wt.setValue(F,"center",N.center),wt.setValue(F,"modelViewMatrix",N.modelViewMatrix),wt.setValue(F,"normalMatrix",N.normalMatrix),wt.setValue(F,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const _i=V.uniformsGroups;for(let bn=0,Sn=_i.length;bn<Sn;bn++){const mu=_i[bn];L.update(mu,Ni),L.bind(mu,Ni)}}return Ni}function Bf(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function zf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,U,z){Re.get(E.texture).__webglTexture=U,Re.get(E.depthTexture).__webglTexture=z;const V=Re.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const z=Re.get(E);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,z=0){k=E,w=U,T=z;let V=!0,N=null,ee=!1,ce=!1;if(E){const ye=Re.get(E);if(ye.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(ye.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(ye.__hasExternalTextures)R.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Me=E.depthTexture;if(ye.__boundDepthTexture!==Me){if(Me!==null&&Re.has(Me)&&(E.width!==Me.image.width||E.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ce=!0);const Fe=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?N=Fe[U][z]:N=Fe[U],ee=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?N=Fe[z]:N=Fe,A.copy(E.viewport),D.copy(E.scissor),I=E.scissorTest}else A.copy(Ee).multiplyScalar(G).floor(),D.copy(We).multiplyScalar(G).floor(),I=mt;if(ke.bindFramebuffer(F.FRAMEBUFFER,N)&&V&&ke.drawBuffers(E,N),ke.viewport(A),ke.scissor(D),ke.setScissorTest(I),ee){const ye=Re.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,z)}else if(ce){const ye=Re.get(E.texture),De=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.__webglTexture,z||0,De)}S=-1},this.readRenderTargetPixels=function(E,U,z,V,N,ee,ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(xe=xe[ce]),xe){ke.bindFramebuffer(F.FRAMEBUFFER,xe);try{const ye=E.texture,De=ye.format,Fe=ye.type;if(!Xe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&z>=0&&z<=E.height-N&&F.readPixels(U,z,V,N,ze.convert(De),ze.convert(Fe),ee)}finally{const ye=k!==null?Re.get(k).__webglFramebuffer:null;ke.bindFramebuffer(F.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(E,U,z,V,N,ee,ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(xe=xe[ce]),xe){const ye=E.texture,De=ye.format,Fe=ye.type;if(!Xe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-V&&z>=0&&z<=E.height-N){ke.bindFramebuffer(F.FRAMEBUFFER,xe);const Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,ee.byteLength,F.STREAM_READ),F.readPixels(U,z,V,N,ze.convert(De),ze.convert(Fe),0);const nt=k!==null?Re.get(k).__webglFramebuffer:null;ke.bindFramebuffer(F.FRAMEBUFFER,nt);const xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wp(F,xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ee),F.deleteBuffer(Me),F.deleteSync(xt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,z=0){E.isTexture!==!0&&(Fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-z),N=Math.floor(E.image.width*V),ee=Math.floor(E.image.height*V),ce=U!==null?U.x:0,xe=U!==null?U.y:0;R.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,ce,xe,N,ee),ke.unbindTexture()},this.copyTextureToTexture=function(E,U,z=null,V=null,N=0){E.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let ee,ce,xe,ye,De,Fe,Me,nt,xt;const St=E.isCompressedTexture?E.mipmaps[N]:E.image;z!==null?(ee=z.max.x-z.min.x,ce=z.max.y-z.min.y,xe=z.isBox3?z.max.z-z.min.z:1,ye=z.min.x,De=z.min.y,Fe=z.isBox3?z.min.z:0):(ee=St.width,ce=St.height,xe=St.depth||1,ye=0,De=0,Fe=0),V!==null?(Me=V.x,nt=V.y,xt=V.z):(Me=0,nt=0,xt=0);const oi=ze.convert(U.format),rt=ze.convert(U.type);let Se;U.isData3DTexture?(R.setTexture3D(U,0),Se=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Se=F.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Se=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const sn=F.getParameter(F.UNPACK_ROW_LENGTH),ot=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ni=F.getParameter(F.UNPACK_SKIP_PIXELS),wa=F.getParameter(F.UNPACK_SKIP_ROWS),di=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,St.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,St.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ye),F.pixelStorei(F.UNPACK_SKIP_ROWS,De),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Fe);const bs=E.isDataArrayTexture||E.isData3DTexture,wt=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const qi=Re.get(E),Ss=Re.get(U),_i=Re.get(qi.__renderTarget),bn=Re.get(Ss.__renderTarget);ke.bindFramebuffer(F.READ_FRAMEBUFFER,_i.__webglFramebuffer),ke.bindFramebuffer(F.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let Sn=0;Sn<xe;Sn++)bs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,N,Fe+Sn),E.isDepthTexture?(wt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(U).__webglTexture,N,xt+Sn),F.blitFramebuffer(ye,De,ee,ce,Me,nt,ee,ce,F.DEPTH_BUFFER_BIT,F.NEAREST)):wt?F.copyTexSubImage3D(Se,N,Me,nt,xt+Sn,ye,De,ee,ce):F.copyTexSubImage2D(Se,N,Me,nt,xt+Sn,ye,De,ee,ce);ke.bindFramebuffer(F.READ_FRAMEBUFFER,null),ke.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wt?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Se,N,Me,nt,xt,ee,ce,xe,oi,rt,St.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Se,N,Me,nt,xt,ee,ce,xe,oi,St.data):F.texSubImage3D(Se,N,Me,nt,xt,ee,ce,xe,oi,rt,St):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Me,nt,ee,ce,oi,rt,St.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Me,nt,St.width,St.height,oi,St.data):F.texSubImage2D(F.TEXTURE_2D,N,Me,nt,ee,ce,oi,rt,St);F.pixelStorei(F.UNPACK_ROW_LENGTH,sn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ot),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ni),F.pixelStorei(F.UNPACK_SKIP_ROWS,wa),F.pixelStorei(F.UNPACK_SKIP_IMAGES,di),N===0&&U.generateMipmaps&&F.generateMipmap(Se),ke.unbindTexture()},this.copyTextureToTexture3D=function(E,U,z=null,V=null,N=0){return E.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,z,V,N)},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ke.unbindTexture()},this.resetState=function(){w=0,T=0,k=null,ke.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}class Ox extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bx{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ni=new P;class no{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$i(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),a=ft(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),a=ft(a,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new no(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gn extends Wn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ba;const Rs=new P,za=new P,Ha=new P,Va=new Ae,ks=new Ae,Bd=new dt,Cr=new P,Cs=new P,Pr=new P,dh=new Ae,ul=new Ae,fh=new Ae;class Ma extends Ot{constructor(e=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bx(t,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new no(i,3,0,!1)),Ba.setAttribute("uv",new no(i,2,3,!1))}this.geometry=Ba,this.material=e,this.center=new Ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),za.setFromMatrixScale(this.matrixWorld),Bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&za.multiplyScalar(-Ha.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;Lr(Cr.set(-.5,-.5,0),Ha,r,za,a,s),Lr(Cs.set(.5,-.5,0),Ha,r,za,a,s),Lr(Pr.set(.5,.5,0),Ha,r,za,a,s),dh.set(0,0),ul.set(1,0),fh.set(1,1);let o=e.ray.intersectTriangle(Cr,Cs,Pr,!1,Rs);if(o===null&&(Lr(Cs.set(-.5,.5,0),Ha,r,za,a,s),ul.set(0,1),o=e.ray.intersectTriangle(Cr,Pr,Cs,!1,Rs),o===null))return;const l=e.ray.origin.distanceTo(Rs);l<e.near||l>e.far||t.push({distance:l,point:Rs.clone(),uv:Ai.getInterpolation(Rs,Cr,Cs,Pr,dh,ul,fh,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Lr(n,e,t,i,a,s){Va.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(ks.x=s*Va.x-a*Va.y,ks.y=a*Va.x+s*Va.y):ks.copy(Va),n.copy(e),n.x+=ks.x,n.y+=ks.y,n.applyMatrix4(Bd)}class Li extends Kt{constructor(e=null,t=1,i=1,a,s,r,o,l,c=ri,u=ri,h,d){super(null,r,o,l,c,u,a,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zx extends Wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ao=new P,so=new P,ph=new dt,Ps=new qc,Dr=new rr,hl=new P,mh=new P;class Hx extends Ot{constructor(e=new kt,t=new zx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let a=1,s=t.count;a<s;a++)ao.fromBufferAttribute(t,a-1),so.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=ao.distanceTo(so);e.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(a),Dr.radius+=s,e.ray.intersectsSphere(Dr)===!1)return;ph.copy(a).invert(),Ps.copy(e.ray).applyMatrix4(ph);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=u.getX(g),_=u.getX(g+1),M=Ir(this,e,Ps,l,p,_);M&&t.push(M)}if(this.isLineLoop){const g=u.getX(v-1),m=u.getX(f),p=Ir(this,e,Ps,l,g,m);p&&t.push(p)}}else{const f=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=Ir(this,e,Ps,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){const g=Ir(this,e,Ps,l,v-1,f);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ir(n,e,t,i,a,s){const r=n.geometry.attributes.position;if(ao.fromBufferAttribute(r,a),so.fromBufferAttribute(r,s),t.distanceSqToSegment(ao,so,hl,mh)>i)return;hl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(hl);if(!(l<e.near||l>e.far))return{distance:l,point:mh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}class Vx extends Wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const gh=new dt,Tc=new qc,Ur=new rr,Nr=new P;class Qs extends Ot{constructor(e=new kt,t=new Vx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(a),Ur.radius+=s,e.ray.intersectsSphere(Ur)===!1)return;gh.copy(a).invert(),Tc.copy(e.ray).applyMatrix4(gh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);Nr.fromBufferAttribute(h,m),vh(Nr,m,l,a,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let v=d,g=f;v<g;v++)Nr.fromBufferAttribute(h,v),vh(Nr,v,l,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function vh(n,e,t,i,a,s,r){const o=Tc.distanceSqToPoint(n);if(o<t){const l=new P;Tc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Ac extends Kt{constructor(e,t,i,a,s,r,o,l,c){super(e,t,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class er extends kt{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const u=[],h=[],d=[],f=[];let v=0;const g=[],m=i/2;let p=0;_(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function _(){const x=new P,C=new P;let w=0;const T=(t-e)/i;for(let k=0;k<=s;k++){const S=[],y=k/s,A=y*(t-e)+e;for(let D=0;D<=a;D++){const I=D/a,B=I*l+o,j=Math.sin(B),H=Math.cos(B);C.x=A*j,C.y=-y*i+m,C.z=A*H,h.push(C.x,C.y,C.z),x.set(j,T,H).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-y),S.push(v++)}g.push(S)}for(let k=0;k<a;k++)for(let S=0;S<s;S++){const y=g[S][k],A=g[S+1][k],D=g[S+1][k+1],I=g[S][k+1];(e>0||S!==0)&&(u.push(y,A,I),w+=3),(t>0||S!==s-1)&&(u.push(A,D,I),w+=3)}c.addGroup(p,w,0),p+=w}function M(x){const C=v,w=new Ae,T=new P;let k=0;const S=x===!0?e:t,y=x===!0?1:-1;for(let D=1;D<=a;D++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),v++;const A=v;for(let D=0;D<=a;D++){const B=D/a*l+o,j=Math.cos(B),H=Math.sin(B);T.x=S*H,T.y=m*y,T.z=S*j,h.push(T.x,T.y,T.z),d.push(0,y,0),w.x=j*.5+.5,w.y=H*.5*y+.5,f.push(w.x,w.y),v++}for(let D=0;D<a;D++){const I=C+D,B=A+D;x===!0?u.push(B,B+1,I):u.push(B+1,B,I),k+=3}c.addGroup(p,k,x===!0?1:2),p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zc extends kt{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};const s=[],r=[];o(a),c(i),u(),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(s.slice(),3)),this.setAttribute("uv",new Bt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new P,x=new P,C=new P;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],x),f(t[w+2],C),l(M,x,C,_)}function l(_,M,x,C){const w=C+1,T=[];for(let k=0;k<=w;k++){T[k]=[];const S=_.clone().lerp(x,k/w),y=M.clone().lerp(x,k/w),A=w-k;for(let D=0;D<=A;D++)D===0&&k===w?T[k][D]=S:T[k][D]=S.clone().lerp(y,D/A)}for(let k=0;k<w;k++)for(let S=0;S<2*(w-k)-1;S++){const y=Math.floor(S/2);S%2===0?(d(T[k][y+1]),d(T[k+1][y]),d(T[k][y])):(d(T[k][y+1]),d(T[k+1][y+1]),d(T[k+1][y]))}}function c(_){const M=new P;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(_),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function u(){const _=new P;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const x=m(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;r.push(x,1-C)}v(),h()}function h(){for(let _=0;_<r.length;_+=6){const M=r[_+0],x=r[_+2],C=r[_+4],w=Math.max(M,x,C),T=Math.min(M,x,C);w>.9&&T<.1&&(M<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),C<.2&&(r[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){const x=_*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function v(){const _=new P,M=new P,x=new P,C=new P,w=new Ae,T=new Ae,k=new Ae;for(let S=0,y=0;S<s.length;S+=9,y+=6){_.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),w.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),k.set(r[y+4],r[y+5]),C.copy(_).add(M).add(x).divideScalar(3);const A=m(C);g(w,y+0,_,A),g(T,y+2,M,A),g(k,y+4,x,A)}}function g(_,M,x,C){C<0&&_.x===1&&(r[M]=_.x-1),x.x===0&&x.z===0&&(r[M]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.vertices,e.indices,e.radius,e.details)}}class tr extends Zc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tr(e.radius,e.detail)}}class Jc extends kt{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new P,d=new P,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const _=[],M=p/i;let x=0;p===0&&r===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){const w=C/t;h.x=-e*Math.cos(a+w*s)*Math.sin(r+M*o),h.y=e*Math.cos(r+M*o),h.z=e*Math.sin(a+w*s)*Math.sin(r+M*o),v.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(w+x,1-M),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const M=u[p][_+1],x=u[p][_],C=u[p+1][_],w=u[p+1][_+1];(p!==0||r>0)&&f.push(M,x,w),(p!==i-1||l<Math.PI)&&f.push(x,C,w)}this.setIndex(f),this.setAttribute("position",new Bt(v,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gx extends st{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Wx extends Wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zd extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const dl=new dt,xh=new P,yh=new P;class Kx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jx extends Kx{constructor(){super(new Yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qx extends zd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new jx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xx extends zd{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Yx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Mh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Mh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);const Hd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $x=new Yc(-1,1,1,-1,0,1);class Zx extends kt{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}}const Jx=new Zx;class Qc{constructor(e){this._mesh=new Rt(Jx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$x)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Qx extends xs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof st?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Js.clone(e.uniforms),this.material=new st({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Qc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class _h extends xs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class ey extends xs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ty{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ae);this._width=i.width,this._height=i.height,t=new Wi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Qx(Hd),this.copyPass.material.blending=yn,this.clock=new Yx}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}_h!==void 0&&(r instanceof _h?i=!0:r instanceof ey&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class iy extends xs{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(e,t,i){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const ny={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cs extends xs{constructor(e,t,i,a){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Wi(s,r,{type:vi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Wi(s,r,{type:vi});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Wi(s,r,{type:vi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const o=ny;this.highPassUniforms=Js.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new st({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ae(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Hd;this.copyUniforms=Js.clone(u.uniforms),this.blendMaterial=new st({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Wt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ve,this.oldClearAlpha=1,this.basic=new Xc,this.fsQuad=new Qc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new Ae(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new st({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new st({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}cs.BlurDirectionX=new Ae(1,0);cs.BlurDirectionY=new Ae(0,1);const ay={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class sy extends xs{constructor(){super();const e=ay;this.uniforms=Js.clone(e.uniforms),this.material=new Gx({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Qc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===od?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ld?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ud?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const we=6371,Ri=Math.PI/180;function jt(n,e,t=we,i=new P){const a=n*Ri,s=e*Ri,r=Math.cos(a);return i.set(t*r*Math.cos(s),t*Math.sin(a),-t*r*Math.sin(s))}function Ti(n){const e=n.length()||1;return{lat:Math.asin(Math.max(-1,Math.min(1,n.y/e)))/Ri,lon:Math.atan2(-n.z,n.x)/Ri}}function ry(n,e){const t=jt(n,e,1),i=e*Ri,a=new P(-Math.sin(i),0,-Math.cos(i)),s=new P().crossVectors(t,a).normalize();return{up:t,east:a,north:s}}const ro=85.0511287798;function fl(n,e){return n/2**e*360-180}function bh(n,e){const t=Math.PI-2*Math.PI*n/2**e;return Math.atan(Math.sinh(t))/Ri}function qa(n,e,t){const i=2**t,a=Math.max(-ro,Math.min(ro,n))*Ri;return{x:(e+180)/360*i,y:(1-Math.log(Math.tan(a)+1/Math.cos(a))/Math.PI)/2*i}}function oy(n,e){const t=n.length(),i=e.length(),a=n.x/t-e.x/i,s=n.y/t-e.y/i,r=n.z/t-e.z/i,o=Math.sqrt(a*a+s*s+r*r);return 2*Math.asin(Math.min(1,o/2))*we}function ly(n,e,t=we){const i=n.dot(e),a=n.lengthSq()-t*t,s=i*i-a;if(s<0)return null;const r=Math.sqrt(s),o=-i-r;if(o>0)return o;const l=-i+r;return l>0?l:null}function Vd(n,e=new P){const t=Date.UTC(n.getUTCFullYear(),0,0),i=(n.getTime()-t)/864e5,a=-23.44*Math.cos(2*Math.PI/365*(i+10)),r=-15*(n.getUTCHours()+n.getUTCMinutes()/60+n.getUTCSeconds()/3600-12);return jt(a,r,1,e)}const Xi=180,Dn=90,Xa=48,la=1024,Ja=8,Un=128,$r=5,Gd=`
uniform highp sampler2D uImpacts;
uniform highp sampler2D uImpCells;  // per grid cell: R = first entry in uImpList, G = count
uniform highp sampler2D uImpList;   // entries: R = impact-table index, G = reach (km)
const float RE = 6371.0;

// grid cell of a unit direction (see DamageStore.buildGrid)
ivec2 impCell(vec3 p) {
  float lat = asin(clamp(p.y, -1.0, 1.0));
  float lon = atan(-p.z, p.x);
  return ivec2(clamp(int((lon / 6.2831853 + 0.5) * ${Xi}.0), 0, ${Xi} - 1),
               clamp(int((0.5 - lat / 3.1415927) * ${Dn}.0), 0, ${Dn} - 1));
}
vec2 impEntry(int k) { return texelFetch(uImpList, ivec2(k - (k / ${la}) * ${la}, k / ${la}), 0).rg; }

// 1 when the impact hit water (rocks and ice moons), from the surface flag
float impWet(float f) { return f > 2.5 ? f - 3.0 : min(f, 1.0); }

vec4 impactTexel(int i, int k) {
  int row = i / ${Un};
  int col = i - row * ${Un};
  return texelFetch(uImpacts, ivec2(col * ${$r} + k, row), 0);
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
`,eu=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Gd}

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
  for (int j = 0; j < ${Xa}; j++) {
    if (j >= int(vCellE.y)) break;
    int id = int(impEntry(int(vCellE.x) + j).x);
    vec4 t0 = impactTexel(id, 0);
    float craterR = t0.w;
    if (craterR <= 0.0) continue;
    float impWater = impactTexel(id, 2).y;
    if (impWater < 4.75 && impWet(impWater) > 0.5 && craterR < 8.0) continue;
    float d = 2.0 * asin(min(length(normal - t0.xyz) * 0.5, 1.0)) * RE;
    float x = d / craterR;
    if (x < 3.0) h += craterHeight(x, craterR);
  }

  vec4 wp = modelMatrix * vec4(position + normal * h, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,oo=`
precision highp float;
precision highp int;
#include <common>
#include <logdepthbuf_pars_fragment>

${Gd}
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
uniform vec4 uTgt[${Ja}];   // lock-on targets: xyz = dir, w = flight progress (<0 off)
uniform float uTgtR[${Ja}]; // footprint radius (km)
uniform float uPxScale;              // framebuffer pixels per radian of view (focal length in px)
uniform float uSeaLevel;             // m relative to today's sea
uniform sampler2D uSeaFill;          // shallow-sea colour near every point (equirectangular), see seaFill.ts
uniform sampler2D uSeaFillDeep;      // deep-sea colour near every point
uniform float uHasSeaFill;
uniform sampler2D uSick;             // plague overlay: R = sick share, G = dead share (equirectangular)
uniform float uHasSick;
uniform sampler2D uTsuTex;           // tsunami fields, 4 stacked half-degree bands: R = arrival (min), G = km pushed inland
uniform vec4 uTsuIds;                // impact-table index drawn in each band (-1 = none), see worldField.ts
uniform sampler2D uGooTex;           // grey goo: 4 stacked half-degree bands of km-over-land from each release (goo.ts)
uniform vec4 uGooIds;                // impact-table index drawn in each band (-1 = none)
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
  }
#ifdef FX_SEA
  else {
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
#else
  else { water = max(seaE, heur); }
#endif
  float land = 1.0 - water;

  float sunDot = dot(n, uSunDir);
  float day = smoothstep(-0.12, 0.18, sunDot);
  if (uDayAlways > 0.5) day = 1.0;
  float sat = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
  float urban = (1.0 - smoothstep(0.03, 0.12, sat)) * smoothstep(0.02, 0.1, luma(base));

  // screen-space derivatives and implicit-LOD texture reads stay outside the impact loop: inside it they force
  // Direct3D (ANGLE) to unroll all CELL_CAP iterations, and compiling that takes forever
  float pixL = max(length(fwidth(n * RE)), 1e-5); // km per pixel
  // Rare effects are compiled in only when the world needs them (#ifdef FX_*, set by TileGlobe.setFeatures):
  // Direct3D's shader compiler (ANGLE on Windows) slows down far faster than linearly with shader size — with
  // everything in, the tile shader took about a minute to compile.
  // The impact effects run as several small loops over the pixel's impact list, one per kind of effect,
  // rather than one giant loop: Direct3D's shader compiler (ANGLE on Windows) takes far longer than linearly
  // with a loop's size — as one loop the tile shader took about a minute to compile.
  vec2 cellE = texelFetch(uImpCells, impCell(n), 0).rg;
  int cellCount = min(int(cellE.y), ${Xa});

#ifdef FX_VOLCANO
  // ---- supervolcano ash ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(flag4 > 5.75 && flag4 < 6.5)) continue;
    if (flag4 > 5.75 && flag4 < 6.5) {
      float brgA = t4.z, LA = t4.w;
      vec3 e1a = normalize(cross(abs(c.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), c));
      vec3 e2a = cross(c, e1a);
      vec2 qa = vec2(dot(dv, e1a), dot(dv, e2a)) * RE;
      vec2 axa = vec2(sin(brgA), cos(brgA));
      float alA = dot(qa, axa), acA = dot(qa, vec2(-axa.y, axa.x));
      if (alA > -LA * 0.3 && alA < LA * 1.1 && abs(acA) < LA * 0.6) {
        float seedA = impactTexel(id, 2).x;
        vec3 lpA = dv * RE + vec3(seedA * 13.1, seedA * 7.7, seedA * 3.3);
        // the plume drifts at ~25 m/s and widens downwind; thickest near the vent
        float drift = age * 0.025 + 40.0;
        float x = clamp(alA / LA, -0.3, 1.1);
        float meander = (fbm(vec3(alA * 0.002, seedA, 5.0), 0.0) - 0.5) * LA * 0.25;
        float halfW = LA * (0.06 + 0.22 * max(x, 0.0));
        float across = abs(acA - meander * max(x, 0.0)) / max(halfW, 1.0);
        float lobes = fbm(lpA * 0.004, pixL * 0.004) - 0.5;
        float plume = (1.0 - smoothstep(0.6, 1.1, across + lobes * 0.5)) * (1.0 - smoothstep(0.75, 1.05, x + lobes * 0.2)) * step(-0.05, x);
        float vent = 1.0 - smoothstep(LA * 0.08, LA * 0.16, length(qa) + lobes * LA * 0.05);
        float ash = max(plume * pow(1.0 - clamp(x, 0.0, 1.0), 0.7), vent) * (1.0 - smoothstep(drift * 0.85, drift, max(alA, 0.0) + length(qa) * 0.2));
        ash *= 1.0 - smoothstep(2.0 * 365.0 * 86400.0, 8.0 * 365.0 * 86400.0, age);   // rain washes it away over years
        float grain = fbm(lpA * 0.2, pixL * 0.2);
        col = mix(col, vec3(0.58, 0.56, 0.52) * (0.8 + 0.35 * grain), clamp(ash, 0.0, 1.0) * 0.85);
        lightsKill = max(lightsKill, ash * 0.7);
      }
    }
  }
#endif

#ifdef FX_QUAKE
  // ---- megaquake ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(flag4 > 4.75 && flag4 < 5.75)) continue;
      vec4 t2p = impactTexel(id, 2);
      float seedP = t2p.x, fireLifeP = t2p.z;
      float realAgeP = uRealTime - tReal;
      vec3 lpP = dv * RE + vec3(seedP * 17.13, seedP * 31.71, seedP * 7.31);
      float pixP = pixL;
      // ---- megaquake: the rupture tears along the fault, cities along it shaken to rubble and burning ----
      float brg = t4.z, L = t4.w;
      float strongR = L * 0.3 + 30.0;
      vec3 e1 = normalize(cross(abs(c.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), c));
      vec3 e2 = cross(c, e1);
      vec2 q = vec2(dot(dv, e1), dot(dv, e2)) * RE;                  // km east, north of the epicentre
      vec2 ax = vec2(sin(brg), cos(brg));
      float al = dot(q, ax), ac = dot(q, vec2(-ax.y, ax.x));
      float dl = length(vec2(al - clamp(al, -L * 0.5, L * 0.5), ac));  // distance to the rupture
      if (dl < strongR * 1.6 + 50.0 || realAgeP < 22.0) {
        // a fault trace wanders: kinks at every scale, from tens of kilometres down to the scarp's own jogs
        float wig = (fbm(vec3(al * 0.003, seedP, 0.0), 0.0) - 0.5) * L * 0.08 + (fbm(vec3(al * 0.03, seedP * 1.7, 2.0), 0.0) - 0.5) * L * 0.012
                  + (vnoise(vec3(al * 0.3, seedP * 2.0, 1.0)) - 0.5) * 1.2;
        float reached = 1.0 - smoothstep(age * 2.5, age * 2.5 + 20.0, abs(al));   // ruptures run at ~2.5 km/s
        float onSeg = 1.0 - smoothstep(L * 0.5 - 10.0, L * 0.5 + 10.0, abs(al));
        float crackW = max(pixP * 1.5, 0.2 + L * 0.0006);
        float crack = (1.0 - smoothstep(crackW * 0.5, crackW * 1.6, abs(ac - wig))) * onSeg * reached;
        // side cracks branching off the main scarp
        float side = smoothstep(0.82, 0.9, fbm(vec3(al * 0.08, ac * 0.4, seedP), pixP * 0.2)) * (1.0 - smoothstep(0.0, L * 0.03 + 3.0, abs(ac))) * onSeg * reached;
        col = mix(col, vec3(0.05, 0.04, 0.035), max(crack, side * 0.6) * 0.9);
        emit += vec3(1.0, 0.42, 0.1) * (crack + side * 0.4) * exp(-age / 900.0) * 1.6;
        // shaking: rubble in towns, fires breaking out, lights out — strongest near the rupture
        float shake = (1.0 - smoothstep(strongR * 0.25, strongR, dl)) * smoothstep(0.0, 30.0, age * 2.5 - abs(al) + strongR);
        float rub = fbm(lpP * 40.0, pixP * 40.0);
        col = mix(col, vec3(0.34, 0.31, 0.28) * (0.6 + 0.8 * rub), shake * urban * 0.65 * land);
        float fireN = smoothstep(0.7, 0.88, fbm(lpP * 2.5 + seedP, pixP * 2.5));
        float burn = shake * urban * fireN * (1.0 - smoothstep(fireLifeP * 0.5, fireLifeP, age)) * land;
        emit += vec3(1.0, 0.33, 0.06) * burn * (0.7 + 0.5 * sin(uFxTime * 7.0 + rub * 20.0)) * mix(1.0, 0.4, day);
        col = mix(col, col * vec3(0.55, 0.5, 0.48), burn * 0.6);
        lightsKill = max(lightsKill, shake * 0.85);
        // seismic waves over the first seconds. They radiate from the whole rupture, so near it the fronts are
        // oval and further out they round off; uneven ground wrinkles and lobes them and breaks them into streaks;
        // a faint, fast P wave runs ahead of the strong S wave and a train of surface waves follows
        if (realAgeP < 22.0) {
          float dE = d;
          float dw = mix(dl, dE, smoothstep(0.0, 1.0, dE / (L * 1.5 + 1.0)));
          vec3 rdQ = normalize(dv - c * dot(dv, c) + 1e-6);
          float lobeQ = fbm(rdQ * 2.5 + seedP, 0.0) - 0.5;
          float wrinkleQ = fbm(vec3(q * 0.004, seedP), 0.0) - 0.5;
          dw += (lobeQ * 0.14 + wrinkleQ * 0.09) * (dw + 60.0);
          float sR = realAgeP * strongR * 4.0 / 6.0, pR = sR * 1.7;
          float ww = max(pixP * 2.0, strongR * 0.03 + sR * 0.012);
          float streakQ = smoothstep(0.3, 0.75, fbm(vec3(rdQ.xy * 14.0, realAgeP * 0.3) + rdQ.z * 7.0 + seedP, 0.0)) * (0.5 + fbm(vec3(q * 0.01, seedP + 3.0), 0.0));
          float fadeQ = 1.0 - smoothstep(3.0, 16.0, realAgeP);
          float waves = 0.3 * exp(-pow((dw - pR) / (ww * 0.7), 2.0))
                      + (0.12 + 1.1 * streakQ) * exp(-pow((dw - sR) / ww, 2.0))
                      + 0.45 * streakQ * exp(-pow((dw - sR * 0.82) / (ww * 1.3), 2.0))
                      + 0.2 * exp(-pow((dw - sR * 0.66) / (ww * 1.6), 2.0));
          emit += vec3(1.0, 0.75, 0.45) * waves * fadeQ * 0.45 * (1.0 - smoothstep(strongR * 3.0, strongR * 6.0, dw));
          // dust shaken loose on land behind the fronts
          if (dw < sR && land > 0.5) {
            float wakeQ = exp(-(sR - dw) / (ww * 6.0)) * smoothstep(0.4, 0.75, fbm(lpP * 0.05, pixP * 0.05)) * fadeQ;
            col = mix(col, vec3(0.45, 0.4, 0.33), wakeQ * 0.35);
          }
        }
      }
  }
#endif

#ifdef FX_EMP
  // ---- high-altitude EMP ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(flag4 > 6.5 && flag4 < 7.5)) continue;
      vec4 t2p = impactTexel(id, 2);
      float seedP = t2p.x, fireLifeP = t2p.z;
      float realAgeP = uRealTime - tReal;
      vec3 lpP = dv * RE + vec3(seedP * 17.13, seedP * 31.71, seedP * 7.31);
      float pixP = pixL;
      // ---- high-altitude EMP: a flash and an airglow ring, then a dark grid and an artificial aurora ----
      float R = lightR;
      if (d > R * 1.2) continue;
      float edgeE = (fbm(lpP * 0.004, pixP * 0.004) - 0.5) * R * 0.15;
      float inR = 1.0 - smoothstep(R * 0.85, R * 1.02, d + edgeE);
      float recover = 1.0 - smoothstep(30.0 * 86400.0, 180.0 * 86400.0, age);
      lightsKill = max(lightsKill, inR * recover);
      if (realAgeP < 8.0) {
        float rr = R * (1.0 - exp(-realAgeP / 0.7));
        float rw = max(pixP * 3.0, R * 0.03);
        emit += vec3(0.75, 0.9, 1.0) * exp(-pow((d - rr) / rw, 2.0)) * (1.0 - smoothstep(1.0, 6.0, realAgeP)) * 1.2;
        emit += vec3(1.0) * exp(-realAgeP * 3.0) * (1.0 - smoothstep(0.0, R * 0.5, d)) * 1.5;
      }
      // artificial aurora for the first hours, seen at night: thin, wavering curtains in rings round the burst
      float xr = d / R;
      float waver = fbm(vec3(lpP.xz * 0.002, uFxTime * 0.03) + lpP.y * 0.001, pixP * 0.002);
      float rib = pow(abs(sin((xr * 4.5 + waver * 2.2) * 3.14159)), 14.0 * (0.5 + xr));
      float fold = smoothstep(0.35, 0.75, fbm(vec3(lpP.xz * 0.01, uFxTime * 0.08) + lpP.y * 0.004, pixP * 0.01));
      float aur = inR * smoothstep(0.15, 0.4, xr) * (1.0 - day) * exp(-age / (4.0 * 3600.0)) * rib * smoothstep(0.15, 0.6, fold) * 1.3;
      emit += mix(vec3(0.25, 1.0, 0.55), vec3(1.0, 0.25, 0.4), smoothstep(0.55, 0.95, xr + (fold - 0.5) * 0.2)) * aur * 0.45;
      continue;
  }
#endif

#ifdef FX_FLARE
  // ---- solar storm ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(flag4 > 7.5 && flag4 < 8.5)) continue;
      vec4 t2p = impactTexel(id, 2);
      float seedP = t2p.x, fireLifeP = t2p.z;
      float realAgeP = uRealTime - tReal;
      vec3 lpP = dv * RE + vec3(seedP * 17.13, seedP * 31.71, seedP * 7.31);
      float pixP = pixL;
      // ---- solar superstorm: grids fail in patches (worst towards the poles), auroras reach the tropics ----
      float p = t4.z;
      float latD = abs(asin(clamp(n.y, -1.0, 1.0))) * 57.29578;
      float fail = p * (0.45 + 0.9 * latD / 90.0);
      float patchN = fbm(n * RE * 0.0025 + seedP, pixP * 0.0025);
      float dark = 1.0 - smoothstep(fail - 0.06, fail + 0.06, patchN);
      float recover = 1.0 - smoothstep(60.0 * 86400.0, 365.0 * 86400.0, age);
      lightsKill = max(lightsKill, dark * recover);
      // the auroral oval swells towards the equator with the storm: one wavering band of a few ribbons,
      // a faint glow poleward of it
      float waverF = fbm(vec3(lpP.xz * 0.0012, uFxTime * 0.02) + lpP.y * 0.0006, pixP * 0.0012);
      float oval = 67.0 - 32.0 * p + (waverF - 0.5) * 9.0;
      float inOval = exp(-pow((latD - oval) / 4.5, 2.0));
      float ribF = pow(abs(sin((latD - oval) * 0.7 + waverF * 3.0)), 6.0);
      float foldF = smoothstep(0.3, 0.75, fbm(vec3(lpP.xz * 0.006, uFxTime * 0.05) + lpP.y * 0.002, pixP * 0.006));
      float fadeF = (1.0 - day) * exp(-age / (2.0 * 86400.0));
      float aurF = inOval * ribF * (0.25 + foldF) * fadeF;
      emit += mix(vec3(0.2, 1.0, 0.5), vec3(1.0, 0.3, 0.45), smoothstep(0.55, 1.0, foldF) * 0.5) * aurF * 0.5;
      emit += vec3(0.35, 0.12, 0.2) * smoothstep(oval + 1.0, oval + 14.0, latD) * fadeF * 0.035;  // faint red glow poleward
      if (realAgeP < 3.0) emit += vec3(1.0, 0.9, 0.7) * exp(-realAgeP * 2.0) * 0.15 * day;
      continue;
  }
#endif

#ifdef FX_GOO
  // ---- grey goo ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(flag4 > 8.5 && flag4 < 9.5)) continue;
      vec4 t2p = impactTexel(id, 2);
      float seedP = t2p.x, fireLifeP = t2p.z;
      float realAgeP = uRealTime - tReal;
      vec3 lpP = dv * RE + vec3(seedP * 17.13, seedP * 31.71, seedP * 7.31);
      float pixP = pixL;
      // ---- grey goo: the land turns into a metallic, hexagonal crust behind a glowing front ----
      float slot = -1.0;
      for (int s = 0; s < 4; s++) if (abs(uGooIds[s] - float(id)) < 0.5) slot = float(s);
      if (slot < 0.0) continue;
      float v = clamp(0.5 - asin(clamp(n.y, -1.0, 1.0)) / 3.1415927, 0.5 / 360.0, 1.0 - 0.5 / 360.0);
      float gd = textureLod(uGooTex, vec2(atan(-n.z, n.x) / 6.2831853 + 0.5, (slot + v) * 0.25), 0.0).r;
      if (gd > 50000.0) continue;
      float Rt = t4.z * age / 86400.0;
      float gN = (fbm(lpP * 0.01, pixP * 0.01) - 0.5) * 80.0 + (fbm(lpP * 0.08 + 3.0, pixP * 0.08) - 0.5) * 18.0;
      float gx = gd + gN;
      // it eats land (it creeps across shallow straits, but the sea itself stays sea)
      float cov = (1.0 - smoothstep(Rt - 12.0, Rt + 2.0, gx)) * land;
      if (cov > 0.0) {
        float sc = 1.6;
        vec3 wc = worley(lpP * sc);
        float cellEdge = 1.0 - smoothstep(0.0, 0.06 + pixP * sc * 0.5, wc.y - wc.x);
        float tone = fbm(lpP * 0.05 + 7.0, pixP * 0.05);
        // from orbit: slow swirls of darker and brighter crust where the swarm is thickest
        float swirl = fbm(lpP * 0.0025 + vec3(0.0, uFxTime * 0.0003, 0.0), pixP * 0.0025);
        float glint = smoothstep(0.82, 0.95, fbm(lpP * 0.6 + vec3(uFxTime * 0.05), pixP * 0.6)) * (1.0 - smoothstep(0.5, 4.0, pixP));
        vec3 metal = vec3(0.40, 0.42, 0.46) * (0.62 + 0.55 * swirl) * (0.8 + 0.35 * tone) * (0.85 + 0.3 * wc.z) + vec3(0.5, 0.6, 0.7) * glint * 0.4;
        metal = mix(metal, vec3(0.16, 0.17, 0.19), cellEdge * (1.0 - smoothstep(0.3, 1.5, pixP * sc)) * 0.7);
        // a cold sheen where the sun catches it
        float sheen = pow(max(dot(reflect(-uSunDir, n), normalize(cameraPosition - vWorld)), 0.0), 24.0);
        col = mix(col, metal + vec3(0.6, 0.7, 0.8) * sheen * 0.35, cov);
        lightsKill = max(lightsKill, cov);
      }
      float fw = max(6.0, pixP * 3.0);
      float front = exp(-pow((gx - Rt) / fw, 2.0)) * step(0.001, Rt) * land;
      emit += vec3(0.55, 0.8, 1.0) * front * (0.6 + 0.4 * sin(uFxTime * 3.0 + gx * 0.2)) * 0.9;
      continue;
  }
#endif

#ifdef FX_LANCE
  // ---- heat lance ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(flag4 > 1.5 && flag4 < 2.5)) continue;
    if (d > max(max(max(lightR, thermalR) * 1.6 + 1.0, tsuReach), iceR * 1.5)) continue;
    // only fetched for impacts that reach this pixel
    vec4 t2 = impactTexel(id, 2);
    float seed = t2.x, flag = t2.y, fireLife = t2.z, burstAlt = t2.w;
    float impWater = flag > 4.75 ? 0.0 : impWet(flag);               // 1 = hit the sea
    float isIce = flag > 4.75 ? 0.0 : step(2.5, flag);               // an ice moon's swarm: steam and snow, not fire
    float isLance = 1.0 - step(0.5, abs(flag - 2.0));
    float realAge = uRealTime - tReal;
    // a heat lance's steam ends at ~1.15 R and its blackout at 1.3 R: nothing to draw beyond that
    if (isLance > 0.5 && d > lightR) continue;

    // power grid fails well beyond the blast: lights go out
    lightsKill = max(lightsKill, 1.0 - smoothstep(0.7, 1.0, d / (lightR + 0.5)));

    vec3 lp = dv * RE + vec3(seed * 17.13, seed * 31.71, seed * 7.31); // local coords, km
    float pix = pixL; // km per pixel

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

  }
#endif

  // ---- dust, fires, ruins, steam over water ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(!(flag4 > 4.75 && (flag4 < 5.75 || flag4 > 6.5)) && !(flag4 > 1.5 && flag4 < 2.5))) continue;
    if (d > max(max(max(lightR, thermalR) * 1.6 + 1.0, tsuReach), iceR * 1.5)) continue;
    // only fetched for impacts that reach this pixel
    vec4 t2 = impactTexel(id, 2);
    float seed = t2.x, flag = t2.y, fireLife = t2.z, burstAlt = t2.w;
    float impWater = flag > 4.75 ? 0.0 : impWet(flag);               // 1 = hit the sea
    float isIce = flag > 4.75 ? 0.0 : step(2.5, flag);               // an ice moon's swarm: steam and snow, not fire
    float isLance = 1.0 - step(0.5, abs(flag - 2.0));
    float realAge = uRealTime - tReal;
    // a heat lance's steam ends at ~1.15 R and its blackout at 1.3 R: nothing to draw beyond that
    if (isLance > 0.5 && d > lightR) continue;

    // power grid fails well beyond the blast: lights go out
    lightsKill = max(lightsKill, 1.0 - smoothstep(0.7, 1.0, d / (lightR + 0.5)));

    vec3 lp = dv * RE + vec3(seed * 17.13, seed * 31.71, seed * 7.31); // local coords, km
    float pix = pixL; // km per pixel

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

    // ---- water impact: steam / churn ----
    if (impWater > 0.5) {
      float steamR = max(craterR * 4.0, max(blastR * 0.6, 0.3));
      float steamLife = fireLife * 0.8;
      float churn = fbm(lp / steamR * 8.0 + vec3(0.0, uFxTime * 0.1, 0.0), pix / steamR * 8.0);
      float steam = (1.0 - smoothstep(0.0, steamLife, age)) * (1.0 - smoothstep(0.3, 1.0, d / steamR + (churn - 0.5) * 0.4));
      col = mix(col, vec3(0.75, 0.78, 0.8) * (0.7 + 0.4 * churn), steam * water * 0.85);
    }

  }

  // ---- craters and secondary craters ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(!(flag4 > 4.75 && (flag4 < 5.75 || flag4 > 6.5)) && !(flag4 > 1.5 && flag4 < 2.5))) continue;
    if (d > max(max(max(lightR, thermalR) * 1.6 + 1.0, tsuReach), iceR * 1.5)) continue;
    // only fetched for impacts that reach this pixel
    vec4 t2 = impactTexel(id, 2);
    float seed = t2.x, flag = t2.y, fireLife = t2.z, burstAlt = t2.w;
    float impWater = flag > 4.75 ? 0.0 : impWet(flag);               // 1 = hit the sea
    float isIce = flag > 4.75 ? 0.0 : step(2.5, flag);               // an ice moon's swarm: steam and snow, not fire
    float isLance = 1.0 - step(0.5, abs(flag - 2.0));
    float realAge = uRealTime - tReal;
    // a heat lance's steam ends at ~1.15 R and its blackout at 1.3 R: nothing to draw beyond that
    if (isLance > 0.5 && d > lightR) continue;

    // power grid fails well beyond the blast: lights go out
    lightsKill = max(lightsKill, 1.0 - smoothstep(0.7, 1.0, d / (lightR + 0.5)));

    vec3 lp = dv * RE + vec3(seed * 17.13, seed * 31.71, seed * 7.31); // local coords, km
    float pix = pixL; // km per pixel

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

  }

#ifdef FX_ICE
  // ---- ice moons ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!(flag4 > 2.5 && flag4 < 4.75)) continue;
    if (d > max(max(max(lightR, thermalR) * 1.6 + 1.0, tsuReach), iceR * 1.5)) continue;
    // only fetched for impacts that reach this pixel
    vec4 t2 = impactTexel(id, 2);
    float seed = t2.x, flag = t2.y, fireLife = t2.z, burstAlt = t2.w;
    float impWater = flag > 4.75 ? 0.0 : impWet(flag);               // 1 = hit the sea
    float isIce = flag > 4.75 ? 0.0 : step(2.5, flag);               // an ice moon's swarm: steam and snow, not fire
    float isLance = 1.0 - step(0.5, abs(flag - 2.0));
    float realAge = uRealTime - tReal;
    // a heat lance's steam ends at ~1.15 R and its blackout at 1.3 R: nothing to draw beyond that
    if (isLance > 0.5 && d > lightR) continue;

    // power grid fails well beyond the blast: lights go out
    lightsKill = max(lightsKill, 1.0 - smoothstep(0.7, 1.0, d / (lightR + 0.5)));

    vec3 lp = dv * RE + vec3(seed * 17.13, seed * 31.71, seed * 7.31); // local coords, km
    float pix = pixL; // km per pixel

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

  }
#endif

  // ---- tsunami and shockwave ring ----
  for (int j = 0; j < cellCount; j++) {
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
    float flag4 = impactTexel(id, 2).y;
    if (!((!(flag4 > 4.75 && (flag4 < 5.75 || flag4 > 6.5)) && !(flag4 > 1.5 && flag4 < 2.5)) || (flag4 > 4.75 && flag4 < 5.75))) continue;
    if (d > max(max(max(lightR, thermalR) * 1.6 + 1.0, tsuReach), iceR * 1.5)) continue;
    // only fetched for impacts that reach this pixel
    vec4 t2 = impactTexel(id, 2);
    float seed = t2.x, flag = t2.y, fireLife = t2.z, burstAlt = t2.w;
    float impWater = flag > 4.75 ? 0.0 : impWet(flag);               // 1 = hit the sea
    float isIce = flag > 4.75 ? 0.0 : step(2.5, flag);               // an ice moon's swarm: steam and snow, not fire
    float isLance = 1.0 - step(0.5, abs(flag - 2.0));
    float realAge = uRealTime - tReal;
    // a heat lance's steam ends at ~1.15 R and its blackout at 1.3 R: nothing to draw beyond that
    if (isLance > 0.5 && d > lightR) continue;

    // power grid fails well beyond the blast: lights go out
    lightsKill = max(lightsKill, 1.0 - smoothstep(0.7, 1.0, d / (lightR + 0.5)));

    vec3 lp = dv * RE + vec3(seed * 17.13, seed * 31.71, seed * 7.31); // local coords, km
    float pix = pixL; // km per pixel

#ifdef FX_TSU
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
        vec2 tf = textureLod(uTsuTex, vec2(atan(-n.z, n.x) / 6.2831853 + 0.5, (slot + v) * 0.25), 0.0).rg;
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

#endif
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
  for (int i = 0; i < ${Ja}; i++) {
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

#ifdef FX_PLAGUE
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

#endif
#ifdef FX_CLIMATE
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

#endif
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

#ifdef FX_CLIMATE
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

#endif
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
`,cy=(n,e,t)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${n}/${e}/${t}.png`,uy=15,Dt=256;let pl=null,Fr=null;function hy(){if(!Fr)if(typeof OffscreenCanvas<"u")pl=new OffscreenCanvas(Dt,Dt),Fr=pl.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});else{const n=document.createElement("canvas");n.width=n.height=Dt,pl=n,Fr=n.getContext("2d",{willReadFrequently:!0})}return Fr}async function Wd(n,e,t){const i=await fetch(cy(n,e,t),{mode:"cors"});if(!i.ok)throw new Error(String(i.status));const a=await createImageBitmap(await i.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=hy();s.clearRect(0,0,Dt,Dt),s.drawImage(a,0,0,Dt,Dt),a.close();const r=s.getImageData(0,0,Dt,Dt).data,o=new Float32Array(Dt*Dt);for(let l=0,c=0;l<o.length;l++,c+=4)o[l]=r[c]*256+r[c+1]+r[c+2]/256-32768;return o}function dy(n){const e=new Uint16Array(n.length);for(let i=0;i<n.length;i++)e[i]=fa.toHalfFloat(n[i]);const t=new Li(e,Dt,Dt,fs,vi);return t.minFilter=Nt,t.magFilter=Nt,t.generateMipmaps=!1,t.needsUpdate=!0,t}function fy(n,e=64){const t=new Float32Array(e*e),i=Dt/e;for(let a=0;a<e;a++)for(let s=0;s<e;s++)t[a*e+s]=n[Math.floor(a*i+i/2)*Dt+Math.floor(s*i+i/2)];return t}const ia=new Map;let Kd=Wd,jd=uy;function py(n,e){Kd=n,jd=e,ia.clear()}function qd(n,e,t){const i=Math.min(t,jd),a=qa(n,e,i),s=Math.floor(a.x),r=Math.floor(a.y),o=`${i}/${s}/${r}`;let l=ia.get(o);return l||(l=Kd(i,s,r),ia.set(o,l),l.catch(()=>ia.delete(o)),ia.size>48&&ia.delete(ia.keys().next().value)),l.then(c=>({data:c,z:i,x:s,y:r}))}function Xd(n,e,t){const i=qa(e,t,n.z),a=Math.min(Dt-1,Math.max(0,Math.floor((i.x-n.x)*Dt))),s=Math.min(Dt-1,Math.max(0,Math.floor((i.y-n.y)*Dt)));return n.data[s*Dt+a]}const Sh=6,Ga=64,my=18,Ls=2,wh=10,Eh=450,li=32,zs={};class Th{constructor(e,t,i,a,s){this.z=e,this.x=t,this.y=i,this.parent=a;const{geometry:r,center:o,radius:l}=xy(e,t,i);this.center=o,this.radius=l,this.sphere=r.boundingSphere.clone().translate(o),this.sphere.radius+=9,this.material=new st({vertexShader:eu,fragmentShader:oo,defines:zs,uniforms:{...s,map:{value:null},uUvXform:{value:new je(0,0,1,1)},...Yd()}}),this.mesh=new Rt(r,this.material),this.mesh.position.copy(o),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1,this.mesh.updateMatrix(),this.mesh.visible=!1}children=null;mesh;material;center;radius;sphere;texture=null;bitmap=null;thumb=null;state=0;missing=!1;lastUsed=0;aux={elev:{state:0,tex:null,small:null},night:{state:0,tex:null}};get key(){return`${this.z}/${this.x}/${this.y}`}dispose(){this.unloadTexture(),this.mesh.geometry.dispose(),this.material.dispose(),this.mesh.removeFromParent()}unloadAux(){for(const e of["elev","night"]){const t=this.aux[e];t.tex?.dispose(),t.tex=null,t.small=null,t.state===2&&(t.state=0)}}unloadTexture(){this.unloadAux(),this.texture?.dispose(),this.bitmap?.close(),this.texture=null,this.bitmap=null,this.thumb=null,this.state===2&&(this.state=0)}}const gy=(()=>{const n=new Li(new Uint16Array([0]),1,1,fs,vi);return n.needsUpdate=!0,n})(),vy=(()=>{const n=new Li(new Uint8Array([0,0,0,255]),1,1,ei);return n.needsUpdate=!0,n})();function Yd(){return{elevMap:{value:gy},uElevXform:{value:new je(0,0,1,1)},uHasElev:{value:0},nightMap:{value:vy},uNightXform:{value:new je(0,0,1,1)},uHasNight:{value:0}}}function xy(n,e,t){const i=n<=2?40:n<=5?24:n<=8?16:24,a=bh(t+.5,n),s=fl(e+.5,n),r=jt(a,s),o=i+1,l=o*o+4*o,c=new Float32Array(l*3),u=new Float32Array(l*3),h=new Float32Array(l*2),d=new P;let f=0;const v=2*Math.PI*we/2**n,g=Math.min(Math.max(v*.05,.8),60),m=(w,T,k,S,y,A)=>{jt(T,k,A,d);const D=d.x/A,I=d.y/A,B=d.z/A;c[w*3]=d.x-r.x,c[w*3+1]=d.y-r.y,c[w*3+2]=d.z-r.z,u[w*3]=D,u[w*3+1]=I,u[w*3+2]=B,h[w*2]=S,h[w*2+1]=y,A===we&&(f=Math.max(f,d.distanceTo(r)))},p=[];for(let w=0;w<o;w++)p.push(bh(t+w/i,n));for(let w=0;w<o;w++)for(let T=0;T<o;T++)m(w*o+T,p[w],fl(e+T/i,n),T/i,w/i,we);const _=[[],[],[],[]];let M=o*o;for(let w=0;w<o;w++){const T=[[0,w,0],[i,w,1],[w,0,2],[w,i,3]];for(const[k,S,y]of T)m(M,p[k],fl(e+S/i,n),S/i,k/i,we-g),_[y].push([k*o+S,M]),M++}const x=[];for(let w=0;w<i;w++)for(let T=0;T<i;T++){const k=w*o+T,S=k+1,y=k+o,A=y+1;x.push(k,y,S,S,y,A)}for(const w of _)for(let T=0;T<w.length-1;T++){const[k,S]=w[T],[y,A]=w[T+1];x.push(k,S,y,y,S,A,k,y,S,y,A,S)}const C=new kt;return C.setAttribute("position",new it(c,3)),C.setAttribute("normal",new it(u,3)),C.setAttribute("uv",new it(h,2)),C.setIndex(x),C.computeBoundingSphere(),{geometry:C,center:r,radius:f}}function Ah(n,e,t){const s=n?1:-1,r=jt(s*90,0),o=[],l=[],c=[],u=[],h=new P;for(let g=0;g<=6;g++){const m=s*(ro+(90-ro)*g/6);for(let p=0;p<=96;p++){const _=-180+360*p/96;jt(m,_,we,h),o.push(h.x-r.x,h.y-r.y,h.z-r.z),l.push(h.x/we,h.y/we,h.z/we),c.push(.5,.5)}}for(let g=0;g<6;g++)for(let m=0;m<96;m++){const p=g*97+m,_=p+1,M=p+96+1,x=M+1;u.push(p,M,_,_,M,x,p,_,M,_,x,M)}const d=new kt;d.setAttribute("position",new it(new Float32Array(o),3)),d.setAttribute("normal",new it(new Float32Array(l),3)),d.setAttribute("uv",new it(new Float32Array(c),2)),d.setIndex(u);const f=new st({vertexShader:eu,fragmentShader:oo,defines:zs,uniforms:{...e,map:{value:t},uUvXform:{value:new je(0,0,1,1)},...Yd()}}),v=new Rt(d,f);return v.position.copy(r),v}function ml(n,e,t){const i=new Li(new Uint8Array([n,e,t,255]),1,1,ei);return i.colorSpace=It,i.magFilter=Nt,i.needsUpdate=!0,i}class yy{constructor(e,t,i){if(this.shared=t,this.src=i,this.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),this.root=new Th(0,0,0,null,t),this.group.add(this.root.mesh),this.group.add(Ah(!0,t,ml(225,232,240))),this.group.add(Ah(!1,t,ml(236,240,246))),typeof OffscreenCanvas<"u")this.thumbCanvas=new OffscreenCanvas(li,li),this.thumbCtx=this.thumbCanvas.getContext("2d",{willReadFrequently:!0});else{const a=document.createElement("canvas");a.width=a.height=li,this.thumbCanvas=a,this.thumbCtx=a.getContext("2d",{willReadFrequently:!0})}}group=new Pi;root;frame=0;drawn=[];prevDrawn=[];wanted=[];wantedAux=new Map;active=0;activeAux=0;loaded=new Set;frustum=new wo;projView=new dt;camPos=new P;pixelScale=1;placeholder=ml(12,22,48);thumbCanvas;thumbCtx;anisotropy;splitPx=380;stats={drawn:0,loaded:0,active:0,maxZ:0};update(e,t){this.frame++,e.getWorldPosition(this.camPos),this.projView.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView),this.pixelScale=t/(2*Math.tan(e.fov*Math.PI/360)),this.prevDrawn=this.drawn,this.drawn=[],this.wanted.length=0,this.visit(this.root);for(const a of this.prevDrawn)a.mesh.visible=!1;this.wantedAux.clear();for(const a of this.drawn)a.mesh.visible=!0,this.bindTexture(a),this.bindAux(a,"elev",this.src.elev.maxZ),this.bindAux(a,"night",this.src.night.maxZ);this.processQueue(),this.processAux(),this.frame%30===0&&this.evict(),this.frame%120===0&&this.prune(this.root);let i=0;for(const a of this.drawn)i=Math.max(i,a.z);this.stats={drawn:this.drawn.length,loaded:this.loaded.size,active:this.active,maxZ:i}}features="";pendingFeatures="";probe=null;setFeatures(e,t,i,a=null){const s=[...new Set(i)].sort().join(" ");if(s===this.features||s===this.pendingFeatures)return;this.pendingFeatures=s;const r={};for(const f of s.split(" ").filter(Boolean))r[f]=1;const o=new st({vertexShader:eu,fragmentShader:oo,defines:r,uniforms:this.root.material.uniforms}),l=new Pi,c=new Rt(this.root.mesh.geometry,o);c.position.copy(this.root.mesh.position),c.frustumCulled=!1,l.add(c);const u=()=>{if(this.pendingFeatures!==s){o.dispose();return}for(const v of Object.keys(zs))delete zs[v];Object.assign(zs,r),this.group.traverse(v=>{const g=v.material;g&&g.fragmentShader===oo&&(g.needsUpdate=!0)}),this.features=s,this.pendingFeatures="";const f=this.probe;this.probe={material:o,scene:l},f&&setTimeout(()=>f.material.dispose(),2e3)},h=e.getRenderTarget();e.setRenderTarget(a);const d=e.compileAsync(l,t);e.setRenderTarget(h),d.then(u,u)}visible(e){const t=this.camPos,i=t.length();return e.center.dot(t)+e.sphere.radius*i<we*we*.999&&e.z>0?!1:this.frustum.intersectsSphere(e.sphere)}wantsSplit(e){if(e.z<Ls)return!0;if(e.z>=my||e.missing)return!1;const t=Math.max(this.camPos.distanceTo(e.center)-e.radius,.01);return 2*e.radius/t*this.pixelScale>this.splitPx}visit(e){if(this.visible(e)){if(e.lastUsed=this.frame,this.wantsSplit(e)){if(!e.children){e.children=[];for(let t=0;t<2;t++)for(let i=0;i<2;i++){const a=new Th(e.z+1,e.x*2+i,e.y*2+t,e,this.shared);e.children.push(a),this.group.add(a.mesh)}}e.z>=Ls&&e.z<=this.src.imagery.maxZ&&e.state===0&&this.request(e,e.z<=5?e.z-10:e.z*10+5);for(const t of e.children)this.visit(t);return}if(this.drawn.push(e),e.state===0&&e.z<=this.src.imagery.maxZ){const t=this.camPos.distanceTo(e.center);this.request(e,e.z+t/(e.radius*50))}}}request(e,t){this.wanted.push({tile:e,pri:t})}processQueue(){if(!(this.active>=wh||this.wanted.length===0)){this.wanted.sort((e,t)=>e.pri-t.pri);for(const{tile:e}of this.wanted){if(this.active>=wh)break;e.state===0&&this.load(e)}}}async load(e){e.state=1,this.active++;try{const t=await this.src.imagery.load(e.z,e.x,e.y);if(e.state!==1){t.close();return}this.thumbCtx.clearRect(0,0,li,li),this.thumbCtx.drawImage(t,0,0,li,li);const i=this.thumbCtx.getImageData(0,0,li,li).data;if(My(i)){t.close(),e.state=3,e.missing=!0;return}const a=new Kt(t);a.colorSpace=It,a.flipY=!1,a.minFilter=gn,a.magFilter=Nt,a.anisotropy=this.anisotropy,a.generateMipmaps=!0,a.needsUpdate=!0,e.bitmap=t,e.texture=a,e.thumb=i,e.state=2,this.loaded.add(e)}catch{e.state=3,e.z>12&&(e.missing=!0)}finally{this.active--}}bindTexture(e){const t=e.material.uniforms;let i=e;for(;i&&!i.texture;)i=i.parent;if(!i){t.map.value=this.placeholder,t.uUvXform.value.set(0,0,1,1);return}if(t.map.value!==i.texture){const a=e.z-i.z,s=1/2**a;t.uUvXform.value.set((e.x-i.x*2**a)*s,(e.y-i.y*2**a)*s,s,s),t.map.value=i.texture}i.lastUsed=this.frame}bindAux(e,t,i){let a=e;for(;a.z>i&&a.parent;)a=a.parent;let s=a;for(;s.z>Math.min(7,i)&&s.parent;)s=s.parent;for(const[h,d]of[[s,-20],[a,0]]){if(h.z<Ls||h.aux[t].state!==0)continue;const f=`${t}:${h.key}`;if(!this.wantedAux.has(f)){const v=d+h.z+this.camPos.distanceTo(h.center)/(h.radius*50)+(t==="night"?.5:0);this.wantedAux.set(f,{tile:h,layer:t,pri:v})}}const r=e.material.uniforms;let o=a;for(;o&&!o.aux[t].tex;)o=o.parent;const l=t==="elev"?"elevMap":"nightMap",c=t==="elev"?"uElevXform":"uNightXform",u=t==="elev"?"uHasElev":"uHasNight";if(!o){r[u].value=0;return}if(o.lastUsed=this.frame,r[l].value!==o.aux[t].tex){const h=e.z-o.z,d=1/2**h;r[c].value.set((e.x-o.x*2**h)*d,(e.y-o.y*2**h)*d,d,d),r[l].value=o.aux[t].tex}r[u].value=1}processAux(){if(this.activeAux>=Sh||this.wantedAux.size===0)return;const e=[...this.wantedAux.values()].sort((t,i)=>t.pri-i.pri);for(const t of e){if(this.activeAux>=Sh)break;t.tile.aux[t.layer].state===0&&this.loadAux(t.tile,t.layer)}}async loadAux(e,t){const i=e.aux[t];i.state=1,this.activeAux++;try{if(t==="elev"){const a=await this.src.elev.load(e.z,e.x,e.y);if(i.state!==1)return;i.tex=dy(a),i.small=fy(a,Ga)}else{const a=await this.src.night.load(e.z,e.x,e.y);if(i.state!==1){a.close();return}const s=new Kt(a);s.colorSpace=It,s.flipY=!1,s.minFilter=gn,s.magFilter=Nt,s.generateMipmaps=!0,s.needsUpdate=!0,i.tex=s}i.state=2,this.loaded.add(e)}catch{i.state=3}finally{this.activeAux--}}sampleElevation(e,t){let i=null;const a=c=>{if(c.aux.elev.small&&(i=c),!c.children)return;const u=qa(e,t,c.z+1),h=c.children[(Math.floor(u.y)-c.y*2)*2+(Math.floor(u.x)-c.x*2)];h&&a(h)};if(a(this.root),!i)return null;const s=i,r=qa(e,t,s.z),o=Math.min(Ga-1,Math.max(0,Math.floor((r.x-s.x)*Ga))),l=Math.min(Ga-1,Math.max(0,Math.floor((r.y-s.y)*Ga)));return s.aux.elev.small[l*Ga+o]}evict(){if(this.loaded.size<=Eh)return;const e=[...this.loaded].filter(i=>i.lastUsed<this.frame-2&&i.z>Ls);e.sort((i,a)=>i.lastUsed-a.lastUsed);let t=this.loaded.size-Math.floor(Eh*.85);for(const i of e){if(t--<=0)break;i.unloadTexture(),this.loaded.delete(i)}}prune(e){if(!e.children)return;if(e.children.every(i=>i.lastUsed<this.frame-300&&!this.subtreeHasRecent(i))&&e.z>=Ls){for(const i of e.children)this.disposeSubtree(i);e.children=null;return}for(const i of e.children)this.prune(i)}subtreeHasRecent(e){return e.lastUsed>=this.frame-300?!0:e.children?e.children.some(t=>this.subtreeHasRecent(t)):!1}disposeSubtree(e){if(e.children)for(const t of e.children)this.disposeSubtree(t);e.state===1&&(e.state=3);for(const t of["elev","night"])e.aux[t].state===1&&(e.aux[t].state=3);this.loaded.delete(e),e.dispose()}sampleColor(e,t){let i=null;const a=u=>{if(u.thumb&&(i=u),!u.children)return;const h=qa(e,t,u.z+1),d=Math.floor(h.x)-u.x*2,f=Math.floor(h.y)-u.y*2,v=u.children[f*2+d];v&&a(v)};if(a(this.root),!i)return null;const s=i,r=qa(e,t,s.z),o=Math.min(li-1,Math.max(0,Math.floor((r.x-s.x)*li))),c=(Math.min(li-1,Math.max(0,Math.floor((r.y-s.y)*li)))*li+o)*4;return[s.thumb[c],s.thumb[c+1],s.thumb[c+2]]}}function My(n){let e=0,t=0,i=0,a=0;const s=n.length/4;for(let h=0;h<n.length;h+=4){e+=n[h],t+=n[h+1],i+=n[h+2];const d=(n[h]+n[h+1]+n[h+2])/3;a+=d*d}const r=e/s,o=t/s,l=i/s,c=(r+o+l)/3;return Math.sqrt(Math.max(0,a/s-c*c))<10&&Math.abs(r-o)<6&&Math.abs(o-l)<6&&c>170&&c<236}const Ve=1024,Lt=512,Rc=3,gl=1<<Rc,zi=256;async function _y(n){const e=gl*zi,t=document.createElement("canvas");t.width=t.height=e;const i=t.getContext("2d",{willReadFrequently:!0}),a=new Float32Array(e*e).fill(1),s=[];for(let h=0;h<gl;h++)for(let d=0;d<gl;d++)s.push(n.imagery.load(Rc,d,h).then(f=>{i.drawImage(f,d*zi,h*zi,zi,zi)}).catch(()=>{})),s.push(n.elev.load(Rc,d,h).then(f=>{const v=Math.round(Math.sqrt(f.length));for(let g=0;g<zi;g++)for(let m=0;m<zi;m++)a[(h*zi+g)*e+d*zi+m]=f[Math.floor(g*v/zi)*v+Math.floor(m*v/zi)]}).catch(()=>{}));await Promise.all(s);const r=i.getImageData(0,0,e,e).data,o=new Float32Array(Ve*Lt*3),l=new Float32Array(Ve*Lt),c=new Float32Array(Ve*Lt*3),u=new Float32Array(Ve*Lt);for(let h=0;h<Lt;h++){const d=-90+(h+.5)*180/Lt,f=Math.max(-85,Math.min(85,d))*(Math.PI/180),v=(1-Math.log(Math.tan(f)+1/Math.cos(f))/Math.PI)/2*e,g=Math.min(e-1,Math.max(0,Math.floor(v)));for(let m=0;m<Ve;m++){const p=Math.min(e-1,Math.floor((m+.5)/Ve*e)),_=g*e+p,M=r[_*4],x=r[_*4+1],C=r[_*4+2];if(!(C>=M+10&&x>=M&&.3*M+.59*x+.11*C<120)||Math.abs(d)>=80)continue;const T=a[_],k=h*Ve+m,[S,y]=T<-2500?[c,u]:T<-15&&T>-250?[o,l]:[null,null];!S||!y||(S[k*3]=M,S[k*3+1]=x,S[k*3+2]=C,y[k]=1)}}return Rh(o,l),Rh(c,u),{shallow:kh(o),deep:kh(c)}}function Rh(n,e){const t=new Int32Array(Ve*Lt).fill(-1),i=new Float32Array(Ve*Lt).fill(1/0);for(let o=0;o<Ve*Lt;o++)e[o]>0&&(t[o]=o,i[o]=0);const a=(o,l,c)=>{if(c<0||c>=Lt)return;const u=c*Ve+(l+Ve)%Ve,h=t[u];if(h<0)return;let d=Math.abs(h%Ve-o%Ve);d=Math.min(d,Ve-d);const f=Math.floor(h/Ve)-Math.floor(o/Ve),v=d*d+f*f;v<i[o]&&(i[o]=v,t[o]=h)};for(let o=0;o<2;o++){for(let l=0;l<Lt;l++)for(let c=0;c<Ve;c++){const u=l*Ve+c;a(u,c-1,l),a(u,c-1,l-1),a(u,c,l-1),a(u,c+1,l-1)}for(let l=Lt-1;l>=0;l--)for(let c=Ve-1;c>=0;c--){const u=l*Ve+c;a(u,c+1,l),a(u,c+1,l+1),a(u,c,l+1),a(u,c-1,l+1)}}for(let o=0;o<Ve*Lt;o++){const l=t[o];l>=0&&l!==o&&(n[o*3]=n[l*3],n[o*3+1]=n[l*3+1],n[o*3+2]=n[l*3+2])}const s=8,r=new Float32Array(Ve*Lt*3);for(let o=0;o<2;o++){for(let l=0;l<Lt;l++)for(let c=0;c<3;c++){let u=0;for(let h=-s;h<=s;h++)u+=n[(l*Ve+(h+Ve)%Ve)*3+c];for(let h=0;h<Ve;h++)r[(l*Ve+h)*3+c]=u/(2*s+1),u+=n[(l*Ve+(h+s+1)%Ve)*3+c]-n[(l*Ve+(h-s+Ve)%Ve)*3+c]}for(let l=0;l<Ve;l++)for(let c=0;c<3;c++)for(let u=0;u<Lt;u++){let h=0,d=0;for(let f=Math.max(0,u-s);f<=Math.min(Lt-1,u+s);f++)h+=r[(f*Ve+l)*3+c],d++;n[(u*Ve+l)*3+c]=h/d}}}function kh(n){const e=new Uint8Array(Ve*Lt*4);for(let i=0;i<Ve*Lt;i++)e[i*4]=n[i*3],e[i*4+1]=n[i*3+1],e[i*4+2]=n[i*3+2],e[i*4+3]=255;const t=new Li(e,Ve,Lt,ei,Ii);return t.colorSpace=It,t.magFilter=t.minFilter=Nt,t.wrapS=Vn,t.needsUpdate=!0,t}const by=(n,e,t)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${n}/${t}/${e}`,Sy=(n,e,t)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${n}/${t}/${e}.png`;async function Ch(n){const e=await fetch(n,{mode:"cors"});if(!e.ok)throw new Error(String(e.status));return createImageBitmap(await e.blob())}function wy(){return{imagery:{maxZ:18,load:(n,e,t)=>Ch(by(n,e,t))},elev:{maxZ:15,load:Wd},night:{maxZ:8,load:(n,e,t)=>Ch(Sy(n,e,t))},attribution:"Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community · Terrain: AWS Terrain Tiles · Night lights: NASA Black Marble · Population: CIESIN GPWv4 (CC BY 2.0)",credit:"© Esri, Maxar, Earthstar Geographics · AWS · NASA · CIESIN",offline:!1}}const Ey=.25,Ty=9e4,vl={KeyW:[1,0],ArrowUp:[1,0],KeyS:[-1,0],ArrowDown:[-1,0],KeyA:[0,-1],ArrowLeft:[0,-1],KeyD:[0,1],ArrowRight:[0,1]};class Ay{constructor(e,t){this.camera=e,this.el=t,t.addEventListener("pointerdown",this.onDown),t.addEventListener("pointermove",this.onMove),t.addEventListener("pointerup",this.onUp),t.addEventListener("pointercancel",this.onUp),t.addEventListener("pointerleave",()=>this.onHover(null,null)),t.addEventListener("wheel",this.onWheel,{passive:!1}),t.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("keydown",this.onKey),window.addEventListener("keyup",i=>this.held.delete(i.code)),window.addEventListener("blur",()=>this.held.clear())}lat=20;lon=0;range=22e3;heading=0;pitch=0;onTap=()=>{};terrainAt=()=>0;tElev=0;onHover=()=>{};pointers=new Map;anchor=null;vel={lat:0,lon:0};lastMoveT=0;pinch=null;fly=null;shake=new P;get altitude(){return this.camera.position.length()-we}setShake(e){Number.isFinite(e.x+e.y+e.z)&&this.shake.copy(e)}flyTo(e,t,i,a=2.5){const s={lat:this.lat,lon:this.lon,range:this.range,heading:this.heading,pitch:this.pitch};let r=t;for(;r-this.lon>180;)r-=360;for(;r-this.lon<-180;)r+=360;this.fly={from:s,to:{lat:e,lon:r,range:i,heading:0,pitch:i<300?.6:0},t:0,dur:a},this.vel.lat=this.vel.lon=0}update(e){if(this.held.size){let t=0,i=0;for(const a of this.held)t+=vl[a][0],i+=vl[a][1];if(t||i){this.fly=null;const a=Math.min(30,Math.max(.002,this.range/111*.35)),s=Math.cos(this.heading),r=Math.sin(this.heading),o=t*s-i*r,l=t*r+i*s;this.lat+=o*a*e,this.lon+=l*a*e/Math.max(.05,Math.cos(this.lat*Math.PI/180)),this.vel.lat=this.vel.lon=0}}if(this.fly){const t=this.fly;t.t+=e/t.dur;const i=Math.min(1,t.t),a=i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;this.lat=t.from.lat+(t.to.lat-t.from.lat)*a,this.lon=t.from.lon+(t.to.lon-t.from.lon)*a;const s=Math.max(t.from.range,t.to.range,Math.min(18e3,Ry(t.from,t.to)*we*1.2)),r=Math.log(t.from.range)*(1-a)+Math.log(t.to.range)*a,o=Math.sin(Math.PI*a)*Math.max(0,Math.log(s)-Math.max(Math.log(t.from.range),Math.log(t.to.range)));this.range=Math.exp(r+o),this.heading=t.from.heading+(t.to.heading-t.from.heading)*a,this.pitch=t.from.pitch+(t.to.pitch-t.from.pitch)*a,i>=1&&(this.fly=null)}else if(this.pointers.size===0){this.lat+=this.vel.lat*e,this.lon+=this.vel.lon*e;const t=Math.exp(-e*4);this.vel.lat*=t,this.vel.lon*=t}this.clamp(),this.apply()}good={lat:0,lon:0,range:2e4,pitch:0,heading:0};clamp(){[this.lat,this.lon,this.range,this.pitch,this.heading].every(Number.isFinite)||(Object.assign(this,this.good),this.fly=null,this.vel.lat=this.vel.lon=0),this.lat=Math.max(-89.5,Math.min(89.5,this.lat)),this.lon=((this.lon+180)%360+360)%360-180,this.range=Math.max(Ey,Math.min(Ty,this.range));const e=this.maxPitch();this.pitch=Math.max(0,Math.min(e,this.pitch)),this.good={lat:this.lat,lon:this.lon,range:this.range,pitch:this.pitch,heading:this.heading}}maxPitch(){return 78*(1-Math.min(1,Math.max(0,(Math.log10(this.range)-2.5)/1.3)))*Ri}apply(){const{up:e,east:t,north:i}=ry(this.lat,this.lon),a=this.terrainAt(this.lat,this.lon);Number.isFinite(a)&&(this.tElev+=(a-this.tElev)*.15),Number.isFinite(this.tElev)||(this.tElev=0);const s=jt(this.lat,this.lon,we+this.tElev),r=i.clone().multiplyScalar(Math.cos(this.heading)).addScaledVector(t,Math.sin(this.heading)),o=e.clone().multiplyScalar(Math.cos(this.pitch)).addScaledVector(r,-Math.sin(this.pitch)),l=s.clone().addScaledVector(o,this.range),c=Ti(l),u=we+this.terrainAt(c.lat,c.lon)+.05;l.length()<u&&l.setLength(u),l.add(this.shake),this.camera.position.copy(l),this.camera.up.copy(r.multiplyScalar(Math.cos(this.pitch)).addScaledVector(e,Math.sin(this.pitch))),this.camera.lookAt(s);const h=Math.max(.01,l.length()-u+.05);this.camera.near=Math.max(.002,h*.05),this.camera.far=4e6,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}pick(e,t){const i=this.el.getBoundingClientRect(),a=new Ae((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=this.camera.position.clone(),o=new P(a.x,a.y,.5).unproject(this.camera).sub(s).normalize(),l=ly(s,o,we+this.tElev);return l===null?null:s.addScaledVector(o,l)}onDown=e=>{if(this.el.setPointerCapture(e.pointerId),this.fly=null,this.pointers.set(e.pointerId,{id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,t0:performance.now(),button:e.button}),this.vel.lat=this.vel.lon=0,this.pointers.size===1&&e.button===0&&!e.ctrlKey&&!e.shiftKey){const t=this.pick(e.clientX,e.clientY);this.anchor=t?Ti(t):null}else this.anchor=null;this.pointers.size===2&&(this.pinch=this.pinchState())};onMove=e=>{const t=this.pointers.get(e.pointerId);if(!t){e.pointerType==="mouse"&&this.onHover(e.clientX,e.clientY);return}const i=e.clientX-t.x,a=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.pointers.size===2){const r=this.pinchState();if(this.pinch&&r){const o=this.midpoint();this.zoomAt(o.x,o.y,this.pinch.dist/r.dist);let l=r.angle-this.pinch.angle;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),this.heading-=l,this.pitch+=(r.midY-this.pinch.midY)/this.el.clientHeight*2}this.pinch=r;return}if(t.button===2||t.button===1||e.ctrlKey||e.shiftKey){this.heading-=i/this.el.clientWidth*Math.PI*1.5,this.pitch+=a/this.el.clientHeight*2;return}this.pan(e.clientX,e.clientY,i,a)};pan(e,t,i,a){const s=performance.now(),r=this.lat,o=this.lon;if(this.anchor)for(let u=0;u<2;u++){this.apply();const h=this.pick(e,t);if(!h){this.anchor=null;break}const d=Ti(h);let f=this.anchor.lon-d.lon;f>180&&(f-=360),f<-180&&(f+=360),this.lat+=this.anchor.lat-d.lat,this.lon+=f,this.clamp()}if(!this.anchor){const u=2*this.range*Math.tan(this.camera.fov*Ri/2)/this.el.clientHeight,h=Math.cos(this.heading),d=Math.sin(this.heading),f=(a*h+i*d)*u,v=(-i*h+a*d)*u;this.lat+=f/we/Ri,this.lon+=v/(we*Math.max(.05,Math.cos(this.lat*Ri)))/Ri}const l=Math.max(1,s-this.lastMoveT)/1e3;this.lastMoveT=s;let c=this.lon-o;c>180&&(c-=360),c<-180&&(c+=360),this.vel.lat=.6*this.vel.lat+.4*((this.lat-r)/l),this.vel.lon=.6*this.vel.lon+.4*(c/l)}onUp=e=>{const t=this.pointers.get(e.pointerId);if(!t)return;this.pointers.delete(e.pointerId);const i=Math.hypot(e.clientX-t.startX,e.clientY-t.startY),a=performance.now()-t.t0;if(this.pointers.size===0&&i<8&&a<450&&t.button===0&&!this.pinch&&(this.vel.lat=this.vel.lon=0,this.onTap(e.clientX,e.clientY)),performance.now()-this.lastMoveT>80&&(this.vel.lat=this.vel.lon=0),this.pointers.size<2&&(this.pinch=null),this.pointers.size===0)this.anchor=null;else{const s=[...this.pointers.values()][0],r=this.pick(s.x,s.y);this.anchor=r?Ti(r):null}};onWheel=e=>{e.preventDefault(),this.fly=null;const t=e.deltaMode===1?e.deltaY*33:e.deltaY;this.zoomAt(e.clientX,e.clientY,Math.exp(t*.0015))};held=new Set;onKey=e=>{if(e.target?.tagName==="INPUT")return;if(vl[e.code]){this.held.add(e.code),e.preventDefault();return}const t=.12;switch(e.key){case"q":this.heading+=t;break;case"e":this.heading-=t;break;case"r":this.pitch+=t;break;case"f":this.pitch-=t;break;case"n":this.heading=0,this.pitch=0;break;case"+":case"=":this.range*=.7;break;case"-":this.range/=.7;break}};zoomAt(e,t,i){const a=this.pick(e,t);if(this.range*=i,this.clamp(),!a)return;this.apply();const s=this.pick(e,t);if(!s)return;const r=Ti(a),o=Ti(s);let l=r.lon-o.lon;l>180&&(l-=360),l<-180&&(l+=360),this.lat+=r.lat-o.lat,this.lon+=l,this.clamp()}midpoint(){const[e,t]=[...this.pointers.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2}}pinchState(){if(this.pointers.size!==2)return null;const[e,t]=[...this.pointers.values()];return{dist:Math.max(1,Math.hypot(e.x-t.x,e.y-t.y)),angle:Math.atan2(t.y-e.y,t.x-e.x),midY:(e.y+t.y)/2}}}function Ry(n,e){const t=jt(n.lat,n.lon,1),i=jt(e.lat,e.lon,1);return Math.acos(Math.max(-1,Math.min(1,t.dot(i))))}const ky="drchaos",Qa="kv",lo=["drchaos.impacts.v2","drchaos.pop.v1","drchaos.flood.v1","drchaos.plague.v1","drchaos.dust.v1","drchaos.clock.v1"],$d="dr-chaos-world",Ji=new Map,pa=new Set;let ma=null,ir=0;const Ph=n=>new Promise((e,t)=>{n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});function Cy(){return new Promise((n,e)=>{const t=indexedDB.open(ky,1);t.onupgradeneeded=()=>t.result.createObjectStore(Qa),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error),t.onblocked=()=>e(new Error("blocked"))})}async function Py(){try{ma=await Promise.race([Cy(),new Promise((i,a)=>setTimeout(()=>a(new Error("timeout")),3e3))]);const n=ma.transaction(Qa,"readonly"),e=await Ph(n.objectStore(Qa).getAllKeys()),t=await Ph(n.objectStore(Qa).getAll());e.forEach((i,a)=>Ji.set(String(i),String(t[a])));for(const i of lo){let a=null;try{a=localStorage.getItem(i)}catch{}if(a!==null){Ji.has(i)||(Ji.set(i,a),pa.add(i));try{localStorage.removeItem(i)}catch{}}}pa.size&&await ys()}catch{ma=null;for(const n of lo)try{const e=localStorage.getItem(n);e!==null&&Ji.set(n,e)}catch{}}}function sa(n){return Ji.get(n)??null}function Nn(n,e){if(Ji.get(n)!==e){if(Ji.set(n,e),!ma){try{localStorage.setItem(n,e)}catch{}return}pa.add(n),ir||(ir=window.setTimeout(()=>{ys()},400))}}function Zd(n){if(Ji.delete(n),!ma){try{localStorage.removeItem(n)}catch{}return}pa.add(n),ir||(ir=window.setTimeout(()=>{ys()},400))}async function ys(){if(ir=0,!ma||!pa.size)return;const n=ma.transaction(Qa,"readwrite"),e=n.objectStore(Qa);for(const t of pa){const i=Ji.get(t);i===void 0?e.delete(t):e.put(i,t)}pa.clear(),await new Promise(t=>{n.oncomplete=()=>t(),n.onerror=()=>t(),n.onabort=()=>t()})}function Ly(){const n={};for(const e of lo){const t=Ji.get(e);t!==void 0&&(n[e]=t)}return JSON.stringify({format:$d,version:1,savedAt:new Date().toISOString(),data:n})}async function Dy(n){const e=JSON.parse(n);if(e?.format!==$d||!e.data||typeof e.data!="object")throw new Error("not a world file");const t=e.data["drchaos.impacts.v2"];if(typeof t!="string"||!Array.isArray(JSON.parse(t)))throw new Error("no impacts");for(const i of lo){const a=e.data[i];typeof a=="string"?Nn(i,a):Zd(i)}await ys()}const kc=32,Iy=Un*kc,xl="drchaos.impacts.v2";class co{impacts=[];version=0;texture;data;nextId=1;v=new P;cellData=new Float32Array(Xi*Dn*2);listData=new Float32Array(la*Math.ceil(Xi*Dn*Xa/la)*2);cellTex=new Li(this.cellData,Xi,Dn,Zs,Ci);listTex=new Li(this.listData,la,Math.ceil(Xi*Dn*Xa/la),Zs,Ci);constructor(){this.data=new Float32Array(Un*$r*kc*4),this.texture=new Li(this.data,Un*$r,kc,ei,Ci),this.texture.minFilter=this.texture.magFilter=ri,this.texture.needsUpdate=!0;for(const e of[this.cellTex,this.listTex])e.minFilter=e.magFilter=ri,e.needsUpdate=!0}touch(){this.save()}add(e){this.impacts.length>=Iy&&this.impacts.shift();const t={...e,id:this.nextId++};return this.impacts.push(t),this.rebuild(),t}truncate(e){this.impacts=this.impacts.slice(0,e),this.rebuild(),this.save()}clear(){this.impacts=[],this.rebuild(),Zd(xl)}refresh(){this.rebuild()}rebuild(){this.data.fill(0),this.impacts.forEach((e,t)=>this.write(t,e)),this.texture.needsUpdate=!0,this.buildGrid(),this.version++}write(e,t){const i=Math.floor(e/Un),a=e%Un,s=(i*Un+a)*$r*4,r=this.data;r.set([t.dir[0],t.dir[1],t.dir[2],t.craterR],s);const o=t.kind!=="quake";r.set([t.blastR,o?t.thermalR:0,o?t.lightR:0,t.t0],s+4);const l=t.kind==="boil"?2:t.kind==="quake"?5+(t.water?.5:0):t.kind==="volcano"?6:t.kind==="emp"?7:t.kind==="flare"?8:t.kind==="goo"?9:(t.kind==="ice"?3:0)+(t.water?1:0);r.set([t.seed,l,t.fireLife,t.burstAltKm],s+8),r.set([t.tReal0,t.tsuK,t.tsuCap,t.tsuReach],s+12);const c=t.kind==="quake"||t.kind==="volcano";r.set([t.iceR??0,t.iceLife??0,c?t.bearing??0:t.power??0,c?t.lengthKm??0:t.power??0],s+16)}static reach(e){return e.kind==="boil"?e.lightR+1:e.kind==="flare"||e.kind==="goo"?Math.PI*we+1:e.kind==="emp"?e.lightR*1.2+1:e.kind==="quake"?Math.max(e.lightR,(e.lengthKm??0)*.6,e.tsuReach)+50:e.kind==="volcano"?Math.max(Math.max(e.lightR,e.thermalR)*1.6+1,(e.lengthKm??0)*1.1,e.craterR*9.5):Math.max(Math.max(e.lightR,e.thermalR)*1.6+1,e.tsuReach,(e.iceR??0)*1.5,e.craterR*9.5)}buildGrid(){const e=this.cellData,t=this.listData,i=360/Xi,a=Array.from({length:Xi*Dn},()=>[]),s=i*.75*111.2,r=this.v;this.impacts.forEach((c,u)=>{const h=co.reach(c)+s,d=h/111.2,f=h>=Math.PI*we?-2:Math.cos(h/we),v=c.lat,g=Math.max(0,Math.floor((90-v-d)/i)),m=Math.min(Dn-1,Math.floor((90-v+d)/i));for(let p=g;p<=m;p++){const _=90-(p+.5)*i;for(let M=0;M<Xi;M++){const x=-180+(M+.5)*i,C=_*Math.PI/180,w=x*Math.PI/180;r.set(Math.cos(C)*Math.cos(w),Math.sin(C),-Math.cos(C)*Math.sin(w)),r.x*c.dir[0]+r.y*c.dir[1]+r.z*c.dir[2]>f&&a[p*Xi+M].push(u)}}});const o=c=>this.impacts[c].blastR+this.impacts[c].craterR*4+c*.001;let l=0;for(let c=0;c<a.length;c++){const u=a[c];u.length>Xa&&(u.sort((h,d)=>o(d)-o(h)),u.length=Xa),e[c*2]=l,e[c*2+1]=u.length;for(const h of u)t[l*2]=h,t[l*2+1]=co.reach(this.impacts[h]),l++}this.cellTex.needsUpdate=!0,this.listTex.needsUpdate=!0}save(){try{Nn(xl,JSON.stringify(this.impacts))}catch{}}load(){try{const e=sa(xl);if(!e)return!1;const t=JSON.parse(e);return this.impacts=t.map(i=>({...i,t0:-1e6,tReal0:-1e6})),this.nextId=t.reduce((i,a)=>Math.max(i,a.id),0)+1,this.rebuild(),this.impacts.length>0}catch{return!1}}}const Uy={JP:{en:"Japan",fi:"Japani"},IN:{en:"India",fi:"Intia"},CN:{en:"China",fi:"Kiina"},BD:{en:"Bangladesh",fi:"Bangladesh"},BR:{en:"Brazil",fi:"Brasilia"},EG:{en:"Egypt",fi:"Egypti"},MX:{en:"Mexico",fi:"Meksiko"},US:{en:"the United States",fi:"Yhdysvallat"},PK:{en:"Pakistan",fi:"Pakistan"},CD:{en:"DR Congo",fi:"Kongon demokraattinen tasavalta"},NG:{en:"Nigeria",fi:"Nigeria"},TR:{en:"Turkey",fi:"Turkki"},AR:{en:"Argentina",fi:"Argentiina"},PH:{en:"the Philippines",fi:"Filippiinit"},RU:{en:"Russia",fi:"Venäjä"},CO:{en:"Colombia",fi:"Kolumbia"},FR:{en:"France",fi:"Ranska"},ID:{en:"Indonesia",fi:"Indonesia"},PE:{en:"Peru",fi:"Peru"},TH:{en:"Thailand",fi:"Thaimaa"},KR:{en:"South Korea",fi:"Etelä-Korea"},GB:{en:"the United Kingdom",fi:"Britannia"},IR:{en:"Iran",fi:"Iran"},VN:{en:"Vietnam",fi:"Vietnam"},AO:{en:"Angola",fi:"Angola"},MY:{en:"Malaysia",fi:"Malesia"},HK:{en:"Hong Kong",fi:"Hongkong"},SA:{en:"Saudi Arabia",fi:"Saudi-Arabia"},IQ:{en:"Iraq",fi:"Irak"},TZ:{en:"Tanzania",fi:"Tansania"},TW:{en:"Taiwan",fi:"Taiwan"},CL:{en:"Chile",fi:"Chile"},ES:{en:"Spain",fi:"Espanja"},CA:{en:"Canada",fi:"Kanada"},SD:{en:"Sudan",fi:"Sudan"},ZA:{en:"South Africa",fi:"Etelä-Afrikka"},SG:{en:"Singapore",fi:"Singapore"},MM:{en:"Myanmar",fi:"Myanmar"},CI:{en:"Ivory Coast",fi:"Norsunluurannikko"},AU:{en:"Australia",fi:"Australia"},ET:{en:"Ethiopia",fi:"Etiopia"},KE:{en:"Kenya",fi:"Kenia"},AF:{en:"Afghanistan",fi:"Afganistan"},IT:{en:"Italy",fi:"Italia"},IL:{en:"Israel",fi:"Israel"},MA:{en:"Morocco",fi:"Marokko"},UG:{en:"Uganda",fi:"Uganda"},DE:{en:"Germany",fi:"Saksa"},MG:{en:"Madagascar",fi:"Madagaskar"},AE:{en:"the UAE",fi:"Arabiemiirikunnat"},SN:{en:"Senegal",fi:"Senegal"},GR:{en:"Greece",fi:"Kreikka"},KP:{en:"North Korea",fi:"Pohjois-Korea"},KW:{en:"Kuwait",fi:"Kuwait"},UA:{en:"Ukraine",fi:"Ukraina"},PT:{en:"Portugal",fi:"Portugali"},ZM:{en:"Zambia",fi:"Sambia"},DZ:{en:"Algeria",fi:"Algeria"},VE:{en:"Venezuela",fi:"Venezuela"},GH:{en:"Ghana",fi:"Ghana"},UZ:{en:"Uzbekistan",fi:"Uzbekistan"},NL:{en:"the Netherlands",fi:"Alankomaat"},QA:{en:"Qatar",fi:"Qatar"},LK:{en:"Sri Lanka",fi:"Sri Lanka"},CU:{en:"Cuba",fi:"Kuuba"},BE:{en:"Belgium",fi:"Belgia"},KZ:{en:"Kazakhstan",fi:"Kazakstan"},ZW:{en:"Zimbabwe",fi:"Zimbabwe"},AT:{en:"Austria",fi:"Itävalta"},BY:{en:"Belarus",fi:"Valko-Venäjä"},EC:{en:"Ecuador",fi:"Ecuador"},PL:{en:"Poland",fi:"Puola"},HU:{en:"Hungary",fi:"Unkari"},RO:{en:"Romania",fi:"Romania"},UY:{en:"Uruguay",fi:"Uruguay"},SE:{en:"Sweden",fi:"Ruotsi"},NZ:{en:"New Zealand",fi:"Uusi-Seelanti"},MN:{en:"Mongolia",fi:"Mongolia"},NP:{en:"Nepal",fi:"Nepal"},DK:{en:"Denmark",fi:"Tanska"},FI:{en:"Finland",fi:"Suomi"},IE:{en:"Ireland",fi:"Irlanti"},NO:{en:"Norway",fi:"Norja"},IS:{en:"Iceland",fi:"Islanti"},CH:{en:"Switzerland",fi:"Sveitsi"},CZ:{en:"Czechia",fi:"Tšekki"},EE:{en:"Estonia",fi:"Viro"},LV:{en:"Latvia",fi:"Latvia"},LT:{en:"Lithuania",fi:"Liettua"},GT:{en:"Guatemala",fi:"Guatemala"},DO:{en:"the Dominican Republic",fi:"Dominikaaninen tasavalta"},HT:{en:"Haiti",fi:"Haiti"},PR:{en:"Puerto Rico",fi:"Puerto Rico"},PA:{en:"Panama",fi:"Panama"},CR:{en:"Costa Rica",fi:"Costa Rica"},BO:{en:"Bolivia",fi:"Bolivia"},PY:{en:"Paraguay",fi:"Paraguay"},RS:{en:"Serbia",fi:"Serbia"},BG:{en:"Bulgaria",fi:"Bulgaria"},HR:{en:"Croatia",fi:"Kroatia"},SK:{en:"Slovakia",fi:"Slovakia"},SY:{en:"Syria",fi:"Syyria"},LB:{en:"Lebanon",fi:"Libanon"},JO:{en:"Jordan",fi:"Jordania"},YE:{en:"Yemen",fi:"Jemen"},OM:{en:"Oman",fi:"Oman"},AZ:{en:"Azerbaijan",fi:"Azerbaidžan"},GE:{en:"Georgia",fi:"Georgia"},AM:{en:"Armenia",fi:"Armenia"},KG:{en:"Kyrgyzstan",fi:"Kirgisia"},TJ:{en:"Tajikistan",fi:"Tadžikistan"},TM:{en:"Turkmenistan",fi:"Turkmenistan"},KH:{en:"Cambodia",fi:"Kambodža"},LA:{en:"Laos",fi:"Laos"},CM:{en:"Cameroon",fi:"Kamerun"},ML:{en:"Mali",fi:"Mali"},BF:{en:"Burkina Faso",fi:"Burkina Faso"},NE:{en:"Niger",fi:"Niger"},GN:{en:"Guinea",fi:"Guinea"},SO:{en:"Somalia",fi:"Somalia"},RW:{en:"Rwanda",fi:"Ruanda"},MZ:{en:"Mozambique",fi:"Mosambik"},TN:{en:"Tunisia",fi:"Tunisia"},LY:{en:"Libya",fi:"Libya"},PG:{en:"Papua New Guinea",fi:"Papua-Uusi-Guinea"}},Ny=[["Tokyo","Tokio",35.69,139.69,37.4,"JP"],["Delhi","",28.61,77.21,32.9,"IN"],["Shanghai","",31.23,121.47,29.2,"CN"],["Dhaka","",23.81,90.41,23.2,"BD"],["São Paulo","",-23.55,-46.63,22.6,"BR"],["Cairo","Kairo",30.04,31.24,22.2,"EG"],["Mexico City","",19.43,-99.13,22.3,"MX"],["Beijing","Peking",39.9,116.4,21.8,"CN"],["Mumbai","",19.08,72.88,21.3,"IN"],["Osaka","",34.69,135.5,19,"JP"],["New York","",40.71,-74.01,18.9,"US"],["Chongqing","",29.56,106.55,17.3,"CN"],["Karachi","",24.86,67.01,17.2,"PK"],["Kinshasa","",-4.44,15.27,16.3,"CD"],["Lagos","",6.52,3.38,15.9,"NG"],["Istanbul","",41.01,28.98,15.8,"TR"],["Buenos Aires","",-34.6,-58.38,15.5,"AR"],["Kolkata","Kalkutta",22.57,88.36,15.3,"IN"],["Manila","",14.6,120.98,14.7,"PH"],["Guangzhou","",23.13,113.26,14.3,"CN"],["Tianjin","",39.34,117.36,14,"CN"],["Lahore","",31.55,74.34,13.9,"PK"],["Rio de Janeiro","",-22.91,-43.17,13.7,"BR"],["Bangalore","",12.97,77.59,13.6,"IN"],["Shenzhen","",22.54,114.06,13.1,"CN"],["Moscow","Moskova",55.76,37.62,12.7,"RU"],["Los Angeles","",34.05,-118.24,12.5,"US"],["Chennai","",13.08,80.27,11.8,"IN"],["Bogotá","",4.71,-74.07,11.5,"CO"],["Paris","Pariisi",48.86,2.35,11.2,"FR"],["Jakarta","",-6.21,106.85,11.2,"ID"],["Lima","",-12.05,-77.04,11.2,"PE"],["Bangkok","",13.76,100.5,11.1,"TH"],["Hyderabad","",17.39,78.49,10.9,"IN"],["Seoul","Soul",37.57,126.98,10,"KR"],["London","Lontoo",51.51,-.13,9.6,"GB"],["Nagoya","",35.18,136.91,9.5,"JP"],["Chengdu","",30.57,104.07,9.5,"CN"],["Tehran","Teheran",35.69,51.39,9.5,"IR"],["Nanjing","",32.06,118.8,9.4,"CN"],["Ho Chi Minh City","Ho Chi Minhin kaupunki",10.82,106.63,9.3,"VN"],["Luanda","",-8.84,13.23,9,"AO"],["Chicago","",41.88,-87.63,8.9,"US"],["Wuhan","",30.59,114.31,8.6,"CN"],["Xi'an","",34.34,108.94,8.6,"CN"],["Ahmedabad","",23.02,72.57,8.6,"IN"],["Kuala Lumpur","",3.14,101.69,8.6,"MY"],["Hangzhou","",30.27,120.16,8.2,"CN"],["Surat","",21.17,72.83,7.8,"IN"],["Hong Kong","Hongkong",22.32,114.17,7.6,"HK"],["Riyadh","Riad",24.71,46.68,7.5,"SA"],["Baghdad","Bagdad",33.31,44.36,7.5,"IQ"],["Dar es Salaam","",-6.79,39.21,7.4,"TZ"],["Suzhou","",31.3,120.59,7.4,"CN"],["Pune","",18.52,73.86,7.2,"IN"],["Taipei","",25.03,121.57,7,"TW"],["Santiago","",-33.45,-70.67,6.9,"CL"],["Madrid","",40.42,-3.7,6.7,"ES"],["Houston","",29.76,-95.37,6.7,"US"],["Harbin","",45.8,126.53,6.6,"CN"],["Dallas","",32.78,-96.8,6.6,"US"],["Toronto","",43.65,-79.38,6.3,"CA"],["Miami","",25.76,-80.19,6.2,"US"],["Belo Horizonte","",-19.92,-43.94,6.2,"BR"],["Khartoum","Khartum",15.5,32.56,6.2,"SD"],["Qingdao","",36.07,120.38,6.2,"CN"],["Philadelphia","",39.95,-75.17,6.1,"US"],["Johannesburg","",-26.2,28.05,6.1,"ZA"],["Atlanta","",33.75,-84.39,6,"US"],["Singapore","",1.35,103.82,5.9,"SG"],["Barcelona","",41.39,2.17,5.6,"ES"],["Dalian","",38.91,121.6,5.6,"CN"],["Fukuoka","",33.59,130.4,5.5,"JP"],["Saint Petersburg","Pietari",59.93,30.36,5.5,"RU"],["Yangon","",16.84,96.17,5.5,"MM"],["Alexandria","Aleksandria",31.2,29.92,5.5,"EG"],["Abidjan","",5.36,-4.01,5.5,"CI"],["Washington","",38.91,-77.04,5.4,"US"],["Jinan","",36.65,117.12,5.3,"CN"],["Guadalajara","",20.66,-103.35,5.3,"MX"],["Ankara","",39.93,32.86,5.3,"TR"],["Chittagong","",22.36,91.78,5.3,"BD"],["Sydney","",-33.87,151.21,5.3,"AU"],["Addis Ababa","Addis Abeba",9.03,38.74,5.2,"ET"],["Melbourne","",-37.81,144.96,5.1,"AU"],["Monterrey","",25.69,-100.32,5.1,"MX"],["Nairobi","",-1.29,36.82,5.1,"KE"],["Hanoi","",21.03,105.85,5,"VN"],["Boston","",42.36,-71.06,4.9,"US"],["Brasília","",-15.79,-47.88,4.8,"BR"],["Cape Town","Kapkaupunki",-33.92,18.42,4.8,"ZA"],["Phoenix","",33.45,-112.07,4.8,"US"],["Jeddah","Jidda",21.49,39.19,4.7,"SA"],["San Francisco","",37.77,-122.42,4.7,"US"],["Kabul","",34.56,69.21,4.6,"AF"],["Rome","Rooma",41.9,12.5,4.3,"IT"],["Montreal","Montréal",45.5,-73.57,4.3,"CA"],["Tel Aviv","",32.09,34.78,4.2,"IL"],["Seattle","",47.61,-122.33,4,"US"],["Casablanca","",33.57,-7.59,3.8,"MA"],["Kampala","",.35,32.58,3.7,"UG"],["Berlin","Berliini",52.52,13.4,3.6,"DE"],["Antananarivo","",-18.88,47.51,3.6,"MG"],["Dubai","",25.2,55.27,3.5,"AE"],["Dakar","",14.72,-17.47,3.3,"SN"],["Athens","Ateena",37.98,23.73,3.2,"GR"],["Milan","Milano",45.46,9.19,3.1,"IT"],["Naples","Napoli",40.85,14.27,3.1,"IT"],["Pyongyang","Pjongjang",39.04,125.76,3.1,"KP"],["Kuwait City","Kuwait",29.38,47.99,3.1,"KW"],["Kyiv","Kiova",50.45,30.52,3,"UA"],["Lisbon","Lissabon",38.72,-9.14,3,"PT"],["Denver","",39.74,-104.99,3,"US"],["Lusaka","",-15.39,28.32,3,"ZM"],["Algiers","Alger",36.75,3.06,2.9,"DZ"],["Caracas","",10.48,-66.9,2.9,"VE"],["Manchester","",53.48,-2.24,2.8,"GB"],["Accra","",5.6,-.19,2.6,"GH"],["Tashkent","Taškent",41.3,69.24,2.6,"UZ"],["Munich","München",48.14,11.58,2.6,"DE"],["Vancouver","",49.28,-123.12,2.6,"CA"],["Brisbane","",-27.47,153.03,2.6,"AU"],["Amsterdam","",52.37,4.9,2.5,"NL"],["Doha","",25.29,51.53,2.4,"QA"],["Las Vegas","",36.17,-115.14,2.3,"US"],["Colombo","",6.93,79.86,2.3,"LK"],["Lyon","",45.76,4.84,2.3,"FR"],["Frankfurt","",50.11,8.68,2.3,"DE"],["Havana","Havanna",23.11,-82.37,2.1,"CU"],["Brussels","Bryssel",50.85,4.35,2.1,"BE"],["Almaty","",43.24,76.89,2.1,"KZ"],["Perth","",-31.95,115.86,2.1,"AU"],["Harare","",-17.83,31.05,2.1,"ZW"],["Vienna","Wien",48.21,16.37,2,"AT"],["Minsk","",53.9,27.57,2,"BY"],["Quito","",-.18,-78.47,2,"EC"],["Marseille","",43.3,5.37,1.9,"FR"],["Hamburg","Hampuri",53.55,9.99,1.9,"DE"],["Warsaw","Varsova",52.23,21.01,1.8,"PL"],["Budapest","",47.5,19.04,1.8,"HU"],["Bucharest","Bukarest",44.43,26.1,1.8,"RO"],["Montevideo","",-34.9,-56.16,1.8,"UY"],["Stockholm","Tukholma",59.33,18.07,1.7,"SE"],["Auckland","",-36.85,174.76,1.7,"NZ"],["Ulaanbaatar","",47.89,106.91,1.6,"MN"],["Novosibirsk","",55.01,82.93,1.6,"RU"],["Kathmandu","",27.72,85.32,1.5,"NP"],["Copenhagen","Kööpenhamina",55.68,12.57,1.4,"DK"],["Zürich","",47.37,8.54,1.4,"CH"],["Helsinki","",60.17,24.94,1.3,"FI"],["Dublin","",53.35,-6.26,1.3,"IE"],["Prague","Praha",50.08,14.44,1.3,"CZ"],["Oslo","",59.91,10.75,1.1,"NO"],["Gothenburg","Göteborg",57.71,11.97,1,"SE"],["Glasgow","",55.86,-4.25,1,"GB"],["Honolulu","",21.31,-157.86,1,"US"],["Riga","Riika",56.95,24.11,.6,"LV"],["Vladivostok","",43.12,131.89,.6,"RU"],["Vilnius","Vilna",54.69,25.28,.55,"LT"],["Edinburgh","",55.95,-3.19,.55,"GB"],["Tallinn","Tallinna",59.44,24.75,.45,"EE"],["Tampere","",61.5,23.76,.42,"FI"],["Anchorage","",61.22,-149.9,.4,"US"],["Turku","",60.45,22.27,.33,"FI"],["Bergen","",60.39,5.32,.29,"NO"],["Reykjavik","Reykjavík",64.15,-21.94,.24,"IS"],["Oulu","",65.01,25.47,.21,"FI"],["Jyväskylä","",62.24,25.75,.15,"FI"],["Kuopio","",62.89,27.68,.12,"FI"],["Rovaniemi","",66.5,25.73,.065,"FI"],["San Diego","",32.72,-117.16,3.3,"US"],["Minneapolis","",44.98,-93.27,3.7,"US"],["Detroit","",42.33,-83.05,4.3,"US"],["Tampa","",27.95,-82.46,3.2,"US"],["St. Louis","",38.63,-90.2,2.8,"US"],["Baltimore","",39.29,-76.61,2.8,"US"],["Portland","",45.52,-122.68,2.5,"US"],["San Antonio","",29.42,-98.49,2.6,"US"],["Orlando","",28.54,-81.38,2.7,"US"],["Austin","",30.27,-97.74,2.4,"US"],["New Orleans","",29.95,-90.07,1.3,"US"],["Salt Lake City","",40.76,-111.89,1.3,"US"],["Kansas City","",39.1,-94.58,2.2,"US"],["Nashville","",36.16,-86.78,2,"US"],["Calgary","",51.05,-114.07,1.6,"CA"],["Ottawa","",45.42,-75.7,1.5,"CA"],["Edmonton","",53.55,-113.49,1.5,"CA"],["Winnipeg","",49.9,-97.14,.85,"CA"],["Puebla","",19.04,-98.2,3.2,"MX"],["Tijuana","",32.51,-117.04,2.2,"MX"],["León","",21.12,-101.68,1.9,"MX"],["Mérida","",20.97,-89.62,1.3,"MX"],["Cancún","",21.16,-86.85,.9,"MX"],["Guatemala City","Guatemala",14.63,-90.51,3,"GT"],["Santo Domingo","",18.49,-69.93,3.5,"DO"],["Port-au-Prince","",18.59,-72.31,2.8,"HT"],["San Juan","",18.47,-66.11,2,"PR"],["Panama City","Panamá",8.98,-79.52,2,"PA"],["San José","",9.93,-84.08,1.4,"CR"],["Medellín","",6.24,-75.58,4,"CO"],["Cali","",3.45,-76.53,2.8,"CO"],["Barranquilla","",10.96,-74.8,2.3,"CO"],["Guayaquil","",-2.17,-79.92,3.1,"EC"],["La Paz","",-16.5,-68.15,1.9,"BO"],["Santa Cruz","",-17.78,-63.18,1.8,"BO"],["Asunción","",-25.26,-57.58,2.4,"PY"],["Córdoba","",-31.42,-64.18,1.6,"AR"],["Rosario","",-32.95,-60.65,1.4,"AR"],["Recife","",-8.05,-34.88,4.1,"BR"],["Salvador","",-12.97,-38.5,3.9,"BR"],["Fortaleza","",-3.73,-38.53,4.1,"BR"],["Porto Alegre","",-30.03,-51.23,4.3,"BR"],["Curitiba","",-25.43,-49.27,3.7,"BR"],["Manaus","",-3.12,-60.02,2.3,"BR"],["Belém","",-1.46,-48.5,2.5,"BR"],["Valparaíso","",-33.05,-71.62,1,"CL"],["Maracaibo","",10.65,-71.64,2.3,"VE"],["Arequipa","",-16.41,-71.54,1.1,"PE"],["Birmingham","",52.49,-1.89,2.9,"GB"],["Rotterdam","",51.92,4.48,1,"NL"],["Cologne","Köln",50.94,6.96,2.1,"DE"],["Stuttgart","",48.78,9.18,2.8,"DE"],["Düsseldorf","",51.23,6.78,1.5,"DE"],["Turin","Torino",45.07,7.69,1.7,"IT"],["Seville","Sevilla",37.39,-5.98,1.5,"ES"],["Valencia","",39.47,-.38,1.6,"ES"],["Porto","",41.15,-8.61,1.7,"PT"],["Toulouse","",43.6,1.44,1.4,"FR"],["Kraków","Krakova",50.06,19.94,1.4,"PL"],["Belgrade","Belgrad",44.79,20.45,1.7,"RS"],["Sofia","",42.7,23.32,1.5,"BG"],["Zagreb","",45.81,15.98,1.1,"HR"],["Bratislava","",48.15,17.11,.7,"SK"],["Kharkiv","Harkova",49.99,36.23,1.4,"UA"],["Odesa","Odessa",46.48,30.72,1,"UA"],["Kazan","",55.8,49.11,1.3,"RU"],["Yekaterinburg","Jekaterinburg",56.84,60.61,1.5,"RU"],["Nizhny Novgorod","Nižni Novgorod",56.33,44,1.2,"RU"],["Murmansk","",68.97,33.07,.27,"RU"],["Thessaloniki","",40.64,22.94,1,"GR"],["Izmir","",38.42,27.14,4.4,"TR"],["Bursa","",40.19,29.06,2,"TR"],["Antalya","",36.9,30.7,1.3,"TR"],["Damascus","Damaskos",33.51,36.29,2.6,"SY"],["Aleppo","",36.2,37.16,2.1,"SY"],["Beirut","",33.89,35.5,2.4,"LB"],["Amman","",31.95,35.93,4,"JO"],["Jerusalem","",31.77,35.21,1.2,"IL"],["Sanaa","Sana",15.37,44.19,3,"YE"],["Muscat","Masqat",23.59,58.41,1.6,"OM"],["Mecca","Mekka",21.39,39.86,2,"SA"],["Basra","",30.51,47.81,1.4,"IQ"],["Mashhad","Mašhad",36.3,59.6,3.3,"IR"],["Isfahan","",32.65,51.67,2.2,"IR"],["Tabriz","",38.08,46.29,1.6,"IR"],["Baku","",40.41,49.87,2.3,"AZ"],["Tbilisi","",41.72,44.79,1.2,"GE"],["Yerevan","Jerevan",40.18,44.51,1.1,"AM"],["Bishkek","Biškek",42.87,74.59,1.1,"KG"],["Dushanbe","Dušanbe",38.56,68.77,.9,"TJ"],["Ashgabat","Ašgabat",37.95,58.38,1,"TM"],["Jaipur","",26.91,75.79,4.1,"IN"],["Lucknow","",26.85,80.95,3.9,"IN"],["Kanpur","",26.45,80.33,3.2,"IN"],["Nagpur","",21.15,79.09,2.9,"IN"],["Patna","",25.59,85.14,2.5,"IN"],["Kochi","",9.93,76.27,2.4,"IN"],["Varanasi","",25.32,82.97,1.6,"IN"],["Faisalabad","",31.42,73.08,3.6,"PK"],["Rawalpindi","",33.6,73.05,2.3,"PK"],["Islamabad","",33.68,73.05,1.2,"PK"],["Peshawar","",34.01,71.58,2.3,"PK"],["Khulna","",22.85,89.54,1,"BD"],["Xi'an","",34.34,108.94,9,"CN"],["Shenyang","",41.8,123.43,7.9,"CN"],["Zhengzhou","",34.75,113.62,7.6,"CN"],["Changsha","",28.23,112.94,5.6,"CN"],["Kunming","",25.04,102.71,5,"CN"],["Xiamen","",24.48,118.09,4,"CN"],["Fuzhou","",26.07,119.3,4,"CN"],["Ürümqi","",43.83,87.62,3.5,"CN"],["Lhasa","",29.65,91.17,.6,"CN"],["Hefei","",31.82,117.23,5.1,"CN"],["Nanning","",22.82,108.32,4,"CN"],["Busan","",35.18,129.08,3.4,"KR"],["Incheon","",37.46,126.71,3,"KR"],["Sapporo","",43.06,141.35,2.7,"JP"],["Hiroshima","",34.39,132.46,1.4,"JP"],["Sendai","",38.27,140.87,1.6,"JP"],["Kaohsiung","",22.63,120.3,2.7,"TW"],["Surabaya","",-7.25,112.75,3,"ID"],["Bandung","",-6.92,107.61,2.6,"ID"],["Medan","",3.6,98.67,2.4,"ID"],["Makassar","",-5.15,119.43,1.6,"ID"],["Denpasar","",-8.65,115.22,.9,"ID"],["Cebu","",10.32,123.89,3,"PH"],["Davao","",7.19,125.46,1.8,"PH"],["Phnom Penh","",11.56,104.92,2.3,"KH"],["Vientiane","",17.98,102.63,.9,"LA"],["Mandalay","",21.96,96.08,1.5,"MM"],["Da Nang","",16.05,108.2,1.2,"VN"],["Chiang Mai","",18.79,98.98,1.2,"TH"],["Kano","",12,8.52,4.3,"NG"],["Ibadan","",7.38,3.95,3.6,"NG"],["Abuja","",9.08,7.4,3.6,"NG"],["Port Harcourt","",4.82,7.03,3.2,"NG"],["Douala","",4.05,9.77,3.9,"CM"],["Yaoundé","",3.85,11.5,4.3,"CM"],["Bamako","",12.64,-8,2.8,"ML"],["Ouagadougou","",12.37,-1.52,3,"BF"],["Niamey","",13.51,2.11,1.4,"NE"],["Conakry","",9.64,-13.58,2,"GN"],["Mogadishu","",2.05,45.32,2.6,"SO"],["Kigali","",-1.95,30.06,1.2,"RW"],["Maputo","",-25.97,32.57,1.8,"MZ"],["Durban","",-29.86,31.02,3.2,"ZA"],["Pretoria","",-25.75,28.19,2.8,"ZA"],["Tunis","",36.81,10.18,2.4,"TN"],["Tripoli","",32.89,13.19,1.2,"LY"],["Rabat","",34.02,-6.84,1.9,"MA"],["Marrakesh","Marrakech",31.63,-8.01,1,"MA"],["Mombasa","",-4.04,39.67,1.3,"KE"],["Lubumbashi","",-11.66,27.48,2.6,"CD"],["Kumasi","",6.69,-1.62,3.6,"GH"],["Adelaide","",-34.93,138.6,1.4,"AU"],["Wellington","",-41.29,174.78,.4,"NZ"],["Christchurch","",-43.53,172.64,.4,"NZ"],["Port Moresby","",-9.44,147.18,.4,"PG"]],Lh={Paris:{en:"the Eiffel Tower",fi:"Eiffel-torni"},"New York":{en:"the Statue of Liberty",fi:"Vapaudenpatsas"},London:{en:"Big Ben",fi:"Big Ben"},Rome:{en:"the Colosseum",fi:"Colosseum"},Moscow:{en:"the Kremlin",fi:"Kreml"},Beijing:{en:"the Forbidden City",fi:"Kielletty kaupunki"},Cairo:{en:"the Pyramids of Giza",fi:"Gizan pyramidit"},Sydney:{en:"the Opera House",fi:"Sydneyn oopperatalo"},"Rio de Janeiro":{en:"Christ the Redeemer",fi:"Kristus-patsas"},Tokyo:{en:"Tokyo Tower",fi:"Tokion torni"},Athens:{en:"the Acropolis",fi:"Akropolis"},Barcelona:{en:"the Sagrada Família",fi:"Sagrada Família"},Dubai:{en:"the Burj Khalifa",fi:"Burj Khalifa"},Berlin:{en:"the Brandenburg Gate",fi:"Brandenburgin portti"},Istanbul:{en:"the Hagia Sophia",fi:"Hagia Sofia"},Washington:{en:"the White House",fi:"Valkoinen talo"},"San Francisco":{en:"the Golden Gate Bridge",fi:"Golden Gate -silta"},Seattle:{en:"the Space Needle",fi:"Space Needle"},Toronto:{en:"the CN Tower",fi:"CN Tower"},"Las Vegas":{en:"the Strip",fi:"Las Vegasin Strip"},Singapore:{en:"Marina Bay Sands",fi:"Marina Bay Sands"},"Kuala Lumpur":{en:"the Petronas Towers",fi:"Petronas-tornit"},Mumbai:{en:"the Gateway of India",fi:"Intian portti"},Delhi:{en:"the Red Fort",fi:"Punainen linnake"},Amsterdam:{en:"the canal ring",fi:"kanavarengas"},Copenhagen:{en:"the Little Mermaid",fi:"Pieni merenneito"},Stockholm:{en:"the Vasa Museum",fi:"Vasa-museo"},Oslo:{en:"the Opera House",fi:"Oslon oopperatalo"},Helsinki:{en:"Helsinki Cathedral",fi:"Tuomiokirkko"},Tampere:{en:"the Näsinneula tower",fi:"Näsinneula"},Turku:{en:"Turku Castle",fi:"Turun linna"},Oulu:{en:"the Toripolliisi statue",fi:"Toripolliisi"},Rovaniemi:{en:"Santa Claus Village",fi:"Joulupukin Pajakylä"},Tallinn:{en:"the Old Town",fi:"Tallinnan vanhakaupunki"},Prague:{en:"Charles Bridge",fi:"Kaarlen silta"},Vienna:{en:"Schönbrunn Palace",fi:"Schönbrunnin linna"},Madrid:{en:"the Royal Palace",fi:"Madridin kuninkaanlinna"},Lisbon:{en:"the Belém Tower",fi:"Belémin torni"},"Hong Kong":{en:"Victoria Harbour",fi:"Victorian satama"},Shanghai:{en:"the Bund",fi:"Bund-rantakatu"},Seoul:{en:"Gyeongbokgung Palace",fi:"Gyeongbokgungin palatsi"},"Los Angeles":{en:"the Hollywood sign",fi:"Hollywood-kyltti"},Chicago:{en:"the Bean",fi:'Chicagon "Papu"'},Reykjavik:{en:"Hallgrímskirkja",fi:"Hallgrímskirkja"},Pyongyang:{en:"the Ryugyong Hotel",fi:"Ryugyong-hotelli"}};function Zr(n,e){return n>66?"arctic":n<-55?"southern":n>30&&n<46&&e>-6&&e<36?"med":e>=20&&e<120&&n<30?e>100&&n>0?"pacific":"indian":e>=120||e<-70?e<-70&&e>-100&&n>8?"atlantic":"pacific":"atlantic"}const Ft=2880,fn=1440,mi=360/Ft,es=Math.PI*we/180,Or=mi*es,ca=Math.PI/180,yl=[0,.4,2.8,12,85,480,1600],Dh=6;function uo(n,e){if(e<n.craterR)return 1;let t=0;return e<n.blastR&&(t=Math.max(t,.92-.35*(e/n.blastR)**2)),e<n.thermalR&&(t=Math.max(t,.45*(1-(e/n.thermalR)**2)+.05)),e<n.lightR&&(t=Math.max(t,.04*(1-e/n.lightR))),t}class tu{constructor(e,t){this.codes=e;let i=0,a=0;for(let r=0;r<fn;r++){const o=this.cellArea(r);for(let l=0;l<Ft;l++){const c=e[r*Ft+l];c===Dh?a+=yl[c]*o:i+=yl[c]*o}}const s=i>0?Math.max(.5,(t-a)/i):0;this.dens=Float64Array.from(yl,(r,o)=>o===Dh?r:r*s)}dens;static async load(e,t){const i=await(await fetch(e)).blob(),a=await createImageBitmap(i,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=document.createElement("canvas");s.width=Ft,s.height=fn;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(a,0,0);const o=r.getImageData(0,0,Ft,fn).data,l=new Uint8Array(Ft*fn);for(let c=0;c<l.length;c++)l[c]=Math.min(6,Math.round(o[c*4]/36));return new tu(l,t)}cellArea(e){const t=90-(e+.5)*mi;return Or*Or*Math.cos(t*ca)}peopleIn(e,t){const i=this.codes[e*Ft+t];return i?this.dens[i]*this.cellArea(e):0}densityAt(e,t){const i=Math.min(fn-1,Math.max(0,Math.floor((90-e)/mi))),a=(Math.floor((t+180)/mi)%Ft+Ft)%Ft;return this.dens[this.codes[i*Ft+a]]}blastDeaths(e,t,i=1){const a=e.lightR;if(!(a>0))return 0;const s=e.lat,r=e.lon,o=Math.cos(s*ca),l=t.filter(f=>f.lightR>0&&Ml(s,r,f.lat,f.lon)<a+f.lightR),c=Math.max(1,Math.floor(a/(Or*110))),u=Math.max(0,Math.floor((90-s-a/es)/mi)),h=Math.min(fn-1,Math.ceil((90-s+a/es)/mi));let d=0;for(let f=u;f<=h;f+=c){const v=90-(f+.5*c)*mi,g=Math.max(.001,Math.cos(v*ca)),m=a/(es*g),p=m/mi+c>=Ft/2,_=p?0:Math.ceil(m/mi)+c,M=p?0:Math.floor((r+180)/mi),x=this.cellArea(Math.min(fn-1,f))*c*c;for(let C=p?0:-_;p?C<Ft:C<=_;C+=c){const w=((M+C)%Ft+Ft)%Ft,T=this.codes[Math.min(fn-1,f)*Ft+w];if(!T)continue;const k=-180+(w+.5*c)*mi,S=Ml(s,r,v,k),y=Or*c;if(S>a+y)continue;const A=this.dens[T]*x*i,D=S<e.blastR+y*1.5&&e.blastR<y*3?6:1;let I=0;for(let B=0;B<D;B++)for(let j=0;j<D;j++){const H=D===1?v:v+((B+.5)/D-.5)*mi*c,J=D===1?k:k+((j+.5)/D-.5)*mi*c,G=D===1?S:Ih(s,r,o,H,J);let ie=1;for(const ne of l)ie*=1-uo(ne,D===1?Ml(ne.lat,ne.lon,H,J):Ih(ne.lat,ne.lon,Math.cos(ne.lat*ca),H,J));I+=ie*uo(e,G)}d+=A*(I/(D*D))}}return d}}function Ml(n,e,t,i){const a=n*ca,s=t*ca,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-e)*ca/2)**2;return 2*we*Math.asin(Math.min(1,Math.sqrt(r)))}function Ih(n,e,t,i,a){let s=a-e;return s>180?s-=360:s<-180&&(s+=360),Math.hypot((i-n)*es,s*es*t)}const Qi=81e8,Fy=149e6,Oy=4500,By=169;class zy{cities;ruralAlive;winterPending=0;ruralDensity;ruralInit;localRural=0;grid=null;constructor(){this.cities=Ny.map(([t,i,a,s,r,o])=>{const l=r*1e6;return{name:t,nameFi:i||t,cc:o,lat:a,lon:s,pop0:l,alive:l,radiusKm:Math.sqrt(l/Oy/Math.PI),dir:jt(a,s,1)}});const e=this.cities.reduce((t,i)=>t+i.pop0,0);this.ruralAlive=Qi-e,this.ruralDensity=this.ruralAlive/Fy,this.ruralInit=this.ruralAlive}get alive(){return this.ruralAlive+this.cities.reduce((e,t)=>e+t.alive,0)}get dead(){return Qi-this.alive}applyImpact(e,t=[]){const i=new P(...e.dir),a={total:0,cities:[],rural:0,global:0},s=new P;for(const o of this.cities){if(o.alive<1)continue;const l=Math.acos(Math.max(-1,Math.min(1,i.dot(o.dir))))*we;if(l>e.lightR+o.radiusKm)continue;let c=uo(e,l),u=1;for(let d=1;d<=2;d++){const f=o.radiusKm*d/2.2;for(let v=0;v<6;v++){const g=v/6*Math.PI*2+d;s.set(l+f*Math.cos(g),f*Math.sin(g),0),c+=uo(e,s.length()),u++}}const h=Math.round(o.alive*(c/u));h>0&&(o.alive-=h,a.cities.push({city:o,killed:h}),a.total+=h)}let r;if(this.grid){const o=Math.min(1,this.ruralAlive/Math.max(1,this.ruralInit-this.localRural)),l=this.grid.blastDeaths(e,t,o);r=Math.round(Math.min(this.ruralAlive,Math.max(0,l-a.total)))}else r=this.flatRural(e);return this.localRural+=r,this.ruralAlive-=r,a.rural=r,a.total+=r,a.cities.sort((o,l)=>l.killed-o.killed),a}flatRural(e){const t=r=>Math.PI*r*r,i=t(e.craterR)*1+(t(e.blastR)-t(e.craterR))*.7+Math.max(0,t(e.thermalR)-t(e.blastR))*.25,a=Math.min(1,Math.max(0,(Math.log10(Math.max(e.lightR,1))-2.3)/1.2)),s=(e.water?.03:.85)*(1-a)+.29*a;return Math.min(this.ruralAlive,Math.round(Math.min(i,4*Math.PI*we**2)*s*this.ruralDensity))}queueGlobal(e){this.winterPending+=this.alive*e}tickGlobal(e){if(this.winterPending<1)return 0;const t=Math.min(this.winterPending,Math.max(1,this.winterPending*e*.15));this.winterPending-=t;const i=this.alive;if(i<=0)return this.winterPending=0,0;const a=Math.min(1,t/i);for(const s of this.cities)s.alive*=1-a;return this.ruralAlive*=1-a,t}get winterActive(){return this.winterPending>=1}ruralShare(){return Math.min(1,this.ruralAlive/Math.max(1,this.ruralInit))}serialize(){return{r:this.ruralAlive,c:this.cities.map(e=>Math.round(e.alive)),w:this.winterPending,l:Math.round(this.localRural),k:this.cities.length}}restore(e){this.ruralAlive=e.r,e.c.forEach((i,a)=>{this.cities[a]&&(this.cities[a].alive=i)});const t=e.k??By;if(t<this.cities.length){const i=Qi-this.cities.slice(0,t).reduce((s,r)=>s+r.pop0,0),a=Math.min(1,Math.max(0,e.r/i));for(let s=t;s<this.cities.length;s++){const r=this.cities[s];r.alive=Math.min(r.pop0,e.c[s]??r.pop0*a,r.pop0*a),this.ruralAlive-=r.alive}this.ruralAlive=Math.max(0,this.ruralAlive)}this.winterPending=e.w??0,this.localRural=e.l??0}replay(e,t){this.reset();const i=new Map(this.cities.map(a=>[a.name,a]));e.forEach((a,s)=>{this.applyImpact(a,e.slice(0,s));for(const[o,l]of Object.entries(a.tsunamiHits??{})){const c=i.get(o);c&&(c.alive*=1-l)}a.tsunamiRural&&(this.ruralAlive=Math.max(0,this.ruralAlive-a.tsunamiRural));const r=t[s]??0;if(r>0){const o=r;for(const l of this.cities)l.alive*=1-o;this.ruralAlive*=1-o}}),this.winterPending=0}reset(){for(const e of this.cities)e.alive=e.pop0;this.ruralAlive=Qi-this.cities.reduce((e,t)=>e+t.pop0,0),this.winterPending=0,this.localRural=0}}const Hy=""+new URL("popdensity-CSRwUbLg.png",import.meta.url).href,Jd={"num.million":"{n} million","num.billion":"{n} billion","geo.N":"N","geo.S":"S","geo.E":"E","geo.W":"W","status.sub":"Planetary Disruption Console","status.pop":"World population","status.dead":"Casualties","status.cities":"Cities lost","status.impacts":"Impacts","status.winter":"IMPACT WINTER IN PROGRESS","status.sea":"Sea","status.sick":"Sick","status.sun":"Sunlight","status.temp":"Climate","status.vax":"Vaccine","status.vaxRollout":"Vaccinated","mutate.btn":"Mutate","mutate.title":"The world has a vaccine: mutate the virus into a new variant that escapes it","ticker.tag":"CHAOS NEWS","ticker.breaking":"BREAKING","ticker.fly":"Fly there","tools.search":"Target city…","tools.sun":"Real-time sun / eternal daylight","tools.sound":"Sound on / off","tools.home":"Return to orbit","tools.time":"Time Machine","tools.help":"Briefing","tools.lang":"Suomeksi","tab.asteroids":"Asteroids","tab.ice":"Ice","tab.plagues":"Plagues","tab.oceans":"Boil Oceans","tab.atmo":"Atmosphere","tab.locked":"<b>{name}</b> — still in the lab, Doctor. Asteroids only for now.","detail.tune":"Tune","detail.custom.name":"Custom impactor","detail.custom.blurb":"Hand-crafted for maximum chaos.","detail.threat":"Threat","detail.hint":"Click Earth to launch","detail.hintTouch":"Tap Earth to launch","threat.1":"Nuisance","threat.2":"Local","threat.3":"City","threat.4":"Nation","threat.5":"Extinction","tune.diameter":"Diameter","tune.velocity":"Velocity","tune.angle":"Angle","tune.comp":"Composition","comp.stony":"Stony","comp.iron":"Iron","comp.comet":"Comet","comp.ice":"Ice","stat.energy":"Energy","stat.airburst":"Airburst","stat.airburstAlt":"{alt} km up","stat.crater":"Crater ⌀","stat.collapse":"Collapse","stat.fire":"Firestorm","stat.glass":"Glass","stat.quake":"Quake","stat.winter":"global winter kills ~{pct} %","stat.water":"Meltwater","stat.sea":"Sea level","stat.boiled":"Boiled off","stat.scald":"Steam zone","stat.steam":"steam greenhouse kills ~{pct} %","preset.spark.name":"Spark","preset.spark.blurb":"A pretty fireball. Mostly harmless. Mostly.","preset.window.name":"Window Breaker","preset.window.blurb":"Explodes high up. Every window for 50 km.","preset.forest.name":"Forest Flattener","preset.forest.blurb":"An airburst that flattens 2,000 km² of anything.","preset.iron.name":"Iron Spike","preset.iron.blurb":"Too dense to break up. Leaves a crater.","preset.city.name":"City Killer","preset.city.blurb":"Erases a metropolis. Makes headlines.","preset.region.name":"Region Razer","preset.region.blurb":"Obliterates a small country.","preset.country.name":"Continent Cracker","preset.country.blurb":"Global climate catastrophe included.","preset.dino.name":"Dino Killer","preset.dino.blurb":"Worked last time.","preset.wrecker.name":"Planet Wrecker","preset.wrecker.blurb":"Nothing survives. Not even the bacteria.","preset.glacier.name":"Glacier Drop","preset.glacier.blurb":"A 50 km iceberg from the outer system. A rounding error for the oceans — but a start.","preset.berg.name":"Iceberg Moon","preset.berg.blurb":"Enough meltwater to nudge every coastline on Earth.","preset.europa.name":"Europa Chip","preset.europa.blurb":"Borrowed from Jupiter. Goodbye, coastal cities.","preset.core.name":"Ice Giant Core","preset.core.blurb":"The lowlands of every continent become sea.","preset.deluge.name":"The Deluge","preset.deluge.blurb":"Only the mountains will remain. Bring a boat.","preset.kettle.name":"Kettle","preset.kettle.blurb":"Boils a bay. Fish soup for the whole coast.","preset.cauldron.name":"Cauldron","preset.cauldron.blurb":"A sea the size of a country turns to steam.","preset.seaboil.name":"Sea Boiler","preset.seaboil.blurb":"Boils a whole sea to the bottom. Shipping disrupted.","preset.oceanboil.name":"Ocean Kettle","preset.oceanboil.blurb":"An ocean basin goes up in steam. The air turns to sauna.","preset.planetboil.name":"Planet Boiler","preset.planetboil.blurb":"Boils every ocean dry. The seafloor sees the sun.","cat.rock":"Asteroids","cat.ice":"Ice moons — raise the seas","cat.boil":"Heat lance — boil the oceans","detail.ice":"{vol} of water · sea {sea}","detail.boil":"Boils {vol} · sea {sea}","detail.plague":"Kills {ifr} of the infected · could take {toll}","cat.plague":"Designer plagues — release patient zero","tune.r0":"Contagion R₀","tune.ifr":"Lethality","tune.travel":"Travel","travel.0":"homebody","travel.1":"commuter","travel.2":"frequent flyer","travel.3":"jet set","stat.toll":"Projected toll","preset.sniffles.name":"The Sniffles","preset.sniffles.blurb":"A cold that spreads everywhere. Mostly an insult.","preset.redcough.name":"Red Cough","preset.redcough.blurb":"A nasty flu with a body count. Hospitals fill up.","preset.greyfever.name":"Grey Fever","preset.greyfever.blurb":"One in seven of the infected never get up again.","preset.nightbloom.name":"Night Bloom","preset.nightbloom.blurb":"Spreads on every flight. Nearly half of the sick die.","preset.omega.name":"Omega Strain","preset.omega.blurb":"The last disease humanity will ever catch.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % of {x}","cmp.0":"a large conventional bomb","cmp.1":"the Hiroshima bomb","cmp.2":"the 2013 Chelyabinsk airburst","cmp.3":"the 1908 Tunguska event","cmp.4":"the Tsar Bomba","cmp.5":"the 1883 Krakatoa eruption","cmp.6":"the world's entire nuclear arsenal","cmp.7":"a mass-extinction warm-up","cmp.8":"the dinosaur killer","cmp.9":"sterilising the surface","cmp.10":"remelting the crust","log.impact":"<b>{energy}</b> impact — {where}","log.airburst":"<b>{energy}</b> airburst — {where}","log.dead":"<b>{n}</b> dead","log.none":"no casualties","log.winter":"Dust and soot blot out the sun. ~<b>{pct} %</b> of survivors will perish.","log.dayOn":"Eternal daylight engaged.","log.dayOff":"Real-time sun restored.","log.rewound":"Timeline restored to <b>{label}</b>.","log.exported":"World saved to a file.","log.climate":"World temperature: <b>{temp}</b>.","log.vaxStart":"The world has noticed <b>{name}</b>: the race for a vaccine begins.","log.vaxStall":"Vaccine research is collapsing — the labs are falling silent.","log.vaxReady":"A vaccine against <b>{name}</b> is ready. The world starts vaccinating.","log.vaxShare":"<b>{pct} %</b> of survivors vaccinated against {name}.","log.mutateHint":"Press <b>M</b> (or Mutate) to make a variant the vaccine can’t stop.","log.mutated":"The virus mutates: <b>{name}</b> breaks out in {city}. Immunity is gone.","log.iceMelt":"Ice caps <b>{pct} %</b> melted — sea <b>{sea}</b>.","log.importBad":"That file is not a Dr. Chaos world.","where.near":"{d} km from {city}","ocean.pacific":"the Pacific Ocean","ocean.atlantic":"the Atlantic Ocean","ocean.indian":"the Indian Ocean","ocean.arctic":"the Arctic Ocean","ocean.southern":"the Southern Ocean","ocean.med":"the Mediterranean","ocean.open":"the open sea","help.title":"Mission briefing","help.p1":"Choose an impactor, then click or tap anywhere on Earth to launch it. Craters, burning cities and ruins are permanent. Zoom all the way in to admire your work.","help.c1":"<b>Drag</b> — spin the globe","help.c2":"<b>Wheel / pinch</b> — zoom down to street level","help.c3":"<b>Right-drag / Ctrl-drag / two-finger twist</b> — rotate &amp; tilt","help.c4":"<b>1–9</b> — select impactor · <b>WASD / arrows</b> — move · <b>Q/E R/F N</b> — rotate, tilt, north-up","help.c5":"<b>Hover</b> — preview the crater (red), collapse (orange), firestorm (yellow) and shattered glass (blue)","help.c6":"<b>Z · X · C · V · B · G</b> — asteroids, <b>ice moons</b> (raise the sea), the <b>heat lance</b> (boil it away), <b>designer plagues</b> (tap a city), <b>tech</b> (EMPs, solar storms, grey goo) and <b>geology</b> (megaquakes on real faults, supervolcanoes). Seas and plagues unfold over hours and days: speed up time (1 h · 1 d · 1 mo per second) to watch. When the world finds a vaccine, press <b>M</b> to mutate your plague","help.note":"Physics: simplified Collins et al. (2005) impact scaling and cube-root blast scaling. Populations are approximate.","help.go":"Begin the chaos","tm.title":"Time Machine","tm.model":"CHRONO-DISPLACEMENT ENGINE MK.III","tm.desc":"Even the Doctor occasionally regrets a crater. Choose a moment in the timeline and the Time Machine will un-happen everything after it. You alone will remember.","tm.timeline":"Timeline","tm.pristine":"Pristine Earth","tm.entry":"#{n} · {where}","tm.target":"Destination: {label}","tm.before":"before impact #{n}","tm.engage":"Engage","tm.cancel":"Stay in the present","tm.empty":"The timeline is boringly intact. Nothing to undo.","tm.warp":"TEMPORAL DISPLACEMENT IN PROGRESS","readout.alt":"alt {alt} km","menu.open":"Menu","menu.daylight":"Eternal daylight","menu.sound":"Sound","menu.install":"Install as an app","quality.label":"Graphics","quality.auto":"Auto","quality.low":"Low","quality.medium":"Medium","quality.high":"High","log.quality":"Graphics quality: <b>{q}</b>.","menu.export":"Save world","menu.exportT":"Download this world as a file","menu.import":"Load world","menu.importT":"Replace this world with one from a file","time.label":"Time speed (Space = pause)","time.pause":"Pause","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 d","speed.3s":"1 mo","speed.0t":"1 game second per second (real time)","speed.1t":"1 game hour per second","speed.2t":"1 game day per second","speed.3t":"1 game month per second","speed.0":"real time","speed.1":"1 hour per second","speed.2":"1 day per second","speed.3":"1 month per second","time.clock":"T+{t}","log.speed":"Time flows at <b>{n}</b>.","log.paused":"Time <b>frozen</b>. Even the fires hold their breath.","log.tsunami":"Tsunami hits <b>{city}</b> — {runup} m wave, <b>{n}</b> drowned","log.ice":"Ice moon shatters over {where} — <b>{vol}</b> of meltwater, sea level heading to <b>{sea}</b>","log.boil":"Heat lance boils {where} — <b>{vol}</b> of sea turns to steam, sea level heading to <b>{sea}</b>","log.boilLand":"The heat lance needs open water, Doctor.","log.flooded":"<b>{city}</b> goes under — <b>{n}</b> drowned","log.steam":"Steam greenhouse: <b>{pct} %</b> of humanity will cook","log.plague":"☣ <b>{name}</b> released in <b>{city}</b> — patient zero is walking to the airport","log.plagueNobody":"Nobody to infect out here, Doctor. Aim at a city.","log.plagueSpread":"☣ {name} in <b>{city}</b> — arrived from {from}","log.plagueCity":"☣ <b>{city}</b> overwhelmed by {name} — hospitals have collapsed","log.plagueEnd":"☣ <b>{name}</b> has burnt out. <b>{n}</b> dead.","log.plagueMax":"☣ {n} plagues are already loose — the labs can’t brew another until one burns out.","log.plagueHint":"☣ Plagues take game days — try 1 d or 1 mo per second in the menu","cat.tech":"Tech — EMPs, solar storms, grey goo","cat.geo":"Geology — megaquakes and supervolcanoes","unit.kmDay":"{n} km/d","preset.starfish.name":"Starfish Prime","preset.starfish.blurb":"One warhead 400 km up. Every grid under the horizon dies at once.","preset.darkness.name":"Lights Out","preset.darkness.blurb":"A salvo of high-altitude bursts: a continent goes dark for months.","preset.carrington.name":"Carrington Storm","preset.carrington.blurb":"Poke the sun. A third of the world’s transformers melt; auroras over the tropics.","preset.superflare.name":"Superflare","preset.superflare.blurb":"Every grid on Earth fails. Civilisation reboots by candlelight — or not at all.","preset.goo.name":"Grey Goo","preset.goo.blurb":"Self-replicating nanobots. Slow, patient, and they never stop at a border.","preset.hungrygoo.name":"Ravenous Goo","preset.hungrygoo.blurb":"The fast strain: a continent in a week. Only the deep sea stops it.","preset.quake8.name":"Big One","preset.quake8.blurb":"An M8 megaquake wherever you point. Offshore it raises a tsunami.","preset.quake9.name":"Tōhoku ×2","preset.quake9.blurb":"M9.2: a thousand-kilometre rupture, cities shaken flat, an ocean-crossing wave.","preset.quake10.name":"Continental Rift","preset.quake10.blurb":"M10 — never recorded. The ground tears for three thousand kilometres.","preset.vei7.name":"Tambora","preset.vei7.blurb":"A VEI 7 eruption: pyroclastic flows, an ash blanket, a year without a summer.","preset.vei8.name":"Supervolcano","preset.vei8.blurb":"VEI 8, Toba or Yellowstone: a continent under ash and a volcanic winter.","detail.emp":"Blackout {r} around the burst","detail.flare":"{pct} % of the world’s grids fail","detail.goo":"Eats land at {v} km a day","detail.quake":"Rupture {len} long · {energy}","detail.volcano":"Ash {len} downwind · volcanic winter","stat.blackout":"Blackout","stat.indirect":"Die after","stat.goo":"Spreads","stat.gooAll":"Stops at","stat.gooAllV":"deep sea","stat.rupture":"Rupture","stat.shaking":"Heavy shaking","stat.caldera":"Caldera","stat.pyro":"Pyroclastic","stat.ash":"Ash plume","stat.sunlight":"Sunlight","log.emp":"⚡ EMP over <b>{where}</b> — grids dead within {r}. Millions without water, heat or hospitals.","log.flare":"🌞 Solar storm: <b>{pct} %</b> of the world’s grids burn out. Auroras everywhere.","log.goo":"🧪 Grey goo released at <b>{where}</b>. It eats {v} km a day.","log.gooEaten":"🧪 The goo has eaten <b>{n}</b> people and {area} of land.","log.gooCity":"🧪 <b>{city}</b> has been consumed by the goo.","log.quake":"💥 M{mag} megaquake at <b>{where}</b> — a {len} rupture","log.volcano":"🌋 Supervolcano erupts at <b>{where}</b> — VEI {vei}","log.gooWater":"🧪 Nanobots drown in the sea, Doctor. Release them on land.","log.volcanoSnap":"🌋 The magma found <b>{name}</b> — the nearest caldera."},Vy={"num.million":"{n} miljoonaa","num.billion":"{n} miljardia","geo.N":"P","geo.S":"E","geo.E":"I","geo.W":"L","status.sub":"Planetaarinen tuhokonsoli","status.pop":"Maailman väkiluku","status.dead":"Uhrit","status.cities":"Menetetyt kaupungit","status.impacts":"Iskut","status.winter":"TÖRMÄYSTALVI KÄYNNISSÄ","status.sea":"Meri","status.sick":"Sairaat","status.sun":"Auringonvalo","status.temp":"Ilmasto","status.vax":"Rokote","status.vaxRollout":"Rokotettu","mutate.btn":"Mutatoi","mutate.title":"Maailmalla on rokote: mutatoi virus uudeksi muunnokseksi, joka väistää sen","ticker.tag":"KAAOSUUTISET","ticker.breaking":"TUOREIMMAT","ticker.fly":"Lennä paikalle","tools.search":"Kohdekaupunki…","tools.sun":"Todellinen aurinko / ikuinen päivä","tools.sound":"Äänet päälle / pois","tools.home":"Takaisin kiertoradalle","tools.time":"Aikakone","tools.help":"Tehtävänanto","tools.lang":"In English","tab.asteroids":"Asteroidit","tab.ice":"Jää","tab.plagues":"Rutot","tab.oceans":"Keitä meret","tab.atmo":"Ilmakehä","tab.locked":"<b>{name}</b> on vielä laboratoriossa, tohtori. Toistaiseksi vain asteroideja.","detail.tune":"Säädä","detail.custom.name":"Mittatilauskappale","detail.custom.blurb":"Käsityönä viritetty maksimaaliseen kaaokseen.","detail.threat":"Uhka","detail.hint":"Laukaise klikkaamalla Maata","detail.hintTouch":"Laukaise napauttamalla Maata","threat.1":"Kiusa","threat.2":"Paikallinen","threat.3":"Kaupunki","threat.4":"Valtio","threat.5":"Sukupuutto","tune.diameter":"Halkaisija","tune.velocity":"Nopeus","tune.angle":"Kulma","tune.comp":"Koostumus","comp.stony":"Kivi","comp.iron":"Rauta","comp.comet":"Komeetta","comp.ice":"Jää","stat.energy":"Energia","stat.airburst":"Ilmaräjähdys","stat.airburstAlt":"{alt} km korkeudessa","stat.crater":"Kraatteri ⌀","stat.collapse":"Romahdus","stat.fire":"Tulimyrsky","stat.glass":"Lasit","stat.quake":"Järistys","stat.winter":"maailmanlaajuinen talvi tappaa ~{pct} %","stat.water":"Sulamisvesi","stat.sea":"Merenpinta","stat.boiled":"Höyrystyy","stat.scald":"Höyryvyöhyke","stat.steam":"höyrykasvihuone tappaa ~{pct} %","preset.spark.name":"Kipinä","preset.spark.blurb":"Kaunis tulipallo. Enimmäkseen vaaraton. Enimmäkseen.","preset.window.name":"Ikkunan­rikkoja","preset.window.blurb":"Räjähtää korkealla. Jokainen ikkuna 50 km:n säteellä.","preset.forest.name":"Metsän­kaataja","preset.forest.blurb":"Ilmaräjähdys, joka kaataa kaiken 2 000 km²:n alueelta.","preset.iron.name":"Rauta­piikki","preset.iron.blurb":"Liian tiheä hajotakseen. Jättää kraatterin.","preset.city.name":"Kaupungin­tappaja","preset.city.blurb":"Pyyhkii suurkaupungin. Pääsee otsikoihin.","preset.region.name":"Maakunta­murskain","preset.region.blurb":"Hävittää pienen valtion.","preset.country.name":"Mantereen­halkoja","preset.country.blurb":"Maailmanlaajuinen ilmastokatastrofi kaupan päälle.","preset.dino.name":"Dinosaurus­tappaja","preset.dino.blurb":"Toimi viimeksikin.","preset.wrecker.name":"Planeetta­murskain","preset.wrecker.blurb":"Mikään ei selviä. Eivät edes bakteerit.","preset.glacier.name":"Jäätikkö­pudotus","preset.glacier.blurb":"50 kilometrin jäävuori aurinkokunnan laidalta. Valtamerille pyöristysvirhe – mutta alku.","preset.berg.name":"Jäävuori­kuu","preset.berg.blurb":"Sulamisvettä tarpeeksi siirtämään jokaista rantaviivaa.","preset.europa.name":"Europan siru","preset.europa.blurb":"Lainattu Jupiterilta. Hyvästi, rannikkokaupungit.","preset.core.name":"Jääjättiläisen ydin","preset.core.blurb":"Jokaisen mantereen alangot muuttuvat mereksi.","preset.deluge.name":"Vedenpaisumus","preset.deluge.blurb":"Vain vuoret jäävät. Ota vene mukaan.","preset.kettle.name":"Vedenkeitin","preset.kettle.blurb":"Keittää lahden. Kalakeittoa koko rannikolle.","preset.cauldron.name":"Pata","preset.cauldron.blurb":"Valtion kokoinen meri muuttuu höyryksi.","preset.seaboil.name":"Merenkeitin","preset.seaboil.blurb":"Keittää kokonaisen meren pohjaa myöten. Laivaliikenteessä häiriöitä.","preset.oceanboil.name":"Valtameri­kattila","preset.oceanboil.blurb":"Kokonainen valtameren allas höyrystyy. Ilma muuttuu saunaksi.","preset.planetboil.name":"Planeetan­keitin","preset.planetboil.blurb":"Keittää kaikki valtameret kuiviin. Merenpohja näkee auringon.","cat.rock":"Asteroidit","cat.ice":"Jääkuut – nosta merenpintaa","cat.boil":"Lämpökeihäs – keitä meret","detail.ice":"{vol} vettä · meri {sea}","detail.boil":"Keittää {vol} · meri {sea}","detail.plague":"Tappaa {ifr} tartunnan saaneista · voi viedä {toll}","cat.plague":"Suunnittelijarutot – vapauta potilas nolla","tune.r0":"Tarttuvuus R₀","tune.ifr":"Tappavuus","tune.travel":"Matkailu","travel.0":"kotihiiri","travel.1":"työmatkalainen","travel.2":"kanta-asiakas","travel.3":"jet set","stat.toll":"Ennustettu uhriluku","preset.sniffles.name":"Nuha","preset.sniffles.blurb":"Flunssa, joka leviää kaikkialle. Lähinnä loukkaus.","preset.redcough.name":"Punayskä","preset.redcough.blurb":"Ilkeä influenssa, joka tappaa. Sairaalat täyttyvät.","preset.greyfever.name":"Harmaa kuume","preset.greyfever.blurb":"Joka seitsemäs sairastunut ei enää nouse.","preset.nightbloom.name":"Yökukka","preset.nightbloom.blurb":"Leviää jokaisella lennolla. Lähes puolet sairaista kuolee.","preset.omega.name":"Omega­kanta","preset.omega.blurb":"Viimeinen tauti, jonka ihmiskunta koskaan saa.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % vertailukohdasta: {x}","cmp.0":"suuri tavanomainen pommi","cmp.1":"Hiroshiman pommi","cmp.2":"Tšeljabinskin ilmaräjähdys 2013","cmp.3":"Tunguskan tapahtuma 1908","cmp.4":"Tsar Bomba","cmp.5":"Krakataun purkaus 1883","cmp.6":"koko maailman ydinasearsenaali","cmp.7":"joukkosukupuuton lämmittely","cmp.8":"dinosaurusten tappaja","cmp.9":"pinnan sterilointi","cmp.10":"maankuoren uudelleensulatus","log.impact":"<b>{energy}</b> isku — {where}","log.airburst":"<b>{energy}</b> ilmaräjähdys — {where}","log.dead":"<b>{n}</b> kuollutta","log.none":"ei uhreja","log.winter":"Pöly ja noki pimentävät auringon. ~<b>{pct} %</b> eloonjääneistä menehtyy.","log.dayOn":"Ikuinen päivä kytketty.","log.dayOff":"Todellinen aurinko palautettu.","log.rewound":"Aikajana palautettu hetkeen: <b>{label}</b>.","log.exported":"Maailma tallennettu tiedostoksi.","log.climate":"Maailman lämpötila: <b>{temp}</b>.","log.vaxStart":"Maailma huomasi viruksen <b>{name}</b> – kilpajuoksu rokotteesta alkaa.","log.vaxStall":"Rokotetutkimus romahtaa – laboratoriot hiljenevät.","log.vaxReady":"Rokote virusta <b>{name}</b> vastaan on valmis. Rokotukset alkavat.","log.vaxShare":"Eloonjääneistä rokotettu <b>{pct} %</b> ({name}).","log.mutateHint":"Paina <b>M</b> (tai Mutatoi) – tee muunnos, jota rokote ei pysäytä.","log.mutated":"Virus mutatoitui: <b>{name}</b> puhkesi kaupungissa {city}. Immuniteetti on mennyttä.","log.iceMelt":"Jäätiköistä sulanut <b>{pct} %</b> – meri <b>{sea}</b>.","log.importBad":"Tiedosto ei ole Tohtori Kaaoksen maailma.","where.near":"{d} km päässä kaupungista {city}","ocean.pacific":"Tyynimeri","ocean.atlantic":"Atlantti","ocean.indian":"Intian valtameri","ocean.arctic":"Pohjoinen jäämeri","ocean.southern":"Eteläinen jäämeri","ocean.med":"Välimeri","ocean.open":"avomeri","help.title":"Tehtävänanto","help.p1":"Valitse törmäyskappale ja klikkaa tai napauta mitä tahansa kohtaa Maapallolla. Kraatterit, palavat kaupungit ja rauniot jäävät pysyviksi. Zoomaa katutasolle ihailemaan kättesi jälkiä.","help.c1":"<b>Vedä</b> — pyöritä maapalloa","help.c2":"<b>Rulla / nipistys</b> — zoomaa katutasolle asti","help.c3":"<b>Oikea veto / Ctrl-veto / kahden sormen kierto</b> — kierrä ja kallista","help.c4":"<b>1–9</b> — valitse kappale · <b>WASD / nuolet</b> — liiku · <b>Q/E R/F N</b> — kierrä, kallista, pohjoinen ylös","help.c5":"<b>Osoita</b> — esikatsele kraatteri (punainen), romahdus (oranssi), tulimyrsky (keltainen) ja lasivauriot (sininen)","help.c6":"<b>Z · X · C · V · B · G</b> — asteroidit, <b>jääkuut</b> (nostavat merenpintaa), <b>lämpökeihäs</b> (keittää meret), <b>suunnittelijarutot</b> (napauta kaupunkia), <b>tekniikka</b> (EMP:t, aurinkomyrskyt, harmaa tahna) ja <b>geologia</b> (megajäristykset oikeilla siirroksilla, supertulivuoret). Meret ja rutot etenevät tuntien ja päivien kuluessa: nopeuta aikaa (1 h · 1 vrk · 1 kk sekunnissa). Kun maailma löytää rokotteen, mutatoi ruttosi näppäimellä <b>M</b>","help.note":"Fysiikka: yksinkertaistettu Collins ym. (2005) -törmäysskaalaus ja paineaallon kuutiojuuriskaalaus. Väkiluvut ovat arvioita.","help.go":"Aloitetaan kaaos","tm.title":"Aikakone","tm.model":"KRONOSIIRTOMOOTTORI MK.III","tm.desc":"Tohtorikin katuu joskus kraatteria. Valitse hetki aikajanalta, niin Aikakone tekee kaiken sen jälkeisen tapahtumattomaksi. Vain sinä muistat.","tm.timeline":"Aikajana","tm.pristine":"Koskematon Maa","tm.entry":"#{n} · {where}","tm.target":"Määränpää: {label}","tm.before":"ennen iskua #{n}","tm.engage":"Käynnistä","tm.cancel":"Pysy nykyhetkessä","tm.empty":"Aikajana on tylsän ehjä. Ei mitään peruttavaa.","tm.warp":"AJALLINEN SIIRTYMÄ KÄYNNISSÄ","readout.alt":"kork. {alt} km","menu.open":"Valikko","menu.daylight":"Ikuinen päivä","menu.sound":"Äänet","menu.install":"Asenna sovelluksena","quality.label":"Grafiikka","quality.auto":"Auto","quality.low":"Matala","quality.medium":"Keski","quality.high":"Korkea","log.quality":"Grafiikan laatu: <b>{q}</b>.","menu.export":"Tallenna maailma","menu.exportT":"Lataa tämä maailma tiedostoksi","menu.import":"Avaa maailma","menu.importT":"Korvaa tämä maailma tiedostosta","time.label":"Ajan nopeus (välilyönti = tauko)","time.pause":"Tauko","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 vrk","speed.3s":"1 kk","speed.0t":"1 pelisekunti sekunnissa (reaaliaika)","speed.1t":"1 pelitunti sekunnissa","speed.2t":"1 pelivuorokausi sekunnissa","speed.3t":"1 pelikuukausi sekunnissa","speed.0":"reaaliajassa","speed.1":"tunnin sekunnissa","speed.2":"vuorokauden sekunnissa","speed.3":"kuukauden sekunnissa","time.clock":"T+{t}","log.speed":"Aika kulkee <b>{n}</b>.","log.paused":"Aika <b>pysäytetty</b>. Liekitkin pidättävät henkeään.","log.tsunami":"Tsunami iskee: <b>{city}</b> — {runup} m aalto, <b>{n}</b> hukkunutta","log.ice":"Jääkuu hajoaa: {where} — <b>{vol}</b> sulamisvettä, merenpinta kohti <b>{sea}</b>","log.boil":"Lämpökeihäs keittää: {where} — <b>{vol}</b> merta höyrystyy, merenpinta kohti <b>{sea}</b>","log.boilLand":"Lämpökeihäs tarvitsee avovettä, tohtori.","log.flooded":"Veden alle: <b>{city}</b> — <b>{n}</b> hukkunutta","log.steam":"Höyrykasvihuone: <b>{pct} %</b> ihmiskunnasta kypsyy","log.plague":"☣ <b>{name}</b> vapautettu: <b>{city}</b> — potilas nolla kävelee lentokentälle","log.plagueNobody":"Täällä ei ole ketään tartutettavaa, tohtori. Tähtää kaupunkiin.","log.plagueSpread":"☣ {name}: <b>{city}</b> — tartunta tuli kaupungista {from}","log.plagueCity":"☣ <b>{city}</b> on romahtanut ({name}) — sairaalat eivät enää toimi","log.plagueEnd":"☣ <b>{name}</b> on hiipunut. Kuolleita <b>{n}</b>.","log.plagueMax":"☣ Liikkeellä on jo {n} ruttoa – laboratorio ei ehdi uuteen ennen kuin jokin hiipuu.","log.plagueHint":"☣ Rutto etenee pelipäivissä – kokeile valikosta 1 vrk tai 1 kk sekunnissa","cat.tech":"Tekniikka – EMP:t, aurinkomyrskyt, harmaa tahna","cat.geo":"Geologia – megamaanjäristykset ja supertulivuoret","unit.kmDay":"{n} km/vrk","preset.starfish.name":"Starfish Prime","preset.starfish.blurb":"Yksi taistelukärki 400 km korkeudessa. Jokainen sähköverkko horisontin alla kuolee kerralla.","preset.darkness.name":"Valot pois","preset.darkness.blurb":"Sarja korkeita räjähdyksiä: kokonainen manner pimenee kuukausiksi.","preset.carrington.name":"Carringtonin myrsky","preset.carrington.blurb":"Tökkää aurinkoa. Kolmannes maailman muuntajista sulaa, revontulia tropiikissa.","preset.superflare.name":"Superroihu","preset.superflare.blurb":"Jokainen sähköverkko Maassa pettää. Sivilisaatio käynnistyy uudelleen kynttilänvalossa – jos käynnistyy.","preset.goo.name":"Harmaa tahna","preset.goo.blurb":"Itseään monistavia nanorobotteja. Hitaita, kärsivällisiä, eivätkä ne pysähdy rajoille.","preset.hungrygoo.name":"Ahne tahna","preset.hungrygoo.blurb":"Nopea kanta: manner viikossa. Vain syvä meri pysäyttää sen.","preset.quake8.name":"Se Iso","preset.quake8.blurb":"M8-megajäristys minne tahansa osoitat. Merellä se nostaa tsunamin.","preset.quake9.name":"Tōhoku ×2","preset.quake9.blurb":"M9,2: tuhannen kilometrin murtuma, kaupungit tasaisiksi, valtameren ylittävä aalto.","preset.quake10.name":"Mantereen repeämä","preset.quake10.blurb":"M10 – ei koskaan mitattu. Maa repeää kolmentuhannen kilometrin matkalta.","preset.vei7.name":"Tambora","preset.vei7.blurb":"VEI 7 -purkaus: pyroklastiset virrat, tuhkapeite, vuosi ilman kesää.","preset.vei8.name":"Supertulivuori","preset.vei8.blurb":"VEI 8, Toba tai Yellowstone: manner tuhkan alla ja tulivuoritalvi.","detail.emp":"Sähkökatko {r} räjähdyksen ympärillä","detail.flare":"{pct} % maailman sähköverkoista pettää","detail.goo":"Syö maata {v} km vuorokaudessa","detail.quake":"Murtuma {len} pitkä · {energy}","detail.volcano":"Tuhkaa {len} myötätuuleen · tulivuoritalvi","stat.blackout":"Sähkökatko","stat.indirect":"Kuolee myöhemmin","stat.goo":"Leviää","stat.gooAll":"Pysähtyy","stat.gooAllV":"syvään mereen","stat.rupture":"Murtuma","stat.shaking":"Raju tärinä","stat.caldera":"Kaldera","stat.pyro":"Pyroklastinen","stat.ash":"Tuhkapilvi","stat.sunlight":"Auringonvalo","log.emp":"⚡ EMP: <b>{where}</b> – sähköverkot kuolleet {r} säteellä. Miljoonat ilman vettä, lämpöä ja sairaaloita.","log.flare":"🌞 Aurinkomyrsky: <b>{pct} %</b> maailman sähköverkoista paloi. Revontulia kaikkialla.","log.goo":"🧪 Harmaa tahna vapautettu: <b>{where}</b>. Se syö {v} km vuorokaudessa.","log.gooEaten":"🧪 Tahna on syönyt <b>{n}</b> ihmistä ja {area} maata.","log.gooCity":"🧪 <b>{city}</b> on hävinnyt tahnan sisään.","log.quake":"💥 M{mag}-megajäristys: <b>{where}</b> – {len} pitkä murtuma","log.volcano":"🌋 Supertulivuori purkautuu: <b>{where}</b> – VEI {vei}","log.gooWater":"🧪 Nanorobotit hukkuvat mereen, tohtori. Vapauta ne maalle.","log.volcanoSnap":"🌋 Magma löysi kalderan <b>{name}</b> – lähimmän."},Gy={en:Jd,fi:Vy},Qd="drchaos.lang",ef=new Set;function Wy(){try{const n=localStorage.getItem(Qd);if(n==="en"||n==="fi")return n}catch{}return typeof navigator<"u"&&navigator.language?.toLowerCase().startsWith("fi")?"fi":"en"}let us=Wy();function Hn(){return us}function Ky(n){if(n!==us){us=n;try{localStorage.setItem(Qd,n)}catch{}typeof document<"u"&&(document.documentElement.lang=n,rf()),ef.forEach(e=>e(n))}}function tf(n){ef.add(n)}function W(n,e){const t=Gy[us][n]??Jd[n]??n;return e?nf(t,e):t}function nf(n,e){return n.replace(/\{(\w+)\}/g,(t,i)=>i in e?String(e[i]):t)}const af=()=>us==="fi"?"fi-FI":"en-US";function tt(n){return Math.round(n).toLocaleString(af())}function pt(n,e=1){return n.toLocaleString(af(),{minimumFractionDigits:e,maximumFractionDigits:e})}function Vi(n){const e=Math.abs(n);return e>=1e9?W("num.billion",{n:pt(n/1e9,e>=1e10?0:1)}):e>=1e6?W("num.million",{n:pt(n/1e6,e>=1e7?0:1)}):e>=1e4?tt(Math.round(n/1e3)*1e3):tt(n)}function sf(n,e){const t=n>=0?W("geo.N"):W("geo.S"),i=e>=0?W("geo.E"):W("geo.W");return`${pt(Math.abs(n),3)}°${t} ${pt(Math.abs(e),3)}°${i}`}function rf(n=document){n.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=W(e.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(e=>{e.innerHTML=W(e.dataset.i18nHtml)}),n.querySelectorAll("[data-i18n-title]").forEach(e=>{e.title=W(e.dataset.i18nTitle),e.setAttribute("aria-label",e.title)}),n.querySelectorAll("[data-i18n-placeholder]").forEach(e=>{e.placeholder=W(e.dataset.i18nPlaceholder)})}typeof document<"u"&&(document.documentElement.lang=us);function jy(n){if(n<=1)return 0;let e=.9;for(let t=0;t<60;t++)e=1-Math.exp(-n*e);return e}const qy=n=>jy(n.r0)*n.ifr,Xy=300,Yy=12,ho=4,$y=18,Zy=.07,Jy=.85;class Hs{constructor(e,t,i){this.name=e,this.strain=t,this.s=new Float64Array(i).fill(1),this.e=new Float64Array(i),this.i=new Float64Array(i),this.r=new Float64Array(i),this.dead=new Float64Array(i),this.firstAt=new Float64Array(i).fill(-1)}s;e;i;r;dead;firstAt;totalDead=0;overwhelmed=new Set;vax={prog:-1,doneAt:-1,gen:0,jabbed:0};stalled=!1;jabMark=0;citiesReached(){let e=0;for(const t of this.firstAt)t>=0&&e++;return e}get canMutate(){return this.vax.doneAt>=0}serialize(){const e=t=>Array.from(t,i=>+i.toPrecision(7));return{n:this.name,st:this.strain,s:e(this.s),e:e(this.e),i:e(this.i),r:e(this.r),d:e(this.dead),f:Array.from(this.firstAt),t:this.totalDead,o:[...this.overwhelmed],v:{...this.vax},vs:this.stalled,vm:this.jabMark}}static restore(e,t){const i=new Hs(e.n,e.st,t);return i.s.set(e.s.slice(0,t)),i.e.set(e.e.slice(0,t)),i.i.set(e.i.slice(0,t)),i.r.set(e.r.slice(0,t)),i.dead.set(e.d.slice(0,t)),i.firstAt.set(e.f.slice(0,t)),i.totalDead=e.t,i.overwhelmed=new Set(e.o),e.v&&(i.vax={...e.v}),i.stalled=!!e.vs,i.jabMark=e.vm??0,i}}class Qy{constructor(e){this.pop=e;const t=e.cities.reduce((a,s)=>a+s.pop0,0);this.nodes=e.cities.map(a=>({city:a,ruralShare:a.pop0/t}));const i=this.nodes.length;this.dead=new Float64Array(i),this.W=new Float32Array(i*i);for(let a=0;a<i;a++){let s=0;for(let r=0;r<i;r++){if(r===a)continue;const o=this.nodes[a].city,l=this.nodes[r].city,c=Math.acos(Math.max(-1,Math.min(1,o.dir.dot(l.dir))))*we,u=Math.sqrt(o.pop0/1e6*(l.pop0/1e6))/Math.pow(c+300,.8),h=c<1e3?.05*(1-c/1e3)*Math.sqrt(l.pop0/1e6):0,d=u+h;this.W[a*i+r]=d,s+=d}for(let r=0;r<i;r++)this.W[a*i+r]/=s||1}}nodes;outbreaks=[];dead;totalDead=0;learned=0;W;clock=0;onSpread=()=>{};onOverwhelmed=()=>{};onBurnout=()=>{};onVaccineStart=()=>{};onVaccineStall=()=>{};onVaccine=()=>{};onVaccinated=()=>{};get strain(){return this.outbreaks.length?this.outbreaks[this.outbreaks.length-1].strain:null}get active(){return this.outbreaks.length>0&&this.infectedPersons()>=1}N(e){return this.nodes[e].city.alive+this.pop.ruralAlive*this.nodes[e].ruralShare}infectedPersons(e){let t=0;for(const i of e?[e]:this.outbreaks)for(let a=0;a<this.nodes.length;a++)t+=(i.e[a]+i.i[a])*this.N(a);return t}citiesReached(){let e=0;for(let t=0;t<this.nodes.length;t++)this.outbreaks.some(i=>i.firstAt[t]>=0)&&e++;return e}levels(e){let t=0;for(const i of this.outbreaks)t+=i.e[e]+i.i[e];return{sick:Math.min(1,t),dead:this.dead[e]/Math.max(1,this.dead[e]+this.N(e))}}nearest(e,t=1500){let i=-1,a=1/0;return this.nodes.forEach((s,r)=>{const o=s.city.dir,l=Math.acos(Math.max(-1,Math.min(1,o.x*e.x+o.y*e.y+o.z*e.z)))*we;l<a&&s.city.alive>1e3&&(a=l,i=r)}),a<=t?i:-1}find(e){return this.outbreaks.find(t=>t.name===e)??null}release(e,t,i,a="plague"){let s=this.find(a);if(!s){if(this.outbreaks.length>=ho)return null;s=new Hs(a,{...e},this.nodes.length),this.outbreaks.push(s)}const r=this.N(t),o=Math.min(s.s[t],Yy/Math.max(r,1));return s.s[t]-=o,s.e[t]+=o,s.firstAt[t]<0&&(s.firstAt[t]=i,this.onSpread(this.nodes[t].city,null,s)),s}update(e,t){if(!this.outbreaks.length||e<=0)return 0;this.clock+=e;let i=0;const a=Math.min(1800,Math.max(Xy,e/24));for(;this.clock>=a;){this.clock-=a;for(const s of this.outbreaks)i+=this.step(s,a,t),this.vaccineStep(s,a,t)}for(const s of[...this.outbreaks])this.infectedPersons(s)<1&&(this.outbreaks.splice(this.outbreaks.indexOf(s),1),this.onBurnout(s));return this.outbreaks.length||(this.clock=0),i}step(e,t,i){const a=e.strain,s=this.nodes.length,r=t/3600,o=1/a.infectH,l=1/a.incubH,c=a.r0*o,u=.004+.06*a.travel,h=new Float64Array(s);for(let f=0;f<s;f++)h[f]=this.N(f);let d=0;for(let f=0;f<s;f++){if(h[f]<1)continue;let v=0,g=-1,m=0;const p=f*s;for(let A=0;A<s;A++){const D=this.W[p+A]*e.i[A];D>0&&(v+=D,D>m&&(m=D,g=A))}const _=e.dead[f]/Math.max(1,h[f]+e.dead[f]),M=1-.5*e1(.002,.03,_),x=c*M*((1-u)*e.i[f]+u*v);let C=Math.min(e.s[f],x*e.s[f]*r);const w=e.firstAt[f]>=0;if(!w){const A=C*h[f];A<1&&(Math.random()<A?C=Math.min(e.s[f],1/h[f]):C=0),C>0&&(e.firstAt[f]=i,this.onSpread(this.nodes[f].city,g>=0?this.nodes[g].city:null,e))}const T=e.e[f]*Math.min(1,l*r),k=e.i[f]*Math.min(1,o*r),S=k*a.ifr;e.s[f]-=C,e.e[f]+=C-T,e.i[f]+=T-k,e.r[f]+=k-S;const y=S*h[f];if(y>0){const A=this.nodes[f].city,D=A.alive/h[f];A.alive=Math.max(0,A.alive-y*D),this.pop.ruralAlive=Math.max(0,this.pop.ruralAlive-y*(1-D)),e.dead[f]+=y,e.totalDead+=y,this.dead[f]+=y,this.totalDead+=y,d+=y;const I=1/Math.max(1e-9,1-S);e.s[f]*=I,e.e[f]*=I,e.i[f]*=I,e.r[f]*=I,!e.overwhelmed.has(f)&&e.dead[f]>.1*(A.pop0+this.pop.ruralAlive*this.nodes[f].ruralShare)&&(e.overwhelmed.add(f),this.onOverwhelmed(A,e))}e.e[f]+e.i[f]<.25/h[f]&&w&&(e.r[f]+=e.e[f]+e.i[f],e.e[f]=e.i[f]=0)}return d}researchCapacity(){let e=0,t=0;for(let a=0;a<this.nodes.length;a++)this.outbreaks.some(s=>s.firstAt[a]>=0)&&(e++,this.outbreaks.some(s=>s.overwhelmed.has(a))&&t++);const i=e?1-t/e:1;return Math.pow(Math.min(1,this.pop.alive/Qi),3)*Math.max(.05,Math.min(1,i*.6+.4))}researchDays(e){return $y*Math.pow(.6,e.vax.gen)*Math.pow(.8,this.learned)}vaccineStep(e,t,i){const a=e.vax;if(a.prog<0){(e.citiesReached()>=3||e.totalDead>2e4)&&(a.prog=0,this.onVaccineStart(e));return}if(a.doneAt<0){const c=this.researchCapacity(),u=1+.9*Math.log10(1+e.totalDead/1e5);a.prog=Math.min(1,a.prog+t/(this.researchDays(e)*86400)*u*c),c<.08&&!e.stalled&&(e.stalled=!0,this.onVaccineStall(e)),a.prog>=1&&(a.doneAt=i,this.learned++,this.onVaccine(e));return}const s=t/86400,r=Math.min(1,(i-a.doneAt)/(3*86400));for(let c=0;c<this.nodes.length;c++){const u=this.nodes[c].city,h=Math.min(1,u.alive/Math.max(1,u.pop0))*(e.overwhelmed.has(c)?.3:1),d=Math.min(e.s[c],e.s[c]*Zy*s*h*r);d<=0||(e.s[c]-=d,e.r[c]+=d,a.jabbed+=d*this.N(c))}const o=this.vaccinatedShare(e),l=[.25,.5,.75].filter(c=>c>e.jabMark&&o>=c).pop();l&&(e.jabMark=l,this.onVaccinated(l,e))}vaccinatedShare(e){let t=0;for(let i=0;i<this.nodes.length;i++)t+=this.N(i);return t>0?Math.min(1,e.vax.jabbed/t):0}mutable(){let e=null,t=-1;for(const i of this.outbreaks){if(!i.canMutate)continue;const a=this.infectedPersons(i);a>t&&(t=a,e=i)}return e}get canMutate(){return this.mutable()!==null}mutate(e=this.mutable(),t){if(!e||!e.canMutate)return null;const i=e.strain;e.strain={...i,r0:Math.min(18,i.r0*(1.08+Math.random()*.06)),ifr:Math.min(.95,i.ifr*(1.02+Math.random()*.08)),travel:Math.min(1,i.travel+.05)};for(let a=0;a<this.nodes.length;a++){const s=e.r[a]*Jy;e.r[a]-=s,e.s[a]+=s}return e.vax={prog:0,doneAt:-1,gen:e.vax.gen+1,jabbed:0},e.stalled=!1,e.jabMark=0,e.overwhelmed.clear(),t&&(e.name=t),e}hottest(e){let t=0,i=-1;for(let a=0;a<this.nodes.length;a++){const s=(e.e[a]+e.i[a])*this.N(a);s>i&&(i=s,t=a)}return t}setHinterlands(e){e.forEach((t,i)=>{this.nodes[i]&&(this.nodes[i].ruralShare=t)})}reset(){this.outbreaks=[],this.dead.fill(0),this.totalDead=0,this.learned=0,this.clock=0}serialize(){const e=t=>Array.from(t,i=>+i.toPrecision(7));return{v:2,o:this.outbreaks.map(t=>t.serialize()),d:e(this.dead),t:this.totalDead,l:this.learned}}restore(e,t="plague"){if(this.reset(),!e)return;const i=this.nodes.length;if("v"in e&&e.v===2){const r=e;this.outbreaks=r.o.map(o=>Hs.restore(o,i)),this.dead.set(r.d.slice(0,i)),this.totalDead=r.t,this.learned=r.l??0;return}const a=e;if(this.dead.set(a.d.slice(0,i)),this.totalDead=a.t,this.learned=a.v?.learned??0,!a.st)return;const s=new Hs(t,a.st,i);s.s.set(a.s.slice(0,i)),s.e.set(a.e.slice(0,i)),s.i.set(a.i.slice(0,i)),s.r.set(a.r.slice(0,i)),s.firstAt.set(a.f.slice(0,i));for(let r=0;r<i;r++)s.dead[r]=Math.max(0,(a.d[r]??0)-(a.w?.[r]??0));s.totalDead=s.dead.reduce((r,o)=>r+o,0),s.overwhelmed=new Set(a.o),a.v&&(s.vax={prog:a.v.prog,doneAt:a.v.doneAt,gen:a.v.gen,jabbed:a.v.jabbed}),s.stalled=!!a.vs,s.jabMark=a.vm??0,this.outbreaks=[s]}}function e1(n,e,t){const i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)}const t1={stony:3e3,iron:7800,comet:1e3,ice:917},i1={stony:60,iron:15,comet:130,ice:120},Ao=4184e12,Ds=19900;function Uh(n){const e=t1[n.composition],t=n.diameterM,i=n.velocityKms*1e3,a=e*(4/3)*Math.PI*(t/2)**3,s=.5*a*i*i,r=s/Ao,o=r*1e3,l=t<i1[n.composition],c=n.composition==="iron"?.4:n.composition==="stony"?1:1.4,u=l?Math.min(60,50*Math.exp(-t/35)*c+2):0,h=Math.cbrt(o),d=S=>Math.sqrt(Math.max(0,S*S-u*u));let f=d(.65*h*(l?1.2:1)),v=d(3.2*h),g=d(.7*Math.pow(o,.41));const m=Math.max(.002*Math.cbrt(s)/1e3,.01),p=Math.log10(Math.max(r,1e-9)),_=_l((p-6)/3);g=g+(Ds-g)*Math.pow(_,1.3);const M=_l((p-8)/3);f=f+(Ds*.6-f)*M,v=Math.max(v,f*1.5);let x=0,C=0;if(!l){const A=Math.sin(Math.max(5,n.angleDeg)*Math.PI/180),I=1.161*Math.cbrt(e/2500)*Math.pow(t,.78)*Math.pow(i,.44)*Math.pow(9.81,-.22)*Math.cbrt(A)/1e3;C=I;const B=3.2;x=(I*1.25<B?I*1.25:1.17*Math.pow(I,1.13)/Math.pow(B,.13))/2}f=Math.min(f,Ds),g=Math.min(Math.max(g,x*1.5),Ds),v=Math.min(Math.max(v,f*1.2,g),Ds),f=Math.max(f,x*1.3);const w=.67*Math.log10(Math.max(s,1))-5.87,T=Math.min(900,90+60*Math.log10(1+r)),k=Math.min(.995,Math.pow(_l((p-4)/4.2),2));return{massKg:a,energyJ:s,energyMt:r,airburst:l,burstAltKm:u,craterR:x,transientKm:C,blastR:f,thermalR:g,lightR:v,fireballR:m,magnitude:w,fireLife:T,globalKill:k}}function _l(n){return Math.max(0,Math.min(1,n))}function n1(n,e){if(!e||n.airburst||n.transientKm<=0)return{K:0,cap:0,reach:0};const t=n.transientKm*Math.cbrt(2500/1e3),i=Math.min(t/3,4)*1e3,a=t/2,s=i/2*a,r=i/2,o=Math.min(2e4,2.2*s/.5);return{K:s,cap:r,reach:o}}const Nh=[5e-4,.015,.5,12,50,200,3e3,1e5,1e8,1e10,1/0];function a1(n){for(let e=0;e<Nh.length;e++){const t=Nh[e];if(n<=t*1.5){const i=W(`cmp.${e}`),a=n/t;return a>.67||!isFinite(t)?W("cmp.approx",{x:i}):W("cmp.pct",{pct:pt(a*100,a<.1?1:0),x:i})}}return""}function s1(n){return n.globalKill>.2?5:n.blastR>60||n.globalKill>.01?4:n.blastR>4?3:n.blastR>.5||n.lightR>5?2:1}function ua(n){return n<.001?`${pt(n*1e6,1)} t TNT`:n<1?`${pt(n*1e3,1)} kt TNT`:n<1e3?`${pt(n,1)} Mt TNT`:n<1e6?`${pt(n/1e3,1)} Gt TNT`:n<1e9?`${pt(n/1e6,n<1e7?1:0)} Tt TNT`:`${pt(n/1e9,1)} Pt TNT`}function qt(n){return n<=0?"—":n<1?`${tt(n*1e3)} m`:n<100?`${pt(n,1)} km`:`${tt(n)} km`}function fo(n){if(n<1e3)return`${tt(n)} m`;const e=n/1e3;return`${pt(e,Number.isInteger(+e.toFixed(1))?0:1)} km`}function Jr(n){return n==="emp"||n==="flare"||n==="goo"?"tech":n==="quake"||n==="volcano"?"geo":n}const Qt={diameterM:1,composition:"comet",velocityKms:0,angleDeg:90},Cc=[{id:"spark",kind:"rock",spec:{diameterM:8,composition:"stony",velocityKms:18,angleDeg:45}},{id:"window",kind:"rock",spec:{diameterM:20,composition:"stony",velocityKms:19,angleDeg:20}},{id:"forest",kind:"rock",spec:{diameterM:55,composition:"stony",velocityKms:15,angleDeg:40}},{id:"iron",kind:"rock",spec:{diameterM:50,composition:"iron",velocityKms:13,angleDeg:60}},{id:"city",kind:"rock",spec:{diameterM:150,composition:"stony",velocityKms:20,angleDeg:45}},{id:"region",kind:"rock",spec:{diameterM:450,composition:"stony",velocityKms:20,angleDeg:45}},{id:"country",kind:"rock",spec:{diameterM:1500,composition:"stony",velocityKms:20,angleDeg:45}},{id:"dino",kind:"rock",spec:{diameterM:1e4,composition:"stony",velocityKms:20,angleDeg:60}},{id:"wrecker",kind:"rock",spec:{diameterM:1e5,composition:"stony",velocityKms:25,angleDeg:70}},{id:"glacier",kind:"ice",spec:{diameterM:5e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"berg",kind:"ice",spec:{diameterM:15e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"europa",kind:"ice",spec:{diameterM:4e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"core",kind:"ice",spec:{diameterM:9e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"deluge",kind:"ice",spec:{diameterM:18e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"kettle",kind:"boil",spec:{diameterM:6e4,composition:"ice",velocityKms:0,angleDeg:90},depthM:100},{id:"cauldron",kind:"boil",spec:{diameterM:6e5,composition:"ice",velocityKms:0,angleDeg:90},depthM:500},{id:"seaboil",kind:"boil",spec:{diameterM:2e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:3e3},{id:"oceanboil",kind:"boil",spec:{diameterM:6e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:4e3},{id:"planetboil",kind:"boil",spec:{diameterM:2e7,composition:"ice",velocityKms:0,angleDeg:90},depthM:11e3},{id:"sniffles",kind:"plague",spec:Qt,strain:{r0:2.5,ifr:.001,travel:.35,incubH:12,infectH:36}},{id:"redcough",kind:"plague",spec:Qt,strain:{r0:4,ifr:.02,travel:.5,incubH:10,infectH:30}},{id:"greyfever",kind:"plague",spec:Qt,strain:{r0:6,ifr:.15,travel:.6,incubH:8,infectH:24}},{id:"nightbloom",kind:"plague",spec:Qt,strain:{r0:9,ifr:.45,travel:.8,incubH:6,infectH:20}},{id:"omega",kind:"plague",spec:Qt,strain:{r0:14,ifr:.9,travel:1,incubH:4,infectH:16}},{id:"starfish",kind:"emp",spec:Qt,power:1500},{id:"darkness",kind:"emp",spec:Qt,power:3200},{id:"carrington",kind:"flare",spec:Qt,power:.35},{id:"superflare",kind:"flare",spec:Qt,power:1},{id:"goo",kind:"goo",spec:Qt,power:120},{id:"hungrygoo",kind:"goo",spec:Qt,power:1200},{id:"quake8",kind:"quake",spec:Qt,power:8},{id:"quake9",kind:"quake",spec:Qt,power:9.2},{id:"quake10",kind:"quake",spec:Qt,power:10},{id:"vei7",kind:"volcano",spec:Qt,power:7},{id:"vei8",kind:"volcano",spec:Qt,power:8}],Jn=n=>Cc.filter(e=>Jr(e.kind)===n);function r1(n){return{diameterM:Math.round(Math.min(400,Math.max(60,n*.002))),composition:"ice",velocityKms:12,angleDeg:30}}function Vs(n){const e=n/1e3;return{r:Math.min(2600,Math.max(90,e*2.4)),life:86400*(1.5+2*Math.log10(Math.max(1,e/10)))}}const o1=1335e6,l1=1e12*(226e4+4186*85),Gs={waterKm3:0,massKg:0,energyJ:0,energyMt:0,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:0,lightR:0,fireballR:0,magnitude:0,fireLife:0,globalKill:0};function c1(n){const e=Math.pow(10,.59*n-2.44),t=Math.pow(10,1.5*n+4.8);return{...Gs,kind:"quake",energyJ:t,energyMt:t/Ao,magnitude:n,lengthKm:e,thermalR:e*.3+30,lightR:e*1.5+150,fireLife:3600*12}}function u1(n){return{K:1e3*Math.pow(10,n-9),cap:40*Math.pow(10,.3*(n-9)),reach:Math.min(2e4,3e3*Math.pow(10,.5*(n-8)))}}function h1(n){const e=Math.pow(10,n-8),t=1e19*Math.pow(10,1.2*(n-7));return{...Gs,kind:"volcano",energyJ:t,energyMt:t/Ao,magnitude:5+n*.4,craterR:35*Math.pow(e,.33),blastR:120*Math.pow(e,.35),thermalR:220*Math.pow(e,.35),lightR:500*Math.pow(e,.3),fireLife:86400*3,lengthKm:1800*Math.pow(e,.3),dustTau:1*Math.pow(e,.8)}}function Fh(n,e,t=0,i,a=0){if(n==="quake")return c1(a||9);if(n==="volcano")return h1(a||8);if(n==="emp")return{...Gs,kind:n,energyMt:a>2e3?10:1.4,burstAltKm:400,blackout:a,lightR:a,indirect:.012};if(n==="flare")return{...Gs,kind:n,blackout:a,indirect:.004+.02*a};if(n==="goo")return{...Gs,kind:n,gooSpeed:a};if(n==="plague")return{kind:n,waterKm3:0,massKg:0,energyJ:0,energyMt:0,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:0,lightR:0,fireballR:0,magnitude:0,fireLife:0,globalKill:0,toll:i?qy(i):0};if(n==="ice")return{...Uh(r1(e.diameterM)),kind:n,waterKm3:Math.PI/6*(e.diameterM/1e3)**3*.917};if(n==="boil"){const s=e.diameterM/2e3,r=Math.min(o1,Math.PI*s*s*(t/1e3)*(s>500?.7:1)),o=r*l1,l=Math.min(.995,Math.pow(r/2e8,.8));return{kind:n,waterKm3:-r,massKg:r*1e12,energyJ:o,energyMt:o/Ao,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:s,lightR:s*1.3,fireballR:0,magnitude:0,fireLife:3600*(2+Math.log10(1+r)*.6),globalKill:l}}return{...Uh(e),kind:n,waterKm3:0}}function d1(n,e){if(n.kind==="rock")return s1(n);if(n.kind==="emp")return(n.blackout??0)>2500?4:3;if(n.kind==="flare")return(n.blackout??0)>.6?4:3;if(n.kind==="goo")return(n.gooSpeed??0)>500?5:4;if(n.kind==="quake")return n.magnitude>=9.8?5:n.magnitude>=9?4:3;if(n.kind==="volcano")return n.magnitude>=8?5:4;if(n.kind==="plague"){const a=n.toll??0;return a<1e-4?1:a<.01?2:a<.1?3:a<.5?4:5}const t=Math.abs(e),i=t<.5?1:t<5?2:t<50?3:t<500?4:5;return Math.max(i,n.globalKill>.2?5:n.globalKill>.01?4:1)}const bl=n=>W(`preset.${n}.name`),Oh=n=>W(`preset.${n}.blurb`),f1=[{name:"Japan Trench",pts:[[35,141.5],[38,143.5],[41,144]]},{name:"Nankai Trough",pts:[[32.5,132],[33.5,136],[34.5,138.5]]},{name:"Kuril–Kamchatka",pts:[[43,147],[47,153],[52,159],[56,163]]},{name:"Aleutian Trench",pts:[[56,-154],[54,-162],[51.5,-172],[51,179],[52,172]]},{name:"Cascadia",pts:[[40.5,-124.8],[44,-125],[48.5,-126]]},{name:"San Andreas",pts:[[33.5,-116],[35,-119.5],[36.8,-121.8],[38.5,-123.3],[40.2,-124.2]]},{name:"Central America Trench",pts:[[7.5,-83],[12.5,-89],[15.5,-95],[18.5,-104]]},{name:"Peru–Chile Trench",pts:[[-4,-81.5],[-15,-76],[-20,-71],[-33,-72.5],[-45,-76]]},{name:"Sunda Megathrust",pts:[[14,93],[5,94.5],[-2,99],[-8,107],[-10.5,118]]},{name:"Himalayan Front",pts:[[26.5,88],[27.5,85],[29,81],[33,74]]},{name:"North Anatolian Fault",pts:[[40.7,29.5],[40.8,33],[40.3,37],[39.7,40.5]]},{name:"Hellenic Arc",pts:[[36.5,20.5],[34.8,24.5],[35.5,28]]},{name:"Philippine Trench",pts:[[6,127],[10,126.5],[14,124.5]]},{name:"Tonga–Kermadec",pts:[[-15,-173],[-23,-175],[-35,-178.5]]},{name:"Alpine Fault",pts:[[-44,168.5],[-42.5,171.5]]},{name:"Makran",pts:[[25,58],[24.8,62],[24.5,66]]},{name:"Caribbean",pts:[[18.3,-77],[18.5,-73],[19.3,-66],[17,-61.5]]}],p1=[{name:"Yellowstone",lat:44.43,lon:-110.67},{name:"Toba",lat:2.6,lon:98.83},{name:"Campi Flegrei",lat:40.83,lon:14.14},{name:"Taupō",lat:-38.8,lon:175.9},{name:"Long Valley",lat:37.7,lon:-118.87},{name:"Aira",lat:31.6,lon:130.7},{name:"Tambora",lat:-8.25,lon:118},{name:"Santorini",lat:36.4,lon:25.4},{name:"Valles",lat:35.87,lon:-106.57},{name:"Kikai",lat:30.78,lon:130.28},{name:"Laacher See",lat:50.41,lon:7.27},{name:"Changbaishan",lat:41.99,lon:128.08},{name:"Cerro Galán",lat:-25.95,lon:-66.92},{name:"Katla",lat:63.63,lon:-19.05},{name:"Krakatoa",lat:-6.1,lon:105.42},{name:"Pinatubo",lat:15.14,lon:120.35},{name:"Kilimanjaro",lat:-3.07,lon:37.35}],ga=Math.PI/180;function of(n,e,t,i){const a=n*ga,s=t*ga,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-e)*ga/2)**2;return 2*6371*Math.asin(Math.min(1,Math.sqrt(r)))}function m1(n,e,t,i){const a=n*ga,s=t*ga,r=(i-e)*ga;return Math.atan2(Math.sin(r)*Math.cos(s),Math.cos(a)*Math.sin(s)-Math.sin(a)*Math.cos(s)*Math.cos(r))}function g1(n,e,t=700){let i=null;for(const a of f1)for(let s=0;s<a.pts.length-1;s++){const[r,o]=a.pts[s],[l,c]=a.pts[s+1],u=m1(r,o,l,c);for(let h=0;h<=20;h++){const d=h/20;let f=c-o;f>180?f-=360:f<-180&&(f+=360);const v=r+(l-r)*d,g=o+f*d,m=of(n,e,v,g);m<t&&(!i||m<i.d)&&(i={lat:v,lon:(g+540)%360-180,bearing:u,name:a.name,d:m})}}return i?{lat:i.lat,lon:i.lon,bearing:i.bearing,name:i.name}:null}function v1(n,e,t=900){let i=null,a=t;for(const s of p1){const r=of(n,e,s.lat,s.lon);r<a&&(a=r,i=s)}return i}function x1(n){const e=Math.abs(n);return(e<30||e>62?265:85)*ga+(Math.random()-.5)*.7}const Te=720,yt=360,ci=180/yt,Ws=Math.PI/180,Sl=Math.PI*we/180,po=6e4,y1=.015,Qn=4,lt=1440,Si=720,M1=[[41.1,29.05,-35],[40.95,28.9,-35],[40.25,26.45,-60],[40,26.2,-60],[35.95,-5.6,-280],[35.95,-5.85,-280],[55.9,12.7,-8],[55.3,10.9,-18],[54.9,10.4,-18],[12.6,43.4,-137],[12.75,43.3,-137],[45.3,36.6,-5],[1.3,103.8,-25]];class iu{elev=new Float32Array(Te*yt);pop=new Float32Array(Te*yt);hypsoH=new Float32Array(0);hypsoP=new Float32Array(0);subStart=new Int32Array(Te*yt+1);subElev=new Float32Array(0);subPop=new Float32Array(0);tsuTex;basinE=new Float32Array(lt*Si);basinTex;basinData=new Uint8Array(lt*Si);basinLevel=NaN;tsuData=new Uint16Array(Te*yt*Qn*2);slotIds=new Int32Array(Qn).fill(-1);nextSlot=0;slotT=new Array(Qn).fill(null);slotX=new Array(Qn).fill(null);constructor(){const e=fa.toHalfFloat(po);for(let t=0;t<this.tsuData.length;t+=2)this.tsuData[t]=e;this.tsuTex=new Li(this.tsuData,Te,yt*Qn,Zs,vi),this.tsuTex.magFilter=this.tsuTex.minFilter=Nt,this.tsuTex.wrapS=Vn,this.tsuTex.needsUpdate=!0,this.basinData.fill(255),this.basinTex=new Li(this.basinData,lt,Si,fs,Ii),this.basinTex.magFilter=this.basinTex.minFilter=Nt,this.basinTex.wrapS=Vn,this.basinTex.needsUpdate=!0}static async build(e,t){const i=new iu,a=3,s=1<<a,r=new Array(s*s).fill(null);await Promise.all(Array.from({length:s*s},(g,m)=>e.load(a,m%s,Math.floor(m/s)).then(p=>{r[m]=p}).catch(()=>{})));const o=(g,m)=>{const p=Math.max(-85,Math.min(85,g))*Ws,_=(m+180)/360*s,M=(1-Math.log(Math.tan(p)+1/Math.cos(p))/Math.PI)/2*s,x=Math.min(s-1,Math.max(0,Math.floor(_))),C=Math.min(s-1,Math.max(0,Math.floor(M))),w=r[C*s+x];if(!w)return 0;const T=Math.round(Math.sqrt(w.length)),k=Math.min(T-1,Math.floor((_-x)*T)),S=Math.min(T-1,Math.floor((M-C)*T));return w[S*T+k]};for(let g=0;g<yt;g++){const m=90-(g+.5)*ci;for(let p=0;p<Te;p++){const _=-180+(p+.5)*ci;i.elev[g*Te+p]=o(m,_)}}const l=180/Si;for(let g=0;g<Si;g++)for(let m=0;m<lt;m++){let p=1/0;for(let _=0;_<3;_++)for(let M=0;M<3;M++){const x=o(90-(g+(_+.5)/3)*l,-180+(m+(M+.5)/3)*l);x<p&&(p=x)}i.basinE[g*lt+m]=p}for(const[g,m,p]of M1){const _=Math.floor((90-g)/l),M=Math.floor((m+180)/l);for(let x=-1;x<=1;x++)for(let C=-1;C<=1;C++){const w=(_+x)*lt+(M+C+lt)%lt;i.basinE[w]=Math.min(i.basinE[w],p)}}const c=Ft/Te,u=[],h=[];let d=0;for(let g=0;g<yt;g++)for(let m=0;m<Te;m++){const p=g*Te+m;i.subStart[p]=u.length;for(let _=g*c;_<(g+1)*c;_++){const M=90-(_+.5)*180/fn;for(let x=m*c;x<(m+1)*c;x++){const C=t.peopleIn(_,x);if(C<=0)continue;const w=-180+(x+.5)*360/Ft;u.push(Math.max(.5,o(M,w))),h.push(C),i.pop[p]+=C,d+=C}}}i.subStart[Te*yt]=u.length,i.subElev=Float32Array.from(u),i.subPop=Float32Array.from(h);const f=Array.from(u.keys()).sort((g,m)=>u[g]-u[m]);i.hypsoH=Float32Array.from(f,g=>u[g]);let v=0;return i.hypsoP=Float32Array.from(f,g=>(v+=h[g])/Math.max(1,d)),i}peopleBelow(e,t){let i=0;for(let a=this.subStart[e];a<this.subStart[e+1];a++)this.subElev[a]<t&&(i+=this.subPop[a]);return i}updateBasins(e){const t=this.basinE,i=this.basinData;i.fill(0);const a=new Int32Array(lt*Si);let s=0,r=0;const o=180/Si;for(const[c,u]of[[0,-150],[-30,-20],[-40,80]]){const h=Math.floor((90-c)/o)*lt+Math.floor((u+180)/o);t[h]<e&&!i[h]&&(i[h]=255,a[r++]=h)}for(;s<r;){const c=a[s++],u=Math.floor(c/lt),h=c-u*lt;for(let d=0;d<4;d++){const f=d===0?u-1:d===1?u+1:u;if(f<0||f>=Si)continue;const v=d===2?(h+lt-1)%lt:d===3?(h+1)%lt:h,g=f*lt+v;i[g]||t[g]>=e||(i[g]=255,a[r++]=g)}}const l=Uint8Array.from(i);for(let c=0;c<lt*Si;c++){if(i[c])continue;const u=Math.floor(c/lt),h=c-u*lt;(u>0&&i[c-lt]||u<Si-1&&i[c+lt]||i[u*lt+(h+1)%lt]||i[u*lt+(h+lt-1)%lt])&&(l[c]=255)}i.set(l),this.basinLevel=e,this.basinTex.needsUpdate=!0}oceanReaches(e,t){if(Number.isNaN(this.basinLevel))return!0;const i=180/Si,a=Math.min(Si-1,Math.max(0,Math.floor((90-e)/i))),s=(Math.floor((t+180)/i)%lt+lt)%lt;return this.basinData[a*lt+s]>0}popBelow(e){const t=this.hypsoH;if(e<=0||!t.length)return 0;let i=0,a=t.length;for(;i<a;){const s=i+a>>1;t[s]<e?i=s+1:a=s}return i===0?0:this.hypsoP[i-1]}travel(e,t,i){const a=Te*yt,s=this.elev,r=new Float64Array(a).fill(1/0),o=new Float32Array(a),l=new Uint8Array(a);for(let g=0;g<a;g++)l[g]=s[g]<i-1?1:0;const c=g=>l[g]?Math.sqrt(9.81*Math.max(30,i-s[g]))/1e3:y1,u=new _1(a),h=Math.floor((90-e)/ci),d=Math.floor((t+180)/ci);for(let g=-3;g<=3;g++)for(let m=-3;m<=3;m++){const p=h+g;if(p<0||p>=yt)continue;const _=((d+m)%Te+Te)%Te,M=p*Te+_,x=lf(e,t,90-(p+.5)*ci,-180+(_+.5)*ci);if(x>120||!l[M])continue;const C=x/.2;C<r[M]&&(r[M]=C,u.push(M,C))}const f=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(;u.size;){const g=u.pop();if(u.last>r[g])continue;const m=r[g],p=Math.floor(g/Te),_=g%Te,M=90-(p+.5)*ci,x=Math.max(.02,Math.cos(M*Ws)),C=c(g);for(const[w,T]of f){const k=p+T;if(k<0||k>=yt)continue;const S=(_+w+Te)%Te,y=k*Te+S;if(!l[g]&&l[y])continue;const A=w*ci*Sl*x,D=T*ci*Sl,I=Math.hypot(A,D),B=m+I/(.5*(C+c(y)));B<r[y]&&(r[y]=B,o[y]=l[y]?0:o[g]+I,u.push(y,B))}}const v=new Float32Array(a);for(let g=0;g<a;g++)v[g]=Math.min(po,r[g]/60);return{T:v,x:o}}addTsunami(e,t,i,a){const{T:s,x:r}=this.travel(t,i,a),o=this.nextSlot;this.nextSlot=(o+1)%Qn,this.slotIds[o]=e,this.slotT[o]=s,this.slotX[o]=r;const l=o*Te*yt*2;for(let c=0;c<Te*yt;c++)this.tsuData[l+c*2]=fa.toHalfFloat(s[c]),this.tsuData[l+c*2+1]=fa.toHalfFloat(Math.min(6e4,r[c]));return this.tsuTex.needsUpdate=!0,{T:s,x:r}}prune(e){for(let t=0;t<Qn;t++)this.slotIds[t]>=0&&!e(this.slotIds[t])&&(this.slotIds[t]=-1,this.slotT[t]=this.slotX[t]=null)}at(e,t,i,a){const s=Math.min(yt-1,Math.max(0,Math.floor((90-i)/ci))),r=(Math.floor((a+180)/ci)%Te+Te)%Te;return{t:e[s*Te+r],x:t[s*Te+r]}}cellLat(e){return 90-(Math.floor(e/Te)+.5)*ci}cellLon(e){return-180+(e%Te+.5)*ci}cellKm(e){return ci*Sl}}function Bh(n,e){return n*Math.exp(-e/Math.max(.5,n*.15))}function zh(n,e){const t=e*60*.2;return t<=0?1:Math.min(1,(n/t)**2)}function lf(n,e,t,i){const a=n*Ws,s=t*Ws,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-e)*Ws/2)**2;return 2*we*Math.asin(Math.min(1,Math.sqrt(r)))}class _1{k;v;size=0;last=0;constructor(e){this.k=new Int32Array(e*4),this.v=new Float64Array(e*4)}push(e,t){if(this.size>=this.k.length){const a=new Int32Array(this.k.length*2);a.set(this.k),this.k=a;const s=new Float64Array(this.v.length*2);s.set(this.v),this.v=s}let i=this.size++;for(;i>0;){const a=i-1>>1;if(this.v[a]<=t)break;this.k[i]=this.k[a],this.v[i]=this.v[a],i=a}this.k[i]=e,this.v[i]=t}pop(){const e=this.k[0];this.last=this.v[0];const t=this.k[--this.size],i=this.v[this.size];let a=0;for(;;){let s=2*a+1;if(s>=this.size||(s+1<this.size&&this.v[s+1]<this.v[s]&&s++,this.v[s]>=i))break;this.k[a]=this.k[s],this.v[a]=this.v[s],a=s}return this.k[a]=t,this.v[a]=i,e}}const Br=4,Wa=6e4,Cn=180/yt,b1=Math.PI*we/180,S1=Math.PI/180;class w1{constructor(e,t,i){this.field=e,this.pop=t,this.onCity=i,this.data.fill(fa.toHalfFloat(Wa)),this.tex=new Li(this.data,Te,yt*Br,fs,vi),this.tex.magFilter=this.tex.minFilter=Nt,this.tex.wrapS=Vn,this.tex.needsUpdate=!0}goos=[];tex;data=new Uint16Array(Te*yt*Br);slotIds=new Int32Array(Br).fill(-1);get count(){return this.goos.length}add(e,t,i=0){const a=this.field,s=Te*yt,r=new Float32Array(s).fill(Wa),o=A=>a.elev[A]>-200,l=Math.min(yt-1,Math.max(0,Math.floor((90-e.lat)/Cn))),c=(Math.floor((e.lon+180)/Cn)%Te+Te)%Te,u=new Int32Array(s*4),h=new Float32Array(s*4);let d=0;const f=(A,D)=>{let I=d++;for(;I>0;){const B=I-1>>1;if(h[B]<=D)break;u[I]=u[B],h[I]=h[B],I=B}u[I]=A,h[I]=D},v=()=>{const A=u[0],D=h[0],I=u[--d],B=h[d];let j=0;for(;;){let H=2*j+1;if(H>=d||(H+1<d&&h[H+1]<h[H]&&H++,h[H]>=B))break;u[j]=u[H],h[j]=h[H],j=H}return u[j]=I,h[j]=B,[A,D]},g=l*Te+c;r[g]=0,f(g,0);const m=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(;d>0&&d<u.length-8;){const[A,D]=v();if(D>r[A])continue;const I=Math.floor(A/Te),B=A-I*Te,j=Math.max(.02,Math.cos((90-(I+.5)*Cn)*S1));for(const[H,J]of m){const G=I+J;if(G<0||G>=yt)continue;const ie=G*Te+(B+H+Te)%Te;if(!o(ie))continue;const ne=D+Math.hypot(H*j,J)*Cn*b1;ne<r[ie]&&(r[ie]=ne,f(ie,ne))}}const p=[];for(let A=0;A<s;A++)r[A]<Wa&&a.pop[A]>0&&p.push(A);p.sort((A,D)=>r[A]-r[D]);const _=Int32Array.from(p),M=(A,D)=>{const I=Math.min(yt-1,Math.max(0,Math.floor((90-A)/Cn)));return r[I*Te+(Math.floor((D+180)/Cn)%Te+Te)%Te]},x=this.pop.cities.map(A=>({city:A,d:M(A.lat,A.lon)})).filter(A=>A.d<Wa).sort((A,D)=>A.d-D.d),C=new Float32Array(s);for(const A of this.pop.cities){const D=Math.min(yt-1,Math.max(0,Math.floor((90-A.lat)/Cn)));C[D*Te+(Math.floor((A.lon+180)/Cn)%Te+Te)%Te]+=A.pop0}let w=0;for(;w<_.length&&r[_[w]]<=i;)w++;let T=0;for(;T<x.length&&x[T].d<=i;)T++;const k=this.freeSlot(),S={impactId:e.id,speed:t,t0:e.t0,dist:r,order:_,next:w,cityIn:C,cities:x,nextCity:T,slot:k};this.goos.push(S),this.slotIds[k]=e.id;const y=k*Te*yt;for(let A=0;A<s;A++)this.data[y+A]=fa.toHalfFloat(Math.min(Wa,r[A]));this.tex.needsUpdate=!0}freeSlot(){for(let i=0;i<Br;i++)if(this.slotIds[i]<0)return i;const e=this.goos.reduce((i,a)=>a.slot>=0&&(!i||a.t0<i.t0)?a:i,null),t=e.slot;return e.slot=-1,t}reach(e,t){const i=this.goos.find(a=>a.impactId===e);return i?Math.max(0,(t-i.t0)/86400*i.speed):0}update(e,t){let i=0;const a=this.pop.ruralShare();for(const s of[...this.goos]){if(!t(s.impactId)){this.remove(s);continue}const r=Math.max(0,(e-s.t0)/86400*s.speed);for(;s.next<s.order.length&&s.dist[s.order[s.next]]<=r;){const o=s.order[s.next++],l=Math.min(this.pop.ruralAlive,Math.max(0,this.field.pop[o]-s.cityIn[o])*a);this.pop.ruralAlive-=l,i+=l}for(;s.nextCity<s.cities.length&&s.cities[s.nextCity].d<=r;){const o=s.cities[s.nextCity++].city;o.alive>0&&(i+=o.alive,o.alive=0,this.onCity(o,s.impactId))}}return i}remove(e){if(this.goos.splice(this.goos.indexOf(e),1),e.slot>=0){this.slotIds[e.slot]=-1;const t=e.slot*Te*yt;this.data.fill(fa.toHalfFloat(Wa),t,t+Te*yt),this.tex.needsUpdate=!0}}clear(){for(const e of[...this.goos])this.remove(e)}}const E1=.2,Hh=2.2,Vh=.55,Gh=80;class T1{constructor(e,t){this.pop=e,this.onHit=t}pending=[];rural=[];seaLevel=()=>0;field=null;async onImpact(e){if(e.tsuK<=0)return;const t=this.seaLevel(),i=this.field?this.field.addTsunami(e.id,e.lat,e.lon,t):null,a=jt(e.lat,e.lon,1),s=[];let r=0;for(const o of this.pop.cities){const l=Math.acos(Math.max(-1,Math.min(1,a.dot(o.dir))))*we;if(l>e.tsuReach||l<e.blastR*.5)continue;let c=Hh*Math.min(e.tsuK/Math.max(l,.5),e.tsuCap),u=e.t0+l/E1;if(i&&this.field){const h=this.field.at(i.T,i.x,o.lat,o.lon);if(h.t>=po)continue;c=Bh(c*zh(l,h.t),Math.max(0,h.x-Gh)),u=e.t0+h.t*60}c<1||s.push(this.exposure(o,c).then(h=>{if(h<=0)return;const d=Math.min(.95,h*Vh);r+=o.alive*d,this.pending.push({impactId:e.id,city:o,at:u,frac:d,runup:c})}).catch(()=>{}))}await Promise.all(s),i&&this.field&&this.ruralDeaths(e,i.T,i.x,t,r)}ruralDeaths(e,t,i,a,s){const r=this.field,o=this.pop.ruralShare(),l=new Map;let c=0;for(let h=0;h<t.length;h++){if(r.pop[h]<=0||t[h]>=po)continue;const f=r.cellLat(h),v=r.cellLon(h),g=lf(e.lat,e.lon,f,v);if(g>e.tsuReach)continue;const m=Hh*Math.min(e.tsuK/Math.max(g,.5),e.tsuCap)*zh(g,t[h]);if(m<1)continue;const p=Bh(m,Math.max(0,i[h]-Gh));if(p<.5)continue;const _=r.peopleBelow(h,a+p)-(a>0?r.peopleBelow(h,a):0);if(_<=0)continue;const M=_*o*Vh,x=Math.round(t[h]/10);l.set(x,(l.get(x)??0)+M),c+=M}const u=c>0?Math.max(0,c-s)/c:0;for(const[h,d]of l)d*u>=1&&this.rural.push({impactId:e.id,at:e.t0+h*600,n:d*u})}async exposure(e,t){const i=Math.max(e.radiusKm,4),a=Math.cos(e.lat*Math.PI/180),s=Math.max(6,Math.min(11,Math.floor(Math.log2(40075*a/(2.6*i))))),r=await qd(e.lat,e.lon,s),o=this.seaLevel(),l=14;let c=0,u=0,h=0;for(let d=0;d<l;d++)for(let f=0;f<l;f++){const v=d/(l-1)*2-1,g=f/(l-1)*2-1,m=Math.hypot(v,g);if(m>1.25)continue;const p=e.lat+g*i*1.25/111.2,_=e.lon+v*i*1.25/(111.2*Math.max(.05,a)),M=Xd(r,p,_);if(M<o-3||M===0&&o>=0){h++;continue}m>1||(c++,M<o+t&&u++)}return h===0||c===0?0:u/c}update(e,t){let i=0;if(this.rural.length)for(let a=this.rural.length-1;a>=0;a--){const s=this.rural[a];if(s.at>e)continue;this.rural.splice(a,1);const r=t(s.impactId);if(!r)continue;const o=Math.round(Math.min(this.pop.ruralAlive,s.n));this.pop.ruralAlive-=o,i+=o,r.tsunamiRural=(r.tsunamiRural??0)+o}if(!this.pending.length)return i;for(this.pending.sort((a,s)=>a.at-s.at);this.pending.length&&this.pending[0].at<=e;){const a=this.pending.shift(),s=t(a.impactId);if(!s)continue;const r=Math.round(a.city.alive*a.frac);a.city.alive-=r,s.tsunamiHits={...s.tsunamiHits??{},[a.city.name]:a.frac},r>0&&this.onHit(a.city,r,a.runup,s)}return i}clear(){this.pending=[],this.rural=[]}}const cf=51e7,A1=1335e6,R1=[[-11e3,-7e3,.2],[-7e3,-6e3,1.1],[-6e3,-5e3,16.3],[-5e3,-4e3,23.3],[-4e3,-3e3,13.8],[-3e3,-2e3,4.6],[-2e3,-1e3,3],[-1e3,-200,3],[-200,-100,1.5],[-100,0,4],[0,100,3.5],[100,200,3.5],[200,500,6.5],[500,1e3,7.4],[1e3,2e3,4.5],[2e3,3e3,2.2],[3e3,4e3,1.1],[4e3,5e3,.4],[5e3,6e3,.08],[6e3,9e3,.02]],ts=-11e3,uf=9e3,Ya=5;function k1(n){let e=0;for(const[t,i,a]of R1)e+=a*Math.min(1,Math.max(0,(n-t)/(i-t)));return e/100}const is=(uf-ts)/Ya+1,gi=new Float64Array(is);{const n=(0-ts)/Ya,e=i=>cf*k1(i)*(Ya/1e3);for(let i=n+1;i<is;i++)gi[i]=gi[i-1]+e(ts+(i-.5)*Ya);for(let i=n-1;i>=0;i--)gi[i]=gi[i+1]-e(ts+(i+.5)*Ya);const t=A1/-gi[0];for(let i=0;i<is;i++)gi[i]*=t}function Ks(n){if(n<=gi[0])return ts;if(n>=gi[is-1])return uf+(n-gi[is-1])/cf*1e3;let e=0,t=is-1;for(;t-e>1;){const i=e+t>>1;gi[i]<=n?e=i:t=i}return ts+(e+(n-gi[e])/(gi[t]-gi[e]))*Ya}const wl=[[0,0],[10,.11],[50,.25],[100,.33],[200,.45],[500,.68],[1e3,.84],[2e3,.95],[3e3,.99],[5e3,1]];function C1(n){if(n<=0)return 0;for(let e=1;e<wl.length;e++){const[t,i]=wl[e];if(n<=t){const[a,s]=wl[e-1];return s+(i-s)*(n-a)/(t-a)}}return 1}const P1=2*3600,L1=7;class D1{targetKm3=0;currentKm3=0;level=0;get targetLevel(){return Ks(this.targetKm3)}get settling(){return this.targetKm3!==this.currentKm3}add(e){this.targetKm3+=e}snap(e=this.targetKm3){this.targetKm3=e,this.currentKm3=e,this.level=Ks(e)}update(e,t=0){if(e<=0||this.currentKm3===this.targetKm3)return;const i=this.targetKm3-this.currentKm3,a=Math.max(e/P1,t/L1),s=this.currentKm3+i*(1-Math.exp(-a));this.currentKm3=Math.abs(this.targetKm3-s)<Math.max(1,Math.abs(this.targetKm3)*.005)?this.targetKm3:s,this.level=Ks(this.currentKm3)}}function mo(n){const e=n>.05?"+":n<-.05?"−":"±",t=Math.abs(n);return`${e}${t>=10?tt(t):pt(t,1)} °C`}function Hi(n){const e=n>.005?"+":n<-.005?"−":"±",t=Math.abs(n),i=t>=1e3?`${pt(t/1e3,1)} km`:t>=10?`${tt(t)} m`:t>=.1?`${pt(t,1)} m`:`${tt(t*100)} cm`;return`${e}${i}`}const Wh=.5,Is=.5;class js{constructor(e,t){this.pop=e,this.onFlooded=t}samples=new Map;coastal=new Set;loading=!1;applied=new Map;ruralLevel=0;underwater=new Set;field=null;load(){if(!this.loading){this.loading=!0;for(const e of this.pop.cities)this.sampleCity(e).then(t=>{t.length&&this.samples.set(e.name,t)}).catch(()=>{})}}async sampleCity(e){const t=await qd(e.lat,e.lon,8),i=Math.max(e.radiusKm,3),a=Math.max(.05,Math.cos(e.lat*Math.PI/180)),s=[],r=11;let o=0;for(let l=0;l<r;l++)for(let c=0;c<r;c++){const u=l/(r-1)*2-1,h=c/(r-1)*2-1,d=u*u+h*h;if(d>2.25)continue;const f=Xd(t,e.lat+h*i/111.2,e.lon+u*i/(111.2*a));if(f<-3||f===0){o++;continue}d<=1&&s.push(f)}return o>0&&this.coastal.add(e),Float32Array.from(s).sort()}static below(e,t){let i=0,a=e.length;for(;i<a;){const s=i+a>>1;e[s]<t?i=s+1:a=s}return i/e.length}submerged(e,t){if(t<Is||this.field&&!this.field.oceanReaches(e.lat,e.lon))return 0;const i=this.samples.get(e.name);return i?js.below(i,t):0}update(e){if(Math.abs(e)>=Is&&this.load(),e<Is)return 0;let t=0;for(const i of this.pop.cities){const a=this.samples.get(i.name);if(!a||this.field&&!this.field.oceanReaches(i.lat,i.lon))continue;const s=this.applied.get(i.name)??0;if(e<s+Is)continue;const r=js.below(a,s),o=js.below(a,e);if(this.applied.set(i.name,e),o<=r||i.alive<1)continue;const l=Math.round(i.alive*((o-r)/Math.max(.05,1-r))*Wh);i.alive-=l,t+=l,o>=.5&&!this.underwater.has(i.name)&&(this.underwater.add(i.name),this.onFlooded(i,Math.round(i.pop0-i.alive)))}if(e>=this.ruralLevel+Is){const i=o=>this.field?this.field.popBelow(o):C1(o),a=i(this.ruralLevel),s=i(e),r=Math.round(this.pop.ruralAlive*((s-a)/Math.max(.05,1-a))*Wh);this.pop.ruralAlive-=r,t+=r,this.ruralLevel=e}return t}reset(){this.applied.clear(),this.underwater.clear(),this.ruralLevel=0}serialize(){return{r:this.ruralLevel,c:Object.fromEntries(this.applied),u:[...this.underwater]}}restore(e){this.ruralLevel=e.r??0,this.applied=new Map(Object.entries(e.c??{})),this.underwater=new Set(e.u??[])}}const I1=3*86400,U1=6,N1=1.5*365*86400,Kh=1e5;function F1(n,e){return n>0?Math.pow(n/2e5,.8)*(e?.4:1):0}class O1{inj=[];tau=0;add(e,t){const i=F1(e,t);i>=.005&&this.inj.push({tau:i,age:0,spread:0})}addTau(e){e>=.005&&this.inj.push({tau:e,age:0,spread:0})}update(e,t){let i=0;for(let a=this.inj.length-1;a>=0;a--){const s=this.inj[a];s.age+=e,s.spread=Math.max(1-Math.exp(-s.age/I1),Math.min(1,s.spread+t/U1));const r=s.tau*s.spread*Math.exp(-s.age/N1);if(r<.002&&s.spread>=1){this.inj.splice(a,1);continue}i+=r}this.tau=i}get sunlight(){return Math.exp(-this.tau)}serialize(){return this.inj.map(e=>[e.tau,Math.round(e.age),e.spread])}restore(e){this.inj=Array.isArray(e)?e.map(([t,i,a])=>({tau:t,age:i,spread:a})):[],this.update(0,0)}reset(){this.inj=[],this.tau=0}}const B1=20*86400,z1=3*365*86400,H1=365*86400,El=295e5,jh=.917;class V1{dT=0;vapour=0;melted=0;target(e){const t=-22*(1-Math.exp(-e*.8)),i=9*Math.log2(1+this.vapour/3e5);return t+i}addVapour(e){e>0&&(this.vapour+=e)}update(e,t){if(e<=0||(this.dT+=(this.target(t)-this.dT)*(1-Math.exp(-e/B1)),Math.abs(this.dT)<1e-4&&(this.dT=0),this.vapour*=Math.exp(-e/z1),this.vapour<1&&(this.vapour=0),this.dT<=1.5||this.melted>=El))return 0;const i=3e4*Math.pow(this.dT-1.5,1.6),a=Math.min(El-this.melted,i*e/H1);return this.melted+=a,a*jh}get meltWaterKm3(){return this.melted*jh}get meltShare(){return this.melted/El}get steamCover(){return 1-Math.exp(-this.vapour/4e6)}serialize(){return{t:+this.dT.toFixed(3),v:Math.round(this.vapour),m:Math.round(this.melted)}}restore(e){const t=e&&typeof e=="object"?e:{};this.dT=t.t??0,this.vapour=t.v??0,this.melted=t.m??0}reset(){this.dT=0,this.vapour=0,this.melted=0}}const hf={low:{dpr:1,bloom:!1,splitPx:560,cloudSteps:.6},medium:{dpr:1.5,bloom:!0,splitPx:460,cloudSteps:.8},high:{dpr:2,bloom:!0,splitPx:380,cloudSteps:1}},qh=["low","medium","high"],df="drchaos.quality";function G1(){try{const n=localStorage.getItem(df);if(n==="auto"||n==="low"||n==="medium"||n==="high")return n}catch{}return"auto"}function W1(n){try{localStorage.setItem(df,n)}catch{}}function ff(){const n=navigator,e=n.hardwareConcurrency??4,t=n.deviceMemory??8,i=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,a=Math.min(screen.width,screen.height)<600;return t<=2||e<=2?"low":i||a||t<=4||e<=4?"medium":"high"}function K1(n){const e=qh.indexOf(n);return e>0?qh[e-1]:null}class j1{samples=[];t=0;cooldown=10;tick(e){if(this.t+=e,this.cooldown>0)return this.cooldown-=e,this.t=0,this.samples=[],!1;if(document.hidden||(this.samples.push(e),this.t<4))return!1;const t=this.samples.sort((a,s)=>a-s),i=t[Math.floor(t.length/2)];return this.samples=[],this.t=0,i>1/28?(this.cooldown=12,!0):!1}}let Us=null;function nr(){if(Us)return Us;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.15,"rgba(255,240,210,0.85)"),t.addColorStop(.4,"rgba(255,170,80,0.3)"),t.addColorStop(1,"rgba(255,120,40,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Us=new Ac(n),Us.colorSpace=It,Us}function q1(n,e,t,i){const a=new st({side:ii,transparent:!0,blending:Wt,depthWrite:!1,uniforms:{uSunDir:n,uCamAlt:e,uDayAlways:t,...i},vertexShader:`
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
      }`}),s=new Rt(new Jc(we*1.028,128,64),a);return s.renderOrder=1,s}function X1(n=6e3){const e=new Float32Array(n*3),t=new Float32Array(n*3),i=new P,a=new ve;for(let l=0;l<n;l++){i.randomDirection().multiplyScalar(2e6),e.set([i.x,i.y,i.z],l*3);const c=Math.random();a.setHSL(c<.7?.6:.08,.4*Math.random(),.6+.4*Math.random());const u=Math.pow(Math.random(),3)*1.2+.15;t.set([a.r*u,a.g*u,a.b*u],l*3)}const s=new kt;s.setAttribute("position",new it(e,3)),s.setAttribute("color",new it(t,3));const r=new st({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:1}},vertexShader:`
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
      }`}),o=new Qs(s,r);return o.frustumCulled=!1,o}function Y1(n){return new st({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uAge:{value:0},uScale:{value:1},uPxScale:{value:800},uSun:{value:1},uFade:{value:1},uEmber:{value:new P(2.5,.9,.2)}},vertexShader:`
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
      }`})}const Xh=15e5;function $1(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.42,"rgba(255,252,240,1)"),t.addColorStop(.5,"rgba(255,230,190,0.6)"),t.addColorStop(.62,"rgba(255,200,140,0.08)"),t.addColorStop(1,"rgba(255,180,120,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=new Ac(n);i.colorSpace=It;const a=new Ma(new Gn({map:i,color:new ve(4,3.8,3.4),blending:Wt,depthWrite:!1,transparent:!0,fog:!1})),s=document.createElement("canvas");s.width=s.height=128;const r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,250,0.9)"),o.addColorStop(.12,"rgba(255,250,235,0.45)"),o.addColorStop(.35,"rgba(255,240,215,0.12)"),o.addColorStop(1,"rgba(255,235,210,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);const l=new Ac(s);l.colorSpace=It;const c=new Ma(new Gn({map:l,color:new ve(1.3,1.2,1.05),blending:Wt,depthWrite:!1,transparent:!0,fog:!1})),u=new Pi;u.add(c,a),u.renderOrder=-1;const h=Xh*.028,d=new ve;return{group:u,place(f,v,g){u.position.copy(f).addScaledVector(v,Xh);const m=Math.max(.05,g);a.scale.setScalar(h),c.scale.setScalar(h*5*(.6+.4*m)),a.material.opacity=Math.min(1,.15+m),d.setRGB(1.3,1.2*(.6+.4*m),1.05*(.35+.65*m)),c.material.color.copy(d),c.material.opacity=.25+.5*m}}}const Z1=new P(0,1,0),Pn=1.3,J1=2.6;function Q1(n){return Math.min(20,Math.max(8,4+4*Math.log10(Math.max(1,n))))}class Tl{constructor(e,t,i,a="heat"){this.radiusKm=t,this.onImpact=i,this.tint=a,this.up=e.clone().normalize(),this.group.position.copy(e),this.burn=a==="bio"?J1:Q1(t),this.mat=new st({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uA:{value:0},uBio:{value:a==="bio"?1:0},uT:{value:0},uSeed:{value:this.seed}},vertexShader:`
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
        }`});const s=new er(1,1,1,24,1,!0);s.translate(0,.5,0);const r=new Ki().setFromUnitVectors(Z1,this.up);if(this.core=new Rt(s,this.mat),this.core.quaternion.copy(r),this.group.add(this.core),this.glow=new Ma(new Gn({map:nr(),color:a==="bio"?new ve(.8,2.6,.6):new ve(3,1.6,.7),blending:Wt,depthWrite:!1,transparent:!0})),this.group.add(this.glow),this.flare=new Ma(new Gn({map:nr(),color:new ve(4,3,2),blending:Wt,depthWrite:!1,transparent:!0})),this.flare.visible=!1,this.group.add(this.flare),a==="heat"){this.steamMat=new st({transparent:!0,depthWrite:!1,blending:da,uniforms:{uA:{value:0},uT:{value:0},uSeed:{value:this.seed}},vertexShader:`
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
          }`});const o=new er(.45,1,1,32,1,!0);o.translate(0,.5,0),this.steam=new Rt(o,this.steamMat),this.steam.quaternion.copy(r),this.steam.visible=!1,this.group.add(this.steam)}}group=new Pi;duration=Pn;done=!1;t=0;mat;core;glow;flare;steam=null;steamMat=null;up;burn;seed=Math.random()*100;get progress(){return this.done?1:Math.min(1,this.t/Pn)}update(e,t,i){this.t+=e;const a=this.t,s=i.position.distanceTo(this.group.position),r=Math.max(Math.min(this.radiusKm*.04,60),s*(this.tint==="bio"?.0022:.004)),o=a-Pn;let l,c=r;if(a<Pn)l=.25+.5*(a/Pn)+.15*Math.sin(a*40),c=r*(.3+.7*a/Pn);else if(this.tint==="bio")l=Math.max(0,1-o/this.burn);else{const d=this.burn-o;l=(.9+.1*Math.sin(a*53)*Math.sin(a*17.3)+.06*Math.sin(a*3.1))*(d>.5?1:Math.max(0,d/.5)),c=r*(1+.12*Math.sin(a*2.3)+.05*Math.sin(a*31))*(d>.8?1:Math.max(.05,d/.8))}this.mat.uniforms.uA.value=l,this.mat.uniforms.uT.value=a;const u=Math.max(3e3,s*2);if(this.core.scale.set(c,u,c),this.glow.scale.setScalar(c*(6+3*Math.sin(a*25))*Math.min(1,l*1.5)),this.glow.position.copy(this.up).multiplyScalar(c*.5),this.tint==="heat"&&o>0){const d=this.burn-o,f=Math.min(1,o/2),v=d<.4&&d>0?1+(.4-d)*6:1;if(this.flare.visible=d>0,this.flare.scale.setScalar(Math.max(r*10,this.radiusKm*.25)*f*(.9+.2*Math.sin(a*19))*v),this.flare.material.opacity=Math.min(1,l*.8*v),this.steam&&this.steamMat){const g=Math.min(1,o/Math.max(3,this.burn*.6)),m=Math.max(r*4,this.radiusKm*.12);this.steam.visible=!0,this.steam.scale.set(m*(.6+.4*g),Math.max(m*1.2,Math.min(this.radiusKm*.5,300))*(.3+.7*g),m*(.6+.4*g)),this.steamMat.uniforms.uA.value=Math.min(1,o/1.5)*(d>0?1:Math.max(0,1+d/2.5)),this.steamMat.uniforms.uT.value=a}}!this.done&&a>=Pn&&(this.done=!0,this.onImpact());const h=this.tint==="heat"?2.5:0;return a<Pn+this.burn+h}get burnSeconds(){return this.burn}dispose(){this.group.removeFromParent(),this.core.geometry.dispose(),this.mat.dispose(),this.glow.material.dispose(),this.flare.material.dispose(),this.steam&&(this.steam.geometry.dispose(),this.steamMat?.dispose())}}const wi=512,hn=256;class eM{texture;data=new Uint8Array(wi*hn*4);sick=new Float32Array(wi*hn);dead=new Float32Array(wi*hn);reach=new Float32Array(wi*hn);dirty=!1;constructor(){this.texture=new Li(this.data,wi,hn,ei,Ii),this.texture.magFilter=this.texture.minFilter=Nt,this.texture.wrapS=Vn,this.texture.needsUpdate=!0}update(e){this.sick.fill(0),this.dead.fill(0),this.reach.fill(0);let t=!1;if(e.nodes.forEach((i,a)=>{const s=e.levels(a);if(s.sick<1e-6&&s.dead<1e-4)return;t=!0;const r=Math.min(1,Math.sqrt(s.sick)*2.4),o=Math.min(1,Math.sqrt(s.dead)*1.5),l=(140+75*Math.sqrt(i.city.pop0/1e6))*1.9,{lat:c,lon:u}=i.city,h=l/111.2*(hn/180),d=l/(111.2*Math.max(.15,Math.cos(c*Math.PI/180)))*(wi/360),f=(c+90)/180*hn,v=(u+180)/360*wi;for(let g=Math.floor(f-h);g<=Math.ceil(f+h);g++)if(!(g<0||g>=hn))for(let m=Math.floor(v-d);m<=Math.ceil(v+d);m++){const p=(m-v)/d,_=(g-f)/h,M=p*p+_*_;if(M>1)continue;const x=1-Math.sqrt(M),C=M*3.61,w=C<1?(1-C)*(1-C):0,T=(m%wi+wi)%wi,k=g*wi+T;this.sick[k]=Math.max(this.sick[k],r*w),this.dead[k]=Math.max(this.dead[k],o*w),this.reach[k]=Math.max(this.reach[k],Math.min(1,r*3+.25*Math.min(1,r*20))*x)}}),!(!t&&!this.dirty)){for(let i=0;i<wi*hn;i++)this.data[i*4]=this.sick[i]*255,this.data[i*4+1]=this.dead[i]*255,this.data[i*4+2]=this.reach[i]*255;this.texture.needsUpdate=!0,this.dirty=t}}}class tM{group=new Pi;arcs=[];add(e,t,i){const s=new Float32Array(192),r=new Float32Array(64),o=e.clone().normalize(),l=t.clone().normalize(),c=Math.acos(Math.max(-1,Math.min(1,o.dot(l)))),u=Math.min(700,c*we*.1),h=new P;for(let g=0;g<64;g++){const m=g/63,p=Math.sin(c)||1;h.copy(o).multiplyScalar(Math.sin((1-m)*c)/p).addScaledVector(l,Math.sin(m*c)/p).normalize(),h.multiplyScalar(we+5+u*4*m*(1-m)),s.set([h.x,h.y,h.z],g*3),r[g]=m}const d=new kt;d.setAttribute("position",new it(s,3)),d.setAttribute("aT",new it(r,1));const f=new st({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uAge:{value:0}},vertexShader:`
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
        }`}),v=new Hx(d,f);for(v.frustumCulled=!1,this.group.add(v),this.arcs.push({line:v,mat:f,born:i});this.arcs.length>40;)this.remove(0)}remove(e){const t=this.arcs[e];t.line.removeFromParent(),t.line.geometry.dispose(),t.mat.dispose(),this.arcs.splice(e,1)}update(e){for(let t=this.arcs.length-1;t>=0;t--){const i=e-this.arcs[t].born;this.arcs[t].mat.uniforms.uAge.value=i,i>7&&this.remove(t)}}clear(){for(;this.arcs.length;)this.remove(0)}}const Yh=new P(0,1,0),zr=160,Ns=140;class $h{constructor(e,t,i,a,s,r,o){this.burstAltKm=t,this.diameterM=i,this.onImpact=r;const l=e.clone().normalize(),c=s.position.distanceTo(e),u=Math.min(14e3,Math.max(25,c*.9)),h=new P().setFromMatrixColumn(s.matrixWorld,0),d=h.addScaledVector(l,-h.dot(l));d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize().applyAxisAngle(l,(Math.random()-.5)*1.2).multiplyScalar(Math.random()<.5?-1:1);const f=(35+Math.random()*20)*(Math.PI/180),v=l.clone().multiplyScalar(Math.cos(f)).addScaledVector(d,Math.sin(f)).normalize();this.end=e.clone().addScaledVector(l,t),this.start=this.end.clone().addScaledVector(v,u),this.dir=this.end.clone().sub(this.start).normalize(),this.duration=1.5+.45*Math.log10(u/25+1),this.origin=e.clone(),this.group.position.copy(this.origin);const g=a==="ice"||a==="comet",m=g?new ve(.6,.8,1):a==="iron"?new ve(.35,.33,.32):new ve(.3,.25,.2),p=new tr(1,2),_=p.attributes.position;for(let T=0;T<_.count;T++){const k=new P().fromBufferAttribute(_,T);k.multiplyScalar(.75+Math.random()*.4),_.setXYZ(T,k.x,k.y,k.z)}p.computeVertexNormals(),this.rock=new Rt(p,new Wx({color:m,roughness:g?.5:.95,emissive:g?new ve(.35,.6,.9):new ve(.8,.25,.05),emissiveIntensity:0})),this.group.add(this.rock);const M=g?new ve(1.5,2.2,3.2):new ve(3,2,1.2);this.glow=new Ma(new Gn({map:nr(),color:M,blending:Wt,depthWrite:!1,transparent:!0})),this.group.add(this.glow),this.trailMat=new st({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uHeat:{value:0},uIce:{value:g?1:0},uT:{value:0},uSeed:{value:Math.random()*50}},vertexShader:`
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
        }`});const x=new er(1,1.6,1,20,1,!0);x.translate(0,-.5,0),this.trail=new Rt(x,this.trailMat),this.group.add(this.trail);const C=new kt;C.setAttribute("position",new it(new Float32Array(zr*3),3)),C.setAttribute("aAge",new it(this.smokeAge,1)),C.setAttribute("aSize",new it(new Float32Array(zr),1)),C.setDrawRange(0,0),this.smokeMat=new st({transparent:!0,depthWrite:!1,uniforms:{uPx:{value:800},uNow:{value:0},uSmoke:{value:g?new ve(.88,.92,.96):new ve(.75,.72,.7)}},vertexShader:`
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
        }`}),this.smoke=new Qs(C,this.smokeMat),this.smoke.frustumCulled=!1,this.group.add(this.smoke);const w=new kt;if(w.setAttribute("position",new it(this.sparkPos,3)),w.setAttribute("aLife",new it(this.sparkLife,1)),this.sparkMat=new st({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uSize:{value:3},uIce:{value:g?1:0}},vertexShader:`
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
        }`}),this.sparks=new Qs(w,this.sparkMat),this.sparks.frustumCulled=!1,this.group.add(this.sparks),o){const T=new P().crossVectors(l,d).normalize(),k=new Gn({map:nr(),color:M,blending:Wt,depthWrite:!1,transparent:!0});for(let S=0;S<o.count;S++){const y=Math.sqrt(Math.random())*.9,A=Math.random()*Math.PI*2,D=l.clone().applyAxisAngle(d,y*o.fieldR*Math.cos(A)/we).applyAxisAngle(T,y*o.fieldR*Math.sin(A)/we).multiplyScalar(we),I=D.clone().addScaledVector(D.clone().normalize(),Math.max(0,t*.5)).sub(this.origin),B=I.clone().addScaledVector(v,u*(.85+.3*Math.random())),j=new Rt(x,this.trailMat),H=new Ma(k);j.visible=H.visible=!1,this.group.add(j,H),this.frags.push({start:B,end:I,arrive:this.duration+y*3.5*(.7+.3*Math.random()),size:.3+.7*Math.random(),trail:j,glow:H,landed:!1})}}}group=new Pi;rock;glow;trail;trailMat;smoke;smokeMat;smokeCount=0;smokeAge=new Float32Array(zr);start;end;dir;t=0;duration;done=!1;origin;lastPuff=-1;frags=[];sparks;sparkMat;sparkPos=new Float32Array(Ns*3);sparkVel=new Float32Array(Ns*3);sparkLife=new Float32Array(Ns);sparkNext=0;updateFragments(e){const t=new Ki().setFromUnitVectors(Yh,this.dir);for(const i of this.frags){if(i.landed)continue;const a=Math.min(1,(this.t-(i.arrive-this.duration))/this.duration);if(a<0)continue;const s=a*a*(.6+.4*a),r=i.start.clone().lerp(i.end,s),o=r.clone().add(this.origin).length()-we,l=1-Math.min(1,Math.max(0,(o-20)/120)),c=Math.max(this.diameterM/2e3*.08,e.position.distanceTo(r.clone().add(this.origin))*.0022)*i.size;i.glow.visible=i.trail.visible=!0,i.glow.position.copy(r),i.glow.scale.setScalar(c*(5+8*l)),i.trail.position.copy(r),i.trail.quaternion.copy(t),i.trail.scale.set(c*.8,c*(20+40*l),c*.8),a>=1&&(i.landed=!0,i.glow.visible=i.trail.visible=!1)}}emitSparks(e,t,i,a){const s=Math.round(a*90*i);for(let r=0;r<s;r++){const o=this.sparkNext;this.sparkNext=(o+1)%Ns;const l=new P().randomDirection().multiplyScalar(t*.6);this.sparkPos.set([e.x+l.x,e.y+l.y,e.z+l.z],o*3);const c=this.dir.clone().multiplyScalar(-t*(2+4*Math.random())).add(new P().randomDirection().multiplyScalar(t*2.2));this.sparkVel.set([c.x,c.y,c.z],o*3),this.sparkLife[o]=.6+.4*Math.random()}}stepSparks(e,t,i){let a=!1;for(let r=0;r<Ns;r++)if(!(this.sparkLife[r]<=0)){a=!0,this.sparkLife[r]=Math.max(0,this.sparkLife[r]-e*1.4);for(let o=0;o<3;o++)this.sparkPos[r*3+o]+=this.sparkVel[r*3+o]*e}if(this.sparks.visible=a,!a)return;this.sparks.geometry.attributes.position.needsUpdate=!0,this.sparks.geometry.attributes.aLife.needsUpdate=!0;const s=i.position.distanceTo(this.group.position);this.sparkMat.uniforms.uSize.value=Math.min(9,Math.max(2.5,t/800*4*Math.min(2,2e3/Math.max(s,1))))}get progress(){return this.done?1:Math.min(1,this.t/this.duration)}update(e,t,i,a){if(this.smokeMat.uniforms.uNow.value=t,this.smokeMat.uniforms.uPx.value=a,this.trailMat.uniforms.uT.value=t,this.stepSparks(e,a,i),this.done)return this.t+=e,this.updateFragments(i),t-this.lastPuff<60;this.t+=e,this.updateFragments(i);const s=Math.min(1,this.t/this.duration),r=s*s*(.6+.4*s),o=this.start.clone().lerp(this.end,r),l=o.clone().sub(this.origin),c=o.length()-we,u=i.position.distanceTo(o),h=this.diameterM/2e3,d=Math.max(h,u*.0035);this.rock.position.copy(l),this.rock.scale.setScalar(d),this.rock.rotation.x+=e*2,this.rock.rotation.y+=e*1.3;const f=1-Math.min(1,Math.max(0,(c-20)/120)),v=.55+.75*f;this.rock.material.emissiveIntensity=v*1.5,this.glow.position.copy(l),this.glow.scale.setScalar(d*(4+8*v));const g=new Ki().setFromUnitVectors(Yh,this.dir);this.trail.position.copy(l),this.trail.quaternion.copy(g);const m=1+.08*Math.sin(t*37)+.05*Math.sin(t*61),p=d*(34+60*f)*m;if(this.trail.scale.set(d*1.05*m,p,d*1.05*m),this.trailMat.uniforms.uHeat.value=v,this.emitSparks(l,d,v,e),f>.05&&t-this.lastPuff>.03&&this.smokeCount<zr){const _=this.smoke.geometry.attributes.position,M=this.smoke.geometry.attributes.aSize;_.setXYZ(this.smokeCount,l.x,l.y,l.z),this.smokeAge[this.smokeCount]=t,M.setX(this.smokeCount,Math.max(h*3,d*1.2)),this.smokeCount++,_.needsUpdate=!0,M.needsUpdate=!0,this.smoke.geometry.attributes.aAge.needsUpdate=!0,this.smoke.geometry.setDrawRange(0,this.smokeCount),this.lastPuff=t}return s>=1&&(this.done=!0,this.lastPuff=t,this.rock.visible=this.glow.visible=this.trail.visible=!1,this.onImpact()),this.burstAltKm,!0}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{const t=e;t.geometry?.dispose(),t.material?.dispose?.()})}}function pf(n){const e=Math.min(1500,Math.max(.8,25*Math.pow(Math.max(n,1e-7),.22))),t=e*(.3+.6*go(12,50,e)+.2*go(80,300,e));return{H:e,capR:t}}const iM=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,Zh=iM?22:34,Ln=5;let nM=0;class _a{constructor(e,t,i,a,s,r=!1){this.riseT=t,this.life=i,this.surface=s,this.steam=r;const o=Math.random,{H:l,capR:c}=pf(e);this.H=l*(.9+.2*o()),this.capR=c*(.88+.24*o()),this.riseT=t*(.8+.4*o()),this.capK=.8+.45*o(),this.stemK=.7+.65*o(),this.torK=.42+.1*o(),this.flare=1.5+1.4*o(),this.wind=o()*Math.PI*2,this.leanK=.05+.2*o(),this.seed=new P(o()*97,o()*97,o()*97);const u=new gs(1,1,1);u.translate(0,.5,0);const h=()=>Array.from({length:Ln},()=>new je);this.mat=new st({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:ji,uniforms:{uCam:{value:new P},uSize:{value:new P(1,1,1)},uOff:{value:new P},uMA:{value:h()},uMB:{value:h()},uMC:{value:h()},uMD:{value:h()},uMN:{value:1},uSteps:{value:Math.round(Zh*_a.quality)},uNoiseS:{value:1},uHot:{value:1},uSeed:{value:this.seed.clone()},uAge:{value:0},uSun:{value:new P(0,1,0)},uDay:{value:1},uDust:{value:r?new P(.93,.95,.98):a?new P(.74,.76,.8):new P(.4,.34,.29)}},vertexShader:`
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
        uniform vec4 uMA[${Ln}], uMB[${Ln}], uMC[${Ln}], uMD[${Ln}];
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
          for (int i = 0; i < ${Ln}; i++) {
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
              for (int k = 0; k < ${Ln}; k++) {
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
        }`}),this.mesh=new Rt(u,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}static quality=1;mesh;mat;H;capR;baseY=0;id=nM++;inv=new dt;frame=new dt;cam=new P;A=new je;B=new je;C=new je;D=new je;age=0;cR=1;leanL=0;capK;stemK;torK;flare;wind;leanK;seed;update(e,t,i,a){const s=this.mat.uniforms;this.age=e;const r=1-Math.exp(-e/this.riseT*2.2),o=1+.35*Math.max(0,e-this.riseT)/this.life,l=this.cR=this.capR*(.3+.7*r)*o,c=l*.36*this.capK,u=l*.5+(this.H-c-l*.5)*r,h=1-Math.min(1,Math.max(0,(e-this.life*.55)/(this.life*.45)));return this.A.set(0,0,0,l),this.B.set(u,c,l*.16*this.stemK,this.surface?l*1.15*go(0,.6,r):0),this.leanL=l*this.leanK*r,this.C.set(Math.cos(this.wind)*this.leanL,Math.sin(this.wind)*this.leanL,this.torK,this.flare),this.D.set(this.steam?0:Math.exp(-e/(this.riseT*.22)),h,this.H*.035,0),this.D.w=Math.max(l*1.3+this.leanL,this.B.w+l*.25),s.uSun.value.copy(i),s.uDay.value=a,this.mesh.parent.updateMatrixWorld(),this.frame.copy(this.mesh.parent.matrixWorld).multiply(new dt().makeTranslation(0,this.baseY,0)),this.inv.copy(this.frame).invert(),this.cam.copy(t.position).applyMatrix4(this.inv),this.draw([{c:this,p:new P}]),h>0}draw(e){const t=this.mat.uniforms,i=new P(1/0,1/0,1/0),a=new P(-1/0,-1/0,-1/0);let s=0;e.forEach(({c:u,p:h},d)=>{t.uMA.value[d].set(h.x,h.y,h.z,u.cR),t.uMB.value[d].copy(u.B),t.uMC.value[d].copy(u.C),t.uMD.value[d].copy(u.D);const f=Math.max(u.cR*1.3+Math.hypot(u.C.x,u.C.y),u.B.w+u.cR*.25);t.uMD.value[d].w=f,s=Math.max(s,u.D.x),i.min(new P(h.x-f,h.y-f*f/(2*6371)-u.D.z-u.cR*.03,h.z-f)),a.max(new P(h.x+f,h.y+u.B.x+u.B.y*1.4+u.cR*.3,h.z+f))}),t.uMN.value=e.length,t.uHot.value=s,t.uSteps.value=Math.round(Math.min(64,Zh*_a.quality*(1+.25*(e.length-1))));const r=t.uSize.value.subVectors(a,i),o=t.uOff.value.set((i.x+a.x)/2,i.y,(i.z+a.z)/2);this.mesh.position.set(o.x,o.y+this.baseY,o.z),this.mesh.scale.copy(r),t.uNoiseS.value=this.cR*.32,t.uAge.value=this.age,t.uCam.value.copy(this.cam);const l=this.cam,c=l.x>i.x&&l.x<a.x&&l.z>i.z&&l.z<a.z&&l.y>i.y&&l.y<a.y;this.mat.side=c?ii:ji,this.mat.depthTest=!c,this.mesh.visible=!0}static link(e){if(e.length<2)return;const t=[...e].sort((s,r)=>r.life-r.age-(s.life-s.age)||s.id-r.id),i=new Set,a=new P;for(const s of t){if(i.has(s))continue;i.add(s);const r=[{c:s,p:new P}];for(let o=!0;o&&r.length<Ln;){o=!1;let l=null,c=1/0,u=new P;for(const h of t)if(!i.has(h)&&(a.setFromMatrixPosition(h.frame).applyMatrix4(s.inv),!(Math.abs(a.y)>Math.max(s.H,h.H))))for(const d of r){const f=Math.hypot(a.x-d.p.x,a.z-d.p.z);f<(d.c.cR+h.cR)*1.35+d.c.leanL+h.leanL&&f<c&&(l=h,c=f,u=a.clone())}l&&(i.add(l),r.push({c:l,p:u}),o=!0)}if(!(r.length<2)){for(const o of r){let l=Math.cos(s.wind)*o.c.leanL,c=Math.sin(s.wind)*o.c.leanL;for(const u of r){if(u===o)continue;const h=u.p.x-o.p.x,d=u.p.z-o.p.z,f=Math.hypot(h,d)||1,v=1-go((o.c.cR+u.c.cR)*.7,(o.c.cR+u.c.cR)*1.35,f);l+=h/f*o.c.cR*.22*v,c+=d/f*o.c.cR*.22*v}o.c.C.x=l,o.c.C.y=c}s.draw(r);for(const o of r)o.c!==s&&(o.c.mesh.visible=!1)}}}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}}function go(n,e,t){const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)}const Al=new P(0,1,0);class mf{constructor(e,t,i,a){this.r=t;const s=e.clone().normalize();this.group.position.copy(e).addScaledVector(s,t.burstAltKm),this.group.quaternion.copy(new Ki().setFromUnitVectors(Al,s)),this.scale=Math.min(600,Math.max(.4,t.blastR*.9+t.craterR*1.5)),this.fbR=Math.max(t.fireballR*2,this.scale*.07),this.life=Math.min(240,35+25*Math.log10(1+t.energyMt));const{H:r}=pf(t.energyMt);if(!(t.airburst&&t.burstAltKm>r*.6)){const o=Math.log10(1+t.energyMt),l=Math.min(35,6+5*o),c=Math.min(300,60+30*o);this.cloud=new _a(t.energyMt,l,c,i,!t.airburst,!!a),this.cloud.baseY=-t.burstAltKm,this.group.add(this.cloud.mesh),this.life=Math.max(this.life,c)}if(a&&this.addPlumes(e,t,i,a.fieldR),this.flash=new Ma(new Gn({map:nr(),color:a?new ve(3.5,4.5,6):new ve(6,5,4),blending:Wt,depthWrite:!1,depthTest:!1,transparent:!0})),this.group.add(this.flash),this.fireMat=new st({transparent:!0,depthWrite:!1,side:ji,uniforms:{uAge:{value:0},uLife:{value:Math.min(this.life,12+4*Math.log10(1+t.energyMt))},uIce:{value:a?1:0}},vertexShader:`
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
        }`}),this.fireball=new Rt(new tr(1,4),this.fireMat),this.group.add(this.fireball),this.domeMat=new st({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uA:{value:1},uAge:{value:0},uSeed:{value:Math.random()*100}},vertexShader:`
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
        }`}),this.dome=new Rt(new tr(1,4),this.domeMat),this.group.add(this.dome),!t.airburst){const o=i?120:260,l=new Float32Array(o*3),c=new Float32Array(o*4);for(let d=0;d<o;d++){const f=Math.random()*Math.PI*2,v=(30+Math.random()*50)*(Math.PI/180),g=.6+Math.random()*1.2;l.set([Math.cos(f)*Math.cos(v)*g,Math.sin(v)*g,Math.sin(f)*Math.cos(v)*g],d*3),c.set([Math.random()*.3,2+Math.random()*3,.5+Math.random(),1],d*4)}const u=new kt;u.setAttribute("position",new it(new Float32Array(o*3),3)),u.setAttribute("aVel",new it(l,3)),u.setAttribute("aParams",new it(c,4));const h=Y1();a&&h.uniforms.uEmber.value.set(1.3,1.6,2),this.embers=new Qs(u,h),this.embers.frustumCulled=!1,this.group.add(this.embers)}}group=new Pi;age=0;flash;fireball;fireMat;dome;domeMat;cloud=null;plumes=[];get clouds(){const e=this.cloud?[this.cloud]:[];for(const t of this.plumes)this.age>=t.delay&&e.push(t.cloud);return e}sunLocal=new P;invQ=new Ki;embers=null;life;scale;fbR;update(e,t,i,a,s,r){this.age+=e;const o=this.age,l=this.r,c=Math.max(l.thermalR*1.4,t*.08)*Math.min(1.5,.4+.15*Math.log10(1+l.energyMt*1e3));this.flash.scale.setScalar(c*(1+o*2)),this.flash.material.opacity=Math.exp(-o*3.5),this.flash.visible=o<2;const u=1-Math.exp(-o*2.5);this.fireball.scale.setScalar(this.fbR*(.2+.8*u)*(1+o*.01)),this.fireball.position.y=this.fbR*.3*Math.min(o,25)*.15,this.fireMat.uniforms.uAge.value=o,this.fireball.visible=o<this.fireMat.uniforms.uLife.value;const h=l.lightR*1.1*(1-Math.exp(-o/.9));this.dome.scale.setScalar(Math.max(.01,h*.6)),this.domeMat.uniforms.uA.value=.8*(1-Math.min(1,o/3)),this.domeMat.uniforms.uAge.value=o,this.dome.visible=o<3,this.cloud&&(this.invQ.copy(this.group.quaternion).invert(),this.sunLocal.copy(r).applyQuaternion(this.invQ),this.cloud.update(o,s,this.sunLocal,a));for(const d of this.plumes)d.frame.visible=o>=d.delay,d.frame.visible&&(this.invQ.copy(this.group.quaternion).multiply(d.frame.quaternion).invert(),this.sunLocal.copy(r).applyQuaternion(this.invQ),d.cloud.update(o-d.delay,s,this.sunLocal,a));for(const d of[this.embers]){if(!d)continue;const f=d.material.uniforms;f.uAge.value=o,f.uScale.value=this.scale*.6,f.uPxScale.value=i,f.uSun.value=a}return o<this.life}addPlumes(e,t,i,a){const s=e.clone().normalize(),r=new P().crossVectors(s,Math.abs(s.y)<.9?Al:new P(1,0,0)).normalize(),o=new P().crossVectors(s,r),l=this.group.quaternion.clone().invert(),c=Math.round(Math.min(7,Math.max(2,a/160))),u=Math.log10(1+t.energyMt);for(let h=0;h<c;h++){const d=.2+.6*Math.sqrt(Math.random()),f=(h+Math.random()*.7)/c*Math.PI*2,v=d*a/we,g=s.clone().multiplyScalar(Math.cos(v)).addScaledVector(r,Math.sin(v)*Math.cos(f)).addScaledVector(o,Math.sin(v)*Math.sin(f)).normalize(),m=new Pi;m.position.copy(g).multiplyScalar(we).sub(this.group.position).applyQuaternion(l),m.quaternion.copy(l).multiply(new Ki().setFromUnitVectors(Al,g));const p=t.energyMt*(.15+.5*Math.random()),_=new _a(p,Math.min(35,6+5*u),Math.min(300,60+30*u),i,!0,!0);m.add(_.mesh),m.visible=!1,this.group.add(m),this.plumes.push({frame:m,cloud:_,delay:d*3.5})}}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{const t=e;t.geometry?.dispose(),t.material?.dispose?.()})}}class aM{constructor(e,t,i){this.cities=e;const a=e.length,s=new Float32Array(a*3),r=new Float32Array(a);this.alive=new Float32Array(a).fill(1),this.dry=new Float32Array(a).fill(1),e.forEach((l,c)=>{const u=l.dir.clone().multiplyScalar(we+.3);s.set([u.x,u.y,u.z],c*3),r[c]=2.5+Math.sqrt(l.pop0/1e6)*1.1});const o=new kt;o.setAttribute("position",new it(s,3)),o.setAttribute("aSize",new it(r,1)),o.setAttribute("aAlive",new it(this.alive,1)),o.setAttribute("aDry",new it(this.dry,1)),this.mat=new st({transparent:!0,depthWrite:!1,blending:Wt,uniforms:{uOpacity:{value:1},uTime:{value:0},uSunDir:t,uDayAlways:i,uDpr:{value:1}},vertexShader:`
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
        }`}),this.points=new Qs(o,this.mat),this.points.frustumCulled=!1}points;alive;dry;mat;update(e,t,i,a){this.cities.forEach((s,r)=>{this.alive[r]=s.alive/s.pop0,this.dry[r]=a?1-Math.min(1,Math.max(0,(a(s)-.3)/.5)):1}),this.points.geometry.attributes.aAlive.needsUpdate=!0,this.points.geometry.attributes.aDry.needsUpdate=!0,this.mat.uniforms.uTime.value=e,this.mat.uniforms.uDpr.value=i,this.mat.uniforms.uOpacity.value=Math.min(1,Math.max(0,(t-250)/1500)),this.points.visible=t>250}}class sM{ctx=null;master=null;noise=null;enabled=!0;unlock(){if(this.ctx){this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.7;const t=this.ctx.createDynamicsCompressor();this.master.connect(t).connect(this.ctx.destination);const i=this.ctx.sampleRate*4;this.noise=this.ctx.createBuffer(1,i,this.ctx.sampleRate);const a=this.noise.getChannelData(0);let s=0;for(let r=0;r<i;r++)s=.97*s+.03*(Math.random()*2-1),a[r]=s*6+(Math.random()*2-1)*.15}src(){const e=this.ctx.createBufferSource();return e.buffer=this.noise,e.loop=!0,e}whoosh(e,t){if(!this.enabled||!this.ctx||!this.master)return;const i=this.ctx.currentTime,a=this.src(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=1.2,s.frequency.setValueAtTime(300,i),s.frequency.exponentialRampToValueAtTime(1800-t*1200,i+e);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.35+t*.3,i+e*.95),r.gain.exponentialRampToValueAtTime(1e-4,i+e+.05),a.connect(s).connect(r).connect(this.master),a.start(i,Math.random()*2),a.stop(i+e+.1)}sizzle(e){if(!this.enabled||!this.ctx||!this.master)return;const t=this.ctx.currentTime,i=this.src(),a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=900;const s=this.ctx.createGain(),r=this.ctx.createOscillator();r.frequency.value=13;const o=this.ctx.createGain();o.gain.value=.12,r.connect(o).connect(s.gain),s.gain.value=.22;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(1,t+.6),l.gain.setValueAtTime(1,t+e-.4),l.gain.exponentialRampToValueAtTime(1e-4,t+e),i.connect(a).connect(s).connect(l).connect(this.master);const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.value=55;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=220;const h=this.ctx.createGain();h.gain.value=.08,c.connect(u).connect(h).connect(l),i.start(t,Math.random()*2),r.start(t),c.start(t),i.stop(t+e+.05),r.stop(t+e+.05),c.stop(t+e+.05)}rewind(){if(!this.enabled||!this.ctx||!this.master)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="sawtooth",t.frequency.setValueAtTime(900,e),t.frequency.exponentialRampToValueAtTime(60,e+1.8);const i=this.ctx.createOscillator();i.frequency.value=9;const a=this.ctx.createGain();a.gain.value=60,i.connect(a).connect(t.frequency);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1800;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.18,e+.3),r.gain.exponentialRampToValueAtTime(1e-4,e+1.9),t.connect(s).connect(r).connect(this.master),t.start(e),i.start(e),t.stop(e+2),i.stop(e+2);const o=this.src(),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(2500,e),l.frequency.exponentialRampToValueAtTime(200,e+1.6);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.5,e+1.4),c.gain.exponentialRampToValueAtTime(1e-4,e+1.7),o.connect(l).connect(c).connect(this.master),o.start(e),o.stop(e+1.8)}boom(e,t){if(!this.enabled||!this.ctx||!this.master)return;const i=this.ctx.currentTime,a=Math.min(1,.25+.75*t)*(.4+.6*e),s=1.5+e*6,r=this.src(),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(2500*(.3+t),i),o.frequency.exponentialRampToValueAtTime(80,i+s);const l=this.ctx.createGain();l.gain.setValueAtTime(a,i),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o).connect(l).connect(this.master),r.start(i,Math.random()*2),r.stop(i+s);const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(70,i),c.frequency.exponentialRampToValueAtTime(28,i+s*.6);const u=this.ctx.createGain();u.gain.setValueAtTime(a*.9,i),u.gain.exponentialRampToValueAtTime(1e-4,i+s*.7),c.connect(u).connect(this.master),c.start(i),c.stop(i+s)}}const Gt=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,vo={target:Gt('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>'),time:Gt('<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3 3.5v4.2h4.2"/><path d="M12 7.5V12l3.2 2"/>'),sun:Gt('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),sound:Gt('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),mute:Gt('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),orbit:Gt('<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(-25 12 12)"/>'),help:Gt('<path d="M9.2 9a2.9 2.9 0 1 1 3.9 2.7c-.7.3-1.1.9-1.1 1.6v.7"/><circle cx="12" cy="17.6" r=".6" fill="currentColor"/><path d="M12 2.5l8.3 4.8v9.4L12 21.5l-8.3-4.8V7.3z"/>'),tune:Gt('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),asteroid:Gt('<path d="M8 5.5l5-1.5 5 3 1.5 5-2.5 5.5-6 2-5-3-1-6z"/><circle cx="10" cy="10" r="1.3"/><circle cx="14.5" cy="14" r="1.8"/>'),ice:Gt('<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>'),virus:Gt('<circle cx="12" cy="12" r="5"/><path d="M12 2.5V7M12 17v4.5M2.5 12H7M17 12h4.5M5.3 5.3l3.2 3.2M15.5 15.5l3.2 3.2M5.3 18.7l3.2-3.2M15.5 8.5l3.2-3.2"/>'),wave:Gt('<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M9 10c0-3 3-3 3-6 0 3 3 3 3 6a3 3 0 0 1-6 0z"/>'),atom:Gt('<circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'),menu:Gt('<path d="M5 7h14M5 12h14M5 17h14" stroke-width="2.2"/>'),pause:Gt('<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>'),bolt:Gt('<path d="M13.5 2.5L5 13.5h6l-1.5 8 8.5-11h-6z"/>'),volcano:Gt('<path d="M2.5 20.5h19l-6-9.5h-7z"/><path d="M8.5 11c1 1 2.2 1 3.5 0s2.5-1 3.5 0"/><path d="M12 8V5M9 6.5L7.5 4.5M15 6.5l1.5-2"/>'),skull:Gt('<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.3 3 5.3V19h9v-3.2c1.7-1 3-2.7 3-5.3A7.5 7.5 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.6" fill="currentColor"/><circle cx="15" cy="11" r="1.6" fill="currentColor"/><path d="M10.5 19v-2M13.5 19v-2"/>')};function rM(n=document){n.querySelectorAll("[data-icon]").forEach(e=>{const t=vo[e.dataset.icon];t&&(e.innerHTML=t)})}const oM={stony:["#a08670","#5a4535","#251a12"],iron:["#b7b4b0","#6b6662","#26221f"],comet:["#cfe6ff","#6f8fb5","#1c2a40"],ice:["#e6f6ff","#8ec5e8","#22445e"]};function lM(n,e,t,i){const a=n.getContext("2d"),s=n.width,r=n.height;a.clearRect(0,0,s,r);let o=i*9301+49297;const l=()=>(o=(o*9301+49297)%233280)/233280,c=s/2,u=r/2,h=s*(.2+.24*e);if(e>.35){const M=a.createRadialGradient(c,u,h*.8,c,u,h*1.7);M.addColorStop(0,`rgba(255,${t==="ice"||t==="comet"?200:110},40,${.15+e*.45})`),M.addColorStop(1,"rgba(255,60,20,0)"),a.fillStyle=M,a.fillRect(0,0,s,r)}const d=14,f=[];for(let M=0;M<d;M++){const x=M/d*Math.PI*2,C=h*(.78+l()*.3);f.push([c+Math.cos(x)*C,u+Math.sin(x)*C*.92])}a.beginPath();for(let M=0;M<d;M++){const[x,C]=f[M],[w,T]=f[(M+1)%d],k=(x+w)/2,S=(C+T)/2;M===0?a.moveTo(k,S):a.quadraticCurveTo(x,C,k,S)}a.quadraticCurveTo(f[0][0],f[0][1],(f[0][0]+f[1][0])/2,(f[0][1]+f[1][1])/2),a.closePath();const[v,g,m]=oM[t],p=a.createRadialGradient(c-h*.4,u-h*.45,h*.1,c,u,h*1.1);p.addColorStop(0,v),p.addColorStop(.55,g),p.addColorStop(1,m),a.fillStyle=p,a.fill(),a.save(),a.clip();for(let M=0;M<7;M++){const x=c+(l()-.5)*h*1.4,C=u+(l()-.5)*h*1.4,w=h*(.08+l()*.16),T=a.createRadialGradient(x+w*.3,C+w*.3,0,x,C,w);T.addColorStop(0,"rgba(0,0,0,0.45)"),T.addColorStop(.8,"rgba(0,0,0,0.2)"),T.addColorStop(1,"rgba(255,255,255,0.12)"),a.fillStyle=T,a.beginPath(),a.arc(x,C,w,0,Math.PI*2),a.fill()}const _=a.createLinearGradient(c+h,u+h,c,u);_.addColorStop(0,`rgba(255,120,30,${.25+e*.5})`),_.addColorStop(.5,"rgba(255,60,10,0)"),a.fillStyle=_,a.fillRect(0,0,s,r),a.restore()}function cM(n,e,t){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);let r=t*7919+104729;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s*.58,u=a*(.16+.3*e),h=i.createRadialGradient(l,c,u*.1,l,c,u*1.25);h.addColorStop(0,"rgba(255,230,170,0.95)"),h.addColorStop(.35,"rgba(255,120,40,0.85)"),h.addColorStop(.75,"rgba(60,90,120,0.75)"),h.addColorStop(1,"rgba(20,40,70,0)"),i.fillStyle=h,i.beginPath(),i.ellipse(l,c,u*1.25,u*.62,0,0,Math.PI*2),i.fill();for(let f=0;f<10+e*14;f++){const v=o()*Math.PI*2,g=Math.sqrt(o())*u;i.strokeStyle=`rgba(255,240,220,${.35+o()*.4})`,i.lineWidth=1.2,i.beginPath(),i.arc(l+Math.cos(v)*g,c+Math.sin(v)*g*.5,1+o()*2.5,0,Math.PI*2),i.stroke()}for(let f=0;f<3;f++){const v=l+(o()-.5)*u*1.4,g=i.createLinearGradient(v,c,v,c-s*.45);g.addColorStop(0,"rgba(230,235,240,0.55)"),g.addColorStop(1,"rgba(230,235,240,0)"),i.fillStyle=g,i.beginPath(),i.ellipse(v,c-s*.2,a*.06+u*.12,s*.22,0,0,Math.PI*2),i.fill()}const d=i.createLinearGradient(l-3,0,l+3,0);d.addColorStop(0,"rgba(255,90,40,0)"),d.addColorStop(.5,"rgba(255,240,200,0.95)"),d.addColorStop(1,"rgba(255,90,40,0)"),i.fillStyle=d,i.fillRect(l-3-e*2,0,6+e*4,c)}function uM(n,e,t){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);let r=t*4211+977;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s/2,u=a*(.2+.08*e),h=110-e*90,d=i.createRadialGradient(l,c,u*.6,l,c,u*2);d.addColorStop(0,`hsla(${h},90%,55%,${.15+e*.4})`),d.addColorStop(1,`hsla(${h},90%,55%,0)`),i.fillStyle=d,i.fillRect(0,0,a,s);const f=12+Math.round(e*6);i.strokeStyle=`hsl(${h},70%,62%)`,i.fillStyle=`hsl(${h},80%,70%)`,i.lineWidth=2;for(let g=0;g<f;g++){const m=g/f*Math.PI*2+o()*.2,p=u*(1.35+o()*.25);i.beginPath(),i.moveTo(l+Math.cos(m)*u*.9,c+Math.sin(m)*u*.9),i.lineTo(l+Math.cos(m)*p,c+Math.sin(m)*p),i.stroke(),i.beginPath(),i.arc(l+Math.cos(m)*p,c+Math.sin(m)*p,2.4,0,Math.PI*2),i.fill()}const v=i.createRadialGradient(l-u*.35,c-u*.35,u*.1,l,c,u);v.addColorStop(0,`hsl(${h},70%,75%)`),v.addColorStop(.6,`hsl(${h},60%,40%)`),v.addColorStop(1,`hsl(${h},60%,18%)`),i.fillStyle=v,i.beginPath(),i.arc(l,c,u,0,Math.PI*2),i.fill();for(let g=0;g<5;g++){const m=o()*Math.PI*2,p=o()*u*.6;i.fillStyle=`hsla(${h-20},60%,25%,0.55)`,i.beginPath(),i.arc(l+Math.cos(m)*p,c+Math.sin(m)*p,u*(.1+o()*.12),0,Math.PI*2),i.fill()}}function hM(n,e,t){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);const r=a/2,o=s/2;if(e==="emp"){const l=t%2===1;i.fillStyle="#0d1a2e",i.beginPath(),i.arc(r,s*1.15,a*.62,0,Math.PI*2),i.fill();const c=i.createRadialGradient(r,s*.55,2,r,s*.55,a*(l?.46:.34));c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.25,"rgba(180,220,255,0.8)"),c.addColorStop(.6,"rgba(90,255,170,0.35)"),c.addColorStop(.85,"rgba(255,80,120,0.25)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,a,s),i.strokeStyle="rgba(160,255,200,0.8)",i.lineWidth=2,i.beginPath(),i.ellipse(r,s*.78,a*(l?.42:.3),s*.1,0,Math.PI,Math.PI*2),i.stroke()}else if(e==="flare"){const l=t%2===1,c=i.createRadialGradient(r-a*.12,o,2,r-a*.12,o,a*.3);c.addColorStop(0,"rgba(255,255,235,1)"),c.addColorStop(.5,"rgba(255,200,80,0.95)"),c.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=c,i.beginPath(),i.arc(r-a*.12,o,a*.3,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,150,60,0.9)",i.lineWidth=l?3.5:2.2,i.beginPath(),i.moveTo(r,o-6),i.bezierCurveTo(r+a*.25,o-s*.35,r+a*.4,o-s*.05,r+a*.42,o+4),i.stroke();const u=i.createLinearGradient(r,o,a,o);u.addColorStop(0,"rgba(255,220,140,0.9)"),u.addColorStop(1,"rgba(255,120,40,0)"),i.fillStyle=u,i.beginPath(),i.moveTo(r,o-4),i.lineTo(a,o-(l?16:9)),i.lineTo(a,o+(l?16:9)),i.lineTo(r,o+4),i.fill()}else{const l=t%2===1;let c=1234+t*77;const u=()=>(c=(c*9301+49297)%233280)/233280;i.fillStyle="#3a3f46",i.beginPath();const h=a*(l?.4:.3);for(let f=0;f<=24;f++){const v=f/24*Math.PI*2,g=h*(.8+.3*u()),m=r+Math.cos(v)*g,p=o+Math.sin(v)*g;f===0?i.moveTo(m,p):i.lineTo(m,p)}i.fill(),i.strokeStyle="rgba(200,210,225,0.55)",i.lineWidth=1;for(let f=0;f<(l?16:10);f++){const v=r+(u()-.5)*h*1.4,g=o+(u()-.5)*h*1.4,m=4+u()*3;i.beginPath();for(let p=0;p<=6;p++){const _=p/6*Math.PI*2;i.lineTo(v+Math.cos(_)*m,g+Math.sin(_)*m)}i.stroke()}const d=i.createRadialGradient(r,o,h*.7,r,o,h*1.15);d.addColorStop(0,"rgba(150,200,255,0)"),d.addColorStop(.8,"rgba(150,200,255,0.5)"),d.addColorStop(1,"rgba(150,200,255,0)"),i.fillStyle=d,i.fillRect(0,0,a,s)}}function dM(n,e,t){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);const r=a/2;if(e==="quake"){const o=t;i.fillStyle="#4a3b2e",i.fillRect(a*.08,s*.3,a*.84,s*.5);let l=a*.1,c=s*.55;i.strokeStyle="#ffb25a",i.shadowColor="#ff6a1a",i.shadowBlur=6+o*4,i.lineWidth=2+o*1.3,i.beginPath(),i.moveTo(l,c);for(let u=0;u<8;u++)l+=a*.1,c=s*.55+(u%2?-1:1)*s*(.05+.03*o),i.lineTo(l,c);i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(255,200,140,0.5)",i.lineWidth=1.2;for(let u=1;u<=o+1;u++)i.beginPath(),i.ellipse(r,s*.55,a*.12*u+6,s*.06*u+3,0,0,Math.PI*2),i.stroke()}else{const o=t%2===1;i.fillStyle="#3a2a22",i.beginPath(),i.moveTo(a*.02,s*.95),i.lineTo(r-a*.1,s*.66),i.lineTo(r+a*.1,s*.66),i.lineTo(a*.98,s*.95),i.fill();const l=i.createRadialGradient(r,s*.66,1,r,s*.66,a*.14);l.addColorStop(0,"rgba(255,240,180,1)"),l.addColorStop(.5,"rgba(255,110,20,0.9)"),l.addColorStop(1,"rgba(255,60,0,0)"),i.fillStyle=l,i.fillRect(0,s*.5,a,s*.3),i.strokeStyle="rgba(255,120,30,0.85)",i.lineWidth=1.5,i.beginPath(),i.moveTo(r-3,s*.68),i.lineTo(r-a*.2,s*.9),i.moveTo(r+3,s*.68),i.lineTo(r+a*.16,s*.93),i.stroke();let c=99+t*13;const u=()=>(c=(c*9301+49297)%233280)/233280,h=o?16:11;for(let f=0;f<h;f++){const v=f/h,g=s*(.6-v*.52),m=a*(.04+v*(o?.36:.26)),p=r+(u()-.5)*2*m,_=a*(.06+v*(o?.1:.07))*(.8+u()*.4),M=95+Math.round(u()*50)+Math.round(v*30);i.fillStyle=`rgba(${M},${M-8},${M-16},0.92)`,i.beginPath(),i.arc(p,g,_,0,Math.PI*2),i.fill()}const d=i.createRadialGradient(r,s*.6,1,r,s*.6,a*.2);d.addColorStop(0,"rgba(255,140,40,0.55)"),d.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=d,i.fillRect(0,s*.35,a,s*.4)}}const me=n=>document.getElementById(n),Pc={rock:[0,5.3],ice:[4,6.4],boil:[4.5,7.3],plague:[0,1]},xo=1e-4,gf=.99,fM=n=>xo*Math.pow(gf/xo,n/1e3),pM=n=>Math.round(Math.log(n/xo)/Math.log(gf/xo)*1e3);function Bs(n){const e=n*100;return`${e<.1?pt(e,2):e<10?pt(e,1):tt(e)} %`}function Jh(n){switch(n.kind){case"plague":return Bs(n.strain?.ifr??0);case"quake":return`M${pt(n.power??0,1)}`;case"volcano":return`VEI ${n.power}`;case"emp":return qt(n.power??0);case"flare":return`${tt((n.power??0)*100)} %`;case"goo":return W("unit.kmDay",{n:tt(n.power??0)});default:return fo(n.spec.diameterM)}}const Rl=n=>{if(n.kind==="plague")return Math.min(1,(n.strain?.ifr??0)**.35);const[e,t]=Pc[n.kind]??[0,1];return Math.min(1,Math.max(0,(Math.log10(n.spec.diameterM)-e)/(t-e)))};class mM{family="rock";kind="rock";power=0;spec;result;preset;depthM=0;strain={r0:4,ifr:.02,travel:.5,incubH:10,infectH:30};lastOf;onChange=()=>{};seaKm3=()=>0;shownDead=0;targetDead=0;constructor(){this.preset=Cc.find(a=>a.id==="city"),this.lastOf={rock:this.preset,ice:Jn("ice")[1],boil:Jn("boil")[1],plague:Jn("plague")[2],tech:Jn("tech")[0],geo:Jn("geo")[1]},this.spec={...this.preset.spec},this.result=Fh("rock",this.spec),me("cats").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>this.setKind(a.dataset.kind))),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT")return;const s=Jn(this.family),r=Number(a.key);r>=1&&r<=s.length&&this.select(s[r-1]);const o={z:"rock",x:"ice",c:"boil",v:"plague",b:"tech",g:"geo"};o[a.key.toLowerCase()]&&this.setKind(o[a.key.toLowerCase()])}),me("btnTune").addEventListener("click",()=>{me("tune").classList.toggle("hidden"),me("btnTune").classList.toggle("on",!me("tune").classList.contains("hidden"))}),me("wName").addEventListener("click",()=>me("btnTune").click());const e=me("sDiam"),t=me("sVel"),i=me("sAng");e.addEventListener("input",()=>{this.spec.diameterM=this.sliderToDiam(+e.value),this.custom()}),t.addEventListener("input",()=>{this.spec.velocityKms=+t.value,this.custom()}),i.addEventListener("input",()=>{this.spec.angleDeg=+i.value,this.custom()}),me("sComp").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{this.spec.composition=a.dataset.v,this.custom()})),me("sR0").addEventListener("input",a=>{this.strain.r0=+a.target.value,this.custom()}),me("sIfr").addEventListener("input",a=>{this.strain.ifr=fM(+a.target.value),this.custom()}),me("sTravel").addEventListener("input",a=>{this.strain.travel=+a.target.value/100,this.custom()}),tf(()=>this.refreshText()),this.buildSlots(),this.select(this.preset)}setKind(e){const t=Jr(e);t!==this.family&&(this.family=t,this.buildSlots(),this.select(this.lastOf[t]))}buildSlots(){const e=me("weapons");e.innerHTML="",Jn(this.family).forEach((i,a)=>{const s=document.createElement("button");s.className="weapon",s.dataset.id=i.id,s.innerHTML='<canvas width="72" height="72"></canvas><span class="sz"></span>';const r=s.querySelector("canvas");i.kind==="boil"?cM(r,Rl(i),a+3):i.kind==="plague"?uM(r,Rl(i),a+3):i.kind==="emp"||i.kind==="flare"||i.kind==="goo"?hM(r,i.kind,a):i.kind==="quake"||i.kind==="volcano"?dM(r,i.kind,a):lM(r,Rl(i),i.spec.composition,a+3+(i.kind==="ice"?20:0)),s.addEventListener("click",()=>this.select(i)),e.appendChild(s)}),me("cats").querySelectorAll("button").forEach(i=>i.classList.toggle("on",i.dataset.kind===this.family)),me("tune").dataset.kind=this.family,me("arsenal").dataset.kind=this.family;const t=this.family!=="tech"&&this.family!=="geo";me("btnTune").classList.toggle("hidden",!t),t||(me("tune").classList.add("hidden"),me("btnTune").classList.remove("on")),this.refreshText()}select(e){this.preset=e,this.kind=e.kind,this.power=e.power??0,this.lastOf[Jr(e.kind)]=e,this.spec={...e.spec},this.depthM=e.depthM??0,e.strain&&(this.strain={...e.strain}),document.querySelectorAll(".weapon").forEach(t=>t.classList.toggle("active",t.dataset.id===e.id)),this.syncSliders(),this.recompute()}custom(){this.preset=null,document.querySelectorAll(".weapon").forEach(e=>e.classList.remove("active")),this.syncSliders(),this.recompute()}sliderToDiam(e){const[t,i]=Pc[this.kind]??[0,1],a=Math.pow(10,t+(i-t)*e/1e3);return a<100?Math.round(a):a<1e4?Math.round(a/10)*10:Math.round(a/1e3)*1e3}diamToSlider(e){const[t,i]=Pc[this.kind]??[0,1];return Math.round((Math.log10(e)-t)/(i-t)*1e3)}syncSliders(){me("sDiam").value=String(this.diamToSlider(this.spec.diameterM)),me("sVel").value=String(this.spec.velocityKms),me("sAng").value=String(this.spec.angleDeg),me("sComp").querySelectorAll("button").forEach(e=>e.classList.toggle("on",e.dataset.v===this.spec.composition)),me("vDiam").textContent=fo(this.spec.diameterM),me("vVel").textContent=`${this.spec.velocityKms} km/s`,me("vAng").textContent=`${this.spec.angleDeg}°`,me("sR0").value=String(this.strain.r0),me("sIfr").value=String(pM(this.strain.ifr)),me("sTravel").value=String(Math.round(this.strain.travel*100)),me("vR0").textContent=pt(this.strain.r0,1),me("vIfr").textContent=Bs(this.strain.ifr),me("vTravel").textContent=W(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`)}recompute(){this.result=Fh(this.kind,this.spec,this.depthM,this.strain,this.power),this.refreshText(),this.onChange()}seaDelta(){if(!this.result.waterKm3)return 0;const e=this.seaKm3();return Ks(e+this.result.waterKm3)-Ks(e)}refreshText(){const e=this.result,t=this.seaDelta();document.querySelectorAll(".weapon").forEach(o=>{const l=Cc.find(c=>c.id===o.dataset.id);o.querySelector(".sz").textContent=Jh(l),o.title=`${bl(l.id)} — ${Oh(l.id)}`,o.setAttribute("aria-label",o.title)}),me("cats").querySelectorAll("button").forEach(o=>{o.title=W(`cat.${o.dataset.kind}`),o.setAttribute("aria-label",o.title)}),me("wName").textContent=this.preset?bl(this.preset.id):W("detail.custom.name"),me("wName").title=this.preset?Oh(this.preset.id):W("detail.custom.blurb"),me("wSize").textContent=e.kind==="plague"?`R₀ ${pt(this.strain.r0,1)}`:this.preset&&Jr(e.kind)!==e.kind?Jh(this.preset):fo(this.spec.diameterM);const i=d1(e,t);me("wThreat").innerHTML=Array.from({length:5},(o,l)=>`<i class="${l<i?"on":""}">${vo.skull}</i>`).join(""),me("wThreat").title=`${W("detail.threat")}: ${W(`threat.${i}`)}`,me("wThreat").dataset.level=String(i);const a=`${Vi(Math.abs(e.waterKm3))} km³`;e.kind==="rock"?me("wCmp").textContent=`${W(`comp.${this.spec.composition}`)} · ${a1(e.energyMt)}`:e.kind==="ice"?me("wCmp").textContent=W("detail.ice",{vol:a,sea:Hi(t)}):e.kind==="boil"?me("wCmp").textContent=W("detail.boil",{vol:a,sea:Hi(t)}):e.kind==="plague"?me("wCmp").textContent=W("detail.plague",{ifr:Bs(this.strain.ifr),toll:Vi((e.toll??0)*Qi)}):me("wCmp").textContent=W(`detail.${e.kind}`,{r:qt(e.blackout??0),pct:tt((e.blackout??0)*100),v:tt(e.gooSpeed??0),len:qt(e.lengthKm??0),energy:ua(e.energyMt)});let s;e.kind==="emp"||e.kind==="flare"?s=[[W("stat.blackout"),e.kind==="emp"?qt(e.blackout??0):`${tt((e.blackout??0)*100)} %`,"c4"],[W("stat.indirect"),Bs(e.indirect??0),"c2"]]:e.kind==="goo"?s=[[W("stat.goo"),W("unit.kmDay",{n:tt(e.gooSpeed??0)}),"c1"],[W("stat.gooAll"),W("stat.gooAllV"),"c2"]]:e.kind==="quake"?s=[[W("stat.quake"),`M${pt(e.magnitude,1)}`,"c1"],[W("stat.rupture"),qt(e.lengthKm??0),"c2"],[W("stat.shaking"),qt(e.thermalR),"c3"],[W("stat.energy"),ua(e.energyMt),""]]:e.kind==="volcano"?s=[[W("stat.caldera"),qt(e.craterR*2),"c1"],[W("stat.pyro"),qt(e.blastR),"c2"],[W("stat.ash"),qt(e.lengthKm??0),"c4"],[W("stat.sunlight"),`${tt(Math.exp(-(e.dustTau??0))*100)} %`,"c3"]]:e.kind==="plague"?s=[[W("tune.r0"),pt(this.strain.r0,1),"c3"],[W("tune.ifr"),Bs(this.strain.ifr),"c1"],[W("tune.travel"),W(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`),""],[W("stat.toll"),Vi((e.toll??0)*Qi),"c2"]]:e.kind==="boil"?s=[[W("stat.boiled"),a,"c3"],[W("stat.sea"),Hi(t),""],[W("stat.energy"),ua(e.energyMt),""],[W("stat.scald"),qt(e.thermalR),"c3"]]:(s=[[W("stat.energy"),ua(e.energyMt),""],e.airburst?[W("stat.airburst"),W("stat.airburstAlt",{alt:tt(e.burstAltKm)}),""]:[W("stat.crater"),qt(e.craterR*2),"c1"],[W("stat.collapse"),qt(e.blastR),"c2"],[W("stat.fire"),qt(e.thermalR),"c3"]],e.kind==="ice"?s.push([W("stat.water"),a,""],[W("stat.sea"),Hi(t),""]):s.push([W("stat.glass"),qt(e.lightR),"c4"],[W("stat.quake"),`M${pt(Math.max(0,e.magnitude),1)}`,""]));let r=s.map(([o,l,c])=>`<div class="${c}"><span>${o}</span><b>${l}</b></div>`).join("");e.globalKill>.01&&(r+=`<div class="wide">${W(e.kind==="boil"?"stat.steam":"stat.winter",{pct:tt(e.globalKill*100)})}</div>`),me("stats").innerHTML=r}setPopulation(e,t,i,a,s,r){me("pop").textContent=tt(e),this.targetDead=t,me("citiesLost").textContent=String(a),me("impactCount").textContent=String(s),me("winter").classList.toggle("hidden",!r),me("deadBar").style.width=`${Math.min(100,t/i*100)}%`}setSea(e,t){const i=me("seaGauge"),a=Math.abs(e)>=.05||Math.abs(t)>=.05;if(i.classList.toggle("hidden",!a),!a)return;const s=t>e+.05?"▲":t<e-.05?"▼":"";i.querySelector("b").textContent=`${Hi(e)} ${s}`.trim(),i.classList.toggle("rising",s==="▲"),i.classList.toggle("falling",s==="▼")}setTemp(e){const t=me("tempGauge"),i=Math.abs(e)>=.5;t.classList.toggle("hidden",!i),i&&(t.querySelector("b").textContent=mo(e),t.classList.toggle("cold",e<0))}setSun(e){const t=me("sunGauge"),i=e<.9;t.classList.toggle("hidden",!i),i&&(t.querySelector("b").textContent=`${Math.round(e*100)} %`)}setPlagues(e,t){const i=me("plagues");for(;i.children.length>e.length;)i.lastElementChild.remove();for(;i.children.length<e.length;){const a=document.createElement("div");a.className="plague-row",a.innerHTML='<span class="pn"></span><b class="ps"></b><span class="pv"><span class="pl"></span><i class="vax-bar"><i></i></i><span class="pp"></span></span>',i.appendChild(a)}e.forEach((a,s)=>{const r=i.children[s];r.querySelector(".pn").textContent=`☣ ${a.name}`,r.querySelector(".ps").textContent=Vi(a.sick);const o=r.querySelector(".pv");o.style.visibility=a.prog<0?"hidden":"";const l=a.ready?a.jabbed:Math.max(0,a.prog);r.querySelector(".pl").textContent=W(a.ready?"status.vaxRollout":"status.vax"),r.querySelector(".pp").textContent=`${Math.floor(l*100)} %`,r.querySelector(".vax-bar i").style.width=`${Math.round(l*100)}%`,r.classList.toggle("ready",a.ready),r.classList.toggle("mutable",a.mutable&&e.length>1)}),me("btnMutate").classList.toggle("hidden",!t)}get weaponName(){return this.preset?bl(this.preset.id):W("detail.custom.name")}logTopT=0;tick(e){if(this.logTopT-=e,this.logTopT<=0){this.logTopT=.25;const t=document.getElementById("status");if(t){const i=`${Math.round(t.getBoundingClientRect().bottom+10)}px`,a=me("log");a.style.top!==i&&(a.style.top=i)}}if(this.shownDead!==this.targetDead){const t=this.targetDead-this.shownDead;this.shownDead+=t*Math.min(1,e*3)+Math.sign(t),Math.abs(this.targetDead-this.shownDead)<2&&(this.shownDead=this.targetDead),me("dead").textContent=tt(Math.max(0,this.shownDead))}}dateText="";setDate(e){const t=new Date(e),i=Hn()==="fi",a=t.toLocaleDateString(i?"fi-FI":"en-GB",{day:"numeric",month:i?"numeric":"short",year:"numeric"}),s=t.toLocaleTimeString(i?"fi-FI":"en-GB",{hour:"2-digit",minute:"2-digit"}),r=i?`${a} klo ${s}`:`${a} · ${s}`;r!==this.dateText&&(this.dateText=r,me("worldDate").textContent=r)}setReadout(e){me("readout").textContent=e}log(e,t="impact"){const i=document.createElement("div");i.className=`entry ${t}`,i.innerHTML=e;const a=me("log");for(a.prepend(i);a.children.length>4;)a.lastElementChild.remove();setTimeout(()=>{i.style.opacity="0"},8e3),setTimeout(()=>i.remove(),9e3)}flash(e){const t=me("flash");t.style.transition="none",t.style.opacity=String(Math.min(.95,e)),t.offsetWidth,t.style.transition=`opacity ${.6+e*1.5}s ease-out`,t.style.opacity="0"}}class gM{track=document.getElementById("tickerTrack");viewport=this.track.parentElement;tag=document.getElementById("ticker");pending=[];onTap=null;constructor(){this.track.addEventListener("click",e=>{const t=e.target.closest(".tick[data-lat]");!t||!this.onTap||(t.classList.add("tapped"),this.onTap(Number(t.dataset.lat),Number(t.dataset.lon)))})}offset=0;breakingT=0;push(e,t=!1,i){t?this.pending.unshift({text:e,breaking:t,where:i}):this.pending.push({text:e,breaking:t,where:i}),this.pending.length>12&&(this.pending.length=12)}refreshTag(){document.getElementById("tickerTag").textContent=W(this.tag.classList.contains("is-breaking")?"ticker.breaking":"ticker.tag")}clear(){this.pending=[],this.track.innerHTML="",this.offset=this.viewport.clientWidth}update(e){const t=this.viewport.clientWidth;this.track.childElementCount===0&&(this.offset=Math.max(this.offset,t*.6));const i=this.offset+this.track.scrollWidth;if(this.pending.length&&i<t-30){const l=this.pending.shift(),c=document.createElement("span");c.className=`tick${l.breaking?" breaking":""}`,c.textContent=l.text,l.where&&(c.dataset.lat=String(l.where.lat),c.dataset.lon=String(l.where.lon),c.title=W("ticker.fly")),this.track.childElementCount===0&&(this.offset=t),this.track.appendChild(c),l.breaking&&(this.breakingT=6)}const a=this.pending.some(l=>l.breaking),s=(70+Math.min(4,this.pending.length)*25)*(a?3:1);this.offset-=s*e;const r=this.track.firstElementChild;r&&this.offset+r.offsetWidth<0&&(this.offset+=r.offsetWidth,r.remove()),this.track.style.transform=`translate3d(${this.offset.toFixed(1)}px,0,0)`,this.breakingT=Math.max(0,this.breakingT-e);const o=this.breakingT>0;o!==this.tag.classList.contains("is-breaking")&&(this.tag.classList.toggle("is-breaking",o),this.refreshTag())}}class vM{constructor(e,t,i){this.impacts=e,this.describe=t,this.onEngage=i;const a=this.modal.querySelector(".ticks");for(let s=0;s<12;s++){const r=s/12*Math.PI*2,o=document.createElementNS("http://www.w3.org/2000/svg","line");o.setAttribute("x1",String(50+Math.cos(r)*38)),o.setAttribute("y1",String(50+Math.sin(r)*38)),o.setAttribute("x2",String(50+Math.cos(r)*43)),o.setAttribute("y2",String(50+Math.sin(r)*43)),a.appendChild(o)}this.slider.addEventListener("input",()=>this.select(+this.slider.value)),document.getElementById("tmCancel").addEventListener("click",()=>this.close()),this.modal.addEventListener("click",s=>{s.target===this.modal&&this.close()}),this.engage.addEventListener("click",()=>{const s=+this.slider.value;s>=this.n||(this.close(),this.onEngage(s))})}modal=document.getElementById("timeMachine");list=document.getElementById("tmList");slider=document.getElementById("tmSlider");target=document.getElementById("tmTarget");engage=document.getElementById("tmEngage");n=0;open(){const e=this.impacts();this.n=e.length,this.list.innerHTML="";const t=(i,a,s="")=>{const r=document.createElement("button");r.className=`tm-row ${s}`,r.dataset.k=String(i),r.innerHTML=a,r.addEventListener("click",()=>this.select(i)),this.list.appendChild(r)};t(0,`<span class="dot"></span>${W("tm.pristine")}`,"pristine"),e.forEach((i,a)=>t(a+1,`<span class="dot"></span>${W("tm.entry",{n:a+1,where:this.describe(i)})}`)),this.slider.max=String(this.n),this.slider.disabled=this.n===0,this.select(Math.max(0,this.n-1)),this.n===0&&(this.target.textContent=W("tm.empty")),this.modal.classList.remove("hidden"),this.list.lastElementChild?.scrollIntoView({block:"nearest"})}close(){this.modal.classList.add("hidden")}select(e){this.slider.value=String(e),this.list.querySelectorAll(".tm-row").forEach(a=>{const s=+a.dataset.k;a.classList.toggle("erased",s>e),a.classList.toggle("sel",s===e)});const t=e===0?W("tm.pristine"):W("tm.before",{n:e+1});this.target.textContent=this.n===0?W("tm.empty"):W("tm.target",{label:t}),this.engage.disabled=e>=this.n;const i=this.modal.querySelector(".h1");i&&(i.style.transform=`rotate(${-(this.n-e)*40}deg)`)}labelFor(e){return e===0?W("tm.pristine"):W("tm.before",{n:e+1})}}function xM(n){return n>7e3?1/0:n>3500?12e6:n>1800?4e6:n>900?15e5:n>350?5e5:0}class yM{root=document.createElement("div");els=new Map;order;v=new P;camDir=new P;placed=[];lang="";timer=0;hud=[];constructor(e){this.root.id="cityLabels",document.getElementById("stage").after(this.root),this.order=[...e].sort((t,i)=>i.pop0-t.pop0)}el(e){let t=this.els.get(e);return t||(t=document.createElement("div"),t.className="clabel",t.innerHTML="<i></i><span></span>",this.root.appendChild(t),this.els.set(e,t)),t}update(e,t,i,a,s,r){this.timer-=e;const o=this.timer<=0||this.lang!==Hn();o&&(this.timer=.5,this.lang=Hn(),this.hud=["ticker","status","btnMenu","menu","arsenal","log"].flatMap(d=>{const f=document.getElementById(d);if(!f||f.classList.contains("hidden"))return[];const v=d==="log"&&f.lastElementChild?f.lastElementChild.getBoundingClientRect():f.getBoundingClientRect(),g=d==="log"&&f.firstElementChild?f.firstElementChild.getBoundingClientRect().top:v.top;return v.width>0?[{x0:v.left-4,y0:g-4,x1:v.right+4,y1:v.bottom+4}]:[]}));const l=xM(i),c=t.position.length();this.camDir.copy(t.position).normalize();const u=we/c;this.placed.length=0,this.placed.push(...this.hud);let h=0;for(const d of this.order){const f=this.els.get(d),v=()=>{f&&f.style.display!=="none"&&(f.style.display="none")};if(d.pop0<l||h>=60){v();continue}if(d.dir.dot(this.camDir)<u+.01){v();continue}if(this.v.copy(d.dir).multiplyScalar(we+.5).project(t),this.v.z>1||Math.abs(this.v.x)>1.05||Math.abs(this.v.y)>1.05){v();continue}const g=(this.v.x*.5+.5)*a,m=(-this.v.y*.5+.5)*s,p=Hn()==="fi"?d.nameFi:d.name,_=p.length*7.5+22,M=18,x={x0:g-6,y0:m-M/2,x1:g-6+_,y1:m+M/2};if(this.placed.some(w=>x.x0<w.x1&&x.x1>w.x0&&x.y0<w.y1&&x.y1>w.y0)){v();continue}this.placed.push(x),h++;const C=this.el(d);if(o||C.style.display==="none"){const w=d.alive/d.pop0,T=r(d)>.5?"drowned":w<.05?"dead":w<.6?"hurt":"";C.className=`clabel ${T}`,C.querySelector("span").textContent=p,C.classList.toggle("big",d.pop0>=8e6)}C.style.display="",C.style.transform=`translate(${g.toFixed(1)}px, ${m.toFixed(1)}px)`}}setVisible(e){this.root.style.display=e?"":"none"}}const Ie={en:"President",fi:"presidentti"},$e={en:"Prime Minister",fi:"pääministeri"},Qh={en:"Chancellor",fi:"liittokansleri"},MM={en:"King",fi:"kuningas"},ed={en:"Emir",fi:"emiiri"},_M={US:Ie,BR:Ie,MX:Ie,AR:Ie,CO:Ie,PE:Ie,CL:Ie,VE:Ie,EC:Ie,UY:Ie,CU:Ie,FR:Ie,KR:Ie,PH:Ie,ID:Ie,EG:Ie,NG:Ie,TR:Ie,RU:Ie,IR:Ie,ZA:Ie,KE:Ie,UA:Ie,FI:Ie,CN:Ie,TW:Ie,AO:Ie,TZ:Ie,UG:Ie,GH:Ie,SN:Ie,CI:Ie,DZ:Ie,ZM:Ie,ZW:Ie,CD:Ie,AF:Ie,UZ:Ie,KZ:Ie,BY:Ie,LK:Ie,MG:Ie,SD:{en:"General",fi:"kenraali"},MM:{en:"Junta leader",fi:"juntan johtaja"},JP:$e,IN:$e,GB:$e,PK:$e,TH:$e,MY:$e,ES:$e,CA:$e,AU:$e,IT:$e,IL:$e,NL:$e,SE:$e,NO:$e,DK:$e,BD:$e,GR:$e,PT:$e,NZ:$e,HU:$e,PL:$e,CZ:$e,BE:$e,NP:$e,SG:$e,VN:$e,ET:$e,IQ:$e,RO:$e,MN:$e,EE:$e,LV:$e,LT:$e,IS:$e,IE:{en:"Taoiseach",fi:"pääministeri"},DE:Qh,AT:Qh,MA:MM,SA:{en:"Crown Prince",fi:"kruununprinssi"},QA:ed,KW:ed,AE:Ie,KP:{en:"Supreme Leader",fi:"korkein johtaja"},HK:{en:"Chief Executive",fi:"hallintojohtaja"},CH:{en:"Federal Council",fi:"liittoneuvosto"}},bM={US:"PBS NewsHour",GB:"BBC",FI:"Yle",SE:"SVT",NO:"NRK",DK:"DR",IS:"RÚV",EE:"ERR",DE:"Tagesschau",AT:"ORF",CH:"SRF",FR:"France 24",BE:"RTBF",NL:"NOS",IE:"RTÉ",ES:"RTVE",PT:"RTP",IT:"RAI",GR:"ERT",PL:"TVP",CZ:"ČT24",HU:"M1",RO:"TVR",UA:"Suspilne",RU:"Channel One",BY:"Belarus-1",TR:"TRT",JP:"NHK",KR:"KBS",KP:"KCTV",CN:"CCTV",HK:"RTHK",TW:"PTS",IN:"Doordarshan",PK:"PTV",BD:"BTV",LK:"Rupavahini",NP:"NTV",TH:"Thai PBS",VN:"VTV",MY:"RTM",SG:"CNA",ID:"TVRI",PH:"PTV-4",AU:"ABC",NZ:"RNZ",CA:"CBC",MX:"Canal Once",BR:"TV Brasil",AR:"TV Pública",CL:"TVN",CO:"RTVC",PE:"TV Perú",VE:"VTV Venezuela",EC:"Ecuador TV",UY:"TNU",CU:"Cubavisión",EG:"Nile TV",SA:"Al Arabiya",AE:"Dubai TV",QA:"Al Jazeera",KW:"KTV",IQ:"Al Iraqiya",IR:"IRIB",IL:"Kan",MA:"2M",DZ:"EPTV",NG:"NTA",GH:"GBC",KE:"KBC",ET:"EBC",ZA:"SABC",TZ:"TBC",UG:"UBC",ZW:"ZBC",ZM:"ZNBC",AO:"TPA",SN:"RTS",CI:"RTI",CD:"RTNC",SD:"Sudan TV",MG:"TVM",AF:"RTA",UZ:"Uzbekistan 24",KZ:"Khabar",MN:"MNB",MM:"MRTV",LV:"LSM",LT:"LRT"},SM={en:"Head of state",fi:"valtionpäämies"},wM={en:"State TV",fi:"Valtion tv"},EM={plagueZero:['Mystery illness in {city}: doctors report a fever "unlike anything we have seen"',"{city} hospital isolates traveller with unknown virus — staff told not to speak to press",'"{virus}"? Leaked lab memo names new pathogen found in {city}','{country} health ministry: "No cause for alarm" over cluster of cases in {city}',"Patient zero? Airport cleaner in {city} is first known case of {virus}"],plagueSpread:["{virus} reaches {city} — first case linked to a flight from {second}","{city} confirms {virus} infection; {country} closes schools","Passengers from {second} quarantined at {city} airport, but the virus is already out","{country} reports first {virus} cases in {city}. Masks sold out within an hour",'"We thought we had more time": {city} mayor as {virus} arrives from {second}'],plagueCity:["{city} OVERWHELMED: hospitals turn people away as {virus} deaths reach {dead}","Mass graves dug in the parks of {city}; {country} army takes over funerals","Streets of {city} empty — the only traffic is ambulances. {dead} dead of {virus}","{refuge} closes its roads to refugees from plague-stricken {city}","Night falls on {city} and the lights stay off: whole districts abandoned to {virus}"],plagueWave:["{virus} PANDEMIC: {sick} infected worldwide, {dead} dead","WHO: {virus} now in every continent. {sick} sick, no vaccine in sight","Global economy halts as {sick} lie ill with {virus}; supply chains collapse","Airlines ground every flight on Earth. Too late: {sick} already infected"],plagueEnd:["{virus} burns out — survivors count {dead} dead and bury them in silence","Last {virus} patient in {city} discharged. The world is quiet now","Plague over: {dead} gone. Scientists still cannot explain where {virus} came from"],iceStrike:["ICE MOON SHATTERS over the {ocean}: {vol} of meltwater will raise every sea by {sea}","Hail the size of houses falls near {city} — scientists warn the seas will rise {sea}",'"It is just water," insists {country} official as {vol} of alien ice rains down near {city}',"Astronomers confirm the slush cloud over the {ocean} was a moon. Coastal {country} told to pack","Insurers suspend flood cover worldwide after ice strike near {city}"],boilStart:["{ocean} BOILING: steam column off {city} rises above the jet stream","Beam from orbit turns the sea off {city} into soup — {vol} of water gone as steam",'Fishing fleet of {country} returns with a pre-cooked catch. Ministry: "We did not do this"','Sauna weather in {city}: 100 % humidity, sea surface "rolling like a pot"','Shipping lanes in the {ocean} closed: "The water is literally boiling," says coast guard'],seaRise:["SEA LEVEL {sea}: waves lap at the doors of {city}","Seas now {sea} above normal — {country} moves its parliament to higher ground",'Beachfront property in {city} is now just "front". Sea level: {sea}',"Mass exodus from {city} as the tide stops going out. Sea level: {sea}","Atlases reprinted worldwide as the sea reaches {sea}; {country} loses its coast"],seaFall:["Sea level {sea}: ships in the harbour of {city} sit on mud","The {ocean} retreats — {city} wakes up kilometres from the coast","{country} claims the newly dry seabed. Neighbours object. Sea level: {sea}","Treasure hunters swarm the exposed seafloor off {city} (sea level {sea})","Port of {city} declared an inland city after the sea drops to {sea}"],shelfDry:["Ice Age déjà vu: you can now walk from {city} across the dry continental shelf","Land bridges return! Sea level {sea} exposes the shelves off {country}","Oil rigs off {country} now stand in a desert of salt and mud"],waterWorld:["WATER WORLD: with the sea at {sea}, only the peaks of {country} remain above the waves","The last dry land in {country} is a ridge of rock. Sea level {sea}","Humanity's remaining {alive} cling to mountaintops as the sea reaches {sea}"],dryWorld:["THE OCEANS ARE GONE. The last puddle of the {ocean} boiled off at {sea}","From orbit, Earth looks like Mars: salt plains where the {ocean} used to be","Survivors gaze into the empty {ocean} basin — 11 km deep and bone dry"],cityFlooded:["{city} GOES UNDER: {dead} drowned as the sea pours into the streets","Water closes over {city} — {country} declares the city lost","Divers report the skyline of {city} is now a reef. {dead} dead","Last boat leaves {city} as the sea reaches the rooftops","{refuge} braces for refugees from drowned {city}"],tsunamiHit:["TSUNAMI REACHES {city}: {runup}-metre wave sweeps the waterfront, {dead} dead","Wall of water from {ocean} strikes {city} — streets turn into rivers, {dead} drowned","{city} hit by {runup} m wave hours after the impact; {country} coast guard overwhelmed","Harbour of {city} emptied seconds before the wave arrived. {dead} did not make it","Aerial footage: {city} lowlands under water after {runup} m tsunami"],foreshadow:['{media}: amateur astronomers near {city} film "a new star that keeps getting brighter"',"Dogs howling across {city} tonight; owners baffled",'{city} observatory requests "urgent call" with {country} defence ministry','Strange light in the sky over {city} — "probably a weather balloon", officials say','{media} interrupts broadcast: object on approach "may" be heading toward {country}'],afterHours:['{media} LIVE: rescue teams reach the edge of the {city} zone; "nothing left to search"',"{leader} of {country} lands near {city}, tours the devastation by helicopter","Hours after the strike, fires still burn around {city}. Toll revised to {dead}","Blood banks in {refuge} run dry as survivors from {city} arrive",'Phone networks around {city} collapse under the weight of a million "are you alive?" messages'],afterDay:["{country} declares a national day of mourning for {city}","The day after: {media} shows the first ground images of what used to be {city}",'{leader} of {country}: "We will rebuild {city}". Engineers: "Rebuild it where?"',"Death toll for {city} revised again: {dead}. Search teams stand down","World sends aid to {country}; first planes land in {refuge}"],afterWeek:["One week on: tent cities around {refuge} house the survivors of {city}",'Crater tours near {city} sold out; officials in {country} "disgusted but interested"',"{media} documentary on the {city} strike breaks viewing records",'Insurers rule {city} strike an "act of villain", refuse all claims',"{leader} of {country} unveils a memorial for {city}. It is very large. So was the rock."],coldSnap:["Snow in July: {city} wakes up to frost as the world cools by {temp}","Harvests fail across {country} under a sky that never clears",'{media}: "Wear everything you own." {city} records its coldest summer day ever',"Supermarkets in {city} ration bread as the impact winter bites ({temp})"],deepFreeze:["THE LONG NIGHT: world temperature {temp}; the sea freezes at {city}",'Glaciers creep down the valleys around {city}. Scientists: "This is an ice age"',"{leader} of {country} orders every forest cut for firewood","Polar bears seen walking south past {city}"],heatWave:["Steam greenhouse: the world is {temp} warmer and {city} swelters","Crops wither in {country}; reservoirs around {city} turn to cracked mud","{media}: tarmac melts in {city}, trains halted as rails buckle","Air conditioners sold out from {city} to {refuge}"],scorch:["HOTHOUSE EARTH: {temp} and rising; {city} evacuated to the mountains","Forests burn on every continent; the sky over {city} is orange at noon","Nights in {city} no longer cool below 40 °C. {leader} of {country} declares a state of emergency","The tropics are uninhabitable, say scientists. {country} begins moving north"],iceMelt:["The ice caps are going: the sea has reached {sea}; {city} builds walls","Greenland is turning green. Sea level {sea} and climbing","Antarctic ice shelves collapse one after another; {city} harbour floods at every tide","Mapmakers give up: coastlines redrawn weekly as the sea passes {sea}"],vaxRace:["Race for a {virus} vaccine: labs in {city} work around the clock",'{leader} of {country} promises a {virus} vaccine "within weeks"',"{media}: scientists in {city} sequence {virus} in record time","Billionaires pledge fortunes to the {virus} vaccine; Dr. Chaos pledges nothing"],vaxStall:["Vaccine hopes fade: the {virus} labs in {city} fall silent",'"There is nobody left to run the trials" — {city} vaccine team in tears',"{virus} vaccine research collapses as the scientists themselves fall ill"],vaxReady:["BREAKTHROUGH: {city} scientists unveil a {virus} vaccine","Church bells ring in {city}: the {virus} vaccine works","{leader} of {country} gets the first {virus} jab live on {media}","Queues around the block in {city} as the {virus} vaccine arrives"],vaxRollout:["{pct} of survivors vaccinated against {virus}; {city} reopens its cafés",'Vaccine trucks roll out of {city}; "the end is in sight", say officials',"{media}: hospitals in {city} empty for the first time since {virus} struck"],mutation:['NEW VARIANT: {virus} detected in {city} — "the vaccine does nothing"',"Doctors in {city} report re-infections: {virus} has mutated","{virus} variant tears through vaccinated {city}; {country} reimposes lockdown",'{media}: "It changed. It is as if it knew." {virus} spreads from {city}'],emp:["DARKNESS OVER {country}: a flash in the sky, then every light from {city} to the horizon goes out",'{city}: cars stop dead in the streets, phones are bricks — "it was like the sky blinked"',"{media} off the air across {country} after a nuclear flash 400 km overhead","Planes fall silent over {country}; {leader} cannot be reached"],empAfter:["Day three without power in {city}: taps run dry, hospitals on candles",'{country} grid "will take months to rebuild" — every transformer is fried',"Survivors in {city} trade bottled water for bread; {refuge} still has light"],flare:["AURORAS OVER THE EQUATOR as a solar superstorm melts the world’s power grids","The sky over {city} turns green and red; then the lights go out",'{media}: "This is the Carrington Event of our age" — transformers explode across {country}',"Satellites tumble, GPS dead, every flight grounded after the sun lashes out"],flareAfter:["Without satellites, {country} navigates by paper maps and stars","Candle prices up 4,000 % in {city}","Engineers in {refuge} work by daylight to rebuild a grid that no longer exists"],goo:['Grey film spreading from a field near {city}: "it is eating the grass, then the soil"',"{country} army fires on the grey tide outside {city}. The tide doesn’t notice",'Scientists in {city} confirm self-replicating machines: "They are making more of themselves out of everything"',"Satellite images: a grey stain grows by the hour around {city}"],gooCity:["{city} IS GONE — swallowed by the grey tide; {refuge} next",'Last broadcast from {city}: "It is coming up the stairs"',"The grey reaches {city}. {leader} of {country} orders bridges blown"],megaquake:["M{mag} MEGAQUAKE: {city} shaken to rubble, {dead} feared dead","The ground tore open near {city}; {country} reports a rupture hundreds of kilometres long",'{media}: "It went on for four minutes" — survivors in {city}',"Fires break out across {city} after the M{mag} quake; water mains are broken"],quakeAfter:["Aftershocks keep {city} on its knees; rescuers dig with bare hands","{country}: a new lake fills a valley the quake dammed overnight",'Seismologists: the {city} rupture was "physically impossible". It happened anyway'],volcano:["SUPERERUPTION near {city}: a column of ash 40 km high, the sky goes black","Pyroclastic flows engulf the country around {city}; {dead} feared dead","{media} live: ash falling like snow on {refuge}, hundreds of kilometres away","{country} declares the whole region lost as the caldera near {city} collapses"],volcanoAfter:["Ash blankets {country}: roofs collapse under the weight, crops buried","Red sunsets everywhere: volcanic haze circles the globe from {city}","Year without a summer? Farmers fear the worst as {country} freezes in July"],cityDirect:["{city} WIPED OFF THE MAP: {energy} impact leaves {dead} dead","Direct hit on {city} — {country} declares national emergency as death toll reaches {dead}",'"There is no {city} anymore," says shaken {country} official after {energy} strike',"{crater}-wide crater now sits where downtown {city} used to be","Sirens fall silent in {city}: {dead} feared dead after rock from space hits the city centre","Satellite images show {city} reduced to ash; {country} begs the world for help","{media} loses contact with its {city} studio mid-sentence. {dead} feared dead"],cityNight:["{city} hit at {time} local time — most of the {dead} victims were asleep","Night turns to day over {city} as {energy} fireball strikes at {time}",'Insomniacs in {city} report "a second sun" seconds before impact. {dead} dead'],cityNear:["Impact {dist} km from {city}: {dead} killed, windows shattered across {country}","{city} survives — barely. Strike {dist} km away kills {dead}","Shockwave rolls into {city} from impact site {dist} km away; {dead} dead","Residents of {city} watched the fireball from their balconies. {dead} did not survive",'"We heard it before we saw it": {city} shaken by strike {dist} km out of town'],rural:["Remote {country} struck: villages near {city} flattened, {dead} dead",'Farmers {dist} km from {city} report "the sky fell". Rescue teams count {dead} dead',"Countryside of {country} ablaze after impact; {city} braces for refugees"],ocean:["Rock plunges into {ocean} — steam column visible from orbit","{ocean} boils as {energy} impactor hits open water",'Ships report "a wall of water" after impact in {ocean}',"Fishermen in {ocean} witness the sea open up; coastal alarms ring in {city}"],harmless:['Fireball over {country} lights up the night; experts say "nothing to worry about"','Meteorite near {city} damages one (1) shed. Owner "furious"',"{city} residents film spectacular bolide — videos rack up millions of views","Small space rock lands {dist} km from {city}; local museum already bidding"],airburstShow:["Sky explodes over {city}: airburst visible from {second}","Every window in {city} shattered by {energy} blast high above the clouds","Dashcams across {country} capture fireball streaking toward {city}"],landmark:["{landmark} is gone. {city} mourns its most famous sight","Last photo of {landmark} taken seconds before impact goes viral",'Tourists who visited {landmark} last week "deeply unsettled"',"UNESCO confirms: {landmark} no longer exists"],repeat:['{country} struck again — {hits} impacts so far. "Why us?" asks the nation',"Again?! {country} reels from yet another strike, this time near {city}",'Experts baffled: {country} appears to be "specifically targeted"'],global:["GLOBAL CATASTROPHE: debris re-entry sets skies on fire across the planet","Sun disappears behind soot; crops failing worldwide","UN emergency session cancelled — nobody could make it",'Scientists confirm "impact winter"; humanity has months, not years'],extinction:["Last radio station on Earth signs off",'Remaining humans: {alive}. Experts: "This is fine" (experts deceased)',"Cockroaches announce provisional government"],fires:["Firestorm engulfs what remains of {city}; smoke reaches {refuge}","Fire brigades from across {country} unable to approach the burning zone near {city}","Ash falls like snow over {refuge} as {city} burns",'Satellites see the fires of {city} from space — "like a second sunset"'],refugees:["Highways jammed as survivors flee {city} toward {refuge}","{refuge} opens schools and stadiums to survivors of {city}","Refugee crisis: {refuge} population swells overnight",'Mayor of {refuge}: "We will take everyone. Please stop dropping rocks."'],markets:["Stock markets plunge {drop} % — insurers and real estate in free fall",'Shares in umbrella makers soar after "rocks from the sky" panic',"{country} currency collapses; gold, bunkers and canned beans at record highs",'Investors flee to "safe asset": bunkers in Finnish bedrock'],expert:['{expert}: "Energy release was about {energy}. Nothing natural behaves like this."','{expert} on the {city} strike: "The trajectory was deliberate. Someone is aiming."','{expert}: "If it had been {diam} wider, we would not be having this conversation."','{expert} warns: "The next one could be bigger. Do not ask how I know."'],politics:["{country} president addresses nation from undisclosed bunker",'{leader} of {country} cancels all appointments, "including the one with destiny"',"{media} asks {leader} of {country} if the government saw it coming. Long silence.",'Opposition blames {country} government for "failing to stop space rocks"',"Emergency summit on asteroid defence ends without agreement on lunch",'World leaders demand Dr. Chaos "stop immediately"; Dr. Chaos declines'],social:["#PrayFor{tag} trending worldwide","Influencer livestreams the {city} impact, gains 2 million followers, loses house",'"Was this AI?" — conspiracy videos about {city} flood social media','Memes about {city} strike "too soon", says everyone'],quake:["Magnitude {mag} shock felt as far as {refuge}","Seismographs worldwide record {city} impact as M{mag} earthquake","Buildings sway in {refuge} — M{mag} tremor follows the strike"],tsunami:["TSUNAMI WARNING for coasts near {city} after {ocean} impact","Wave heading for {city}; residents ordered to higher ground",'Ocean recedes from beaches near {city} — "run," says coast guard'],crater:["New {crater} crater near {city} already listed on tourist maps",'Geologists queue at the {city} crater: "A once-in-a-lifetime opportunity"','Locals name the crater near {city} "Chaos Hole"'],animals:["Birds fled {city} minutes before impact, wildlife experts say","Zoo animals from {city} spotted roaming the highways toward {refuge}","Dog in {refuge} has howled toward {city} since the impact"],sports:['{city} derby postponed "indefinitely"',"Olympic committee quietly removes {city} from future host list","{country} league suspended; stadium now a crater"],conspiracy:['Online theory: "{city} never existed anyway"','Flat-Earthers explain {city} impact: "it slid off the edge"','Forum user claims to have predicted {city} strike "in a dream"'],insurance:['Insurers in {country}: asteroid damage "an act of Dr. Chaos", not covered',"Home insurance premiums near {refuge} up 4,000 %"],neighbor:["{second} also hit hard: rescuers overwhelmed","Damage reports from {second} as blast wave spreads","Hospitals in {second} at capacity treating burn victims"],winter:["Snow in July: soot from the {city} strike circles the globe","Temperatures fall worldwide; harvests fail across {country}",'Grey skies over {refuge} for the third day — "we have forgotten the colour blue"'],calm:['Scientists insist the sky is "perfectly safe"',"Local cat elected mayor in small Finnish village","World population hits {alive}; demographers pleased",'Astronomers report "unusually busy" asteroid traffic, call it coincidence',"Weather: sunny, with a negligible chance of meteors","New study: people who look up more often are happier"],uneasy:["Sales of telescopes up 900 %",'Survey: 64 % of people now "look up nervously" several times a day','Planetary defence agency asks for budget increase "right now, please"',"Who is Dr. Chaos? Interpol releases blurry photo",'Helmet sales skyrocket despite experts calling them "useless against asteroids"'],panic:['Governments urge citizens to "stay indoors and think positive thoughts"',"Bunker prices exceed those of islands",'Billionaires race to Mars; rocket launch window "suddenly very popular"',"{pct} % of humanity lost. Remaining population: {alive}","Churches, mosques and temples report record attendance"],endtimes:["This may be the last broadcast. It was a pleasure, Earth.","Survivors: {alive}. The planet is quiet.","Final weather report: ash, followed by more ash"],lore:[`Dr. Chaos's former landlord: "Always paid rent on time. Very polite."`,`Dr. Chaos's mother: "He was such a quiet boy"`,'Leaked Dr. Chaos memo reveals plans for "Phase Two"','Dr. Chaos spotted buying "very large magnets" online',`Dr. Chaos's old school: "He failed astronomy. Out of spite, apparently."`],rewind:['Strange déjà vu reported worldwide; {city} residents "remember dying"',"Physicists baffled as crater near {city} vanishes overnight",'Calendars disagree: millions report "losing a day"']},TM={plagueZero:['Arvoitustauti: {city} – lääkärit kertovat kuumeesta, "jollaista ei ole ennen nähty"',"{city}: sairaala eristi matkustajan tuntemattoman viruksen takia – henkilökuntaa kielletty puhumasta","Vuotanut laboratoriomuistio nimeää uuden taudinaiheuttajan: {virus}. Löytöpaikka {city}",'{country}: terveysministeriön mukaan tautiryppäs ei anna "aihetta huoleen". Kaupunki: {city}',"Potilas nolla? Lentokentän siivooja on ensimmäinen tunnettu {virus}-tapaus. Kaupunki: {city}"],plagueSpread:["Tauti saapui: {city} – {virus} tuli lennolla kaupungista {second}","{city} vahvistaa tartunnan ({virus}). {country} sulkee koulut","Lennon matkustajat karanteeniin, mutta virus on jo liikkeellä. Kaupunki: {city}","{country}: ensimmäiset {virus}-tapaukset todettu, kaupunki {city}. Maskit loppuivat tunnissa",'"Luulimme, että meillä on enemmän aikaa": pormestari, {city}. Tartunta tuli kaupungista {second}'],plagueCity:["ROMAHDUS: {city} – sairaalat käännyttävät ihmisiä, kuolleita jo {dead}","Joukkohautoja kaivetaan puistoihin, {city}. {country}: armeija hoitaa hautajaiset","Kadut tyhjenivät: {city} – liikkeellä vain ambulansseja. Kuolleita {dead}","{refuge} sulkee tiensä pakolaisilta. Ruton runtelema kaupunki: {city}","Yö laskeutuu ja valot pysyvät sammuksissa: {city} – kokonaisia kaupunginosia hylätty"],plagueWave:["PANDEMIA: {virus} – {sick} tartunnan saanutta maailmalla, {dead} kuollutta","WHO: {virus} on nyt kaikilla mantereilla. Sairaita {sick}, rokotetta ei näköpiirissä","Maailmantalous pysähtyi, sairaita {sick}. Toimitusketjut romahtavat","Lentoyhtiöt maadoittavat kaikki koneet. Liian myöhään: tartunnan saaneita jo {sick}"],plagueEnd:["Rutto hiipui ({virus}). Eloonjääneet laskevat {dead} kuollutta ja hautaavat heidät hiljaisuudessa","Viimeinen potilas kotiutettu, {city}. Maailma on nyt hiljainen","Rutto on ohi: {dead} menehtyi. Tutkijat eivät vieläkään tiedä, mistä {virus} tuli"],iceStrike:["JÄÄKUU HAJOSI, kohde {ocean}: {vol} sulamisvettä nostaa kaikkia meriä {sea}","Talon kokoisia rakeita, lähin kaupunki {city} – tutkijat varoittavat: meret nousevat {sea}",'"Se on vain vettä", vakuuttaa viranomainen. {country}: {vol} avaruusjäätä satoi taivaalta',"Tähtitieteilijät vahvistavat: sohjopilvi oli kuu. {country}: rannikon asukkaita kehotetaan pakkaamaan","Vakuutusyhtiöt lopettavat tulvaturvan maailmanlaajuisesti. Jääisku osui lähelle: {city}"],boilStart:["MERI KIEHUU: {ocean} – höyrypatsas nousee yli suihkuvirtauksen. Lähin kaupunki {city}","Säde avaruudesta keitti meren keitoksi. {city}: {vol} vettä haihtui höyrynä",'Kalastuslaivasto palasi valmiiksi keitetyn saaliin kanssa. {country}: "Emme tehneet tätä"','Saunasää: {city} – ilmankosteus 100 %, merenpinta "kuplii kuin kattila"','Laivareitit suljettu, alue {ocean}: "Vesi kirjaimellisesti kiehuu", sanoo rannikkovartiosto'],seaRise:["MERENPINTA {sea}: aallot loiskivat ovilla. Kaupunki: {city}","Meri on nyt {sea} normaalin yläpuolella. {country} siirtää parlamenttinsa korkeammalle","{city}: rantatonteilta puuttuu nyt ranta. Merenpinta {sea}","Joukkopako: {city} – laskuvesi ei enää tule. Merenpinta {sea}","Kartastot painetaan uusiksi, meri on {sea}. {country} menetti rannikkonsa"],seaFall:["Merenpinta {sea}: laivat seisovat mudassa. Satamakaupunki: {city}","Meri vetäytyy ({ocean}). {city} heräsi kilometrien päästä rannasta","{country} julisti kuivuneen merenpohjan omakseen. Naapurit vastustavat. Merenpinta {sea}","Aarteenetsijät parveilevat paljastuneella merenpohjalla. {city}: merenpinta {sea}","Satama julistettiin sisämaakaupungiksi meren laskettua tasolle {sea}. Kaupunki: {city}"],shelfDry:["Jääkauden déjà vu: kaupungista {city} voi nyt kävellä kuivaa mannerjalustaa pitkin","Maasillat palasivat! Merenpinta {sea} paljasti mannerjalustat. {country} kasvoi","Öljynporauslautat seisovat suola- ja mutaerämaassa. {country} ihmettelee"],waterWorld:["VESIMAAILMA: meri on {sea}. {country}: vain vuorenhuiput ovat pinnan yläpuolella","Viimeinen kuiva maa on kallioharjanne. {country}: merenpinta {sea}","Ihmiskunnan jäljellä olevat {alive} takertuvat vuorenhuippuihin. Merenpinta {sea}"],dryWorld:["VALTAMERET OVAT POISSA. Viimeinen lätäkkö haihtui: {ocean}, merenpinta {sea}","Kiertoradalta Maa näyttää Marsilta: suola-aavikkoa siellä, missä oli {ocean}","Eloonjääneet tuijottavat tyhjää allasta – {ocean} on 11 kilometriä syvä ja rutikuiva"],cityFlooded:["VEDEN ALLE: {city} – {dead} hukkui meren tulvahtaessa kaduille","Vesi sulkeutui kaupungin ylle. {country}: {city} on menetetty","Sukeltajat: {city} on nyt riutta. Kuolleita {dead}","Viimeinen vene lähti, vesi ylsi katoille. Kaupunki: {city}","{refuge} valmistautuu pakolaisiin. Hukkunut kaupunki: {city}"],tsunamiHit:["TSUNAMI SAAPUI: {city} – {runup} metrin aalto pyyhkäisi rantakadut, {dead} kuollutta","Vesiseinä iski kaupunkiin {city} – kadut muuttuivat joiksi, {dead} hukkui","{city}: {runup} metrin aalto iski tunteja iskun jälkeen. {country}: rannikkovartiosto ylikuormitettu","{city}: satama tyhjeni sekunteja ennen aaltoa. {dead} ei ehtinyt pakoon","Ilmakuvat: {city} on veden vallassa {runup} metrin tsunamin jälkeen"],foreshadow:['{media}: harrastajatähtitieteilijät kuvasivat lähellä kaupunkia {city} "uuden tähden, joka vain kirkastuu"',"{city}: koirat ulvovat kaikkialla tänä yönä – omistajat ihmeissään",'{city}: observatorio pyytää "kiireellistä puhelua" puolustusministeriön kanssa. Maa: {country}','Outo valo taivaalla kaupungin {city} yllä – "luultavasti sääpallo", viranomaiset sanovat','{media} keskeytti lähetyksen: lähestyvä kappale "saattaa" olla matkalla kohti maata {country}'],afterHours:['{media} SUORA: pelastajat pääsivät tuhoalueen reunalle – {city}: "ei ole enää mitään etsittävää"',"{country}: {leader} laskeutui lähelle kaupunkia {city} ja kiersi tuhoalueen helikopterilla","Tunteja iskun jälkeen palot riehuvat yhä. {city}: kuolonuhreja nyt {dead}","{refuge}: veripankit tyhjenivät, kun eloonjääneitä saapuu kaupungista {city}",'Puhelinverkot romahtivat miljooniin "oletko elossa?" -viesteihin. Kaupunki: {city}'],afterDay:["{country} julisti kansallisen surupäivän – {city} on poissa","Päivä iskun jälkeen: {media} näyttää ensimmäiset maakuvat raunioista. {city}",'{country}: {leader} lupaa rakentaa kaupungin {city} uudelleen. Insinöörit: "Mihin?"',"Kuolonuhrien määrä tarkentui jälleen: {city}, {dead}. Etsinnät lopetetaan","Maailma lähettää apua: ensimmäiset koneet laskeutuivat. Kaupunki: {refuge}"],afterWeek:["Viikko iskusta: telttakaupungit kaupungin {refuge} ympärillä täyttyvät. {city} ei palaa",'Kraatteriretket lähellä kaupunkia {city} myytiin loppuun – hallitus "inhoaa mutta kiinnostuu"',"{media}-dokumentti iskusta rikkoi katsojaennätykset. {city}",'Vakuutusyhtiöt: {city} tuhoutui "konnan teon" vuoksi, korvauksia ei makseta',"{country}: {leader} paljasti muistomerkin. Se on hyvin suuri. Niin oli kivikin."],coldSnap:["Lunta heinäkuussa: {city} heräsi pakkaseen, maailma on viilentynyt {temp}","Sato tuhoutuu – {country}: taivas ei kirkastu koskaan",'{media}: "Pukekaa päälle kaikki mitä omistatte." {city}: kylmin kesäpäivä ikinä',"{city}: kaupat säännöstelevät leipää, törmäystalvi kiristyy ({temp})"],deepFreeze:["PITKÄ YÖ: maailman lämpötila {temp}, meri jäätyy. Kaupunki: {city}",'Jäätiköt ryömivät laaksoihin kaupungin {city} ympärillä. Tutkijat: "Tämä on jääkausi"',"{country}: {leader} määrää kaikki metsät kaadettavaksi polttopuiksi","Jääkarhuja nähty vaeltamassa etelään. Kaupunki: {city}"],heatWave:["Höyrykasvihuone: maailma on {temp} lämpimämpi, {city} hikoilee","Sadot kuihtuvat – {country}: tekojärvet halkeilevaksi mudaksi","{media}: asfaltti sulaa, junat pysähtyivät kiskojen vääntyessä. Kaupunki: {city}","Ilmastointilaitteet loppuivat kaupoista. {city}, {refuge}"],scorch:["KUUMA MAAPALLO: {temp} ja nousee – {city} evakuoidaan vuorille","Metsät palavat joka mantereella, taivas on keskipäivällä oranssi. {city}","{country}: {leader} julisti hätätilan – yöt eivät enää viilene alle 40 asteen","Tropiikki on asumiskelvoton, sanovat tutkijat. {country} alkaa muuttaa pohjoiseen"],iceMelt:["Jäätiköt katoavat: meri on noussut {sea} – {city} rakentaa muureja","Grönlanti vihertyy. Merenpinta {sea} ja nousee yhä","Etelämantereen jäähyllyt romahtavat yksi toisensa jälkeen. {city}: satama tulvii joka nousuvedellä","Kartantekijät luovuttavat: rantaviivat piirretään uusiksi viikoittain, meri {sea}"],vaxRace:["Kilpajuoksu rokotteesta: laboratoriot tekevät töitä yötä päivää. Virus: {virus}, kaupunki: {city}",'{country}: {leader} lupaa rokotteen virusta {virus} vastaan "viikoissa"',"{media}: tutkijat sekvensoivat viruksen {virus} ennätysajassa. Kaupunki: {city}","Miljardöörit lahjoittavat omaisuuksia rokotteeseen – tohtori Kaaos ei lahjoita mitään"],vaxStall:["Rokotetoivo hiipuu: laboratoriot hiljenivät. Kaupunki: {city}, virus: {virus}",'"Kokeita ei ole enää kukaan tekemässä" – rokotetiimi kyynelissä. {city}',"Rokotetutkimus romahtaa, kun tutkijat itse sairastuvat. Virus: {virus}"],vaxReady:["LÄPIMURTO: tutkijat esittelevät rokotteen virusta {virus} vastaan. Kaupunki: {city}","Kirkonkellot soivat – rokote toimii! {city}, virus: {virus}","{country}: {leader} sai ensimmäisen rokotteen suorassa lähetyksessä ({media})","{city}: jonot kiertävät korttelin, kun rokote saapuu"],vaxRollout:["Eloonjääneistä {pct} rokotettu – {city} avaa kahvilansa",'Rokoterekat lähtevät liikkeelle. Kaupunki: {city}. Viranomaiset: "Loppu häämöttää"',"{media}: sairaalat tyhjenevät ensimmäistä kertaa. {city}, virus: {virus}"],mutation:['UUSI MUUNNOS: {virus} löytyi – "rokote ei tehoa". Kaupunki: {city}',"Lääkärit raportoivat uusintatartuntoja: {virus} on mutatoitunut. {city}","Muunnos {virus} riehuu rokotetussa kaupungissa {city} – {country} palaa sulkutilaan",'{media}: "Se muuttui. Ihan kuin se olisi tiennyt." {virus} leviää. {city}'],emp:["PIMEYS: välähdys taivaalla, sitten jokainen valo sammui horisonttiin asti. {country}, {city}",'{city}: autot pysähtyivät kaduille, puhelimet ovat kuolleita – "ihan kuin taivas olisi räpäyttänyt"',"{media} vaikeni koko maassa ydinvälähdyksen jälkeen 400 km korkeudella. {country}","Lentokoneet hiljaa – {country}: {leader} ei vastaa"],empAfter:["Kolmas päivä ilman sähköä: hanat kuivuivat, sairaalat kynttilöiden varassa. {city}",'{country}: sähköverkon korjaus "vie kuukausia" – jokainen muuntaja on palanut',"{city}: eloonjääneet vaihtavat pullovettä leipään – {refuge} on yhä valaistu"],flare:["REVONTULIA PÄIVÄNTASAAJALLA: aurinkomyrsky sulattaa maailman sähköverkot","Taivas muuttui vihreäksi ja punaiseksi, sitten valot sammuivat. {city}",'{media}: "Tämä on aikamme Carringtonin myrsky" – muuntajia räjähtelee. {country}',"Satelliitit pyörivät tuuliajolla, GPS kuollut, kaikki lennot maassa"],flareAfter:["{country} suunnistaa ilman satelliitteja paperikartoilla ja tähdillä","Kynttilöiden hinta nousi 4 000 % – {city}","Insinöörit rakentavat päivänvalossa verkkoa, jota ei enää ole. {refuge}"],goo:['Harmaa kalvo leviää pellolta: "se syö ruohon, sitten mullan". {city}',"{country}: armeija ampui harmaata vuoroveteen. Vuorovesi ei huomannut. {city}",'Tutkijat vahvistavat itseään monistavat koneet: "Ne tekevät lisää itseään kaikesta". {city}',"Satelliittikuvat: harmaa tahra kasvaa tunti tunnilta. {city}"],gooCity:["{city} ON POISSA – harmaa vuorovesi nieli sen, seuraavaksi {refuge}",'Viimeinen lähetys: "Se tulee portaita ylös." {city}',"Harmaa saavutti kaupungin {city}. {country}: {leader} määrää sillat räjäytettäviksi"],megaquake:["M{mag}-MEGAJÄRISTYS: {city} raunioina, {dead} pelätään kuolleen","Maa repesi – {country} raportoi satojen kilometrien murtumasta. {city}",'{media}: "Se jatkui neljä minuuttia" – eloonjääneet kertovat. {city}',"Tulipaloja kaikkialla M{mag}-järistyksen jälkeen, vesijohdot poikki. {city}"],quakeAfter:["Jälkijäristykset pitävät kaupungin polvillaan – pelastajat kaivavat paljain käsin. {city}","{country}: uusi järvi täyttää laakson, jonka järistys padotti yön aikana",'Seismologit: murtuma oli "fysikaalisesti mahdoton". Se tapahtui silti. {city}'],volcano:["SUPERPURKAUS: 40 km korkea tuhkapatsas, taivas mustui. {city}","Pyroklastiset virrat nielevät seudun – {dead} pelätään kuolleen. {city}","{media} suorana: tuhkaa sataa kuin lunta satojen kilometrien päässä. {refuge}","{country} julisti koko alueen menetetyksi kalderan romahtaessa. {city}"],volcanoAfter:["Tuhka peittää maan – katot romahtavat painon alla, sadot hautautuvat. {country}","Punaisia auringonlaskuja kaikkialla: tulivuoren usva kiertää maapallon","Vuosi ilman kesää? Viljelijät pelkäävät pahinta, kun {country} jäätyy heinäkuussa"],cityDirect:["{city} PYYHITTY KARTALTA: {energy} isku, {dead} kuollutta","Suora osuma: {city} tuhoutui – {country} julisti kansallisen hätätilan, kuolleita {dead}",'"Kaupunkia nimeltä {city} ei enää ole", sanoo järkyttynyt viranomainen',"{crater} levyinen kraatteri on nyt siinä, missä oli kaupunki {city}","{city}: hälytyssireenit vaikenivat – {dead} pelätään kuolleen","Satelliittikuvat: {city} on tuhkana. {country} pyytää maailmalta apua","{media} menetti yhteyden studioonsa kesken lauseen. {city}: {dead} pelätään kuolleen"],cityNight:["{city}: isku osui kello {time} paikallista aikaa – suurin osa {dead} uhrista nukkui","Yö muuttui päiväksi: {energy} tulipallo osui kaupunkiin {city} kello {time}",'Unettomat kertovat "toisesta auringosta" ennen iskua. {city}: {dead} kuollutta'],cityNear:["Isku {dist} km päässä kaupungista {city}: {dead} kuollutta, ikkunoita rikki koko maassa","{city} selvisi – nipin napin. {dist} km päässä osunut isku tappoi {dead}","Paineaalto vyöryi kaupunkiin {city} {dist} km päästä. Kuolleita {dead}","Asukkaat katselivat tulipalloa parvekkeilta. {city}: {dead} ei selvinnyt",'"Kuulimme sen ennen kuin näimme sen" – {city} tärisi, kun isku osui {dist} km päähän'],rural:["Syrjäseudulle osui: kylät tuhoutuivat lähellä kaupunkia {city}, {dead} kuollutta",'Maanviljelijät {dist} km päässä kaupungista {city}: "taivas putosi". Kuolleita {dead}',"{country}: maaseutu liekeissä. {city} valmistautuu pakolaisvirtaan"],ocean:["Kivi syöksyi mereen ({ocean}) – höyrypatsas näkyy avaruuteen","{ocean} kiehuu: {energy} kappale osui avomerelle",'Laivat raportoivat "vesiseinästä" iskun jälkeen. Alue: {ocean}',"Kalastajat näkivät meren aukeavan. Rannikkohälytys kaupungissa {city}"],harmless:['Tulipallo valaisi taivaan – asiantuntijat: "ei syytä huoleen"',"Meteoriitti vaurioitti yhtä (1) vajaa lähellä kaupunkia {city}. Omistaja raivoissaan","{city}: asukkaat kuvasivat upean tulipallon – videoilla miljoonia katselukertoja","Pieni avaruuskivi putosi {dist} km päähän kaupungista {city}. Paikallismuseo tarjoaa jo"],airburstShow:["Taivas räjähti: {city} – ilmaräjähdys näkyi kaupunkiin {second} asti","{city}: jokainen ikkuna säpäleinä {energy} räjähdyksen jälkeen pilvien yllä","Kojelautakamerat tallensivat tulipallon matkalla kohti kaupunkia {city}"],landmark:["{landmark} on poissa. {city} suree tunnetuinta nähtävyyttään","Viimeinen kuva: {landmark} sekunteja ennen iskua – kuva leviää somessa",'Viime viikolla kohteessa {landmark} vierailleet turistit "syvästi järkyttyneitä"',"UNESCO vahvistaa: {landmark} ei ole enää olemassa"],repeat:['{country} sai jo {hits}. osuman – "Miksi juuri me?"',"Taasko?! {country} horjuu uudesta iskusta, nyt lähellä kaupunkia {city}",'Asiantuntijat ymmällään: {country} näyttää olevan "erityisen tähtäimen alla"'],global:["MAAILMANLAAJUINEN KATASTROFI: palaavat roskat sytyttävät taivaan koko planeetalla","Aurinko katosi noen taakse – sadot epäonnistuvat kaikkialla","YK:n hätäkokous peruttu – kukaan ei päässyt paikalle",'Tutkijat vahvistavat "törmäystalven": ihmiskunnalla on kuukausia, ei vuosia'],extinction:["Maapallon viimeinen radioasema lopettaa lähetyksensä",'Ihmisiä jäljellä: {alive}. Asiantuntijat: "Kaikki hyvin" (asiantuntijat menehtyneet)',"Torakat ilmoittavat väliaikaisesta hallituksesta"],fires:["Tulimyrsky nielee kaupungin {city} jäänteet – savu ulottuu kaupunkiin {refuge}","Palokunnat eivät pääse lähellekään paloaluetta. {city} palaa yhä","Tuhkaa sataa kuin lunta: {refuge} peittyy, kun {city} palaa",'Satelliitit näkevät palon avaruuteen: {city} hehkuu "kuin toinen auringonlasku"'],refugees:["Moottoritiet tukossa: eloonjääneet pakenevat kohti kaupunkia {refuge}","{refuge} avaa koulut ja stadionit evakoille","Pakolaiskriisi: {refuge} kasvoi yhdessä yössä",'Pormestari ({refuge}): "Otamme kaikki vastaan. Lopettakaa kivien pudottelu."'],markets:["Pörssit romahtivat {drop} % – vakuutus- ja kiinteistöosakkeet vapaassa pudotuksessa",'Sateenvarjovalmistajien osakkeet nousuun "taivaalta putoavien kivien" paniikissa',"{country}: valuutta romahti – kulta, bunkkerit ja hernekeitto ennätyshinnoissa",'Sijoittajat pakenevat "turvasatamaan": bunkkereihin suomalaisessa kalliossa'],expert:['{expert}: "Energiaa vapautui noin {energy}. Mikään luonnollinen ei käyttäydy näin."','{expert}: "Lentorata oli tarkoituksellinen. Joku tähtää."','{expert}: "Jos kappale olisi ollut {diam} leveämpi, emme kävisi tätä keskustelua."','{expert} varoittaa: "Seuraava voi olla suurempi. Älkää kysykö, mistä tiedän."'],politics:["{country}: presidentti puhui kansalle salaisesta bunkkerista",'{country}: {leader} perui kaikki tapaamiset, "myös sen kohtalon kanssa"',"{media} kysyi, näkikö hallitus iskun tulevan. {country}: {leader} vaikeni pitkään.",'Oppositio syyttää hallitusta: "avaruuskiviä ei pysäytetty"',"Asteroidipuolustuksen huippukokous päättyi – lounaastakaan ei päästy sopuun","Maailman johtajat vaativat tohtori Kaaosta lopettamaan heti. Tohtori kieltäytyi"],social:["#PrayFor{tag} trendaa maailmanlaajuisesti","Vaikuttaja livestriimasi iskun, sai 2 miljoonaa seuraajaa ja menetti talonsa",'"Oliko tämä tekoälyä?" – salaliittovideot tulvivat someen. Kohde: {city}','Meemit iskusta "liian aikaisin", sanovat kaikki'],quake:["Magnitudin {mag} järistys tuntui kaupunkiin {refuge} asti","Seismografit ympäri maailmaa rekisteröivät iskun M{mag}-järistyksenä","Rakennukset huojuvat, {refuge}: M{mag}-järistys seurasi iskua"],tsunami:["TSUNAMIVAROITUS rannikoille – lähin suurkaupunki {city}","Aalto matkalla: {city} käskee asukkaat korkeammalle maalle",'Meri vetäytyy rannoilta lähellä kaupunkia {city} – rannikkovartiosto: "juoskaa"'],crater:["Uusi {crater} kraatteri lähellä kaupunkia {city} on jo turistikartoissa",'Geologit jonottavat kraatterille: "kerran elämässä -tilaisuus"','Paikalliset nimesivät kraatterin "Kaaoskuopaksi"'],animals:["Linnut pakenivat minuutteja ennen iskua, kertovat eläintutkijat. Alue: {city}","Eläintarhan eläimiä nähty moottoritiellä matkalla kohti kaupunkia {refuge}","Koira ulvoo iskupaikan suuntaan herkeämättä, {refuge}"],sports:['Paikallisottelu peruttu "toistaiseksi" – kotikaupunki {city} on kraatteri',"Olympiakomitea poisti hiljaa kaupungin {city} tulevien isäntien listalta","{country}: sarja keskeytetty, kotistadion on nyt kraatteri"],conspiracy:['Netin teoria: "Kaupunkia nimeltä {city} ei koskaan ollutkaan"','Litteän maan kannattajat: kaupunki {city} "liukui reunan yli"','Keskustelupalstan käyttäjä väittää nähneensä iskun "unessa"'],insurance:['Vakuutusyhtiöt: asteroidivahinko on "tohtori Kaaoksen teko", ei korvata',"Kotivakuutusmaksut nousivat 4 000 %, {refuge}"],neighbor:["Myös {second} sai kovan osuman – pelastajat uupuvat","Vahinkoraportteja, {second}: paineaalto leviää","{second}: sairaalat täynnä palovammapotilaita"],winter:["Lunta heinäkuussa: iskun noki kiertää maapalloa","Lämpötilat laskevat kaikkialla – {country}: sadot menetetty",'Harmaa taivas jo kolmatta päivää, {refuge}: "olemme unohtaneet sinisen värin"'],calm:['Tutkijat vakuuttavat: taivas on "täysin turvallinen"',"Kissa valittiin kunnanjohtajaksi pienessä suomalaiskylässä","Maailman väkiluku {alive} – väestötieteilijät tyytyväisiä",'Tähtitieteilijät raportoivat "poikkeuksellisen vilkkaasta" asteroidiliikenteestä, puhuvat sattumasta',"Sää: aurinkoista, meteorien mahdollisuus mitätön","Tutkimus: useammin ylös katsovat ihmiset ovat onnellisempia"],uneasy:["Kaukoputkien myynti kasvoi 900 %","Kysely: 64 % ihmisistä vilkuilee nyt hermostuneena taivaalle useita kertoja päivässä",'Planeettapuolustusvirasto pyytää lisää määrärahoja "nyt heti, kiitos"',"Kuka on tohtori Kaaos? Interpol julkaisi epätarkan kuvan",'Kypärien myynti räjähti, vaikka asiantuntijoiden mukaan ne ovat "hyödyttömiä asteroideja vastaan"'],panic:['Hallitukset kehottavat pysymään sisällä ja "ajattelemaan positiivisesti"',"Bunkkerien hinnat ohittivat yksityissaarten hinnat",'Miljardöörit kilpaa Marsiin – laukaisuikkuna "yllättäen hyvin suosittu"',"Ihmiskunnasta menetetty {pct} %. Jäljellä: {alive}","Kirkot, moskeijat ja temppelit raportoivat ennätysmäärästä kävijöitä"],endtimes:["Tämä voi olla viimeinen lähetys. Oli ilo, Maapallo.","Eloonjääneitä: {alive}. Planeetta on hiljainen.","Viimeinen sääennuste: tuhkaa, sen jälkeen lisää tuhkaa"],lore:['Tohtori Kaaoksen entinen vuokranantaja: "Maksoi aina ajallaan. Hyvin kohtelias."','Tohtori Kaaoksen äiti: "Hän oli niin hiljainen poika"','Vuotanut muistio paljastaa tohtori Kaaoksen "Vaiheen kaksi"','Tohtori Kaaos tilasi verkosta "hyvin suuria magneetteja"','Tohtori Kaaoksen vanha koulu: "Hän reputti tähtitieteen. Kuulemma kiusallaan."'],rewind:['Outoa déjà vuta kaikkialla – asukkaat "muistavat kuolleensa". Kaupunki: {city}',"Fyysikot ymmällään: kraatteri lähellä kaupunkia {city} katosi yön aikana",'Kalenterit eivät täsmää: miljoonat kertovat "kadottaneensa päivän"']},AM={en:EM,fi:TM},Hr={en:["Dr. Helena Ruiz, astrophysicist","Prof. Arjun Mehta of the Planetary Institute","retired general Walt Krieger","impact geologist Dr. Sofia Lind","disaster sociologist Prof. Amara Okafor","Dr. Kenji Watanabe, orbital dynamicist"],fi:["Tähtitieteen dosentti Aino Lehtonen","Professori Kalle Mäkelä","Eläkkeellä oleva kenraali Pertti Hirvonen","Törmäysgeologi Sofia Lindqvist","Katastrofitutkija Mervi Koskinen","Ratadynamiikan tutkija Jussi Heikkilä"]};class RM{constructor(e,t,i){this.cities=e,this.publish=t,this.world=i}time=0;queue=[];nextAmbient=6;used=new Map;countryHits=new Map;lastCtx=null;gameQueue=[];gameNow=0;onImpact(e,t=-1){const i=jt(e.lat,e.lon,1),a=this.cities.map(w=>({c:w,d:Math.acos(Math.max(-1,Math.min(1,i.dot(w.dir))))*we})).sort((w,T)=>w.d-T.d),s=a[0],r=e.report.cities,o=r[0]&&r[0].killed>e.report.total*.3?r[0].city:s.c,l=a.find(w=>w.c===o).d,c=r[1]?.city??a.find(w=>w.c!==o&&w.d<Math.max(600,e.lightR))?.c,u=a.find(w=>w.c!==o&&w.c!==c&&w.c.alive>w.c.pop0*.6&&w.d>e.blastR)?.c,h=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+e.lon/15)%24+24)%24,d=(this.countryHits.get(o.cc)??0)+(l<800?1:0);l<800&&this.countryHits.set(o.cc,d);const f={city:o,dist:l,second:c,refuge:u,ocean:Zr(e.lat,e.lon),energyMt:e.energyMt,craterKm:e.craterR*2,diameterM:e.diameterM,dead:e.report.total,mag:e.magnitude,hour:Math.floor(h),minute:Math.floor(h%1*60),hits:d,expert:Math.floor(Math.random()*Hr.en.length),drop:Math.round(3+Math.min(60,Math.log10(1+e.report.total)*4+Math.random()*6))};this.lastCtx=f;const v=e.report.cities.find(w=>w.city===o),g=l<Math.max(e.blastR,o.radiusKm)&&(v?.killed??0)>5e3;let m;e.water&&e.report.total<1e3?m="ocean":e.report.total<50?m=e.airburst&&l<e.lightR?"airburstShow":"harmless":g?m=f.hour<5?"cityNight":"cityDirect":e.airburst&&l<e.lightR&&e.report.total<1e5?m="airburstShow":l<400?m="cityNear":m="rural",this.schedule(.2,m,f,!0);const p=["expert"],_=e.report.total;g&&Lh[o.name]&&this.schedule(4,"landmark",f,!0),d>=2&&p.push("repeat"),!e.water&&_>100&&e.thermalR>1&&p.push("fires"),_>1e4&&u&&p.push("refugees","animals"),_>1e5&&p.push("markets","insurance"),_>1e5&&!e.water&&p.push("sports"),_>1e3&&p.push("politics","social","conspiracy"),e.magnitude>=5.5&&u&&p.push("quake"),e.water&&e.energyMt>5&&l<2500&&p.push("tsunami","tsunami"),e.craterR>.15&&!e.water&&p.push("crater"),c&&_>1e4&&p.push("neighbor"),e.globalKill>.005&&p.push("winter"),kl(p);const M=Math.min(p.length,_>1e6?5:_>1e3?4:2),x=new Set;let C=6;for(const w of p){if(x.size>=M)break;x.has(w)||(x.add(w),this.schedule(C,w,f,w==="tsunami"),C+=6+Math.random()*6)}e.globalKill>.05&&this.schedule(2.5,"global",f,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+C+15),_>5e3&&!e.water&&(this.scheduleGame(3600*(2+Math.random()*3),"afterHours",f,t),this.scheduleGame(3600*(22+Math.random()*6),"afterDay",f,t),_>2e5&&this.scheduleGame(3600*24*(6+Math.random()*2),"afterWeek",f,t))}onIncoming(e,t,i){const a=jt(e,t,1);let s,r=1/0;for(const l of this.cities){const c=Math.acos(Math.max(-1,Math.min(1,a.dot(l.dir))))*we;c<r&&(r=c,s=l)}if(!s||r>Math.max(60,i)||s.alive<s.pop0*.3)return;const o={...this.lastCtx??this.emptyCtx(),city:s,dist:r,dead:0};this.schedule(0,"foreshadow",o,!1)}onTsunamiHit(e,t,i,a,s){const o={...this.lastCtx??this.emptyCtx(),city:e,dead:t,runup:i,ocean:Zr(a,s),dist:0};this.schedule(0,"tsunamiHit",o,!0)}onIce(e,t,i,a,s){const r=this.placeCtx(e,t,s.total);r.sea=a,r.vol=i,this.schedule(.2,"iceStrike",r,!0);const o=["expert","markets","politics","social","conspiracy"];kl(o),o.slice(0,2).forEach((l,c)=>this.schedule(8+c*9,l,r,!1)),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onBoil(e,t,i,a,s,r){const o=this.placeCtx(e,t,s.total);o.sea=a,o.vol=i,this.schedule(.2,"boilStart",o,!0);const l=["expert","animals","markets","conspiracy","social"];kl(l),l.slice(0,2).forEach((c,u)=>this.schedule(8+u*9,c,o,!1)),r>.05&&this.schedule(4,"global",o,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onSeaLevel(e,t,i,a){const s=this.cities.filter(d=>d.alive>d.pop0*.2),r=a?s.filter(d=>a.has(d)):[],o=(r.length?r:s).slice(0,60),l=o[Math.floor(Math.random()*o.length)]??this.cities[0],c=this.lastCtx??this.emptyCtx(),u={...c,city:l,refuge:c.refuge,sea:e,dist:0};let h;t?h=i>=2500?"waterWorld":"seaRise":i<=-1e4?h="dryWorld":i===-130?h="shelfDry":h="seaFall",this.schedule(.5,h,u,!0)}onCityFlooded(e,t,i){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==e&&r.cc===e.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"cityFlooded",{...a,city:e,refuge:s,dead:t,sea:i,dist:0},!0)}onP4(e,t,i,a,s,r){const o=this.placeCtx(t,i,a);if(r&&(o.city=r),o.mag=s,e==="flare"){const c=this.cities.filter(u=>u.pop0>5e6);o.city=c[Math.floor(Math.random()*c.length)]??o.city}this.schedule(e==="gooCity"?.3:.6,e==="quake"?"megaquake":e,o,!0);const l=e==="emp"?"empAfter":e==="flare"?"flareAfter":e==="quake"?"quakeAfter":e==="volcano"?"volcanoAfter":null;l&&this.scheduleGame(3600*(18+Math.random()*30),l,o,-1),this.nextAmbient=Math.max(this.nextAmbient,this.time+25)}onVaccine(e,t,i,a=0){const s=this.lastCtx??this.emptyCtx();this.schedule(e==="vaxRollout"?1:.5,e,{...s,city:i,virus:t,share:a,dist:0},e!=="vaxRollout")}onMutation(e,t){const i=this.lastCtx??this.emptyCtx();this.schedule(.3,"mutation",{...i,city:e,virus:t,dist:0},!0)}onClimate(e,t,i){const a=this.cities.filter(u=>u.alive>u.pop0*.2),s=e==="coldSnap"||e==="deepFreeze"?a.filter(u=>Math.abs(u.lat)>40):e==="heatWave"||e==="scorch"?a.filter(u=>Math.abs(u.lat)<35):a,r=s.length?s:a.length?a:this.cities,o=r[Math.floor(Math.random()*Math.min(r.length,50))],l=this.lastCtx??this.emptyCtx(),c=this.cities.find(u=>u!==o&&u.cc===o.cc&&u.alive>u.pop0*.5)??l.refuge;this.schedule(.5,e,{...l,city:o,refuge:c,temp:t,sea:i,dist:0},!0)}placeCtx(e,t,i){const a=jt(e,t,1),s=this.cities.map(l=>({c:l,d:Math.acos(Math.max(-1,Math.min(1,a.dot(l.dir))))*we})).sort((l,c)=>l.d-c.d),r=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+t/15)%24+24)%24,o={city:s[0].c,dist:s[0].d,second:s[1].c,refuge:s.find(l=>l.c.alive>l.c.pop0*.6&&l.d>300)?.c,ocean:Zr(e,t),energyMt:0,craterKm:0,diameterM:0,dead:i,mag:0,hour:Math.floor(r),minute:Math.floor(r%1*60),hits:0,expert:Math.floor(Math.random()*Hr.en.length),drop:Math.round(4+Math.random()*12)};return this.lastCtx=o,o}onPlagueRelease(e,t){const i={...this.placeCtx(e.lat,e.lon,0),city:e,virus:t};this.schedule(4,"plagueZero",i,!0)}onPlagueSpread(e,t,i){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueSpread",{...a,city:e,second:t??a.second,virus:i,dist:0},!0)}onPlagueCity(e,t,i){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==e&&r.cc===e.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"plagueCity",{...a,city:e,refuge:s,dead:t,virus:i,dist:0},!0)}onPlagueWave(e,t,i){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueWave",{...a,sick:e,dead:t,virus:i},!0)}onPlagueEnd(e,t,i){const a=this.lastCtx??this.emptyCtx();this.schedule(1,"plagueEnd",{...a,city:i??a.city,dead:e,virus:t},!0)}onRewind(){this.queue=[],this.gameQueue=[],this.countryHits.clear(),this.lastCtx&&this.schedule(1.5,"rewind",this.lastCtx,!0)}update(e,t=this.gameNow,i=()=>!0){this.time+=e,this.gameNow=t;for(let a=this.gameQueue.length-1;a>=0;a--){const s=this.gameQueue[a];s.gameAt>t||(this.gameQueue.splice(a,1),(s.impactId<0||i(s.impactId))&&this.schedule(Math.random()*3,s.cat,s.ctx,!1))}for(this.queue.sort((a,s)=>a.at-s.at);this.queue.length&&this.queue[0].at<=this.time;){const a=this.queue.shift(),s=a.ctx.city;this.publish(this.render(a.cat,a.ctx),a.breaking,a.where??(s?{lat:s.lat,lon:s.lon}:void 0))}if(this.time>=this.nextAmbient&&this.queue.length===0){const a=this.world(),s=a.dead/a.total;let r;a.alive<a.total*.03?r=Math.random()<.5?"extinction":"endtimes":Math.random()<.2&&s>0?r="lore":s<1e-5?r="calm":s<.02?r="uneasy":s<.7?r="panic":r="endtimes";const o=this.lastCtx??this.emptyCtx(),l=r!=="calm"&&r!=="extinction"&&r!=="endtimes"&&r!=="lore"&&o.city;this.publish(this.render(r,o),!1,l?{lat:o.city.lat,lon:o.city.lon}:void 0),this.nextAmbient=this.time+18+Math.random()*20}}schedule(e,t,i,a){this.queue.push({at:this.time+e,cat:t,ctx:i,breaking:a})}scheduleGame(e,t,i,a){this.gameQueue.push({gameAt:this.gameNow+e,cat:t,ctx:{...i},impactId:a})}emptyCtx(){const e=this.cities[Math.floor(Math.random()*40)];return{city:e,dist:0,refuge:e,ocean:"pacific",energyMt:0,craterKm:0,diameterM:0,dead:0,mag:0,hour:12,minute:0,hits:0,expert:0,drop:5}}render(e,t){const i=Hn(),a=AM[i][e],s=`${i}:${e}`,r=this.used.get(s)??[];let o=Math.floor(Math.random()*a.length);for(let v=0;v<6&&r.includes(o);v++)o=Math.floor(Math.random()*a.length);r.push(o),r.length>Math.max(1,a.length-2)&&r.shift(),this.used.set(s,r);const l=v=>v?i==="fi"?v.nameFi:v.name:"—",c=this.world(),u=t.city?Lh[t.city.name]:void 0,h=t.city?Uy[t.city.cc]:void 0,d={city:l(t.city),country:h?h[i]:"—",dead:Vi(t.dead),energy:ua(t.energyMt),crater:qt(t.craterKm),dist:Math.round(t.dist),landmark:u?u[i]:l(t.city),time:i==="fi"?`${t.hour}.${String(t.minute).padStart(2,"0")}`:`${t.hour}:${String(t.minute).padStart(2,"0")}`,second:l(t.second??t.refuge),refuge:l(t.refuge??t.second),ocean:W(`ocean.${t.ocean}`),mag:pt(Math.max(0,t.mag),1),hits:t.hits,expert:Hr[i][t.expert%Hr[i].length],diam:fo(Math.max(10,t.diameterM*.1)),tag:(t.city?.name??"Earth").replace(/[^A-Za-z0-9]/g,""),alive:Vi(c.alive),drop:t.drop,runup:pt(t.runup??0,0),sea:Hi(t.sea??0),vol:`${Vi(t.vol??0)} km³`,virus:t.virus??"—",sick:Vi(t.sick??0),temp:mo(t.temp??0),pct:t.share!==void 0?`${Math.round(t.share*100)} %`:pt(c.dead/c.total*100,1),leader:(_M[t.city?.cc??""]??SM)[i],media:bM[t.city?.cc??""]??wM[i]};let f=nf(a[o],d);return f=f.charAt(0).toUpperCase()+f.slice(1),f}}function kl(n){for(let e=n.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}}await Py();rf();rM();const kM=document.getElementById("stage"),hi=new Fx({antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});let va=Math.min(window.devicePixelRatio,2);hi.setPixelRatio(va);hi.setSize(window.innerWidth,window.innerHeight);hi.outputColorSpace=It;kM.appendChild(hi.domElement);const ti=new Ox;ti.background=new ve(0,0,0);const gt=new Ei(45,window.innerWidth/window.innerHeight,.01,4e6),_n=new ty(hi);_n.addPass(new iy(ti,gt));const nu=new cs(new Ae(window.innerWidth/2,window.innerHeight/2),.8,.55,1);_n.addPass(nu);_n.addPass(new sy);let Fn=G1(),hs=Fn==="auto"?ff():Fn;const CM=new j1;let au=n=>{};function su(){const n=hf[hs];va=Math.min(window.devicePixelRatio,n.dpr),hi.setPixelRatio(va),hi.setSize(window.innerWidth,window.innerHeight),_n.setPixelRatio(va),_n.setSize(window.innerWidth,window.innerHeight),nu.enabled=n.bloom,_a.quality=n.cloudSteps,au(n),document.querySelectorAll("#qualCtl button").forEach(e=>e.classList.toggle("on",e.dataset.q===Fn))}su();const Je=new co,at=new zy,vf=tu.load(Hy,Qi);vf.then(n=>{at.grid=n}).catch(n=>console.warn("population grid",n));const ge=new mM,Ms=new gM,Mt=new RM(at.cities,(n,e,t)=>Ms.push(n,e,t),()=>({alive:at.alive,dead:at.dead,total:Qi})),yi=n=>Hn()==="fi"?n.nameFi:n.name,Sa=new T1(at,(n,e,t,i)=>{ge.log(W("log.tsunami",{city:yi(n),runup:Math.round(t),n:tt(e)}),"global"),Mt.onTsunamiHit(n,e,t,i.lat,i.lon),Di()}),Ut=new sM,Be=new D1,Xt=new O1,ht=new V1;Sa.seaLevel=()=>Be.level;const ha=[];let Cl=0;function Ro(n,e){ha.push({prio:n,run:e}),ha.sort((t,i)=>i.prio-t.prio),ha.length=Math.min(ha.length,8)}function PM(n){Cl-=n,!(Cl>0||!ha.length)&&(ha.shift().run(),Cl=5)}const xi=new js(at,(n,e)=>Ro(n.pop0,()=>{ge.log(W("log.flooded",{city:yi(n),n:tt(e)}),"global"),Mt.onCityFlooded(n,e,Be.level)})),Ge=new Qy(at),yo=new eM,ko=new tM;let Gi=Date.now();{const n=Number(sa("drchaos.clock.v1"));n>0&&(Gi=n)}const LM=[1e6,1e8,1e9],ds=new Map;Ge.onSpread=(n,e,t)=>{e&&ko.add(e.dir,n.dir,xn);const i=t.citiesReached();e&&(i<=5||n.pop0>12e6)&&Ro(n.pop0*(i<=5?10:1),()=>{ge.log(W("log.plagueSpread",{city:yi(n),from:yi(e),name:t.name}),"global"),Mt.onPlagueSpread(n,e,t.name)})};Ge.onOverwhelmed=(n,e)=>Ro(n.pop0*2,()=>{ge.log(W("log.plagueCity",{city:yi(n),name:e.name}),"global"),Mt.onPlagueCity(n,Math.round(n.pop0-n.alive),e.name)});Ge.onVaccineStart=n=>{ge.log(W("log.vaxStart",{name:n.name}),"global"),Mt.onVaccine("vaxRace",n.name,Co())};Ge.onVaccineStall=n=>{ge.log(W("log.vaxStall",{name:n.name}),"global"),Mt.onVaccine("vaxStall",n.name,Co())};Ge.onVaccine=n=>{ge.log(W("log.vaxReady",{name:n.name}),"global"),ge.log(W("log.mutateHint"),"info"),Mt.onVaccine("vaxReady",n.name,Co()),Di()};Ge.onVaccinated=(n,e)=>{ge.log(W("log.vaxShare",{pct:tt(n*100),name:e.name}),"global"),Mt.onVaccine("vaxRollout",e.name,Co(),n)};function Co(){const n=at.cities.filter(e=>e.alive>e.pop0*.6&&e.pop0>3e6);return n[Math.floor(Math.random()*Math.min(n.length,25))]??at.cities[0]}const td=["β","γ","δ","ε","ζ","η","θ","κ","λ","μ","ξ","π","σ","φ","ω"];function xf(){const n=Ge.mutable();if(!n)return;const e=Ge.hottest(n),t=Ge.nodes[e].city,i=Po(),s=`${n.name.replace(/-[^-]+$/,"")||"X"}-${td[Math.min(td.length-1,n.vax.gen)]}`,r=n.name;Ge.mutate(n,s)&&(ds.set(s,ds.get(r)??0),Je.add({lat:t.lat,lon:t.lon,dir:[t.dir.x,t.dir.y,t.dir.z],t0:Yt,tReal0:xn,tsuK:0,tsuCap:0,tsuReach:0,craterR:0,blastR:0,thermalR:0,lightR:0,burstAltKm:0,fireLife:0,water:!1,seed:0,energyMt:0,name:s,kind:"plague",label:s,snap:i}),Ut.unlock(),Ut.whoosh(.8,.2),ge.flash(.25),ge.log(W("log.mutated",{name:s,city:yi(t)}),"global"),Mt.onMutation(t,s),Di())}document.getElementById("btnMutate").addEventListener("click",n=>{n.stopPropagation(),xf()});window.addEventListener("keydown",n=>{n.target?.tagName!=="INPUT"&&(n.key==="m"||n.key==="M")&&xf()});Ge.onBurnout=n=>{ge.log(W("log.plagueEnd",{n:Vi(n.totalDead),name:n.name}),"global"),Mt.onPlagueEnd(n.totalDead,n.name),ds.delete(n.name),Di()};const he={uImpacts:{value:Je.texture},uImpCells:{value:Je.cellTex},uImpList:{value:Je.listTex},uTime:{value:0},uSunDir:{value:Vd(new Date(Gi))},uCamAlt:{value:2e4},uPrev:{value:new je(1,0,0,0)},uPrevR:{value:new je},uDayAlways:{value:0},uRealTime:{value:0},uFxTime:{value:0},uTerrainExag:{value:1},uTgt:{value:Array.from({length:Ja},()=>new je(1,0,0,-1))},uTgtR:{value:new Array(Ja).fill(0)},uPxScale:{value:800},uSeaLevel:{value:0},uSeaFill:{value:null},uSeaFillDeep:{value:null},uHasSeaFill:{value:0},uSick:{value:null},uHasSick:{value:0},uTsuTex:{value:null},uDust:{value:0},uTempAnom:{value:0},uSteam:{value:0},uIceMelt:{value:0},uBasin:{value:null},uHasBasin:{value:0},uEjecta:{value:new je(1,0,0,0)},uEjectaK:{value:0},uTsuIds:{value:new je(-1,-1,-1,-1)},uGooTex:{value:null},uGooIds:{value:new je(-1,-1,-1,-1)}};let ra=null,ki=null;function yf(){if(!ki)return;ki.clear();let n=!1;for(const e of Je.impacts){if(e.kind!=="goo")continue;const t=e.power??100,i=e.gooR??0,a=Yt-i/t*86400;Math.abs(e.t0-a)>1&&(e.t0=a,n=!0),ki.add(e,t,i)}n&&Je.refresh()}function DM(n){const e=at.cities,t=new Float64Array(e.length),i=new P;for(let r=0;r<n.pop.length;r++){const o=n.pop[r];if(o<=0)continue;const l=n.cellLat(r)*Math.PI/180,c=n.cellLon(r)*Math.PI/180;i.set(Math.cos(l)*Math.cos(c),Math.sin(l),-Math.cos(l)*Math.sin(c));let u=0,h=-2;for(let d=0;d<e.length;d++){const f=e[d].dir.x*i.x+e[d].dir.y*i.y+e[d].dir.z*i.z;f>h&&(h=f,u=d)}t[u]+=o}const a=e.map((r,o)=>Math.max(0,t[o]-r.pop0)),s=a.reduce((r,o)=>r+o,0)||1;return a.map(r=>r/s)}const ba=wy();py(ba.elev.load,ba.elev.maxZ);document.getElementById("attrib").textContent=ba.credit;document.getElementById("attribFull").textContent=ba.attribution;he.uSick.value=yo.texture;const nn=new yy(hi,he,ba);au=n=>{nn.splitPx=n.splitPx};au(hf[hs]);setTimeout(()=>_y(ba).then(n=>{he.uSeaFill.value=n.shallow,he.uSeaFillDeep.value=n.deep,he.uHasSeaFill.value=1}).catch(n=>console.warn("sea fill",n)),4e3);ti.add(nn.group);setTimeout(()=>vf.then(n=>iu.build(ba.elev,n)).then(n=>{Sa.field=n,xi.field=n,he.uTsuTex.value=n.tsuTex,he.uBasin.value=n.basinTex,ra=n,Ge.setHinterlands(DM(n)),ki=new w1(n,at,e=>Ro(e.pop0,()=>{ge.log(W("log.gooCity",{city:yi(e)}),"global"),Mt.onP4("gooCity",e.lat,e.lon,e.pop0,0,e)})),he.uGooTex.value=ki.tex,yf()}).catch(n=>console.warn("world field",n)),5e3);ti.add(q1(he.uSunDir,he.uCamAlt,he.uDayAlways,{uDust:he.uDust,uEjecta:he.uEjecta,uEjectaK:he.uEjectaK,uTime:he.uTime,uSteam:he.uSteam}));const Mf=X1();ti.add(Mf);const Lc=$1();ti.add(Lc.group);const _f=new P;ti.add(ko.group);const bf=new aM(at.cities,he.uSunDir,he.uDayAlways);ti.add(bf.points);const IM=new yM(at.cities),qs=new qx(16777215,2.5);ti.add(qs,qs.target,new Xx(4210768,1.2));const Dc=n=>n.reduce((e,t)=>e+(t.waterKm3??0),0);if(Je.load()){try{const n=JSON.parse(sa("drchaos.pop.v1")||"null");n&&at.restore(n);const e=JSON.parse(sa("drchaos.flood.v1")||"null");e&&xi.restore(e),Xt.restore(JSON.parse(sa("drchaos.dust.v1")||"null")),ht.restore(JSON.parse(sa("drchaos.climate.v1")||"null"));const t=JSON.parse(sa("drchaos.plague.v1")||"null");t&&Ge.restore(t.e,t.name||"plague")}catch{}Be.snap(Dc(Je.impacts)+ht.meltWaterKm3)}const At=new Ay(gt,hi.domElement);Ms.onTap=(n,e)=>{Ut.unlock(),At.flyTo(n,e,Math.min(Math.max(At.range,600),2500),2.5)};const Sf=()=>21e3*Math.max(1,.85/gt.aspect);{const n=Ti(he.uSunDir.value);At.lat=25,At.lon=n.lon,At.range=7e4,At.flyTo(25,n.lon+10,Sf(),3.5)}let Yt=0,xn=0,ui=1,Pl=0;const en=[],On=[];let xa=0;function wf(n,e){const t=nn.sampleColor(n,e);let i=!1;if(t){const[r,o,l]=t,c=.2126*r+.7152*o+.0722*l;i=l>r+12&&l>o*.85&&c<120}const a=nn.sampleElevation(n,e);if(a===null)return i;const s=Be.level;return s<-.05?a<s&&a!==0:a<-10||a===0||a<2&&i||s>.05&&a<s}function ru(n,e){let t=at.cities[0],i=1/0;for(const r of at.cities){const o=oy(n,r.dir);o<i&&(i=o,t=r)}if(i<40)return yi(t);if(i<400)return W("where.near",{d:Math.round(i),city:yi(t)});const{lat:a,lon:s}=Ti(n);return e?W(`ocean.${Zr(a,s)}`):sf(a,s)}const UM=n=>{const e=ru(new P(...n.dir),n.water);return n.kind==="plague"?`${e} · ☣ ${n.label??""}`:n.kind==="ice"||n.kind==="boil"?`${e} · ${n.kind==="ice"?"❄":"♨"} ${Vi(Math.abs(n.waterKm3??0))} km³`:`${e} · ${ua(n.energyMt)}`},Zi=[];function NM(){for(let t=Zi.length-1;t>=0;t--)Zi[t].m.done&&Zi.splice(t,1);const n=he.uTgt.value,e=he.uTgtR.value;for(let t=0;t<Ja;t++){const i=Zi[Zi.length-1-t];i?(n[t].set(i.dir.x,i.dir.y,i.dir.z,i.m.progress),e[t]=i.r):n[t].w=-1}}function Ef(n){const e={...ge.spec},t=ge.result,{lat:i,lon:a}=Ti(n),s=wf(i,a);let r;if(t.kind==="plague"){const o=Ge.nearest(n.clone().normalize(),1500);if(o<0){ge.log(W("log.plagueNobody"),"info");return}if(!Ge.find(ge.weaponName)&&Ge.outbreaks.length>=ho){ge.log(W("log.plagueMax",{n:ho}),"info");return}const l=Ge.nodes[o].city,c=jt(l.lat,l.lon,we+Math.max(0,nn.sampleElevation(l.lat,l.lon)??0)/1e3),u={...ge.strain},h=ge.weaponName;r=new Tl(c,30,()=>FM(o,u,h),"bio"),en.push(r),Zi.push({m:r,dir:c.clone().normalize(),r:0}),ti.add(r.group),Ut.whoosh(r.duration,.2);return}if(t.kind==="emp"){r=new $h(n,t.burstAltKm,4,"iron",gt,()=>Ll(n,t,s)),en.push(r),Zi.push({m:r,dir:n.clone().normalize(),r:t.blackout??0}),ti.add(r.group),Ut.whoosh(r.duration,.4);return}if(t.kind==="goo"){if(s){ge.log(W("log.gooWater"),"info");return}r=new Tl(n,40,()=>Ll(n,t,s),"bio"),en.push(r),Zi.push({m:r,dir:n.clone().normalize(),r:0}),ti.add(r.group),Ut.whoosh(r.duration,.2);return}if(t.kind==="flare"||t.kind==="quake"||t.kind==="volcano"){Ll(n,t,s);return}if(t.kind==="boil"){if(!s){ge.log(W("log.boilLand"),"info");return}r=new Tl(n,t.thermalR,()=>{id(n,t,e.diameterM,s),Ut.sizzle(r.burnSeconds)})}else{const o=t.kind==="ice"?Math.min(e.diameterM,8e5):e.diameterM,l=t.kind==="ice"?{fieldR:Vs(e.diameterM).r,count:14+Math.round(Math.min(26,Vs(e.diameterM).r/60))}:void 0;r=new $h(n,t.burstAltKm,o,e.composition,gt,()=>id(n,t,e.diameterM,s),l),t.kind==="rock"&&t.lightR>20&&r.duration>2.5&&Mt.onIncoming(i,a,t.blastR)}en.push(r),Zi.push({m:r,dir:n.clone().normalize(),r:t.kind==="boil"?t.thermalR:Math.max(t.blastR,t.craterR)}),ti.add(r.group),Ut.whoosh(r.duration,t.kind==="boil"?.5:Math.min(1,Math.log10(e.diameterM)/5))}function Po(){const n=Je.impacts[Je.impacts.length-400];return n&&delete n.snap,JSON.stringify({p:at.serialize(),e:Ge.outbreaks.length||Ge.totalDead>0?Ge.serialize():null,f:xi.serialize(),d:Gi,u:Xt.serialize(),k:ht.serialize()})}function FM(n,e,t){const i=Ge.nodes[n].city,a=Po();Je.add({lat:i.lat,lon:i.lon,dir:[i.dir.x,i.dir.y,i.dir.z],t0:Yt,tReal0:xn,tsuK:0,tsuCap:0,tsuReach:0,craterR:0,blastR:0,thermalR:0,lightR:0,burstAltKm:0,fireLife:0,water:!1,seed:0,energyMt:0,name:t,kind:"plague",label:t,snap:a});const s=!!Ge.find(t);if(!Ge.release(e,n,Yt,t)){ge.log(W("log.plagueMax",{n:ho}),"info"),Je.truncate(Je.impacts.length-1);return}s||ds.set(t,0),ge.log(W("log.plague",{name:t,city:yi(i)}),"global"),Mt.onPlagueRelease(i,t),ui<86400&&setTimeout(()=>ge.log(W("log.plagueHint"),"info"),3e3),Di()}function Ll(n,e,t){let{lat:i,lon:a}=Ti(n),s=t,r=0,o="";if(e.kind==="quake"){const p=g1(i,a);p?(i=p.lat,a=p.lon,r=p.bearing):r=Math.random()*Math.PI,s=wf(i,a)}else if(e.kind==="volcano"){const p=v1(i,a);p&&(i=p.lat,a=p.lon,ge.log(W("log.volcanoSnap",{name:p.name}),"info"),o=p.name),r=x1(i),s=!1}else e.kind==="flare"&&({lat:i,lon:a}=Ti(he.uSunDir.value.clone()));const l=jt(i,a,1),c=e.kind==="quake"&&s?u1(e.magnitude):{K:0,cap:0,reach:0},u=Po(),h=ge.weaponName,d=Je.add({lat:i,lon:a,dir:[l.x,l.y,l.z],t0:Yt,tReal0:xn,tsuK:c.K,tsuCap:c.cap,tsuReach:c.reach,craterR:e.craterR,blastR:e.blastR,thermalR:e.thermalR,lightR:e.lightR,burstAltKm:e.burstAltKm,fireLife:e.fireLife,water:s,seed:Math.random()*1e3,energyMt:e.energyMt,name:h,globalKill:0,kind:e.kind,bearing:r,lengthKm:e.lengthKm??0,power:e.kind==="flare"?e.blackout:e.kind==="goo"?e.gooSpeed:ge.power,snap:u});o||(o=ru(l,s));let f={total:0,cities:[]};(e.kind==="emp"||e.kind==="quake"||e.kind==="volcano")&&(f=at.applyImpact(d,Je.impacts.filter(p=>p!==d)));let v="";if(e.kind==="emp")v=W("log.emp",{where:o,r:qt(e.blackout??0)});else if(e.kind==="flare")at.queueGlobal((e.indirect??0)*(e.blackout??0)),v=W("log.flare",{pct:tt((e.blackout??0)*100)});else if(e.kind==="goo")v=W("log.goo",{where:o,v:tt(e.gooSpeed??0)}),ki&&ki.add(d,e.gooSpeed??100);else if(e.kind==="quake")v=W("log.quake",{mag:pt(e.magnitude,1),where:o,len:qt(e.lengthKm??0)}),Sa.onImpact(d);else if(e.kind==="volcano"){v=W("log.volcano",{where:o,vei:tt(ge.power)}),Xt.addTau(e.dustTau??0);const p=new mf(jt(i,a,we),{...e,energyMt:ge.power>=8?3e3:400,airburst:!1,burstAltKm:0,fireballR:e.craterR*.8},!1);ti.add(p.group),On.push({fx:p,pos:jt(i,a,we)})}f.total>0&&(v+=" — "+W("log.dead",{n:tt(f.total)})),f.cities.length&&(v+=`<br>${f.cities.slice(0,3).map(p=>`${yi(p.city)} −${tt(p.killed)}`).join(", ")}`),ge.log(v,"global"),Mt.onP4(e.kind,i,a,f.total,e.magnitude);const g=gt.position.distanceTo(l.clone().multiplyScalar(we)),m=e.kind==="quake"?Math.min(1,(e.magnitude-7)/3):e.kind==="volcano"?.8:e.kind==="flare"?.5:.4;e.kind!=="goo"&&ge.flash(e.kind==="flare"?.5:.3*m),e.kind==="quake"||e.kind==="volcano"?(xa=Math.max(xa,m*Math.min(1,((e.lightR??0)*2+50)/g)*1.5),Ut.boom(m,.6)):Ut.whoosh(.6,.6),Di()}function id(n,e,t,i){const{lat:a,lon:s}=Ti(n),r=n.clone().normalize(),o=n1(e,i),l=Po(),c=Je.add({lat:a,lon:s,dir:[r.x,r.y,r.z],t0:Yt,tReal0:xn,tsuK:o.K,tsuCap:o.cap,tsuReach:o.reach,craterR:e.craterR,blastR:e.blastR,thermalR:e.thermalR,lightR:e.lightR,burstAltKm:e.burstAltKm,fireLife:e.fireLife,water:i,seed:Math.random()*1e3,energyMt:e.energyMt,name:`${t} m`,globalKill:e.globalKill,kind:e.kind,waterKm3:e.waterKm3,snap:l,...e.kind==="ice"?{iceR:Vs(t).r,iceLife:Vs(t).life}:{}});if(e.kind!=="boil"){const M=new mf(n,e,i,e.kind==="ice"?{fieldR:Vs(t).r}:void 0);ti.add(M.group),On.push({fx:M,pos:n.clone()})}e.kind==="rock"&&(Xt.add(e.energyMt,i),e.energyMt>=Kh&&(he.uEjecta.value.set(r.x,r.y,r.z,Yt),he.uEjectaK.value=Math.min(1,.35+Math.log10(e.energyMt/Kh)/3))),e.kind==="boil"&&ht.addVapour(-e.waterKm3);const u=Be.targetLevel;e.waterKm3&&(Be.add(e.waterKm3),ge.refreshText());const h=at.applyImpact(c,Je.impacts.filter(M=>M!==c)),d=ru(r,i),f=`${Vi(Math.abs(e.waterKm3))} km³`;let v=e.kind==="ice"?W("log.ice",{where:d,vol:f,sea:Hi(Be.targetLevel)}):e.kind==="boil"?W("log.boil",{where:d,vol:f,sea:Hi(Be.targetLevel)}):W(e.airburst?"log.airburst":"log.impact",{energy:ua(e.energyMt),where:d});v+=" — "+(h.total>0?W("log.dead",{n:tt(h.total)}):W("log.none")),h.cities.length&&(v+=`<br>${h.cities.slice(0,3).map(M=>`${yi(M.city)} −${tt(M.killed)}`).join(", ")}`),ge.log(v),e.globalKill>.005&&(at.queueGlobal(e.globalKill),ge.log(W(e.kind==="boil"?"log.steam":"log.winter",{pct:tt(e.globalKill*100)}),"global")),Sa.onImpact(c),e.kind==="ice"?Mt.onIce(a,s,e.waterKm3,Be.targetLevel-u,h):e.kind==="boil"?Mt.onBoil(a,s,-e.waterKm3,Be.targetLevel-u,h,e.globalKill):Mt.onImpact({lat:a,lon:s,water:i,airburst:e.airburst,energyMt:e.energyMt,craterR:e.craterR,blastR:e.blastR,thermalR:e.thermalR,lightR:e.lightR,diameterM:t,magnitude:e.magnitude,globalKill:e.globalKill,report:h},c.id);const g=gt.position.distanceTo(n),m=n.dot(gt.position.clone().sub(n))>0,p=e.kind==="boil"?.35:Math.min(1,Math.max(0,(Math.log10(e.energyMt)+3)/11)),_=e.kind==="boil"?.3:Math.min(1,(e.lightR*2+50)/g);m&&ge.flash(Math.min(.9,p*.9*(.3+_))),xa=Math.max(xa,p*_),Ut.boom(p,_),Di()}function Di(){Je.save();try{Nn("drchaos.pop.v1",JSON.stringify(at.serialize())),Nn("drchaos.flood.v1",JSON.stringify(xi.serialize())),Nn("drchaos.plague.v1",JSON.stringify({e:Ge.serialize()})),Nn("drchaos.dust.v1",JSON.stringify(Xt.serialize())),Nn("drchaos.climate.v1",JSON.stringify(ht.serialize()))}catch{}Lo()}function Lo(){Nn("drchaos.clock.v1",String(Math.round(Gi)))}setInterval(Lo,1e4);window.addEventListener("pagehide",()=>{Lo(),ys()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Lo(),ys())});const Tf=[1,5,20,60,150,400,1e3,2500,5e3],Af=[-5,-60,-130,-1e3,-3e3,-6e3,-1e4];let Ic=0,Uc=0;function Rf(){Ic=Math.max(0,...Tf.filter(n=>Be.level>=n)),Uc=Math.min(0,...Af.filter(n=>Be.level<=n))}Rf();function OM(){const n=Tf.filter(t=>t>Ic&&Be.level>=t).pop();n!==void 0&&(Ic=n,Mt.onSeaLevel(Be.level,!0,n,xi.coastal),ge.log(`${W("stat.sea")}: <b>${Hi(Be.level)}</b>`,"global"));const e=Af.filter(t=>t<Uc&&Be.level<=t).pop();e!==void 0&&(Uc=e,Mt.onSeaLevel(Be.level,!1,e,xi.coastal),ge.log(`${W("stat.sea")}: <b>${Hi(Be.level)}</b>`,"global"))}const kf=[-3,-10,-18],Cf=[4,15,40],Pf=[.1,.5,.99];let Nc=0,Fc=0,Oc=0;function Lf(){Nc=Math.min(0,...kf.filter(n=>ht.dT<=n)),Fc=Math.max(0,...Cf.filter(n=>ht.dT>=n)),Oc=Math.max(0,...Pf.filter(n=>ht.meltShare>=n))}Lf();function BM(){const n=kf.filter(i=>i<Nc&&ht.dT<=i).pop();n!==void 0&&(Nc=n,Mt.onClimate(n<=-10?"deepFreeze":"coldSnap",ht.dT,Be.level),ge.log(W("log.climate",{temp:mo(ht.dT)}),"global"));const e=Cf.filter(i=>i>Fc&&ht.dT>=i).pop();e!==void 0&&(Fc=e,Mt.onClimate(e>=15?"scorch":"heatWave",ht.dT,Be.level),ge.log(W("log.climate",{temp:mo(ht.dT)}),"global"));const t=Pf.filter(i=>i>Oc&&ht.meltShare>=i).pop();t!==void 0&&(Oc=t,Mt.onClimate("iceMelt",ht.dT,Be.level),ge.log(W("log.iceMelt",{pct:tt(ht.meltShare*100),sea:Hi(Be.targetLevel)}),"global"))}At.onTap=(n,e)=>{Ut.unlock();const t=At.pick(n,e);t&&(Ef(t),Df(t))};At.onHover=(n,e)=>{if(n===null||e===null){he.uPrev.value.w=0;return}const t=At.pick(n,e);t?Df(t):he.uPrev.value.w=0};function Df(n){const e=n.clone().normalize();he.uPrev.value.set(e.x,e.y,e.z,1)}function If(){const n=ge.result;he.uPrevR.value.set(n.craterR,n.blastR,n.thermalR,n.lightR)}ge.onChange=If;ge.seaKm3=()=>Be.targetKm3;If();window.addEventListener("pointerdown",()=>Ut.unlock(),{once:!0});const _t=n=>document.getElementById(n),ar=_t("menu"),_s=n=>{ar.classList.toggle("hidden",!n),_t("btnMenu").setAttribute("aria-expanded",String(n)),_t("btnMenu").classList.toggle("on",n)};_t("btnMenu").addEventListener("click",n=>{n.stopPropagation(),_s(ar.classList.contains("hidden"))});ar.addEventListener("click",n=>n.stopPropagation());window.addEventListener("pointerdown",n=>{!ar.classList.contains("hidden")&&!ar.contains(n.target)&&n.target!==_t("btnMenu")&&!_t("btnMenu").contains(n.target)&&_s(!1)});for(const n of["btnTime","btnHelp","btnHome"])_t(n).addEventListener("click",()=>_s(!1));_t("btnSun").addEventListener("click",()=>{if(he.uDayAlways.value=he.uDayAlways.value?0:1,_t("btnSun").classList.toggle("on",!!he.uDayAlways.value),he.uDayAlways.value){const n=gt.matrixWorld.elements;_f.set(-n[8],-n[9],-n[10]).addScaledVector(Ys.set(n[0],n[1],n[2]),-.42).addScaledVector(Ys.set(n[4],n[5],n[6]),.24).normalize()}ge.log(W(he.uDayAlways.value?"log.dayOn":"log.dayOff"),"info")});_t("btnSound").addEventListener("click",()=>{Ut.enabled=!Ut.enabled,_t("btnSound").querySelector("span").innerHTML=Ut.enabled?vo.sound:vo.mute,_t("btnSound").classList.toggle("on",Ut.enabled)});_t("btnHome").addEventListener("click",()=>At.flyTo(At.lat,At.lon,Sf(),2));const Uf=new vM(()=>Je.impacts,UM,n=>{Ut.unlock(),Ut.rewind(),document.body.classList.add("warping"),setTimeout(()=>{for(const i of en)i.dispose();en.length=0;for(const i of On)i.fx.dispose();On.length=0;for(const i of Zi)i.m.done=!0;const e=Je.impacts[n];let t=null;try{t=e?.snap?JSON.parse(e.snap):null}catch{t=null}Je.truncate(n),Sa.clear(),ko.clear(),ha.length=0,he.uEjectaK.value=0,t?(at.restore(t.p),Ge.restore(t.e,t.v||"plague"),xi.restore(t.f),t.d&&(Gi=t.d),Xt.restore(t.u??[]),ht.restore(t.k),Be.snap(Dc(Je.impacts)+ht.meltWaterKm3)):(at.replay(Je.impacts,Je.impacts.map(i=>i.globalKill??0)),Ge.reset(),ht.reset(),Be.snap(Dc(Je.impacts)),xi.reset(),xi.update(Be.level),Xt.reset()),yo.dirty=!0,Rf(),Lf(),yf(),ge.refreshText(),Di(),Mt.onRewind(),ge.log(W("log.rewound",{label:Uf.labelFor(n)}),"info")},900),setTimeout(()=>document.body.classList.remove("warping"),1900)});_t("btnTime").addEventListener("click",()=>Uf.open());document.querySelectorAll("#qualCtl button").forEach(n=>n.addEventListener("click",()=>{Fn=n.dataset.q,W1(Fn),hs=Fn==="auto"?ff():Fn,su(),ge.log(W("log.quality",{q:W(`quality.${hs}`)}),"info")}));"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});let Bc=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Bc=n,_t("btnInstall").classList.remove("hidden")});_t("btnInstall").addEventListener("click",()=>{_s(!1),Bc?.prompt(),Bc=null,_t("btnInstall").classList.add("hidden")});window.addEventListener("appinstalled",()=>_t("btnInstall").classList.add("hidden"));_t("btnExport").addEventListener("click",()=>{Di();const n=new Blob([Ly()],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(n);const t=new Date(Gi).toISOString().slice(0,10);e.download=`dr-chaos-world-${t}.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3),ge.log(W("log.exported"),"info"),_s(!1)});const Qr=_t("importFile");_t("btnImport").addEventListener("click",()=>Qr.click());Qr.addEventListener("change",async()=>{const n=Qr.files?.[0];if(Qr.value="",!!n)try{await Dy(await n.text()),location.reload()}catch{ge.log(W("log.importBad"),"info")}});function zM(){const n=_t("cityList");n.innerHTML="";for(const e of at.cities.map(yi).sort((t,i)=>t.localeCompare(i,Hn()))){const t=document.createElement("option");t.value=e,n.appendChild(t)}}function Nf(){document.querySelectorAll(".langseg button").forEach(n=>n.classList.toggle("on",n.dataset.lang===Hn())),zM(),Ms.refreshTag()}document.querySelectorAll(".langseg button").forEach(n=>n.addEventListener("click",()=>Ky(n.dataset.lang)));tf(()=>{Nf(),Ms.clear()});Nf();const Mo=_t("help");_t("btnHelp").addEventListener("click",()=>Mo.classList.remove("hidden"));_t("btnHelpClose").addEventListener("click",()=>{Mo.classList.add("hidden"),Ut.unlock()});try{localStorage.getItem("drchaos.seenHelp")||(Mo.classList.remove("hidden"),localStorage.setItem("drchaos.seenHelp","1"))}catch{Mo.classList.remove("hidden")}const Vr=_t("search");Vr.addEventListener("change",()=>{const n=Vr.value.trim().toLowerCase(),e=at.cities.find(t=>t.name.toLowerCase()===n||t.nameFi.toLowerCase()===n);e&&(At.flyTo(e.lat,e.lon,45,3.5),Vr.value="",Vr.blur(),_s(!1))});const Ka=[0,1,3600,86400,2592e3],Xs=864e5;let _o=null,Ff=1;function eo(n){n>0&&(Ff=n),ui=n,_o=n>=86400?_o??(Gi%Xs+Xs)%Xs:null,document.querySelectorAll("#timeCtl button").forEach(e=>e.classList.toggle("on",Number(e.dataset.speed)===n)),ge.log(n===0?W("log.paused"):W("log.speed",{n:W(`speed.${Ka.indexOf(n)}`)}),"info")}document.querySelectorAll("#timeCtl button").forEach(n=>n.addEventListener("click",()=>eo(Number(n.dataset.speed))));window.addEventListener("keydown",n=>{n.target?.tagName!=="INPUT"&&(n.code==="Space"&&(n.preventDefault(),eo(ui===0?Ff:0)),n.key==="."&&eo(Ka[Math.min(Ka.length-1,Ka.indexOf(ui)+1)]),n.key===","&&eo(Ka[Math.max(0,Ka.indexOf(ui)-1)]))});function HM(n){const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=Math.floor(n%60);return`${e}:${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}At.terrainAt=(n,e)=>Math.max(Be.level,nn.sampleElevation(n,e)??0)/1e3*he.uTerrainExag.value;window.addEventListener("resize",()=>{gt.aspect=window.innerWidth/window.innerHeight,gt.updateProjectionMatrix(),hi.setSize(window.innerWidth,window.innerHeight),_n.setSize(window.innerWidth,window.innerHeight),nu.resolution.set(window.innerWidth/2,window.innerHeight/2)});let Dl=performance.now(),Il=0,Ul=0,Nl=0;const Gr={quake:"FX_QUAKE",volcano:"FX_VOLCANO",emp:"FX_EMP",flare:"FX_FLARE",goo:"FX_GOO",boil:"FX_LANCE",ice:"FX_ICE"};function VM(){const n=[];(Math.abs(Be.level)>=.05||Math.abs(Be.targetLevel)>=.05)&&n.push("FX_SEA");for(const t of Je.impacts){const i=t.kind??"rock";Gr[i]&&n.push(Gr[i]),t.tsuK>0&&n.push("FX_TSU")}(he.uHasSick.value>0||Ge.outbreaks.length)&&n.push("FX_PLAGUE"),(Math.abs(ht.dT)>=.5||ht.steamCover>.01||ht.meltShare>0)&&n.push("FX_CLIMATE");const e=ge.result;Gr[e.kind]&&n.push(Gr[e.kind]),(e.kind==="ice"||e.kind==="boil")&&n.push("FX_SEA","FX_CLIMATE"),e.kind==="rock"&&!e.airburst&&n.push("FX_TSU"),e.kind==="quake"&&n.push("FX_TSU"),e.kind==="plague"&&n.push("FX_PLAGUE"),nn.setFeatures(hi,gt,n,_n.readBuffer)}let Fl=0,Ol=0;const GM=new ve(.32,.55,.95),WM=new ve(.36,.26,.17),nd=new ve,Ys=new P;function ou(n){const e=Math.max(0,Math.min(.1,(n-Dl)/1e3));Dl=Math.max(Dl,n),xn+=e,Yt+=e*ui,Gi+=e*ui*1e3,Pl+=e*Math.min(ui,10),he.uFxTime.value=Pl,he.uTime.value=Yt,he.uRealTime.value=xn,Il-=e*Math.max(1,ui),Il<=0&&(Vd(new Date(_o===null?Gi:Math.floor(Gi/Xs)*Xs+_o),he.uSunDir.value),Il=5),ge.setDate(Gi),xa*=Math.exp(-e*2.5);const t=Math.max(.01,gt.position.length()-we);xa>.002?(Ys.randomDirection().multiplyScalar(xa*Math.min(t,At.range)*.015),At.setShake(Ys)):At.setShake(Ys.set(0,0,0)),At.update(e),he.uCamAlt.value=t;const i=he.uDayAlways.value?gt.position.clone().normalize():he.uSunDir.value;qs.position.copy(gt.position).addScaledVector(i,1e3),he.uDayAlways.value?Lc.place(gt.position,_f,Xt.sunlight):Lc.place(gt.position,he.uSunDir.value,Xt.sunlight),qs.target.position.copy(gt.position);const a=1-Math.min(1,Math.max(0,(t-15)/120)),s=he.uDayAlways.value?1:Math.min(1,Math.max(0,gt.position.clone().normalize().dot(he.uSunDir.value)*3+.3));nd.copy(GM).lerp(WM,1-Math.exp(-Xt.tau*.7)).multiplyScalar(Math.max(.08,Xt.sunlight)),ti.background.setRGB(0,0,0).lerp(nd,a*s),qs.intensity=2.5*Math.max(.1,Xt.sunlight),Mf.material.uniforms.uOpacity.value=1-a*s,nn.update(gt,hi.domElement.height/va*Math.min(va,1.5));const r=hi.domElement.height/(2*Math.tan(gt.fov*Math.PI/360));he.uPxScale.value=r,NM();for(let g=en.length-1;g>=0;g--)en[g].update(e,xn,gt,r)||(en[g].dispose(),en.splice(g,1));for(let g=On.length-1;g>=0;g--){const m=On[g],p=he.uDayAlways.value?1:Math.min(1,Math.max(.1,m.pos.clone().normalize().dot(he.uSunDir.value)*3+.5));m.fx.update(e,gt.position.distanceTo(m.pos),r,p,gt,he.uDayAlways.value?gt.position.clone().normalize():he.uSunDir.value)||(m.fx.dispose(),On.splice(g,1))}_a.link(On.flatMap(g=>g.fx.clouds)),Be.update(e*ui,e),Xt.update(e*ui,e),he.uDust.value=Xt.tau;const o=ht.update(e*ui,Xt.tau);if(o>0&&Be.add(o),he.uTempAnom.value=ht.dT,he.uSteam.value=ht.steamCover,he.uIceMelt.value=ht.meltShare,BM(),he.uEjectaK.value>0&&Yt-he.uEjecta.value.w>3e4&&(he.uEjectaK.value=0),he.uSeaLevel.value=Be.level,Fl-=e,ra&&Fl<=0&&Math.abs(Be.level)>=.5){const g=Be.level,m=ra.basinLevel;(Number.isNaN(m)||Math.abs(g-m)>Math.max(.5,Math.abs(m)*.02))&&(ra.updateBasins(g),he.uHasBasin.value=1),Fl=.4}Math.abs(Be.level)<.5&&(he.uHasBasin.value=0);const l=xi.update(Be.level),c=Ge.update(e*ui,Yt);if(PM(e),ko.update(xn),Ol-=e,Ol<=0){Ol=.25,(Ge.outbreaks.length||yo.dirty)&&yo.update(Ge),he.uHasSick.value=Ge.totalDead>0||Ge.outbreaks.length?1:0;const g=Ge.mutable();ge.setPlagues(Ge.outbreaks.map(m=>({name:m.name,sick:Ge.infectedPersons(m),prog:m.vax.prog,ready:m.vax.doneAt>=0,jabbed:Ge.vaccinatedShare(m),mutable:m===g})),!!g);for(const m of Ge.outbreaks){const p=Ge.infectedPersons(m),_=ds.get(m.name)??0,M=LM.filter(x=>x>_&&p>=x).pop();M&&(ds.set(m.name,M),Mt.onPlagueWave(p,m.totalDead,m.name))}}OM(),Ul-=e,Nl-=e,Nl<=0&&(Nl=.5,VM()),Ul<=0&&(ge.setSea(Be.level,Be.targetLevel),ge.setSun(Xt.sunlight),ge.setTemp(ht.dT),Ul=.25);const u=at.tickGlobal(e*ui),h=Sa.update(Yt,g=>Je.impacts.find(m=>m.id===g));if(ra){const g=he.uTsuIds.value;for(let m=0;m<4;m++){const p=ra.slotIds[m];g.setComponent(m,p<0?-1:Je.impacts.findIndex(_=>_.id===p))}}bf.update(Pl,t,va,g=>xi.submerged(g,Be.level)),IM.update(e,gt,t,window.innerWidth,window.innerHeight,g=>xi.submerged(g,Be.level));const d=at.cities.filter(g=>g.alive<g.pop0*.5).length;ge.setPopulation(at.alive,at.dead,Qi,d,Je.impacts.length,at.winterActive),ge.tick(e),Mt.update(e,Yt,g=>Je.impacts.some(m=>m.id===g)),Ms.update(e),h>0&&Di();let f=0;if(ki&&ki.count){f=ki.update(Yt,m=>Je.impacts.some(p=>p.id===m));const g=he.uGooIds.value;for(let m=0;m<4;m++){const p=ki.slotIds[m];g.setComponent(m,p<0?-1:Je.impacts.findIndex(_=>_.id===p))}for(const m of Je.impacts)m.kind==="goo"&&(m.gooR=ki.reach(m.id,Yt));f>0&&Math.random()<e*.3&&Di()}(u>0||l>0||c>0)&&Math.random()<e*.2&&Di();const v=nn.stats;if(ge.setReadout(`${W("time.clock",{t:HM(Yt)})} · ${sf(At.lat,At.lon)} · ${W("readout.alt",{alt:t<10?t.toFixed(2):tt(t)})} · z${v.maxZ}`),Fn==="auto"&&CM.tick(e)){const g=K1(hs);g&&(hs=g,su(),ge.log(W("log.quality",{q:W(`quality.${g}`)}),"info"))}_n.render(),requestAnimationFrame(ou)}requestAnimationFrame(ou);window.drChaos={climate:ht,dust:Xt,ticker:Ms,news:Mt,tsunami:Sa,flood:xi,get field(){return ra},shared:he,controls:At,store:Je,population:at,globe:nn,sea:Be,epidemic:Ge,camera:gt,launch:Ef,hud:ge,renderer:hi,composer:_n,frame:ou,get gameTime(){return Yt}};
