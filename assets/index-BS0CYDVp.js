(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uc="170",Ff=0,uu=1,Of=2,Qh=1,Bf=2,hn=3,ji=0,ii=1,fn=2,xn=0,da=1,We=2,hu=3,du=4,zf=5,na=100,Hf=101,Vf=102,Gf=103,Wf=104,Kf=200,jf=201,qf=202,Xf=203,Il=204,Ul=205,Yf=206,$f=207,Zf=208,Jf=209,Qf=210,tp=211,ep=212,ip=213,np=214,Nl=0,Fl=1,Ol=2,ns=3,Bl=4,zl=5,Hl=6,Vl=7,td=0,ap=1,sp=2,On=0,ed=1,id=2,nd=3,ad=4,rp=5,sd=6,rd=7,od=300,as=301,ss=302,Gl=303,Wl=304,yo=306,Hn=1e3,oa=1001,Kl=1002,ri=1003,op=1004,lr=1005,Ne=1006,Po=1007,mn=1008,Di=1009,ld=1010,cd=1011,Ys=1012,Nc=1013,ya=1014,Ci=1015,gi=1016,Fc=1017,Oc=1018,rs=1020,ud=35902,hd=1021,dd=1022,ti=1023,fd=1024,pd=1025,$a=1026,os=1027,fs=1028,Bc=1029,$s=1030,zc=1031,Hc=1033,Vr=33776,Gr=33777,Wr=33778,Kr=33779,jl=35840,ql=35841,Xl=35842,Yl=35843,$l=36196,Zl=37492,Jl=37496,Ql=37808,tc=37809,ec=37810,ic=37811,nc=37812,ac=37813,sc=37814,rc=37815,oc=37816,lc=37817,cc=37818,uc=37819,hc=37820,dc=37821,jr=36492,fc=36494,pc=36495,md=36283,mc=36284,gc=36285,vc=36286,lp=3200,cp=3201,gd=0,up=1,Dn="",Ie="srgb",ps="srgb-linear",Mo="linear",ue="srgb",Ea=7680,fu=519,hp=512,dp=513,fp=514,vd=515,pp=516,mp=517,gp=518,vp=519,xc=35044,pu="300 es",gn=2e3,Qr=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lo=Math.PI/180,yc=180/Math.PI;function Bn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function si(n,t,e){return Math.max(t,Math.min(e,n))}function xp(n,t){return(n%t+t)%t}function Do(n,t,e){return(1-e)*n+e*t}function $i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6],this.y=a[1]*e+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(si(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,a,s,r,o,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c)}set(t,e,i,a,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],v=i[8],g=a[0],m=a[3],p=a[6],_=a[1],M=a[4],x=a[7],C=a[2],w=a[5],T=a[8];return s[0]=r*g+o*_+l*C,s[3]=r*m+o*M+l*w,s[6]=r*p+o*x+l*T,s[1]=c*g+u*_+h*C,s[4]=c*m+u*M+h*w,s[7]=c*p+u*x+h*T,s[2]=d*g+f*_+v*C,s[5]=d*m+f*M+v*w,s[8]=d*p+f*x+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-i*s*u+i*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,d=o*l-u*s,f=c*s-r*l,v=e*h+i*d+a*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=h*g,t[1]=(a*c-u*i)*g,t[2]=(o*i-a*r)*g,t[3]=d*g,t[4]=(u*e-a*l)*g,t[5]=(a*s-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(r*e-i*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<9;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new Ot;function xd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yp(){const n=to("canvas");return n.style.display="block",n}const mu={};function Os(n){n in mu||(mu[n]=!0,console.warn(n))}function Mp(n,t,e){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function _p(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bp(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=yn(n.r),n.g=yn(n.g),n.b=yn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=Za(n.r),n.g=Za(n.g),n.b=Za(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Dn?Mo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const gu=[.64,.33,.3,.6,.15,.06],vu=[.2126,.7152,.0722],xu=[.3127,.329],yu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[ps]:{primaries:gu,whitePoint:xu,transfer:Mo,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:vu,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:gu,whitePoint:xu,transfer:ue,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:vu,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});let Ta;class Sp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ta===void 0&&(Ta=to("canvas")),Ta.width=t.width,Ta.height=t.height;const i=Ta.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ta}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=to("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=yn(s[r]/255)*255;return i.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wp=0;class yd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Uo(a[r].image)):s.push(Uo(a[r]))}else s=Uo(a);i.url=s}return e||(t.images[this.uuid]=i),i}}function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ep=0;class Ke extends ms{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,i=oa,a=oa,s=Ne,r=mn,o=ti,l=Di,c=Ke.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Bn(),this.name="",this.source=new yd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hn:t.x=t.x-Math.floor(t.x);break;case oa:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hn:t.y=t.y-Math.floor(t.y);break;case oa:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=od;Ke.DEFAULT_ANISOTROPY=1;class jt{constructor(t=0,e=0,i=0,a=1){jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,a){return this.x=t,this.y=e,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,a,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,C=(p+1)/2,w=(u+d)/4,T=(h+g)/4,R=(v+m)/4;return M>x&&M>C?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=w/i,s=T/i):x>C?x<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),i=w/a,s=R/a):C<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(C),i=T/s,a=R/s),this.set(i,a,s,e),this}let _=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(h-g)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tp extends ms{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);const a={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ke(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,a=t.textures.length;i<a;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new yd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends Tp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Md extends Ke{constructor(t=null,e=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=ri,this.minFilter=ri,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends Ke{constructor(t=null,e=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=ri,this.minFilter=ri,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(t=0,e=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=a}static slerpFlat(t,e,i,a,s,r,o){let l=i[a+0],c=i[a+1],u=i[a+2],h=i[a+3];const d=s[r+0],f=s[r+1],v=s[r+2],g=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(h!==g||l!==d||c!==f||u!==v){let m=1-o;const p=l*d+c*f+u*v+h*g,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),w=Math.atan2(C,p*_);m=Math.sin(m*w)/C,o=Math.sin(o*w)/C}const x=o*_;if(l=l*m+d*x,c=c*m+f*x,u=u*m+v*x,h=h*m+g*x,m===1-o){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],h=s[r],d=s[r+1],f=s[r+2],v=s[r+3];return t[e]=o*v+u*h+l*f-c*d,t[e+1]=l*v+u*d+c*h-o*f,t[e+2]=c*v+u*f+o*d-l*h,t[e+3]=u*v-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,a){return this._x=t,this._y=e,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),h=o(s/2),d=l(i/2),f=l(a/2),v=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"YXZ":this._x=d*u*h+c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"ZXY":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h-d*f*v;break;case"ZYX":this._x=d*u*h-c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h+d*f*v;break;case"YZX":this._x=d*u*h+c*f*v,this._y=c*f*h+d*u*v,this._z=c*u*v-d*f*h,this._w=c*u*h-d*f*v;break;case"XZY":this._x=d*u*h-c*f*v,this._y=c*f*h-d*u*v,this._z=c*u*v+d*f*h,this._w=c*u*h+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-a)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-a)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(si(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,e/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-i*c,this._z=s*u+r*c+i*l-a*o,this._w=r*u-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,a=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*a+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=r*h+this._w*d,this._x=i*h+this._x*d,this._y=a*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*a,this.y=s[1]*e+s[4]*i+s[7]*a,this.z=s[2]*e+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*i),u=2*(o*e-s*a),h=2*(s*i-r*e);return this.x=e+l*c+r*h-o*u,this.y=i+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*a,this.y=s[1]*e+s[5]*i+s[9]*a,this.z=s[2]*e+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(si(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return e*e+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const a=Math.sin(e)*t;return this.x=a*Math.sin(i),this.y=Math.cos(e)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new P,_u=new Ki;class ar{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ni):Ni.fromBufferAttribute(s,r),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),ur.subVectors(this.max,ws),Aa.subVectors(t.a,ws),ka.subVectors(t.b,ws),Ra.subVectors(t.c,ws),Sn.subVectors(ka,Aa),wn.subVectors(Ra,ka),jn.subVectors(Aa,Ra);let e=[0,-Sn.z,Sn.y,0,-wn.z,wn.y,0,-jn.z,jn.y,Sn.z,0,-Sn.x,wn.z,0,-wn.x,jn.z,0,-jn.x,-Sn.y,Sn.x,0,-wn.y,wn.x,0,-jn.y,jn.x,0];return!Fo(e,Aa,ka,Ra,ur)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,Aa,ka,Ra,ur))?!1:(hr.crossVectors(Sn,wn),e=[hr.x,hr.y,hr.z],Fo(e,Aa,ka,Ra,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const sn=[new P,new P,new P,new P,new P,new P,new P,new P],Ni=new P,cr=new ar,Aa=new P,ka=new P,Ra=new P,Sn=new P,wn=new P,jn=new P,ws=new P,ur=new P,hr=new P,qn=new P;function Fo(n,t,e,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){qn.fromArray(n,s);const o=a.x*Math.abs(qn.x)+a.y*Math.abs(qn.y)+a.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),u=i.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const kp=new ar,Es=new P,Oo=new P;class sr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):kp.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);const e=Es.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),a=(i-this.radius)*.5;this.center.addScaledVector(Es,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(Oo)),this.expandByPoint(Es.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const rn=new P,Bo=new P,dr=new P,En=new P,zo=new P,fr=new P,Ho=new P;class Vc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,a){Bo.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Bo);const s=t.distanceTo(e)*.5,r=-this.direction.dot(dr),o=En.dot(this.direction),l=-En.dot(dr),c=En.lengthSq(),u=Math.abs(1-r*r);let h,d,f,v;if(u>0)if(h=r*l-o,d=r*o-l,v=s*u,h>=0)if(d>=-v)if(d<=v){const g=1/u;h*=g,d*=g,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Bo).addScaledVector(dr,d),f}intersectSphere(t,e){rn.subVectors(t.center,this.origin);const i=rn.dot(this.direction),a=rn.dot(rn)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,a=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,a=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,i,a,s){zo.subVectors(e,t),fr.subVectors(i,t),Ho.crossVectors(zo,fr);let r=this.direction.dot(Ho),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;En.subVectors(this.origin,t);const l=o*this.direction.dot(fr.crossVectors(En,fr));if(l<0)return null;const c=o*this.direction.dot(zo.cross(En));if(c<0||l+c>r)return null;const u=-o*En.dot(Ho);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,i,a,s,r,o,l,c,u,h,d,f,v,g,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c,u,h,d,f,v,g,m)}set(t,e,i,a,s,r,o,l,c,u,h,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=a,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,a=1/Ca.setFromMatrixColumn(t,0).length(),s=1/Ca.setFromMatrixColumn(t,1).length(),r=1/Ca.setFromMatrixColumn(t,2).length();return e[0]=i[0]*a,e[1]=i[1]*a,e[2]=i[2]*a,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=r*u,f=r*h,v=o*u,g=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,v=c*u,g=c*h;e[0]=d+g*o,e[4]=v*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=f*o-v,e[6]=g+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,v=c*u,g=c*h;e[0]=d-g*o,e[4]=-r*h,e[8]=v+f*o,e[1]=f+v*o,e[5]=r*u,e[9]=g-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,f=r*h,v=o*u,g=o*h;e[0]=l*u,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*h,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,v=o*l,g=o*c;e[0]=l*u,e[4]=g-d*h,e[8]=v*h+f,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+v,e[10]=d-g*h}else if(t.order==="XZY"){const d=r*l,f=r*c,v=o*l,g=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+g,e[5]=r*u,e[9]=f*h-v,e[2]=v*h-f,e[6]=o*u,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Cp)}lookAt(t,e,i){const a=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Tn.crossVectors(i,di),Tn.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Tn.crossVectors(i,di)),Tn.normalize(),pr.crossVectors(di,Tn),a[0]=Tn.x,a[4]=pr.x,a[8]=di.x,a[1]=Tn.y,a[5]=pr.y,a[9]=di.y,a[2]=Tn.z,a[6]=pr.z,a[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],_=i[3],M=i[7],x=i[11],C=i[15],w=a[0],T=a[4],R=a[8],S=a[12],y=a[1],A=a[5],D=a[9],I=a[13],B=a[2],j=a[6],H=a[10],J=a[14],G=a[3],it=a[7],nt=a[11],Et=a[15];return s[0]=r*w+o*y+l*B+c*G,s[4]=r*T+o*A+l*j+c*it,s[8]=r*R+o*D+l*H+c*nt,s[12]=r*S+o*I+l*J+c*Et,s[1]=u*w+h*y+d*B+f*G,s[5]=u*T+h*A+d*j+f*it,s[9]=u*R+h*D+d*H+f*nt,s[13]=u*S+h*I+d*J+f*Et,s[2]=v*w+g*y+m*B+p*G,s[6]=v*T+g*A+m*j+p*it,s[10]=v*R+g*D+m*H+p*nt,s[14]=v*S+g*I+m*J+p*Et,s[3]=_*w+M*y+x*B+C*G,s[7]=_*T+M*A+x*j+C*it,s[11]=_*R+M*D+x*H+C*nt,s[15]=_*S+M*I+x*J+C*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+s*l*h-a*c*h-s*o*d+i*c*d+a*o*f-i*l*f)+g*(+e*l*f-e*c*d+s*r*d-a*r*f+a*c*u-s*l*u)+m*(+e*c*h-e*o*f-s*r*h+i*r*f+s*o*u-i*c*u)+p*(-a*o*u-e*l*h+e*o*d+a*r*h-i*r*d+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],_=h*m*c-g*d*c+g*l*f-o*m*f-h*l*p+o*d*p,M=v*d*c-u*m*c-v*l*f+r*m*f+u*l*p-r*d*p,x=u*g*c-v*h*c+v*o*f-r*g*f-u*o*p+r*h*p,C=v*h*l-u*g*l-v*o*d+r*g*d+u*o*m-r*h*m,w=e*_+i*M+a*x+s*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=_*T,t[1]=(g*d*s-h*m*s-g*a*f+i*m*f+h*a*p-i*d*p)*T,t[2]=(o*m*s-g*l*s+g*a*c-i*m*c-o*a*p+i*l*p)*T,t[3]=(h*l*s-o*d*s-h*a*c+i*d*c+o*a*f-i*l*f)*T,t[4]=M*T,t[5]=(u*m*s-v*d*s+v*a*f-e*m*f-u*a*p+e*d*p)*T,t[6]=(v*l*s-r*m*s-v*a*c+e*m*c+r*a*p-e*l*p)*T,t[7]=(r*d*s-u*l*s+u*a*c-e*d*c-r*a*f+e*l*f)*T,t[8]=x*T,t[9]=(v*h*s-u*g*s-v*i*f+e*g*f+u*i*p-e*h*p)*T,t[10]=(r*g*s-v*o*s+v*i*c-e*g*c-r*i*p+e*o*p)*T,t[11]=(u*o*s-r*h*s-u*i*c+e*h*c+r*i*f-e*o*f)*T,t[12]=C*T,t[13]=(u*g*a-v*h*a+v*i*d-e*g*d-u*i*m+e*h*m)*T,t[14]=(v*o*a-r*g*a-v*i*l+e*g*l+r*i*m-e*o*m)*T,t[15]=(r*h*a-u*o*a+u*i*l-e*h*l-r*i*d+e*o*d)*T,this}scale(t){const e=this.elements,i=t.x,a=t.y,s=t.z;return e[0]*=i,e[4]*=a,e[8]*=s,e[1]*=i,e[5]*=a,e[9]*=s,e[2]*=i,e[6]*=a,e[10]*=s,e[3]*=i,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,a))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),a=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,i){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,d=s*c,f=s*u,v=s*h,g=r*u,m=r*h,p=o*h,_=l*c,M=l*u,x=l*h,C=i.x,w=i.y,T=i.z;return a[0]=(1-(g+p))*C,a[1]=(f+x)*C,a[2]=(v-M)*C,a[3]=0,a[4]=(f-x)*w,a[5]=(1-(d+p))*w,a[6]=(m+_)*w,a[7]=0,a[8]=(v+M)*T,a[9]=(m-_)*T,a[10]=(1-(d+g))*T,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,i){const a=this.elements;let s=Ca.set(a[0],a[1],a[2]).length();const r=Ca.set(a[4],a[5],a[6]).length(),o=Ca.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],Fi.copy(this);const c=1/s,u=1/r,h=1/o;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,e.setFromRotationMatrix(Fi),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,a,s,r,o=gn){const l=this.elements,c=2*s/(e-t),u=2*s/(i-a),h=(e+t)/(e-t),d=(i+a)/(i-a);let f,v;if(o===gn)f=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===Qr)f=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,a,s,r,o=gn){const l=this.elements,c=1/(e-t),u=1/(i-a),h=1/(r-s),d=(e+t)*c,f=(i+a)*u;let v,g;if(o===gn)v=(r+s)*h,g=-2*h;else if(o===Qr)v=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<16;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ca=new P,Fi=new he,Rp=new P(0,0,0),Cp=new P(1,1,1),Tn=new P,pr=new P,di=new P,bu=new he,Su=new Ki;class en{constructor(t=0,e=0,i=0,a=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,a=this._order){return this._x=t,this._y=e,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],f=a[10];switch(e){case"XYZ":this._y=Math.asin(si(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-si(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(si(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-si(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(si(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-si(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class _d{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Pp=0;const wu=new P,Pa=new Ki,on=new he,mr=new P,Ts=new P,Lp=new P,Dp=new Ki,Eu=new P(1,0,0),Tu=new P(0,1,0),Au=new P(0,0,1),ku={type:"added"},Ip={type:"removed"},La={type:"childadded",child:null},Vo={type:"childremoved",child:null};class Oe extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new P,e=new en,i=new Ki,a=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new he},normalMatrix:{value:new Ot}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _d,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pa.setFromAxisAngle(t,e),this.quaternion.multiply(Pa),this}rotateOnWorldAxis(t,e){return Pa.setFromAxisAngle(t,e),this.quaternion.premultiply(Pa),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mr.copy(t):mr.set(t,e,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Ts,mr,this.up):on.lookAt(mr,Ts,this.up),this.quaternion.setFromRotationMatrix(on),a&&(on.extractRotation(a.matrixWorld),Pa.setFromRotationMatrix(on),this.quaternion.premultiply(Pa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),La.child=t,this.dispatchEvent(La),La.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),La.child=t,this.dispatchEvent(La),La.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=a,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}}Oe.DEFAULT_UP=new P(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Oi=new P,ln=new P,Go=new P,cn=new P,Da=new P,Ia=new P,Ru=new P,Wo=new P,Ko=new P,jo=new P,qo=new jt,Xo=new jt,Yo=new jt;class Ai{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,a){a.subVectors(i,e),Oi.subVectors(t,e),a.cross(Oi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,i,a,s){Oi.subVectors(a,e),ln.subVectors(i,e),Go.subVectors(t,e);const r=Oi.dot(Oi),o=Oi.dot(ln),l=Oi.dot(Go),c=ln.dot(ln),u=ln.dot(Go),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,v=(r*u-o*l)*d;return s.set(1-f-v,v,f)}static containsPoint(t,e,i,a){return this.getBarycoord(t,e,i,a,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(t,e,i,a,s,r,o,l){return this.getBarycoord(t,e,i,a,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cn.x),l.addScaledVector(r,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(t,e,i,a,s,r){return qo.setScalar(0),Xo.setScalar(0),Yo.setScalar(0),qo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,i),Yo.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(qo,s.x),r.addScaledVector(Xo,s.y),r.addScaledVector(Yo,s.z),r}static isFrontFacing(t,e,i,a){return Oi.subVectors(i,e),ln.subVectors(t,e),Oi.cross(ln).dot(a)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,a){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,i,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Oi.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,a,s){return Ai.getInterpolation(t,this.a,this.b,this.c,e,i,a,s)}containsPoint(t){return Ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,a=this.b,s=this.c;let r,o;Da.subVectors(a,i),Ia.subVectors(s,i),Wo.subVectors(t,i);const l=Da.dot(Wo),c=Ia.dot(Wo);if(l<=0&&c<=0)return e.copy(i);Ko.subVectors(t,a);const u=Da.dot(Ko),h=Ia.dot(Ko);if(u>=0&&h<=u)return e.copy(a);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(i).addScaledVector(Da,r);jo.subVectors(t,s);const f=Da.dot(jo),v=Ia.dot(jo);if(v>=0&&f<=v)return e.copy(s);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(Ia,o);const m=u*v-f*h;if(m<=0&&h-u>=0&&f-v>=0)return Ru.subVectors(s,a),o=(h-u)/(h-u+(f-v)),e.copy(a).addScaledVector(Ru,o);const p=1/(m+g+d);return r=g*p,o=d*p,e.copy(i).addScaledVector(Da,r).addScaledVector(Ia,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},gr={h:0,s:0,l:0};function $o(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class vt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,a=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,a),this}setHSL(t,e,i,a=Zt.workingColorSpace){if(t=xp(t,1),e=si(e,0,1),i=si(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=$o(r,s,t+1/3),this.g=$o(r,s,t),this.b=$o(r,s,t-1/3)}return Zt.toWorkingColorSpace(this,a),this}setStyle(t,e=Ie){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const i=bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Za(t.r),this.g=Za(t.g),this.b=Za(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Zt.fromWorkingColorSpace(Je.copy(this),t),Math.round(si(Je.r*255,0,255))*65536+Math.round(si(Je.g*255,0,255))*256+Math.round(si(Je.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Je.copy(this),e);const i=Je.r,a=Je.g,s=Je.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ie){Zt.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,a=Je.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,e,i){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(gr);const i=Do(An.h,gr.h,e),a=Do(An.s,gr.s,e),s=Do(An.l,gr.l,e);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*a,this.g=s[1]*e+s[4]*i+s[7]*a,this.b=s[2]*e+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new vt;vt.NAMES=bd;let Up=0;class Wn extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Bn(),this.name="",this.blending=da,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Ul,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==da&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Il&&(i.blendSrc=this.blendSrc),this.blendDst!==Ul&&(i.blendDst=this.blendDst),this.blendEquation!==na&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ea&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ea&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ea&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const a=e.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gc extends Wn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pn=Np();function Np(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,a[l]=24,a[l|256]=24):(i[l]=31744,i[l|256]=64512,a[l]=13,a[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(c&8388608);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:a,mantissaTable:s,exponentTable:r,offsetTable:o}}function Fp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=si(n,-65504,65504),pn.floatView[0]=n;const t=pn.uint32View[0],e=t>>23&511;return pn.baseTable[e]+((t&8388607)>>pn.shiftTable[e])}function Op(n){const t=n>>10;return pn.uint32View[0]=pn.mantissaTable[pn.offsetTable[t]+(n&1023)]+pn.exponentTable[t],pn.floatView[0]}const fa={toHalfFloat:Fp,fromHalfFloat:Op},Pe=new P,vr=new At;class ie{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xc,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,a){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),a=de(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),a=de(a,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class Sd extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class wd extends ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Be extends ie{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Bp=0;const bi=new he,Zo=new Oe,Ua=new P,fi=new ar,As=new ar,Ve=new P;class ke extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?wd:Sd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ot().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Be(i,3))}else{for(let i=0,a=e.count;i<a;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,a=e.length;i<a;i++){const s=e[i];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(fi.min,As.min),fi.expandByPoint(Ve),Ve.addVectors(fi.max,As.max),fi.expandByPoint(Ve)):(fi.expandByPoint(As.min),fi.expandByPoint(As.max))}fi.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)Ve.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared(Ve));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ve.fromBufferAttribute(o,c),l&&(Ua.fromBufferAttribute(t,c),Ve.add(Ua)),a=Math.max(a,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new P,l[R]=new P;const c=new P,u=new P,h=new P,d=new At,f=new At,v=new At,g=new P,m=new P;function p(R,S,y){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,y),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),v.fromBufferAttribute(s,y),u.sub(c),h.sub(c),f.sub(d),v.sub(d);const A=1/(f.x*v.y-v.x*f.y);isFinite(A)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(A),o[R].add(g),o[S].add(g),o[y].add(g),l[R].add(m),l[S].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,S=_.length;R<S;++R){const y=_[R],A=y.start,D=y.count;for(let I=A,B=A+D;I<B;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new P,x=new P,C=new P,w=new P;function T(R){C.fromBufferAttribute(a,R),w.copy(C);const S=o[R];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(w,S);const A=x.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,S=_.length;R<S;++R){const y=_[R],A=y.start,D=y.count;for(let I=A,B=A+D;I<B;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const a=new P,s=new P,r=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(e,v),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)a.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*u;for(let p=0;p<u;p++)d[v++]=c[f++]}return new ie(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(a[l]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const a=t.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cu=new he,Xn=new Vc,xr=new sr,Pu=new P,yr=new P,Mr=new P,_r=new P,Jo=new P,br=new P,Lu=new P,Sr=new P;class Ce extends Oe{constructor(t=new ke,e=new Gc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){br.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Jo.fromBufferAttribute(h,t),r?br.addScaledVector(Jo,u):br.addScaledVector(Jo.sub(e),u))}e.add(br)}return e}raycast(t,e){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(s),Xn.copy(t.ray).recast(t.near),!(xr.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(xr,Pu)===null||Xn.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Cu.copy(s).invert(),Xn.copy(t.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=M;x<C;x+=3){const w=o.getX(x),T=o.getX(x+1),R=o.getX(x+2);a=wr(this,p,t,i,c,u,h,w,T,R),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const _=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);a=wr(this,r,t,i,c,u,h,_,M,x),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,C=M;x<C;x+=3){const w=x,T=x+1,R=x+2;a=wr(this,p,t,i,c,u,h,w,T,R),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const _=m,M=m+1,x=m+2;a=wr(this,r,t,i,c,u,h,_,M,x),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}}}function zp(n,t,e,i,a,s,r,o){let l;if(t.side===ii?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===ji,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Sr);return c<e.near||c>e.far?null:{distance:c,point:Sr.clone(),object:n}}function wr(n,t,e,i,a,s,r,o,l,c){n.getVertexPosition(o,yr),n.getVertexPosition(l,Mr),n.getVertexPosition(c,_r);const u=zp(n,t,e,i,yr,Mr,_r,Lu);if(u){const h=new P;Ai.getBarycoord(Lu,yr,Mr,_r,h),a&&(u.uv=Ai.getInterpolatedAttribute(a,o,l,c,h,new At)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,o,l,c,h,new At)),r&&(u.normal=Ai.getInterpolatedAttribute(r,o,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};Ai.getNormal(yr,Mr,_r,d.normal),u.face=d,u.barycoord=h}return u}class gs extends ke{constructor(t=1,e=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,r,s,0),v("z","y","x",1,-1,i,e,-t,r,s,1),v("x","z","y",1,1,t,i,e,a,r,2),v("x","z","y",1,-1,t,i,-e,a,r,3),v("x","y","z",1,-1,t,e,i,a,s,4),v("x","y","z",-1,-1,t,e,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(h,2));function v(g,m,p,_,M,x,C,w,T,R,S){const y=x/T,A=C/R,D=x/2,I=C/2,B=w/2,j=T+1,H=R+1;let J=0,G=0;const it=new P;for(let nt=0;nt<H;nt++){const Et=nt*A-I;for(let Wt=0;Wt<j;Wt++){const pe=Wt*y-D;it[g]=pe*_,it[m]=Et*M,it[p]=B,c.push(it.x,it.y,it.z),it[g]=0,it[m]=0,it[p]=w>0?1:-1,u.push(it.x,it.y,it.z),h.push(Wt/T),h.push(1-nt/R),J+=1}}for(let nt=0;nt<R;nt++)for(let Et=0;Et<T;Et++){const Wt=d+Et+j*nt,pe=d+Et+j*(nt+1),X=d+(Et+1)+j*(nt+1),et=d+(Et+1)+j*nt;l.push(Wt,pe,et),l.push(pe,X,et),G+=6}o.addGroup(f,G,S),f+=G,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ls(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const a=n[e][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=a.clone():Array.isArray(a)?t[e][i]=a.slice():t[e][i]=a}}return t}function ai(n){const t={};for(let e=0;e<n.length;e++){const i=ls(n[e]);for(const a in i)t[a]=i[a]}return t}function Hp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ed(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Zs={clone:ls,merge:ai};var Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class le extends Wn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Td extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new P,Du=new At,Iu=new At;class Ei extends Td{constructor(t=50,e=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Iu),e.subVectors(Iu,Du)}setViewOffset(t,e,i,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*e,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Na=-90,Fa=1;class Wp extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Ei(Na,Fa,t,e);a.layers=this.layers,this.add(a);const s=new Ei(Na,Fa,t,e);s.layers=this.layers,this.add(s);const r=new Ei(Na,Fa,t,e);r.layers=this.layers,this.add(r);const o=new Ei(Na,Fa,t,e);o.layers=this.layers,this.add(o);const l=new Ei(Na,Fa,t,e);l.layers=this.layers,this.add(l);const c=new Ei(Na,Fa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===gn)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,a),t.render(e,s),t.setRenderTarget(i,1,a),t.render(e,r),t.setRenderTarget(i,2,a),t.render(e,o),t.setRenderTarget(i,3,a),t.render(e,l),t.setRenderTarget(i,4,a),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,a),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Ad extends Ke{constructor(t,e,i,a,s,r,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,i,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kp extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new Ad(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ne}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new gs(5,5,5),s=new le({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:xn});s.uniforms.tEquirect.value=e;const r=new Ce(a,s),o=e.minFilter;return e.minFilter===mn&&(e.minFilter=Ne),new Wp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,a){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,a);t.setRenderTarget(s)}}const Qo=new P,jp=new P,qp=new Ot;class ta{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,a){return this.normal.set(t,e,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const a=Qo.subVectors(i,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Qo),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qp.getNormalMatrix(t),a=this.coplanarPoint(Qo).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yn=new sr,Er=new P;class _o{constructor(t=new ta,e=new ta,i=new ta,a=new ta,s=new ta,r=new ta){this.planes=[t,e,i,a,s,r]}set(t,e,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gn){const i=this.planes,a=t.elements,s=a[0],r=a[1],o=a[2],l=a[3],c=a[4],u=a[5],h=a[6],d=a[7],f=a[8],v=a[9],g=a[10],m=a[11],p=a[12],_=a[13],M=a[14],x=a[15];if(i[0].setComponents(l-s,d-c,m-f,x-p).normalize(),i[1].setComponents(l+s,d+c,m+f,x+p).normalize(),i[2].setComponents(l+r,d+u,m+v,x+_).normalize(),i[3].setComponents(l-r,d-u,m-v,x-_).normalize(),i[4].setComponents(l-o,d-h,m-g,x-M).normalize(),e===gn)i[5].setComponents(l+o,d+h,m+g,x+M).normalize();else if(e===Qr)i[5].setComponents(o,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){const e=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const a=e[i];if(Er.x=a.normal.x>0?t.max.x:t.min.x,Er.y=a.normal.y>0?t.max.y:t.min.y,Er.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kd(){let n=null,t=!1,e=null,i=null;function a(s,r){e(s,r),i=n.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(a),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Xp(n){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<h.length;f++){const v=h[d],g=h[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,v=h.length;f<v;f++){const g=h[f];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}class bo extends ke{constructor(t=1,e=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,h=t/o,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<u;p++){const _=p*d-r;for(let M=0;M<c;M++){const x=M*h-s;v.push(x,-_,0),g.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const M=_+c*p,x=_+c*(p+1),C=_+1+c*(p+1),w=_+1+c*p;f.push(M,x,w),f.push(x,C,w)}this.setIndex(f),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.width,t.height,t.widthSegments,t.heightSegments)}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,qm=`struct PhysicalMaterial {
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
}`,Xm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,_g=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Yp,alphahash_pars_fragment:$p,alphamap_fragment:Zp,alphamap_pars_fragment:Jp,alphatest_fragment:Qp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:im,batching_pars_vertex:nm,batching_vertex:am,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:um,clipping_planes_pars_fragment:hm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:vm,common:xm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:_m,displacementmap_vertex:bm,emissivemap_fragment:Sm,emissivemap_pars_fragment:wm,colorspace_fragment:Em,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:km,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:Hm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Im,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:zm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Gm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Km,lights_physical_fragment:jm,lights_physical_pars_fragment:qm,lights_fragment_begin:Xm,lights_fragment_maps:Ym,lights_fragment_end:$m,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:i0,map_particle_fragment:n0,map_particle_pars_fragment:a0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:r0,morphinstance_vertex:o0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:u0,morphtarget_vertex:h0,normal_fragment_begin:d0,normal_fragment_maps:f0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:_0,opaque_fragment:b0,packing:S0,premultiplied_alpha_fragment:w0,project_vertex:E0,dithering_fragment:T0,dithering_pars_fragment:A0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:P0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:I0,skinning_pars_vertex:U0,skinning_vertex:N0,skinnormal_vertex:F0,specularmap_fragment:O0,specularmap_pars_fragment:B0,tonemapping_fragment:z0,tonemapping_pars_fragment:H0,transmission_fragment:V0,transmission_pars_fragment:G0,uv_pars_fragment:W0,uv_pars_vertex:K0,uv_vertex:j0,worldpos_vertex:q0,background_vert:X0,background_frag:Y0,backgroundCube_vert:$0,backgroundCube_frag:Z0,cube_vert:J0,cube_frag:Q0,depth_vert:tg,depth_frag:eg,distanceRGBA_vert:ig,distanceRGBA_frag:ng,equirect_vert:ag,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:og,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:ug,meshlambert_frag:hg,meshmatcap_vert:dg,meshmatcap_frag:fg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:vg,meshphysical_vert:xg,meshphysical_frag:yg,meshtoon_vert:Mg,meshtoon_frag:_g,points_vert:bg,points_frag:Sg,shadow_vert:wg,shadow_frag:Eg,sprite_vert:Tg,sprite_frag:Ag},at={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Yi={basic:{uniforms:ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new vt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ai([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ai([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new vt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ai([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ai([at.points,at.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ai([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ai([at.common,at.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ai([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ai([at.sprite,at.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:ai([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:ai([at.lights,at.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Yi.physical={uniforms:ai([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Tr={r:0,b:0,g:0},$n=new en,kg=new he;function Rg(n,t,e,i,a,s,r){const o=new vt(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function v(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function g(_){let M=!1;const x=v(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,M){const x=v(M);x&&(x.isCubeTexture||x.mapping===yo)?(u===void 0&&(u=new Ce(new gs(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:ls(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),$n.copy(M.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler($n)),u.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ue,(h!==x||d!==x.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ce(new bo(2,2),new le({name:"BackgroundMaterial",uniforms:ls(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Tr,Ed(n)),i.buffers.color.setClear(Tr.r,Tr.g,Tr.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:g,addToRenderList:m}}function Cg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let s=a,r=!1;function o(y,A,D,I,B){let j=!1;const H=h(I,D,A);s!==H&&(s=H,c(s.object)),j=f(y,I,D,B),j&&v(y,I,D,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,x(y,A,D,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,A,D){const I=D.wireframe===!0;let B=i[y.id];B===void 0&&(B={},i[y.id]=B);let j=B[A.id];j===void 0&&(j={},B[A.id]=j);let H=j[I];return H===void 0&&(H=d(l()),j[I]=H),H}function d(y){const A=[],D=[],I=[];for(let B=0;B<e;B++)A[B]=0,D[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:I,object:y,attributes:{},index:null}}function f(y,A,D,I){const B=s.attributes,j=A.attributes;let H=0;const J=D.getAttributes();for(const G in J)if(J[G].location>=0){const nt=B[G];let Et=j[G];if(Et===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Et=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Et=y.instanceColor)),nt===void 0||nt.attribute!==Et||Et&&nt.data!==Et.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function v(y,A,D,I){const B={},j=A.attributes;let H=0;const J=D.getAttributes();for(const G in J)if(J[G].location>=0){let nt=j[G];nt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const Et={};Et.attribute=nt,nt&&nt.data&&(Et.data=nt.data),B[G]=Et,H++}s.attributes=B,s.attributesNum=H,s.index=I}function g(){const y=s.newAttributes;for(let A=0,D=y.length;A<D;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){const D=s.newAttributes,I=s.enabledAttributes,B=s.attributeDivisors;D[y]=1,I[y]===0&&(n.enableVertexAttribArray(y),I[y]=1),B[y]!==A&&(n.vertexAttribDivisor(y,A),B[y]=A)}function _(){const y=s.newAttributes,A=s.enabledAttributes;for(let D=0,I=A.length;D<I;D++)A[D]!==y[D]&&(n.disableVertexAttribArray(D),A[D]=0)}function M(y,A,D,I,B,j,H){H===!0?n.vertexAttribIPointer(y,A,D,B,j):n.vertexAttribPointer(y,A,D,I,B,j)}function x(y,A,D,I){g();const B=I.attributes,j=D.getAttributes(),H=A.defaultAttributeValues;for(const J in j){const G=j[J];if(G.location>=0){let it=B[J];if(it===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){const nt=it.normalized,Et=it.itemSize,Wt=t.get(it);if(Wt===void 0)continue;const pe=Wt.buffer,X=Wt.type,et=Wt.bytesPerElement,_t=X===n.INT||X===n.UNSIGNED_INT||it.gpuType===Nc;if(it.isInterleavedBufferAttribute){const rt=it.data,Pt=rt.stride,Ut=it.offset;if(rt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<G.locationSize;Kt++)p(G.location+Kt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Kt=0;Kt<G.locationSize;Kt++)m(G.location+Kt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Kt=0;Kt<G.locationSize;Kt++)M(G.location+Kt,Et/G.locationSize,X,nt,Pt*et,(Ut+Et/G.locationSize*Kt)*et,_t)}else{if(it.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,it.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let rt=0;rt<G.locationSize;rt++)M(G.location+rt,Et/G.locationSize,X,nt,Et*et,Et/G.locationSize*rt*et,_t)}}else if(H!==void 0){const nt=H[J];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(G.location,nt);break;case 3:n.vertexAttrib3fv(G.location,nt);break;case 4:n.vertexAttrib4fv(G.location,nt);break;default:n.vertexAttrib1fv(G.location,nt)}}}}_()}function C(){R();for(const y in i){const A=i[y];for(const D in A){const I=A[D];for(const B in I)u(I[B].object),delete I[B];delete A[D]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const A=i[y.id];for(const D in A){const I=A[D];for(const B in I)u(I[B].object),delete I[B];delete A[D]}delete i[y.id]}function T(y){for(const A in i){const D=i[A];if(D[y.id]===void 0)continue;const I=D[y.id];for(const B in I)u(I[B].object),delete I[B];delete D[y.id]}}function R(){S(),r=!0,s!==a&&(s=a,c(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Pg(n,t,e){let i;function a(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function r(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let v=0;v<h;v++)f+=u[v];e.update(f,i,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)r(c[v],u[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*d[g];e.update(v,i,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lg(n,t,e,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");a=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(T){return!(T!==ti&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Di&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ci&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:w}}function Dg(n){const t=this;let e=null,i=0,a=!1,s=!1;const r=new ta,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||a;return a=d,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!a||v===null||v.length===0||s&&!m)s?u(null):c();else{const _=s?0:i,M=_*4;let x=p.clippingState||null;l.value=x,x=u(v,d,M,f);for(let C=0;C!==M;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,v){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==g;++M,x+=4)r.copy(h[M]).applyMatrix4(_,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ig(n){let t=new WeakMap;function e(r,o){return o===Gl?r.mapping=as:o===Wl&&(r.mapping=ss),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Gl||o===Wl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Kp(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",a),e(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Wc extends Td{constructor(t=-1,e=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ja=4,Uu=[.125,.215,.35,.446,.526,.582],aa=20,tl=new Wc,Nu=new vt;let el=null,il=0,nl=0,al=!1;const ea=(1+Math.sqrt(5))/2,Oa=1/ea,Fu=[new P(-ea,Oa,0),new P(ea,Oa,0),new P(-Oa,0,ea),new P(Oa,0,ea),new P(0,ea,-Oa),new P(0,ea,Oa),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Ou{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,a=100){el=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,a,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,il,nl),this._renderer.xr.enabled=al,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:gi,format:ti,colorSpace:ps,depthBuffer:!1},a=Bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(s)),this._blurMaterial=Ng(s,t,e)}return a}_compileMaterial(t){const e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,i,a){const o=new Ei(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Nu),u.toneMapping=On,u.autoClear=!1;const f=new Gc({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),v=new Ce(new gs,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(Nu),g=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Ar(a,_*M,p>2?M:0,M,M),u.setRenderTarget(a),g&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,a=t.mapping===as||t.mapping===ss;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Ce(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ar(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,tl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fu[(a-s-1)%Fu.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,a,"latitudinal",s),this._halfBlur(r,t,i,i,a,"longitudinal",s)}_halfBlur(t,e,i,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ce(this._lodPlanes[a],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*aa-1),g=s/v,m=isFinite(s)?1+Math.floor(u*g):aa;m>aa&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${aa}`);const p=[];let _=0;for(let T=0;T<aa;++T){const R=T/g,S=Math.exp(-R*R/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-i;const x=this._sizeLods[a],C=3*x*(a>M-ja?a-M+ja:0),w=4*(this._cubeSize-x);Ar(e,C,w,3*x,2*x),l.setRenderTarget(e),l.render(h,tl)}}function Ug(n){const t=[],e=[],i=[];let a=n;const s=n-ja+1+Uu.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>n-ja?l=Uu[r-n+ja-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,v=6,g=3,m=2,p=1,_=new Float32Array(g*v*f),M=new Float32Array(m*v*f),x=new Float32Array(p*v*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,R=w>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(S,g*v*w),M.set(d,m*v*w);const y=[w,w,w,w,w,w];x.set(y,p*v*w)}const C=new ke;C.setAttribute("position",new ie(_,g)),C.setAttribute("uv",new ie(M,m)),C.setAttribute("faceIndex",new ie(x,p)),t.push(C),a>ja&&a--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bu(n,t,e){const i=new Wi(n,t,e);return i.texture.mapping=yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(n,t,e,i,a){n.viewport.set(t,e,i,a),n.scissor.set(t,e,i,a)}function Ng(n,t,e){const i=new Float32Array(aa),a=new P(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:aa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function zu(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kc(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Hu(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Kc(){return`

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
	`}function Fg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Gl||l===Wl,u=l===as||l===ss;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ou(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&a(f)?(e===null&&(e=new Ou(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Og(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return t[i]=a,a}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const a=e(i);return a===null&&Os("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Bg(n,t,e,i){const a={},s=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",r),delete a[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return a[d.id]===!0||(d.addEventListener("dispose",r),a[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const v in d)t.update(d[v],n.ARRAY_BUFFER);const f=h.morphAttributes;for(const v in f){const g=f[v];for(let m=0,p=g.length;m<p;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,v=h.attributes.position;let g=0;if(f!==null){const _=f.array;g=f.version;for(let M=0,x=_.length;M<x;M+=3){const C=_[M+0],w=_[M+1],T=_[M+2];d.push(C,w,w,T,T,C)}}else if(v!==void 0){const _=v.array;g=v.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const C=M+0,w=M+1,T=M+2;d.push(C,w,w,T,T,C)}}else return;const m=new(xd(d)?wd:Sd)(d,1);m.version=g;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function zg(n,t,e){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*r),e.update(f,i,1)}function c(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,s,d*r,v),e.update(f,i,v))}function u(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function h(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,g,0,v);let p=0;for(let _=0;_<v;_++)p+=f[_]*g[_];e.update(p,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:i}}function Vg(n,t,e){const i=new WeakMap,a=new jt;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let x=o.attributes.position.count*M,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*C*4*h),T=new Md(w,x,C,h);T.type=Ci,T.needsUpdate=!0;const R=M*4;for(let y=0;y<h;y++){const A=m[y],D=p[y],I=_[y],B=x*C*4*y;for(let j=0;j<A.count;j++){const H=j*R;f===!0&&(a.fromBufferAttribute(A,j),w[B+H+0]=a.x,w[B+H+1]=a.y,w[B+H+2]=a.z,w[B+H+3]=0),v===!0&&(a.fromBufferAttribute(D,j),w[B+H+4]=a.x,w[B+H+5]=a.y,w[B+H+6]=a.z,w[B+H+7]=0),g===!0&&(a.fromBufferAttribute(I,j),w[B+H+8]=a.x,w[B+H+9]=a.y,w[B+H+10]=a.z,w[B+H+11]=I.itemSize===4?a.w:1)}}d={count:h,texture:T,size:new At(x,C)},i.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Gg(n,t,e,i){let a=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(a.get(h)!==c&&(t.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class Rd extends Ke{constructor(t,e,i,a,s,r,o,l,c,u=$a){if(u!==$a&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===$a&&(i=ya),i===void 0&&u===os&&(i=rs),super(null,a,s,r,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Cd=new Ke,Vu=new Rd(1,1),Pd=new Md,Ld=new Ap,Dd=new Ad,Gu=[],Wu=[],Ku=new Float32Array(16),ju=new Float32Array(9),qu=new Float32Array(4);function vs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const a=t*e;let s=Gu[a];if(s===void 0&&(s=new Float32Array(a),Gu[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(s,o)}return s}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function So(n,t){let e=Wu[t];e===void 0&&(e=new Int32Array(t),Wu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Wg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Xg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;qu.set(i),n.uniformMatrix2fv(this.addr,!1,qu),He(e,i)}}function Yg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;ju.set(i),n.uniformMatrix3fv(this.addr,!1,ju),He(e,i)}}function $g(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;Ku.set(i),n.uniformMatrix4fv(this.addr,!1,Ku),He(e,i)}}function Zg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function tv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function ev(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function av(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function sv(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(Vu.compareFunction=vd,s=Vu):s=Cd,e.setTexture2D(t||s,a)}function rv(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture3D(t||Ld,a)}function ov(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTextureCube(t||Dd,a)}function lv(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture2DArray(t||Pd,a)}function cv(n){switch(n){case 5126:return Wg;case 35664:return Kg;case 35665:return jg;case 35666:return qg;case 35674:return Xg;case 35675:return Yg;case 35676:return $g;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return Qg;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return iv;case 36295:return nv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}function uv(n,t){n.uniform1fv(this.addr,t)}function hv(n,t){const e=vs(t,this.size,2);n.uniform2fv(this.addr,e)}function dv(n,t){const e=vs(t,this.size,3);n.uniform3fv(this.addr,e)}function fv(n,t){const e=vs(t,this.size,4);n.uniform4fv(this.addr,e)}function pv(n,t){const e=vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function mv(n,t){const e=vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function gv(n,t){const e=vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vv(n,t){n.uniform1iv(this.addr,t)}function xv(n,t){n.uniform2iv(this.addr,t)}function yv(n,t){n.uniform3iv(this.addr,t)}function Mv(n,t){n.uniform4iv(this.addr,t)}function _v(n,t){n.uniform1uiv(this.addr,t)}function bv(n,t){n.uniform2uiv(this.addr,t)}function Sv(n,t){n.uniform3uiv(this.addr,t)}function wv(n,t){n.uniform4uiv(this.addr,t)}function Ev(n,t,e){const i=this.cache,a=t.length,s=So(e,a);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||Cd,s[r])}function Tv(n,t,e){const i=this.cache,a=t.length,s=So(e,a);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||Ld,s[r])}function Av(n,t,e){const i=this.cache,a=t.length,s=So(e,a);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||Dd,s[r])}function kv(n,t,e){const i=this.cache,a=t.length,s=So(e,a);ze(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||Pd,s[r])}function Rv(n){switch(n){case 5126:return uv;case 35664:return hv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return _v;case 36294:return bv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return kv}}class Cv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cv(e.type)}}class Pv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}}class Lv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],i)}}}const sl=/(\w+)(\])?(\[|\.)?/g;function Xu(n,t){n.seq.push(t),n.map[t.id]=t}function Dv(n,t,e){const i=n.name,a=i.length;for(sl.lastIndex=0;;){const s=sl.exec(i),r=sl.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Xu(e,c===void 0?new Cv(o,n,t):new Pv(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Lv(o),Xu(e,h)),e=h}}}class qr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const s=t.getActiveUniform(e,a),r=t.getUniformLocation(e,s.name);Dv(s,r,this)}}setValue(t,e,i,a){const s=this.map[e];s!==void 0&&s.setValue(t,i,a)}setOptional(t,e,i){const a=e[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,e,i,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&i.push(r)}return i}}function Yu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Iv=37297;let Uv=0;function Nv(n,t){const e=n.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const $u=new Ot;function Fv(n){Zt._getMatrix($u,Zt.workingColorSpace,n);const t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case Mo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=n.getShaderInfoLog(t).trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+Nv(n.getShaderSource(t),r)}else return a}function Ov(n,t){const e=Fv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bv(n,t){let e;switch(t){case ed:e="Linear";break;case id:e="Reinhard";break;case nd:e="Cineon";break;case ad:e="ACESFilmic";break;case sd:e="AgX";break;case rd:e="Neutral";break;case rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new P;function zv(){Zt.getLuminanceCoefficients(kr);const n=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Vv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(t,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function Bs(n){return n!==""}function Ju(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(n){return n.replace(Wv,jv)}const Kv=new Map;function jv(n,t){let e=zt[t];if(e===void 0){const i=Kv.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}const qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(n){return n.replace(qv,Xv)}function Xv(n,t,e,i){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function eh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Yv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function $v(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case ss:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Jv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case td:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function Qv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function tx(n,t,e,i){const a=n.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Yv(e),c=$v(e),u=Zv(e),h=Jv(e),d=Qv(e),f=Hv(e),v=Vv(s),g=a.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Bs).join(`
`),p.length>0&&(p+=`
`)):(m=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),p=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?zt.tonemapping_pars_fragment:"",e.toneMapping!==On?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),r=Mc(r),r=Ju(r,e),r=Qu(r,e),o=Mc(o),o=Ju(o,e),o=Qu(o,e),r=th(r),o=th(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+r,x=_+p+o,C=Yu(a,a.VERTEX_SHADER,M),w=Yu(a,a.FRAGMENT_SHADER,x);a.attachShader(g,C),a.attachShader(g,w),e.index0AttributeName!==void 0?a.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){const D=a.getProgramInfoLog(g).trim(),I=a.getShaderInfoLog(C).trim(),B=a.getShaderInfoLog(w).trim();let j=!0,H=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,g,C,w);else{const J=Zu(a,C,"vertex"),G=Zu(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+J+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||B==="")&&(H=!1);H&&(A.diagnostics={runnable:j,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:B,prefix:p}})}a.deleteShader(C),a.deleteShader(w),R=new qr(a,g),S=Gv(a,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(g,Iv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=w,this}let ex=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new nx(t),e.set(t,i)),i}}class nx{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}}function ax(n,t,e,i,a,s,r){const o=new _d,l=new ix,c=new Set,u=[],h=a.logarithmicDepthBuffer,d=a.vertexTextures;let f=a.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,A,D,I){const B=D.fog,j=I.geometry,H=S.isMeshStandardMaterial?D.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),G=J&&J.mapping===yo?J.image.height:null,it=v[S.type];S.precision!==null&&(f=a.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const nt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Et=nt!==void 0?nt.length:0;let Wt=0;j.morphAttributes.position!==void 0&&(Wt=1),j.morphAttributes.normal!==void 0&&(Wt=2),j.morphAttributes.color!==void 0&&(Wt=3);let pe,X,et,_t;if(it){const ce=Yi[it];pe=ce.vertexShader,X=ce.fragmentShader}else pe=S.vertexShader,X=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),_t=l.getFragmentShaderID(S);const rt=n.getRenderTarget(),Pt=n.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,Kt=I.isBatchedMesh===!0,Ee=!!S.map,Jt=!!S.matcap,Re=!!J,F=!!S.aoMap,Mi=!!S.lightMap,qt=!!S.bumpMap,Xt=!!S.normalMap,Rt=!!S.displacementMap,be=!!S.emissiveMap,kt=!!S.metalnessMap,k=!!S.roughnessMap,b=S.anisotropy>0,O=S.clearcoat>0,Y=S.dispersion>0,Z=S.iridescence>0,q=S.sheen>0,bt=S.transmission>0,ot=b&&!!S.anisotropyMap,ht=O&&!!S.clearcoatMap,Qt=O&&!!S.clearcoatNormalMap,Q=O&&!!S.clearcoatRoughnessMap,ft=Z&&!!S.iridescenceMap,Ct=Z&&!!S.iridescenceThicknessMap,Lt=q&&!!S.sheenColorMap,pt=q&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Bt=!!S.specularColorMap,me=!!S.specularIntensityMap,L=bt&&!!S.transmissionMap,st=bt&&!!S.thicknessMap,K=!!S.gradientMap,$=!!S.alphaMap,ut=S.alphaTest>0,lt=!!S.alphaHash,Nt=!!S.extensions;let Te=On;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Te=n.toneMapping);const $e={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:pe,fragmentShader:X,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Kt,batchingColor:Kt&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ps,alphaToCoverage:!!S.alphaToCoverage,map:Ee,matcap:Jt,envMap:Re,envMapMode:Re&&J.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Mi,bumpMap:qt,normalMap:Xt,displacementMap:d&&Rt,emissiveMap:be,normalMapObjectSpace:Xt&&S.normalMapType===up,normalMapTangentSpace:Xt&&S.normalMapType===gd,metalnessMap:kt,roughnessMap:k,anisotropy:b,anisotropyMap:ot,clearcoat:O,clearcoatMap:ht,clearcoatNormalMap:Qt,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:Z,iridescenceMap:ft,iridescenceThicknessMap:Ct,sheen:q,sheenColorMap:Lt,sheenRoughnessMap:pt,specularMap:Yt,specularColorMap:Bt,specularIntensityMap:me,transmission:bt,transmissionMap:L,thicknessMap:st,gradientMap:K,opaque:S.transparent===!1&&S.blending===da&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:ut,alphaHash:lt,combine:S.combine,mapUv:Ee&&g(S.map.channel),aoMapUv:F&&g(S.aoMap.channel),lightMapUv:Mi&&g(S.lightMap.channel),bumpMapUv:qt&&g(S.bumpMap.channel),normalMapUv:Xt&&g(S.normalMap.channel),displacementMapUv:Rt&&g(S.displacementMap.channel),emissiveMapUv:be&&g(S.emissiveMap.channel),metalnessMapUv:kt&&g(S.metalnessMap.channel),roughnessMapUv:k&&g(S.roughnessMap.channel),anisotropyMapUv:ot&&g(S.anisotropyMap.channel),clearcoatMapUv:ht&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:pt&&g(S.sheenRoughnessMap.channel),specularMapUv:Yt&&g(S.specularMap.channel),specularColorMapUv:Bt&&g(S.specularColorMap.channel),specularIntensityMapUv:me&&g(S.specularIntensityMap.channel),transmissionMapUv:L&&g(S.transmissionMap.channel),thicknessMapUv:st&&g(S.thicknessMap.channel),alphaMapUv:$&&g(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!j.attributes.uv&&(Ee||$),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Pt,skinning:I.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:Ee&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:be&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===fn,flipSided:S.side===ii,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Nt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&S.extensions.multiDraw===!0||Kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const A in S.defines)y.push(A),y.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(_(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=v[S.type];let A;if(y){const D=Yi[y];A=Zs.clone(D.uniforms)}else A=S.uniforms;return A}function C(S,y){let A;for(let D=0,I=u.length;D<I;D++){const B=u[D];if(B.cacheKey===y){A=B,++A.usedTimes;break}}return A===void 0&&(A=new tx(n,y,S,s),u.push(A)),A}function w(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:R}}function sx(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:a,dispose:s}}function rx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ih(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nh(){const n=[];let t=0;const e=[],i=[],a=[];function s(){t=0,e.length=0,i.length=0,a.length=0}function r(h,d,f,v,g,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function o(h,d,f,v,g,m){const p=r(h,d,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?a.push(p):e.push(p)}function l(h,d,f,v,g,m){const p=r(h,d,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?a.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||rx),i.length>1&&i.sort(d||ih),a.length>1&&a.sort(d||ih)}function u(){for(let h=t,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:a,init:s,push:o,unshift:l,finish:u,sort:c}}function ox(){let n=new WeakMap;function t(i,a){const s=n.get(i);let r;return s===void 0?(r=new nh,n.set(i,[r])):a>=s.length?(r=new nh,s.push(r)):r=s[a],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function lx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new vt};break;case"SpotLight":e={position:new P,direction:new P,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function cx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let ux=0;function hx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dx(n){const t=new lx,e=cx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const a=new P,s=new he,r=new he;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,_=0,M=0,x=0,C=0,w=0,T=0;c.sort(hx);for(let S=0,y=c.length;S<y;S++){const A=c[S],D=A.color,I=A.intensity,B=A.distance,j=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*I,h+=D.g*I,d+=D.b*I;else if(A.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(A.sh.coefficients[H],I);T++}else if(A.isDirectionalLight){const H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const J=A.shadow,G=e.get(A);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=A.shadow.matrix,_++}i.directional[f]=H,f++}else if(A.isSpotLight){const H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(D).multiplyScalar(I),H.distance=B,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,i.spot[g]=H;const J=A.shadow;if(A.map&&(i.spotLightMap[C]=A.map,C++,J.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[g]=J.matrix,A.castShadow){const G=e.get(A);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=j,x++}g++}else if(A.isRectAreaLight){const H=t.get(A);H.color.copy(D).multiplyScalar(I),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=H,m++}else if(A.isPointLight){const H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){const J=A.shadow,G=e.get(A);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=j,i.pointShadowMatrix[v]=A.shadow.matrix,M++}i.point[v]=H,v++}else if(A.isHemisphereLight){const H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(I),H.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==v||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==C||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,R.directionalLength=f,R.pointLength=v,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=C,R.numLightProbes=T,i.version=ux++)}function l(c,u){let h=0,d=0,f=0,v=0,g=0;const m=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const M=c[p];if(M.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),h++}else if(M.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function ah(n){const t=new dx(n),e=[],i=[];function a(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function r(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function fx(n){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new ah(n),t.set(a,[o])):s>=r.length?(o=new ah(n),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class px extends Wn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mx extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`;function xx(n,t,e){let i=new _o;const a=new At,s=new At,r=new jt,o=new px({depthPacking:cp}),l=new mx,c={},u=e.maxTextureSize,h={[ji]:ii,[ii]:ji,[fn]:fn},d=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:gx,fragmentShader:vx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new ke;v.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ce(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let p=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),D=n.state;D.setBlending(xn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==hn&&this.type===hn,B=p===hn&&this.type!==hn;for(let j=0,H=w.length;j<H;j++){const J=w[j],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const it=G.getFrameExtents();if(a.multiply(it),s.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/it.x),a.x=s.x*it.x,G.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/it.y),a.y=s.y*it.y,G.mapSize.y=s.y)),G.map===null||I===!0||B===!0){const Et=this.type!==hn?{minFilter:ri,magFilter:ri}:{};G.map!==null&&G.map.dispose(),G.map=new Wi(a.x,a.y,Et),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const nt=G.getViewportCount();for(let Et=0;Et<nt;Et++){const Wt=G.getViewport(Et);r.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),D.viewport(r),G.updateMatrices(J,Et),i=G.getFrustum(),x(T,R,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===hn&&_(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,A)};function _(w,T){const R=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Wi(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,R,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,R,f,g,null)}function M(w,T,R,S){let y=null;const A=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)y=A;else if(y=R.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=y.uuid,I=T.uuid;let B=c[D];B===void 0&&(B={},c[D]=B);let j=B[I];j===void 0&&(j=y.clone(),B[I]=j,T.addEventListener("dispose",C)),y=j}if(y.visible=T.visible,y.wireframe=T.wireframe,S===hn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=n.properties.get(y);D.light=R}return y}function x(w,T,R,S,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===hn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const I=t.update(w),B=w.material;if(Array.isArray(B)){const j=I.groups;for(let H=0,J=j.length;H<J;H++){const G=j[H],it=B[G.materialIndex];if(it&&it.visible){const nt=M(w,it,S,y);w.onBeforeShadow(n,w,T,R,I,nt,G),n.renderBufferDirect(R,null,I,nt,w,G),w.onAfterShadow(n,w,T,R,I,nt,G)}}}else if(B.visible){const j=M(w,B,S,y);w.onBeforeShadow(n,w,T,R,I,j,null),n.renderBufferDirect(R,null,I,j,w,null),w.onAfterShadow(n,w,T,R,I,j,null)}}const D=w.children;for(let I=0,B=D.length;I<B;I++)x(D[I],T,R,S,y)}function C(w){w.target.removeEventListener("dispose",C);for(const R in c){const S=c[R],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const yx={[Nl]:Fl,[Ol]:Hl,[Bl]:Vl,[ns]:zl,[Fl]:Nl,[Hl]:Ol,[Vl]:Bl,[zl]:ns};function Mx(n,t){function e(){let L=!1;const st=new jt;let K=null;const $=new jt(0,0,0,0);return{setMask:function(ut){K!==ut&&!L&&(n.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){L=ut},setClear:function(ut,lt,Nt,Te,$e){$e===!0&&(ut*=Te,lt*=Te,Nt*=Te),st.set(ut,lt,Nt,Te),$.equals(st)===!1&&(n.clearColor(ut,lt,Nt,Te),$.copy(st))},reset:function(){L=!1,K=null,$.set(-1,0,0,0)}}}function i(){let L=!1,st=!1,K=null,$=null,ut=null;return{setReversed:function(lt){if(st!==lt){const Nt=t.get("EXT_clip_control");st?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const Te=ut;ut=null,this.setClear(Te)}st=lt},getReversed:function(){return st},setTest:function(lt){lt?rt(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(lt){K!==lt&&!L&&(n.depthMask(lt),K=lt)},setFunc:function(lt){if(st&&(lt=yx[lt]),$!==lt){switch(lt){case Nl:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case Hl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ut!==lt&&(st&&(lt=1-lt),n.clearDepth(lt),ut=lt)},reset:function(){L=!1,K=null,$=null,ut=null,st=!1}}}function a(){let L=!1,st=null,K=null,$=null,ut=null,lt=null,Nt=null,Te=null,$e=null;return{setTest:function(ce){L||(ce?rt(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(ce){st!==ce&&!L&&(n.stencilMask(ce),st=ce)},setFunc:function(ce,Ii,nn){(K!==ce||$!==Ii||ut!==nn)&&(n.stencilFunc(ce,Ii,nn),K=ce,$=Ii,ut=nn)},setOp:function(ce,Ii,nn){(lt!==ce||Nt!==Ii||Te!==nn)&&(n.stencilOp(ce,Ii,nn),lt=ce,Nt=Ii,Te=nn)},setLocked:function(ce){L=ce},setClear:function(ce){$e!==ce&&(n.clearStencil(ce),$e=ce)},reset:function(){L=!1,st=null,K=null,$=null,ut=null,lt=null,Nt=null,Te=null,$e=null}}}const s=new e,r=new i,o=new a,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,_=null,M=null,x=null,C=null,w=null,T=new vt(0,0,0),R=0,S=!1,y=null,A=null,D=null,I=null,B=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=J>=2);let it=null,nt={};const Et=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),pe=new jt().fromArray(Et),X=new jt().fromArray(Wt);function et(L,st,K,$){const ut=new Uint8Array(4),lt=n.createTexture();n.bindTexture(L,lt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<K;Nt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(st+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return lt}const _t={};_t[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),_t[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_t[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),r.setFunc(ns),qt(!1),Xt(uu),rt(n.CULL_FACE),F(xn);function rt(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Pt(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Ut(L,st){return h[L]!==st?(n.bindFramebuffer(L,st),h[L]=st,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Kt(L,st){let K=f,$=!1;if(L){K=d.get(st),K===void 0&&(K=[],d.set(st,K));const ut=L.textures;if(K.length!==ut.length||K[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Nt=ut.length;lt<Nt;lt++)K[lt]=n.COLOR_ATTACHMENT0+lt;K.length=ut.length,$=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,$=!0);$&&n.drawBuffers(K)}function Ee(L){return v!==L?(n.useProgram(L),v=L,!0):!1}const Jt={[na]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};Jt[Gf]=n.MIN,Jt[Wf]=n.MAX;const Re={[Kf]:n.ZERO,[jf]:n.ONE,[qf]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[Zf]:n.DST_COLOR,[Yf]:n.DST_ALPHA,[Xf]:n.ONE_MINUS_SRC_COLOR,[Ul]:n.ONE_MINUS_SRC_ALPHA,[Jf]:n.ONE_MINUS_DST_COLOR,[$f]:n.ONE_MINUS_DST_ALPHA,[tp]:n.CONSTANT_COLOR,[ep]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[np]:n.ONE_MINUS_CONSTANT_ALPHA};function F(L,st,K,$,ut,lt,Nt,Te,$e,ce){if(L===xn){g===!0&&(Pt(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),L!==zf){if(L!==m||ce!==S){if((p!==na||x!==na)&&(n.blendEquation(n.FUNC_ADD),p=na,x=na),ce)switch(L){case da:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case We:n.blendFunc(n.ONE,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case We:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,M=null,C=null,w=null,T.set(0,0,0),R=0,m=L,S=ce}return}ut=ut||st,lt=lt||K,Nt=Nt||$,(st!==p||ut!==x)&&(n.blendEquationSeparate(Jt[st],Jt[ut]),p=st,x=ut),(K!==_||$!==M||lt!==C||Nt!==w)&&(n.blendFuncSeparate(Re[K],Re[$],Re[lt],Re[Nt]),_=K,M=$,C=lt,w=Nt),(Te.equals(T)===!1||$e!==R)&&(n.blendColor(Te.r,Te.g,Te.b,$e),T.copy(Te),R=$e),m=L,S=!1}function Mi(L,st){L.side===fn?Pt(n.CULL_FACE):rt(n.CULL_FACE);let K=L.side===ii;st&&(K=!K),qt(K),L.blending===da&&L.transparent===!1?F(xn):F(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const $=L.stencilWrite;o.setTest($),$&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),be(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(L){y!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),y=L)}function Xt(L){L!==Ff?(rt(n.CULL_FACE),L!==A&&(L===uu?n.cullFace(n.BACK):L===Of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),A=L}function Rt(L){L!==D&&(H&&n.lineWidth(L),D=L)}function be(L,st,K){L?(rt(n.POLYGON_OFFSET_FILL),(I!==st||B!==K)&&(n.polygonOffset(st,K),I=st,B=K)):Pt(n.POLYGON_OFFSET_FILL)}function kt(L){L?rt(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function k(L){L===void 0&&(L=n.TEXTURE0+j-1),it!==L&&(n.activeTexture(L),it=L)}function b(L,st,K){K===void 0&&(it===null?K=n.TEXTURE0+j-1:K=it);let $=nt[K];$===void 0&&($={type:void 0,texture:void 0},nt[K]=$),($.type!==L||$.texture!==st)&&(it!==K&&(n.activeTexture(K),it=K),n.bindTexture(L,st||_t[L]),$.type=L,$.texture=st)}function O(){const L=nt[it];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(L){pe.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),pe.copy(L))}function pt(L){X.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Yt(L,st){let K=c.get(st);K===void 0&&(K=new WeakMap,c.set(st,K));let $=K.get(L);$===void 0&&($=n.getUniformBlockIndex(st,L.name),K.set(L,$))}function Bt(L,st){const $=c.get(st).get(L);l.get(st)!==$&&(n.uniformBlockBinding(st,$,L.__bindingPointIndex),l.set(st,$))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},it=null,nt={},h={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,_=null,M=null,x=null,C=null,w=null,T=new vt(0,0,0),R=0,S=!1,y=null,A=null,D=null,I=null,B=null,pe.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:Pt,bindFramebuffer:Ut,drawBuffers:Kt,useProgram:Ee,setBlending:F,setMaterial:Mi,setFlipSided:qt,setCullFace:Xt,setLineWidth:Rt,setPolygonOffset:be,setScissorTest:kt,activeTexture:k,bindTexture:b,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:ft,texImage3D:Ct,updateUBOMapping:Yt,uniformBlockBinding:Bt,texStorage2D:Qt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:bt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ht,scissor:Lt,viewport:pt,reset:me}}function sh(n,t,e,i){const a=_x(i);switch(e){case hd:return n*t;case fd:return n*t;case pd:return n*t*2;case fs:return n*t/a.components*a.byteLength;case Bc:return n*t/a.components*a.byteLength;case $s:return n*t*2/a.components*a.byteLength;case zc:return n*t*2/a.components*a.byteLength;case dd:return n*t*3/a.components*a.byteLength;case ti:return n*t*4/a.components*a.byteLength;case Hc:return n*t*4/a.components*a.byteLength;case Vr:case Gr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case jl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case $l:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jr:case fc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case md:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gc:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _x(n){switch(n){case Di:case ld:return{byteLength:1,components:1};case Ys:case cd:case gi:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case ya:case Nc:case Ci:return{byteLength:4,components:1};case ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function bx(n,t,e,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,b){return f?new OffscreenCanvas(k,b):to("canvas")}function g(k,b,O){let Y=1;const Z=kt(k);if((Z.width>O||Z.height>O)&&(Y=O/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const q=Math.floor(Y*Z.width),bt=Math.floor(Y*Z.height);h===void 0&&(h=v(q,bt));const ot=b?v(q,bt):h;return ot.width=q,ot.height=bt,ot.getContext("2d").drawImage(k,0,0,q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+bt+")."),ot}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function _(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(k,b,O,Y,Z=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let q=b;if(b===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),b===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),b===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),b===n.RGBA){const bt=Z?Mo:Zt.getTransfer(Y);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=bt===ue?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(k,b){let O;return k?b===null||b===ya||b===rs?O=n.DEPTH24_STENCIL8:b===Ci?O=n.DEPTH32F_STENCIL8:b===Ys&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ya||b===rs?O=n.DEPTH_COMPONENT24:b===Ci?O=n.DEPTH_COMPONENT32F:b===Ys&&(O=n.DEPTH_COMPONENT16),O}function C(k,b){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==ri&&k.minFilter!==Ne?Math.log2(Math.max(b.width,b.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?b.mipmaps.length:1}function w(k){const b=k.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&u.delete(b)}function T(k){const b=k.target;b.removeEventListener("dispose",T),y(b)}function R(k){const b=i.get(k);if(b.__webglInit===void 0)return;const O=k.source,Y=d.get(O);if(Y){const Z=Y[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(k),Object.keys(Y).length===0&&d.delete(O)}i.remove(k)}function S(k){const b=i.get(k);n.deleteTexture(b.__webglTexture);const O=k.source,Y=d.get(O);delete Y[b.__cacheKey],r.memory.textures--}function y(k){const b=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let Z=0;Z<b.__webglFramebuffer[Y].length;Z++)n.deleteFramebuffer(b.__webglFramebuffer[Y][Z]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=k.textures;for(let Y=0,Z=O.length;Y<Z;Y++){const q=i.get(O[Y]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),r.memory.textures--),i.remove(O[Y])}i.remove(k)}let A=0;function D(){A=0}function I(){const k=A;return k>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+a.maxTextures),A+=1,k}function B(k){const b=[];return b.push(k.wrapS),b.push(k.wrapT),b.push(k.wrapR||0),b.push(k.magFilter),b.push(k.minFilter),b.push(k.anisotropy),b.push(k.internalFormat),b.push(k.format),b.push(k.type),b.push(k.generateMipmaps),b.push(k.premultiplyAlpha),b.push(k.flipY),b.push(k.unpackAlignment),b.push(k.colorSpace),b.join()}function j(k,b){const O=i.get(k);if(k.isVideoTexture&&Rt(k),k.isRenderTargetTexture===!1&&k.version>0&&O.__version!==k.version){const Y=k.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,k,b);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function H(k,b){const O=i.get(k);if(k.version>0&&O.__version!==k.version){X(O,k,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function J(k,b){const O=i.get(k);if(k.version>0&&O.__version!==k.version){X(O,k,b);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function G(k,b){const O=i.get(k);if(k.version>0&&O.__version!==k.version){et(O,k,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}const it={[Hn]:n.REPEAT,[oa]:n.CLAMP_TO_EDGE,[Kl]:n.MIRRORED_REPEAT},nt={[ri]:n.NEAREST,[op]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[Ne]:n.LINEAR,[Po]:n.LINEAR_MIPMAP_NEAREST,[mn]:n.LINEAR_MIPMAP_LINEAR},Et={[hp]:n.NEVER,[vp]:n.ALWAYS,[dp]:n.LESS,[vd]:n.LEQUAL,[fp]:n.EQUAL,[gp]:n.GEQUAL,[pp]:n.GREATER,[mp]:n.NOTEQUAL};function Wt(k,b){if(b.type===Ci&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ne||b.magFilter===Po||b.magFilter===lr||b.magFilter===mn||b.minFilter===Ne||b.minFilter===Po||b.minFilter===lr||b.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,it[b.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,it[b.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,it[b.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,nt[b.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,nt[b.minFilter]),b.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ri||b.minFilter!==lr&&b.minFilter!==mn||b.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function pe(k,b){let O=!1;k.__webglInit===void 0&&(k.__webglInit=!0,b.addEventListener("dispose",w));const Y=b.source;let Z=d.get(Y);Z===void 0&&(Z={},d.set(Y,Z));const q=B(b);if(q!==k.__cacheKey){Z[q]===void 0&&(Z[q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Z[q].usedTimes++;const bt=Z[k.__cacheKey];bt!==void 0&&(Z[k.__cacheKey].usedTimes--,bt.usedTimes===0&&S(b)),k.__cacheKey=q,k.__webglTexture=Z[q].texture}return O}function X(k,b,O){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);const Z=pe(k,b),q=b.source;e.bindTexture(Y,k.__webglTexture,n.TEXTURE0+O);const bt=i.get(q);if(q.version!==bt.__version||Z===!0){e.activeTexture(n.TEXTURE0+O);const ot=Zt.getPrimaries(Zt.workingColorSpace),ht=b.colorSpace===Dn?null:Zt.getPrimaries(b.colorSpace),Qt=b.colorSpace===Dn||ot===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let Q=g(b.image,!1,a.maxTextureSize);Q=be(b,Q);const ft=s.convert(b.format,b.colorSpace),Ct=s.convert(b.type);let Lt=M(b.internalFormat,ft,Ct,b.colorSpace,b.isVideoTexture);Wt(Y,b);let pt;const Yt=b.mipmaps,Bt=b.isVideoTexture!==!0,me=bt.__version===void 0||Z===!0,L=q.dataReady,st=C(b,Q);if(b.isDepthTexture)Lt=x(b.format===os,b.type),me&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,Lt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,Lt,Q.width,Q.height,0,ft,Ct,null));else if(b.isDataTexture)if(Yt.length>0){Bt&&me&&e.texStorage2D(n.TEXTURE_2D,st,Lt,Yt[0].width,Yt[0].height);for(let K=0,$=Yt.length;K<$;K++)pt=Yt[K],Bt?L&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,pt.width,pt.height,ft,Ct,pt.data):e.texImage2D(n.TEXTURE_2D,K,Lt,pt.width,pt.height,0,ft,Ct,pt.data);b.generateMipmaps=!1}else Bt?(me&&e.texStorage2D(n.TEXTURE_2D,st,Lt,Q.width,Q.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,ft,Ct,Q.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,Q.width,Q.height,0,ft,Ct,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,st,Lt,Yt[0].width,Yt[0].height,Q.depth);for(let K=0,$=Yt.length;K<$;K++)if(pt=Yt[K],b.format!==ti)if(ft!==null)if(Bt){if(L)if(b.layerUpdates.size>0){const ut=sh(pt.width,pt.height,b.format,b.type);for(const lt of b.layerUpdates){const Nt=pt.data.subarray(lt*ut/pt.data.BYTES_PER_ELEMENT,(lt+1)*ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,lt,pt.width,pt.height,1,ft,Nt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,pt.width,pt.height,Q.depth,ft,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Lt,pt.width,pt.height,Q.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,pt.width,pt.height,Q.depth,ft,Ct,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,Lt,pt.width,pt.height,Q.depth,0,ft,Ct,pt.data)}else{Bt&&me&&e.texStorage2D(n.TEXTURE_2D,st,Lt,Yt[0].width,Yt[0].height);for(let K=0,$=Yt.length;K<$;K++)pt=Yt[K],b.format!==ti?ft!==null?Bt?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,K,Lt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?L&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,pt.width,pt.height,ft,Ct,pt.data):e.texImage2D(n.TEXTURE_2D,K,Lt,pt.width,pt.height,0,ft,Ct,pt.data)}else if(b.isDataArrayTexture)if(Bt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,st,Lt,Q.width,Q.height,Q.depth),L)if(b.layerUpdates.size>0){const K=sh(Q.width,Q.height,b.format,b.type);for(const $ of b.layerUpdates){const ut=Q.data.subarray($*K/Q.data.BYTES_PER_ELEMENT,($+1)*K/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,ft,Ct,ut)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,Ct,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,Q.width,Q.height,Q.depth,0,ft,Ct,Q.data);else if(b.isData3DTexture)Bt?(me&&e.texStorage3D(n.TEXTURE_3D,st,Lt,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,Ct,Q.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,Q.width,Q.height,Q.depth,0,ft,Ct,Q.data);else if(b.isFramebufferTexture){if(me)if(Bt)e.texStorage2D(n.TEXTURE_2D,st,Lt,Q.width,Q.height);else{let K=Q.width,$=Q.height;for(let ut=0;ut<st;ut++)e.texImage2D(n.TEXTURE_2D,ut,Lt,K,$,0,ft,Ct,null),K>>=1,$>>=1}}else if(Yt.length>0){if(Bt&&me){const K=kt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,st,Lt,K.width,K.height)}for(let K=0,$=Yt.length;K<$;K++)pt=Yt[K],Bt?L&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,ft,Ct,pt):e.texImage2D(n.TEXTURE_2D,K,Lt,ft,Ct,pt);b.generateMipmaps=!1}else if(Bt){if(me){const K=kt(Q);e.texStorage2D(n.TEXTURE_2D,st,Lt,K.width,K.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Ct,Q)}else e.texImage2D(n.TEXTURE_2D,0,Lt,ft,Ct,Q);m(b)&&p(Y),bt.__version=q.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function et(k,b,O){if(b.image.length!==6)return;const Y=pe(k,b),Z=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+O);const q=i.get(Z);if(Z.version!==q.__version||Y===!0){e.activeTexture(n.TEXTURE0+O);const bt=Zt.getPrimaries(Zt.workingColorSpace),ot=b.colorSpace===Dn?null:Zt.getPrimaries(b.colorSpace),ht=b.colorSpace===Dn||bt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let $=0;$<6;$++)!Qt&&!Q?ft[$]=g(b.image[$],!0,a.maxCubemapSize):ft[$]=Q?b.image[$].image:b.image[$],ft[$]=be(b,ft[$]);const Ct=ft[0],Lt=s.convert(b.format,b.colorSpace),pt=s.convert(b.type),Yt=M(b.internalFormat,Lt,pt,b.colorSpace),Bt=b.isVideoTexture!==!0,me=q.__version===void 0||Y===!0,L=Z.dataReady;let st=C(b,Ct);Wt(n.TEXTURE_CUBE_MAP,b);let K;if(Qt){Bt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,st,Yt,Ct.width,Ct.height);for(let $=0;$<6;$++){K=ft[$].mipmaps;for(let ut=0;ut<K.length;ut++){const lt=K[ut];b.format!==ti?Lt!==null?Bt?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,lt.width,lt.height,Lt,lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Yt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,lt.width,lt.height,Lt,pt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Yt,lt.width,lt.height,0,Lt,pt,lt.data)}}}else{if(K=b.mipmaps,Bt&&me){K.length>0&&st++;const $=kt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,st,Yt,$.width,$.height)}for(let $=0;$<6;$++)if(Q){Bt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ft[$].width,ft[$].height,Lt,pt,ft[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Yt,ft[$].width,ft[$].height,0,Lt,pt,ft[$].data);for(let ut=0;ut<K.length;ut++){const Nt=K[ut].image[$].image;Bt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Nt.width,Nt.height,Lt,pt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Yt,Nt.width,Nt.height,0,Lt,pt,Nt.data)}}else{Bt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Lt,pt,ft[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Yt,Lt,pt,ft[$]);for(let ut=0;ut<K.length;ut++){const lt=K[ut];Bt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Lt,pt,lt.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Yt,Lt,pt,lt.image[$])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),q.__version=Z.version,b.onUpdate&&b.onUpdate(b)}k.__version=b.version}function _t(k,b,O,Y,Z,q){const bt=s.convert(O.format,O.colorSpace),ot=s.convert(O.type),ht=M(O.internalFormat,bt,ot,O.colorSpace),Qt=i.get(b),Q=i.get(O);if(Q.__renderTarget=b,!Qt.__hasExternalTextures){const ft=Math.max(1,b.width>>q),Ct=Math.max(1,b.height>>q);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,ht,ft,Ct,b.depth,0,bt,ot,null):e.texImage2D(Z,q,ht,ft,Ct,0,bt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),Xt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,Q.__webglTexture,0,qt(b)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,Q.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(k,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,k),b.depthBuffer){const Y=b.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,q=x(b.stencilBuffer,Z),bt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=qt(b);Xt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,q,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,q,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,k)}else{const Y=b.textures;for(let Z=0;Z<Y.length;Z++){const q=Y[Z],bt=s.convert(q.format,q.colorSpace),ot=s.convert(q.type),ht=M(q.internalFormat,bt,ot,q.colorSpace),Qt=qt(b);O&&Xt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,ht,b.width,b.height):Xt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,ht,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ht,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(k,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const Z=Y.__webglTexture,q=qt(b);if(b.depthTexture.format===$a)Xt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(b.depthTexture.format===os)Xt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ut(k){const b=i.get(k),O=k.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==k.depthTexture){const Y=k.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=Y}if(k.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,k)}else if(O){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),rt(b.__webglDepthbuffer[Y],k,!1);else{const Z=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),rt(b.__webglDepthbuffer,k,!1);else{const Y=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(k,b,O){const Y=i.get(k);b!==void 0&&_t(Y.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ut(k)}function Ee(k){const b=k.texture,O=i.get(k),Y=i.get(b);k.addEventListener("dispose",T);const Z=k.textures,q=k.isWebGLCubeRenderTarget===!0,bt=Z.length>1;if(bt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,r.memory.textures++),q){O.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[ot]=[];for(let ht=0;ht<b.mipmaps.length;ht++)O.__webglFramebuffer[ot][ht]=n.createFramebuffer()}else O.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let ot=0;ot<b.mipmaps.length;ot++)O.__webglFramebuffer[ot]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(bt)for(let ot=0,ht=Z.length;ot<ht;ot++){const Qt=i.get(Z[ot]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&Xt(k)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const ht=Z[ot];O.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ot]);const Qt=s.convert(ht.format,ht.colorSpace),Q=s.convert(ht.type),ft=M(ht.internalFormat,Qt,Q,ht.colorSpace,k.isXRRenderTarget===!0),Ct=qt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,ft,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,O.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(O.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,b);for(let ot=0;ot<6;ot++)if(b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)_t(O.__webglFramebuffer[ot][ht],k,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else _t(O.__webglFramebuffer[ot],k,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ot=0,ht=Z.length;ot<ht;ot++){const Qt=Z[ot],Q=i.get(Qt);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture),Wt(n.TEXTURE_2D,Qt),_t(O.__webglFramebuffer,k,Qt,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,0),m(Qt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ot=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),Wt(ot,b),b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)_t(O.__webglFramebuffer[ht],k,b,n.COLOR_ATTACHMENT0,ot,ht);else _t(O.__webglFramebuffer,k,b,n.COLOR_ATTACHMENT0,ot,0);m(b)&&p(ot),e.unbindTexture()}k.depthBuffer&&Ut(k)}function Jt(k){const b=k.textures;for(let O=0,Y=b.length;O<Y;O++){const Z=b[O];if(m(Z)){const q=_(k),bt=i.get(Z).__webglTexture;e.bindTexture(q,bt),p(q),e.unbindTexture()}}}const Re=[],F=[];function Mi(k){if(k.samples>0){if(Xt(k)===!1){const b=k.textures,O=k.width,Y=k.height;let Z=n.COLOR_BUFFER_BIT;const q=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(k),ot=b.length>1;if(ot)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[ht]);const Qt=i.get(b[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,Z,n.NEAREST),l===!0&&(Re.length=0,F.length=0,Re.push(n.COLOR_ATTACHMENT0+ht),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Re.push(q),F.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,bt.__webglColorRenderbuffer[ht]);const Qt=i.get(b[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const b=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function qt(k){return Math.min(a.maxSamples,k.samples)}function Xt(k){const b=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(k){const b=r.render.frame;u.get(k)!==b&&(u.set(k,b),k.update())}function be(k,b){const O=k.colorSpace,Y=k.format,Z=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||O!==ps&&O!==Dn&&(Zt.getTransfer(O)===ue?(Y!==ti||Z!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function kt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=j,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Kt,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Mi,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Xt}function Sx(n,t){function e(i,a=Dn){let s;const r=Zt.getTransfer(a);if(i===Di)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ld)return n.BYTE;if(i===cd)return n.SHORT;if(i===Ys)return n.UNSIGNED_SHORT;if(i===Nc)return n.INT;if(i===ya)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===dd)return n.RGB;if(i===ti)return n.RGBA;if(i===fd)return n.LUMINANCE;if(i===pd)return n.LUMINANCE_ALPHA;if(i===$a)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===fs)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===$s)return n.RG;if(i===zc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===Vr||i===Gr||i===Wr||i===Kr)if(r===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Vr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Vr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===ql||i===Xl||i===Yl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Zl||i===Jl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$l||i===Zl)return r===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Jl)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ql||i===tc||i===ec||i===ic||i===nc||i===ac||i===sc||i===rc||i===oc||i===lc||i===cc||i===uc||i===hc||i===dc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ql)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===fc||i===pc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===jr)return r===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===md||i===mc||i===gc||i===vc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===jr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class wx extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Hi extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ex={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`;class kx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const a=new Ke,s=t.properties.get(a);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new le({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new bo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rx extends ms{constructor(t,e){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,v=null;const g=new kx,m=e.getContextAttributes();let p=null,_=null;const M=[],x=[],C=new At;let w=null;const T=new Ei;T.viewport=new jt;const R=new Ei;R.viewport=new jt;const S=[T,R],y=new wx;let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=M[X];return et===void 0&&(et=new rl,M[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=M[X];return et===void 0&&(et=new rl,M[X]=et),et.getGripSpace()},this.getHand=function(X){let et=M[X];return et===void 0&&(et=new rl,M[X]=et),et.getHandSpace()};function I(X){const et=x.indexOf(X.inputSource);if(et===-1)return;const _t=M[et];_t!==void 0&&(_t.update(X.inputSource,X.frame,c||r),_t.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){a.removeEventListener("select",I),a.removeEventListener("selectstart",I),a.removeEventListener("selectend",I),a.removeEventListener("squeeze",I),a.removeEventListener("squeezestart",I),a.removeEventListener("squeezeend",I),a.removeEventListener("end",B),a.removeEventListener("inputsourceschange",j);for(let X=0;X<M.length;X++){const et=x[X];et!==null&&(x[X]=null,M[X].disconnect(et))}A=null,D=null,g.reset(),t.setRenderTarget(p),f=null,d=null,h=null,a=null,_=null,pe.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(p=t.getRenderTarget(),a.addEventListener("select",I),a.addEventListener("selectstart",I),a.addEventListener("selectend",I),a.addEventListener("squeeze",I),a.addEventListener("squeezestart",I),a.addEventListener("squeezeend",I),a.addEventListener("end",B),a.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),a.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,e,et),a.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Wi(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,_t=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?os:$a,_t=m.stencil?rs:ya);const Pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};h=new XRWebGLBinding(a,e),d=h.createProjectionLayer(Pt),a.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Wi(d.textureWidth,d.textureHeight,{format:ti,type:Di,depthTexture:new Rd(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),pe.setContext(a),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(X){for(let et=0;et<X.removed.length;et++){const _t=X.removed[et],rt=x.indexOf(_t);rt>=0&&(x[rt]=null,M[rt].disconnect(_t))}for(let et=0;et<X.added.length;et++){const _t=X.added[et];let rt=x.indexOf(_t);if(rt===-1){for(let Ut=0;Ut<M.length;Ut++)if(Ut>=x.length){x.push(_t),rt=Ut;break}else if(x[Ut]===null){x[Ut]=_t,rt=Ut;break}if(rt===-1)break}const Pt=M[rt];Pt&&Pt.connect(_t)}}const H=new P,J=new P;function G(X,et,_t){H.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(_t.matrixWorld);const rt=H.distanceTo(J),Pt=et.projectionMatrix.elements,Ut=_t.projectionMatrix.elements,Kt=Pt[14]/(Pt[10]-1),Ee=Pt[14]/(Pt[10]+1),Jt=(Pt[9]+1)/Pt[5],Re=(Pt[9]-1)/Pt[5],F=(Pt[8]-1)/Pt[0],Mi=(Ut[8]+1)/Ut[0],qt=Kt*F,Xt=Kt*Mi,Rt=rt/(-F+Mi),be=Rt*-F;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(be),X.translateZ(Rt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Pt[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const kt=Kt+Rt,k=Ee+Rt,b=qt-be,O=Xt+(rt-be),Y=Jt*Ee/k*kt,Z=Re*Ee/k*kt;X.projectionMatrix.makePerspective(b,O,Y,Z,kt,k),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let et=X.near,_t=X.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),y.near=R.near=T.near=et,y.far=R.far=T.far=_t,(A!==y.near||D!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,D=y.far),T.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;const rt=X.parent,Pt=y.cameras;it(y,rt);for(let Ut=0;Ut<Pt.length;Ut++)it(Pt[Ut],rt);Pt.length===2?G(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),nt(X,y,rt)};function nt(X,et,_t){_t===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(_t.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=yc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let Et=null;function Wt(X,et){if(u=et.getViewerPose(c||r),v=et,u!==null){const _t=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let rt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Ut=0;Ut<_t.length;Ut++){const Kt=_t[Ut];let Ee=null;if(f!==null)Ee=f.getViewport(Kt);else{const Re=h.getViewSubImage(d,Kt);Ee=Re.viewport,Ut===0&&(t.setRenderTargetTextures(_,Re.colorTexture,d.ignoreDepthValues?void 0:Re.depthStencilTexture),t.setRenderTarget(_))}let Jt=S[Ut];Jt===void 0&&(Jt=new Ei,Jt.layers.enable(Ut),Jt.viewport=new jt,S[Ut]=Jt),Jt.matrix.fromArray(Kt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Kt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ut===0&&(y.matrix.copy(Jt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(Jt)}const Pt=a.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Ut=h.getDepthInformation(_t[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(t,Ut,a.renderState)}}for(let _t=0;_t<M.length;_t++){const rt=x[_t],Pt=M[_t];rt!==null&&Pt!==void 0&&Pt.update(rt,et,c||r)}Et&&Et(X,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),v=null}const pe=new kd;pe.setAnimationLoop(Wt),this.setAnimationLoop=function(X){Et=X},this.dispose=function(){}}}const Zn=new en,Cx=new he;function Px(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ed(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ii&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ii&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Zn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ii&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Lx(n,t,e,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const x=M.program;i.uniformBlockBinding(_,x)}function c(_,M){let x=a[_.id];x===void 0&&(v(_),x=u(_),a[_.id]=x,_.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(_,C);const w=t.render.frame;s[_.id]!==w&&(d(_),s[_.id]=w)}function u(_){const M=h();_.__bindingPointIndex=M;const x=n.createBuffer(),C=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=a[_.id],x=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,T=x.length;w<T;w++){const R=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,y=R.length;S<y;S++){const A=R[S];if(f(A,w,S,C)===!0){const D=A.__offset,I=Array.isArray(A.value)?A.value:[A.value];let B=0;for(let j=0;j<I.length;j++){const H=I[j],J=g(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,D+B,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,M,x,C){const w=_.value,T=M+"_"+x;if(C[T]===void 0)return typeof w=="number"||typeof w=="boolean"?C[T]=w:C[T]=w.clone(),!0;{const R=C[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function v(_){const M=_.uniforms;let x=0;const C=16;for(let T=0,R=M.length;T<R;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,A=S.length;y<A;y++){const D=S[y],I=Array.isArray(D.value)?D.value:[D.value];for(let B=0,j=I.length;B<j;B++){const H=I[B],J=g(H),G=x%C,it=G%J.boundary,nt=G+it;x+=it,nt!==0&&C-nt<J.storage&&(x+=C-nt),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=J.storage}}}const w=x%C;return w>0&&(x+=C-w),_.__size=x,_.__cache={},this}function g(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function p(){for(const _ in a)n.deleteBuffer(a[_]);r=[],a={},s={}}return{bind:l,update:c,dispose:p}}class Dx{constructor(t={}){const{canvas:e=yp(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=On,this.toneMappingExposure=1;const x=this;let C=!1,w=0,T=0,R=null,S=-1,y=null;const A=new jt,D=new jt;let I=null;const B=new vt(0);let j=0,H=e.width,J=e.height,G=1,it=null,nt=null;const Et=new jt(0,0,H,J),Wt=new jt(0,0,H,J);let pe=!1;const X=new _o;let et=!1,_t=!1;const rt=new he,Pt=new he,Ut=new P,Kt=new jt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Re(){return R===null?G:1}let F=i;function Mi(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uc}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),F===null){const U="webgl2";if(F=Mi(U,E),F===null)throw Mi(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let qt,Xt,Rt,be,kt,k,b,O,Y,Z,q,bt,ot,ht,Qt,Q,ft,Ct,Lt,pt,Yt,Bt,me,L;function st(){qt=new Og(F),qt.init(),Bt=new Sx(F,qt),Xt=new Lg(F,qt,t,Bt),Rt=new Mx(F,qt),Xt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),be=new Hg(F),kt=new sx,k=new bx(F,qt,Rt,kt,Xt,Bt,be),b=new Ig(x),O=new Fg(x),Y=new Xp(F),me=new Cg(F,Y),Z=new Bg(F,Y,be,me),q=new Gg(F,Z,Y,be),Lt=new Vg(F,Xt,k),Q=new Dg(kt),bt=new ax(x,b,O,qt,Xt,me,Q),ot=new Px(x,kt),ht=new ox,Qt=new fx(qt),Ct=new Rg(x,b,O,Rt,q,f,l),ft=new xx(x,q,Xt),L=new Lx(F,be,Xt,Rt),pt=new Pg(F,qt,be),Yt=new zg(F,qt,be),be.programs=bt.programs,x.capabilities=Xt,x.extensions=qt,x.properties=kt,x.renderLists=ht,x.shadowMap=ft,x.state=Rt,x.info=be}st();const K=new Rx(x,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(H,J,!1))},this.getSize=function(E){return E.set(H,J)},this.setSize=function(E,U,z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,J=U,e.width=Math.floor(E*G),e.height=Math.floor(U*G),z===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(H*G,J*G).floor()},this.setDrawingBufferSize=function(E,U,z){H=E,J=U,G=z,e.width=Math.floor(E*z),e.height=Math.floor(U*z),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(Et)},this.setViewport=function(E,U,z,V){E.isVector4?Et.set(E.x,E.y,E.z,E.w):Et.set(E,U,z,V),Rt.viewport(A.copy(Et).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,U,z,V){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,U,z,V),Rt.scissor(D.copy(Wt).multiplyScalar(G).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(E){Rt.setScissorTest(pe=E)},this.setOpaqueSort=function(E){it=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(E=!0,U=!0,z=!0){let V=0;if(E){let N=!1;if(R!==null){const tt=R.texture.format;N=tt===Hc||tt===zc||tt===Bc}if(N){const tt=R.texture.type,ct=tt===Di||tt===ya||tt===Ys||tt===rs||tt===Fc||tt===Oc,xt=Ct.getClearColor(),yt=Ct.getClearAlpha(),Dt=xt.r,Ft=xt.g,Mt=xt.b;ct?(v[0]=Dt,v[1]=Ft,v[2]=Mt,v[3]=yt,F.clearBufferuiv(F.COLOR,0,v)):(g[0]=Dt,g[1]=Ft,g[2]=Mt,g[3]=yt,F.clearBufferiv(F.COLOR,0,g))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT),z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ht.dispose(),Qt.dispose(),kt.dispose(),b.dispose(),O.dispose(),q.dispose(),me.dispose(),L.dispose(),bt.dispose(),K.dispose(),K.removeEventListener("sessionstart",iu),K.removeEventListener("sessionend",nu),Kn.stop()};function $(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=be.autoReset,U=ft.enabled,z=ft.autoUpdate,V=ft.needsUpdate,N=ft.type;st(),be.autoReset=E,ft.enabled=U,ft.autoUpdate=z,ft.needsUpdate=V,ft.type=N}function lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Nt(E){const U=E.target;U.removeEventListener("dispose",Nt),Te(U)}function Te(E){$e(E),kt.remove(E)}function $e(E){const U=kt.get(E).programs;U!==void 0&&(U.forEach(function(z){bt.releaseProgram(z)}),E.isShaderMaterial&&bt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,z,V,N,tt){U===null&&(U=Ee);const ct=N.isMesh&&N.matrixWorld.determinant()<0,xt=If(E,U,z,V,N);Rt.setMaterial(V,ct);let yt=z.index,Dt=1;if(V.wireframe===!0){if(yt=Z.getWireframeAttribute(z),yt===void 0)return;Dt=2}const Ft=z.drawRange,Mt=z.attributes.position;let ne=Ft.start*Dt,ge=(Ft.start+Ft.count)*Dt;tt!==null&&(ne=Math.max(ne,tt.start*Dt),ge=Math.min(ge,(tt.start+tt.count)*Dt)),yt!==null?(ne=Math.max(ne,0),ge=Math.min(ge,yt.count)):Mt!=null&&(ne=Math.max(ne,0),ge=Math.min(ge,Mt.count));const Se=ge-ne;if(Se<0||Se===1/0)return;me.setup(N,V,xt,z,yt);let oi,se=pt;if(yt!==null&&(oi=Y.get(yt),se=Yt,se.setIndex(oi)),N.isMesh)V.wireframe===!0?(Rt.setLineWidth(V.wireframeLinewidth*Re()),se.setMode(F.LINES)):se.setMode(F.TRIANGLES);else if(N.isLine){let St=V.linewidth;St===void 0&&(St=1),Rt.setLineWidth(St*Re()),N.isLineSegments?se.setMode(F.LINES):N.isLineLoop?se.setMode(F.LINE_LOOP):se.setMode(F.LINE_STRIP)}else N.isPoints?se.setMode(F.POINTS):N.isSprite&&se.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)se.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))se.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const St=N._multiDrawStarts,an=N._multiDrawCounts,re=N._multiDrawCount,Ui=yt?Y.get(yt).bytesPerElement:1,wa=kt.get(V).currentProgram.getUniforms();for(let hi=0;hi<re;hi++)wa.setValue(F,"_gl_DrawID",hi),se.render(St[hi]/Ui,an[hi])}else if(N.isInstancedMesh)se.renderInstances(ne,Se,N.count);else if(z.isInstancedBufferGeometry){const St=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,an=Math.min(z.instanceCount,St);se.renderInstances(ne,Se,an)}else se.render(ne,Se)};function ce(E,U,z){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=ii,E.needsUpdate=!0,or(E,U,z),E.side=ji,E.needsUpdate=!0,or(E,U,z),E.side=fn):or(E,U,z)}this.compile=function(E,U,z=null){z===null&&(z=E),p=Qt.get(z),p.init(U),M.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==z&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const V=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){const xt=tt[ct];ce(xt,z,N),V.add(xt)}else ce(tt,z,N),V.add(tt)}),M.pop(),p=null,V},this.compileAsync=function(E,U,z=null){const V=this.compile(E,U,z);return new Promise(N=>{function tt(){if(V.forEach(function(ct){kt.get(ct).currentProgram.isReady()&&V.delete(ct)}),V.size===0){N(E);return}setTimeout(tt,10)}qt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Ii=null;function nn(E){Ii&&Ii(E)}function iu(){Kn.stop()}function nu(){Kn.start()}const Kn=new kd;Kn.setAnimationLoop(nn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(E){Ii=E,K.setAnimationLoop(E),E===null?Kn.stop():Kn.start()},K.addEventListener("sessionstart",iu),K.addEventListener("sessionend",nu),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,U,R),p=Qt.get(E,M.length),p.init(U),M.push(p),Pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(Pt),_t=this.localClippingEnabled,et=Q.init(this.clippingPlanes,_t),m=ht.get(E,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Co(tt,U,-1/0,x.sortObjects)}Co(E,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(it,nt),Jt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Jt&&Ct.addToRenderList(m,E),this.info.render.frame++,et===!0&&Q.beginShadows();const z=p.state.shadowsArray;ft.render(z,E,U),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const tt=U.cameras;if(N.length>0)for(let ct=0,xt=tt.length;ct<xt;ct++){const yt=tt[ct];su(V,N,E,yt)}Jt&&Ct.render(E);for(let ct=0,xt=tt.length;ct<xt;ct++){const yt=tt[ct];au(m,E,yt,yt.viewport)}}else N.length>0&&su(V,N,E,U),Jt&&Ct.render(E),au(m,E,U);R!==null&&(k.updateMultisampleRenderTarget(R),k.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,U),me.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],et===!0&&Q.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Co(E,U,z,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){V&&Kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pt);const ct=q.update(E),xt=E.material;xt.visible&&m.push(E,ct,xt,z,Kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const ct=q.update(E),xt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Kt.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Kt.copy(ct.boundingSphere.center)),Kt.applyMatrix4(E.matrixWorld).applyMatrix4(Pt)),Array.isArray(xt)){const yt=ct.groups;for(let Dt=0,Ft=yt.length;Dt<Ft;Dt++){const Mt=yt[Dt],ne=xt[Mt.materialIndex];ne&&ne.visible&&m.push(E,ct,ne,z,Kt.z,Mt)}}else xt.visible&&m.push(E,ct,xt,z,Kt.z,null)}}const tt=E.children;for(let ct=0,xt=tt.length;ct<xt;ct++)Co(tt[ct],U,z,V)}function au(E,U,z,V){const N=E.opaque,tt=E.transmissive,ct=E.transparent;p.setupLightsView(z),et===!0&&Q.setGlobalState(x.clippingPlanes,z),V&&Rt.viewport(A.copy(V)),N.length>0&&rr(N,U,z),tt.length>0&&rr(tt,U,z),ct.length>0&&rr(ct,U,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function su(E,U,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Wi(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?gi:Di,minFilter:mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[V.id],ct=V.viewport||A;tt.setSize(ct.z,ct.w);const xt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(B),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&Ct.render(z);const yt=x.toneMapping;x.toneMapping=On;const Dt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),et===!0&&Q.setGlobalState(x.clippingPlanes,V),rr(E,z,V),k.updateMultisampleRenderTarget(tt),k.updateRenderTargetMipmap(tt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Mt=0,ne=U.length;Mt<ne;Mt++){const ge=U[Mt],Se=ge.object,oi=ge.geometry,se=ge.material,St=ge.group;if(se.side===fn&&Se.layers.test(V.layers)){const an=se.side;se.side=ii,se.needsUpdate=!0,ru(Se,z,V,oi,se,St),se.side=an,se.needsUpdate=!0,Ft=!0}}Ft===!0&&(k.updateMultisampleRenderTarget(tt),k.updateRenderTargetMipmap(tt))}x.setRenderTarget(xt),x.setClearColor(B,j),Dt!==void 0&&(V.viewport=Dt),x.toneMapping=yt}function rr(E,U,z){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=E.length;N<tt;N++){const ct=E[N],xt=ct.object,yt=ct.geometry,Dt=V===null?ct.material:V,Ft=ct.group;xt.layers.test(z.layers)&&ru(xt,U,z,yt,Dt,Ft)}}function ru(E,U,z,V,N,tt){E.onBeforeRender(x,U,z,V,N,tt),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(x,U,z,V,E,tt),N.transparent===!0&&N.side===fn&&N.forceSinglePass===!1?(N.side=ii,N.needsUpdate=!0,x.renderBufferDirect(z,U,V,N,E,tt),N.side=ji,N.needsUpdate=!0,x.renderBufferDirect(z,U,V,N,E,tt),N.side=fn):x.renderBufferDirect(z,U,V,N,E,tt),E.onAfterRender(x,U,z,V,N,tt)}function or(E,U,z){U.isScene!==!0&&(U=Ee);const V=kt.get(E),N=p.state.lights,tt=p.state.shadowsArray,ct=N.state.version,xt=bt.getParameters(E,N.state,tt,U,z),yt=bt.getProgramCacheKey(xt);let Dt=V.programs;V.environment=E.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(E.isMeshStandardMaterial?O:b).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",Nt),Dt=new Map,V.programs=Dt);let Ft=Dt.get(yt);if(Ft!==void 0){if(V.currentProgram===Ft&&V.lightsStateVersion===ct)return lu(E,xt),Ft}else xt.uniforms=bt.getUniforms(E),E.onBeforeCompile(xt,x),Ft=bt.acquireProgram(xt,yt),Dt.set(yt,Ft),V.uniforms=xt.uniforms;const Mt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Mt.clippingPlanes=Q.uniform),lu(E,xt),V.needsLights=Nf(E),V.lightsStateVersion=ct,V.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ft,V.uniformsList=null,Ft}function ou(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=qr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function lu(E,U){const z=kt.get(E);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function If(E,U,z,V,N){U.isScene!==!0&&(U=Ee),k.resetTextureUnits();const tt=U.fog,ct=V.isMeshStandardMaterial?U.environment:null,xt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ps,yt=(V.isMeshStandardMaterial?O:b).get(V.envMap||ct),Dt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ft=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!z.morphAttributes.position,ne=!!z.morphAttributes.normal,ge=!!z.morphAttributes.color;let Se=On;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Se=x.toneMapping);const oi=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=oi!==void 0?oi.length:0,St=kt.get(V),an=p.state.lights;if(et===!0&&(_t===!0||E!==y)){const _i=E===y&&V.id===S;Q.setState(V,E,_i)}let re=!1;V.version===St.__version?(St.needsLights&&St.lightsStateVersion!==an.state.version||St.outputColorSpace!==xt||N.isBatchedMesh&&St.batching===!1||!N.isBatchedMesh&&St.batching===!0||N.isBatchedMesh&&St.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&St.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&St.instancing===!1||!N.isInstancedMesh&&St.instancing===!0||N.isSkinnedMesh&&St.skinning===!1||!N.isSkinnedMesh&&St.skinning===!0||N.isInstancedMesh&&St.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&St.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&St.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&St.instancingMorph===!1&&N.morphTexture!==null||St.envMap!==yt||V.fog===!0&&St.fog!==tt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==Q.numPlanes||St.numIntersection!==Q.numIntersection)||St.vertexAlphas!==Dt||St.vertexTangents!==Ft||St.morphTargets!==Mt||St.morphNormals!==ne||St.morphColors!==ge||St.toneMapping!==Se||St.morphTargetsCount!==se)&&(re=!0):(re=!0,St.__version=V.version);let Ui=St.currentProgram;re===!0&&(Ui=or(V,U,N));let wa=!1,hi=!1,bs=!1;const we=Ui.getUniforms(),qi=St.uniforms;if(Rt.useProgram(Ui.program)&&(wa=!0,hi=!0,bs=!0),V.id!==S&&(S=V.id,hi=!0),wa||y!==E){Rt.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),_p(rt),bp(rt),we.setValue(F,"projectionMatrix",rt)):we.setValue(F,"projectionMatrix",E.projectionMatrix),we.setValue(F,"viewMatrix",E.matrixWorldInverse);const _n=we.map.cameraPosition;_n!==void 0&&_n.setValue(F,Ut.setFromMatrixPosition(E.matrixWorld)),Xt.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,hi=!0,bs=!0)}if(N.isSkinnedMesh){we.setOptional(F,N,"bindMatrix"),we.setOptional(F,N,"bindMatrixInverse");const _i=N.skeleton;_i&&(_i.boneTexture===null&&_i.computeBoneTexture(),we.setValue(F,"boneTexture",_i.boneTexture,k))}N.isBatchedMesh&&(we.setOptional(F,N,"batchingTexture"),we.setValue(F,"batchingTexture",N._matricesTexture,k),we.setOptional(F,N,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",N._indirectTexture,k),we.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",N._colorsTexture,k));const Ss=z.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&Lt.update(N,z,Ui),(hi||St.receiveShadow!==N.receiveShadow)&&(St.receiveShadow=N.receiveShadow,we.setValue(F,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qi.envMap.value=yt,qi.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(qi.envMapIntensity.value=U.environmentIntensity),hi&&(we.setValue(F,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&Uf(qi,bs),tt&&V.fog===!0&&ot.refreshFogUniforms(qi,tt),ot.refreshMaterialUniforms(qi,V,G,J,p.state.transmissionRenderTarget[E.id]),qr.upload(F,ou(St),qi,k)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qr.upload(F,ou(St),qi,k),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(F,"center",N.center),we.setValue(F,"modelViewMatrix",N.modelViewMatrix),we.setValue(F,"normalMatrix",N.normalMatrix),we.setValue(F,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const _i=V.uniformsGroups;for(let _n=0,bn=_i.length;_n<bn;_n++){const cu=_i[_n];L.update(cu,Ui),L.bind(cu,Ui)}}return Ui}function Uf(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Nf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,U,z){kt.get(E.texture).__webglTexture=U,kt.get(E.depthTexture).__webglTexture=z;const V=kt.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=z===void 0,V.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const z=kt.get(E);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,z=0){R=E,w=U,T=z;let V=!0,N=null,tt=!1,ct=!1;if(E){const yt=kt.get(E);if(yt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(F.FRAMEBUFFER,null),V=!1;else if(yt.__webglFramebuffer===void 0)k.setupRenderTarget(E);else if(yt.__hasExternalTextures)k.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Mt=E.depthTexture;if(yt.__boundDepthTexture!==Mt){if(Mt!==null&&kt.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(E)}}const Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ct=!0);const Ft=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?N=Ft[U][z]:N=Ft[U],tt=!0):E.samples>0&&k.useMultisampledRTT(E)===!1?N=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?N=Ft[z]:N=Ft,A.copy(E.viewport),D.copy(E.scissor),I=E.scissorTest}else A.copy(Et).multiplyScalar(G).floor(),D.copy(Wt).multiplyScalar(G).floor(),I=pe;if(Rt.bindFramebuffer(F.FRAMEBUFFER,N)&&V&&Rt.drawBuffers(E,N),Rt.viewport(A),Rt.scissor(D),Rt.setScissorTest(I),tt){const yt=kt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,z)}else if(ct){const yt=kt.get(E.texture),Dt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,z||0,Dt)}S=-1},this.readRenderTargetPixels=function(E,U,z,V,N,tt,ct){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){Rt.bindFramebuffer(F.FRAMEBUFFER,xt);try{const yt=E.texture,Dt=yt.format,Ft=yt.type;if(!Xt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&z>=0&&z<=E.height-N&&F.readPixels(U,z,V,N,Bt.convert(Dt),Bt.convert(Ft),tt)}finally{const yt=R!==null?kt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(E,U,z,V,N,tt,ct){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){const yt=E.texture,Dt=yt.format,Ft=yt.type;if(!Xt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-V&&z>=0&&z<=E.height-N){Rt.bindFramebuffer(F.FRAMEBUFFER,xt);const Mt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.bufferData(F.PIXEL_PACK_BUFFER,tt.byteLength,F.STREAM_READ),F.readPixels(U,z,V,N,Bt.convert(Dt),Bt.convert(Ft),0);const ne=R!==null?kt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,ne);const ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mp(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Mt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,tt),F.deleteBuffer(Mt),F.deleteSync(ge),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,z=0){E.isTexture!==!0&&(Os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-z),N=Math.floor(E.image.width*V),tt=Math.floor(E.image.height*V),ct=U!==null?U.x:0,xt=U!==null?U.y:0;k.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,ct,xt,N,tt),Rt.unbindTexture()},this.copyTextureToTexture=function(E,U,z=null,V=null,N=0){E.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let tt,ct,xt,yt,Dt,Ft,Mt,ne,ge;const Se=E.isCompressedTexture?E.mipmaps[N]:E.image;z!==null?(tt=z.max.x-z.min.x,ct=z.max.y-z.min.y,xt=z.isBox3?z.max.z-z.min.z:1,yt=z.min.x,Dt=z.min.y,Ft=z.isBox3?z.min.z:0):(tt=Se.width,ct=Se.height,xt=Se.depth||1,yt=0,Dt=0,Ft=0),V!==null?(Mt=V.x,ne=V.y,ge=V.z):(Mt=0,ne=0,ge=0);const oi=Bt.convert(U.format),se=Bt.convert(U.type);let St;U.isData3DTexture?(k.setTexture3D(U,0),St=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(k.setTexture2DArray(U,0),St=F.TEXTURE_2D_ARRAY):(k.setTexture2D(U,0),St=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const an=F.getParameter(F.UNPACK_ROW_LENGTH),re=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ui=F.getParameter(F.UNPACK_SKIP_PIXELS),wa=F.getParameter(F.UNPACK_SKIP_ROWS),hi=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Se.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Dt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const bs=E.isDataArrayTexture||E.isData3DTexture,we=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const qi=kt.get(E),Ss=kt.get(U),_i=kt.get(qi.__renderTarget),_n=kt.get(Ss.__renderTarget);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,_i.__webglFramebuffer),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,_n.__webglFramebuffer);for(let bn=0;bn<xt;bn++)bs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,N,Ft+bn),E.isDepthTexture?(we&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(U).__webglTexture,N,ge+bn),F.blitFramebuffer(yt,Dt,tt,ct,Mt,ne,tt,ct,F.DEPTH_BUFFER_BIT,F.NEAREST)):we?F.copyTexSubImage3D(St,N,Mt,ne,ge+bn,yt,Dt,tt,ct):F.copyTexSubImage2D(St,N,Mt,ne,ge+bn,yt,Dt,tt,ct);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else we?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(St,N,Mt,ne,ge,tt,ct,xt,oi,se,Se.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(St,N,Mt,ne,ge,tt,ct,xt,oi,Se.data):F.texSubImage3D(St,N,Mt,ne,ge,tt,ct,xt,oi,se,Se):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Mt,ne,tt,ct,oi,se,Se.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Mt,ne,Se.width,Se.height,oi,Se.data):F.texSubImage2D(F.TEXTURE_2D,N,Mt,ne,tt,ct,oi,se,Se);F.pixelStorei(F.UNPACK_ROW_LENGTH,an),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ui),F.pixelStorei(F.UNPACK_SKIP_ROWS,wa),F.pixelStorei(F.UNPACK_SKIP_IMAGES,hi),N===0&&U.generateMipmaps&&F.generateMipmap(St),Rt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,z=null,V=null,N=0){return E.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,V=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,z,V,N)},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&k.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?k.setTextureCube(E,0):E.isData3DTexture?k.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?k.setTexture2DArray(E,0):k.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,Rt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Ix extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ux{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[i+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ni=new P;class eo{constructor(t,e,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),a=de(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),a=de(a,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new eo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vn extends Wn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ba;const ks=new P,za=new P,Ha=new P,Va=new At,Rs=new At,Id=new he,Rr=new P,Cs=new P,Cr=new P,rh=new At,ol=new At,oh=new At;class Ma extends Oe{constructor(t=new Vn){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ux(e,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new eo(i,3,0,!1)),Ba.setAttribute("uv",new eo(i,2,3,!1))}this.geometry=Ba,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),za.setFromMatrixScale(this.matrixWorld),Id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ha.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&za.multiplyScalar(-Ha.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;Pr(Rr.set(-.5,-.5,0),Ha,r,za,a,s),Pr(Cs.set(.5,-.5,0),Ha,r,za,a,s),Pr(Cr.set(.5,.5,0),Ha,r,za,a,s),rh.set(0,0),ol.set(1,0),oh.set(1,1);let o=t.ray.intersectTriangle(Rr,Cs,Cr,!1,ks);if(o===null&&(Pr(Cs.set(-.5,.5,0),Ha,r,za,a,s),ol.set(0,1),o=t.ray.intersectTriangle(Rr,Cr,Cs,!1,ks),o===null))return;const l=t.ray.origin.distanceTo(ks);l<t.near||l>t.far||e.push({distance:l,point:ks.clone(),uv:Ai.getInterpolation(ks,Rr,Cs,Cr,rh,ol,oh,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Pr(n,t,e,i,a,s){Va.subVectors(n,e).addScalar(.5).multiply(i),a!==void 0?(Rs.x=s*Va.x-a*Va.y,Rs.y=a*Va.x+s*Va.y):Rs.copy(Va),n.copy(t),n.x+=Rs.x,n.y+=Rs.y,n.applyMatrix4(Id)}class Pi extends Ke{constructor(t=null,e=1,i=1,a,s,r,o,l,c=ri,u=ri,h,d){super(null,r,o,l,c,u,a,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nx extends Wn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const io=new P,no=new P,lh=new he,Ps=new Vc,Lr=new sr,ll=new P,ch=new P;class Fx extends Oe{constructor(t=new ke,e=new Nx){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let a=1,s=e.count;a<s;a++)io.fromBufferAttribute(e,a-1),no.fromBufferAttribute(e,a),i[a]=i[a-1],i[a]+=io.distanceTo(no);t.setAttribute("lineDistance",new Be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(a),Lr.radius+=s,t.ray.intersectsSphere(Lr)===!1)return;lh.copy(a).invert(),Ps.copy(t.ray).applyMatrix4(lh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=u.getX(g),_=u.getX(g+1),M=Dr(this,t,Ps,l,p,_);M&&e.push(M)}if(this.isLineLoop){const g=u.getX(v-1),m=u.getX(f),p=Dr(this,t,Ps,l,g,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let g=f,m=v-1;g<m;g+=c){const p=Dr(this,t,Ps,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=Dr(this,t,Ps,l,v-1,f);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Dr(n,t,e,i,a,s){const r=n.geometry.attributes.position;if(io.fromBufferAttribute(r,a),no.fromBufferAttribute(r,s),e.distanceSqToSegment(io,no,ll,ch)>i)return;ll.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ll);if(!(l<t.near||l>t.far))return{distance:l,point:ch.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}class Ox extends Wn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uh=new he,_c=new Vc,Ir=new sr,Ur=new P;class Js extends Oe{constructor(t=new ke,e=new Ox){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(a),Ir.radius+=s,t.ray.intersectsSphere(Ir)===!1)return;uh.copy(a).invert(),_c.copy(t.ray).applyMatrix4(uh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);Ur.fromBufferAttribute(h,m),hh(Ur,m,l,a,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let v=d,g=f;v<g;v++)Ur.fromBufferAttribute(h,v),hh(Ur,v,l,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function hh(n,t,e,i,a,s,r){const o=_c.distanceSqToPoint(n);if(o<e){const l=new P;_c.closestPointToPoint(n,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class bc extends Ke{constructor(t,e,i,a,s,r,o,l,c){super(t,e,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qs extends ke{constructor(t=1,e=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const u=[],h=[],d=[],f=[];let v=0;const g=[],m=i/2;let p=0;_(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function _(){const x=new P,C=new P;let w=0;const T=(e-t)/i;for(let R=0;R<=s;R++){const S=[],y=R/s,A=y*(e-t)+t;for(let D=0;D<=a;D++){const I=D/a,B=I*l+o,j=Math.sin(B),H=Math.cos(B);C.x=A*j,C.y=-y*i+m,C.z=A*H,h.push(C.x,C.y,C.z),x.set(j,T,H).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-y),S.push(v++)}g.push(S)}for(let R=0;R<a;R++)for(let S=0;S<s;S++){const y=g[S][R],A=g[S+1][R],D=g[S+1][R+1],I=g[S][R+1];(t>0||S!==0)&&(u.push(y,A,I),w+=3),(e>0||S!==s-1)&&(u.push(A,D,I),w+=3)}c.addGroup(p,w,0),p+=w}function M(x){const C=v,w=new At,T=new P;let R=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let D=1;D<=a;D++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),v++;const A=v;for(let D=0;D<=a;D++){const B=D/a*l+o,j=Math.cos(B),H=Math.sin(B);T.x=S*H,T.y=m*y,T.z=S*j,h.push(T.x,T.y,T.z),d.push(0,y,0),w.x=j*.5+.5,w.y=H*.5*y+.5,f.push(w.x,w.y),v++}for(let D=0;D<a;D++){const I=C+D,B=A+D;x===!0?u.push(B,B+1,I):u.push(B+1,B,I),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jc extends ke{constructor(t=[],e=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:a};const s=[],r=[];o(a),c(i),u(),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(s.slice(),3)),this.setAttribute("uv",new Be(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new P,x=new P,C=new P;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],x),f(e[w+2],C),l(M,x,C,_)}function l(_,M,x,C){const w=C+1,T=[];for(let R=0;R<=w;R++){T[R]=[];const S=_.clone().lerp(x,R/w),y=M.clone().lerp(x,R/w),A=w-R;for(let D=0;D<=A;D++)D===0&&R===w?T[R][D]=S:T[R][D]=S.clone().lerp(y,D/A)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){const y=Math.floor(S/2);S%2===0?(d(T[R][y+1]),d(T[R+1][y]),d(T[R][y])):(d(T[R][y+1]),d(T[R+1][y+1]),d(T[R+1][y]))}}function c(_){const M=new P;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(_),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function u(){const _=new P;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const x=m(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;r.push(x,1-C)}v(),h()}function h(){for(let _=0;_<r.length;_+=6){const M=r[_+0],x=r[_+2],C=r[_+4],w=Math.max(M,x,C),T=Math.min(M,x,C);w>.9&&T<.1&&(M<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),C<.2&&(r[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){const x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function v(){const _=new P,M=new P,x=new P,C=new P,w=new At,T=new At,R=new At;for(let S=0,y=0;S<s.length;S+=9,y+=6){_.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),w.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),R.set(r[y+4],r[y+5]),C.copy(_).add(M).add(x).divideScalar(3);const A=m(C);g(w,y+0,_,A),g(T,y+2,M,A),g(R,y+4,x,A)}}function g(_,M,x,C){C<0&&_.x===1&&(r[M]=_.x-1),x.x===0&&x.z===0&&(r[M]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.vertices,t.indices,t.radius,t.details)}}class tr extends jc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tr(t.radius,t.detail)}}class qc extends ke{constructor(t=1,e=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new P,d=new P,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const _=[],M=p/i;let x=0;p===0&&r===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const w=C/e;h.x=-t*Math.cos(a+w*s)*Math.sin(r+M*o),h.y=t*Math.cos(r+M*o),h.z=t*Math.sin(a+w*s)*Math.sin(r+M*o),v.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(w+x,1-M),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const M=u[p][_+1],x=u[p][_],C=u[p+1][_],w=u[p+1][_+1];(p!==0||r>0)&&f.push(M,x,w),(p!==i-1||l<Math.PI)&&f.push(x,C,w)}this.setIndex(f),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bx extends le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class zx extends Wn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const cl=new he,dh=new P,fh=new P;class Hx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Vx extends Hx{constructor(){super(new Wc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gx extends Ud{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Vx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wx extends Ud{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Kx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ph(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ph();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ph(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);const Nd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jx=new Wc(-1,1,1,-1,0,1);class qx extends ke{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}}const Xx=new qx;class Xc{constructor(t){this._mesh=new Ce(Xx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,jx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Yx extends xs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zs.clone(t.uniforms),this.material=new le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Xc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class mh extends xs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const a=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class $x extends xs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new At);this._width=i.width,this._height=i.height,e=new Wi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yx(Nd),this.copyPass.material.blending=xn,this.clock=new Kx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}mh!==void 0&&(r instanceof mh?i=!0:r instanceof $x&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jx extends xs{constructor(t,e,i=null,a=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new vt}render(t,e,i){const a=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}}const Qx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class cs extends xs{constructor(t,e,i,a){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Wi(s,r,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Wi(s,r,{type:gi});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Wi(s,r,{type:gi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),r=Math.round(r/2)}const o=Qx;this.highPassUniforms=Zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new At(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Nd;this.copyUniforms=Zs.clone(u.uniforms),this.blendMaterial=new le({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:We,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new vt,this.oldClearAlpha=1,this.basic=new Gc,this.fsQuad=new Xc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),a=Math.round(e/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new At(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,e,i,a,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}cs.BlurDirectionX=new At(1,0);cs.BlurDirectionY=new At(0,1);const ty={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ey extends xs{constructor(){super();const t=ty;this.uniforms=Zs.clone(t.uniforms),this.material=new Bx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Xc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ed?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===id?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===sd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const wt=6371,ki=Math.PI/180;function je(n,t,e=wt,i=new P){const a=n*ki,s=t*ki,r=Math.cos(a);return i.set(e*r*Math.cos(s),e*Math.sin(a),-e*r*Math.sin(s))}function Ti(n){const t=n.length()||1;return{lat:Math.asin(Math.max(-1,Math.min(1,n.y/t)))/ki,lon:Math.atan2(-n.z,n.x)/ki}}function iy(n,t){const e=je(n,t,1),i=t*ki,a=new P(-Math.sin(i),0,-Math.cos(i)),s=new P().crossVectors(e,a).normalize();return{up:e,east:a,north:s}}const ao=85.0511287798;function ul(n,t){return n/2**t*360-180}function gh(n,t){const e=Math.PI-2*Math.PI*n/2**t;return Math.atan(Math.sinh(e))/ki}function qa(n,t,e){const i=2**e,a=Math.max(-ao,Math.min(ao,n))*ki;return{x:(t+180)/360*i,y:(1-Math.log(Math.tan(a)+1/Math.cos(a))/Math.PI)/2*i}}function ny(n,t){const e=n.length(),i=t.length(),a=n.x/e-t.x/i,s=n.y/e-t.y/i,r=n.z/e-t.z/i,o=Math.sqrt(a*a+s*s+r*r);return 2*Math.asin(Math.min(1,o/2))*wt}function ay(n,t,e=wt){const i=n.dot(t),a=n.lengthSq()-e*e,s=i*i-a;if(s<0)return null;const r=Math.sqrt(s),o=-i-r;if(o>0)return o;const l=-i+r;return l>0?l:null}function Fd(n,t=new P){const e=Date.UTC(n.getUTCFullYear(),0,0),i=(n.getTime()-e)/864e5,a=-23.44*Math.cos(2*Math.PI/365*(i+10)),r=-15*(n.getUTCHours()+n.getUTCMinutes()/60+n.getUTCSeconds()/3600-12);return je(a,r,1,t)}const Xi=180,Ln=90,Xa=48,la=1024,Ja=8,In=128,Xr=5,Od=`
uniform highp sampler2D uImpacts;
uniform highp sampler2D uImpCells;  // per grid cell: R = first entry in uImpList, G = count
uniform highp sampler2D uImpList;   // entries: R = impact-table index, G = reach (km)
const float RE = 6371.0;

// grid cell of a unit direction (see DamageStore.buildGrid)
ivec2 impCell(vec3 p) {
  float lat = asin(clamp(p.y, -1.0, 1.0));
  float lon = atan(-p.z, p.x);
  return ivec2(clamp(int((lon / 6.2831853 + 0.5) * ${Xi}.0), 0, ${Xi} - 1),
               clamp(int((0.5 - lat / 3.1415927) * ${Ln}.0), 0, ${Ln} - 1));
}
vec2 impEntry(int k) { return texelFetch(uImpList, ivec2(k - (k / ${la}) * ${la}, k / ${la}), 0).rg; }

// 1 when the impact hit water (rocks and ice moons), from the surface flag
float impWet(float f) { return f > 2.5 ? f - 3.0 : min(f, 1.0); }

vec4 impactTexel(int i, int k) {
  int row = i / ${In};
  int col = i - row * ${In};
  return texelFetch(uImpacts, ivec2(col * ${Xr} + k, row), 0);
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
`,Bd=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Od}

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
`,zd=`
precision highp float;
precision highp int;
#include <common>
#include <logdepthbuf_pars_fragment>

${Od}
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

  // screen-space derivatives and implicit-LOD texture reads stay outside the impact loop: inside it they force
  // Direct3D (ANGLE) to unroll all CELL_CAP iterations, and compiling that takes forever
  float pixL = max(length(fwidth(n * RE)), 1e-5); // km per pixel
  vec2 cellE = texelFetch(uImpCells, impCell(n), 0).rg;
  for (int j = 0; j < ${Xa}; j++) {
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

    // ---- Phase 4 weapons with their own looks (volcanoes fall through to the crater and ruin visuals) ----
    float flag4 = impactTexel(id, 2).y;
    // ---- supervolcano: an ash blanket laid downwind as the plume drifts (the caldera, pyroclastic ruin and
    // fires below are the crater/blast visuals) ----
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
    if (flag4 > 4.75 && flag4 < 9.5 && (flag4 < 5.75 || flag4 > 6.5)) {
      vec4 t2p = impactTexel(id, 2);
      float seedP = t2p.x, fireLifeP = t2p.z;
      float realAgeP = uRealTime - tReal;
      vec3 lpP = dv * RE + vec3(seedP * 17.13, seedP * 31.71, seedP * 7.31);
      float pixP = pixL;
      if (flag4 < 5.75) {
        // ---- megaquake: the rupture tears along the fault, cities along it shaken to rubble and burning ----
        float brg = t4.z, L = t4.w;
        float strongR = L * 0.3 + 30.0;
        vec3 e1 = normalize(cross(abs(c.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), c));
        vec3 e2 = cross(c, e1);
        vec2 q = vec2(dot(dv, e1), dot(dv, e2)) * RE;                  // km east, north of the epicentre
        vec2 ax = vec2(sin(brg), cos(brg));
        float al = dot(q, ax), ac = dot(q, vec2(-ax.y, ax.x));
        float dl = length(vec2(al - clamp(al, -L * 0.5, L * 0.5), ac));  // distance to the rupture
        if (dl < strongR * 1.6 + 50.0 || realAgeP < 20.0) {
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
          // seismic waves rippling out over the first seconds
          if (realAgeP < 20.0) {
            float wr = realAgeP * (strongR * 4.0) / 6.0;
            float ww = max(pixP * 2.0, strongR * 0.04);
            emit += vec3(1.0, 0.78, 0.5) * (exp(-pow((dl - wr) / ww, 2.0)) + 0.5 * exp(-pow((dl - wr * 0.6) / ww, 2.0))) * (1.0 - smoothstep(3.0, 14.0, realAgeP)) * 0.5;
          }
        }
        // an offshore quake's tsunami is drawn by the generic code below; on land there's nothing more
        if (tsuK <= 0.0) continue;
      } else if (flag4 < 7.5) {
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
      } else if (flag4 < 8.5) {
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
      } else {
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
    }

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
`,sy=(n,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${n}/${t}/${e}.png`,ry=15,De=256;let hl=null,Nr=null;function oy(){if(!Nr)if(typeof OffscreenCanvas<"u")hl=new OffscreenCanvas(De,De),Nr=hl.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});else{const n=document.createElement("canvas");n.width=n.height=De,hl=n,Nr=n.getContext("2d",{willReadFrequently:!0})}return Nr}async function Hd(n,t,e){const i=await fetch(sy(n,t,e),{mode:"cors"});if(!i.ok)throw new Error(String(i.status));const a=await createImageBitmap(await i.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=oy();s.clearRect(0,0,De,De),s.drawImage(a,0,0,De,De),a.close();const r=s.getImageData(0,0,De,De).data,o=new Float32Array(De*De);for(let l=0,c=0;l<o.length;l++,c+=4)o[l]=r[c]*256+r[c+1]+r[c+2]/256-32768;return o}function ly(n){const t=new Uint16Array(n.length);for(let i=0;i<n.length;i++)t[i]=fa.toHalfFloat(n[i]);const e=new Pi(t,De,De,fs,gi);return e.minFilter=Ne,e.magFilter=Ne,e.generateMipmaps=!1,e.needsUpdate=!0,e}function cy(n,t=64){const e=new Float32Array(t*t),i=De/t;for(let a=0;a<t;a++)for(let s=0;s<t;s++)e[a*t+s]=n[Math.floor(a*i+i/2)*De+Math.floor(s*i+i/2)];return e}const ia=new Map;let Vd=Hd,Gd=ry;function uy(n,t){Vd=n,Gd=t,ia.clear()}function Wd(n,t,e){const i=Math.min(e,Gd),a=qa(n,t,i),s=Math.floor(a.x),r=Math.floor(a.y),o=`${i}/${s}/${r}`;let l=ia.get(o);return l||(l=Vd(i,s,r),ia.set(o,l),l.catch(()=>ia.delete(o)),ia.size>48&&ia.delete(ia.keys().next().value)),l.then(c=>({data:c,z:i,x:s,y:r}))}function Kd(n,t,e){const i=qa(t,e,n.z),a=Math.min(De-1,Math.max(0,Math.floor((i.x-n.x)*De))),s=Math.min(De-1,Math.max(0,Math.floor((i.y-n.y)*De)));return n.data[s*De+a]}const vh=6,Ga=64,hy=18,Ls=2,xh=10,yh=450,li=32;class Mh{constructor(t,e,i,a,s){this.z=t,this.x=e,this.y=i,this.parent=a;const{geometry:r,center:o,radius:l}=py(t,e,i);this.center=o,this.radius=l,this.sphere=r.boundingSphere.clone().translate(o),this.sphere.radius+=9,this.material=new le({vertexShader:Bd,fragmentShader:zd,uniforms:{...s,map:{value:null},uUvXform:{value:new jt(0,0,1,1)},...jd()}}),this.mesh=new Ce(r,this.material),this.mesh.position.copy(o),this.mesh.matrixAutoUpdate=!1,this.mesh.frustumCulled=!1,this.mesh.updateMatrix(),this.mesh.visible=!1}children=null;mesh;material;center;radius;sphere;texture=null;bitmap=null;thumb=null;state=0;missing=!1;lastUsed=0;aux={elev:{state:0,tex:null,small:null},night:{state:0,tex:null}};get key(){return`${this.z}/${this.x}/${this.y}`}dispose(){this.unloadTexture(),this.mesh.geometry.dispose(),this.material.dispose(),this.mesh.removeFromParent()}unloadAux(){for(const t of["elev","night"]){const e=this.aux[t];e.tex?.dispose(),e.tex=null,e.small=null,e.state===2&&(e.state=0)}}unloadTexture(){this.unloadAux(),this.texture?.dispose(),this.bitmap?.close(),this.texture=null,this.bitmap=null,this.thumb=null,this.state===2&&(this.state=0)}}const dy=(()=>{const n=new Pi(new Uint16Array([0]),1,1,fs,gi);return n.needsUpdate=!0,n})(),fy=(()=>{const n=new Pi(new Uint8Array([0,0,0,255]),1,1,ti);return n.needsUpdate=!0,n})();function jd(){return{elevMap:{value:dy},uElevXform:{value:new jt(0,0,1,1)},uHasElev:{value:0},nightMap:{value:fy},uNightXform:{value:new jt(0,0,1,1)},uHasNight:{value:0}}}function py(n,t,e){const i=n<=2?40:n<=5?24:n<=8?16:24,a=gh(e+.5,n),s=ul(t+.5,n),r=je(a,s),o=i+1,l=o*o+4*o,c=new Float32Array(l*3),u=new Float32Array(l*3),h=new Float32Array(l*2),d=new P;let f=0;const v=2*Math.PI*wt/2**n,g=Math.min(Math.max(v*.05,.8),60),m=(w,T,R,S,y,A)=>{je(T,R,A,d);const D=d.x/A,I=d.y/A,B=d.z/A;c[w*3]=d.x-r.x,c[w*3+1]=d.y-r.y,c[w*3+2]=d.z-r.z,u[w*3]=D,u[w*3+1]=I,u[w*3+2]=B,h[w*2]=S,h[w*2+1]=y,A===wt&&(f=Math.max(f,d.distanceTo(r)))},p=[];for(let w=0;w<o;w++)p.push(gh(e+w/i,n));for(let w=0;w<o;w++)for(let T=0;T<o;T++)m(w*o+T,p[w],ul(t+T/i,n),T/i,w/i,wt);const _=[[],[],[],[]];let M=o*o;for(let w=0;w<o;w++){const T=[[0,w,0],[i,w,1],[w,0,2],[w,i,3]];for(const[R,S,y]of T)m(M,p[R],ul(t+S/i,n),S/i,R/i,wt-g),_[y].push([R*o+S,M]),M++}const x=[];for(let w=0;w<i;w++)for(let T=0;T<i;T++){const R=w*o+T,S=R+1,y=R+o,A=y+1;x.push(R,y,S,S,y,A)}for(const w of _)for(let T=0;T<w.length-1;T++){const[R,S]=w[T],[y,A]=w[T+1];x.push(R,S,y,y,S,A,R,y,S,y,A,S)}const C=new ke;return C.setAttribute("position",new ie(c,3)),C.setAttribute("normal",new ie(u,3)),C.setAttribute("uv",new ie(h,2)),C.setIndex(x),C.computeBoundingSphere(),{geometry:C,center:r,radius:f}}function _h(n,t,e){const s=n?1:-1,r=je(s*90,0),o=[],l=[],c=[],u=[],h=new P;for(let g=0;g<=6;g++){const m=s*(ao+(90-ao)*g/6);for(let p=0;p<=96;p++){const _=-180+360*p/96;je(m,_,wt,h),o.push(h.x-r.x,h.y-r.y,h.z-r.z),l.push(h.x/wt,h.y/wt,h.z/wt),c.push(.5,.5)}}for(let g=0;g<6;g++)for(let m=0;m<96;m++){const p=g*97+m,_=p+1,M=p+96+1,x=M+1;u.push(p,M,_,_,M,x,p,_,M,_,x,M)}const d=new ke;d.setAttribute("position",new ie(new Float32Array(o),3)),d.setAttribute("normal",new ie(new Float32Array(l),3)),d.setAttribute("uv",new ie(new Float32Array(c),2)),d.setIndex(u);const f=new le({vertexShader:Bd,fragmentShader:zd,uniforms:{...t,map:{value:e},uUvXform:{value:new jt(0,0,1,1)},...jd()}}),v=new Ce(d,f);return v.position.copy(r),v}function dl(n,t,e){const i=new Pi(new Uint8Array([n,t,e,255]),1,1,ti);return i.colorSpace=Ie,i.magFilter=Ne,i.needsUpdate=!0,i}class my{constructor(t,e,i){if(this.shared=e,this.src=i,this.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.root=new Mh(0,0,0,null,e),this.group.add(this.root.mesh),this.group.add(_h(!0,e,dl(225,232,240))),this.group.add(_h(!1,e,dl(236,240,246))),typeof OffscreenCanvas<"u")this.thumbCanvas=new OffscreenCanvas(li,li),this.thumbCtx=this.thumbCanvas.getContext("2d",{willReadFrequently:!0});else{const a=document.createElement("canvas");a.width=a.height=li,this.thumbCanvas=a,this.thumbCtx=a.getContext("2d",{willReadFrequently:!0})}}group=new Hi;root;frame=0;drawn=[];prevDrawn=[];wanted=[];wantedAux=new Map;active=0;activeAux=0;loaded=new Set;frustum=new _o;projView=new he;camPos=new P;pixelScale=1;placeholder=dl(12,22,48);thumbCanvas;thumbCtx;anisotropy;splitPx=380;stats={drawn:0,loaded:0,active:0,maxZ:0};update(t,e){this.frame++,t.getWorldPosition(this.camPos),this.projView.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projView),this.pixelScale=e/(2*Math.tan(t.fov*Math.PI/360)),this.prevDrawn=this.drawn,this.drawn=[],this.wanted.length=0,this.visit(this.root);for(const a of this.prevDrawn)a.mesh.visible=!1;this.wantedAux.clear();for(const a of this.drawn)a.mesh.visible=!0,this.bindTexture(a),this.bindAux(a,"elev",this.src.elev.maxZ),this.bindAux(a,"night",this.src.night.maxZ);this.processQueue(),this.processAux(),this.frame%30===0&&this.evict(),this.frame%120===0&&this.prune(this.root);let i=0;for(const a of this.drawn)i=Math.max(i,a.z);this.stats={drawn:this.drawn.length,loaded:this.loaded.size,active:this.active,maxZ:i}}visible(t){const e=this.camPos,i=e.length();return t.center.dot(e)+t.sphere.radius*i<wt*wt*.999&&t.z>0?!1:this.frustum.intersectsSphere(t.sphere)}wantsSplit(t){if(t.z<Ls)return!0;if(t.z>=hy||t.missing)return!1;const e=Math.max(this.camPos.distanceTo(t.center)-t.radius,.01);return 2*t.radius/e*this.pixelScale>this.splitPx}visit(t){if(this.visible(t)){if(t.lastUsed=this.frame,this.wantsSplit(t)){if(!t.children){t.children=[];for(let e=0;e<2;e++)for(let i=0;i<2;i++){const a=new Mh(t.z+1,t.x*2+i,t.y*2+e,t,this.shared);t.children.push(a),this.group.add(a.mesh)}}t.z>=Ls&&t.z<=this.src.imagery.maxZ&&t.state===0&&this.request(t,t.z<=5?t.z-10:t.z*10+5);for(const e of t.children)this.visit(e);return}if(this.drawn.push(t),t.state===0&&t.z<=this.src.imagery.maxZ){const e=this.camPos.distanceTo(t.center);this.request(t,t.z+e/(t.radius*50))}}}request(t,e){this.wanted.push({tile:t,pri:e})}processQueue(){if(!(this.active>=xh||this.wanted.length===0)){this.wanted.sort((t,e)=>t.pri-e.pri);for(const{tile:t}of this.wanted){if(this.active>=xh)break;t.state===0&&this.load(t)}}}async load(t){t.state=1,this.active++;try{const e=await this.src.imagery.load(t.z,t.x,t.y);if(t.state!==1){e.close();return}this.thumbCtx.clearRect(0,0,li,li),this.thumbCtx.drawImage(e,0,0,li,li);const i=this.thumbCtx.getImageData(0,0,li,li).data;if(gy(i)){e.close(),t.state=3,t.missing=!0;return}const a=new Ke(e);a.colorSpace=Ie,a.flipY=!1,a.minFilter=mn,a.magFilter=Ne,a.anisotropy=this.anisotropy,a.generateMipmaps=!0,a.needsUpdate=!0,t.bitmap=e,t.texture=a,t.thumb=i,t.state=2,this.loaded.add(t)}catch{t.state=3,t.z>12&&(t.missing=!0)}finally{this.active--}}bindTexture(t){const e=t.material.uniforms;let i=t;for(;i&&!i.texture;)i=i.parent;if(!i){e.map.value=this.placeholder,e.uUvXform.value.set(0,0,1,1);return}if(e.map.value!==i.texture){const a=t.z-i.z,s=1/2**a;e.uUvXform.value.set((t.x-i.x*2**a)*s,(t.y-i.y*2**a)*s,s,s),e.map.value=i.texture}i.lastUsed=this.frame}bindAux(t,e,i){let a=t;for(;a.z>i&&a.parent;)a=a.parent;let s=a;for(;s.z>Math.min(7,i)&&s.parent;)s=s.parent;for(const[h,d]of[[s,-20],[a,0]]){if(h.z<Ls||h.aux[e].state!==0)continue;const f=`${e}:${h.key}`;if(!this.wantedAux.has(f)){const v=d+h.z+this.camPos.distanceTo(h.center)/(h.radius*50)+(e==="night"?.5:0);this.wantedAux.set(f,{tile:h,layer:e,pri:v})}}const r=t.material.uniforms;let o=a;for(;o&&!o.aux[e].tex;)o=o.parent;const l=e==="elev"?"elevMap":"nightMap",c=e==="elev"?"uElevXform":"uNightXform",u=e==="elev"?"uHasElev":"uHasNight";if(!o){r[u].value=0;return}if(o.lastUsed=this.frame,r[l].value!==o.aux[e].tex){const h=t.z-o.z,d=1/2**h;r[c].value.set((t.x-o.x*2**h)*d,(t.y-o.y*2**h)*d,d,d),r[l].value=o.aux[e].tex}r[u].value=1}processAux(){if(this.activeAux>=vh||this.wantedAux.size===0)return;const t=[...this.wantedAux.values()].sort((e,i)=>e.pri-i.pri);for(const e of t){if(this.activeAux>=vh)break;e.tile.aux[e.layer].state===0&&this.loadAux(e.tile,e.layer)}}async loadAux(t,e){const i=t.aux[e];i.state=1,this.activeAux++;try{if(e==="elev"){const a=await this.src.elev.load(t.z,t.x,t.y);if(i.state!==1)return;i.tex=ly(a),i.small=cy(a,Ga)}else{const a=await this.src.night.load(t.z,t.x,t.y);if(i.state!==1){a.close();return}const s=new Ke(a);s.colorSpace=Ie,s.flipY=!1,s.minFilter=mn,s.magFilter=Ne,s.generateMipmaps=!0,s.needsUpdate=!0,i.tex=s}i.state=2,this.loaded.add(t)}catch{i.state=3}finally{this.activeAux--}}sampleElevation(t,e){let i=null;const a=c=>{if(c.aux.elev.small&&(i=c),!c.children)return;const u=qa(t,e,c.z+1),h=c.children[(Math.floor(u.y)-c.y*2)*2+(Math.floor(u.x)-c.x*2)];h&&a(h)};if(a(this.root),!i)return null;const s=i,r=qa(t,e,s.z),o=Math.min(Ga-1,Math.max(0,Math.floor((r.x-s.x)*Ga))),l=Math.min(Ga-1,Math.max(0,Math.floor((r.y-s.y)*Ga)));return s.aux.elev.small[l*Ga+o]}evict(){if(this.loaded.size<=yh)return;const t=[...this.loaded].filter(i=>i.lastUsed<this.frame-2&&i.z>Ls);t.sort((i,a)=>i.lastUsed-a.lastUsed);let e=this.loaded.size-Math.floor(yh*.85);for(const i of t){if(e--<=0)break;i.unloadTexture(),this.loaded.delete(i)}}prune(t){if(!t.children)return;if(t.children.every(i=>i.lastUsed<this.frame-300&&!this.subtreeHasRecent(i))&&t.z>=Ls){for(const i of t.children)this.disposeSubtree(i);t.children=null;return}for(const i of t.children)this.prune(i)}subtreeHasRecent(t){return t.lastUsed>=this.frame-300?!0:t.children?t.children.some(e=>this.subtreeHasRecent(e)):!1}disposeSubtree(t){if(t.children)for(const e of t.children)this.disposeSubtree(e);t.state===1&&(t.state=3);for(const e of["elev","night"])t.aux[e].state===1&&(t.aux[e].state=3);this.loaded.delete(t),t.dispose()}sampleColor(t,e){let i=null;const a=u=>{if(u.thumb&&(i=u),!u.children)return;const h=qa(t,e,u.z+1),d=Math.floor(h.x)-u.x*2,f=Math.floor(h.y)-u.y*2,v=u.children[f*2+d];v&&a(v)};if(a(this.root),!i)return null;const s=i,r=qa(t,e,s.z),o=Math.min(li-1,Math.max(0,Math.floor((r.x-s.x)*li))),c=(Math.min(li-1,Math.max(0,Math.floor((r.y-s.y)*li)))*li+o)*4;return[s.thumb[c],s.thumb[c+1],s.thumb[c+2]]}}function gy(n){let t=0,e=0,i=0,a=0;const s=n.length/4;for(let h=0;h<n.length;h+=4){t+=n[h],e+=n[h+1],i+=n[h+2];const d=(n[h]+n[h+1]+n[h+2])/3;a+=d*d}const r=t/s,o=e/s,l=i/s,c=(r+o+l)/3;return Math.sqrt(Math.max(0,a/s-c*c))<10&&Math.abs(r-o)<6&&Math.abs(o-l)<6&&c>170&&c<236}const Ht=1024,Le=512,Sc=3,fl=1<<Sc,Bi=256;async function vy(n){const t=fl*Bi,e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d",{willReadFrequently:!0}),a=new Float32Array(t*t).fill(1),s=[];for(let h=0;h<fl;h++)for(let d=0;d<fl;d++)s.push(n.imagery.load(Sc,d,h).then(f=>{i.drawImage(f,d*Bi,h*Bi,Bi,Bi)}).catch(()=>{})),s.push(n.elev.load(Sc,d,h).then(f=>{const v=Math.round(Math.sqrt(f.length));for(let g=0;g<Bi;g++)for(let m=0;m<Bi;m++)a[(h*Bi+g)*t+d*Bi+m]=f[Math.floor(g*v/Bi)*v+Math.floor(m*v/Bi)]}).catch(()=>{}));await Promise.all(s);const r=i.getImageData(0,0,t,t).data,o=new Float32Array(Ht*Le*3),l=new Float32Array(Ht*Le),c=new Float32Array(Ht*Le*3),u=new Float32Array(Ht*Le);for(let h=0;h<Le;h++){const d=-90+(h+.5)*180/Le,f=Math.max(-85,Math.min(85,d))*(Math.PI/180),v=(1-Math.log(Math.tan(f)+1/Math.cos(f))/Math.PI)/2*t,g=Math.min(t-1,Math.max(0,Math.floor(v)));for(let m=0;m<Ht;m++){const p=Math.min(t-1,Math.floor((m+.5)/Ht*t)),_=g*t+p,M=r[_*4],x=r[_*4+1],C=r[_*4+2];if(!(C>=M+10&&x>=M&&.3*M+.59*x+.11*C<120)||Math.abs(d)>=80)continue;const T=a[_],R=h*Ht+m,[S,y]=T<-2500?[c,u]:T<-15&&T>-250?[o,l]:[null,null];!S||!y||(S[R*3]=M,S[R*3+1]=x,S[R*3+2]=C,y[R]=1)}}return bh(o,l),bh(c,u),{shallow:Sh(o),deep:Sh(c)}}function bh(n,t){const e=new Int32Array(Ht*Le).fill(-1),i=new Float32Array(Ht*Le).fill(1/0);for(let o=0;o<Ht*Le;o++)t[o]>0&&(e[o]=o,i[o]=0);const a=(o,l,c)=>{if(c<0||c>=Le)return;const u=c*Ht+(l+Ht)%Ht,h=e[u];if(h<0)return;let d=Math.abs(h%Ht-o%Ht);d=Math.min(d,Ht-d);const f=Math.floor(h/Ht)-Math.floor(o/Ht),v=d*d+f*f;v<i[o]&&(i[o]=v,e[o]=h)};for(let o=0;o<2;o++){for(let l=0;l<Le;l++)for(let c=0;c<Ht;c++){const u=l*Ht+c;a(u,c-1,l),a(u,c-1,l-1),a(u,c,l-1),a(u,c+1,l-1)}for(let l=Le-1;l>=0;l--)for(let c=Ht-1;c>=0;c--){const u=l*Ht+c;a(u,c+1,l),a(u,c+1,l+1),a(u,c,l+1),a(u,c-1,l+1)}}for(let o=0;o<Ht*Le;o++){const l=e[o];l>=0&&l!==o&&(n[o*3]=n[l*3],n[o*3+1]=n[l*3+1],n[o*3+2]=n[l*3+2])}const s=8,r=new Float32Array(Ht*Le*3);for(let o=0;o<2;o++){for(let l=0;l<Le;l++)for(let c=0;c<3;c++){let u=0;for(let h=-s;h<=s;h++)u+=n[(l*Ht+(h+Ht)%Ht)*3+c];for(let h=0;h<Ht;h++)r[(l*Ht+h)*3+c]=u/(2*s+1),u+=n[(l*Ht+(h+s+1)%Ht)*3+c]-n[(l*Ht+(h-s+Ht)%Ht)*3+c]}for(let l=0;l<Ht;l++)for(let c=0;c<3;c++)for(let u=0;u<Le;u++){let h=0,d=0;for(let f=Math.max(0,u-s);f<=Math.min(Le-1,u+s);f++)h+=r[(f*Ht+l)*3+c],d++;n[(u*Ht+l)*3+c]=h/d}}}function Sh(n){const t=new Uint8Array(Ht*Le*4);for(let i=0;i<Ht*Le;i++)t[i*4]=n[i*3],t[i*4+1]=n[i*3+1],t[i*4+2]=n[i*3+2],t[i*4+3]=255;const e=new Pi(t,Ht,Le,ti,Di);return e.colorSpace=Ie,e.magFilter=e.minFilter=Ne,e.wrapS=Hn,e.needsUpdate=!0,e}const xy=(n,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${n}/${e}/${t}`,yy=(n,t,e)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/${n}/${e}/${t}.png`;async function wh(n){const t=await fetch(n,{mode:"cors"});if(!t.ok)throw new Error(String(t.status));return createImageBitmap(await t.blob())}function My(){return{imagery:{maxZ:18,load:(n,t,e)=>wh(xy(n,t,e))},elev:{maxZ:15,load:Hd},night:{maxZ:8,load:(n,t,e)=>wh(yy(n,t,e))},attribution:"Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community · Terrain: AWS Terrain Tiles · Night lights: NASA Black Marble · Population: CIESIN GPWv4 (CC BY 2.0)",credit:"© Esri, Maxar, Earthstar Geographics · AWS · NASA · CIESIN",offline:!1}}const _y=.25,by=9e4;class Sy{constructor(t,e){this.camera=t,this.el=e,e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerup",this.onUp),e.addEventListener("pointercancel",this.onUp),e.addEventListener("pointerleave",()=>this.onHover(null,null)),e.addEventListener("wheel",this.onWheel,{passive:!1}),e.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("keydown",this.onKey)}lat=20;lon=0;range=22e3;heading=0;pitch=0;onTap=()=>{};terrainAt=()=>0;tElev=0;onHover=()=>{};pointers=new Map;anchor=null;vel={lat:0,lon:0};lastMoveT=0;pinch=null;fly=null;shake=new P;get altitude(){return this.camera.position.length()-wt}setShake(t){Number.isFinite(t.x+t.y+t.z)&&this.shake.copy(t)}flyTo(t,e,i,a=2.5){const s={lat:this.lat,lon:this.lon,range:this.range,heading:this.heading,pitch:this.pitch};let r=e;for(;r-this.lon>180;)r-=360;for(;r-this.lon<-180;)r+=360;this.fly={from:s,to:{lat:t,lon:r,range:i,heading:0,pitch:i<300?.6:0},t:0,dur:a},this.vel.lat=this.vel.lon=0}update(t){if(this.fly){const e=this.fly;e.t+=t/e.dur;const i=Math.min(1,e.t),a=i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;this.lat=e.from.lat+(e.to.lat-e.from.lat)*a,this.lon=e.from.lon+(e.to.lon-e.from.lon)*a;const s=Math.max(e.from.range,e.to.range,Math.min(18e3,wy(e.from,e.to)*wt*1.2)),r=Math.log(e.from.range)*(1-a)+Math.log(e.to.range)*a,o=Math.sin(Math.PI*a)*Math.max(0,Math.log(s)-Math.max(Math.log(e.from.range),Math.log(e.to.range)));this.range=Math.exp(r+o),this.heading=e.from.heading+(e.to.heading-e.from.heading)*a,this.pitch=e.from.pitch+(e.to.pitch-e.from.pitch)*a,i>=1&&(this.fly=null)}else if(this.pointers.size===0){this.lat+=this.vel.lat*t,this.lon+=this.vel.lon*t;const e=Math.exp(-t*4);this.vel.lat*=e,this.vel.lon*=e}this.clamp(),this.apply()}good={lat:0,lon:0,range:2e4,pitch:0,heading:0};clamp(){[this.lat,this.lon,this.range,this.pitch,this.heading].every(Number.isFinite)||(Object.assign(this,this.good),this.fly=null,this.vel.lat=this.vel.lon=0),this.lat=Math.max(-89.5,Math.min(89.5,this.lat)),this.lon=((this.lon+180)%360+360)%360-180,this.range=Math.max(_y,Math.min(by,this.range));const t=this.maxPitch();this.pitch=Math.max(0,Math.min(t,this.pitch)),this.good={lat:this.lat,lon:this.lon,range:this.range,pitch:this.pitch,heading:this.heading}}maxPitch(){return 78*(1-Math.min(1,Math.max(0,(Math.log10(this.range)-2.5)/1.3)))*ki}apply(){const{up:t,east:e,north:i}=iy(this.lat,this.lon),a=this.terrainAt(this.lat,this.lon);Number.isFinite(a)&&(this.tElev+=(a-this.tElev)*.15),Number.isFinite(this.tElev)||(this.tElev=0);const s=je(this.lat,this.lon,wt+this.tElev),r=i.clone().multiplyScalar(Math.cos(this.heading)).addScaledVector(e,Math.sin(this.heading)),o=t.clone().multiplyScalar(Math.cos(this.pitch)).addScaledVector(r,-Math.sin(this.pitch)),l=s.clone().addScaledVector(o,this.range),c=Ti(l),u=wt+this.terrainAt(c.lat,c.lon)+.05;l.length()<u&&l.setLength(u),l.add(this.shake),this.camera.position.copy(l),this.camera.up.copy(r.multiplyScalar(Math.cos(this.pitch)).addScaledVector(t,Math.sin(this.pitch))),this.camera.lookAt(s);const h=Math.max(.01,l.length()-u+.05);this.camera.near=Math.max(.002,h*.05),this.camera.far=4e6,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}pick(t,e){const i=this.el.getBoundingClientRect(),a=new At((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),s=this.camera.position.clone(),o=new P(a.x,a.y,.5).unproject(this.camera).sub(s).normalize(),l=ay(s,o,wt+this.tElev);return l===null?null:s.addScaledVector(o,l)}onDown=t=>{if(this.el.setPointerCapture(t.pointerId),this.fly=null,this.pointers.set(t.pointerId,{id:t.pointerId,x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,t0:performance.now(),button:t.button}),this.vel.lat=this.vel.lon=0,this.pointers.size===1&&t.button===0&&!t.ctrlKey&&!t.shiftKey){const e=this.pick(t.clientX,t.clientY);this.anchor=e?Ti(e):null}else this.anchor=null;this.pointers.size===2&&(this.pinch=this.pinchState())};onMove=t=>{const e=this.pointers.get(t.pointerId);if(!e){t.pointerType==="mouse"&&this.onHover(t.clientX,t.clientY);return}const i=t.clientX-e.x,a=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,this.pointers.size===2){const r=this.pinchState();if(this.pinch&&r){const o=this.midpoint();this.zoomAt(o.x,o.y,this.pinch.dist/r.dist);let l=r.angle-this.pinch.angle;l>Math.PI&&(l-=2*Math.PI),l<-Math.PI&&(l+=2*Math.PI),this.heading-=l,this.pitch+=(r.midY-this.pinch.midY)/this.el.clientHeight*2}this.pinch=r;return}if(e.button===2||e.button===1||t.ctrlKey||t.shiftKey){this.heading-=i/this.el.clientWidth*Math.PI*1.5,this.pitch+=a/this.el.clientHeight*2;return}this.pan(t.clientX,t.clientY,i,a)};pan(t,e,i,a){const s=performance.now(),r=this.lat,o=this.lon;if(this.anchor)for(let u=0;u<2;u++){this.apply();const h=this.pick(t,e);if(!h){this.anchor=null;break}const d=Ti(h);let f=this.anchor.lon-d.lon;f>180&&(f-=360),f<-180&&(f+=360),this.lat+=this.anchor.lat-d.lat,this.lon+=f,this.clamp()}if(!this.anchor){const u=2*this.range*Math.tan(this.camera.fov*ki/2)/this.el.clientHeight,h=Math.cos(this.heading),d=Math.sin(this.heading),f=(a*h+i*d)*u,v=(-i*h+a*d)*u;this.lat+=f/wt/ki,this.lon+=v/(wt*Math.max(.05,Math.cos(this.lat*ki)))/ki}const l=Math.max(1,s-this.lastMoveT)/1e3;this.lastMoveT=s;let c=this.lon-o;c>180&&(c-=360),c<-180&&(c+=360),this.vel.lat=.6*this.vel.lat+.4*((this.lat-r)/l),this.vel.lon=.6*this.vel.lon+.4*(c/l)}onUp=t=>{const e=this.pointers.get(t.pointerId);if(!e)return;this.pointers.delete(t.pointerId);const i=Math.hypot(t.clientX-e.startX,t.clientY-e.startY),a=performance.now()-e.t0;if(this.pointers.size===0&&i<8&&a<450&&e.button===0&&!this.pinch&&(this.vel.lat=this.vel.lon=0,this.onTap(t.clientX,t.clientY)),performance.now()-this.lastMoveT>80&&(this.vel.lat=this.vel.lon=0),this.pointers.size<2&&(this.pinch=null),this.pointers.size===0)this.anchor=null;else{const s=[...this.pointers.values()][0],r=this.pick(s.x,s.y);this.anchor=r?Ti(r):null}};onWheel=t=>{t.preventDefault(),this.fly=null;const e=t.deltaMode===1?t.deltaY*33:t.deltaY;this.zoomAt(t.clientX,t.clientY,Math.exp(e*.0015))};onKey=t=>{if(t.target?.tagName==="INPUT")return;const e=.12;switch(t.key){case"q":this.heading+=e;break;case"e":this.heading-=e;break;case"r":this.pitch+=e;break;case"f":this.pitch-=e;break;case"n":this.heading=0,this.pitch=0;break;case"+":case"=":this.range*=.7;break;case"-":this.range/=.7;break}};zoomAt(t,e,i){const a=this.pick(t,e);if(this.range*=i,this.clamp(),!a)return;this.apply();const s=this.pick(t,e);if(!s)return;const r=Ti(a),o=Ti(s);let l=r.lon-o.lon;l>180&&(l-=360),l<-180&&(l+=360),this.lat+=r.lat-o.lat,this.lon+=l,this.clamp()}midpoint(){const[t,e]=[...this.pointers.values()];return{x:(t.x+e.x)/2,y:(t.y+e.y)/2}}pinchState(){if(this.pointers.size!==2)return null;const[t,e]=[...this.pointers.values()];return{dist:Math.max(1,Math.hypot(t.x-e.x,t.y-e.y)),angle:Math.atan2(e.y-t.y,e.x-t.x),midY:(t.y+e.y)/2}}}function wy(n,t){const e=je(n.lat,n.lon,1),i=je(t.lat,t.lon,1);return Math.acos(Math.max(-1,Math.min(1,e.dot(i))))}const Ey="drchaos",Qa="kv",so=["drchaos.impacts.v2","drchaos.pop.v1","drchaos.flood.v1","drchaos.plague.v1","drchaos.dust.v1","drchaos.clock.v1"],qd="dr-chaos-world",Ji=new Map,pa=new Set;let ma=null,er=0;const Eh=n=>new Promise((t,e)=>{n.onsuccess=()=>t(n.result),n.onerror=()=>e(n.error)});function Ty(){return new Promise((n,t)=>{const e=indexedDB.open(Ey,1);e.onupgradeneeded=()=>e.result.createObjectStore(Qa),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("blocked"))})}async function Ay(){try{ma=await Promise.race([Ty(),new Promise((i,a)=>setTimeout(()=>a(new Error("timeout")),3e3))]);const n=ma.transaction(Qa,"readonly"),t=await Eh(n.objectStore(Qa).getAllKeys()),e=await Eh(n.objectStore(Qa).getAll());t.forEach((i,a)=>Ji.set(String(i),String(e[a])));for(const i of so){let a=null;try{a=localStorage.getItem(i)}catch{}if(a!==null){Ji.has(i)||(Ji.set(i,a),pa.add(i));try{localStorage.removeItem(i)}catch{}}}pa.size&&await ys()}catch{ma=null;for(const n of so)try{const t=localStorage.getItem(n);t!==null&&Ji.set(n,t)}catch{}}}function sa(n){return Ji.get(n)??null}function Un(n,t){if(Ji.get(n)!==t){if(Ji.set(n,t),!ma){try{localStorage.setItem(n,t)}catch{}return}pa.add(n),er||(er=window.setTimeout(()=>{ys()},400))}}function Xd(n){if(Ji.delete(n),!ma){try{localStorage.removeItem(n)}catch{}return}pa.add(n),er||(er=window.setTimeout(()=>{ys()},400))}async function ys(){if(er=0,!ma||!pa.size)return;const n=ma.transaction(Qa,"readwrite"),t=n.objectStore(Qa);for(const e of pa){const i=Ji.get(e);i===void 0?t.delete(e):t.put(i,e)}pa.clear(),await new Promise(e=>{n.oncomplete=()=>e(),n.onerror=()=>e(),n.onabort=()=>e()})}function ky(){const n={};for(const t of so){const e=Ji.get(t);e!==void 0&&(n[t]=e)}return JSON.stringify({format:qd,version:1,savedAt:new Date().toISOString(),data:n})}async function Ry(n){const t=JSON.parse(n);if(t?.format!==qd||!t.data||typeof t.data!="object")throw new Error("not a world file");const e=t.data["drchaos.impacts.v2"];if(typeof e!="string"||!Array.isArray(JSON.parse(e)))throw new Error("no impacts");for(const i of so){const a=t.data[i];typeof a=="string"?Un(i,a):Xd(i)}await ys()}const wc=32,Cy=In*wc,pl="drchaos.impacts.v2";class ro{impacts=[];version=0;texture;data;nextId=1;v=new P;cellData=new Float32Array(Xi*Ln*2);listData=new Float32Array(la*Math.ceil(Xi*Ln*Xa/la)*2);cellTex=new Pi(this.cellData,Xi,Ln,$s,Ci);listTex=new Pi(this.listData,la,Math.ceil(Xi*Ln*Xa/la),$s,Ci);constructor(){this.data=new Float32Array(In*Xr*wc*4),this.texture=new Pi(this.data,In*Xr,wc,ti,Ci),this.texture.minFilter=this.texture.magFilter=ri,this.texture.needsUpdate=!0;for(const t of[this.cellTex,this.listTex])t.minFilter=t.magFilter=ri,t.needsUpdate=!0}touch(){this.save()}add(t){this.impacts.length>=Cy&&this.impacts.shift();const e={...t,id:this.nextId++};return this.impacts.push(e),this.rebuild(),e}truncate(t){this.impacts=this.impacts.slice(0,t),this.rebuild(),this.save()}clear(){this.impacts=[],this.rebuild(),Xd(pl)}refresh(){this.rebuild()}rebuild(){this.data.fill(0),this.impacts.forEach((t,e)=>this.write(e,t)),this.texture.needsUpdate=!0,this.buildGrid(),this.version++}write(t,e){const i=Math.floor(t/In),a=t%In,s=(i*In+a)*Xr*4,r=this.data;r.set([e.dir[0],e.dir[1],e.dir[2],e.craterR],s);const o=e.kind!=="quake";r.set([e.blastR,o?e.thermalR:0,o?e.lightR:0,e.t0],s+4);const l=e.kind==="boil"?2:e.kind==="quake"?5+(e.water?.5:0):e.kind==="volcano"?6:e.kind==="emp"?7:e.kind==="flare"?8:e.kind==="goo"?9:(e.kind==="ice"?3:0)+(e.water?1:0);r.set([e.seed,l,e.fireLife,e.burstAltKm],s+8),r.set([e.tReal0,e.tsuK,e.tsuCap,e.tsuReach],s+12);const c=e.kind==="quake"||e.kind==="volcano";r.set([e.iceR??0,e.iceLife??0,c?e.bearing??0:e.power??0,c?e.lengthKm??0:e.power??0],s+16)}static reach(t){return t.kind==="boil"?t.lightR+1:t.kind==="flare"||t.kind==="goo"?Math.PI*wt+1:t.kind==="emp"?t.lightR*1.2+1:t.kind==="quake"?Math.max(t.lightR,(t.lengthKm??0)*.6,t.tsuReach)+50:t.kind==="volcano"?Math.max(Math.max(t.lightR,t.thermalR)*1.6+1,(t.lengthKm??0)*1.1,t.craterR*9.5):Math.max(Math.max(t.lightR,t.thermalR)*1.6+1,t.tsuReach,(t.iceR??0)*1.5,t.craterR*9.5)}buildGrid(){const t=this.cellData,e=this.listData,i=360/Xi,a=Array.from({length:Xi*Ln},()=>[]),s=i*.75*111.2,r=this.v;this.impacts.forEach((c,u)=>{const h=ro.reach(c)+s,d=h/111.2,f=h>=Math.PI*wt?-2:Math.cos(h/wt),v=c.lat,g=Math.max(0,Math.floor((90-v-d)/i)),m=Math.min(Ln-1,Math.floor((90-v+d)/i));for(let p=g;p<=m;p++){const _=90-(p+.5)*i;for(let M=0;M<Xi;M++){const x=-180+(M+.5)*i,C=_*Math.PI/180,w=x*Math.PI/180;r.set(Math.cos(C)*Math.cos(w),Math.sin(C),-Math.cos(C)*Math.sin(w)),r.x*c.dir[0]+r.y*c.dir[1]+r.z*c.dir[2]>f&&a[p*Xi+M].push(u)}}});const o=c=>this.impacts[c].blastR+this.impacts[c].craterR*4+c*.001;let l=0;for(let c=0;c<a.length;c++){const u=a[c];u.length>Xa&&(u.sort((h,d)=>o(d)-o(h)),u.length=Xa),t[c*2]=l,t[c*2+1]=u.length;for(const h of u)e[l*2]=h,e[l*2+1]=ro.reach(this.impacts[h]),l++}this.cellTex.needsUpdate=!0,this.listTex.needsUpdate=!0}save(){try{Un(pl,JSON.stringify(this.impacts))}catch{}}load(){try{const t=sa(pl);if(!t)return!1;const e=JSON.parse(t);return this.impacts=e.map(i=>({...i,t0:-1e6,tReal0:-1e6})),this.nextId=e.reduce((i,a)=>Math.max(i,a.id),0)+1,this.rebuild(),this.impacts.length>0}catch{return!1}}}const Py={JP:{en:"Japan",fi:"Japani"},IN:{en:"India",fi:"Intia"},CN:{en:"China",fi:"Kiina"},BD:{en:"Bangladesh",fi:"Bangladesh"},BR:{en:"Brazil",fi:"Brasilia"},EG:{en:"Egypt",fi:"Egypti"},MX:{en:"Mexico",fi:"Meksiko"},US:{en:"the United States",fi:"Yhdysvallat"},PK:{en:"Pakistan",fi:"Pakistan"},CD:{en:"DR Congo",fi:"Kongon demokraattinen tasavalta"},NG:{en:"Nigeria",fi:"Nigeria"},TR:{en:"Turkey",fi:"Turkki"},AR:{en:"Argentina",fi:"Argentiina"},PH:{en:"the Philippines",fi:"Filippiinit"},RU:{en:"Russia",fi:"Venäjä"},CO:{en:"Colombia",fi:"Kolumbia"},FR:{en:"France",fi:"Ranska"},ID:{en:"Indonesia",fi:"Indonesia"},PE:{en:"Peru",fi:"Peru"},TH:{en:"Thailand",fi:"Thaimaa"},KR:{en:"South Korea",fi:"Etelä-Korea"},GB:{en:"the United Kingdom",fi:"Britannia"},IR:{en:"Iran",fi:"Iran"},VN:{en:"Vietnam",fi:"Vietnam"},AO:{en:"Angola",fi:"Angola"},MY:{en:"Malaysia",fi:"Malesia"},HK:{en:"Hong Kong",fi:"Hongkong"},SA:{en:"Saudi Arabia",fi:"Saudi-Arabia"},IQ:{en:"Iraq",fi:"Irak"},TZ:{en:"Tanzania",fi:"Tansania"},TW:{en:"Taiwan",fi:"Taiwan"},CL:{en:"Chile",fi:"Chile"},ES:{en:"Spain",fi:"Espanja"},CA:{en:"Canada",fi:"Kanada"},SD:{en:"Sudan",fi:"Sudan"},ZA:{en:"South Africa",fi:"Etelä-Afrikka"},SG:{en:"Singapore",fi:"Singapore"},MM:{en:"Myanmar",fi:"Myanmar"},CI:{en:"Ivory Coast",fi:"Norsunluurannikko"},AU:{en:"Australia",fi:"Australia"},ET:{en:"Ethiopia",fi:"Etiopia"},KE:{en:"Kenya",fi:"Kenia"},AF:{en:"Afghanistan",fi:"Afganistan"},IT:{en:"Italy",fi:"Italia"},IL:{en:"Israel",fi:"Israel"},MA:{en:"Morocco",fi:"Marokko"},UG:{en:"Uganda",fi:"Uganda"},DE:{en:"Germany",fi:"Saksa"},MG:{en:"Madagascar",fi:"Madagaskar"},AE:{en:"the UAE",fi:"Arabiemiirikunnat"},SN:{en:"Senegal",fi:"Senegal"},GR:{en:"Greece",fi:"Kreikka"},KP:{en:"North Korea",fi:"Pohjois-Korea"},KW:{en:"Kuwait",fi:"Kuwait"},UA:{en:"Ukraine",fi:"Ukraina"},PT:{en:"Portugal",fi:"Portugali"},ZM:{en:"Zambia",fi:"Sambia"},DZ:{en:"Algeria",fi:"Algeria"},VE:{en:"Venezuela",fi:"Venezuela"},GH:{en:"Ghana",fi:"Ghana"},UZ:{en:"Uzbekistan",fi:"Uzbekistan"},NL:{en:"the Netherlands",fi:"Alankomaat"},QA:{en:"Qatar",fi:"Qatar"},LK:{en:"Sri Lanka",fi:"Sri Lanka"},CU:{en:"Cuba",fi:"Kuuba"},BE:{en:"Belgium",fi:"Belgia"},KZ:{en:"Kazakhstan",fi:"Kazakstan"},ZW:{en:"Zimbabwe",fi:"Zimbabwe"},AT:{en:"Austria",fi:"Itävalta"},BY:{en:"Belarus",fi:"Valko-Venäjä"},EC:{en:"Ecuador",fi:"Ecuador"},PL:{en:"Poland",fi:"Puola"},HU:{en:"Hungary",fi:"Unkari"},RO:{en:"Romania",fi:"Romania"},UY:{en:"Uruguay",fi:"Uruguay"},SE:{en:"Sweden",fi:"Ruotsi"},NZ:{en:"New Zealand",fi:"Uusi-Seelanti"},MN:{en:"Mongolia",fi:"Mongolia"},NP:{en:"Nepal",fi:"Nepal"},DK:{en:"Denmark",fi:"Tanska"},FI:{en:"Finland",fi:"Suomi"},IE:{en:"Ireland",fi:"Irlanti"},NO:{en:"Norway",fi:"Norja"},IS:{en:"Iceland",fi:"Islanti"},CH:{en:"Switzerland",fi:"Sveitsi"},CZ:{en:"Czechia",fi:"Tšekki"},EE:{en:"Estonia",fi:"Viro"},LV:{en:"Latvia",fi:"Latvia"},LT:{en:"Lithuania",fi:"Liettua"},GT:{en:"Guatemala",fi:"Guatemala"},DO:{en:"the Dominican Republic",fi:"Dominikaaninen tasavalta"},HT:{en:"Haiti",fi:"Haiti"},PR:{en:"Puerto Rico",fi:"Puerto Rico"},PA:{en:"Panama",fi:"Panama"},CR:{en:"Costa Rica",fi:"Costa Rica"},BO:{en:"Bolivia",fi:"Bolivia"},PY:{en:"Paraguay",fi:"Paraguay"},RS:{en:"Serbia",fi:"Serbia"},BG:{en:"Bulgaria",fi:"Bulgaria"},HR:{en:"Croatia",fi:"Kroatia"},SK:{en:"Slovakia",fi:"Slovakia"},SY:{en:"Syria",fi:"Syyria"},LB:{en:"Lebanon",fi:"Libanon"},JO:{en:"Jordan",fi:"Jordania"},YE:{en:"Yemen",fi:"Jemen"},OM:{en:"Oman",fi:"Oman"},AZ:{en:"Azerbaijan",fi:"Azerbaidžan"},GE:{en:"Georgia",fi:"Georgia"},AM:{en:"Armenia",fi:"Armenia"},KG:{en:"Kyrgyzstan",fi:"Kirgisia"},TJ:{en:"Tajikistan",fi:"Tadžikistan"},TM:{en:"Turkmenistan",fi:"Turkmenistan"},KH:{en:"Cambodia",fi:"Kambodža"},LA:{en:"Laos",fi:"Laos"},CM:{en:"Cameroon",fi:"Kamerun"},ML:{en:"Mali",fi:"Mali"},BF:{en:"Burkina Faso",fi:"Burkina Faso"},NE:{en:"Niger",fi:"Niger"},GN:{en:"Guinea",fi:"Guinea"},SO:{en:"Somalia",fi:"Somalia"},RW:{en:"Rwanda",fi:"Ruanda"},MZ:{en:"Mozambique",fi:"Mosambik"},TN:{en:"Tunisia",fi:"Tunisia"},LY:{en:"Libya",fi:"Libya"},PG:{en:"Papua New Guinea",fi:"Papua-Uusi-Guinea"}},Ly=[["Tokyo","Tokio",35.69,139.69,37.4,"JP"],["Delhi","",28.61,77.21,32.9,"IN"],["Shanghai","",31.23,121.47,29.2,"CN"],["Dhaka","",23.81,90.41,23.2,"BD"],["São Paulo","",-23.55,-46.63,22.6,"BR"],["Cairo","Kairo",30.04,31.24,22.2,"EG"],["Mexico City","",19.43,-99.13,22.3,"MX"],["Beijing","Peking",39.9,116.4,21.8,"CN"],["Mumbai","",19.08,72.88,21.3,"IN"],["Osaka","",34.69,135.5,19,"JP"],["New York","",40.71,-74.01,18.9,"US"],["Chongqing","",29.56,106.55,17.3,"CN"],["Karachi","",24.86,67.01,17.2,"PK"],["Kinshasa","",-4.44,15.27,16.3,"CD"],["Lagos","",6.52,3.38,15.9,"NG"],["Istanbul","",41.01,28.98,15.8,"TR"],["Buenos Aires","",-34.6,-58.38,15.5,"AR"],["Kolkata","Kalkutta",22.57,88.36,15.3,"IN"],["Manila","",14.6,120.98,14.7,"PH"],["Guangzhou","",23.13,113.26,14.3,"CN"],["Tianjin","",39.34,117.36,14,"CN"],["Lahore","",31.55,74.34,13.9,"PK"],["Rio de Janeiro","",-22.91,-43.17,13.7,"BR"],["Bangalore","",12.97,77.59,13.6,"IN"],["Shenzhen","",22.54,114.06,13.1,"CN"],["Moscow","Moskova",55.76,37.62,12.7,"RU"],["Los Angeles","",34.05,-118.24,12.5,"US"],["Chennai","",13.08,80.27,11.8,"IN"],["Bogotá","",4.71,-74.07,11.5,"CO"],["Paris","Pariisi",48.86,2.35,11.2,"FR"],["Jakarta","",-6.21,106.85,11.2,"ID"],["Lima","",-12.05,-77.04,11.2,"PE"],["Bangkok","",13.76,100.5,11.1,"TH"],["Hyderabad","",17.39,78.49,10.9,"IN"],["Seoul","Soul",37.57,126.98,10,"KR"],["London","Lontoo",51.51,-.13,9.6,"GB"],["Nagoya","",35.18,136.91,9.5,"JP"],["Chengdu","",30.57,104.07,9.5,"CN"],["Tehran","Teheran",35.69,51.39,9.5,"IR"],["Nanjing","",32.06,118.8,9.4,"CN"],["Ho Chi Minh City","Ho Chi Minhin kaupunki",10.82,106.63,9.3,"VN"],["Luanda","",-8.84,13.23,9,"AO"],["Chicago","",41.88,-87.63,8.9,"US"],["Wuhan","",30.59,114.31,8.6,"CN"],["Xi'an","",34.34,108.94,8.6,"CN"],["Ahmedabad","",23.02,72.57,8.6,"IN"],["Kuala Lumpur","",3.14,101.69,8.6,"MY"],["Hangzhou","",30.27,120.16,8.2,"CN"],["Surat","",21.17,72.83,7.8,"IN"],["Hong Kong","Hongkong",22.32,114.17,7.6,"HK"],["Riyadh","Riad",24.71,46.68,7.5,"SA"],["Baghdad","Bagdad",33.31,44.36,7.5,"IQ"],["Dar es Salaam","",-6.79,39.21,7.4,"TZ"],["Suzhou","",31.3,120.59,7.4,"CN"],["Pune","",18.52,73.86,7.2,"IN"],["Taipei","",25.03,121.57,7,"TW"],["Santiago","",-33.45,-70.67,6.9,"CL"],["Madrid","",40.42,-3.7,6.7,"ES"],["Houston","",29.76,-95.37,6.7,"US"],["Harbin","",45.8,126.53,6.6,"CN"],["Dallas","",32.78,-96.8,6.6,"US"],["Toronto","",43.65,-79.38,6.3,"CA"],["Miami","",25.76,-80.19,6.2,"US"],["Belo Horizonte","",-19.92,-43.94,6.2,"BR"],["Khartoum","Khartum",15.5,32.56,6.2,"SD"],["Qingdao","",36.07,120.38,6.2,"CN"],["Philadelphia","",39.95,-75.17,6.1,"US"],["Johannesburg","",-26.2,28.05,6.1,"ZA"],["Atlanta","",33.75,-84.39,6,"US"],["Singapore","",1.35,103.82,5.9,"SG"],["Barcelona","",41.39,2.17,5.6,"ES"],["Dalian","",38.91,121.6,5.6,"CN"],["Fukuoka","",33.59,130.4,5.5,"JP"],["Saint Petersburg","Pietari",59.93,30.36,5.5,"RU"],["Yangon","",16.84,96.17,5.5,"MM"],["Alexandria","Aleksandria",31.2,29.92,5.5,"EG"],["Abidjan","",5.36,-4.01,5.5,"CI"],["Washington","",38.91,-77.04,5.4,"US"],["Jinan","",36.65,117.12,5.3,"CN"],["Guadalajara","",20.66,-103.35,5.3,"MX"],["Ankara","",39.93,32.86,5.3,"TR"],["Chittagong","",22.36,91.78,5.3,"BD"],["Sydney","",-33.87,151.21,5.3,"AU"],["Addis Ababa","Addis Abeba",9.03,38.74,5.2,"ET"],["Melbourne","",-37.81,144.96,5.1,"AU"],["Monterrey","",25.69,-100.32,5.1,"MX"],["Nairobi","",-1.29,36.82,5.1,"KE"],["Hanoi","",21.03,105.85,5,"VN"],["Boston","",42.36,-71.06,4.9,"US"],["Brasília","",-15.79,-47.88,4.8,"BR"],["Cape Town","Kapkaupunki",-33.92,18.42,4.8,"ZA"],["Phoenix","",33.45,-112.07,4.8,"US"],["Jeddah","Jidda",21.49,39.19,4.7,"SA"],["San Francisco","",37.77,-122.42,4.7,"US"],["Kabul","",34.56,69.21,4.6,"AF"],["Rome","Rooma",41.9,12.5,4.3,"IT"],["Montreal","Montréal",45.5,-73.57,4.3,"CA"],["Tel Aviv","",32.09,34.78,4.2,"IL"],["Seattle","",47.61,-122.33,4,"US"],["Casablanca","",33.57,-7.59,3.8,"MA"],["Kampala","",.35,32.58,3.7,"UG"],["Berlin","Berliini",52.52,13.4,3.6,"DE"],["Antananarivo","",-18.88,47.51,3.6,"MG"],["Dubai","",25.2,55.27,3.5,"AE"],["Dakar","",14.72,-17.47,3.3,"SN"],["Athens","Ateena",37.98,23.73,3.2,"GR"],["Milan","Milano",45.46,9.19,3.1,"IT"],["Naples","Napoli",40.85,14.27,3.1,"IT"],["Pyongyang","Pjongjang",39.04,125.76,3.1,"KP"],["Kuwait City","Kuwait",29.38,47.99,3.1,"KW"],["Kyiv","Kiova",50.45,30.52,3,"UA"],["Lisbon","Lissabon",38.72,-9.14,3,"PT"],["Denver","",39.74,-104.99,3,"US"],["Lusaka","",-15.39,28.32,3,"ZM"],["Algiers","Alger",36.75,3.06,2.9,"DZ"],["Caracas","",10.48,-66.9,2.9,"VE"],["Manchester","",53.48,-2.24,2.8,"GB"],["Accra","",5.6,-.19,2.6,"GH"],["Tashkent","Taškent",41.3,69.24,2.6,"UZ"],["Munich","München",48.14,11.58,2.6,"DE"],["Vancouver","",49.28,-123.12,2.6,"CA"],["Brisbane","",-27.47,153.03,2.6,"AU"],["Amsterdam","",52.37,4.9,2.5,"NL"],["Doha","",25.29,51.53,2.4,"QA"],["Las Vegas","",36.17,-115.14,2.3,"US"],["Colombo","",6.93,79.86,2.3,"LK"],["Lyon","",45.76,4.84,2.3,"FR"],["Frankfurt","",50.11,8.68,2.3,"DE"],["Havana","Havanna",23.11,-82.37,2.1,"CU"],["Brussels","Bryssel",50.85,4.35,2.1,"BE"],["Almaty","",43.24,76.89,2.1,"KZ"],["Perth","",-31.95,115.86,2.1,"AU"],["Harare","",-17.83,31.05,2.1,"ZW"],["Vienna","Wien",48.21,16.37,2,"AT"],["Minsk","",53.9,27.57,2,"BY"],["Quito","",-.18,-78.47,2,"EC"],["Marseille","",43.3,5.37,1.9,"FR"],["Hamburg","Hampuri",53.55,9.99,1.9,"DE"],["Warsaw","Varsova",52.23,21.01,1.8,"PL"],["Budapest","",47.5,19.04,1.8,"HU"],["Bucharest","Bukarest",44.43,26.1,1.8,"RO"],["Montevideo","",-34.9,-56.16,1.8,"UY"],["Stockholm","Tukholma",59.33,18.07,1.7,"SE"],["Auckland","",-36.85,174.76,1.7,"NZ"],["Ulaanbaatar","",47.89,106.91,1.6,"MN"],["Novosibirsk","",55.01,82.93,1.6,"RU"],["Kathmandu","",27.72,85.32,1.5,"NP"],["Copenhagen","Kööpenhamina",55.68,12.57,1.4,"DK"],["Zürich","",47.37,8.54,1.4,"CH"],["Helsinki","",60.17,24.94,1.3,"FI"],["Dublin","",53.35,-6.26,1.3,"IE"],["Prague","Praha",50.08,14.44,1.3,"CZ"],["Oslo","",59.91,10.75,1.1,"NO"],["Gothenburg","Göteborg",57.71,11.97,1,"SE"],["Glasgow","",55.86,-4.25,1,"GB"],["Honolulu","",21.31,-157.86,1,"US"],["Riga","Riika",56.95,24.11,.6,"LV"],["Vladivostok","",43.12,131.89,.6,"RU"],["Vilnius","Vilna",54.69,25.28,.55,"LT"],["Edinburgh","",55.95,-3.19,.55,"GB"],["Tallinn","Tallinna",59.44,24.75,.45,"EE"],["Tampere","",61.5,23.76,.42,"FI"],["Anchorage","",61.22,-149.9,.4,"US"],["Turku","",60.45,22.27,.33,"FI"],["Bergen","",60.39,5.32,.29,"NO"],["Reykjavik","Reykjavík",64.15,-21.94,.24,"IS"],["Oulu","",65.01,25.47,.21,"FI"],["Jyväskylä","",62.24,25.75,.15,"FI"],["Kuopio","",62.89,27.68,.12,"FI"],["Rovaniemi","",66.5,25.73,.065,"FI"],["San Diego","",32.72,-117.16,3.3,"US"],["Minneapolis","",44.98,-93.27,3.7,"US"],["Detroit","",42.33,-83.05,4.3,"US"],["Tampa","",27.95,-82.46,3.2,"US"],["St. Louis","",38.63,-90.2,2.8,"US"],["Baltimore","",39.29,-76.61,2.8,"US"],["Portland","",45.52,-122.68,2.5,"US"],["San Antonio","",29.42,-98.49,2.6,"US"],["Orlando","",28.54,-81.38,2.7,"US"],["Austin","",30.27,-97.74,2.4,"US"],["New Orleans","",29.95,-90.07,1.3,"US"],["Salt Lake City","",40.76,-111.89,1.3,"US"],["Kansas City","",39.1,-94.58,2.2,"US"],["Nashville","",36.16,-86.78,2,"US"],["Calgary","",51.05,-114.07,1.6,"CA"],["Ottawa","",45.42,-75.7,1.5,"CA"],["Edmonton","",53.55,-113.49,1.5,"CA"],["Winnipeg","",49.9,-97.14,.85,"CA"],["Puebla","",19.04,-98.2,3.2,"MX"],["Tijuana","",32.51,-117.04,2.2,"MX"],["León","",21.12,-101.68,1.9,"MX"],["Mérida","",20.97,-89.62,1.3,"MX"],["Cancún","",21.16,-86.85,.9,"MX"],["Guatemala City","Guatemala",14.63,-90.51,3,"GT"],["Santo Domingo","",18.49,-69.93,3.5,"DO"],["Port-au-Prince","",18.59,-72.31,2.8,"HT"],["San Juan","",18.47,-66.11,2,"PR"],["Panama City","Panamá",8.98,-79.52,2,"PA"],["San José","",9.93,-84.08,1.4,"CR"],["Medellín","",6.24,-75.58,4,"CO"],["Cali","",3.45,-76.53,2.8,"CO"],["Barranquilla","",10.96,-74.8,2.3,"CO"],["Guayaquil","",-2.17,-79.92,3.1,"EC"],["La Paz","",-16.5,-68.15,1.9,"BO"],["Santa Cruz","",-17.78,-63.18,1.8,"BO"],["Asunción","",-25.26,-57.58,2.4,"PY"],["Córdoba","",-31.42,-64.18,1.6,"AR"],["Rosario","",-32.95,-60.65,1.4,"AR"],["Recife","",-8.05,-34.88,4.1,"BR"],["Salvador","",-12.97,-38.5,3.9,"BR"],["Fortaleza","",-3.73,-38.53,4.1,"BR"],["Porto Alegre","",-30.03,-51.23,4.3,"BR"],["Curitiba","",-25.43,-49.27,3.7,"BR"],["Manaus","",-3.12,-60.02,2.3,"BR"],["Belém","",-1.46,-48.5,2.5,"BR"],["Valparaíso","",-33.05,-71.62,1,"CL"],["Maracaibo","",10.65,-71.64,2.3,"VE"],["Arequipa","",-16.41,-71.54,1.1,"PE"],["Birmingham","",52.49,-1.89,2.9,"GB"],["Rotterdam","",51.92,4.48,1,"NL"],["Cologne","Köln",50.94,6.96,2.1,"DE"],["Stuttgart","",48.78,9.18,2.8,"DE"],["Düsseldorf","",51.23,6.78,1.5,"DE"],["Turin","Torino",45.07,7.69,1.7,"IT"],["Seville","Sevilla",37.39,-5.98,1.5,"ES"],["Valencia","",39.47,-.38,1.6,"ES"],["Porto","",41.15,-8.61,1.7,"PT"],["Toulouse","",43.6,1.44,1.4,"FR"],["Kraków","Krakova",50.06,19.94,1.4,"PL"],["Belgrade","Belgrad",44.79,20.45,1.7,"RS"],["Sofia","",42.7,23.32,1.5,"BG"],["Zagreb","",45.81,15.98,1.1,"HR"],["Bratislava","",48.15,17.11,.7,"SK"],["Kharkiv","Harkova",49.99,36.23,1.4,"UA"],["Odesa","Odessa",46.48,30.72,1,"UA"],["Kazan","",55.8,49.11,1.3,"RU"],["Yekaterinburg","Jekaterinburg",56.84,60.61,1.5,"RU"],["Nizhny Novgorod","Nižni Novgorod",56.33,44,1.2,"RU"],["Murmansk","",68.97,33.07,.27,"RU"],["Thessaloniki","",40.64,22.94,1,"GR"],["Izmir","",38.42,27.14,4.4,"TR"],["Bursa","",40.19,29.06,2,"TR"],["Antalya","",36.9,30.7,1.3,"TR"],["Damascus","Damaskos",33.51,36.29,2.6,"SY"],["Aleppo","",36.2,37.16,2.1,"SY"],["Beirut","",33.89,35.5,2.4,"LB"],["Amman","",31.95,35.93,4,"JO"],["Jerusalem","",31.77,35.21,1.2,"IL"],["Sanaa","Sana",15.37,44.19,3,"YE"],["Muscat","Masqat",23.59,58.41,1.6,"OM"],["Mecca","Mekka",21.39,39.86,2,"SA"],["Basra","",30.51,47.81,1.4,"IQ"],["Mashhad","Mašhad",36.3,59.6,3.3,"IR"],["Isfahan","",32.65,51.67,2.2,"IR"],["Tabriz","",38.08,46.29,1.6,"IR"],["Baku","",40.41,49.87,2.3,"AZ"],["Tbilisi","",41.72,44.79,1.2,"GE"],["Yerevan","Jerevan",40.18,44.51,1.1,"AM"],["Bishkek","Biškek",42.87,74.59,1.1,"KG"],["Dushanbe","Dušanbe",38.56,68.77,.9,"TJ"],["Ashgabat","Ašgabat",37.95,58.38,1,"TM"],["Jaipur","",26.91,75.79,4.1,"IN"],["Lucknow","",26.85,80.95,3.9,"IN"],["Kanpur","",26.45,80.33,3.2,"IN"],["Nagpur","",21.15,79.09,2.9,"IN"],["Patna","",25.59,85.14,2.5,"IN"],["Kochi","",9.93,76.27,2.4,"IN"],["Varanasi","",25.32,82.97,1.6,"IN"],["Faisalabad","",31.42,73.08,3.6,"PK"],["Rawalpindi","",33.6,73.05,2.3,"PK"],["Islamabad","",33.68,73.05,1.2,"PK"],["Peshawar","",34.01,71.58,2.3,"PK"],["Khulna","",22.85,89.54,1,"BD"],["Xi'an","",34.34,108.94,9,"CN"],["Shenyang","",41.8,123.43,7.9,"CN"],["Zhengzhou","",34.75,113.62,7.6,"CN"],["Changsha","",28.23,112.94,5.6,"CN"],["Kunming","",25.04,102.71,5,"CN"],["Xiamen","",24.48,118.09,4,"CN"],["Fuzhou","",26.07,119.3,4,"CN"],["Ürümqi","",43.83,87.62,3.5,"CN"],["Lhasa","",29.65,91.17,.6,"CN"],["Hefei","",31.82,117.23,5.1,"CN"],["Nanning","",22.82,108.32,4,"CN"],["Busan","",35.18,129.08,3.4,"KR"],["Incheon","",37.46,126.71,3,"KR"],["Sapporo","",43.06,141.35,2.7,"JP"],["Hiroshima","",34.39,132.46,1.4,"JP"],["Sendai","",38.27,140.87,1.6,"JP"],["Kaohsiung","",22.63,120.3,2.7,"TW"],["Surabaya","",-7.25,112.75,3,"ID"],["Bandung","",-6.92,107.61,2.6,"ID"],["Medan","",3.6,98.67,2.4,"ID"],["Makassar","",-5.15,119.43,1.6,"ID"],["Denpasar","",-8.65,115.22,.9,"ID"],["Cebu","",10.32,123.89,3,"PH"],["Davao","",7.19,125.46,1.8,"PH"],["Phnom Penh","",11.56,104.92,2.3,"KH"],["Vientiane","",17.98,102.63,.9,"LA"],["Mandalay","",21.96,96.08,1.5,"MM"],["Da Nang","",16.05,108.2,1.2,"VN"],["Chiang Mai","",18.79,98.98,1.2,"TH"],["Kano","",12,8.52,4.3,"NG"],["Ibadan","",7.38,3.95,3.6,"NG"],["Abuja","",9.08,7.4,3.6,"NG"],["Port Harcourt","",4.82,7.03,3.2,"NG"],["Douala","",4.05,9.77,3.9,"CM"],["Yaoundé","",3.85,11.5,4.3,"CM"],["Bamako","",12.64,-8,2.8,"ML"],["Ouagadougou","",12.37,-1.52,3,"BF"],["Niamey","",13.51,2.11,1.4,"NE"],["Conakry","",9.64,-13.58,2,"GN"],["Mogadishu","",2.05,45.32,2.6,"SO"],["Kigali","",-1.95,30.06,1.2,"RW"],["Maputo","",-25.97,32.57,1.8,"MZ"],["Durban","",-29.86,31.02,3.2,"ZA"],["Pretoria","",-25.75,28.19,2.8,"ZA"],["Tunis","",36.81,10.18,2.4,"TN"],["Tripoli","",32.89,13.19,1.2,"LY"],["Rabat","",34.02,-6.84,1.9,"MA"],["Marrakesh","Marrakech",31.63,-8.01,1,"MA"],["Mombasa","",-4.04,39.67,1.3,"KE"],["Lubumbashi","",-11.66,27.48,2.6,"CD"],["Kumasi","",6.69,-1.62,3.6,"GH"],["Adelaide","",-34.93,138.6,1.4,"AU"],["Wellington","",-41.29,174.78,.4,"NZ"],["Christchurch","",-43.53,172.64,.4,"NZ"],["Port Moresby","",-9.44,147.18,.4,"PG"]],Th={Paris:{en:"the Eiffel Tower",fi:"Eiffel-torni"},"New York":{en:"the Statue of Liberty",fi:"Vapaudenpatsas"},London:{en:"Big Ben",fi:"Big Ben"},Rome:{en:"the Colosseum",fi:"Colosseum"},Moscow:{en:"the Kremlin",fi:"Kreml"},Beijing:{en:"the Forbidden City",fi:"Kielletty kaupunki"},Cairo:{en:"the Pyramids of Giza",fi:"Gizan pyramidit"},Sydney:{en:"the Opera House",fi:"Sydneyn oopperatalo"},"Rio de Janeiro":{en:"Christ the Redeemer",fi:"Kristus-patsas"},Tokyo:{en:"Tokyo Tower",fi:"Tokion torni"},Athens:{en:"the Acropolis",fi:"Akropolis"},Barcelona:{en:"the Sagrada Família",fi:"Sagrada Família"},Dubai:{en:"the Burj Khalifa",fi:"Burj Khalifa"},Berlin:{en:"the Brandenburg Gate",fi:"Brandenburgin portti"},Istanbul:{en:"the Hagia Sophia",fi:"Hagia Sofia"},Washington:{en:"the White House",fi:"Valkoinen talo"},"San Francisco":{en:"the Golden Gate Bridge",fi:"Golden Gate -silta"},Seattle:{en:"the Space Needle",fi:"Space Needle"},Toronto:{en:"the CN Tower",fi:"CN Tower"},"Las Vegas":{en:"the Strip",fi:"Las Vegasin Strip"},Singapore:{en:"Marina Bay Sands",fi:"Marina Bay Sands"},"Kuala Lumpur":{en:"the Petronas Towers",fi:"Petronas-tornit"},Mumbai:{en:"the Gateway of India",fi:"Intian portti"},Delhi:{en:"the Red Fort",fi:"Punainen linnake"},Amsterdam:{en:"the canal ring",fi:"kanavarengas"},Copenhagen:{en:"the Little Mermaid",fi:"Pieni merenneito"},Stockholm:{en:"the Vasa Museum",fi:"Vasa-museo"},Oslo:{en:"the Opera House",fi:"Oslon oopperatalo"},Helsinki:{en:"Helsinki Cathedral",fi:"Tuomiokirkko"},Tampere:{en:"the Näsinneula tower",fi:"Näsinneula"},Turku:{en:"Turku Castle",fi:"Turun linna"},Oulu:{en:"the Toripolliisi statue",fi:"Toripolliisi"},Rovaniemi:{en:"Santa Claus Village",fi:"Joulupukin Pajakylä"},Tallinn:{en:"the Old Town",fi:"Tallinnan vanhakaupunki"},Prague:{en:"Charles Bridge",fi:"Kaarlen silta"},Vienna:{en:"Schönbrunn Palace",fi:"Schönbrunnin linna"},Madrid:{en:"the Royal Palace",fi:"Madridin kuninkaanlinna"},Lisbon:{en:"the Belém Tower",fi:"Belémin torni"},"Hong Kong":{en:"Victoria Harbour",fi:"Victorian satama"},Shanghai:{en:"the Bund",fi:"Bund-rantakatu"},Seoul:{en:"Gyeongbokgung Palace",fi:"Gyeongbokgungin palatsi"},"Los Angeles":{en:"the Hollywood sign",fi:"Hollywood-kyltti"},Chicago:{en:"the Bean",fi:'Chicagon "Papu"'},Reykjavik:{en:"Hallgrímskirkja",fi:"Hallgrímskirkja"},Pyongyang:{en:"the Ryugyong Hotel",fi:"Ryugyong-hotelli"}};function Yr(n,t){return n>66?"arctic":n<-55?"southern":n>30&&n<46&&t>-6&&t<36?"med":t>=20&&t<120&&n<30?t>100&&n>0?"pacific":"indian":t>=120||t<-70?t<-70&&t>-100&&n>8?"atlantic":"pacific":"atlantic"}const Fe=2880,dn=1440,pi=360/Fe,ts=Math.PI*wt/180,Fr=pi*ts,ca=Math.PI/180,ml=[0,.4,2.8,12,85,480,1600],Ah=6;function oo(n,t){if(t<n.craterR)return 1;let e=0;return t<n.blastR&&(e=Math.max(e,.92-.35*(t/n.blastR)**2)),t<n.thermalR&&(e=Math.max(e,.45*(1-(t/n.thermalR)**2)+.05)),t<n.lightR&&(e=Math.max(e,.04*(1-t/n.lightR))),e}class Yc{constructor(t,e){this.codes=t;let i=0,a=0;for(let r=0;r<dn;r++){const o=this.cellArea(r);for(let l=0;l<Fe;l++){const c=t[r*Fe+l];c===Ah?a+=ml[c]*o:i+=ml[c]*o}}const s=i>0?Math.max(.5,(e-a)/i):0;this.dens=Float64Array.from(ml,(r,o)=>o===Ah?r:r*s)}dens;static async load(t,e){const i=await(await fetch(t)).blob(),a=await createImageBitmap(i,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=document.createElement("canvas");s.width=Fe,s.height=dn;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(a,0,0);const o=r.getImageData(0,0,Fe,dn).data,l=new Uint8Array(Fe*dn);for(let c=0;c<l.length;c++)l[c]=Math.min(6,Math.round(o[c*4]/36));return new Yc(l,e)}cellArea(t){const e=90-(t+.5)*pi;return Fr*Fr*Math.cos(e*ca)}peopleIn(t,e){const i=this.codes[t*Fe+e];return i?this.dens[i]*this.cellArea(t):0}densityAt(t,e){const i=Math.min(dn-1,Math.max(0,Math.floor((90-t)/pi))),a=(Math.floor((e+180)/pi)%Fe+Fe)%Fe;return this.dens[this.codes[i*Fe+a]]}blastDeaths(t,e,i=1){const a=t.lightR;if(!(a>0))return 0;const s=t.lat,r=t.lon,o=Math.cos(s*ca),l=e.filter(f=>f.lightR>0&&gl(s,r,f.lat,f.lon)<a+f.lightR),c=Math.max(1,Math.floor(a/(Fr*110))),u=Math.max(0,Math.floor((90-s-a/ts)/pi)),h=Math.min(dn-1,Math.ceil((90-s+a/ts)/pi));let d=0;for(let f=u;f<=h;f+=c){const v=90-(f+.5*c)*pi,g=Math.max(.001,Math.cos(v*ca)),m=a/(ts*g),p=m/pi+c>=Fe/2,_=p?0:Math.ceil(m/pi)+c,M=p?0:Math.floor((r+180)/pi),x=this.cellArea(Math.min(dn-1,f))*c*c;for(let C=p?0:-_;p?C<Fe:C<=_;C+=c){const w=((M+C)%Fe+Fe)%Fe,T=this.codes[Math.min(dn-1,f)*Fe+w];if(!T)continue;const R=-180+(w+.5*c)*pi,S=gl(s,r,v,R),y=Fr*c;if(S>a+y)continue;const A=this.dens[T]*x*i,D=S<t.blastR+y*1.5&&t.blastR<y*3?6:1;let I=0;for(let B=0;B<D;B++)for(let j=0;j<D;j++){const H=D===1?v:v+((B+.5)/D-.5)*pi*c,J=D===1?R:R+((j+.5)/D-.5)*pi*c,G=D===1?S:kh(s,r,o,H,J);let it=1;for(const nt of l)it*=1-oo(nt,D===1?gl(nt.lat,nt.lon,H,J):kh(nt.lat,nt.lon,Math.cos(nt.lat*ca),H,J));I+=it*oo(t,G)}d+=A*(I/(D*D))}}return d}}function gl(n,t,e,i){const a=n*ca,s=e*ca,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-t)*ca/2)**2;return 2*wt*Math.asin(Math.min(1,Math.sqrt(r)))}function kh(n,t,e,i,a){let s=a-t;return s>180?s-=360:s<-180&&(s+=360),Math.hypot((i-n)*ts,s*ts*e)}const Qi=81e8,Dy=149e6,Iy=4500,Uy=169;class Ny{cities;ruralAlive;winterPending=0;ruralDensity;ruralInit;localRural=0;grid=null;constructor(){this.cities=Ly.map(([e,i,a,s,r,o])=>{const l=r*1e6;return{name:e,nameFi:i||e,cc:o,lat:a,lon:s,pop0:l,alive:l,radiusKm:Math.sqrt(l/Iy/Math.PI),dir:je(a,s,1)}});const t=this.cities.reduce((e,i)=>e+i.pop0,0);this.ruralAlive=Qi-t,this.ruralDensity=this.ruralAlive/Dy,this.ruralInit=this.ruralAlive}get alive(){return this.ruralAlive+this.cities.reduce((t,e)=>t+e.alive,0)}get dead(){return Qi-this.alive}applyImpact(t,e=[]){const i=new P(...t.dir),a={total:0,cities:[],rural:0,global:0},s=new P;for(const o of this.cities){if(o.alive<1)continue;const l=Math.acos(Math.max(-1,Math.min(1,i.dot(o.dir))))*wt;if(l>t.lightR+o.radiusKm)continue;let c=oo(t,l),u=1;for(let d=1;d<=2;d++){const f=o.radiusKm*d/2.2;for(let v=0;v<6;v++){const g=v/6*Math.PI*2+d;s.set(l+f*Math.cos(g),f*Math.sin(g),0),c+=oo(t,s.length()),u++}}const h=Math.round(o.alive*(c/u));h>0&&(o.alive-=h,a.cities.push({city:o,killed:h}),a.total+=h)}let r;if(this.grid){const o=Math.min(1,this.ruralAlive/Math.max(1,this.ruralInit-this.localRural)),l=this.grid.blastDeaths(t,e,o);r=Math.round(Math.min(this.ruralAlive,Math.max(0,l-a.total)))}else r=this.flatRural(t);return this.localRural+=r,this.ruralAlive-=r,a.rural=r,a.total+=r,a.cities.sort((o,l)=>l.killed-o.killed),a}flatRural(t){const e=r=>Math.PI*r*r,i=e(t.craterR)*1+(e(t.blastR)-e(t.craterR))*.7+Math.max(0,e(t.thermalR)-e(t.blastR))*.25,a=Math.min(1,Math.max(0,(Math.log10(Math.max(t.lightR,1))-2.3)/1.2)),s=(t.water?.03:.85)*(1-a)+.29*a;return Math.min(this.ruralAlive,Math.round(Math.min(i,4*Math.PI*wt**2)*s*this.ruralDensity))}queueGlobal(t){this.winterPending+=this.alive*t}tickGlobal(t){if(this.winterPending<1)return 0;const e=Math.min(this.winterPending,Math.max(1,this.winterPending*t*.15));this.winterPending-=e;const i=this.alive;if(i<=0)return this.winterPending=0,0;const a=Math.min(1,e/i);for(const s of this.cities)s.alive*=1-a;return this.ruralAlive*=1-a,e}get winterActive(){return this.winterPending>=1}ruralShare(){return Math.min(1,this.ruralAlive/Math.max(1,this.ruralInit))}serialize(){return{r:this.ruralAlive,c:this.cities.map(t=>Math.round(t.alive)),w:this.winterPending,l:Math.round(this.localRural),k:this.cities.length}}restore(t){this.ruralAlive=t.r,t.c.forEach((i,a)=>{this.cities[a]&&(this.cities[a].alive=i)});const e=t.k??Uy;if(e<this.cities.length){const i=Qi-this.cities.slice(0,e).reduce((s,r)=>s+r.pop0,0),a=Math.min(1,Math.max(0,t.r/i));for(let s=e;s<this.cities.length;s++){const r=this.cities[s];r.alive=Math.min(r.pop0,t.c[s]??r.pop0*a,r.pop0*a),this.ruralAlive-=r.alive}this.ruralAlive=Math.max(0,this.ruralAlive)}this.winterPending=t.w??0,this.localRural=t.l??0}replay(t,e){this.reset();const i=new Map(this.cities.map(a=>[a.name,a]));t.forEach((a,s)=>{this.applyImpact(a,t.slice(0,s));for(const[o,l]of Object.entries(a.tsunamiHits??{})){const c=i.get(o);c&&(c.alive*=1-l)}a.tsunamiRural&&(this.ruralAlive=Math.max(0,this.ruralAlive-a.tsunamiRural));const r=e[s]??0;if(r>0){const o=r;for(const l of this.cities)l.alive*=1-o;this.ruralAlive*=1-o}}),this.winterPending=0}reset(){for(const t of this.cities)t.alive=t.pop0;this.ruralAlive=Qi-this.cities.reduce((t,e)=>t+e.pop0,0),this.winterPending=0,this.localRural=0}}const Fy=""+new URL("popdensity-CSRwUbLg.png",import.meta.url).href,Yd={"num.million":"{n} million","num.billion":"{n} billion","geo.N":"N","geo.S":"S","geo.E":"E","geo.W":"W","status.sub":"Planetary Disruption Console","status.pop":"World population","status.dead":"Casualties","status.cities":"Cities lost","status.impacts":"Impacts","status.winter":"IMPACT WINTER IN PROGRESS","status.sea":"Sea","status.sick":"Sick","status.sun":"Sunlight","status.temp":"Climate","status.vax":"Vaccine","status.vaxRollout":"Vaccinated","mutate.btn":"Mutate","mutate.title":"The world has a vaccine: mutate the virus into a new variant that escapes it","ticker.tag":"CHAOS NEWS","ticker.breaking":"BREAKING","ticker.fly":"Fly there","tools.search":"Target city…","tools.sun":"Real-time sun / eternal daylight","tools.sound":"Sound on / off","tools.home":"Return to orbit","tools.time":"Time Machine","tools.help":"Briefing","tools.lang":"Suomeksi","tab.asteroids":"Asteroids","tab.ice":"Ice","tab.plagues":"Plagues","tab.oceans":"Boil Oceans","tab.atmo":"Atmosphere","tab.locked":"<b>{name}</b> — still in the lab, Doctor. Asteroids only for now.","detail.tune":"Tune","detail.custom.name":"Custom impactor","detail.custom.blurb":"Hand-crafted for maximum chaos.","detail.threat":"Threat","detail.hint":"Click Earth to launch","detail.hintTouch":"Tap Earth to launch","threat.1":"Nuisance","threat.2":"Local","threat.3":"City","threat.4":"Nation","threat.5":"Extinction","tune.diameter":"Diameter","tune.velocity":"Velocity","tune.angle":"Angle","tune.comp":"Composition","comp.stony":"Stony","comp.iron":"Iron","comp.comet":"Comet","comp.ice":"Ice","stat.energy":"Energy","stat.airburst":"Airburst","stat.airburstAlt":"{alt} km up","stat.crater":"Crater ⌀","stat.collapse":"Collapse","stat.fire":"Firestorm","stat.glass":"Glass","stat.quake":"Quake","stat.winter":"global winter kills ~{pct} %","stat.water":"Meltwater","stat.sea":"Sea level","stat.boiled":"Boiled off","stat.scald":"Steam zone","stat.steam":"steam greenhouse kills ~{pct} %","preset.spark.name":"Spark","preset.spark.blurb":"A pretty fireball. Mostly harmless. Mostly.","preset.window.name":"Window Breaker","preset.window.blurb":"Explodes high up. Every window for 50 km.","preset.forest.name":"Forest Flattener","preset.forest.blurb":"An airburst that flattens 2,000 km² of anything.","preset.iron.name":"Iron Spike","preset.iron.blurb":"Too dense to break up. Leaves a crater.","preset.city.name":"City Killer","preset.city.blurb":"Erases a metropolis. Makes headlines.","preset.region.name":"Region Razer","preset.region.blurb":"Obliterates a small country.","preset.country.name":"Continent Cracker","preset.country.blurb":"Global climate catastrophe included.","preset.dino.name":"Dino Killer","preset.dino.blurb":"Worked last time.","preset.wrecker.name":"Planet Wrecker","preset.wrecker.blurb":"Nothing survives. Not even the bacteria.","preset.glacier.name":"Glacier Drop","preset.glacier.blurb":"A 50 km iceberg from the outer system. A rounding error for the oceans — but a start.","preset.berg.name":"Iceberg Moon","preset.berg.blurb":"Enough meltwater to nudge every coastline on Earth.","preset.europa.name":"Europa Chip","preset.europa.blurb":"Borrowed from Jupiter. Goodbye, coastal cities.","preset.core.name":"Ice Giant Core","preset.core.blurb":"The lowlands of every continent become sea.","preset.deluge.name":"The Deluge","preset.deluge.blurb":"Only the mountains will remain. Bring a boat.","preset.kettle.name":"Kettle","preset.kettle.blurb":"Boils a bay. Fish soup for the whole coast.","preset.cauldron.name":"Cauldron","preset.cauldron.blurb":"A sea the size of a country turns to steam.","preset.seaboil.name":"Sea Boiler","preset.seaboil.blurb":"Boils a whole sea to the bottom. Shipping disrupted.","preset.oceanboil.name":"Ocean Kettle","preset.oceanboil.blurb":"An ocean basin goes up in steam. The air turns to sauna.","preset.planetboil.name":"Planet Boiler","preset.planetboil.blurb":"Boils every ocean dry. The seafloor sees the sun.","cat.rock":"Asteroids","cat.ice":"Ice moons — raise the seas","cat.boil":"Heat lance — boil the oceans","detail.ice":"{vol} of water · sea {sea}","detail.boil":"Boils {vol} · sea {sea}","detail.plague":"Kills {ifr} of the infected · could take {toll}","cat.plague":"Designer plagues — release patient zero","tune.r0":"Contagion R₀","tune.ifr":"Lethality","tune.travel":"Travel","travel.0":"homebody","travel.1":"commuter","travel.2":"frequent flyer","travel.3":"jet set","stat.toll":"Projected toll","preset.sniffles.name":"The Sniffles","preset.sniffles.blurb":"A cold that spreads everywhere. Mostly an insult.","preset.redcough.name":"Red Cough","preset.redcough.blurb":"A nasty flu with a body count. Hospitals fill up.","preset.greyfever.name":"Grey Fever","preset.greyfever.blurb":"One in seven of the infected never get up again.","preset.nightbloom.name":"Night Bloom","preset.nightbloom.blurb":"Spreads on every flight. Nearly half of the sick die.","preset.omega.name":"Omega Strain","preset.omega.blurb":"The last disease humanity will ever catch.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % of {x}","cmp.0":"a large conventional bomb","cmp.1":"the Hiroshima bomb","cmp.2":"the 2013 Chelyabinsk airburst","cmp.3":"the 1908 Tunguska event","cmp.4":"the Tsar Bomba","cmp.5":"the 1883 Krakatoa eruption","cmp.6":"the world's entire nuclear arsenal","cmp.7":"a mass-extinction warm-up","cmp.8":"the dinosaur killer","cmp.9":"sterilising the surface","cmp.10":"remelting the crust","log.impact":"<b>{energy}</b> impact — {where}","log.airburst":"<b>{energy}</b> airburst — {where}","log.dead":"<b>{n}</b> dead","log.none":"no casualties","log.winter":"Dust and soot blot out the sun. ~<b>{pct} %</b> of survivors will perish.","log.dayOn":"Eternal daylight engaged.","log.dayOff":"Real-time sun restored.","log.rewound":"Timeline restored to <b>{label}</b>.","log.exported":"World saved to a file.","log.climate":"World temperature: <b>{temp}</b>.","log.vaxStart":"The world has noticed <b>{name}</b>: the race for a vaccine begins.","log.vaxStall":"Vaccine research is collapsing — the labs are falling silent.","log.vaxReady":"A vaccine against <b>{name}</b> is ready. The world starts vaccinating.","log.vaxShare":"<b>{pct} %</b> of survivors vaccinated against {name}.","log.mutateHint":"Press <b>M</b> (or Mutate) to make a variant the vaccine can’t stop.","log.mutated":"The virus mutates: <b>{name}</b> breaks out in {city}. Immunity is gone.","log.iceMelt":"Ice caps <b>{pct} %</b> melted — sea <b>{sea}</b>.","log.importBad":"That file is not a Dr. Chaos world.","where.near":"{d} km from {city}","ocean.pacific":"the Pacific Ocean","ocean.atlantic":"the Atlantic Ocean","ocean.indian":"the Indian Ocean","ocean.arctic":"the Arctic Ocean","ocean.southern":"the Southern Ocean","ocean.med":"the Mediterranean","ocean.open":"the open sea","help.title":"Mission briefing","help.p1":"Choose an impactor, then click or tap anywhere on Earth to launch it. Craters, burning cities and ruins are permanent. Zoom all the way in to admire your work.","help.c1":"<b>Drag</b> — spin the globe","help.c2":"<b>Wheel / pinch</b> — zoom down to street level","help.c3":"<b>Right-drag / Ctrl-drag / two-finger twist</b> — rotate &amp; tilt","help.c4":"<b>1–9</b> — select impactor · <b>Q/E R/F N</b> — rotate, tilt, north-up","help.c5":"<b>Hover</b> — preview the crater (red), collapse (orange), firestorm (yellow) and shattered glass (blue)","help.c6":"<b>Z · X · C · V · B · G</b> — asteroids, <b>ice moons</b> (raise the sea), the <b>heat lance</b> (boil it away), <b>designer plagues</b> (tap a city), <b>tech</b> (EMPs, solar storms, grey goo) and <b>geology</b> (megaquakes on real faults, supervolcanoes). Seas and plagues unfold over hours and days: speed up time (1 h · 1 d · 1 mo per second) to watch. When the world finds a vaccine, press <b>M</b> to mutate your plague","help.note":"Physics: simplified Collins et al. (2005) impact scaling and cube-root blast scaling. Populations are approximate.","help.go":"Begin the chaos","tm.title":"Time Machine","tm.model":"CHRONO-DISPLACEMENT ENGINE MK.III","tm.desc":"Even the Doctor occasionally regrets a crater. Choose a moment in the timeline and the Time Machine will un-happen everything after it. You alone will remember.","tm.timeline":"Timeline","tm.pristine":"Pristine Earth","tm.entry":"#{n} · {where}","tm.target":"Destination: {label}","tm.before":"before impact #{n}","tm.engage":"Engage","tm.cancel":"Stay in the present","tm.empty":"The timeline is boringly intact. Nothing to undo.","tm.warp":"TEMPORAL DISPLACEMENT IN PROGRESS","readout.alt":"alt {alt} km","menu.open":"Menu","menu.daylight":"Eternal daylight","menu.sound":"Sound","menu.install":"Install as an app","quality.label":"Graphics","quality.auto":"Auto","quality.low":"Low","quality.medium":"Medium","quality.high":"High","log.quality":"Graphics quality: <b>{q}</b>.","menu.export":"Save world","menu.exportT":"Download this world as a file","menu.import":"Load world","menu.importT":"Replace this world with one from a file","time.label":"Time speed (Space = pause)","time.pause":"Pause","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 d","speed.3s":"1 mo","speed.0t":"1 game second per second (real time)","speed.1t":"1 game hour per second","speed.2t":"1 game day per second","speed.3t":"1 game month per second","speed.0":"real time","speed.1":"1 hour per second","speed.2":"1 day per second","speed.3":"1 month per second","time.clock":"T+{t}","log.speed":"Time flows at <b>{n}</b>.","log.paused":"Time <b>frozen</b>. Even the fires hold their breath.","log.tsunami":"Tsunami hits <b>{city}</b> — {runup} m wave, <b>{n}</b> drowned","log.ice":"Ice moon shatters over {where} — <b>{vol}</b> of meltwater, sea level heading to <b>{sea}</b>","log.boil":"Heat lance boils {where} — <b>{vol}</b> of sea turns to steam, sea level heading to <b>{sea}</b>","log.boilLand":"The heat lance needs open water, Doctor.","log.flooded":"<b>{city}</b> goes under — <b>{n}</b> drowned","log.steam":"Steam greenhouse: <b>{pct} %</b> of humanity will cook","log.plague":"☣ <b>{name}</b> released in <b>{city}</b> — patient zero is walking to the airport","log.plagueNobody":"Nobody to infect out here, Doctor. Aim at a city.","log.plagueSpread":"☣ {name} in <b>{city}</b> — arrived from {from}","log.plagueCity":"☣ <b>{city}</b> overwhelmed by {name} — hospitals have collapsed","log.plagueEnd":"☣ <b>{name}</b> has burnt out. <b>{n}</b> dead.","log.plagueMax":"☣ {n} plagues are already loose — the labs can’t brew another until one burns out.","log.plagueHint":"☣ Plagues take game days — try 1 d or 1 mo per second in the menu","cat.tech":"Tech — EMPs, solar storms, grey goo","cat.geo":"Geology — megaquakes and supervolcanoes","unit.kmDay":"{n} km/d","preset.starfish.name":"Starfish Prime","preset.starfish.blurb":"One warhead 400 km up. Every grid under the horizon dies at once.","preset.darkness.name":"Lights Out","preset.darkness.blurb":"A salvo of high-altitude bursts: a continent goes dark for months.","preset.carrington.name":"Carrington Storm","preset.carrington.blurb":"Poke the sun. A third of the world’s transformers melt; auroras over the tropics.","preset.superflare.name":"Superflare","preset.superflare.blurb":"Every grid on Earth fails. Civilisation reboots by candlelight — or not at all.","preset.goo.name":"Grey Goo","preset.goo.blurb":"Self-replicating nanobots. Slow, patient, and they never stop at a border.","preset.hungrygoo.name":"Ravenous Goo","preset.hungrygoo.blurb":"The fast strain: a continent in a week. Only the deep sea stops it.","preset.quake8.name":"Big One","preset.quake8.blurb":"An M8 megaquake wherever you point. Offshore it raises a tsunami.","preset.quake9.name":"Tōhoku ×2","preset.quake9.blurb":"M9.2: a thousand-kilometre rupture, cities shaken flat, an ocean-crossing wave.","preset.quake10.name":"Continental Rift","preset.quake10.blurb":"M10 — never recorded. The ground tears for three thousand kilometres.","preset.vei7.name":"Tambora","preset.vei7.blurb":"A VEI 7 eruption: pyroclastic flows, an ash blanket, a year without a summer.","preset.vei8.name":"Supervolcano","preset.vei8.blurb":"VEI 8, Toba or Yellowstone: a continent under ash and a volcanic winter.","detail.emp":"Blackout {r} around the burst","detail.flare":"{pct} % of the world’s grids fail","detail.goo":"Eats land at {v} km a day","detail.quake":"Rupture {len} long · {energy}","detail.volcano":"Ash {len} downwind · volcanic winter","stat.blackout":"Blackout","stat.indirect":"Die after","stat.goo":"Spreads","stat.gooAll":"Stops at","stat.gooAllV":"deep sea","stat.rupture":"Rupture","stat.shaking":"Heavy shaking","stat.caldera":"Caldera","stat.pyro":"Pyroclastic","stat.ash":"Ash plume","stat.sunlight":"Sunlight","log.emp":"⚡ EMP over <b>{where}</b> — grids dead within {r}. Millions without water, heat or hospitals.","log.flare":"🌞 Solar storm: <b>{pct} %</b> of the world’s grids burn out. Auroras everywhere.","log.goo":"🧪 Grey goo released at <b>{where}</b>. It eats {v} km a day.","log.gooEaten":"🧪 The goo has eaten <b>{n}</b> people and {area} of land.","log.gooCity":"🧪 <b>{city}</b> has been consumed by the goo.","log.quake":"💥 M{mag} megaquake at <b>{where}</b> — a {len} rupture","log.volcano":"🌋 Supervolcano erupts at <b>{where}</b> — VEI {vei}","log.gooWater":"🧪 Nanobots drown in the sea, Doctor. Release them on land.","log.volcanoSnap":"🌋 The magma found <b>{name}</b> — the nearest caldera."},Oy={"num.million":"{n} miljoonaa","num.billion":"{n} miljardia","geo.N":"P","geo.S":"E","geo.E":"I","geo.W":"L","status.sub":"Planetaarinen tuhokonsoli","status.pop":"Maailman väkiluku","status.dead":"Uhrit","status.cities":"Menetetyt kaupungit","status.impacts":"Iskut","status.winter":"TÖRMÄYSTALVI KÄYNNISSÄ","status.sea":"Meri","status.sick":"Sairaat","status.sun":"Auringonvalo","status.temp":"Ilmasto","status.vax":"Rokote","status.vaxRollout":"Rokotettu","mutate.btn":"Mutatoi","mutate.title":"Maailmalla on rokote: mutatoi virus uudeksi muunnokseksi, joka väistää sen","ticker.tag":"KAAOSUUTISET","ticker.breaking":"TUOREIMMAT","ticker.fly":"Lennä paikalle","tools.search":"Kohdekaupunki…","tools.sun":"Todellinen aurinko / ikuinen päivä","tools.sound":"Äänet päälle / pois","tools.home":"Takaisin kiertoradalle","tools.time":"Aikakone","tools.help":"Tehtävänanto","tools.lang":"In English","tab.asteroids":"Asteroidit","tab.ice":"Jää","tab.plagues":"Rutot","tab.oceans":"Keitä meret","tab.atmo":"Ilmakehä","tab.locked":"<b>{name}</b> on vielä laboratoriossa, tohtori. Toistaiseksi vain asteroideja.","detail.tune":"Säädä","detail.custom.name":"Mittatilauskappale","detail.custom.blurb":"Käsityönä viritetty maksimaaliseen kaaokseen.","detail.threat":"Uhka","detail.hint":"Laukaise klikkaamalla Maata","detail.hintTouch":"Laukaise napauttamalla Maata","threat.1":"Kiusa","threat.2":"Paikallinen","threat.3":"Kaupunki","threat.4":"Valtio","threat.5":"Sukupuutto","tune.diameter":"Halkaisija","tune.velocity":"Nopeus","tune.angle":"Kulma","tune.comp":"Koostumus","comp.stony":"Kivi","comp.iron":"Rauta","comp.comet":"Komeetta","comp.ice":"Jää","stat.energy":"Energia","stat.airburst":"Ilmaräjähdys","stat.airburstAlt":"{alt} km korkeudessa","stat.crater":"Kraatteri ⌀","stat.collapse":"Romahdus","stat.fire":"Tulimyrsky","stat.glass":"Lasit","stat.quake":"Järistys","stat.winter":"maailmanlaajuinen talvi tappaa ~{pct} %","stat.water":"Sulamisvesi","stat.sea":"Merenpinta","stat.boiled":"Höyrystyy","stat.scald":"Höyryvyöhyke","stat.steam":"höyrykasvihuone tappaa ~{pct} %","preset.spark.name":"Kipinä","preset.spark.blurb":"Kaunis tulipallo. Enimmäkseen vaaraton. Enimmäkseen.","preset.window.name":"Ikkunan­rikkoja","preset.window.blurb":"Räjähtää korkealla. Jokainen ikkuna 50 km:n säteellä.","preset.forest.name":"Metsän­kaataja","preset.forest.blurb":"Ilmaräjähdys, joka kaataa kaiken 2 000 km²:n alueelta.","preset.iron.name":"Rauta­piikki","preset.iron.blurb":"Liian tiheä hajotakseen. Jättää kraatterin.","preset.city.name":"Kaupungin­tappaja","preset.city.blurb":"Pyyhkii suurkaupungin. Pääsee otsikoihin.","preset.region.name":"Maakunta­murskain","preset.region.blurb":"Hävittää pienen valtion.","preset.country.name":"Mantereen­halkoja","preset.country.blurb":"Maailmanlaajuinen ilmastokatastrofi kaupan päälle.","preset.dino.name":"Dinosaurus­tappaja","preset.dino.blurb":"Toimi viimeksikin.","preset.wrecker.name":"Planeetta­murskain","preset.wrecker.blurb":"Mikään ei selviä. Eivät edes bakteerit.","preset.glacier.name":"Jäätikkö­pudotus","preset.glacier.blurb":"50 kilometrin jäävuori aurinkokunnan laidalta. Valtamerille pyöristysvirhe – mutta alku.","preset.berg.name":"Jäävuori­kuu","preset.berg.blurb":"Sulamisvettä tarpeeksi siirtämään jokaista rantaviivaa.","preset.europa.name":"Europan siru","preset.europa.blurb":"Lainattu Jupiterilta. Hyvästi, rannikkokaupungit.","preset.core.name":"Jääjättiläisen ydin","preset.core.blurb":"Jokaisen mantereen alangot muuttuvat mereksi.","preset.deluge.name":"Vedenpaisumus","preset.deluge.blurb":"Vain vuoret jäävät. Ota vene mukaan.","preset.kettle.name":"Vedenkeitin","preset.kettle.blurb":"Keittää lahden. Kalakeittoa koko rannikolle.","preset.cauldron.name":"Pata","preset.cauldron.blurb":"Valtion kokoinen meri muuttuu höyryksi.","preset.seaboil.name":"Merenkeitin","preset.seaboil.blurb":"Keittää kokonaisen meren pohjaa myöten. Laivaliikenteessä häiriöitä.","preset.oceanboil.name":"Valtameri­kattila","preset.oceanboil.blurb":"Kokonainen valtameren allas höyrystyy. Ilma muuttuu saunaksi.","preset.planetboil.name":"Planeetan­keitin","preset.planetboil.blurb":"Keittää kaikki valtameret kuiviin. Merenpohja näkee auringon.","cat.rock":"Asteroidit","cat.ice":"Jääkuut – nosta merenpintaa","cat.boil":"Lämpökeihäs – keitä meret","detail.ice":"{vol} vettä · meri {sea}","detail.boil":"Keittää {vol} · meri {sea}","detail.plague":"Tappaa {ifr} tartunnan saaneista · voi viedä {toll}","cat.plague":"Suunnittelijarutot – vapauta potilas nolla","tune.r0":"Tarttuvuus R₀","tune.ifr":"Tappavuus","tune.travel":"Matkailu","travel.0":"kotihiiri","travel.1":"työmatkalainen","travel.2":"kanta-asiakas","travel.3":"jet set","stat.toll":"Ennustettu uhriluku","preset.sniffles.name":"Nuha","preset.sniffles.blurb":"Flunssa, joka leviää kaikkialle. Lähinnä loukkaus.","preset.redcough.name":"Punayskä","preset.redcough.blurb":"Ilkeä influenssa, joka tappaa. Sairaalat täyttyvät.","preset.greyfever.name":"Harmaa kuume","preset.greyfever.blurb":"Joka seitsemäs sairastunut ei enää nouse.","preset.nightbloom.name":"Yökukka","preset.nightbloom.blurb":"Leviää jokaisella lennolla. Lähes puolet sairaista kuolee.","preset.omega.name":"Omega­kanta","preset.omega.blurb":"Viimeinen tauti, jonka ihmiskunta koskaan saa.","cmp.approx":"≈ {x}","cmp.pct":"{pct} % vertailukohdasta: {x}","cmp.0":"suuri tavanomainen pommi","cmp.1":"Hiroshiman pommi","cmp.2":"Tšeljabinskin ilmaräjähdys 2013","cmp.3":"Tunguskan tapahtuma 1908","cmp.4":"Tsar Bomba","cmp.5":"Krakataun purkaus 1883","cmp.6":"koko maailman ydinasearsenaali","cmp.7":"joukkosukupuuton lämmittely","cmp.8":"dinosaurusten tappaja","cmp.9":"pinnan sterilointi","cmp.10":"maankuoren uudelleensulatus","log.impact":"<b>{energy}</b> isku — {where}","log.airburst":"<b>{energy}</b> ilmaräjähdys — {where}","log.dead":"<b>{n}</b> kuollutta","log.none":"ei uhreja","log.winter":"Pöly ja noki pimentävät auringon. ~<b>{pct} %</b> eloonjääneistä menehtyy.","log.dayOn":"Ikuinen päivä kytketty.","log.dayOff":"Todellinen aurinko palautettu.","log.rewound":"Aikajana palautettu hetkeen: <b>{label}</b>.","log.exported":"Maailma tallennettu tiedostoksi.","log.climate":"Maailman lämpötila: <b>{temp}</b>.","log.vaxStart":"Maailma huomasi viruksen <b>{name}</b> – kilpajuoksu rokotteesta alkaa.","log.vaxStall":"Rokotetutkimus romahtaa – laboratoriot hiljenevät.","log.vaxReady":"Rokote virusta <b>{name}</b> vastaan on valmis. Rokotukset alkavat.","log.vaxShare":"Eloonjääneistä rokotettu <b>{pct} %</b> ({name}).","log.mutateHint":"Paina <b>M</b> (tai Mutatoi) – tee muunnos, jota rokote ei pysäytä.","log.mutated":"Virus mutatoitui: <b>{name}</b> puhkesi kaupungissa {city}. Immuniteetti on mennyttä.","log.iceMelt":"Jäätiköistä sulanut <b>{pct} %</b> – meri <b>{sea}</b>.","log.importBad":"Tiedosto ei ole Tohtori Kaaoksen maailma.","where.near":"{d} km päässä kaupungista {city}","ocean.pacific":"Tyynimeri","ocean.atlantic":"Atlantti","ocean.indian":"Intian valtameri","ocean.arctic":"Pohjoinen jäämeri","ocean.southern":"Eteläinen jäämeri","ocean.med":"Välimeri","ocean.open":"avomeri","help.title":"Tehtävänanto","help.p1":"Valitse törmäyskappale ja klikkaa tai napauta mitä tahansa kohtaa Maapallolla. Kraatterit, palavat kaupungit ja rauniot jäävät pysyviksi. Zoomaa katutasolle ihailemaan kättesi jälkiä.","help.c1":"<b>Vedä</b> — pyöritä maapalloa","help.c2":"<b>Rulla / nipistys</b> — zoomaa katutasolle asti","help.c3":"<b>Oikea veto / Ctrl-veto / kahden sormen kierto</b> — kierrä ja kallista","help.c4":"<b>1–9</b> — valitse kappale · <b>Q/E R/F N</b> — kierrä, kallista, pohjoinen ylös","help.c5":"<b>Osoita</b> — esikatsele kraatteri (punainen), romahdus (oranssi), tulimyrsky (keltainen) ja lasivauriot (sininen)","help.c6":"<b>Z · X · C · V · B · G</b> — asteroidit, <b>jääkuut</b> (nostavat merenpintaa), <b>lämpökeihäs</b> (keittää meret), <b>suunnittelijarutot</b> (napauta kaupunkia), <b>tekniikka</b> (EMP:t, aurinkomyrskyt, harmaa tahna) ja <b>geologia</b> (megajäristykset oikeilla siirroksilla, supertulivuoret). Meret ja rutot etenevät tuntien ja päivien kuluessa: nopeuta aikaa (1 h · 1 vrk · 1 kk sekunnissa). Kun maailma löytää rokotteen, mutatoi ruttosi näppäimellä <b>M</b>","help.note":"Fysiikka: yksinkertaistettu Collins ym. (2005) -törmäysskaalaus ja paineaallon kuutiojuuriskaalaus. Väkiluvut ovat arvioita.","help.go":"Aloitetaan kaaos","tm.title":"Aikakone","tm.model":"KRONOSIIRTOMOOTTORI MK.III","tm.desc":"Tohtorikin katuu joskus kraatteria. Valitse hetki aikajanalta, niin Aikakone tekee kaiken sen jälkeisen tapahtumattomaksi. Vain sinä muistat.","tm.timeline":"Aikajana","tm.pristine":"Koskematon Maa","tm.entry":"#{n} · {where}","tm.target":"Määränpää: {label}","tm.before":"ennen iskua #{n}","tm.engage":"Käynnistä","tm.cancel":"Pysy nykyhetkessä","tm.empty":"Aikajana on tylsän ehjä. Ei mitään peruttavaa.","tm.warp":"AJALLINEN SIIRTYMÄ KÄYNNISSÄ","readout.alt":"kork. {alt} km","menu.open":"Valikko","menu.daylight":"Ikuinen päivä","menu.sound":"Äänet","menu.install":"Asenna sovelluksena","quality.label":"Grafiikka","quality.auto":"Auto","quality.low":"Matala","quality.medium":"Keski","quality.high":"Korkea","log.quality":"Grafiikan laatu: <b>{q}</b>.","menu.export":"Tallenna maailma","menu.exportT":"Lataa tämä maailma tiedostoksi","menu.import":"Avaa maailma","menu.importT":"Korvaa tämä maailma tiedostosta","time.label":"Ajan nopeus (välilyönti = tauko)","time.pause":"Tauko","speed.0s":"1 s","speed.1s":"1 h","speed.2s":"1 vrk","speed.3s":"1 kk","speed.0t":"1 pelisekunti sekunnissa (reaaliaika)","speed.1t":"1 pelitunti sekunnissa","speed.2t":"1 pelivuorokausi sekunnissa","speed.3t":"1 pelikuukausi sekunnissa","speed.0":"reaaliajassa","speed.1":"tunnin sekunnissa","speed.2":"vuorokauden sekunnissa","speed.3":"kuukauden sekunnissa","time.clock":"T+{t}","log.speed":"Aika kulkee <b>{n}</b>.","log.paused":"Aika <b>pysäytetty</b>. Liekitkin pidättävät henkeään.","log.tsunami":"Tsunami iskee: <b>{city}</b> — {runup} m aalto, <b>{n}</b> hukkunutta","log.ice":"Jääkuu hajoaa: {where} — <b>{vol}</b> sulamisvettä, merenpinta kohti <b>{sea}</b>","log.boil":"Lämpökeihäs keittää: {where} — <b>{vol}</b> merta höyrystyy, merenpinta kohti <b>{sea}</b>","log.boilLand":"Lämpökeihäs tarvitsee avovettä, tohtori.","log.flooded":"Veden alle: <b>{city}</b> — <b>{n}</b> hukkunutta","log.steam":"Höyrykasvihuone: <b>{pct} %</b> ihmiskunnasta kypsyy","log.plague":"☣ <b>{name}</b> vapautettu: <b>{city}</b> — potilas nolla kävelee lentokentälle","log.plagueNobody":"Täällä ei ole ketään tartutettavaa, tohtori. Tähtää kaupunkiin.","log.plagueSpread":"☣ {name}: <b>{city}</b> — tartunta tuli kaupungista {from}","log.plagueCity":"☣ <b>{city}</b> on romahtanut ({name}) — sairaalat eivät enää toimi","log.plagueEnd":"☣ <b>{name}</b> on hiipunut. Kuolleita <b>{n}</b>.","log.plagueMax":"☣ Liikkeellä on jo {n} ruttoa – laboratorio ei ehdi uuteen ennen kuin jokin hiipuu.","log.plagueHint":"☣ Rutto etenee pelipäivissä – kokeile valikosta 1 vrk tai 1 kk sekunnissa","cat.tech":"Tekniikka – EMP:t, aurinkomyrskyt, harmaa tahna","cat.geo":"Geologia – megamaanjäristykset ja supertulivuoret","unit.kmDay":"{n} km/vrk","preset.starfish.name":"Starfish Prime","preset.starfish.blurb":"Yksi taistelukärki 400 km korkeudessa. Jokainen sähköverkko horisontin alla kuolee kerralla.","preset.darkness.name":"Valot pois","preset.darkness.blurb":"Sarja korkeita räjähdyksiä: kokonainen manner pimenee kuukausiksi.","preset.carrington.name":"Carringtonin myrsky","preset.carrington.blurb":"Tökkää aurinkoa. Kolmannes maailman muuntajista sulaa, revontulia tropiikissa.","preset.superflare.name":"Superroihu","preset.superflare.blurb":"Jokainen sähköverkko Maassa pettää. Sivilisaatio käynnistyy uudelleen kynttilänvalossa – jos käynnistyy.","preset.goo.name":"Harmaa tahna","preset.goo.blurb":"Itseään monistavia nanorobotteja. Hitaita, kärsivällisiä, eivätkä ne pysähdy rajoille.","preset.hungrygoo.name":"Ahne tahna","preset.hungrygoo.blurb":"Nopea kanta: manner viikossa. Vain syvä meri pysäyttää sen.","preset.quake8.name":"Se Iso","preset.quake8.blurb":"M8-megajäristys minne tahansa osoitat. Merellä se nostaa tsunamin.","preset.quake9.name":"Tōhoku ×2","preset.quake9.blurb":"M9,2: tuhannen kilometrin murtuma, kaupungit tasaisiksi, valtameren ylittävä aalto.","preset.quake10.name":"Mantereen repeämä","preset.quake10.blurb":"M10 – ei koskaan mitattu. Maa repeää kolmentuhannen kilometrin matkalta.","preset.vei7.name":"Tambora","preset.vei7.blurb":"VEI 7 -purkaus: pyroklastiset virrat, tuhkapeite, vuosi ilman kesää.","preset.vei8.name":"Supertulivuori","preset.vei8.blurb":"VEI 8, Toba tai Yellowstone: manner tuhkan alla ja tulivuoritalvi.","detail.emp":"Sähkökatko {r} räjähdyksen ympärillä","detail.flare":"{pct} % maailman sähköverkoista pettää","detail.goo":"Syö maata {v} km vuorokaudessa","detail.quake":"Murtuma {len} pitkä · {energy}","detail.volcano":"Tuhkaa {len} myötätuuleen · tulivuoritalvi","stat.blackout":"Sähkökatko","stat.indirect":"Kuolee myöhemmin","stat.goo":"Leviää","stat.gooAll":"Pysähtyy","stat.gooAllV":"syvään mereen","stat.rupture":"Murtuma","stat.shaking":"Raju tärinä","stat.caldera":"Kaldera","stat.pyro":"Pyroklastinen","stat.ash":"Tuhkapilvi","stat.sunlight":"Auringonvalo","log.emp":"⚡ EMP: <b>{where}</b> – sähköverkot kuolleet {r} säteellä. Miljoonat ilman vettä, lämpöä ja sairaaloita.","log.flare":"🌞 Aurinkomyrsky: <b>{pct} %</b> maailman sähköverkoista paloi. Revontulia kaikkialla.","log.goo":"🧪 Harmaa tahna vapautettu: <b>{where}</b>. Se syö {v} km vuorokaudessa.","log.gooEaten":"🧪 Tahna on syönyt <b>{n}</b> ihmistä ja {area} maata.","log.gooCity":"🧪 <b>{city}</b> on hävinnyt tahnan sisään.","log.quake":"💥 M{mag}-megajäristys: <b>{where}</b> – {len} pitkä murtuma","log.volcano":"🌋 Supertulivuori purkautuu: <b>{where}</b> – VEI {vei}","log.gooWater":"🧪 Nanorobotit hukkuvat mereen, tohtori. Vapauta ne maalle.","log.volcanoSnap":"🌋 Magma löysi kalderan <b>{name}</b> – lähimmän."},By={en:Yd,fi:Oy},$d="drchaos.lang",Zd=new Set;function zy(){try{const n=localStorage.getItem($d);if(n==="en"||n==="fi")return n}catch{}return typeof navigator<"u"&&navigator.language?.toLowerCase().startsWith("fi")?"fi":"en"}let us=zy();function zn(){return us}function Hy(n){if(n!==us){us=n;try{localStorage.setItem($d,n)}catch{}typeof document<"u"&&(document.documentElement.lang=n,nf()),Zd.forEach(t=>t(n))}}function Jd(n){Zd.add(n)}function W(n,t){const e=By[us][n]??Yd[n]??n;return t?Qd(e,t):e}function Qd(n,t){return n.replace(/\{(\w+)\}/g,(e,i)=>i in t?String(t[i]):e)}const tf=()=>us==="fi"?"fi-FI":"en-US";function te(n){return Math.round(n).toLocaleString(tf())}function fe(n,t=1){return n.toLocaleString(tf(),{minimumFractionDigits:t,maximumFractionDigits:t})}function Vi(n){const t=Math.abs(n);return t>=1e9?W("num.billion",{n:fe(n/1e9,t>=1e10?0:1)}):t>=1e6?W("num.million",{n:fe(n/1e6,t>=1e7?0:1)}):t>=1e4?te(Math.round(n/1e3)*1e3):te(n)}function ef(n,t){const e=n>=0?W("geo.N"):W("geo.S"),i=t>=0?W("geo.E"):W("geo.W");return`${fe(Math.abs(n),3)}°${e} ${fe(Math.abs(t),3)}°${i}`}function nf(n=document){n.querySelectorAll("[data-i18n]").forEach(t=>{t.textContent=W(t.dataset.i18n)}),n.querySelectorAll("[data-i18n-html]").forEach(t=>{t.innerHTML=W(t.dataset.i18nHtml)}),n.querySelectorAll("[data-i18n-title]").forEach(t=>{t.title=W(t.dataset.i18nTitle),t.setAttribute("aria-label",t.title)}),n.querySelectorAll("[data-i18n-placeholder]").forEach(t=>{t.placeholder=W(t.dataset.i18nPlaceholder)})}typeof document<"u"&&(document.documentElement.lang=us);function Vy(n){if(n<=1)return 0;let t=.9;for(let e=0;e<60;e++)t=1-Math.exp(-n*t);return t}const Gy=n=>Vy(n.r0)*n.ifr,Wy=300,Ky=12,lo=4,jy=18,qy=.07,Xy=.85;class Hs{constructor(t,e,i){this.name=t,this.strain=e,this.s=new Float64Array(i).fill(1),this.e=new Float64Array(i),this.i=new Float64Array(i),this.r=new Float64Array(i),this.dead=new Float64Array(i),this.firstAt=new Float64Array(i).fill(-1)}s;e;i;r;dead;firstAt;totalDead=0;overwhelmed=new Set;vax={prog:-1,doneAt:-1,gen:0,jabbed:0};stalled=!1;jabMark=0;citiesReached(){let t=0;for(const e of this.firstAt)e>=0&&t++;return t}get canMutate(){return this.vax.doneAt>=0}serialize(){const t=e=>Array.from(e,i=>+i.toPrecision(7));return{n:this.name,st:this.strain,s:t(this.s),e:t(this.e),i:t(this.i),r:t(this.r),d:t(this.dead),f:Array.from(this.firstAt),t:this.totalDead,o:[...this.overwhelmed],v:{...this.vax},vs:this.stalled,vm:this.jabMark}}static restore(t,e){const i=new Hs(t.n,t.st,e);return i.s.set(t.s.slice(0,e)),i.e.set(t.e.slice(0,e)),i.i.set(t.i.slice(0,e)),i.r.set(t.r.slice(0,e)),i.dead.set(t.d.slice(0,e)),i.firstAt.set(t.f.slice(0,e)),i.totalDead=t.t,i.overwhelmed=new Set(t.o),t.v&&(i.vax={...t.v}),i.stalled=!!t.vs,i.jabMark=t.vm??0,i}}class Yy{constructor(t){this.pop=t;const e=t.cities.reduce((a,s)=>a+s.pop0,0);this.nodes=t.cities.map(a=>({city:a,ruralShare:a.pop0/e}));const i=this.nodes.length;this.dead=new Float64Array(i),this.W=new Float32Array(i*i);for(let a=0;a<i;a++){let s=0;for(let r=0;r<i;r++){if(r===a)continue;const o=this.nodes[a].city,l=this.nodes[r].city,c=Math.acos(Math.max(-1,Math.min(1,o.dir.dot(l.dir))))*wt,u=Math.sqrt(o.pop0/1e6*(l.pop0/1e6))/Math.pow(c+300,.8),h=c<1e3?.05*(1-c/1e3)*Math.sqrt(l.pop0/1e6):0,d=u+h;this.W[a*i+r]=d,s+=d}for(let r=0;r<i;r++)this.W[a*i+r]/=s||1}}nodes;outbreaks=[];dead;totalDead=0;learned=0;W;clock=0;onSpread=()=>{};onOverwhelmed=()=>{};onBurnout=()=>{};onVaccineStart=()=>{};onVaccineStall=()=>{};onVaccine=()=>{};onVaccinated=()=>{};get strain(){return this.outbreaks.length?this.outbreaks[this.outbreaks.length-1].strain:null}get active(){return this.outbreaks.length>0&&this.infectedPersons()>=1}N(t){return this.nodes[t].city.alive+this.pop.ruralAlive*this.nodes[t].ruralShare}infectedPersons(t){let e=0;for(const i of t?[t]:this.outbreaks)for(let a=0;a<this.nodes.length;a++)e+=(i.e[a]+i.i[a])*this.N(a);return e}citiesReached(){let t=0;for(let e=0;e<this.nodes.length;e++)this.outbreaks.some(i=>i.firstAt[e]>=0)&&t++;return t}levels(t){let e=0;for(const i of this.outbreaks)e+=i.e[t]+i.i[t];return{sick:Math.min(1,e),dead:this.dead[t]/Math.max(1,this.dead[t]+this.N(t))}}nearest(t,e=1500){let i=-1,a=1/0;return this.nodes.forEach((s,r)=>{const o=s.city.dir,l=Math.acos(Math.max(-1,Math.min(1,o.x*t.x+o.y*t.y+o.z*t.z)))*wt;l<a&&s.city.alive>1e3&&(a=l,i=r)}),a<=e?i:-1}find(t){return this.outbreaks.find(e=>e.name===t)??null}release(t,e,i,a="plague"){let s=this.find(a);if(!s){if(this.outbreaks.length>=lo)return null;s=new Hs(a,{...t},this.nodes.length),this.outbreaks.push(s)}const r=this.N(e),o=Math.min(s.s[e],Ky/Math.max(r,1));return s.s[e]-=o,s.e[e]+=o,s.firstAt[e]<0&&(s.firstAt[e]=i,this.onSpread(this.nodes[e].city,null,s)),s}update(t,e){if(!this.outbreaks.length||t<=0)return 0;this.clock+=t;let i=0;const a=Math.min(1800,Math.max(Wy,t/24));for(;this.clock>=a;){this.clock-=a;for(const s of this.outbreaks)i+=this.step(s,a,e),this.vaccineStep(s,a,e)}for(const s of[...this.outbreaks])this.infectedPersons(s)<1&&(this.outbreaks.splice(this.outbreaks.indexOf(s),1),this.onBurnout(s));return this.outbreaks.length||(this.clock=0),i}step(t,e,i){const a=t.strain,s=this.nodes.length,r=e/3600,o=1/a.infectH,l=1/a.incubH,c=a.r0*o,u=.004+.06*a.travel,h=new Float64Array(s);for(let f=0;f<s;f++)h[f]=this.N(f);let d=0;for(let f=0;f<s;f++){if(h[f]<1)continue;let v=0,g=-1,m=0;const p=f*s;for(let A=0;A<s;A++){const D=this.W[p+A]*t.i[A];D>0&&(v+=D,D>m&&(m=D,g=A))}const _=t.dead[f]/Math.max(1,h[f]+t.dead[f]),M=1-.5*$y(.002,.03,_),x=c*M*((1-u)*t.i[f]+u*v);let C=Math.min(t.s[f],x*t.s[f]*r);const w=t.firstAt[f]>=0;if(!w){const A=C*h[f];A<1&&(Math.random()<A?C=Math.min(t.s[f],1/h[f]):C=0),C>0&&(t.firstAt[f]=i,this.onSpread(this.nodes[f].city,g>=0?this.nodes[g].city:null,t))}const T=t.e[f]*Math.min(1,l*r),R=t.i[f]*Math.min(1,o*r),S=R*a.ifr;t.s[f]-=C,t.e[f]+=C-T,t.i[f]+=T-R,t.r[f]+=R-S;const y=S*h[f];if(y>0){const A=this.nodes[f].city,D=A.alive/h[f];A.alive=Math.max(0,A.alive-y*D),this.pop.ruralAlive=Math.max(0,this.pop.ruralAlive-y*(1-D)),t.dead[f]+=y,t.totalDead+=y,this.dead[f]+=y,this.totalDead+=y,d+=y;const I=1/Math.max(1e-9,1-S);t.s[f]*=I,t.e[f]*=I,t.i[f]*=I,t.r[f]*=I,!t.overwhelmed.has(f)&&t.dead[f]>.1*(A.pop0+this.pop.ruralAlive*this.nodes[f].ruralShare)&&(t.overwhelmed.add(f),this.onOverwhelmed(A,t))}t.e[f]+t.i[f]<.25/h[f]&&w&&(t.r[f]+=t.e[f]+t.i[f],t.e[f]=t.i[f]=0)}return d}researchCapacity(){let t=0,e=0;for(let a=0;a<this.nodes.length;a++)this.outbreaks.some(s=>s.firstAt[a]>=0)&&(t++,this.outbreaks.some(s=>s.overwhelmed.has(a))&&e++);const i=t?1-e/t:1;return Math.pow(Math.min(1,this.pop.alive/Qi),3)*Math.max(.05,Math.min(1,i*.6+.4))}researchDays(t){return jy*Math.pow(.6,t.vax.gen)*Math.pow(.8,this.learned)}vaccineStep(t,e,i){const a=t.vax;if(a.prog<0){(t.citiesReached()>=3||t.totalDead>2e4)&&(a.prog=0,this.onVaccineStart(t));return}if(a.doneAt<0){const c=this.researchCapacity(),u=1+.9*Math.log10(1+t.totalDead/1e5);a.prog=Math.min(1,a.prog+e/(this.researchDays(t)*86400)*u*c),c<.08&&!t.stalled&&(t.stalled=!0,this.onVaccineStall(t)),a.prog>=1&&(a.doneAt=i,this.learned++,this.onVaccine(t));return}const s=e/86400,r=Math.min(1,(i-a.doneAt)/(3*86400));for(let c=0;c<this.nodes.length;c++){const u=this.nodes[c].city,h=Math.min(1,u.alive/Math.max(1,u.pop0))*(t.overwhelmed.has(c)?.3:1),d=Math.min(t.s[c],t.s[c]*qy*s*h*r);d<=0||(t.s[c]-=d,t.r[c]+=d,a.jabbed+=d*this.N(c))}const o=this.vaccinatedShare(t),l=[.25,.5,.75].filter(c=>c>t.jabMark&&o>=c).pop();l&&(t.jabMark=l,this.onVaccinated(l,t))}vaccinatedShare(t){let e=0;for(let i=0;i<this.nodes.length;i++)e+=this.N(i);return e>0?Math.min(1,t.vax.jabbed/e):0}mutable(){let t=null,e=-1;for(const i of this.outbreaks){if(!i.canMutate)continue;const a=this.infectedPersons(i);a>e&&(e=a,t=i)}return t}get canMutate(){return this.mutable()!==null}mutate(t=this.mutable(),e){if(!t||!t.canMutate)return null;const i=t.strain;t.strain={...i,r0:Math.min(18,i.r0*(1.08+Math.random()*.06)),ifr:Math.min(.95,i.ifr*(1.02+Math.random()*.08)),travel:Math.min(1,i.travel+.05)};for(let a=0;a<this.nodes.length;a++){const s=t.r[a]*Xy;t.r[a]-=s,t.s[a]+=s}return t.vax={prog:0,doneAt:-1,gen:t.vax.gen+1,jabbed:0},t.stalled=!1,t.jabMark=0,t.overwhelmed.clear(),e&&(t.name=e),t}hottest(t){let e=0,i=-1;for(let a=0;a<this.nodes.length;a++){const s=(t.e[a]+t.i[a])*this.N(a);s>i&&(i=s,e=a)}return e}setHinterlands(t){t.forEach((e,i)=>{this.nodes[i]&&(this.nodes[i].ruralShare=e)})}reset(){this.outbreaks=[],this.dead.fill(0),this.totalDead=0,this.learned=0,this.clock=0}serialize(){const t=e=>Array.from(e,i=>+i.toPrecision(7));return{v:2,o:this.outbreaks.map(e=>e.serialize()),d:t(this.dead),t:this.totalDead,l:this.learned}}restore(t,e="plague"){if(this.reset(),!t)return;const i=this.nodes.length;if("v"in t&&t.v===2){const r=t;this.outbreaks=r.o.map(o=>Hs.restore(o,i)),this.dead.set(r.d.slice(0,i)),this.totalDead=r.t,this.learned=r.l??0;return}const a=t;if(this.dead.set(a.d.slice(0,i)),this.totalDead=a.t,this.learned=a.v?.learned??0,!a.st)return;const s=new Hs(e,a.st,i);s.s.set(a.s.slice(0,i)),s.e.set(a.e.slice(0,i)),s.i.set(a.i.slice(0,i)),s.r.set(a.r.slice(0,i)),s.firstAt.set(a.f.slice(0,i));for(let r=0;r<i;r++)s.dead[r]=Math.max(0,(a.d[r]??0)-(a.w?.[r]??0));s.totalDead=s.dead.reduce((r,o)=>r+o,0),s.overwhelmed=new Set(a.o),a.v&&(s.vax={prog:a.v.prog,doneAt:a.v.doneAt,gen:a.v.gen,jabbed:a.v.jabbed}),s.stalled=!!a.vs,s.jabMark=a.vm??0,this.outbreaks=[s]}}function $y(n,t,e){const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)}const Zy={stony:3e3,iron:7800,comet:1e3,ice:917},Jy={stony:60,iron:15,comet:130,ice:120},wo=4184e12,Ds=19900;function Rh(n){const t=Zy[n.composition],e=n.diameterM,i=n.velocityKms*1e3,a=t*(4/3)*Math.PI*(e/2)**3,s=.5*a*i*i,r=s/wo,o=r*1e3,l=e<Jy[n.composition],c=n.composition==="iron"?.4:n.composition==="stony"?1:1.4,u=l?Math.min(60,50*Math.exp(-e/35)*c+2):0,h=Math.cbrt(o),d=S=>Math.sqrt(Math.max(0,S*S-u*u));let f=d(.65*h*(l?1.2:1)),v=d(3.2*h),g=d(.7*Math.pow(o,.41));const m=Math.max(.002*Math.cbrt(s)/1e3,.01),p=Math.log10(Math.max(r,1e-9)),_=vl((p-6)/3);g=g+(Ds-g)*Math.pow(_,1.3);const M=vl((p-8)/3);f=f+(Ds*.6-f)*M,v=Math.max(v,f*1.5);let x=0,C=0;if(!l){const A=Math.sin(Math.max(5,n.angleDeg)*Math.PI/180),I=1.161*Math.cbrt(t/2500)*Math.pow(e,.78)*Math.pow(i,.44)*Math.pow(9.81,-.22)*Math.cbrt(A)/1e3;C=I;const B=3.2;x=(I*1.25<B?I*1.25:1.17*Math.pow(I,1.13)/Math.pow(B,.13))/2}f=Math.min(f,Ds),g=Math.min(Math.max(g,x*1.5),Ds),v=Math.min(Math.max(v,f*1.2,g),Ds),f=Math.max(f,x*1.3);const w=.67*Math.log10(Math.max(s,1))-5.87,T=Math.min(900,90+60*Math.log10(1+r)),R=Math.min(.995,Math.pow(vl((p-4)/4.2),2));return{massKg:a,energyJ:s,energyMt:r,airburst:l,burstAltKm:u,craterR:x,transientKm:C,blastR:f,thermalR:g,lightR:v,fireballR:m,magnitude:w,fireLife:T,globalKill:R}}function vl(n){return Math.max(0,Math.min(1,n))}function Qy(n,t){if(!t||n.airburst||n.transientKm<=0)return{K:0,cap:0,reach:0};const e=n.transientKm*Math.cbrt(2500/1e3),i=Math.min(e/3,4)*1e3,a=e/2,s=i/2*a,r=i/2,o=Math.min(2e4,2.2*s/.5);return{K:s,cap:r,reach:o}}const Ch=[5e-4,.015,.5,12,50,200,3e3,1e5,1e8,1e10,1/0];function t1(n){for(let t=0;t<Ch.length;t++){const e=Ch[t];if(n<=e*1.5){const i=W(`cmp.${t}`),a=n/e;return a>.67||!isFinite(e)?W("cmp.approx",{x:i}):W("cmp.pct",{pct:fe(a*100,a<.1?1:0),x:i})}}return""}function e1(n){return n.globalKill>.2?5:n.blastR>60||n.globalKill>.01?4:n.blastR>4?3:n.blastR>.5||n.lightR>5?2:1}function ua(n){return n<.001?`${fe(n*1e6,1)} t TNT`:n<1?`${fe(n*1e3,1)} kt TNT`:n<1e3?`${fe(n,1)} Mt TNT`:n<1e6?`${fe(n/1e3,1)} Gt TNT`:n<1e9?`${fe(n/1e6,n<1e7?1:0)} Tt TNT`:`${fe(n/1e9,1)} Pt TNT`}function qe(n){return n<=0?"—":n<1?`${te(n*1e3)} m`:n<100?`${fe(n,1)} km`:`${te(n)} km`}function co(n){if(n<1e3)return`${te(n)} m`;const t=n/1e3;return`${fe(t,Number.isInteger(+t.toFixed(1))?0:1)} km`}function $r(n){return n==="emp"||n==="flare"||n==="goo"?"tech":n==="quake"||n==="volcano"?"geo":n}const Qe={diameterM:1,composition:"comet",velocityKms:0,angleDeg:90},Ec=[{id:"spark",kind:"rock",spec:{diameterM:8,composition:"stony",velocityKms:18,angleDeg:45}},{id:"window",kind:"rock",spec:{diameterM:20,composition:"stony",velocityKms:19,angleDeg:20}},{id:"forest",kind:"rock",spec:{diameterM:55,composition:"stony",velocityKms:15,angleDeg:40}},{id:"iron",kind:"rock",spec:{diameterM:50,composition:"iron",velocityKms:13,angleDeg:60}},{id:"city",kind:"rock",spec:{diameterM:150,composition:"stony",velocityKms:20,angleDeg:45}},{id:"region",kind:"rock",spec:{diameterM:450,composition:"stony",velocityKms:20,angleDeg:45}},{id:"country",kind:"rock",spec:{diameterM:1500,composition:"stony",velocityKms:20,angleDeg:45}},{id:"dino",kind:"rock",spec:{diameterM:1e4,composition:"stony",velocityKms:20,angleDeg:60}},{id:"wrecker",kind:"rock",spec:{diameterM:1e5,composition:"stony",velocityKms:25,angleDeg:70}},{id:"glacier",kind:"ice",spec:{diameterM:5e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"berg",kind:"ice",spec:{diameterM:15e4,composition:"ice",velocityKms:12,angleDeg:30}},{id:"europa",kind:"ice",spec:{diameterM:4e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"core",kind:"ice",spec:{diameterM:9e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"deluge",kind:"ice",spec:{diameterM:18e5,composition:"ice",velocityKms:12,angleDeg:30}},{id:"kettle",kind:"boil",spec:{diameterM:6e4,composition:"ice",velocityKms:0,angleDeg:90},depthM:100},{id:"cauldron",kind:"boil",spec:{diameterM:6e5,composition:"ice",velocityKms:0,angleDeg:90},depthM:500},{id:"seaboil",kind:"boil",spec:{diameterM:2e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:3e3},{id:"oceanboil",kind:"boil",spec:{diameterM:6e6,composition:"ice",velocityKms:0,angleDeg:90},depthM:4e3},{id:"planetboil",kind:"boil",spec:{diameterM:2e7,composition:"ice",velocityKms:0,angleDeg:90},depthM:11e3},{id:"sniffles",kind:"plague",spec:Qe,strain:{r0:2.5,ifr:.001,travel:.35,incubH:12,infectH:36}},{id:"redcough",kind:"plague",spec:Qe,strain:{r0:4,ifr:.02,travel:.5,incubH:10,infectH:30}},{id:"greyfever",kind:"plague",spec:Qe,strain:{r0:6,ifr:.15,travel:.6,incubH:8,infectH:24}},{id:"nightbloom",kind:"plague",spec:Qe,strain:{r0:9,ifr:.45,travel:.8,incubH:6,infectH:20}},{id:"omega",kind:"plague",spec:Qe,strain:{r0:14,ifr:.9,travel:1,incubH:4,infectH:16}},{id:"starfish",kind:"emp",spec:Qe,power:1500},{id:"darkness",kind:"emp",spec:Qe,power:3200},{id:"carrington",kind:"flare",spec:Qe,power:.35},{id:"superflare",kind:"flare",spec:Qe,power:1},{id:"goo",kind:"goo",spec:Qe,power:120},{id:"hungrygoo",kind:"goo",spec:Qe,power:1200},{id:"quake8",kind:"quake",spec:Qe,power:8},{id:"quake9",kind:"quake",spec:Qe,power:9.2},{id:"quake10",kind:"quake",spec:Qe,power:10},{id:"vei7",kind:"volcano",spec:Qe,power:7},{id:"vei8",kind:"volcano",spec:Qe,power:8}],Jn=n=>Ec.filter(t=>$r(t.kind)===n);function i1(n){return{diameterM:Math.round(Math.min(400,Math.max(60,n*.002))),composition:"ice",velocityKms:12,angleDeg:30}}function Vs(n){const t=n/1e3;return{r:Math.min(2600,Math.max(90,t*2.4)),life:86400*(1.5+2*Math.log10(Math.max(1,t/10)))}}const n1=1335e6,a1=1e12*(226e4+4186*85),Gs={waterKm3:0,massKg:0,energyJ:0,energyMt:0,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:0,lightR:0,fireballR:0,magnitude:0,fireLife:0,globalKill:0};function s1(n){const t=Math.pow(10,.59*n-2.44),e=Math.pow(10,1.5*n+4.8);return{...Gs,kind:"quake",energyJ:e,energyMt:e/wo,magnitude:n,lengthKm:t,thermalR:t*.3+30,lightR:t*1.5+150,fireLife:3600*12}}function r1(n){return{K:1e3*Math.pow(10,n-9),cap:40*Math.pow(10,.3*(n-9)),reach:Math.min(2e4,3e3*Math.pow(10,.5*(n-8)))}}function o1(n){const t=Math.pow(10,n-8),e=1e19*Math.pow(10,1.2*(n-7));return{...Gs,kind:"volcano",energyJ:e,energyMt:e/wo,magnitude:5+n*.4,craterR:35*Math.pow(t,.33),blastR:120*Math.pow(t,.35),thermalR:220*Math.pow(t,.35),lightR:500*Math.pow(t,.3),fireLife:86400*3,lengthKm:1800*Math.pow(t,.3),dustTau:1*Math.pow(t,.8)}}function Ph(n,t,e=0,i,a=0){if(n==="quake")return s1(a||9);if(n==="volcano")return o1(a||8);if(n==="emp")return{...Gs,kind:n,energyMt:a>2e3?10:1.4,burstAltKm:400,blackout:a,lightR:a,indirect:.012};if(n==="flare")return{...Gs,kind:n,blackout:a,indirect:.004+.02*a};if(n==="goo")return{...Gs,kind:n,gooSpeed:a};if(n==="plague")return{kind:n,waterKm3:0,massKg:0,energyJ:0,energyMt:0,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:0,lightR:0,fireballR:0,magnitude:0,fireLife:0,globalKill:0,toll:i?Gy(i):0};if(n==="ice")return{...Rh(i1(t.diameterM)),kind:n,waterKm3:Math.PI/6*(t.diameterM/1e3)**3*.917};if(n==="boil"){const s=t.diameterM/2e3,r=Math.min(n1,Math.PI*s*s*(e/1e3)*(s>500?.7:1)),o=r*a1,l=Math.min(.995,Math.pow(r/2e8,.8));return{kind:n,waterKm3:-r,massKg:r*1e12,energyJ:o,energyMt:o/wo,airburst:!1,burstAltKm:0,craterR:0,transientKm:0,blastR:0,thermalR:s,lightR:s*1.3,fireballR:0,magnitude:0,fireLife:3600*(2+Math.log10(1+r)*.6),globalKill:l}}return{...Rh(t),kind:n,waterKm3:0}}function l1(n,t){if(n.kind==="rock")return e1(n);if(n.kind==="emp")return(n.blackout??0)>2500?4:3;if(n.kind==="flare")return(n.blackout??0)>.6?4:3;if(n.kind==="goo")return(n.gooSpeed??0)>500?5:4;if(n.kind==="quake")return n.magnitude>=9.8?5:n.magnitude>=9?4:3;if(n.kind==="volcano")return n.magnitude>=8?5:4;if(n.kind==="plague"){const a=n.toll??0;return a<1e-4?1:a<.01?2:a<.1?3:a<.5?4:5}const e=Math.abs(t),i=e<.5?1:e<5?2:e<50?3:e<500?4:5;return Math.max(i,n.globalKill>.2?5:n.globalKill>.01?4:1)}const xl=n=>W(`preset.${n}.name`),Lh=n=>W(`preset.${n}.blurb`),c1=[{name:"Japan Trench",pts:[[35,141.5],[38,143.5],[41,144]]},{name:"Nankai Trough",pts:[[32.5,132],[33.5,136],[34.5,138.5]]},{name:"Kuril–Kamchatka",pts:[[43,147],[47,153],[52,159],[56,163]]},{name:"Aleutian Trench",pts:[[56,-154],[54,-162],[51.5,-172],[51,179],[52,172]]},{name:"Cascadia",pts:[[40.5,-124.8],[44,-125],[48.5,-126]]},{name:"San Andreas",pts:[[33.5,-116],[35,-119.5],[36.8,-121.8],[38.5,-123.3],[40.2,-124.2]]},{name:"Central America Trench",pts:[[7.5,-83],[12.5,-89],[15.5,-95],[18.5,-104]]},{name:"Peru–Chile Trench",pts:[[-4,-81.5],[-15,-76],[-20,-71],[-33,-72.5],[-45,-76]]},{name:"Sunda Megathrust",pts:[[14,93],[5,94.5],[-2,99],[-8,107],[-10.5,118]]},{name:"Himalayan Front",pts:[[26.5,88],[27.5,85],[29,81],[33,74]]},{name:"North Anatolian Fault",pts:[[40.7,29.5],[40.8,33],[40.3,37],[39.7,40.5]]},{name:"Hellenic Arc",pts:[[36.5,20.5],[34.8,24.5],[35.5,28]]},{name:"Philippine Trench",pts:[[6,127],[10,126.5],[14,124.5]]},{name:"Tonga–Kermadec",pts:[[-15,-173],[-23,-175],[-35,-178.5]]},{name:"Alpine Fault",pts:[[-44,168.5],[-42.5,171.5]]},{name:"Makran",pts:[[25,58],[24.8,62],[24.5,66]]},{name:"Caribbean",pts:[[18.3,-77],[18.5,-73],[19.3,-66],[17,-61.5]]}],u1=[{name:"Yellowstone",lat:44.43,lon:-110.67},{name:"Toba",lat:2.6,lon:98.83},{name:"Campi Flegrei",lat:40.83,lon:14.14},{name:"Taupō",lat:-38.8,lon:175.9},{name:"Long Valley",lat:37.7,lon:-118.87},{name:"Aira",lat:31.6,lon:130.7},{name:"Tambora",lat:-8.25,lon:118},{name:"Santorini",lat:36.4,lon:25.4},{name:"Valles",lat:35.87,lon:-106.57},{name:"Kikai",lat:30.78,lon:130.28},{name:"Laacher See",lat:50.41,lon:7.27},{name:"Changbaishan",lat:41.99,lon:128.08},{name:"Cerro Galán",lat:-25.95,lon:-66.92},{name:"Katla",lat:63.63,lon:-19.05},{name:"Krakatoa",lat:-6.1,lon:105.42},{name:"Pinatubo",lat:15.14,lon:120.35},{name:"Kilimanjaro",lat:-3.07,lon:37.35}],ga=Math.PI/180;function af(n,t,e,i){const a=n*ga,s=e*ga,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-t)*ga/2)**2;return 2*6371*Math.asin(Math.min(1,Math.sqrt(r)))}function h1(n,t,e,i){const a=n*ga,s=e*ga,r=(i-t)*ga;return Math.atan2(Math.sin(r)*Math.cos(s),Math.cos(a)*Math.sin(s)-Math.sin(a)*Math.cos(s)*Math.cos(r))}function d1(n,t,e=700){let i=null;for(const a of c1)for(let s=0;s<a.pts.length-1;s++){const[r,o]=a.pts[s],[l,c]=a.pts[s+1],u=h1(r,o,l,c);for(let h=0;h<=20;h++){const d=h/20;let f=c-o;f>180?f-=360:f<-180&&(f+=360);const v=r+(l-r)*d,g=o+f*d,m=af(n,t,v,g);m<e&&(!i||m<i.d)&&(i={lat:v,lon:(g+540)%360-180,bearing:u,name:a.name,d:m})}}return i?{lat:i.lat,lon:i.lon,bearing:i.bearing,name:i.name}:null}function f1(n,t,e=900){let i=null,a=e;for(const s of u1){const r=af(n,t,s.lat,s.lon);r<a&&(a=r,i=s)}return i}function p1(n){const t=Math.abs(n);return(t<30||t>62?265:85)*ga+(Math.random()-.5)*.7}const Tt=720,xe=360,ci=180/xe,Ws=Math.PI/180,yl=Math.PI*wt/180,uo=6e4,m1=.015,Qn=4,oe=1440,Si=720,g1=[[41.1,29.05,-35],[40.95,28.9,-35],[40.25,26.45,-60],[40,26.2,-60],[35.95,-5.6,-280],[35.95,-5.85,-280],[55.9,12.7,-8],[55.3,10.9,-18],[54.9,10.4,-18],[12.6,43.4,-137],[12.75,43.3,-137],[45.3,36.6,-5],[1.3,103.8,-25]];class $c{elev=new Float32Array(Tt*xe);pop=new Float32Array(Tt*xe);hypsoH=new Float32Array(0);hypsoP=new Float32Array(0);subStart=new Int32Array(Tt*xe+1);subElev=new Float32Array(0);subPop=new Float32Array(0);tsuTex;basinE=new Float32Array(oe*Si);basinTex;basinData=new Uint8Array(oe*Si);basinLevel=NaN;tsuData=new Uint16Array(Tt*xe*Qn*2);slotIds=new Int32Array(Qn).fill(-1);nextSlot=0;slotT=new Array(Qn).fill(null);slotX=new Array(Qn).fill(null);constructor(){const t=fa.toHalfFloat(uo);for(let e=0;e<this.tsuData.length;e+=2)this.tsuData[e]=t;this.tsuTex=new Pi(this.tsuData,Tt,xe*Qn,$s,gi),this.tsuTex.magFilter=this.tsuTex.minFilter=Ne,this.tsuTex.wrapS=Hn,this.tsuTex.needsUpdate=!0,this.basinData.fill(255),this.basinTex=new Pi(this.basinData,oe,Si,fs,Di),this.basinTex.magFilter=this.basinTex.minFilter=Ne,this.basinTex.wrapS=Hn,this.basinTex.needsUpdate=!0}static async build(t,e){const i=new $c,a=3,s=1<<a,r=new Array(s*s).fill(null);await Promise.all(Array.from({length:s*s},(g,m)=>t.load(a,m%s,Math.floor(m/s)).then(p=>{r[m]=p}).catch(()=>{})));const o=(g,m)=>{const p=Math.max(-85,Math.min(85,g))*Ws,_=(m+180)/360*s,M=(1-Math.log(Math.tan(p)+1/Math.cos(p))/Math.PI)/2*s,x=Math.min(s-1,Math.max(0,Math.floor(_))),C=Math.min(s-1,Math.max(0,Math.floor(M))),w=r[C*s+x];if(!w)return 0;const T=Math.round(Math.sqrt(w.length)),R=Math.min(T-1,Math.floor((_-x)*T)),S=Math.min(T-1,Math.floor((M-C)*T));return w[S*T+R]};for(let g=0;g<xe;g++){const m=90-(g+.5)*ci;for(let p=0;p<Tt;p++){const _=-180+(p+.5)*ci;i.elev[g*Tt+p]=o(m,_)}}const l=180/Si;for(let g=0;g<Si;g++)for(let m=0;m<oe;m++){let p=1/0;for(let _=0;_<3;_++)for(let M=0;M<3;M++){const x=o(90-(g+(_+.5)/3)*l,-180+(m+(M+.5)/3)*l);x<p&&(p=x)}i.basinE[g*oe+m]=p}for(const[g,m,p]of g1){const _=Math.floor((90-g)/l),M=Math.floor((m+180)/l);for(let x=-1;x<=1;x++)for(let C=-1;C<=1;C++){const w=(_+x)*oe+(M+C+oe)%oe;i.basinE[w]=Math.min(i.basinE[w],p)}}const c=Fe/Tt,u=[],h=[];let d=0;for(let g=0;g<xe;g++)for(let m=0;m<Tt;m++){const p=g*Tt+m;i.subStart[p]=u.length;for(let _=g*c;_<(g+1)*c;_++){const M=90-(_+.5)*180/dn;for(let x=m*c;x<(m+1)*c;x++){const C=e.peopleIn(_,x);if(C<=0)continue;const w=-180+(x+.5)*360/Fe;u.push(Math.max(.5,o(M,w))),h.push(C),i.pop[p]+=C,d+=C}}}i.subStart[Tt*xe]=u.length,i.subElev=Float32Array.from(u),i.subPop=Float32Array.from(h);const f=Array.from(u.keys()).sort((g,m)=>u[g]-u[m]);i.hypsoH=Float32Array.from(f,g=>u[g]);let v=0;return i.hypsoP=Float32Array.from(f,g=>(v+=h[g])/Math.max(1,d)),i}peopleBelow(t,e){let i=0;for(let a=this.subStart[t];a<this.subStart[t+1];a++)this.subElev[a]<e&&(i+=this.subPop[a]);return i}updateBasins(t){const e=this.basinE,i=this.basinData;i.fill(0);const a=new Int32Array(oe*Si);let s=0,r=0;const o=180/Si;for(const[c,u]of[[0,-150],[-30,-20],[-40,80]]){const h=Math.floor((90-c)/o)*oe+Math.floor((u+180)/o);e[h]<t&&!i[h]&&(i[h]=255,a[r++]=h)}for(;s<r;){const c=a[s++],u=Math.floor(c/oe),h=c-u*oe;for(let d=0;d<4;d++){const f=d===0?u-1:d===1?u+1:u;if(f<0||f>=Si)continue;const v=d===2?(h+oe-1)%oe:d===3?(h+1)%oe:h,g=f*oe+v;i[g]||e[g]>=t||(i[g]=255,a[r++]=g)}}const l=Uint8Array.from(i);for(let c=0;c<oe*Si;c++){if(i[c])continue;const u=Math.floor(c/oe),h=c-u*oe;(u>0&&i[c-oe]||u<Si-1&&i[c+oe]||i[u*oe+(h+1)%oe]||i[u*oe+(h+oe-1)%oe])&&(l[c]=255)}i.set(l),this.basinLevel=t,this.basinTex.needsUpdate=!0}oceanReaches(t,e){if(Number.isNaN(this.basinLevel))return!0;const i=180/Si,a=Math.min(Si-1,Math.max(0,Math.floor((90-t)/i))),s=(Math.floor((e+180)/i)%oe+oe)%oe;return this.basinData[a*oe+s]>0}popBelow(t){const e=this.hypsoH;if(t<=0||!e.length)return 0;let i=0,a=e.length;for(;i<a;){const s=i+a>>1;e[s]<t?i=s+1:a=s}return i===0?0:this.hypsoP[i-1]}travel(t,e,i){const a=Tt*xe,s=this.elev,r=new Float64Array(a).fill(1/0),o=new Float32Array(a),l=new Uint8Array(a);for(let g=0;g<a;g++)l[g]=s[g]<i-1?1:0;const c=g=>l[g]?Math.sqrt(9.81*Math.max(30,i-s[g]))/1e3:m1,u=new v1(a),h=Math.floor((90-t)/ci),d=Math.floor((e+180)/ci);for(let g=-3;g<=3;g++)for(let m=-3;m<=3;m++){const p=h+g;if(p<0||p>=xe)continue;const _=((d+m)%Tt+Tt)%Tt,M=p*Tt+_,x=sf(t,e,90-(p+.5)*ci,-180+(_+.5)*ci);if(x>120||!l[M])continue;const C=x/.2;C<r[M]&&(r[M]=C,u.push(M,C))}const f=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(;u.size;){const g=u.pop();if(u.last>r[g])continue;const m=r[g],p=Math.floor(g/Tt),_=g%Tt,M=90-(p+.5)*ci,x=Math.max(.02,Math.cos(M*Ws)),C=c(g);for(const[w,T]of f){const R=p+T;if(R<0||R>=xe)continue;const S=(_+w+Tt)%Tt,y=R*Tt+S;if(!l[g]&&l[y])continue;const A=w*ci*yl*x,D=T*ci*yl,I=Math.hypot(A,D),B=m+I/(.5*(C+c(y)));B<r[y]&&(r[y]=B,o[y]=l[y]?0:o[g]+I,u.push(y,B))}}const v=new Float32Array(a);for(let g=0;g<a;g++)v[g]=Math.min(uo,r[g]/60);return{T:v,x:o}}addTsunami(t,e,i,a){const{T:s,x:r}=this.travel(e,i,a),o=this.nextSlot;this.nextSlot=(o+1)%Qn,this.slotIds[o]=t,this.slotT[o]=s,this.slotX[o]=r;const l=o*Tt*xe*2;for(let c=0;c<Tt*xe;c++)this.tsuData[l+c*2]=fa.toHalfFloat(s[c]),this.tsuData[l+c*2+1]=fa.toHalfFloat(Math.min(6e4,r[c]));return this.tsuTex.needsUpdate=!0,{T:s,x:r}}prune(t){for(let e=0;e<Qn;e++)this.slotIds[e]>=0&&!t(this.slotIds[e])&&(this.slotIds[e]=-1,this.slotT[e]=this.slotX[e]=null)}at(t,e,i,a){const s=Math.min(xe-1,Math.max(0,Math.floor((90-i)/ci))),r=(Math.floor((a+180)/ci)%Tt+Tt)%Tt;return{t:t[s*Tt+r],x:e[s*Tt+r]}}cellLat(t){return 90-(Math.floor(t/Tt)+.5)*ci}cellLon(t){return-180+(t%Tt+.5)*ci}cellKm(t){return ci*yl}}function Dh(n,t){return n*Math.exp(-t/Math.max(.5,n*.15))}function Ih(n,t){const e=t*60*.2;return e<=0?1:Math.min(1,(n/e)**2)}function sf(n,t,e,i){const a=n*Ws,s=e*Ws,r=Math.sin((s-a)/2)**2+Math.cos(a)*Math.cos(s)*Math.sin((i-t)*Ws/2)**2;return 2*wt*Math.asin(Math.min(1,Math.sqrt(r)))}class v1{k;v;size=0;last=0;constructor(t){this.k=new Int32Array(t*4),this.v=new Float64Array(t*4)}push(t,e){if(this.size>=this.k.length){const a=new Int32Array(this.k.length*2);a.set(this.k),this.k=a;const s=new Float64Array(this.v.length*2);s.set(this.v),this.v=s}let i=this.size++;for(;i>0;){const a=i-1>>1;if(this.v[a]<=e)break;this.k[i]=this.k[a],this.v[i]=this.v[a],i=a}this.k[i]=t,this.v[i]=e}pop(){const t=this.k[0];this.last=this.v[0];const e=this.k[--this.size],i=this.v[this.size];let a=0;for(;;){let s=2*a+1;if(s>=this.size||(s+1<this.size&&this.v[s+1]<this.v[s]&&s++,this.v[s]>=i))break;this.k[a]=this.k[s],this.v[a]=this.v[s],a=s}return this.k[a]=e,this.v[a]=i,t}}const Or=4,Wa=6e4,Rn=180/xe,x1=Math.PI*wt/180,y1=Math.PI/180;class M1{constructor(t,e,i){this.field=t,this.pop=e,this.onCity=i,this.data.fill(fa.toHalfFloat(Wa)),this.tex=new Pi(this.data,Tt,xe*Or,fs,gi),this.tex.magFilter=this.tex.minFilter=Ne,this.tex.wrapS=Hn,this.tex.needsUpdate=!0}goos=[];tex;data=new Uint16Array(Tt*xe*Or);slotIds=new Int32Array(Or).fill(-1);get count(){return this.goos.length}add(t,e,i=0){const a=this.field,s=Tt*xe,r=new Float32Array(s).fill(Wa),o=A=>a.elev[A]>-200,l=Math.min(xe-1,Math.max(0,Math.floor((90-t.lat)/Rn))),c=(Math.floor((t.lon+180)/Rn)%Tt+Tt)%Tt,u=new Int32Array(s*4),h=new Float32Array(s*4);let d=0;const f=(A,D)=>{let I=d++;for(;I>0;){const B=I-1>>1;if(h[B]<=D)break;u[I]=u[B],h[I]=h[B],I=B}u[I]=A,h[I]=D},v=()=>{const A=u[0],D=h[0],I=u[--d],B=h[d];let j=0;for(;;){let H=2*j+1;if(H>=d||(H+1<d&&h[H+1]<h[H]&&H++,h[H]>=B))break;u[j]=u[H],h[j]=h[H],j=H}return u[j]=I,h[j]=B,[A,D]},g=l*Tt+c;r[g]=0,f(g,0);const m=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(;d>0&&d<u.length-8;){const[A,D]=v();if(D>r[A])continue;const I=Math.floor(A/Tt),B=A-I*Tt,j=Math.max(.02,Math.cos((90-(I+.5)*Rn)*y1));for(const[H,J]of m){const G=I+J;if(G<0||G>=xe)continue;const it=G*Tt+(B+H+Tt)%Tt;if(!o(it))continue;const nt=D+Math.hypot(H*j,J)*Rn*x1;nt<r[it]&&(r[it]=nt,f(it,nt))}}const p=[];for(let A=0;A<s;A++)r[A]<Wa&&a.pop[A]>0&&p.push(A);p.sort((A,D)=>r[A]-r[D]);const _=Int32Array.from(p),M=(A,D)=>{const I=Math.min(xe-1,Math.max(0,Math.floor((90-A)/Rn)));return r[I*Tt+(Math.floor((D+180)/Rn)%Tt+Tt)%Tt]},x=this.pop.cities.map(A=>({city:A,d:M(A.lat,A.lon)})).filter(A=>A.d<Wa).sort((A,D)=>A.d-D.d),C=new Float32Array(s);for(const A of this.pop.cities){const D=Math.min(xe-1,Math.max(0,Math.floor((90-A.lat)/Rn)));C[D*Tt+(Math.floor((A.lon+180)/Rn)%Tt+Tt)%Tt]+=A.pop0}let w=0;for(;w<_.length&&r[_[w]]<=i;)w++;let T=0;for(;T<x.length&&x[T].d<=i;)T++;const R=this.freeSlot(),S={impactId:t.id,speed:e,t0:t.t0,dist:r,order:_,next:w,cityIn:C,cities:x,nextCity:T,slot:R};this.goos.push(S),this.slotIds[R]=t.id;const y=R*Tt*xe;for(let A=0;A<s;A++)this.data[y+A]=fa.toHalfFloat(Math.min(Wa,r[A]));this.tex.needsUpdate=!0}freeSlot(){for(let i=0;i<Or;i++)if(this.slotIds[i]<0)return i;const t=this.goos.reduce((i,a)=>a.slot>=0&&(!i||a.t0<i.t0)?a:i,null),e=t.slot;return t.slot=-1,e}reach(t,e){const i=this.goos.find(a=>a.impactId===t);return i?Math.max(0,(e-i.t0)/86400*i.speed):0}update(t,e){let i=0;const a=this.pop.ruralShare();for(const s of[...this.goos]){if(!e(s.impactId)){this.remove(s);continue}const r=Math.max(0,(t-s.t0)/86400*s.speed);for(;s.next<s.order.length&&s.dist[s.order[s.next]]<=r;){const o=s.order[s.next++],l=Math.min(this.pop.ruralAlive,Math.max(0,this.field.pop[o]-s.cityIn[o])*a);this.pop.ruralAlive-=l,i+=l}for(;s.nextCity<s.cities.length&&s.cities[s.nextCity].d<=r;){const o=s.cities[s.nextCity++].city;o.alive>0&&(i+=o.alive,o.alive=0,this.onCity(o,s.impactId))}}return i}remove(t){if(this.goos.splice(this.goos.indexOf(t),1),t.slot>=0){this.slotIds[t.slot]=-1;const e=t.slot*Tt*xe;this.data.fill(fa.toHalfFloat(Wa),e,e+Tt*xe),this.tex.needsUpdate=!0}}clear(){for(const t of[...this.goos])this.remove(t)}}const _1=.2,Uh=2.2,Nh=.55,Fh=80;class b1{constructor(t,e){this.pop=t,this.onHit=e}pending=[];rural=[];seaLevel=()=>0;field=null;async onImpact(t){if(t.tsuK<=0)return;const e=this.seaLevel(),i=this.field?this.field.addTsunami(t.id,t.lat,t.lon,e):null,a=je(t.lat,t.lon,1),s=[];let r=0;for(const o of this.pop.cities){const l=Math.acos(Math.max(-1,Math.min(1,a.dot(o.dir))))*wt;if(l>t.tsuReach||l<t.blastR*.5)continue;let c=Uh*Math.min(t.tsuK/Math.max(l,.5),t.tsuCap),u=t.t0+l/_1;if(i&&this.field){const h=this.field.at(i.T,i.x,o.lat,o.lon);if(h.t>=uo)continue;c=Dh(c*Ih(l,h.t),Math.max(0,h.x-Fh)),u=t.t0+h.t*60}c<1||s.push(this.exposure(o,c).then(h=>{if(h<=0)return;const d=Math.min(.95,h*Nh);r+=o.alive*d,this.pending.push({impactId:t.id,city:o,at:u,frac:d,runup:c})}).catch(()=>{}))}await Promise.all(s),i&&this.field&&this.ruralDeaths(t,i.T,i.x,e,r)}ruralDeaths(t,e,i,a,s){const r=this.field,o=this.pop.ruralShare(),l=new Map;let c=0;for(let h=0;h<e.length;h++){if(r.pop[h]<=0||e[h]>=uo)continue;const f=r.cellLat(h),v=r.cellLon(h),g=sf(t.lat,t.lon,f,v);if(g>t.tsuReach)continue;const m=Uh*Math.min(t.tsuK/Math.max(g,.5),t.tsuCap)*Ih(g,e[h]);if(m<1)continue;const p=Dh(m,Math.max(0,i[h]-Fh));if(p<.5)continue;const _=r.peopleBelow(h,a+p)-(a>0?r.peopleBelow(h,a):0);if(_<=0)continue;const M=_*o*Nh,x=Math.round(e[h]/10);l.set(x,(l.get(x)??0)+M),c+=M}const u=c>0?Math.max(0,c-s)/c:0;for(const[h,d]of l)d*u>=1&&this.rural.push({impactId:t.id,at:t.t0+h*600,n:d*u})}async exposure(t,e){const i=Math.max(t.radiusKm,4),a=Math.cos(t.lat*Math.PI/180),s=Math.max(6,Math.min(11,Math.floor(Math.log2(40075*a/(2.6*i))))),r=await Wd(t.lat,t.lon,s),o=this.seaLevel(),l=14;let c=0,u=0,h=0;for(let d=0;d<l;d++)for(let f=0;f<l;f++){const v=d/(l-1)*2-1,g=f/(l-1)*2-1,m=Math.hypot(v,g);if(m>1.25)continue;const p=t.lat+g*i*1.25/111.2,_=t.lon+v*i*1.25/(111.2*Math.max(.05,a)),M=Kd(r,p,_);if(M<o-3||M===0&&o>=0){h++;continue}m>1||(c++,M<o+e&&u++)}return h===0||c===0?0:u/c}update(t,e){let i=0;if(this.rural.length)for(let a=this.rural.length-1;a>=0;a--){const s=this.rural[a];if(s.at>t)continue;this.rural.splice(a,1);const r=e(s.impactId);if(!r)continue;const o=Math.round(Math.min(this.pop.ruralAlive,s.n));this.pop.ruralAlive-=o,i+=o,r.tsunamiRural=(r.tsunamiRural??0)+o}if(!this.pending.length)return i;for(this.pending.sort((a,s)=>a.at-s.at);this.pending.length&&this.pending[0].at<=t;){const a=this.pending.shift(),s=e(a.impactId);if(!s)continue;const r=Math.round(a.city.alive*a.frac);a.city.alive-=r,s.tsunamiHits={...s.tsunamiHits??{},[a.city.name]:a.frac},r>0&&this.onHit(a.city,r,a.runup,s)}return i}clear(){this.pending=[],this.rural=[]}}const rf=51e7,S1=1335e6,w1=[[-11e3,-7e3,.2],[-7e3,-6e3,1.1],[-6e3,-5e3,16.3],[-5e3,-4e3,23.3],[-4e3,-3e3,13.8],[-3e3,-2e3,4.6],[-2e3,-1e3,3],[-1e3,-200,3],[-200,-100,1.5],[-100,0,4],[0,100,3.5],[100,200,3.5],[200,500,6.5],[500,1e3,7.4],[1e3,2e3,4.5],[2e3,3e3,2.2],[3e3,4e3,1.1],[4e3,5e3,.4],[5e3,6e3,.08],[6e3,9e3,.02]],es=-11e3,of=9e3,Ya=5;function E1(n){let t=0;for(const[e,i,a]of w1)t+=a*Math.min(1,Math.max(0,(n-e)/(i-e)));return t/100}const is=(of-es)/Ya+1,mi=new Float64Array(is);{const n=(0-es)/Ya,t=i=>rf*E1(i)*(Ya/1e3);for(let i=n+1;i<is;i++)mi[i]=mi[i-1]+t(es+(i-.5)*Ya);for(let i=n-1;i>=0;i--)mi[i]=mi[i+1]-t(es+(i+.5)*Ya);const e=S1/-mi[0];for(let i=0;i<is;i++)mi[i]*=e}function Ks(n){if(n<=mi[0])return es;if(n>=mi[is-1])return of+(n-mi[is-1])/rf*1e3;let t=0,e=is-1;for(;e-t>1;){const i=t+e>>1;mi[i]<=n?t=i:e=i}return es+(t+(n-mi[t])/(mi[e]-mi[t]))*Ya}const Ml=[[0,0],[10,.11],[50,.25],[100,.33],[200,.45],[500,.68],[1e3,.84],[2e3,.95],[3e3,.99],[5e3,1]];function T1(n){if(n<=0)return 0;for(let t=1;t<Ml.length;t++){const[e,i]=Ml[t];if(n<=e){const[a,s]=Ml[t-1];return s+(i-s)*(n-a)/(e-a)}}return 1}const A1=2*3600,k1=7;class R1{targetKm3=0;currentKm3=0;level=0;get targetLevel(){return Ks(this.targetKm3)}get settling(){return this.targetKm3!==this.currentKm3}add(t){this.targetKm3+=t}snap(t=this.targetKm3){this.targetKm3=t,this.currentKm3=t,this.level=Ks(t)}update(t,e=0){if(t<=0||this.currentKm3===this.targetKm3)return;const i=this.targetKm3-this.currentKm3,a=Math.max(t/A1,e/k1),s=this.currentKm3+i*(1-Math.exp(-a));this.currentKm3=Math.abs(this.targetKm3-s)<Math.max(1,Math.abs(this.targetKm3)*.005)?this.targetKm3:s,this.level=Ks(this.currentKm3)}}function ho(n){const t=n>.05?"+":n<-.05?"−":"±",e=Math.abs(n);return`${t}${e>=10?te(e):fe(e,1)} °C`}function zi(n){const t=n>.005?"+":n<-.005?"−":"±",e=Math.abs(n),i=e>=1e3?`${fe(e/1e3,1)} km`:e>=10?`${te(e)} m`:e>=.1?`${fe(e,1)} m`:`${te(e*100)} cm`;return`${t}${i}`}const Oh=.5,Is=.5;class js{constructor(t,e){this.pop=t,this.onFlooded=e}samples=new Map;coastal=new Set;loading=!1;applied=new Map;ruralLevel=0;underwater=new Set;field=null;load(){if(!this.loading){this.loading=!0;for(const t of this.pop.cities)this.sampleCity(t).then(e=>{e.length&&this.samples.set(t.name,e)}).catch(()=>{})}}async sampleCity(t){const e=await Wd(t.lat,t.lon,8),i=Math.max(t.radiusKm,3),a=Math.max(.05,Math.cos(t.lat*Math.PI/180)),s=[],r=11;let o=0;for(let l=0;l<r;l++)for(let c=0;c<r;c++){const u=l/(r-1)*2-1,h=c/(r-1)*2-1,d=u*u+h*h;if(d>2.25)continue;const f=Kd(e,t.lat+h*i/111.2,t.lon+u*i/(111.2*a));if(f<-3||f===0){o++;continue}d<=1&&s.push(f)}return o>0&&this.coastal.add(t),Float32Array.from(s).sort()}static below(t,e){let i=0,a=t.length;for(;i<a;){const s=i+a>>1;t[s]<e?i=s+1:a=s}return i/t.length}submerged(t,e){if(e<Is||this.field&&!this.field.oceanReaches(t.lat,t.lon))return 0;const i=this.samples.get(t.name);return i?js.below(i,e):0}update(t){if(Math.abs(t)>=Is&&this.load(),t<Is)return 0;let e=0;for(const i of this.pop.cities){const a=this.samples.get(i.name);if(!a||this.field&&!this.field.oceanReaches(i.lat,i.lon))continue;const s=this.applied.get(i.name)??0;if(t<s+Is)continue;const r=js.below(a,s),o=js.below(a,t);if(this.applied.set(i.name,t),o<=r||i.alive<1)continue;const l=Math.round(i.alive*((o-r)/Math.max(.05,1-r))*Oh);i.alive-=l,e+=l,o>=.5&&!this.underwater.has(i.name)&&(this.underwater.add(i.name),this.onFlooded(i,Math.round(i.pop0-i.alive)))}if(t>=this.ruralLevel+Is){const i=o=>this.field?this.field.popBelow(o):T1(o),a=i(this.ruralLevel),s=i(t),r=Math.round(this.pop.ruralAlive*((s-a)/Math.max(.05,1-a))*Oh);this.pop.ruralAlive-=r,e+=r,this.ruralLevel=t}return e}reset(){this.applied.clear(),this.underwater.clear(),this.ruralLevel=0}serialize(){return{r:this.ruralLevel,c:Object.fromEntries(this.applied),u:[...this.underwater]}}restore(t){this.ruralLevel=t.r??0,this.applied=new Map(Object.entries(t.c??{})),this.underwater=new Set(t.u??[])}}const C1=3*86400,P1=6,L1=1.5*365*86400,Bh=1e5;function D1(n,t){return n>0?Math.pow(n/2e5,.8)*(t?.4:1):0}class I1{inj=[];tau=0;add(t,e){const i=D1(t,e);i>=.005&&this.inj.push({tau:i,age:0,spread:0})}addTau(t){t>=.005&&this.inj.push({tau:t,age:0,spread:0})}update(t,e){let i=0;for(let a=this.inj.length-1;a>=0;a--){const s=this.inj[a];s.age+=t,s.spread=Math.max(1-Math.exp(-s.age/C1),Math.min(1,s.spread+e/P1));const r=s.tau*s.spread*Math.exp(-s.age/L1);if(r<.002&&s.spread>=1){this.inj.splice(a,1);continue}i+=r}this.tau=i}get sunlight(){return Math.exp(-this.tau)}serialize(){return this.inj.map(t=>[t.tau,Math.round(t.age),t.spread])}restore(t){this.inj=Array.isArray(t)?t.map(([e,i,a])=>({tau:e,age:i,spread:a})):[],this.update(0,0)}reset(){this.inj=[],this.tau=0}}const U1=20*86400,N1=3*365*86400,F1=365*86400,_l=295e5,zh=.917;class O1{dT=0;vapour=0;melted=0;target(t){const e=-22*(1-Math.exp(-t*.8)),i=9*Math.log2(1+this.vapour/3e5);return e+i}addVapour(t){t>0&&(this.vapour+=t)}update(t,e){if(t<=0||(this.dT+=(this.target(e)-this.dT)*(1-Math.exp(-t/U1)),Math.abs(this.dT)<1e-4&&(this.dT=0),this.vapour*=Math.exp(-t/N1),this.vapour<1&&(this.vapour=0),this.dT<=1.5||this.melted>=_l))return 0;const i=3e4*Math.pow(this.dT-1.5,1.6),a=Math.min(_l-this.melted,i*t/F1);return this.melted+=a,a*zh}get meltWaterKm3(){return this.melted*zh}get meltShare(){return this.melted/_l}get steamCover(){return 1-Math.exp(-this.vapour/4e6)}serialize(){return{t:+this.dT.toFixed(3),v:Math.round(this.vapour),m:Math.round(this.melted)}}restore(t){const e=t&&typeof t=="object"?t:{};this.dT=e.t??0,this.vapour=e.v??0,this.melted=e.m??0}reset(){this.dT=0,this.vapour=0,this.melted=0}}const lf={low:{dpr:1,bloom:!1,splitPx:560,cloudSteps:.6},medium:{dpr:1.5,bloom:!0,splitPx:460,cloudSteps:.8},high:{dpr:2,bloom:!0,splitPx:380,cloudSteps:1}},Hh=["low","medium","high"],cf="drchaos.quality";function B1(){try{const n=localStorage.getItem(cf);if(n==="auto"||n==="low"||n==="medium"||n==="high")return n}catch{}return"auto"}function z1(n){try{localStorage.setItem(cf,n)}catch{}}function uf(){const n=navigator,t=n.hardwareConcurrency??4,e=n.deviceMemory??8,i=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,a=Math.min(screen.width,screen.height)<600;return e<=2||t<=2?"low":i||a||e<=4||t<=4?"medium":"high"}function H1(n){const t=Hh.indexOf(n);return t>0?Hh[t-1]:null}class V1{samples=[];t=0;cooldown=10;tick(t){if(this.t+=t,this.cooldown>0)return this.cooldown-=t,this.t=0,this.samples=[],!1;if(document.hidden||(this.samples.push(t),this.t<4))return!1;const e=this.samples.sort((a,s)=>a-s),i=e[Math.floor(e.length/2)];return this.samples=[],this.t=0,i>1/28?(this.cooldown=12,!0):!1}}let Us=null;function ir(){if(Us)return Us;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.15,"rgba(255,240,210,0.85)"),e.addColorStop(.4,"rgba(255,170,80,0.3)"),e.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Us=new bc(n),Us.colorSpace=Ie,Us}function G1(n,t,e,i){const a=new le({side:ii,transparent:!0,blending:We,depthWrite:!1,uniforms:{uSunDir:n,uCamAlt:t,uDayAlways:e,...i},vertexShader:`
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
      }`}),s=new Ce(new qc(wt*1.028,128,64),a);return s.renderOrder=1,s}function W1(n=6e3){const t=new Float32Array(n*3),e=new Float32Array(n*3),i=new P,a=new vt;for(let l=0;l<n;l++){i.randomDirection().multiplyScalar(2e6),t.set([i.x,i.y,i.z],l*3);const c=Math.random();a.setHSL(c<.7?.6:.08,.4*Math.random(),.6+.4*Math.random());const u=Math.pow(Math.random(),3)*1.2+.15;e.set([a.r*u,a.g*u,a.b*u],l*3)}const s=new ke;s.setAttribute("position",new ie(t,3)),s.setAttribute("color",new ie(e,3));const r=new le({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:1}},vertexShader:`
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
      }`}),o=new Js(s,r);return o.frustumCulled=!1,o}function K1(n){return new le({transparent:!0,depthWrite:!1,blending:We,uniforms:{uAge:{value:0},uScale:{value:1},uPxScale:{value:800},uSun:{value:1},uFade:{value:1},uEmber:{value:new P(2.5,.9,.2)}},vertexShader:`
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
      }`})}const Vh=15e5;function j1(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.42,"rgba(255,252,240,1)"),e.addColorStop(.5,"rgba(255,230,190,0.6)"),e.addColorStop(.62,"rgba(255,200,140,0.08)"),e.addColorStop(1,"rgba(255,180,120,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new bc(n);i.colorSpace=Ie;const a=new Ma(new Vn({map:i,color:new vt(4,3.8,3.4),blending:We,depthWrite:!1,transparent:!0,fog:!1})),s=document.createElement("canvas");s.width=s.height=128;const r=s.getContext("2d"),o=r.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,250,0.9)"),o.addColorStop(.12,"rgba(255,250,235,0.45)"),o.addColorStop(.35,"rgba(255,240,215,0.12)"),o.addColorStop(1,"rgba(255,235,210,0)"),r.fillStyle=o,r.fillRect(0,0,128,128);const l=new bc(s);l.colorSpace=Ie;const c=new Ma(new Vn({map:l,color:new vt(1.3,1.2,1.05),blending:We,depthWrite:!1,transparent:!0,fog:!1})),u=new Hi;u.add(c,a),u.renderOrder=-1;const h=Vh*.028,d=new vt;return{group:u,place(f,v,g){u.position.copy(f).addScaledVector(v,Vh);const m=Math.max(.05,g);a.scale.setScalar(h),c.scale.setScalar(h*5*(.6+.4*m)),a.material.opacity=Math.min(1,.15+m),d.setRGB(1.3,1.2*(.6+.4*m),1.05*(.35+.65*m)),c.material.color.copy(d),c.material.opacity=.25+.5*m}}}const q1=new P(0,1,0),Cn=1.3,X1=2.6;function Y1(n){return Math.min(20,Math.max(8,4+4*Math.log10(Math.max(1,n))))}class bl{constructor(t,e,i,a="heat"){this.radiusKm=e,this.onImpact=i,this.tint=a,this.up=t.clone().normalize(),this.group.position.copy(t),this.burn=a==="bio"?X1:Y1(e),this.mat=new le({transparent:!0,depthWrite:!1,blending:We,uniforms:{uA:{value:0},uBio:{value:a==="bio"?1:0},uT:{value:0},uSeed:{value:this.seed}},vertexShader:`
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
        }`});const s=new Qs(1,1,1,24,1,!0);s.translate(0,.5,0);const r=new Ki().setFromUnitVectors(q1,this.up);if(this.core=new Ce(s,this.mat),this.core.quaternion.copy(r),this.group.add(this.core),this.glow=new Ma(new Vn({map:ir(),color:a==="bio"?new vt(.8,2.6,.6):new vt(3,1.6,.7),blending:We,depthWrite:!1,transparent:!0})),this.group.add(this.glow),this.flare=new Ma(new Vn({map:ir(),color:new vt(4,3,2),blending:We,depthWrite:!1,transparent:!0})),this.flare.visible=!1,this.group.add(this.flare),a==="heat"){this.steamMat=new le({transparent:!0,depthWrite:!1,blending:da,uniforms:{uA:{value:0},uT:{value:0},uSeed:{value:this.seed}},vertexShader:`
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
          }`});const o=new Qs(.45,1,1,32,1,!0);o.translate(0,.5,0),this.steam=new Ce(o,this.steamMat),this.steam.quaternion.copy(r),this.steam.visible=!1,this.group.add(this.steam)}}group=new Hi;duration=Cn;done=!1;t=0;mat;core;glow;flare;steam=null;steamMat=null;up;burn;seed=Math.random()*100;get progress(){return this.done?1:Math.min(1,this.t/Cn)}update(t,e,i){this.t+=t;const a=this.t,s=i.position.distanceTo(this.group.position),r=Math.max(Math.min(this.radiusKm*.04,60),s*(this.tint==="bio"?.0022:.004)),o=a-Cn;let l,c=r;if(a<Cn)l=.25+.5*(a/Cn)+.15*Math.sin(a*40),c=r*(.3+.7*a/Cn);else if(this.tint==="bio")l=Math.max(0,1-o/this.burn);else{const d=this.burn-o;l=(.9+.1*Math.sin(a*53)*Math.sin(a*17.3)+.06*Math.sin(a*3.1))*(d>.5?1:Math.max(0,d/.5)),c=r*(1+.12*Math.sin(a*2.3)+.05*Math.sin(a*31))*(d>.8?1:Math.max(.05,d/.8))}this.mat.uniforms.uA.value=l,this.mat.uniforms.uT.value=a;const u=Math.max(3e3,s*2);if(this.core.scale.set(c,u,c),this.glow.scale.setScalar(c*(6+3*Math.sin(a*25))*Math.min(1,l*1.5)),this.glow.position.copy(this.up).multiplyScalar(c*.5),this.tint==="heat"&&o>0){const d=this.burn-o,f=Math.min(1,o/2),v=d<.4&&d>0?1+(.4-d)*6:1;if(this.flare.visible=d>0,this.flare.scale.setScalar(Math.max(r*10,this.radiusKm*.25)*f*(.9+.2*Math.sin(a*19))*v),this.flare.material.opacity=Math.min(1,l*.8*v),this.steam&&this.steamMat){const g=Math.min(1,o/Math.max(3,this.burn*.6)),m=Math.max(r*4,this.radiusKm*.12);this.steam.visible=!0,this.steam.scale.set(m*(.6+.4*g),Math.max(m*1.2,Math.min(this.radiusKm*.5,300))*(.3+.7*g),m*(.6+.4*g)),this.steamMat.uniforms.uA.value=Math.min(1,o/1.5)*(d>0?1:Math.max(0,1+d/2.5)),this.steamMat.uniforms.uT.value=a}}!this.done&&a>=Cn&&(this.done=!0,this.onImpact());const h=this.tint==="heat"?2.5:0;return a<Cn+this.burn+h}get burnSeconds(){return this.burn}dispose(){this.group.removeFromParent(),this.core.geometry.dispose(),this.mat.dispose(),this.glow.material.dispose(),this.flare.material.dispose(),this.steam&&(this.steam.geometry.dispose(),this.steamMat?.dispose())}}const wi=512,un=256;class $1{texture;data=new Uint8Array(wi*un*4);sick=new Float32Array(wi*un);dead=new Float32Array(wi*un);reach=new Float32Array(wi*un);dirty=!1;constructor(){this.texture=new Pi(this.data,wi,un,ti,Di),this.texture.magFilter=this.texture.minFilter=Ne,this.texture.wrapS=Hn,this.texture.needsUpdate=!0}update(t){this.sick.fill(0),this.dead.fill(0),this.reach.fill(0);let e=!1;if(t.nodes.forEach((i,a)=>{const s=t.levels(a);if(s.sick<1e-6&&s.dead<1e-4)return;e=!0;const r=Math.min(1,Math.sqrt(s.sick)*2.4),o=Math.min(1,Math.sqrt(s.dead)*1.5),l=(140+75*Math.sqrt(i.city.pop0/1e6))*1.9,{lat:c,lon:u}=i.city,h=l/111.2*(un/180),d=l/(111.2*Math.max(.15,Math.cos(c*Math.PI/180)))*(wi/360),f=(c+90)/180*un,v=(u+180)/360*wi;for(let g=Math.floor(f-h);g<=Math.ceil(f+h);g++)if(!(g<0||g>=un))for(let m=Math.floor(v-d);m<=Math.ceil(v+d);m++){const p=(m-v)/d,_=(g-f)/h,M=p*p+_*_;if(M>1)continue;const x=1-Math.sqrt(M),C=M*3.61,w=C<1?(1-C)*(1-C):0,T=(m%wi+wi)%wi,R=g*wi+T;this.sick[R]=Math.max(this.sick[R],r*w),this.dead[R]=Math.max(this.dead[R],o*w),this.reach[R]=Math.max(this.reach[R],Math.min(1,r*3+.25*Math.min(1,r*20))*x)}}),!(!e&&!this.dirty)){for(let i=0;i<wi*un;i++)this.data[i*4]=this.sick[i]*255,this.data[i*4+1]=this.dead[i]*255,this.data[i*4+2]=this.reach[i]*255;this.texture.needsUpdate=!0,this.dirty=e}}}class Z1{group=new Hi;arcs=[];add(t,e,i){const s=new Float32Array(192),r=new Float32Array(64),o=t.clone().normalize(),l=e.clone().normalize(),c=Math.acos(Math.max(-1,Math.min(1,o.dot(l)))),u=Math.min(700,c*wt*.1),h=new P;for(let g=0;g<64;g++){const m=g/63,p=Math.sin(c)||1;h.copy(o).multiplyScalar(Math.sin((1-m)*c)/p).addScaledVector(l,Math.sin(m*c)/p).normalize(),h.multiplyScalar(wt+5+u*4*m*(1-m)),s.set([h.x,h.y,h.z],g*3),r[g]=m}const d=new ke;d.setAttribute("position",new ie(s,3)),d.setAttribute("aT",new ie(r,1));const f=new le({transparent:!0,depthWrite:!1,blending:We,uniforms:{uAge:{value:0}},vertexShader:`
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
        }`}),v=new Fx(d,f);for(v.frustumCulled=!1,this.group.add(v),this.arcs.push({line:v,mat:f,born:i});this.arcs.length>40;)this.remove(0)}remove(t){const e=this.arcs[t];e.line.removeFromParent(),e.line.geometry.dispose(),e.mat.dispose(),this.arcs.splice(t,1)}update(t){for(let e=this.arcs.length-1;e>=0;e--){const i=t-this.arcs[e].born;this.arcs[e].mat.uniforms.uAge.value=i,i>7&&this.remove(e)}}clear(){for(;this.arcs.length;)this.remove(0)}}const Gh=new P(0,1,0),Br=160,Ns=140;class Wh{constructor(t,e,i,a,s,r,o){this.burstAltKm=e,this.diameterM=i,this.onImpact=r;const l=t.clone().normalize(),c=s.position.distanceTo(t),u=Math.min(14e3,Math.max(25,c*.9)),h=new P().setFromMatrixColumn(s.matrixWorld,0),d=h.addScaledVector(l,-h.dot(l));d.lengthSq()<1e-6&&d.set(1,0,0),d.normalize().applyAxisAngle(l,(Math.random()-.5)*1.2).multiplyScalar(Math.random()<.5?-1:1);const f=(35+Math.random()*20)*(Math.PI/180),v=l.clone().multiplyScalar(Math.cos(f)).addScaledVector(d,Math.sin(f)).normalize();this.end=t.clone().addScaledVector(l,e),this.start=this.end.clone().addScaledVector(v,u),this.dir=this.end.clone().sub(this.start).normalize(),this.duration=1.5+.45*Math.log10(u/25+1),this.origin=t.clone(),this.group.position.copy(this.origin);const g=a==="ice"||a==="comet",m=g?new vt(.6,.8,1):a==="iron"?new vt(.35,.33,.32):new vt(.3,.25,.2),p=new tr(1,2),_=p.attributes.position;for(let T=0;T<_.count;T++){const R=new P().fromBufferAttribute(_,T);R.multiplyScalar(.75+Math.random()*.4),_.setXYZ(T,R.x,R.y,R.z)}p.computeVertexNormals(),this.rock=new Ce(p,new zx({color:m,roughness:g?.5:.95,emissive:g?new vt(.35,.6,.9):new vt(.8,.25,.05),emissiveIntensity:0})),this.group.add(this.rock);const M=g?new vt(1.5,2.2,3.2):new vt(3,2,1.2);this.glow=new Ma(new Vn({map:ir(),color:M,blending:We,depthWrite:!1,transparent:!0})),this.group.add(this.glow),this.trailMat=new le({transparent:!0,depthWrite:!1,blending:We,uniforms:{uHeat:{value:0},uIce:{value:g?1:0},uT:{value:0},uSeed:{value:Math.random()*50}},vertexShader:`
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
        }`});const x=new Qs(1,1.6,1,20,1,!0);x.translate(0,-.5,0),this.trail=new Ce(x,this.trailMat),this.group.add(this.trail);const C=new ke;C.setAttribute("position",new ie(new Float32Array(Br*3),3)),C.setAttribute("aAge",new ie(this.smokeAge,1)),C.setAttribute("aSize",new ie(new Float32Array(Br),1)),C.setDrawRange(0,0),this.smokeMat=new le({transparent:!0,depthWrite:!1,uniforms:{uPx:{value:800},uNow:{value:0},uSmoke:{value:g?new vt(.88,.92,.96):new vt(.75,.72,.7)}},vertexShader:`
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
        }`}),this.smoke=new Js(C,this.smokeMat),this.smoke.frustumCulled=!1,this.group.add(this.smoke);const w=new ke;if(w.setAttribute("position",new ie(this.sparkPos,3)),w.setAttribute("aLife",new ie(this.sparkLife,1)),this.sparkMat=new le({transparent:!0,depthWrite:!1,blending:We,uniforms:{uSize:{value:3},uIce:{value:g?1:0}},vertexShader:`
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
        }`}),this.sparks=new Js(w,this.sparkMat),this.sparks.frustumCulled=!1,this.group.add(this.sparks),o){const T=new P().crossVectors(l,d).normalize(),R=new Vn({map:ir(),color:M,blending:We,depthWrite:!1,transparent:!0});for(let S=0;S<o.count;S++){const y=Math.sqrt(Math.random())*.9,A=Math.random()*Math.PI*2,D=l.clone().applyAxisAngle(d,y*o.fieldR*Math.cos(A)/wt).applyAxisAngle(T,y*o.fieldR*Math.sin(A)/wt).multiplyScalar(wt),I=D.clone().addScaledVector(D.clone().normalize(),Math.max(0,e*.5)).sub(this.origin),B=I.clone().addScaledVector(v,u*(.85+.3*Math.random())),j=new Ce(x,this.trailMat),H=new Ma(R);j.visible=H.visible=!1,this.group.add(j,H),this.frags.push({start:B,end:I,arrive:this.duration+y*3.5*(.7+.3*Math.random()),size:.3+.7*Math.random(),trail:j,glow:H,landed:!1})}}}group=new Hi;rock;glow;trail;trailMat;smoke;smokeMat;smokeCount=0;smokeAge=new Float32Array(Br);start;end;dir;t=0;duration;done=!1;origin;lastPuff=-1;frags=[];sparks;sparkMat;sparkPos=new Float32Array(Ns*3);sparkVel=new Float32Array(Ns*3);sparkLife=new Float32Array(Ns);sparkNext=0;updateFragments(t){const e=new Ki().setFromUnitVectors(Gh,this.dir);for(const i of this.frags){if(i.landed)continue;const a=Math.min(1,(this.t-(i.arrive-this.duration))/this.duration);if(a<0)continue;const s=a*a*(.6+.4*a),r=i.start.clone().lerp(i.end,s),o=r.clone().add(this.origin).length()-wt,l=1-Math.min(1,Math.max(0,(o-20)/120)),c=Math.max(this.diameterM/2e3*.08,t.position.distanceTo(r.clone().add(this.origin))*.0022)*i.size;i.glow.visible=i.trail.visible=!0,i.glow.position.copy(r),i.glow.scale.setScalar(c*(5+8*l)),i.trail.position.copy(r),i.trail.quaternion.copy(e),i.trail.scale.set(c*.8,c*(20+40*l),c*.8),a>=1&&(i.landed=!0,i.glow.visible=i.trail.visible=!1)}}emitSparks(t,e,i,a){const s=Math.round(a*90*i);for(let r=0;r<s;r++){const o=this.sparkNext;this.sparkNext=(o+1)%Ns;const l=new P().randomDirection().multiplyScalar(e*.6);this.sparkPos.set([t.x+l.x,t.y+l.y,t.z+l.z],o*3);const c=this.dir.clone().multiplyScalar(-e*(2+4*Math.random())).add(new P().randomDirection().multiplyScalar(e*2.2));this.sparkVel.set([c.x,c.y,c.z],o*3),this.sparkLife[o]=.6+.4*Math.random()}}stepSparks(t,e,i){let a=!1;for(let r=0;r<Ns;r++)if(!(this.sparkLife[r]<=0)){a=!0,this.sparkLife[r]=Math.max(0,this.sparkLife[r]-t*1.4);for(let o=0;o<3;o++)this.sparkPos[r*3+o]+=this.sparkVel[r*3+o]*t}if(this.sparks.visible=a,!a)return;this.sparks.geometry.attributes.position.needsUpdate=!0,this.sparks.geometry.attributes.aLife.needsUpdate=!0;const s=i.position.distanceTo(this.group.position);this.sparkMat.uniforms.uSize.value=Math.min(9,Math.max(2.5,e/800*4*Math.min(2,2e3/Math.max(s,1))))}get progress(){return this.done?1:Math.min(1,this.t/this.duration)}update(t,e,i,a){if(this.smokeMat.uniforms.uNow.value=e,this.smokeMat.uniforms.uPx.value=a,this.trailMat.uniforms.uT.value=e,this.stepSparks(t,a,i),this.done)return this.t+=t,this.updateFragments(i),e-this.lastPuff<60;this.t+=t,this.updateFragments(i);const s=Math.min(1,this.t/this.duration),r=s*s*(.6+.4*s),o=this.start.clone().lerp(this.end,r),l=o.clone().sub(this.origin),c=o.length()-wt,u=i.position.distanceTo(o),h=this.diameterM/2e3,d=Math.max(h,u*.0035);this.rock.position.copy(l),this.rock.scale.setScalar(d),this.rock.rotation.x+=t*2,this.rock.rotation.y+=t*1.3;const f=1-Math.min(1,Math.max(0,(c-20)/120)),v=.55+.75*f;this.rock.material.emissiveIntensity=v*1.5,this.glow.position.copy(l),this.glow.scale.setScalar(d*(4+8*v));const g=new Ki().setFromUnitVectors(Gh,this.dir);this.trail.position.copy(l),this.trail.quaternion.copy(g);const m=1+.08*Math.sin(e*37)+.05*Math.sin(e*61),p=d*(34+60*f)*m;if(this.trail.scale.set(d*1.05*m,p,d*1.05*m),this.trailMat.uniforms.uHeat.value=v,this.emitSparks(l,d,v,t),f>.05&&e-this.lastPuff>.03&&this.smokeCount<Br){const _=this.smoke.geometry.attributes.position,M=this.smoke.geometry.attributes.aSize;_.setXYZ(this.smokeCount,l.x,l.y,l.z),this.smokeAge[this.smokeCount]=e,M.setX(this.smokeCount,Math.max(h*3,d*1.2)),this.smokeCount++,_.needsUpdate=!0,M.needsUpdate=!0,this.smoke.geometry.attributes.aAge.needsUpdate=!0,this.smoke.geometry.setDrawRange(0,this.smokeCount),this.lastPuff=e}return s>=1&&(this.done=!0,this.lastPuff=e,this.rock.visible=this.glow.visible=this.trail.visible=!1,this.onImpact()),this.burstAltKm,!0}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{const e=t;e.geometry?.dispose(),e.material?.dispose?.()})}}function hf(n){const t=Math.min(1500,Math.max(.8,25*Math.pow(Math.max(n,1e-7),.22))),e=t*(.3+.6*fo(12,50,t)+.2*fo(80,300,t));return{H:t,capR:e}}const J1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,Kh=J1?22:34,Pn=5;let Q1=0;class _a{constructor(t,e,i,a,s,r=!1){this.riseT=e,this.life=i,this.surface=s,this.steam=r;const o=Math.random,{H:l,capR:c}=hf(t);this.H=l*(.9+.2*o()),this.capR=c*(.88+.24*o()),this.riseT=e*(.8+.4*o()),this.capK=.8+.45*o(),this.stemK=.7+.65*o(),this.torK=.42+.1*o(),this.flare=1.5+1.4*o(),this.wind=o()*Math.PI*2,this.leanK=.05+.2*o(),this.seed=new P(o()*97,o()*97,o()*97);const u=new gs(1,1,1);u.translate(0,.5,0);const h=()=>Array.from({length:Pn},()=>new jt);this.mat=new le({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:ji,uniforms:{uCam:{value:new P},uSize:{value:new P(1,1,1)},uOff:{value:new P},uMA:{value:h()},uMB:{value:h()},uMC:{value:h()},uMD:{value:h()},uMN:{value:1},uSteps:{value:Math.round(Kh*_a.quality)},uNoiseS:{value:1},uHot:{value:1},uSeed:{value:this.seed.clone()},uAge:{value:0},uSun:{value:new P(0,1,0)},uDay:{value:1},uDust:{value:r?new P(.93,.95,.98):a?new P(.74,.76,.8):new P(.4,.34,.29)}},vertexShader:`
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
        uniform vec4 uMA[${Pn}], uMB[${Pn}], uMC[${Pn}], uMD[${Pn}];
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
          for (int i = 0; i < ${Pn}; i++) {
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
              for (int k = 0; k < ${Pn}; k++) {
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
        }`}),this.mesh=new Ce(u,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}static quality=1;mesh;mat;H;capR;baseY=0;id=Q1++;inv=new he;frame=new he;cam=new P;A=new jt;B=new jt;C=new jt;D=new jt;age=0;cR=1;leanL=0;capK;stemK;torK;flare;wind;leanK;seed;update(t,e,i,a){const s=this.mat.uniforms;this.age=t;const r=1-Math.exp(-t/this.riseT*2.2),o=1+.35*Math.max(0,t-this.riseT)/this.life,l=this.cR=this.capR*(.3+.7*r)*o,c=l*.36*this.capK,u=l*.5+(this.H-c-l*.5)*r,h=1-Math.min(1,Math.max(0,(t-this.life*.55)/(this.life*.45)));return this.A.set(0,0,0,l),this.B.set(u,c,l*.16*this.stemK,this.surface?l*1.15*fo(0,.6,r):0),this.leanL=l*this.leanK*r,this.C.set(Math.cos(this.wind)*this.leanL,Math.sin(this.wind)*this.leanL,this.torK,this.flare),this.D.set(this.steam?0:Math.exp(-t/(this.riseT*.22)),h,this.H*.035,0),this.D.w=Math.max(l*1.3+this.leanL,this.B.w+l*.25),s.uSun.value.copy(i),s.uDay.value=a,this.mesh.parent.updateMatrixWorld(),this.frame.copy(this.mesh.parent.matrixWorld).multiply(new he().makeTranslation(0,this.baseY,0)),this.inv.copy(this.frame).invert(),this.cam.copy(e.position).applyMatrix4(this.inv),this.draw([{c:this,p:new P}]),h>0}draw(t){const e=this.mat.uniforms,i=new P(1/0,1/0,1/0),a=new P(-1/0,-1/0,-1/0);let s=0;t.forEach(({c:u,p:h},d)=>{e.uMA.value[d].set(h.x,h.y,h.z,u.cR),e.uMB.value[d].copy(u.B),e.uMC.value[d].copy(u.C),e.uMD.value[d].copy(u.D);const f=Math.max(u.cR*1.3+Math.hypot(u.C.x,u.C.y),u.B.w+u.cR*.25);e.uMD.value[d].w=f,s=Math.max(s,u.D.x),i.min(new P(h.x-f,h.y-f*f/(2*6371)-u.D.z-u.cR*.03,h.z-f)),a.max(new P(h.x+f,h.y+u.B.x+u.B.y*1.4+u.cR*.3,h.z+f))}),e.uMN.value=t.length,e.uHot.value=s,e.uSteps.value=Math.round(Math.min(64,Kh*_a.quality*(1+.25*(t.length-1))));const r=e.uSize.value.subVectors(a,i),o=e.uOff.value.set((i.x+a.x)/2,i.y,(i.z+a.z)/2);this.mesh.position.set(o.x,o.y+this.baseY,o.z),this.mesh.scale.copy(r),e.uNoiseS.value=this.cR*.32,e.uAge.value=this.age,e.uCam.value.copy(this.cam);const l=this.cam,c=l.x>i.x&&l.x<a.x&&l.z>i.z&&l.z<a.z&&l.y>i.y&&l.y<a.y;this.mat.side=c?ii:ji,this.mat.depthTest=!c,this.mesh.visible=!0}static link(t){if(t.length<2)return;const e=[...t].sort((s,r)=>r.life-r.age-(s.life-s.age)||s.id-r.id),i=new Set,a=new P;for(const s of e){if(i.has(s))continue;i.add(s);const r=[{c:s,p:new P}];for(let o=!0;o&&r.length<Pn;){o=!1;let l=null,c=1/0,u=new P;for(const h of e)if(!i.has(h)&&(a.setFromMatrixPosition(h.frame).applyMatrix4(s.inv),!(Math.abs(a.y)>Math.max(s.H,h.H))))for(const d of r){const f=Math.hypot(a.x-d.p.x,a.z-d.p.z);f<(d.c.cR+h.cR)*1.35+d.c.leanL+h.leanL&&f<c&&(l=h,c=f,u=a.clone())}l&&(i.add(l),r.push({c:l,p:u}),o=!0)}if(!(r.length<2)){for(const o of r){let l=Math.cos(s.wind)*o.c.leanL,c=Math.sin(s.wind)*o.c.leanL;for(const u of r){if(u===o)continue;const h=u.p.x-o.p.x,d=u.p.z-o.p.z,f=Math.hypot(h,d)||1,v=1-fo((o.c.cR+u.c.cR)*.7,(o.c.cR+u.c.cR)*1.35,f);l+=h/f*o.c.cR*.22*v,c+=d/f*o.c.cR*.22*v}o.c.C.x=l,o.c.C.y=c}s.draw(r);for(const o of r)o.c!==s&&(o.c.mesh.visible=!1)}}}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}}function fo(n,t,e){const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const Sl=new P(0,1,0);class df{constructor(t,e,i,a){this.r=e;const s=t.clone().normalize();this.group.position.copy(t).addScaledVector(s,e.burstAltKm),this.group.quaternion.copy(new Ki().setFromUnitVectors(Sl,s)),this.scale=Math.min(600,Math.max(.4,e.blastR*.9+e.craterR*1.5)),this.fbR=Math.max(e.fireballR*2,this.scale*.07),this.life=Math.min(240,35+25*Math.log10(1+e.energyMt));const{H:r}=hf(e.energyMt);if(!(e.airburst&&e.burstAltKm>r*.6)){const o=Math.log10(1+e.energyMt),l=Math.min(35,6+5*o),c=Math.min(300,60+30*o);this.cloud=new _a(e.energyMt,l,c,i,!e.airburst,!!a),this.cloud.baseY=-e.burstAltKm,this.group.add(this.cloud.mesh),this.life=Math.max(this.life,c)}if(a&&this.addPlumes(t,e,i,a.fieldR),this.flash=new Ma(new Vn({map:ir(),color:a?new vt(3.5,4.5,6):new vt(6,5,4),blending:We,depthWrite:!1,depthTest:!1,transparent:!0})),this.group.add(this.flash),this.fireMat=new le({transparent:!0,depthWrite:!1,side:ji,uniforms:{uAge:{value:0},uLife:{value:Math.min(this.life,12+4*Math.log10(1+e.energyMt))},uIce:{value:a?1:0}},vertexShader:`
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
        }`}),this.fireball=new Ce(new tr(1,4),this.fireMat),this.group.add(this.fireball),this.domeMat=new le({transparent:!0,depthWrite:!1,blending:We,uniforms:{uA:{value:1},uAge:{value:0},uSeed:{value:Math.random()*100}},vertexShader:`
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
        }`}),this.dome=new Ce(new tr(1,4),this.domeMat),this.group.add(this.dome),!e.airburst){const o=i?120:260,l=new Float32Array(o*3),c=new Float32Array(o*4);for(let d=0;d<o;d++){const f=Math.random()*Math.PI*2,v=(30+Math.random()*50)*(Math.PI/180),g=.6+Math.random()*1.2;l.set([Math.cos(f)*Math.cos(v)*g,Math.sin(v)*g,Math.sin(f)*Math.cos(v)*g],d*3),c.set([Math.random()*.3,2+Math.random()*3,.5+Math.random(),1],d*4)}const u=new ke;u.setAttribute("position",new ie(new Float32Array(o*3),3)),u.setAttribute("aVel",new ie(l,3)),u.setAttribute("aParams",new ie(c,4));const h=K1();a&&h.uniforms.uEmber.value.set(1.3,1.6,2),this.embers=new Js(u,h),this.embers.frustumCulled=!1,this.group.add(this.embers)}}group=new Hi;age=0;flash;fireball;fireMat;dome;domeMat;cloud=null;plumes=[];get clouds(){const t=this.cloud?[this.cloud]:[];for(const e of this.plumes)this.age>=e.delay&&t.push(e.cloud);return t}sunLocal=new P;invQ=new Ki;embers=null;life;scale;fbR;update(t,e,i,a,s,r){this.age+=t;const o=this.age,l=this.r,c=Math.max(l.thermalR*1.4,e*.08)*Math.min(1.5,.4+.15*Math.log10(1+l.energyMt*1e3));this.flash.scale.setScalar(c*(1+o*2)),this.flash.material.opacity=Math.exp(-o*3.5),this.flash.visible=o<2;const u=1-Math.exp(-o*2.5);this.fireball.scale.setScalar(this.fbR*(.2+.8*u)*(1+o*.01)),this.fireball.position.y=this.fbR*.3*Math.min(o,25)*.15,this.fireMat.uniforms.uAge.value=o,this.fireball.visible=o<this.fireMat.uniforms.uLife.value;const h=l.lightR*1.1*(1-Math.exp(-o/.9));this.dome.scale.setScalar(Math.max(.01,h*.6)),this.domeMat.uniforms.uA.value=.8*(1-Math.min(1,o/3)),this.domeMat.uniforms.uAge.value=o,this.dome.visible=o<3,this.cloud&&(this.invQ.copy(this.group.quaternion).invert(),this.sunLocal.copy(r).applyQuaternion(this.invQ),this.cloud.update(o,s,this.sunLocal,a));for(const d of this.plumes)d.frame.visible=o>=d.delay,d.frame.visible&&(this.invQ.copy(this.group.quaternion).multiply(d.frame.quaternion).invert(),this.sunLocal.copy(r).applyQuaternion(this.invQ),d.cloud.update(o-d.delay,s,this.sunLocal,a));for(const d of[this.embers]){if(!d)continue;const f=d.material.uniforms;f.uAge.value=o,f.uScale.value=this.scale*.6,f.uPxScale.value=i,f.uSun.value=a}return o<this.life}addPlumes(t,e,i,a){const s=t.clone().normalize(),r=new P().crossVectors(s,Math.abs(s.y)<.9?Sl:new P(1,0,0)).normalize(),o=new P().crossVectors(s,r),l=this.group.quaternion.clone().invert(),c=Math.round(Math.min(7,Math.max(2,a/160))),u=Math.log10(1+e.energyMt);for(let h=0;h<c;h++){const d=.2+.6*Math.sqrt(Math.random()),f=(h+Math.random()*.7)/c*Math.PI*2,v=d*a/wt,g=s.clone().multiplyScalar(Math.cos(v)).addScaledVector(r,Math.sin(v)*Math.cos(f)).addScaledVector(o,Math.sin(v)*Math.sin(f)).normalize(),m=new Hi;m.position.copy(g).multiplyScalar(wt).sub(this.group.position).applyQuaternion(l),m.quaternion.copy(l).multiply(new Ki().setFromUnitVectors(Sl,g));const p=e.energyMt*(.15+.5*Math.random()),_=new _a(p,Math.min(35,6+5*u),Math.min(300,60+30*u),i,!0,!0);m.add(_.mesh),m.visible=!1,this.group.add(m),this.plumes.push({frame:m,cloud:_,delay:d*3.5})}}dispose(){this.group.removeFromParent(),this.group.traverse(t=>{const e=t;e.geometry?.dispose(),e.material?.dispose?.()})}}class tM{constructor(t,e,i){this.cities=t;const a=t.length,s=new Float32Array(a*3),r=new Float32Array(a);this.alive=new Float32Array(a).fill(1),this.dry=new Float32Array(a).fill(1),t.forEach((l,c)=>{const u=l.dir.clone().multiplyScalar(wt+.3);s.set([u.x,u.y,u.z],c*3),r[c]=2.5+Math.sqrt(l.pop0/1e6)*1.1});const o=new ke;o.setAttribute("position",new ie(s,3)),o.setAttribute("aSize",new ie(r,1)),o.setAttribute("aAlive",new ie(this.alive,1)),o.setAttribute("aDry",new ie(this.dry,1)),this.mat=new le({transparent:!0,depthWrite:!1,blending:We,uniforms:{uOpacity:{value:1},uTime:{value:0},uSunDir:e,uDayAlways:i,uDpr:{value:1}},vertexShader:`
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
        }`}),this.points=new Js(o,this.mat),this.points.frustumCulled=!1}points;alive;dry;mat;update(t,e,i,a){this.cities.forEach((s,r)=>{this.alive[r]=s.alive/s.pop0,this.dry[r]=a?1-Math.min(1,Math.max(0,(a(s)-.3)/.5)):1}),this.points.geometry.attributes.aAlive.needsUpdate=!0,this.points.geometry.attributes.aDry.needsUpdate=!0,this.mat.uniforms.uTime.value=t,this.mat.uniforms.uDpr.value=i,this.mat.uniforms.uOpacity.value=Math.min(1,Math.max(0,(e-250)/1500)),this.points.visible=e>250}}class eM{ctx=null;master=null;noise=null;enabled=!0;unlock(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.7;const e=this.ctx.createDynamicsCompressor();this.master.connect(e).connect(this.ctx.destination);const i=this.ctx.sampleRate*4;this.noise=this.ctx.createBuffer(1,i,this.ctx.sampleRate);const a=this.noise.getChannelData(0);let s=0;for(let r=0;r<i;r++)s=.97*s+.03*(Math.random()*2-1),a[r]=s*6+(Math.random()*2-1)*.15}src(){const t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=!0,t}whoosh(t,e){if(!this.enabled||!this.ctx||!this.master)return;const i=this.ctx.currentTime,a=this.src(),s=this.ctx.createBiquadFilter();s.type="bandpass",s.Q.value=1.2,s.frequency.setValueAtTime(300,i),s.frequency.exponentialRampToValueAtTime(1800-e*1200,i+t);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.35+e*.3,i+t*.95),r.gain.exponentialRampToValueAtTime(1e-4,i+t+.05),a.connect(s).connect(r).connect(this.master),a.start(i,Math.random()*2),a.stop(i+t+.1)}sizzle(t){if(!this.enabled||!this.ctx||!this.master)return;const e=this.ctx.currentTime,i=this.src(),a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=900;const s=this.ctx.createGain(),r=this.ctx.createOscillator();r.frequency.value=13;const o=this.ctx.createGain();o.gain.value=.12,r.connect(o).connect(s.gain),s.gain.value=.22;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(1,e+.6),l.gain.setValueAtTime(1,e+t-.4),l.gain.exponentialRampToValueAtTime(1e-4,e+t),i.connect(a).connect(s).connect(l).connect(this.master);const c=this.ctx.createOscillator();c.type="sawtooth",c.frequency.value=55;const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=220;const h=this.ctx.createGain();h.gain.value=.08,c.connect(u).connect(h).connect(l),i.start(e,Math.random()*2),r.start(e),c.start(e),i.stop(e+t+.05),r.stop(e+t+.05),c.stop(e+t+.05)}rewind(){if(!this.enabled||!this.ctx||!this.master)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(900,t),e.frequency.exponentialRampToValueAtTime(60,t+1.8);const i=this.ctx.createOscillator();i.frequency.value=9;const a=this.ctx.createGain();a.gain.value=60,i.connect(a).connect(e.frequency);const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1800;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.18,t+.3),r.gain.exponentialRampToValueAtTime(1e-4,t+1.9),e.connect(s).connect(r).connect(this.master),e.start(t),i.start(t),e.stop(t+2),i.stop(t+2);const o=this.src(),l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(2500,t),l.frequency.exponentialRampToValueAtTime(200,t+1.6);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(.5,t+1.4),c.gain.exponentialRampToValueAtTime(1e-4,t+1.7),o.connect(l).connect(c).connect(this.master),o.start(t),o.stop(t+1.8)}boom(t,e){if(!this.enabled||!this.ctx||!this.master)return;const i=this.ctx.currentTime,a=Math.min(1,.25+.75*e)*(.4+.6*t),s=1.5+t*6,r=this.src(),o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(2500*(.3+e),i),o.frequency.exponentialRampToValueAtTime(80,i+s);const l=this.ctx.createGain();l.gain.setValueAtTime(a,i),l.gain.exponentialRampToValueAtTime(1e-4,i+s),r.connect(o).connect(l).connect(this.master),r.start(i,Math.random()*2),r.stop(i+s);const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(70,i),c.frequency.exponentialRampToValueAtTime(28,i+s*.6);const u=this.ctx.createGain();u.gain.setValueAtTime(a*.9,i),u.gain.exponentialRampToValueAtTime(1e-4,i+s*.7),c.connect(u).connect(this.master),c.start(i),c.stop(i+s)}}const Ge=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,po={target:Ge('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>'),time:Ge('<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3 3.5v4.2h4.2"/><path d="M12 7.5V12l3.2 2"/>'),sun:Ge('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>'),sound:Ge('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),mute:Ge('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),orbit:Ge('<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(-25 12 12)"/>'),help:Ge('<path d="M9.2 9a2.9 2.9 0 1 1 3.9 2.7c-.7.3-1.1.9-1.1 1.6v.7"/><circle cx="12" cy="17.6" r=".6" fill="currentColor"/><path d="M12 2.5l8.3 4.8v9.4L12 21.5l-8.3-4.8V7.3z"/>'),tune:Ge('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),asteroid:Ge('<path d="M8 5.5l5-1.5 5 3 1.5 5-2.5 5.5-6 2-5-3-1-6z"/><circle cx="10" cy="10" r="1.3"/><circle cx="14.5" cy="14" r="1.8"/>'),ice:Ge('<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>'),virus:Ge('<circle cx="12" cy="12" r="5"/><path d="M12 2.5V7M12 17v4.5M2.5 12H7M17 12h4.5M5.3 5.3l3.2 3.2M15.5 15.5l3.2 3.2M5.3 18.7l3.2-3.2M15.5 8.5l3.2-3.2"/>'),wave:Ge('<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M9 10c0-3 3-3 3-6 0 3 3 3 3 6a3 3 0 0 1-6 0z"/>'),atom:Ge('<circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'),menu:Ge('<path d="M5 7h14M5 12h14M5 17h14" stroke-width="2.2"/>'),pause:Ge('<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>'),bolt:Ge('<path d="M13.5 2.5L5 13.5h6l-1.5 8 8.5-11h-6z"/>'),volcano:Ge('<path d="M2.5 20.5h19l-6-9.5h-7z"/><path d="M8.5 11c1 1 2.2 1 3.5 0s2.5-1 3.5 0"/><path d="M12 8V5M9 6.5L7.5 4.5M15 6.5l1.5-2"/>'),skull:Ge('<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 2.6 1.3 4.3 3 5.3V19h9v-3.2c1.7-1 3-2.7 3-5.3A7.5 7.5 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.6" fill="currentColor"/><circle cx="15" cy="11" r="1.6" fill="currentColor"/><path d="M10.5 19v-2M13.5 19v-2"/>')};function iM(n=document){n.querySelectorAll("[data-icon]").forEach(t=>{const e=po[t.dataset.icon];e&&(t.innerHTML=e)})}const nM={stony:["#a08670","#5a4535","#251a12"],iron:["#b7b4b0","#6b6662","#26221f"],comet:["#cfe6ff","#6f8fb5","#1c2a40"],ice:["#e6f6ff","#8ec5e8","#22445e"]};function aM(n,t,e,i){const a=n.getContext("2d"),s=n.width,r=n.height;a.clearRect(0,0,s,r);let o=i*9301+49297;const l=()=>(o=(o*9301+49297)%233280)/233280,c=s/2,u=r/2,h=s*(.2+.24*t);if(t>.35){const M=a.createRadialGradient(c,u,h*.8,c,u,h*1.7);M.addColorStop(0,`rgba(255,${e==="ice"||e==="comet"?200:110},40,${.15+t*.45})`),M.addColorStop(1,"rgba(255,60,20,0)"),a.fillStyle=M,a.fillRect(0,0,s,r)}const d=14,f=[];for(let M=0;M<d;M++){const x=M/d*Math.PI*2,C=h*(.78+l()*.3);f.push([c+Math.cos(x)*C,u+Math.sin(x)*C*.92])}a.beginPath();for(let M=0;M<d;M++){const[x,C]=f[M],[w,T]=f[(M+1)%d],R=(x+w)/2,S=(C+T)/2;M===0?a.moveTo(R,S):a.quadraticCurveTo(x,C,R,S)}a.quadraticCurveTo(f[0][0],f[0][1],(f[0][0]+f[1][0])/2,(f[0][1]+f[1][1])/2),a.closePath();const[v,g,m]=nM[e],p=a.createRadialGradient(c-h*.4,u-h*.45,h*.1,c,u,h*1.1);p.addColorStop(0,v),p.addColorStop(.55,g),p.addColorStop(1,m),a.fillStyle=p,a.fill(),a.save(),a.clip();for(let M=0;M<7;M++){const x=c+(l()-.5)*h*1.4,C=u+(l()-.5)*h*1.4,w=h*(.08+l()*.16),T=a.createRadialGradient(x+w*.3,C+w*.3,0,x,C,w);T.addColorStop(0,"rgba(0,0,0,0.45)"),T.addColorStop(.8,"rgba(0,0,0,0.2)"),T.addColorStop(1,"rgba(255,255,255,0.12)"),a.fillStyle=T,a.beginPath(),a.arc(x,C,w,0,Math.PI*2),a.fill()}const _=a.createLinearGradient(c+h,u+h,c,u);_.addColorStop(0,`rgba(255,120,30,${.25+t*.5})`),_.addColorStop(.5,"rgba(255,60,10,0)"),a.fillStyle=_,a.fillRect(0,0,s,r),a.restore()}function sM(n,t,e){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);let r=e*7919+104729;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s*.58,u=a*(.16+.3*t),h=i.createRadialGradient(l,c,u*.1,l,c,u*1.25);h.addColorStop(0,"rgba(255,230,170,0.95)"),h.addColorStop(.35,"rgba(255,120,40,0.85)"),h.addColorStop(.75,"rgba(60,90,120,0.75)"),h.addColorStop(1,"rgba(20,40,70,0)"),i.fillStyle=h,i.beginPath(),i.ellipse(l,c,u*1.25,u*.62,0,0,Math.PI*2),i.fill();for(let f=0;f<10+t*14;f++){const v=o()*Math.PI*2,g=Math.sqrt(o())*u;i.strokeStyle=`rgba(255,240,220,${.35+o()*.4})`,i.lineWidth=1.2,i.beginPath(),i.arc(l+Math.cos(v)*g,c+Math.sin(v)*g*.5,1+o()*2.5,0,Math.PI*2),i.stroke()}for(let f=0;f<3;f++){const v=l+(o()-.5)*u*1.4,g=i.createLinearGradient(v,c,v,c-s*.45);g.addColorStop(0,"rgba(230,235,240,0.55)"),g.addColorStop(1,"rgba(230,235,240,0)"),i.fillStyle=g,i.beginPath(),i.ellipse(v,c-s*.2,a*.06+u*.12,s*.22,0,0,Math.PI*2),i.fill()}const d=i.createLinearGradient(l-3,0,l+3,0);d.addColorStop(0,"rgba(255,90,40,0)"),d.addColorStop(.5,"rgba(255,240,200,0.95)"),d.addColorStop(1,"rgba(255,90,40,0)"),i.fillStyle=d,i.fillRect(l-3-t*2,0,6+t*4,c)}function rM(n,t,e){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);let r=e*4211+977;const o=()=>(r=(r*9301+49297)%233280)/233280,l=a/2,c=s/2,u=a*(.2+.08*t),h=110-t*90,d=i.createRadialGradient(l,c,u*.6,l,c,u*2);d.addColorStop(0,`hsla(${h},90%,55%,${.15+t*.4})`),d.addColorStop(1,`hsla(${h},90%,55%,0)`),i.fillStyle=d,i.fillRect(0,0,a,s);const f=12+Math.round(t*6);i.strokeStyle=`hsl(${h},70%,62%)`,i.fillStyle=`hsl(${h},80%,70%)`,i.lineWidth=2;for(let g=0;g<f;g++){const m=g/f*Math.PI*2+o()*.2,p=u*(1.35+o()*.25);i.beginPath(),i.moveTo(l+Math.cos(m)*u*.9,c+Math.sin(m)*u*.9),i.lineTo(l+Math.cos(m)*p,c+Math.sin(m)*p),i.stroke(),i.beginPath(),i.arc(l+Math.cos(m)*p,c+Math.sin(m)*p,2.4,0,Math.PI*2),i.fill()}const v=i.createRadialGradient(l-u*.35,c-u*.35,u*.1,l,c,u);v.addColorStop(0,`hsl(${h},70%,75%)`),v.addColorStop(.6,`hsl(${h},60%,40%)`),v.addColorStop(1,`hsl(${h},60%,18%)`),i.fillStyle=v,i.beginPath(),i.arc(l,c,u,0,Math.PI*2),i.fill();for(let g=0;g<5;g++){const m=o()*Math.PI*2,p=o()*u*.6;i.fillStyle=`hsla(${h-20},60%,25%,0.55)`,i.beginPath(),i.arc(l+Math.cos(m)*p,c+Math.sin(m)*p,u*(.1+o()*.12),0,Math.PI*2),i.fill()}}function oM(n,t,e){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);const r=a/2,o=s/2;if(t==="emp"){const l=e%2===1;i.fillStyle="#0d1a2e",i.beginPath(),i.arc(r,s*1.15,a*.62,0,Math.PI*2),i.fill();const c=i.createRadialGradient(r,s*.55,2,r,s*.55,a*(l?.46:.34));c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.25,"rgba(180,220,255,0.8)"),c.addColorStop(.6,"rgba(90,255,170,0.35)"),c.addColorStop(.85,"rgba(255,80,120,0.25)"),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,a,s),i.strokeStyle="rgba(160,255,200,0.8)",i.lineWidth=2,i.beginPath(),i.ellipse(r,s*.78,a*(l?.42:.3),s*.1,0,Math.PI,Math.PI*2),i.stroke()}else if(t==="flare"){const l=e%2===1,c=i.createRadialGradient(r-a*.12,o,2,r-a*.12,o,a*.3);c.addColorStop(0,"rgba(255,255,235,1)"),c.addColorStop(.5,"rgba(255,200,80,0.95)"),c.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=c,i.beginPath(),i.arc(r-a*.12,o,a*.3,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,150,60,0.9)",i.lineWidth=l?3.5:2.2,i.beginPath(),i.moveTo(r,o-6),i.bezierCurveTo(r+a*.25,o-s*.35,r+a*.4,o-s*.05,r+a*.42,o+4),i.stroke();const u=i.createLinearGradient(r,o,a,o);u.addColorStop(0,"rgba(255,220,140,0.9)"),u.addColorStop(1,"rgba(255,120,40,0)"),i.fillStyle=u,i.beginPath(),i.moveTo(r,o-4),i.lineTo(a,o-(l?16:9)),i.lineTo(a,o+(l?16:9)),i.lineTo(r,o+4),i.fill()}else{const l=e%2===1;let c=1234+e*77;const u=()=>(c=(c*9301+49297)%233280)/233280;i.fillStyle="#3a3f46",i.beginPath();const h=a*(l?.4:.3);for(let f=0;f<=24;f++){const v=f/24*Math.PI*2,g=h*(.8+.3*u()),m=r+Math.cos(v)*g,p=o+Math.sin(v)*g;f===0?i.moveTo(m,p):i.lineTo(m,p)}i.fill(),i.strokeStyle="rgba(200,210,225,0.55)",i.lineWidth=1;for(let f=0;f<(l?16:10);f++){const v=r+(u()-.5)*h*1.4,g=o+(u()-.5)*h*1.4,m=4+u()*3;i.beginPath();for(let p=0;p<=6;p++){const _=p/6*Math.PI*2;i.lineTo(v+Math.cos(_)*m,g+Math.sin(_)*m)}i.stroke()}const d=i.createRadialGradient(r,o,h*.7,r,o,h*1.15);d.addColorStop(0,"rgba(150,200,255,0)"),d.addColorStop(.8,"rgba(150,200,255,0.5)"),d.addColorStop(1,"rgba(150,200,255,0)"),i.fillStyle=d,i.fillRect(0,0,a,s)}}function lM(n,t,e){const i=n.getContext("2d"),a=n.width,s=n.height;i.clearRect(0,0,a,s);const r=a/2;if(t==="quake"){const o=e;i.fillStyle="#4a3b2e",i.fillRect(a*.08,s*.3,a*.84,s*.5);let l=a*.1,c=s*.55;i.strokeStyle="#ffb25a",i.shadowColor="#ff6a1a",i.shadowBlur=6+o*4,i.lineWidth=2+o*1.3,i.beginPath(),i.moveTo(l,c);for(let u=0;u<8;u++)l+=a*.1,c=s*.55+(u%2?-1:1)*s*(.05+.03*o),i.lineTo(l,c);i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(255,200,140,0.5)",i.lineWidth=1.2;for(let u=1;u<=o+1;u++)i.beginPath(),i.ellipse(r,s*.55,a*.12*u+6,s*.06*u+3,0,0,Math.PI*2),i.stroke()}else{const o=e%2===1;i.fillStyle="#3a2a22",i.beginPath(),i.moveTo(a*.02,s*.95),i.lineTo(r-a*.1,s*.66),i.lineTo(r+a*.1,s*.66),i.lineTo(a*.98,s*.95),i.fill();const l=i.createRadialGradient(r,s*.66,1,r,s*.66,a*.14);l.addColorStop(0,"rgba(255,240,180,1)"),l.addColorStop(.5,"rgba(255,110,20,0.9)"),l.addColorStop(1,"rgba(255,60,0,0)"),i.fillStyle=l,i.fillRect(0,s*.5,a,s*.3),i.strokeStyle="rgba(255,120,30,0.85)",i.lineWidth=1.5,i.beginPath(),i.moveTo(r-3,s*.68),i.lineTo(r-a*.2,s*.9),i.moveTo(r+3,s*.68),i.lineTo(r+a*.16,s*.93),i.stroke();let c=99+e*13;const u=()=>(c=(c*9301+49297)%233280)/233280,h=o?16:11;for(let f=0;f<h;f++){const v=f/h,g=s*(.6-v*.52),m=a*(.04+v*(o?.36:.26)),p=r+(u()-.5)*2*m,_=a*(.06+v*(o?.1:.07))*(.8+u()*.4),M=95+Math.round(u()*50)+Math.round(v*30);i.fillStyle=`rgba(${M},${M-8},${M-16},0.92)`,i.beginPath(),i.arc(p,g,_,0,Math.PI*2),i.fill()}const d=i.createRadialGradient(r,s*.6,1,r,s*.6,a*.2);d.addColorStop(0,"rgba(255,140,40,0.55)"),d.addColorStop(1,"rgba(255,90,20,0)"),i.fillStyle=d,i.fillRect(0,s*.35,a,s*.4)}}const mt=n=>document.getElementById(n),Tc={rock:[0,5.3],ice:[4,6.4],boil:[4.5,7.3],plague:[0,1]},mo=1e-4,ff=.99,cM=n=>mo*Math.pow(ff/mo,n/1e3),uM=n=>Math.round(Math.log(n/mo)/Math.log(ff/mo)*1e3);function zs(n){const t=n*100;return`${t<.1?fe(t,2):t<10?fe(t,1):te(t)} %`}function jh(n){switch(n.kind){case"plague":return zs(n.strain?.ifr??0);case"quake":return`M${fe(n.power??0,1)}`;case"volcano":return`VEI ${n.power}`;case"emp":return qe(n.power??0);case"flare":return`${te((n.power??0)*100)} %`;case"goo":return W("unit.kmDay",{n:te(n.power??0)});default:return co(n.spec.diameterM)}}const wl=n=>{if(n.kind==="plague")return Math.min(1,(n.strain?.ifr??0)**.35);const[t,e]=Tc[n.kind]??[0,1];return Math.min(1,Math.max(0,(Math.log10(n.spec.diameterM)-t)/(e-t)))};class hM{family="rock";kind="rock";power=0;spec;result;preset;depthM=0;strain={r0:4,ifr:.02,travel:.5,incubH:10,infectH:30};lastOf;onChange=()=>{};seaKm3=()=>0;shownDead=0;targetDead=0;constructor(){this.preset=Ec.find(a=>a.id==="city"),this.lastOf={rock:this.preset,ice:Jn("ice")[1],boil:Jn("boil")[1],plague:Jn("plague")[2],tech:Jn("tech")[0],geo:Jn("geo")[1]},this.spec={...this.preset.spec},this.result=Ph("rock",this.spec),mt("cats").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>this.setKind(a.dataset.kind))),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT")return;const s=Jn(this.family),r=Number(a.key);r>=1&&r<=s.length&&this.select(s[r-1]);const o={z:"rock",x:"ice",c:"boil",v:"plague",b:"tech",g:"geo"};o[a.key.toLowerCase()]&&this.setKind(o[a.key.toLowerCase()])}),mt("btnTune").addEventListener("click",()=>{mt("tune").classList.toggle("hidden"),mt("btnTune").classList.toggle("on",!mt("tune").classList.contains("hidden"))}),mt("wName").addEventListener("click",()=>mt("btnTune").click());const t=mt("sDiam"),e=mt("sVel"),i=mt("sAng");t.addEventListener("input",()=>{this.spec.diameterM=this.sliderToDiam(+t.value),this.custom()}),e.addEventListener("input",()=>{this.spec.velocityKms=+e.value,this.custom()}),i.addEventListener("input",()=>{this.spec.angleDeg=+i.value,this.custom()}),mt("sComp").querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{this.spec.composition=a.dataset.v,this.custom()})),mt("sR0").addEventListener("input",a=>{this.strain.r0=+a.target.value,this.custom()}),mt("sIfr").addEventListener("input",a=>{this.strain.ifr=cM(+a.target.value),this.custom()}),mt("sTravel").addEventListener("input",a=>{this.strain.travel=+a.target.value/100,this.custom()}),Jd(()=>this.refreshText()),this.buildSlots(),this.select(this.preset)}setKind(t){const e=$r(t);e!==this.family&&(this.family=e,this.buildSlots(),this.select(this.lastOf[e]))}buildSlots(){const t=mt("weapons");t.innerHTML="",Jn(this.family).forEach((i,a)=>{const s=document.createElement("button");s.className="weapon",s.dataset.id=i.id,s.innerHTML='<canvas width="72" height="72"></canvas><span class="sz"></span>';const r=s.querySelector("canvas");i.kind==="boil"?sM(r,wl(i),a+3):i.kind==="plague"?rM(r,wl(i),a+3):i.kind==="emp"||i.kind==="flare"||i.kind==="goo"?oM(r,i.kind,a):i.kind==="quake"||i.kind==="volcano"?lM(r,i.kind,a):aM(r,wl(i),i.spec.composition,a+3+(i.kind==="ice"?20:0)),s.addEventListener("click",()=>this.select(i)),t.appendChild(s)}),mt("cats").querySelectorAll("button").forEach(i=>i.classList.toggle("on",i.dataset.kind===this.family)),mt("tune").dataset.kind=this.family,mt("arsenal").dataset.kind=this.family;const e=this.family!=="tech"&&this.family!=="geo";mt("btnTune").classList.toggle("hidden",!e),e||(mt("tune").classList.add("hidden"),mt("btnTune").classList.remove("on")),this.refreshText()}select(t){this.preset=t,this.kind=t.kind,this.power=t.power??0,this.lastOf[$r(t.kind)]=t,this.spec={...t.spec},this.depthM=t.depthM??0,t.strain&&(this.strain={...t.strain}),document.querySelectorAll(".weapon").forEach(e=>e.classList.toggle("active",e.dataset.id===t.id)),this.syncSliders(),this.recompute()}custom(){this.preset=null,document.querySelectorAll(".weapon").forEach(t=>t.classList.remove("active")),this.syncSliders(),this.recompute()}sliderToDiam(t){const[e,i]=Tc[this.kind]??[0,1],a=Math.pow(10,e+(i-e)*t/1e3);return a<100?Math.round(a):a<1e4?Math.round(a/10)*10:Math.round(a/1e3)*1e3}diamToSlider(t){const[e,i]=Tc[this.kind]??[0,1];return Math.round((Math.log10(t)-e)/(i-e)*1e3)}syncSliders(){mt("sDiam").value=String(this.diamToSlider(this.spec.diameterM)),mt("sVel").value=String(this.spec.velocityKms),mt("sAng").value=String(this.spec.angleDeg),mt("sComp").querySelectorAll("button").forEach(t=>t.classList.toggle("on",t.dataset.v===this.spec.composition)),mt("vDiam").textContent=co(this.spec.diameterM),mt("vVel").textContent=`${this.spec.velocityKms} km/s`,mt("vAng").textContent=`${this.spec.angleDeg}°`,mt("sR0").value=String(this.strain.r0),mt("sIfr").value=String(uM(this.strain.ifr)),mt("sTravel").value=String(Math.round(this.strain.travel*100)),mt("vR0").textContent=fe(this.strain.r0,1),mt("vIfr").textContent=zs(this.strain.ifr),mt("vTravel").textContent=W(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`)}recompute(){this.result=Ph(this.kind,this.spec,this.depthM,this.strain,this.power),this.refreshText(),this.onChange()}seaDelta(){if(!this.result.waterKm3)return 0;const t=this.seaKm3();return Ks(t+this.result.waterKm3)-Ks(t)}refreshText(){const t=this.result,e=this.seaDelta();document.querySelectorAll(".weapon").forEach(o=>{const l=Ec.find(c=>c.id===o.dataset.id);o.querySelector(".sz").textContent=jh(l),o.title=`${xl(l.id)} — ${Lh(l.id)}`,o.setAttribute("aria-label",o.title)}),mt("cats").querySelectorAll("button").forEach(o=>{o.title=W(`cat.${o.dataset.kind}`),o.setAttribute("aria-label",o.title)}),mt("wName").textContent=this.preset?xl(this.preset.id):W("detail.custom.name"),mt("wName").title=this.preset?Lh(this.preset.id):W("detail.custom.blurb"),mt("wSize").textContent=t.kind==="plague"?`R₀ ${fe(this.strain.r0,1)}`:this.preset&&$r(t.kind)!==t.kind?jh(this.preset):co(this.spec.diameterM);const i=l1(t,e);mt("wThreat").innerHTML=Array.from({length:5},(o,l)=>`<i class="${l<i?"on":""}">${po.skull}</i>`).join(""),mt("wThreat").title=`${W("detail.threat")}: ${W(`threat.${i}`)}`,mt("wThreat").dataset.level=String(i);const a=`${Vi(Math.abs(t.waterKm3))} km³`;t.kind==="rock"?mt("wCmp").textContent=`${W(`comp.${this.spec.composition}`)} · ${t1(t.energyMt)}`:t.kind==="ice"?mt("wCmp").textContent=W("detail.ice",{vol:a,sea:zi(e)}):t.kind==="boil"?mt("wCmp").textContent=W("detail.boil",{vol:a,sea:zi(e)}):t.kind==="plague"?mt("wCmp").textContent=W("detail.plague",{ifr:zs(this.strain.ifr),toll:Vi((t.toll??0)*Qi)}):mt("wCmp").textContent=W(`detail.${t.kind}`,{r:qe(t.blackout??0),pct:te((t.blackout??0)*100),v:te(t.gooSpeed??0),len:qe(t.lengthKm??0),energy:ua(t.energyMt)});let s;t.kind==="emp"||t.kind==="flare"?s=[[W("stat.blackout"),t.kind==="emp"?qe(t.blackout??0):`${te((t.blackout??0)*100)} %`,"c4"],[W("stat.indirect"),zs(t.indirect??0),"c2"]]:t.kind==="goo"?s=[[W("stat.goo"),W("unit.kmDay",{n:te(t.gooSpeed??0)}),"c1"],[W("stat.gooAll"),W("stat.gooAllV"),"c2"]]:t.kind==="quake"?s=[[W("stat.quake"),`M${fe(t.magnitude,1)}`,"c1"],[W("stat.rupture"),qe(t.lengthKm??0),"c2"],[W("stat.shaking"),qe(t.thermalR),"c3"],[W("stat.energy"),ua(t.energyMt),""]]:t.kind==="volcano"?s=[[W("stat.caldera"),qe(t.craterR*2),"c1"],[W("stat.pyro"),qe(t.blastR),"c2"],[W("stat.ash"),qe(t.lengthKm??0),"c4"],[W("stat.sunlight"),`${te(Math.exp(-(t.dustTau??0))*100)} %`,"c3"]]:t.kind==="plague"?s=[[W("tune.r0"),fe(this.strain.r0,1),"c3"],[W("tune.ifr"),zs(this.strain.ifr),"c1"],[W("tune.travel"),W(`travel.${Math.min(3,Math.floor(this.strain.travel*4))}`),""],[W("stat.toll"),Vi((t.toll??0)*Qi),"c2"]]:t.kind==="boil"?s=[[W("stat.boiled"),a,"c3"],[W("stat.sea"),zi(e),""],[W("stat.energy"),ua(t.energyMt),""],[W("stat.scald"),qe(t.thermalR),"c3"]]:(s=[[W("stat.energy"),ua(t.energyMt),""],t.airburst?[W("stat.airburst"),W("stat.airburstAlt",{alt:te(t.burstAltKm)}),""]:[W("stat.crater"),qe(t.craterR*2),"c1"],[W("stat.collapse"),qe(t.blastR),"c2"],[W("stat.fire"),qe(t.thermalR),"c3"]],t.kind==="ice"?s.push([W("stat.water"),a,""],[W("stat.sea"),zi(e),""]):s.push([W("stat.glass"),qe(t.lightR),"c4"],[W("stat.quake"),`M${fe(Math.max(0,t.magnitude),1)}`,""]));let r=s.map(([o,l,c])=>`<div class="${c}"><span>${o}</span><b>${l}</b></div>`).join("");t.globalKill>.01&&(r+=`<div class="wide">${W(t.kind==="boil"?"stat.steam":"stat.winter",{pct:te(t.globalKill*100)})}</div>`),mt("stats").innerHTML=r}setPopulation(t,e,i,a,s,r){mt("pop").textContent=te(t),this.targetDead=e,mt("citiesLost").textContent=String(a),mt("impactCount").textContent=String(s),mt("winter").classList.toggle("hidden",!r),mt("deadBar").style.width=`${Math.min(100,e/i*100)}%`}setSea(t,e){const i=mt("seaGauge"),a=Math.abs(t)>=.05||Math.abs(e)>=.05;if(i.classList.toggle("hidden",!a),!a)return;const s=e>t+.05?"▲":e<t-.05?"▼":"";i.querySelector("b").textContent=`${zi(t)} ${s}`.trim(),i.classList.toggle("rising",s==="▲"),i.classList.toggle("falling",s==="▼")}setTemp(t){const e=mt("tempGauge"),i=Math.abs(t)>=.5;e.classList.toggle("hidden",!i),i&&(e.querySelector("b").textContent=ho(t),e.classList.toggle("cold",t<0))}setSun(t){const e=mt("sunGauge"),i=t<.9;e.classList.toggle("hidden",!i),i&&(e.querySelector("b").textContent=`${Math.round(t*100)} %`)}setPlagues(t,e){const i=mt("plagues");for(;i.children.length>t.length;)i.lastElementChild.remove();for(;i.children.length<t.length;){const a=document.createElement("div");a.className="plague-row",a.innerHTML='<span class="pn"></span><b class="ps"></b><span class="pv"><span class="pl"></span><i class="vax-bar"><i></i></i><span class="pp"></span></span>',i.appendChild(a)}t.forEach((a,s)=>{const r=i.children[s];r.querySelector(".pn").textContent=`☣ ${a.name}`,r.querySelector(".ps").textContent=Vi(a.sick);const o=r.querySelector(".pv");o.style.visibility=a.prog<0?"hidden":"";const l=a.ready?a.jabbed:Math.max(0,a.prog);r.querySelector(".pl").textContent=W(a.ready?"status.vaxRollout":"status.vax"),r.querySelector(".pp").textContent=`${Math.floor(l*100)} %`,r.querySelector(".vax-bar i").style.width=`${Math.round(l*100)}%`,r.classList.toggle("ready",a.ready),r.classList.toggle("mutable",a.mutable&&t.length>1)}),mt("btnMutate").classList.toggle("hidden",!e)}get weaponName(){return this.preset?xl(this.preset.id):W("detail.custom.name")}logTopT=0;tick(t){if(this.logTopT-=t,this.logTopT<=0){this.logTopT=.25;const e=document.getElementById("status");if(e){const i=`${Math.round(e.getBoundingClientRect().bottom+10)}px`,a=mt("log");a.style.top!==i&&(a.style.top=i)}}if(this.shownDead!==this.targetDead){const e=this.targetDead-this.shownDead;this.shownDead+=e*Math.min(1,t*3)+Math.sign(e),Math.abs(this.targetDead-this.shownDead)<2&&(this.shownDead=this.targetDead),mt("dead").textContent=te(Math.max(0,this.shownDead))}}dateText="";setDate(t){const e=new Date(t),i=zn()==="fi",a=e.toLocaleDateString(i?"fi-FI":"en-GB",{day:"numeric",month:i?"numeric":"short",year:"numeric"}),s=e.toLocaleTimeString(i?"fi-FI":"en-GB",{hour:"2-digit",minute:"2-digit"}),r=i?`${a} klo ${s}`:`${a} · ${s}`;r!==this.dateText&&(this.dateText=r,mt("worldDate").textContent=r)}setReadout(t){mt("readout").textContent=t}log(t,e="impact"){const i=document.createElement("div");i.className=`entry ${e}`,i.innerHTML=t;const a=mt("log");for(a.prepend(i);a.children.length>4;)a.lastElementChild.remove();setTimeout(()=>{i.style.opacity="0"},8e3),setTimeout(()=>i.remove(),9e3)}flash(t){const e=mt("flash");e.style.transition="none",e.style.opacity=String(Math.min(.95,t)),e.offsetWidth,e.style.transition=`opacity ${.6+t*1.5}s ease-out`,e.style.opacity="0"}}class dM{track=document.getElementById("tickerTrack");viewport=this.track.parentElement;tag=document.getElementById("ticker");pending=[];onTap=null;constructor(){this.track.addEventListener("click",t=>{const e=t.target.closest(".tick[data-lat]");!e||!this.onTap||(e.classList.add("tapped"),this.onTap(Number(e.dataset.lat),Number(e.dataset.lon)))})}offset=0;breakingT=0;push(t,e=!1,i){e?this.pending.unshift({text:t,breaking:e,where:i}):this.pending.push({text:t,breaking:e,where:i}),this.pending.length>12&&(this.pending.length=12)}refreshTag(){document.getElementById("tickerTag").textContent=W(this.tag.classList.contains("is-breaking")?"ticker.breaking":"ticker.tag")}clear(){this.pending=[],this.track.innerHTML="",this.offset=this.viewport.clientWidth}update(t){const e=this.viewport.clientWidth;this.track.childElementCount===0&&(this.offset=Math.max(this.offset,e*.6));const i=this.offset+this.track.scrollWidth;if(this.pending.length&&i<e-30){const l=this.pending.shift(),c=document.createElement("span");c.className=`tick${l.breaking?" breaking":""}`,c.textContent=l.text,l.where&&(c.dataset.lat=String(l.where.lat),c.dataset.lon=String(l.where.lon),c.title=W("ticker.fly")),this.track.childElementCount===0&&(this.offset=e),this.track.appendChild(c),l.breaking&&(this.breakingT=6)}const a=this.pending.some(l=>l.breaking),s=(70+Math.min(4,this.pending.length)*25)*(a?3:1);this.offset-=s*t;const r=this.track.firstElementChild;r&&this.offset+r.offsetWidth<0&&(this.offset+=r.offsetWidth,r.remove()),this.track.style.transform=`translate3d(${this.offset.toFixed(1)}px,0,0)`,this.breakingT=Math.max(0,this.breakingT-t);const o=this.breakingT>0;o!==this.tag.classList.contains("is-breaking")&&(this.tag.classList.toggle("is-breaking",o),this.refreshTag())}}class fM{constructor(t,e,i){this.impacts=t,this.describe=e,this.onEngage=i;const a=this.modal.querySelector(".ticks");for(let s=0;s<12;s++){const r=s/12*Math.PI*2,o=document.createElementNS("http://www.w3.org/2000/svg","line");o.setAttribute("x1",String(50+Math.cos(r)*38)),o.setAttribute("y1",String(50+Math.sin(r)*38)),o.setAttribute("x2",String(50+Math.cos(r)*43)),o.setAttribute("y2",String(50+Math.sin(r)*43)),a.appendChild(o)}this.slider.addEventListener("input",()=>this.select(+this.slider.value)),document.getElementById("tmCancel").addEventListener("click",()=>this.close()),this.modal.addEventListener("click",s=>{s.target===this.modal&&this.close()}),this.engage.addEventListener("click",()=>{const s=+this.slider.value;s>=this.n||(this.close(),this.onEngage(s))})}modal=document.getElementById("timeMachine");list=document.getElementById("tmList");slider=document.getElementById("tmSlider");target=document.getElementById("tmTarget");engage=document.getElementById("tmEngage");n=0;open(){const t=this.impacts();this.n=t.length,this.list.innerHTML="";const e=(i,a,s="")=>{const r=document.createElement("button");r.className=`tm-row ${s}`,r.dataset.k=String(i),r.innerHTML=a,r.addEventListener("click",()=>this.select(i)),this.list.appendChild(r)};e(0,`<span class="dot"></span>${W("tm.pristine")}`,"pristine"),t.forEach((i,a)=>e(a+1,`<span class="dot"></span>${W("tm.entry",{n:a+1,where:this.describe(i)})}`)),this.slider.max=String(this.n),this.slider.disabled=this.n===0,this.select(Math.max(0,this.n-1)),this.n===0&&(this.target.textContent=W("tm.empty")),this.modal.classList.remove("hidden"),this.list.lastElementChild?.scrollIntoView({block:"nearest"})}close(){this.modal.classList.add("hidden")}select(t){this.slider.value=String(t),this.list.querySelectorAll(".tm-row").forEach(a=>{const s=+a.dataset.k;a.classList.toggle("erased",s>t),a.classList.toggle("sel",s===t)});const e=t===0?W("tm.pristine"):W("tm.before",{n:t+1});this.target.textContent=this.n===0?W("tm.empty"):W("tm.target",{label:e}),this.engage.disabled=t>=this.n;const i=this.modal.querySelector(".h1");i&&(i.style.transform=`rotate(${-(this.n-t)*40}deg)`)}labelFor(t){return t===0?W("tm.pristine"):W("tm.before",{n:t+1})}}function pM(n){return n>7e3?1/0:n>3500?12e6:n>1800?4e6:n>900?15e5:n>350?5e5:0}class mM{root=document.createElement("div");els=new Map;order;v=new P;camDir=new P;placed=[];lang="";timer=0;hud=[];constructor(t){this.root.id="cityLabels",document.getElementById("stage").after(this.root),this.order=[...t].sort((e,i)=>i.pop0-e.pop0)}el(t){let e=this.els.get(t);return e||(e=document.createElement("div"),e.className="clabel",e.innerHTML="<i></i><span></span>",this.root.appendChild(e),this.els.set(t,e)),e}update(t,e,i,a,s,r){this.timer-=t;const o=this.timer<=0||this.lang!==zn();o&&(this.timer=.5,this.lang=zn(),this.hud=["ticker","status","btnMenu","menu","arsenal","log"].flatMap(d=>{const f=document.getElementById(d);if(!f||f.classList.contains("hidden"))return[];const v=d==="log"&&f.lastElementChild?f.lastElementChild.getBoundingClientRect():f.getBoundingClientRect(),g=d==="log"&&f.firstElementChild?f.firstElementChild.getBoundingClientRect().top:v.top;return v.width>0?[{x0:v.left-4,y0:g-4,x1:v.right+4,y1:v.bottom+4}]:[]}));const l=pM(i),c=e.position.length();this.camDir.copy(e.position).normalize();const u=wt/c;this.placed.length=0,this.placed.push(...this.hud);let h=0;for(const d of this.order){const f=this.els.get(d),v=()=>{f&&f.style.display!=="none"&&(f.style.display="none")};if(d.pop0<l||h>=60){v();continue}if(d.dir.dot(this.camDir)<u+.01){v();continue}if(this.v.copy(d.dir).multiplyScalar(wt+.5).project(e),this.v.z>1||Math.abs(this.v.x)>1.05||Math.abs(this.v.y)>1.05){v();continue}const g=(this.v.x*.5+.5)*a,m=(-this.v.y*.5+.5)*s,p=zn()==="fi"?d.nameFi:d.name,_=p.length*7.5+22,M=18,x={x0:g-6,y0:m-M/2,x1:g-6+_,y1:m+M/2};if(this.placed.some(w=>x.x0<w.x1&&x.x1>w.x0&&x.y0<w.y1&&x.y1>w.y0)){v();continue}this.placed.push(x),h++;const C=this.el(d);if(o||C.style.display==="none"){const w=d.alive/d.pop0,T=r(d)>.5?"drowned":w<.05?"dead":w<.6?"hurt":"";C.className=`clabel ${T}`,C.querySelector("span").textContent=p,C.classList.toggle("big",d.pop0>=8e6)}C.style.display="",C.style.transform=`translate(${g.toFixed(1)}px, ${m.toFixed(1)}px)`}}setVisible(t){this.root.style.display=t?"":"none"}}const It={en:"President",fi:"presidentti"},$t={en:"Prime Minister",fi:"pääministeri"},qh={en:"Chancellor",fi:"liittokansleri"},gM={en:"King",fi:"kuningas"},Xh={en:"Emir",fi:"emiiri"},vM={US:It,BR:It,MX:It,AR:It,CO:It,PE:It,CL:It,VE:It,EC:It,UY:It,CU:It,FR:It,KR:It,PH:It,ID:It,EG:It,NG:It,TR:It,RU:It,IR:It,ZA:It,KE:It,UA:It,FI:It,CN:It,TW:It,AO:It,TZ:It,UG:It,GH:It,SN:It,CI:It,DZ:It,ZM:It,ZW:It,CD:It,AF:It,UZ:It,KZ:It,BY:It,LK:It,MG:It,SD:{en:"General",fi:"kenraali"},MM:{en:"Junta leader",fi:"juntan johtaja"},JP:$t,IN:$t,GB:$t,PK:$t,TH:$t,MY:$t,ES:$t,CA:$t,AU:$t,IT:$t,IL:$t,NL:$t,SE:$t,NO:$t,DK:$t,BD:$t,GR:$t,PT:$t,NZ:$t,HU:$t,PL:$t,CZ:$t,BE:$t,NP:$t,SG:$t,VN:$t,ET:$t,IQ:$t,RO:$t,MN:$t,EE:$t,LV:$t,LT:$t,IS:$t,IE:{en:"Taoiseach",fi:"pääministeri"},DE:qh,AT:qh,MA:gM,SA:{en:"Crown Prince",fi:"kruununprinssi"},QA:Xh,KW:Xh,AE:It,KP:{en:"Supreme Leader",fi:"korkein johtaja"},HK:{en:"Chief Executive",fi:"hallintojohtaja"},CH:{en:"Federal Council",fi:"liittoneuvosto"}},xM={US:"PBS NewsHour",GB:"BBC",FI:"Yle",SE:"SVT",NO:"NRK",DK:"DR",IS:"RÚV",EE:"ERR",DE:"Tagesschau",AT:"ORF",CH:"SRF",FR:"France 24",BE:"RTBF",NL:"NOS",IE:"RTÉ",ES:"RTVE",PT:"RTP",IT:"RAI",GR:"ERT",PL:"TVP",CZ:"ČT24",HU:"M1",RO:"TVR",UA:"Suspilne",RU:"Channel One",BY:"Belarus-1",TR:"TRT",JP:"NHK",KR:"KBS",KP:"KCTV",CN:"CCTV",HK:"RTHK",TW:"PTS",IN:"Doordarshan",PK:"PTV",BD:"BTV",LK:"Rupavahini",NP:"NTV",TH:"Thai PBS",VN:"VTV",MY:"RTM",SG:"CNA",ID:"TVRI",PH:"PTV-4",AU:"ABC",NZ:"RNZ",CA:"CBC",MX:"Canal Once",BR:"TV Brasil",AR:"TV Pública",CL:"TVN",CO:"RTVC",PE:"TV Perú",VE:"VTV Venezuela",EC:"Ecuador TV",UY:"TNU",CU:"Cubavisión",EG:"Nile TV",SA:"Al Arabiya",AE:"Dubai TV",QA:"Al Jazeera",KW:"KTV",IQ:"Al Iraqiya",IR:"IRIB",IL:"Kan",MA:"2M",DZ:"EPTV",NG:"NTA",GH:"GBC",KE:"KBC",ET:"EBC",ZA:"SABC",TZ:"TBC",UG:"UBC",ZW:"ZBC",ZM:"ZNBC",AO:"TPA",SN:"RTS",CI:"RTI",CD:"RTNC",SD:"Sudan TV",MG:"TVM",AF:"RTA",UZ:"Uzbekistan 24",KZ:"Khabar",MN:"MNB",MM:"MRTV",LV:"LSM",LT:"LRT"},yM={en:"Head of state",fi:"valtionpäämies"},MM={en:"State TV",fi:"Valtion tv"},_M={plagueZero:['Mystery illness in {city}: doctors report a fever "unlike anything we have seen"',"{city} hospital isolates traveller with unknown virus — staff told not to speak to press",'"{virus}"? Leaked lab memo names new pathogen found in {city}','{country} health ministry: "No cause for alarm" over cluster of cases in {city}',"Patient zero? Airport cleaner in {city} is first known case of {virus}"],plagueSpread:["{virus} reaches {city} — first case linked to a flight from {second}","{city} confirms {virus} infection; {country} closes schools","Passengers from {second} quarantined at {city} airport, but the virus is already out","{country} reports first {virus} cases in {city}. Masks sold out within an hour",'"We thought we had more time": {city} mayor as {virus} arrives from {second}'],plagueCity:["{city} OVERWHELMED: hospitals turn people away as {virus} deaths reach {dead}","Mass graves dug in the parks of {city}; {country} army takes over funerals","Streets of {city} empty — the only traffic is ambulances. {dead} dead of {virus}","{refuge} closes its roads to refugees from plague-stricken {city}","Night falls on {city} and the lights stay off: whole districts abandoned to {virus}"],plagueWave:["{virus} PANDEMIC: {sick} infected worldwide, {dead} dead","WHO: {virus} now in every continent. {sick} sick, no vaccine in sight","Global economy halts as {sick} lie ill with {virus}; supply chains collapse","Airlines ground every flight on Earth. Too late: {sick} already infected"],plagueEnd:["{virus} burns out — survivors count {dead} dead and bury them in silence","Last {virus} patient in {city} discharged. The world is quiet now","Plague over: {dead} gone. Scientists still cannot explain where {virus} came from"],iceStrike:["ICE MOON SHATTERS over the {ocean}: {vol} of meltwater will raise every sea by {sea}","Hail the size of houses falls near {city} — scientists warn the seas will rise {sea}",'"It is just water," insists {country} official as {vol} of alien ice rains down near {city}',"Astronomers confirm the slush cloud over the {ocean} was a moon. Coastal {country} told to pack","Insurers suspend flood cover worldwide after ice strike near {city}"],boilStart:["{ocean} BOILING: steam column off {city} rises above the jet stream","Beam from orbit turns the sea off {city} into soup — {vol} of water gone as steam",'Fishing fleet of {country} returns with a pre-cooked catch. Ministry: "We did not do this"','Sauna weather in {city}: 100 % humidity, sea surface "rolling like a pot"','Shipping lanes in the {ocean} closed: "The water is literally boiling," says coast guard'],seaRise:["SEA LEVEL {sea}: waves lap at the doors of {city}","Seas now {sea} above normal — {country} moves its parliament to higher ground",'Beachfront property in {city} is now just "front". Sea level: {sea}',"Mass exodus from {city} as the tide stops going out. Sea level: {sea}","Atlases reprinted worldwide as the sea reaches {sea}; {country} loses its coast"],seaFall:["Sea level {sea}: ships in the harbour of {city} sit on mud","The {ocean} retreats — {city} wakes up kilometres from the coast","{country} claims the newly dry seabed. Neighbours object. Sea level: {sea}","Treasure hunters swarm the exposed seafloor off {city} (sea level {sea})","Port of {city} declared an inland city after the sea drops to {sea}"],shelfDry:["Ice Age déjà vu: you can now walk from {city} across the dry continental shelf","Land bridges return! Sea level {sea} exposes the shelves off {country}","Oil rigs off {country} now stand in a desert of salt and mud"],waterWorld:["WATER WORLD: with the sea at {sea}, only the peaks of {country} remain above the waves","The last dry land in {country} is a ridge of rock. Sea level {sea}","Humanity's remaining {alive} cling to mountaintops as the sea reaches {sea}"],dryWorld:["THE OCEANS ARE GONE. The last puddle of the {ocean} boiled off at {sea}","From orbit, Earth looks like Mars: salt plains where the {ocean} used to be","Survivors gaze into the empty {ocean} basin — 11 km deep and bone dry"],cityFlooded:["{city} GOES UNDER: {dead} drowned as the sea pours into the streets","Water closes over {city} — {country} declares the city lost","Divers report the skyline of {city} is now a reef. {dead} dead","Last boat leaves {city} as the sea reaches the rooftops","{refuge} braces for refugees from drowned {city}"],tsunamiHit:["TSUNAMI REACHES {city}: {runup}-metre wave sweeps the waterfront, {dead} dead","Wall of water from {ocean} strikes {city} — streets turn into rivers, {dead} drowned","{city} hit by {runup} m wave hours after the impact; {country} coast guard overwhelmed","Harbour of {city} emptied seconds before the wave arrived. {dead} did not make it","Aerial footage: {city} lowlands under water after {runup} m tsunami"],foreshadow:['{media}: amateur astronomers near {city} film "a new star that keeps getting brighter"',"Dogs howling across {city} tonight; owners baffled",'{city} observatory requests "urgent call" with {country} defence ministry','Strange light in the sky over {city} — "probably a weather balloon", officials say','{media} interrupts broadcast: object on approach "may" be heading toward {country}'],afterHours:['{media} LIVE: rescue teams reach the edge of the {city} zone; "nothing left to search"',"{leader} of {country} lands near {city}, tours the devastation by helicopter","Hours after the strike, fires still burn around {city}. Toll revised to {dead}","Blood banks in {refuge} run dry as survivors from {city} arrive",'Phone networks around {city} collapse under the weight of a million "are you alive?" messages'],afterDay:["{country} declares a national day of mourning for {city}","The day after: {media} shows the first ground images of what used to be {city}",'{leader} of {country}: "We will rebuild {city}". Engineers: "Rebuild it where?"',"Death toll for {city} revised again: {dead}. Search teams stand down","World sends aid to {country}; first planes land in {refuge}"],afterWeek:["One week on: tent cities around {refuge} house the survivors of {city}",'Crater tours near {city} sold out; officials in {country} "disgusted but interested"',"{media} documentary on the {city} strike breaks viewing records",'Insurers rule {city} strike an "act of villain", refuse all claims',"{leader} of {country} unveils a memorial for {city}. It is very large. So was the rock."],coldSnap:["Snow in July: {city} wakes up to frost as the world cools by {temp}","Harvests fail across {country} under a sky that never clears",'{media}: "Wear everything you own." {city} records its coldest summer day ever',"Supermarkets in {city} ration bread as the impact winter bites ({temp})"],deepFreeze:["THE LONG NIGHT: world temperature {temp}; the sea freezes at {city}",'Glaciers creep down the valleys around {city}. Scientists: "This is an ice age"',"{leader} of {country} orders every forest cut for firewood","Polar bears seen walking south past {city}"],heatWave:["Steam greenhouse: the world is {temp} warmer and {city} swelters","Crops wither in {country}; reservoirs around {city} turn to cracked mud","{media}: tarmac melts in {city}, trains halted as rails buckle","Air conditioners sold out from {city} to {refuge}"],scorch:["HOTHOUSE EARTH: {temp} and rising; {city} evacuated to the mountains","Forests burn on every continent; the sky over {city} is orange at noon","Nights in {city} no longer cool below 40 °C. {leader} of {country} declares a state of emergency","The tropics are uninhabitable, say scientists. {country} begins moving north"],iceMelt:["The ice caps are going: the sea has reached {sea}; {city} builds walls","Greenland is turning green. Sea level {sea} and climbing","Antarctic ice shelves collapse one after another; {city} harbour floods at every tide","Mapmakers give up: coastlines redrawn weekly as the sea passes {sea}"],vaxRace:["Race for a {virus} vaccine: labs in {city} work around the clock",'{leader} of {country} promises a {virus} vaccine "within weeks"',"{media}: scientists in {city} sequence {virus} in record time","Billionaires pledge fortunes to the {virus} vaccine; Dr. Chaos pledges nothing"],vaxStall:["Vaccine hopes fade: the {virus} labs in {city} fall silent",'"There is nobody left to run the trials" — {city} vaccine team in tears',"{virus} vaccine research collapses as the scientists themselves fall ill"],vaxReady:["BREAKTHROUGH: {city} scientists unveil a {virus} vaccine","Church bells ring in {city}: the {virus} vaccine works","{leader} of {country} gets the first {virus} jab live on {media}","Queues around the block in {city} as the {virus} vaccine arrives"],vaxRollout:["{pct} of survivors vaccinated against {virus}; {city} reopens its cafés",'Vaccine trucks roll out of {city}; "the end is in sight", say officials',"{media}: hospitals in {city} empty for the first time since {virus} struck"],mutation:['NEW VARIANT: {virus} detected in {city} — "the vaccine does nothing"',"Doctors in {city} report re-infections: {virus} has mutated","{virus} variant tears through vaccinated {city}; {country} reimposes lockdown",'{media}: "It changed. It is as if it knew." {virus} spreads from {city}'],emp:["DARKNESS OVER {country}: a flash in the sky, then every light from {city} to the horizon goes out",'{city}: cars stop dead in the streets, phones are bricks — "it was like the sky blinked"',"{media} off the air across {country} after a nuclear flash 400 km overhead","Planes fall silent over {country}; {leader} cannot be reached"],empAfter:["Day three without power in {city}: taps run dry, hospitals on candles",'{country} grid "will take months to rebuild" — every transformer is fried',"Survivors in {city} trade bottled water for bread; {refuge} still has light"],flare:["AURORAS OVER THE EQUATOR as a solar superstorm melts the world’s power grids","The sky over {city} turns green and red; then the lights go out",'{media}: "This is the Carrington Event of our age" — transformers explode across {country}',"Satellites tumble, GPS dead, every flight grounded after the sun lashes out"],flareAfter:["Without satellites, {country} navigates by paper maps and stars","Candle prices up 4,000 % in {city}","Engineers in {refuge} work by daylight to rebuild a grid that no longer exists"],goo:['Grey film spreading from a field near {city}: "it is eating the grass, then the soil"',"{country} army fires on the grey tide outside {city}. The tide doesn’t notice",'Scientists in {city} confirm self-replicating machines: "They are making more of themselves out of everything"',"Satellite images: a grey stain grows by the hour around {city}"],gooCity:["{city} IS GONE — swallowed by the grey tide; {refuge} next",'Last broadcast from {city}: "It is coming up the stairs"',"The grey reaches {city}. {leader} of {country} orders bridges blown"],megaquake:["M{mag} MEGAQUAKE: {city} shaken to rubble, {dead} feared dead","The ground tore open near {city}; {country} reports a rupture hundreds of kilometres long",'{media}: "It went on for four minutes" — survivors in {city}',"Fires break out across {city} after the M{mag} quake; water mains are broken"],quakeAfter:["Aftershocks keep {city} on its knees; rescuers dig with bare hands","{country}: a new lake fills a valley the quake dammed overnight",'Seismologists: the {city} rupture was "physically impossible". It happened anyway'],volcano:["SUPERERUPTION near {city}: a column of ash 40 km high, the sky goes black","Pyroclastic flows engulf the country around {city}; {dead} feared dead","{media} live: ash falling like snow on {refuge}, hundreds of kilometres away","{country} declares the whole region lost as the caldera near {city} collapses"],volcanoAfter:["Ash blankets {country}: roofs collapse under the weight, crops buried","Red sunsets everywhere: volcanic haze circles the globe from {city}","Year without a summer? Farmers fear the worst as {country} freezes in July"],cityDirect:["{city} WIPED OFF THE MAP: {energy} impact leaves {dead} dead","Direct hit on {city} — {country} declares national emergency as death toll reaches {dead}",'"There is no {city} anymore," says shaken {country} official after {energy} strike',"{crater}-wide crater now sits where downtown {city} used to be","Sirens fall silent in {city}: {dead} feared dead after rock from space hits the city centre","Satellite images show {city} reduced to ash; {country} begs the world for help","{media} loses contact with its {city} studio mid-sentence. {dead} feared dead"],cityNight:["{city} hit at {time} local time — most of the {dead} victims were asleep","Night turns to day over {city} as {energy} fireball strikes at {time}",'Insomniacs in {city} report "a second sun" seconds before impact. {dead} dead'],cityNear:["Impact {dist} km from {city}: {dead} killed, windows shattered across {country}","{city} survives — barely. Strike {dist} km away kills {dead}","Shockwave rolls into {city} from impact site {dist} km away; {dead} dead","Residents of {city} watched the fireball from their balconies. {dead} did not survive",'"We heard it before we saw it": {city} shaken by strike {dist} km out of town'],rural:["Remote {country} struck: villages near {city} flattened, {dead} dead",'Farmers {dist} km from {city} report "the sky fell". Rescue teams count {dead} dead',"Countryside of {country} ablaze after impact; {city} braces for refugees"],ocean:["Rock plunges into {ocean} — steam column visible from orbit","{ocean} boils as {energy} impactor hits open water",'Ships report "a wall of water" after impact in {ocean}',"Fishermen in {ocean} witness the sea open up; coastal alarms ring in {city}"],harmless:['Fireball over {country} lights up the night; experts say "nothing to worry about"','Meteorite near {city} damages one (1) shed. Owner "furious"',"{city} residents film spectacular bolide — videos rack up millions of views","Small space rock lands {dist} km from {city}; local museum already bidding"],airburstShow:["Sky explodes over {city}: airburst visible from {second}","Every window in {city} shattered by {energy} blast high above the clouds","Dashcams across {country} capture fireball streaking toward {city}"],landmark:["{landmark} is gone. {city} mourns its most famous sight","Last photo of {landmark} taken seconds before impact goes viral",'Tourists who visited {landmark} last week "deeply unsettled"',"UNESCO confirms: {landmark} no longer exists"],repeat:['{country} struck again — {hits} impacts so far. "Why us?" asks the nation',"Again?! {country} reels from yet another strike, this time near {city}",'Experts baffled: {country} appears to be "specifically targeted"'],global:["GLOBAL CATASTROPHE: debris re-entry sets skies on fire across the planet","Sun disappears behind soot; crops failing worldwide","UN emergency session cancelled — nobody could make it",'Scientists confirm "impact winter"; humanity has months, not years'],extinction:["Last radio station on Earth signs off",'Remaining humans: {alive}. Experts: "This is fine" (experts deceased)',"Cockroaches announce provisional government"],fires:["Firestorm engulfs what remains of {city}; smoke reaches {refuge}","Fire brigades from across {country} unable to approach the burning zone near {city}","Ash falls like snow over {refuge} as {city} burns",'Satellites see the fires of {city} from space — "like a second sunset"'],refugees:["Highways jammed as survivors flee {city} toward {refuge}","{refuge} opens schools and stadiums to survivors of {city}","Refugee crisis: {refuge} population swells overnight",'Mayor of {refuge}: "We will take everyone. Please stop dropping rocks."'],markets:["Stock markets plunge {drop} % — insurers and real estate in free fall",'Shares in umbrella makers soar after "rocks from the sky" panic',"{country} currency collapses; gold, bunkers and canned beans at record highs",'Investors flee to "safe asset": bunkers in Finnish bedrock'],expert:['{expert}: "Energy release was about {energy}. Nothing natural behaves like this."','{expert} on the {city} strike: "The trajectory was deliberate. Someone is aiming."','{expert}: "If it had been {diam} wider, we would not be having this conversation."','{expert} warns: "The next one could be bigger. Do not ask how I know."'],politics:["{country} president addresses nation from undisclosed bunker",'{leader} of {country} cancels all appointments, "including the one with destiny"',"{media} asks {leader} of {country} if the government saw it coming. Long silence.",'Opposition blames {country} government for "failing to stop space rocks"',"Emergency summit on asteroid defence ends without agreement on lunch",'World leaders demand Dr. Chaos "stop immediately"; Dr. Chaos declines'],social:["#PrayFor{tag} trending worldwide","Influencer livestreams the {city} impact, gains 2 million followers, loses house",'"Was this AI?" — conspiracy videos about {city} flood social media','Memes about {city} strike "too soon", says everyone'],quake:["Magnitude {mag} shock felt as far as {refuge}","Seismographs worldwide record {city} impact as M{mag} earthquake","Buildings sway in {refuge} — M{mag} tremor follows the strike"],tsunami:["TSUNAMI WARNING for coasts near {city} after {ocean} impact","Wave heading for {city}; residents ordered to higher ground",'Ocean recedes from beaches near {city} — "run," says coast guard'],crater:["New {crater} crater near {city} already listed on tourist maps",'Geologists queue at the {city} crater: "A once-in-a-lifetime opportunity"','Locals name the crater near {city} "Chaos Hole"'],animals:["Birds fled {city} minutes before impact, wildlife experts say","Zoo animals from {city} spotted roaming the highways toward {refuge}","Dog in {refuge} has howled toward {city} since the impact"],sports:['{city} derby postponed "indefinitely"',"Olympic committee quietly removes {city} from future host list","{country} league suspended; stadium now a crater"],conspiracy:['Online theory: "{city} never existed anyway"','Flat-Earthers explain {city} impact: "it slid off the edge"','Forum user claims to have predicted {city} strike "in a dream"'],insurance:['Insurers in {country}: asteroid damage "an act of Dr. Chaos", not covered',"Home insurance premiums near {refuge} up 4,000 %"],neighbor:["{second} also hit hard: rescuers overwhelmed","Damage reports from {second} as blast wave spreads","Hospitals in {second} at capacity treating burn victims"],winter:["Snow in July: soot from the {city} strike circles the globe","Temperatures fall worldwide; harvests fail across {country}",'Grey skies over {refuge} for the third day — "we have forgotten the colour blue"'],calm:['Scientists insist the sky is "perfectly safe"',"Local cat elected mayor in small Finnish village","World population hits {alive}; demographers pleased",'Astronomers report "unusually busy" asteroid traffic, call it coincidence',"Weather: sunny, with a negligible chance of meteors","New study: people who look up more often are happier"],uneasy:["Sales of telescopes up 900 %",'Survey: 64 % of people now "look up nervously" several times a day','Planetary defence agency asks for budget increase "right now, please"',"Who is Dr. Chaos? Interpol releases blurry photo",'Helmet sales skyrocket despite experts calling them "useless against asteroids"'],panic:['Governments urge citizens to "stay indoors and think positive thoughts"',"Bunker prices exceed those of islands",'Billionaires race to Mars; rocket launch window "suddenly very popular"',"{pct} % of humanity lost. Remaining population: {alive}","Churches, mosques and temples report record attendance"],endtimes:["This may be the last broadcast. It was a pleasure, Earth.","Survivors: {alive}. The planet is quiet.","Final weather report: ash, followed by more ash"],lore:[`Dr. Chaos's former landlord: "Always paid rent on time. Very polite."`,`Dr. Chaos's mother: "He was such a quiet boy"`,'Leaked Dr. Chaos memo reveals plans for "Phase Two"','Dr. Chaos spotted buying "very large magnets" online',`Dr. Chaos's old school: "He failed astronomy. Out of spite, apparently."`],rewind:['Strange déjà vu reported worldwide; {city} residents "remember dying"',"Physicists baffled as crater near {city} vanishes overnight",'Calendars disagree: millions report "losing a day"']},bM={plagueZero:['Arvoitustauti: {city} – lääkärit kertovat kuumeesta, "jollaista ei ole ennen nähty"',"{city}: sairaala eristi matkustajan tuntemattoman viruksen takia – henkilökuntaa kielletty puhumasta","Vuotanut laboratoriomuistio nimeää uuden taudinaiheuttajan: {virus}. Löytöpaikka {city}",'{country}: terveysministeriön mukaan tautiryppäs ei anna "aihetta huoleen". Kaupunki: {city}',"Potilas nolla? Lentokentän siivooja on ensimmäinen tunnettu {virus}-tapaus. Kaupunki: {city}"],plagueSpread:["Tauti saapui: {city} – {virus} tuli lennolla kaupungista {second}","{city} vahvistaa tartunnan ({virus}). {country} sulkee koulut","Lennon matkustajat karanteeniin, mutta virus on jo liikkeellä. Kaupunki: {city}","{country}: ensimmäiset {virus}-tapaukset todettu, kaupunki {city}. Maskit loppuivat tunnissa",'"Luulimme, että meillä on enemmän aikaa": pormestari, {city}. Tartunta tuli kaupungista {second}'],plagueCity:["ROMAHDUS: {city} – sairaalat käännyttävät ihmisiä, kuolleita jo {dead}","Joukkohautoja kaivetaan puistoihin, {city}. {country}: armeija hoitaa hautajaiset","Kadut tyhjenivät: {city} – liikkeellä vain ambulansseja. Kuolleita {dead}","{refuge} sulkee tiensä pakolaisilta. Ruton runtelema kaupunki: {city}","Yö laskeutuu ja valot pysyvät sammuksissa: {city} – kokonaisia kaupunginosia hylätty"],plagueWave:["PANDEMIA: {virus} – {sick} tartunnan saanutta maailmalla, {dead} kuollutta","WHO: {virus} on nyt kaikilla mantereilla. Sairaita {sick}, rokotetta ei näköpiirissä","Maailmantalous pysähtyi, sairaita {sick}. Toimitusketjut romahtavat","Lentoyhtiöt maadoittavat kaikki koneet. Liian myöhään: tartunnan saaneita jo {sick}"],plagueEnd:["Rutto hiipui ({virus}). Eloonjääneet laskevat {dead} kuollutta ja hautaavat heidät hiljaisuudessa","Viimeinen potilas kotiutettu, {city}. Maailma on nyt hiljainen","Rutto on ohi: {dead} menehtyi. Tutkijat eivät vieläkään tiedä, mistä {virus} tuli"],iceStrike:["JÄÄKUU HAJOSI, kohde {ocean}: {vol} sulamisvettä nostaa kaikkia meriä {sea}","Talon kokoisia rakeita, lähin kaupunki {city} – tutkijat varoittavat: meret nousevat {sea}",'"Se on vain vettä", vakuuttaa viranomainen. {country}: {vol} avaruusjäätä satoi taivaalta',"Tähtitieteilijät vahvistavat: sohjopilvi oli kuu. {country}: rannikon asukkaita kehotetaan pakkaamaan","Vakuutusyhtiöt lopettavat tulvaturvan maailmanlaajuisesti. Jääisku osui lähelle: {city}"],boilStart:["MERI KIEHUU: {ocean} – höyrypatsas nousee yli suihkuvirtauksen. Lähin kaupunki {city}","Säde avaruudesta keitti meren keitoksi. {city}: {vol} vettä haihtui höyrynä",'Kalastuslaivasto palasi valmiiksi keitetyn saaliin kanssa. {country}: "Emme tehneet tätä"','Saunasää: {city} – ilmankosteus 100 %, merenpinta "kuplii kuin kattila"','Laivareitit suljettu, alue {ocean}: "Vesi kirjaimellisesti kiehuu", sanoo rannikkovartiosto'],seaRise:["MERENPINTA {sea}: aallot loiskivat ovilla. Kaupunki: {city}","Meri on nyt {sea} normaalin yläpuolella. {country} siirtää parlamenttinsa korkeammalle","{city}: rantatonteilta puuttuu nyt ranta. Merenpinta {sea}","Joukkopako: {city} – laskuvesi ei enää tule. Merenpinta {sea}","Kartastot painetaan uusiksi, meri on {sea}. {country} menetti rannikkonsa"],seaFall:["Merenpinta {sea}: laivat seisovat mudassa. Satamakaupunki: {city}","Meri vetäytyy ({ocean}). {city} heräsi kilometrien päästä rannasta","{country} julisti kuivuneen merenpohjan omakseen. Naapurit vastustavat. Merenpinta {sea}","Aarteenetsijät parveilevat paljastuneella merenpohjalla. {city}: merenpinta {sea}","Satama julistettiin sisämaakaupungiksi meren laskettua tasolle {sea}. Kaupunki: {city}"],shelfDry:["Jääkauden déjà vu: kaupungista {city} voi nyt kävellä kuivaa mannerjalustaa pitkin","Maasillat palasivat! Merenpinta {sea} paljasti mannerjalustat. {country} kasvoi","Öljynporauslautat seisovat suola- ja mutaerämaassa. {country} ihmettelee"],waterWorld:["VESIMAAILMA: meri on {sea}. {country}: vain vuorenhuiput ovat pinnan yläpuolella","Viimeinen kuiva maa on kallioharjanne. {country}: merenpinta {sea}","Ihmiskunnan jäljellä olevat {alive} takertuvat vuorenhuippuihin. Merenpinta {sea}"],dryWorld:["VALTAMERET OVAT POISSA. Viimeinen lätäkkö haihtui: {ocean}, merenpinta {sea}","Kiertoradalta Maa näyttää Marsilta: suola-aavikkoa siellä, missä oli {ocean}","Eloonjääneet tuijottavat tyhjää allasta – {ocean} on 11 kilometriä syvä ja rutikuiva"],cityFlooded:["VEDEN ALLE: {city} – {dead} hukkui meren tulvahtaessa kaduille","Vesi sulkeutui kaupungin ylle. {country}: {city} on menetetty","Sukeltajat: {city} on nyt riutta. Kuolleita {dead}","Viimeinen vene lähti, vesi ylsi katoille. Kaupunki: {city}","{refuge} valmistautuu pakolaisiin. Hukkunut kaupunki: {city}"],tsunamiHit:["TSUNAMI SAAPUI: {city} – {runup} metrin aalto pyyhkäisi rantakadut, {dead} kuollutta","Vesiseinä iski kaupunkiin {city} – kadut muuttuivat joiksi, {dead} hukkui","{city}: {runup} metrin aalto iski tunteja iskun jälkeen. {country}: rannikkovartiosto ylikuormitettu","{city}: satama tyhjeni sekunteja ennen aaltoa. {dead} ei ehtinyt pakoon","Ilmakuvat: {city} on veden vallassa {runup} metrin tsunamin jälkeen"],foreshadow:['{media}: harrastajatähtitieteilijät kuvasivat lähellä kaupunkia {city} "uuden tähden, joka vain kirkastuu"',"{city}: koirat ulvovat kaikkialla tänä yönä – omistajat ihmeissään",'{city}: observatorio pyytää "kiireellistä puhelua" puolustusministeriön kanssa. Maa: {country}','Outo valo taivaalla kaupungin {city} yllä – "luultavasti sääpallo", viranomaiset sanovat','{media} keskeytti lähetyksen: lähestyvä kappale "saattaa" olla matkalla kohti maata {country}'],afterHours:['{media} SUORA: pelastajat pääsivät tuhoalueen reunalle – {city}: "ei ole enää mitään etsittävää"',"{country}: {leader} laskeutui lähelle kaupunkia {city} ja kiersi tuhoalueen helikopterilla","Tunteja iskun jälkeen palot riehuvat yhä. {city}: kuolonuhreja nyt {dead}","{refuge}: veripankit tyhjenivät, kun eloonjääneitä saapuu kaupungista {city}",'Puhelinverkot romahtivat miljooniin "oletko elossa?" -viesteihin. Kaupunki: {city}'],afterDay:["{country} julisti kansallisen surupäivän – {city} on poissa","Päivä iskun jälkeen: {media} näyttää ensimmäiset maakuvat raunioista. {city}",'{country}: {leader} lupaa rakentaa kaupungin {city} uudelleen. Insinöörit: "Mihin?"',"Kuolonuhrien määrä tarkentui jälleen: {city}, {dead}. Etsinnät lopetetaan","Maailma lähettää apua: ensimmäiset koneet laskeutuivat. Kaupunki: {refuge}"],afterWeek:["Viikko iskusta: telttakaupungit kaupungin {refuge} ympärillä täyttyvät. {city} ei palaa",'Kraatteriretket lähellä kaupunkia {city} myytiin loppuun – hallitus "inhoaa mutta kiinnostuu"',"{media}-dokumentti iskusta rikkoi katsojaennätykset. {city}",'Vakuutusyhtiöt: {city} tuhoutui "konnan teon" vuoksi, korvauksia ei makseta',"{country}: {leader} paljasti muistomerkin. Se on hyvin suuri. Niin oli kivikin."],coldSnap:["Lunta heinäkuussa: {city} heräsi pakkaseen, maailma on viilentynyt {temp}","Sato tuhoutuu – {country}: taivas ei kirkastu koskaan",'{media}: "Pukekaa päälle kaikki mitä omistatte." {city}: kylmin kesäpäivä ikinä',"{city}: kaupat säännöstelevät leipää, törmäystalvi kiristyy ({temp})"],deepFreeze:["PITKÄ YÖ: maailman lämpötila {temp}, meri jäätyy. Kaupunki: {city}",'Jäätiköt ryömivät laaksoihin kaupungin {city} ympärillä. Tutkijat: "Tämä on jääkausi"',"{country}: {leader} määrää kaikki metsät kaadettavaksi polttopuiksi","Jääkarhuja nähty vaeltamassa etelään. Kaupunki: {city}"],heatWave:["Höyrykasvihuone: maailma on {temp} lämpimämpi, {city} hikoilee","Sadot kuihtuvat – {country}: tekojärvet halkeilevaksi mudaksi","{media}: asfaltti sulaa, junat pysähtyivät kiskojen vääntyessä. Kaupunki: {city}","Ilmastointilaitteet loppuivat kaupoista. {city}, {refuge}"],scorch:["KUUMA MAAPALLO: {temp} ja nousee – {city} evakuoidaan vuorille","Metsät palavat joka mantereella, taivas on keskipäivällä oranssi. {city}","{country}: {leader} julisti hätätilan – yöt eivät enää viilene alle 40 asteen","Tropiikki on asumiskelvoton, sanovat tutkijat. {country} alkaa muuttaa pohjoiseen"],iceMelt:["Jäätiköt katoavat: meri on noussut {sea} – {city} rakentaa muureja","Grönlanti vihertyy. Merenpinta {sea} ja nousee yhä","Etelämantereen jäähyllyt romahtavat yksi toisensa jälkeen. {city}: satama tulvii joka nousuvedellä","Kartantekijät luovuttavat: rantaviivat piirretään uusiksi viikoittain, meri {sea}"],vaxRace:["Kilpajuoksu rokotteesta: laboratoriot tekevät töitä yötä päivää. Virus: {virus}, kaupunki: {city}",'{country}: {leader} lupaa rokotteen virusta {virus} vastaan "viikoissa"',"{media}: tutkijat sekvensoivat viruksen {virus} ennätysajassa. Kaupunki: {city}","Miljardöörit lahjoittavat omaisuuksia rokotteeseen – tohtori Kaaos ei lahjoita mitään"],vaxStall:["Rokotetoivo hiipuu: laboratoriot hiljenivät. Kaupunki: {city}, virus: {virus}",'"Kokeita ei ole enää kukaan tekemässä" – rokotetiimi kyynelissä. {city}',"Rokotetutkimus romahtaa, kun tutkijat itse sairastuvat. Virus: {virus}"],vaxReady:["LÄPIMURTO: tutkijat esittelevät rokotteen virusta {virus} vastaan. Kaupunki: {city}","Kirkonkellot soivat – rokote toimii! {city}, virus: {virus}","{country}: {leader} sai ensimmäisen rokotteen suorassa lähetyksessä ({media})","{city}: jonot kiertävät korttelin, kun rokote saapuu"],vaxRollout:["Eloonjääneistä {pct} rokotettu – {city} avaa kahvilansa",'Rokoterekat lähtevät liikkeelle. Kaupunki: {city}. Viranomaiset: "Loppu häämöttää"',"{media}: sairaalat tyhjenevät ensimmäistä kertaa. {city}, virus: {virus}"],mutation:['UUSI MUUNNOS: {virus} löytyi – "rokote ei tehoa". Kaupunki: {city}',"Lääkärit raportoivat uusintatartuntoja: {virus} on mutatoitunut. {city}","Muunnos {virus} riehuu rokotetussa kaupungissa {city} – {country} palaa sulkutilaan",'{media}: "Se muuttui. Ihan kuin se olisi tiennyt." {virus} leviää. {city}'],emp:["PIMEYS: välähdys taivaalla, sitten jokainen valo sammui horisonttiin asti. {country}, {city}",'{city}: autot pysähtyivät kaduille, puhelimet ovat kuolleita – "ihan kuin taivas olisi räpäyttänyt"',"{media} vaikeni koko maassa ydinvälähdyksen jälkeen 400 km korkeudella. {country}","Lentokoneet hiljaa – {country}: {leader} ei vastaa"],empAfter:["Kolmas päivä ilman sähköä: hanat kuivuivat, sairaalat kynttilöiden varassa. {city}",'{country}: sähköverkon korjaus "vie kuukausia" – jokainen muuntaja on palanut',"{city}: eloonjääneet vaihtavat pullovettä leipään – {refuge} on yhä valaistu"],flare:["REVONTULIA PÄIVÄNTASAAJALLA: aurinkomyrsky sulattaa maailman sähköverkot","Taivas muuttui vihreäksi ja punaiseksi, sitten valot sammuivat. {city}",'{media}: "Tämä on aikamme Carringtonin myrsky" – muuntajia räjähtelee. {country}',"Satelliitit pyörivät tuuliajolla, GPS kuollut, kaikki lennot maassa"],flareAfter:["{country} suunnistaa ilman satelliitteja paperikartoilla ja tähdillä","Kynttilöiden hinta nousi 4 000 % – {city}","Insinöörit rakentavat päivänvalossa verkkoa, jota ei enää ole. {refuge}"],goo:['Harmaa kalvo leviää pellolta: "se syö ruohon, sitten mullan". {city}',"{country}: armeija ampui harmaata vuoroveteen. Vuorovesi ei huomannut. {city}",'Tutkijat vahvistavat itseään monistavat koneet: "Ne tekevät lisää itseään kaikesta". {city}',"Satelliittikuvat: harmaa tahra kasvaa tunti tunnilta. {city}"],gooCity:["{city} ON POISSA – harmaa vuorovesi nieli sen, seuraavaksi {refuge}",'Viimeinen lähetys: "Se tulee portaita ylös." {city}',"Harmaa saavutti kaupungin {city}. {country}: {leader} määrää sillat räjäytettäviksi"],megaquake:["M{mag}-MEGAJÄRISTYS: {city} raunioina, {dead} pelätään kuolleen","Maa repesi – {country} raportoi satojen kilometrien murtumasta. {city}",'{media}: "Se jatkui neljä minuuttia" – eloonjääneet kertovat. {city}',"Tulipaloja kaikkialla M{mag}-järistyksen jälkeen, vesijohdot poikki. {city}"],quakeAfter:["Jälkijäristykset pitävät kaupungin polvillaan – pelastajat kaivavat paljain käsin. {city}","{country}: uusi järvi täyttää laakson, jonka järistys padotti yön aikana",'Seismologit: murtuma oli "fysikaalisesti mahdoton". Se tapahtui silti. {city}'],volcano:["SUPERPURKAUS: 40 km korkea tuhkapatsas, taivas mustui. {city}","Pyroklastiset virrat nielevät seudun – {dead} pelätään kuolleen. {city}","{media} suorana: tuhkaa sataa kuin lunta satojen kilometrien päässä. {refuge}","{country} julisti koko alueen menetetyksi kalderan romahtaessa. {city}"],volcanoAfter:["Tuhka peittää maan – katot romahtavat painon alla, sadot hautautuvat. {country}","Punaisia auringonlaskuja kaikkialla: tulivuoren usva kiertää maapallon","Vuosi ilman kesää? Viljelijät pelkäävät pahinta, kun {country} jäätyy heinäkuussa"],cityDirect:["{city} PYYHITTY KARTALTA: {energy} isku, {dead} kuollutta","Suora osuma: {city} tuhoutui – {country} julisti kansallisen hätätilan, kuolleita {dead}",'"Kaupunkia nimeltä {city} ei enää ole", sanoo järkyttynyt viranomainen',"{crater} levyinen kraatteri on nyt siinä, missä oli kaupunki {city}","{city}: hälytyssireenit vaikenivat – {dead} pelätään kuolleen","Satelliittikuvat: {city} on tuhkana. {country} pyytää maailmalta apua","{media} menetti yhteyden studioonsa kesken lauseen. {city}: {dead} pelätään kuolleen"],cityNight:["{city}: isku osui kello {time} paikallista aikaa – suurin osa {dead} uhrista nukkui","Yö muuttui päiväksi: {energy} tulipallo osui kaupunkiin {city} kello {time}",'Unettomat kertovat "toisesta auringosta" ennen iskua. {city}: {dead} kuollutta'],cityNear:["Isku {dist} km päässä kaupungista {city}: {dead} kuollutta, ikkunoita rikki koko maassa","{city} selvisi – nipin napin. {dist} km päässä osunut isku tappoi {dead}","Paineaalto vyöryi kaupunkiin {city} {dist} km päästä. Kuolleita {dead}","Asukkaat katselivat tulipalloa parvekkeilta. {city}: {dead} ei selvinnyt",'"Kuulimme sen ennen kuin näimme sen" – {city} tärisi, kun isku osui {dist} km päähän'],rural:["Syrjäseudulle osui: kylät tuhoutuivat lähellä kaupunkia {city}, {dead} kuollutta",'Maanviljelijät {dist} km päässä kaupungista {city}: "taivas putosi". Kuolleita {dead}',"{country}: maaseutu liekeissä. {city} valmistautuu pakolaisvirtaan"],ocean:["Kivi syöksyi mereen ({ocean}) – höyrypatsas näkyy avaruuteen","{ocean} kiehuu: {energy} kappale osui avomerelle",'Laivat raportoivat "vesiseinästä" iskun jälkeen. Alue: {ocean}',"Kalastajat näkivät meren aukeavan. Rannikkohälytys kaupungissa {city}"],harmless:['Tulipallo valaisi taivaan – asiantuntijat: "ei syytä huoleen"',"Meteoriitti vaurioitti yhtä (1) vajaa lähellä kaupunkia {city}. Omistaja raivoissaan","{city}: asukkaat kuvasivat upean tulipallon – videoilla miljoonia katselukertoja","Pieni avaruuskivi putosi {dist} km päähän kaupungista {city}. Paikallismuseo tarjoaa jo"],airburstShow:["Taivas räjähti: {city} – ilmaräjähdys näkyi kaupunkiin {second} asti","{city}: jokainen ikkuna säpäleinä {energy} räjähdyksen jälkeen pilvien yllä","Kojelautakamerat tallensivat tulipallon matkalla kohti kaupunkia {city}"],landmark:["{landmark} on poissa. {city} suree tunnetuinta nähtävyyttään","Viimeinen kuva: {landmark} sekunteja ennen iskua – kuva leviää somessa",'Viime viikolla kohteessa {landmark} vierailleet turistit "syvästi järkyttyneitä"',"UNESCO vahvistaa: {landmark} ei ole enää olemassa"],repeat:['{country} sai jo {hits}. osuman – "Miksi juuri me?"',"Taasko?! {country} horjuu uudesta iskusta, nyt lähellä kaupunkia {city}",'Asiantuntijat ymmällään: {country} näyttää olevan "erityisen tähtäimen alla"'],global:["MAAILMANLAAJUINEN KATASTROFI: palaavat roskat sytyttävät taivaan koko planeetalla","Aurinko katosi noen taakse – sadot epäonnistuvat kaikkialla","YK:n hätäkokous peruttu – kukaan ei päässyt paikalle",'Tutkijat vahvistavat "törmäystalven": ihmiskunnalla on kuukausia, ei vuosia'],extinction:["Maapallon viimeinen radioasema lopettaa lähetyksensä",'Ihmisiä jäljellä: {alive}. Asiantuntijat: "Kaikki hyvin" (asiantuntijat menehtyneet)',"Torakat ilmoittavat väliaikaisesta hallituksesta"],fires:["Tulimyrsky nielee kaupungin {city} jäänteet – savu ulottuu kaupunkiin {refuge}","Palokunnat eivät pääse lähellekään paloaluetta. {city} palaa yhä","Tuhkaa sataa kuin lunta: {refuge} peittyy, kun {city} palaa",'Satelliitit näkevät palon avaruuteen: {city} hehkuu "kuin toinen auringonlasku"'],refugees:["Moottoritiet tukossa: eloonjääneet pakenevat kohti kaupunkia {refuge}","{refuge} avaa koulut ja stadionit evakoille","Pakolaiskriisi: {refuge} kasvoi yhdessä yössä",'Pormestari ({refuge}): "Otamme kaikki vastaan. Lopettakaa kivien pudottelu."'],markets:["Pörssit romahtivat {drop} % – vakuutus- ja kiinteistöosakkeet vapaassa pudotuksessa",'Sateenvarjovalmistajien osakkeet nousuun "taivaalta putoavien kivien" paniikissa',"{country}: valuutta romahti – kulta, bunkkerit ja hernekeitto ennätyshinnoissa",'Sijoittajat pakenevat "turvasatamaan": bunkkereihin suomalaisessa kalliossa'],expert:['{expert}: "Energiaa vapautui noin {energy}. Mikään luonnollinen ei käyttäydy näin."','{expert}: "Lentorata oli tarkoituksellinen. Joku tähtää."','{expert}: "Jos kappale olisi ollut {diam} leveämpi, emme kävisi tätä keskustelua."','{expert} varoittaa: "Seuraava voi olla suurempi. Älkää kysykö, mistä tiedän."'],politics:["{country}: presidentti puhui kansalle salaisesta bunkkerista",'{country}: {leader} perui kaikki tapaamiset, "myös sen kohtalon kanssa"',"{media} kysyi, näkikö hallitus iskun tulevan. {country}: {leader} vaikeni pitkään.",'Oppositio syyttää hallitusta: "avaruuskiviä ei pysäytetty"',"Asteroidipuolustuksen huippukokous päättyi – lounaastakaan ei päästy sopuun","Maailman johtajat vaativat tohtori Kaaosta lopettamaan heti. Tohtori kieltäytyi"],social:["#PrayFor{tag} trendaa maailmanlaajuisesti","Vaikuttaja livestriimasi iskun, sai 2 miljoonaa seuraajaa ja menetti talonsa",'"Oliko tämä tekoälyä?" – salaliittovideot tulvivat someen. Kohde: {city}','Meemit iskusta "liian aikaisin", sanovat kaikki'],quake:["Magnitudin {mag} järistys tuntui kaupunkiin {refuge} asti","Seismografit ympäri maailmaa rekisteröivät iskun M{mag}-järistyksenä","Rakennukset huojuvat, {refuge}: M{mag}-järistys seurasi iskua"],tsunami:["TSUNAMIVAROITUS rannikoille – lähin suurkaupunki {city}","Aalto matkalla: {city} käskee asukkaat korkeammalle maalle",'Meri vetäytyy rannoilta lähellä kaupunkia {city} – rannikkovartiosto: "juoskaa"'],crater:["Uusi {crater} kraatteri lähellä kaupunkia {city} on jo turistikartoissa",'Geologit jonottavat kraatterille: "kerran elämässä -tilaisuus"','Paikalliset nimesivät kraatterin "Kaaoskuopaksi"'],animals:["Linnut pakenivat minuutteja ennen iskua, kertovat eläintutkijat. Alue: {city}","Eläintarhan eläimiä nähty moottoritiellä matkalla kohti kaupunkia {refuge}","Koira ulvoo iskupaikan suuntaan herkeämättä, {refuge}"],sports:['Paikallisottelu peruttu "toistaiseksi" – kotikaupunki {city} on kraatteri',"Olympiakomitea poisti hiljaa kaupungin {city} tulevien isäntien listalta","{country}: sarja keskeytetty, kotistadion on nyt kraatteri"],conspiracy:['Netin teoria: "Kaupunkia nimeltä {city} ei koskaan ollutkaan"','Litteän maan kannattajat: kaupunki {city} "liukui reunan yli"','Keskustelupalstan käyttäjä väittää nähneensä iskun "unessa"'],insurance:['Vakuutusyhtiöt: asteroidivahinko on "tohtori Kaaoksen teko", ei korvata',"Kotivakuutusmaksut nousivat 4 000 %, {refuge}"],neighbor:["Myös {second} sai kovan osuman – pelastajat uupuvat","Vahinkoraportteja, {second}: paineaalto leviää","{second}: sairaalat täynnä palovammapotilaita"],winter:["Lunta heinäkuussa: iskun noki kiertää maapalloa","Lämpötilat laskevat kaikkialla – {country}: sadot menetetty",'Harmaa taivas jo kolmatta päivää, {refuge}: "olemme unohtaneet sinisen värin"'],calm:['Tutkijat vakuuttavat: taivas on "täysin turvallinen"',"Kissa valittiin kunnanjohtajaksi pienessä suomalaiskylässä","Maailman väkiluku {alive} – väestötieteilijät tyytyväisiä",'Tähtitieteilijät raportoivat "poikkeuksellisen vilkkaasta" asteroidiliikenteestä, puhuvat sattumasta',"Sää: aurinkoista, meteorien mahdollisuus mitätön","Tutkimus: useammin ylös katsovat ihmiset ovat onnellisempia"],uneasy:["Kaukoputkien myynti kasvoi 900 %","Kysely: 64 % ihmisistä vilkuilee nyt hermostuneena taivaalle useita kertoja päivässä",'Planeettapuolustusvirasto pyytää lisää määrärahoja "nyt heti, kiitos"',"Kuka on tohtori Kaaos? Interpol julkaisi epätarkan kuvan",'Kypärien myynti räjähti, vaikka asiantuntijoiden mukaan ne ovat "hyödyttömiä asteroideja vastaan"'],panic:['Hallitukset kehottavat pysymään sisällä ja "ajattelemaan positiivisesti"',"Bunkkerien hinnat ohittivat yksityissaarten hinnat",'Miljardöörit kilpaa Marsiin – laukaisuikkuna "yllättäen hyvin suosittu"',"Ihmiskunnasta menetetty {pct} %. Jäljellä: {alive}","Kirkot, moskeijat ja temppelit raportoivat ennätysmäärästä kävijöitä"],endtimes:["Tämä voi olla viimeinen lähetys. Oli ilo, Maapallo.","Eloonjääneitä: {alive}. Planeetta on hiljainen.","Viimeinen sääennuste: tuhkaa, sen jälkeen lisää tuhkaa"],lore:['Tohtori Kaaoksen entinen vuokranantaja: "Maksoi aina ajallaan. Hyvin kohtelias."','Tohtori Kaaoksen äiti: "Hän oli niin hiljainen poika"','Vuotanut muistio paljastaa tohtori Kaaoksen "Vaiheen kaksi"','Tohtori Kaaos tilasi verkosta "hyvin suuria magneetteja"','Tohtori Kaaoksen vanha koulu: "Hän reputti tähtitieteen. Kuulemma kiusallaan."'],rewind:['Outoa déjà vuta kaikkialla – asukkaat "muistavat kuolleensa". Kaupunki: {city}',"Fyysikot ymmällään: kraatteri lähellä kaupunkia {city} katosi yön aikana",'Kalenterit eivät täsmää: miljoonat kertovat "kadottaneensa päivän"']},SM={en:_M,fi:bM},zr={en:["Dr. Helena Ruiz, astrophysicist","Prof. Arjun Mehta of the Planetary Institute","retired general Walt Krieger","impact geologist Dr. Sofia Lind","disaster sociologist Prof. Amara Okafor","Dr. Kenji Watanabe, orbital dynamicist"],fi:["Tähtitieteen dosentti Aino Lehtonen","Professori Kalle Mäkelä","Eläkkeellä oleva kenraali Pertti Hirvonen","Törmäysgeologi Sofia Lindqvist","Katastrofitutkija Mervi Koskinen","Ratadynamiikan tutkija Jussi Heikkilä"]};class wM{constructor(t,e,i){this.cities=t,this.publish=e,this.world=i}time=0;queue=[];nextAmbient=6;used=new Map;countryHits=new Map;lastCtx=null;gameQueue=[];gameNow=0;onImpact(t,e=-1){const i=je(t.lat,t.lon,1),a=this.cities.map(w=>({c:w,d:Math.acos(Math.max(-1,Math.min(1,i.dot(w.dir))))*wt})).sort((w,T)=>w.d-T.d),s=a[0],r=t.report.cities,o=r[0]&&r[0].killed>t.report.total*.3?r[0].city:s.c,l=a.find(w=>w.c===o).d,c=r[1]?.city??a.find(w=>w.c!==o&&w.d<Math.max(600,t.lightR))?.c,u=a.find(w=>w.c!==o&&w.c!==c&&w.c.alive>w.c.pop0*.6&&w.d>t.blastR)?.c,h=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+t.lon/15)%24+24)%24,d=(this.countryHits.get(o.cc)??0)+(l<800?1:0);l<800&&this.countryHits.set(o.cc,d);const f={city:o,dist:l,second:c,refuge:u,ocean:Yr(t.lat,t.lon),energyMt:t.energyMt,craterKm:t.craterR*2,diameterM:t.diameterM,dead:t.report.total,mag:t.magnitude,hour:Math.floor(h),minute:Math.floor(h%1*60),hits:d,expert:Math.floor(Math.random()*zr.en.length),drop:Math.round(3+Math.min(60,Math.log10(1+t.report.total)*4+Math.random()*6))};this.lastCtx=f;const v=t.report.cities.find(w=>w.city===o),g=l<Math.max(t.blastR,o.radiusKm)&&(v?.killed??0)>5e3;let m;t.water&&t.report.total<1e3?m="ocean":t.report.total<50?m=t.airburst&&l<t.lightR?"airburstShow":"harmless":g?m=f.hour<5?"cityNight":"cityDirect":t.airburst&&l<t.lightR&&t.report.total<1e5?m="airburstShow":l<400?m="cityNear":m="rural",this.schedule(.2,m,f,!0);const p=["expert"],_=t.report.total;g&&Th[o.name]&&this.schedule(4,"landmark",f,!0),d>=2&&p.push("repeat"),!t.water&&_>100&&t.thermalR>1&&p.push("fires"),_>1e4&&u&&p.push("refugees","animals"),_>1e5&&p.push("markets","insurance"),_>1e5&&!t.water&&p.push("sports"),_>1e3&&p.push("politics","social","conspiracy"),t.magnitude>=5.5&&u&&p.push("quake"),t.water&&t.energyMt>5&&l<2500&&p.push("tsunami","tsunami"),t.craterR>.15&&!t.water&&p.push("crater"),c&&_>1e4&&p.push("neighbor"),t.globalKill>.005&&p.push("winter"),El(p);const M=Math.min(p.length,_>1e6?5:_>1e3?4:2),x=new Set;let C=6;for(const w of p){if(x.size>=M)break;x.has(w)||(x.add(w),this.schedule(C,w,f,w==="tsunami"),C+=6+Math.random()*6)}t.globalKill>.05&&this.schedule(2.5,"global",f,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+C+15),_>5e3&&!t.water&&(this.scheduleGame(3600*(2+Math.random()*3),"afterHours",f,e),this.scheduleGame(3600*(22+Math.random()*6),"afterDay",f,e),_>2e5&&this.scheduleGame(3600*24*(6+Math.random()*2),"afterWeek",f,e))}onIncoming(t,e,i){const a=je(t,e,1);let s,r=1/0;for(const l of this.cities){const c=Math.acos(Math.max(-1,Math.min(1,a.dot(l.dir))))*wt;c<r&&(r=c,s=l)}if(!s||r>Math.max(60,i)||s.alive<s.pop0*.3)return;const o={...this.lastCtx??this.emptyCtx(),city:s,dist:r,dead:0};this.schedule(0,"foreshadow",o,!1)}onTsunamiHit(t,e,i,a,s){const o={...this.lastCtx??this.emptyCtx(),city:t,dead:e,runup:i,ocean:Yr(a,s),dist:0};this.schedule(0,"tsunamiHit",o,!0)}onIce(t,e,i,a,s){const r=this.placeCtx(t,e,s.total);r.sea=a,r.vol=i,this.schedule(.2,"iceStrike",r,!0);const o=["expert","markets","politics","social","conspiracy"];El(o),o.slice(0,2).forEach((l,c)=>this.schedule(8+c*9,l,r,!1)),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onBoil(t,e,i,a,s,r){const o=this.placeCtx(t,e,s.total);o.sea=a,o.vol=i,this.schedule(.2,"boilStart",o,!0);const l=["expert","animals","markets","conspiracy","social"];El(l),l.slice(0,2).forEach((c,u)=>this.schedule(8+u*9,c,o,!1)),r>.05&&this.schedule(4,"global",o,!0),this.nextAmbient=Math.max(this.nextAmbient,this.time+30)}onSeaLevel(t,e,i,a){const s=this.cities.filter(d=>d.alive>d.pop0*.2),r=a?s.filter(d=>a.has(d)):[],o=(r.length?r:s).slice(0,60),l=o[Math.floor(Math.random()*o.length)]??this.cities[0],c=this.lastCtx??this.emptyCtx(),u={...c,city:l,refuge:c.refuge,sea:t,dist:0};let h;e?h=i>=2500?"waterWorld":"seaRise":i<=-1e4?h="dryWorld":i===-130?h="shelfDry":h="seaFall",this.schedule(.5,h,u,!0)}onCityFlooded(t,e,i){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==t&&r.cc===t.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"cityFlooded",{...a,city:t,refuge:s,dead:e,sea:i,dist:0},!0)}onP4(t,e,i,a,s,r){const o=this.placeCtx(e,i,a);if(r&&(o.city=r),o.mag=s,t==="flare"){const c=this.cities.filter(u=>u.pop0>5e6);o.city=c[Math.floor(Math.random()*c.length)]??o.city}this.schedule(t==="gooCity"?.3:.6,t==="quake"?"megaquake":t,o,!0);const l=t==="emp"?"empAfter":t==="flare"?"flareAfter":t==="quake"?"quakeAfter":t==="volcano"?"volcanoAfter":null;l&&this.scheduleGame(3600*(18+Math.random()*30),l,o,-1),this.nextAmbient=Math.max(this.nextAmbient,this.time+25)}onVaccine(t,e,i,a=0){const s=this.lastCtx??this.emptyCtx();this.schedule(t==="vaxRollout"?1:.5,t,{...s,city:i,virus:e,share:a,dist:0},t!=="vaxRollout")}onMutation(t,e){const i=this.lastCtx??this.emptyCtx();this.schedule(.3,"mutation",{...i,city:t,virus:e,dist:0},!0)}onClimate(t,e,i){const a=this.cities.filter(u=>u.alive>u.pop0*.2),s=t==="coldSnap"||t==="deepFreeze"?a.filter(u=>Math.abs(u.lat)>40):t==="heatWave"||t==="scorch"?a.filter(u=>Math.abs(u.lat)<35):a,r=s.length?s:a.length?a:this.cities,o=r[Math.floor(Math.random()*Math.min(r.length,50))],l=this.lastCtx??this.emptyCtx(),c=this.cities.find(u=>u!==o&&u.cc===o.cc&&u.alive>u.pop0*.5)??l.refuge;this.schedule(.5,t,{...l,city:o,refuge:c,temp:e,sea:i,dist:0},!0)}placeCtx(t,e,i){const a=je(t,e,1),s=this.cities.map(l=>({c:l,d:Math.acos(Math.max(-1,Math.min(1,a.dot(l.dir))))*wt})).sort((l,c)=>l.d-c.d),r=((new Date().getUTCHours()+new Date().getUTCMinutes()/60+e/15)%24+24)%24,o={city:s[0].c,dist:s[0].d,second:s[1].c,refuge:s.find(l=>l.c.alive>l.c.pop0*.6&&l.d>300)?.c,ocean:Yr(t,e),energyMt:0,craterKm:0,diameterM:0,dead:i,mag:0,hour:Math.floor(r),minute:Math.floor(r%1*60),hits:0,expert:Math.floor(Math.random()*zr.en.length),drop:Math.round(4+Math.random()*12)};return this.lastCtx=o,o}onPlagueRelease(t,e){const i={...this.placeCtx(t.lat,t.lon,0),city:t,virus:e};this.schedule(4,"plagueZero",i,!0)}onPlagueSpread(t,e,i){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueSpread",{...a,city:t,second:e??a.second,virus:i,dist:0},!0)}onPlagueCity(t,e,i){const a=this.lastCtx??this.emptyCtx(),s=this.cities.find(r=>r!==t&&r.cc===t.cc&&r.alive>r.pop0*.6)??a.refuge;this.schedule(.3,"plagueCity",{...a,city:t,refuge:s,dead:e,virus:i,dist:0},!0)}onPlagueWave(t,e,i){const a=this.lastCtx??this.emptyCtx();this.schedule(.3,"plagueWave",{...a,sick:t,dead:e,virus:i},!0)}onPlagueEnd(t,e,i){const a=this.lastCtx??this.emptyCtx();this.schedule(1,"plagueEnd",{...a,city:i??a.city,dead:t,virus:e},!0)}onRewind(){this.queue=[],this.gameQueue=[],this.countryHits.clear(),this.lastCtx&&this.schedule(1.5,"rewind",this.lastCtx,!0)}update(t,e=this.gameNow,i=()=>!0){this.time+=t,this.gameNow=e;for(let a=this.gameQueue.length-1;a>=0;a--){const s=this.gameQueue[a];s.gameAt>e||(this.gameQueue.splice(a,1),(s.impactId<0||i(s.impactId))&&this.schedule(Math.random()*3,s.cat,s.ctx,!1))}for(this.queue.sort((a,s)=>a.at-s.at);this.queue.length&&this.queue[0].at<=this.time;){const a=this.queue.shift(),s=a.ctx.city;this.publish(this.render(a.cat,a.ctx),a.breaking,a.where??(s?{lat:s.lat,lon:s.lon}:void 0))}if(this.time>=this.nextAmbient&&this.queue.length===0){const a=this.world(),s=a.dead/a.total;let r;a.alive<a.total*.03?r=Math.random()<.5?"extinction":"endtimes":Math.random()<.2&&s>0?r="lore":s<1e-5?r="calm":s<.02?r="uneasy":s<.7?r="panic":r="endtimes";const o=this.lastCtx??this.emptyCtx(),l=r!=="calm"&&r!=="extinction"&&r!=="endtimes"&&r!=="lore"&&o.city;this.publish(this.render(r,o),!1,l?{lat:o.city.lat,lon:o.city.lon}:void 0),this.nextAmbient=this.time+18+Math.random()*20}}schedule(t,e,i,a){this.queue.push({at:this.time+t,cat:e,ctx:i,breaking:a})}scheduleGame(t,e,i,a){this.gameQueue.push({gameAt:this.gameNow+t,cat:e,ctx:{...i},impactId:a})}emptyCtx(){const t=this.cities[Math.floor(Math.random()*40)];return{city:t,dist:0,refuge:t,ocean:"pacific",energyMt:0,craterKm:0,diameterM:0,dead:0,mag:0,hour:12,minute:0,hits:0,expert:0,drop:5}}render(t,e){const i=zn(),a=SM[i][t],s=`${i}:${t}`,r=this.used.get(s)??[];let o=Math.floor(Math.random()*a.length);for(let v=0;v<6&&r.includes(o);v++)o=Math.floor(Math.random()*a.length);r.push(o),r.length>Math.max(1,a.length-2)&&r.shift(),this.used.set(s,r);const l=v=>v?i==="fi"?v.nameFi:v.name:"—",c=this.world(),u=e.city?Th[e.city.name]:void 0,h=e.city?Py[e.city.cc]:void 0,d={city:l(e.city),country:h?h[i]:"—",dead:Vi(e.dead),energy:ua(e.energyMt),crater:qe(e.craterKm),dist:Math.round(e.dist),landmark:u?u[i]:l(e.city),time:i==="fi"?`${e.hour}.${String(e.minute).padStart(2,"0")}`:`${e.hour}:${String(e.minute).padStart(2,"0")}`,second:l(e.second??e.refuge),refuge:l(e.refuge??e.second),ocean:W(`ocean.${e.ocean}`),mag:fe(Math.max(0,e.mag),1),hits:e.hits,expert:zr[i][e.expert%zr[i].length],diam:co(Math.max(10,e.diameterM*.1)),tag:(e.city?.name??"Earth").replace(/[^A-Za-z0-9]/g,""),alive:Vi(c.alive),drop:e.drop,runup:fe(e.runup??0,0),sea:zi(e.sea??0),vol:`${Vi(e.vol??0)} km³`,virus:e.virus??"—",sick:Vi(e.sick??0),temp:ho(e.temp??0),pct:e.share!==void 0?`${Math.round(e.share*100)} %`:fe(c.dead/c.total*100,1),leader:(vM[e.city?.cc??""]??yM)[i],media:xM[e.city?.cc??""]??MM[i]};let f=Qd(a[o],d);return f=f.charAt(0).toUpperCase()+f.slice(1),f}}function El(n){for(let t=n.length-1;t>0;t--){const e=Math.floor(Math.random()*(t+1));[n[t],n[e]]=[n[e],n[t]]}}await Ay();nf();iM();const EM=document.getElementById("stage"),xi=new Dx({antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});let va=Math.min(window.devicePixelRatio,2);xi.setPixelRatio(va);xi.setSize(window.innerWidth,window.innerHeight);xi.outputColorSpace=Ie;EM.appendChild(xi.domElement);const ei=new Ix;ei.background=new vt(0,0,0);const ve=new Ei(45,window.innerWidth/window.innerHeight,.01,4e6),Gn=new Zx(xi);Gn.addPass(new Jx(ei,ve));const Zc=new cs(new At(window.innerWidth/2,window.innerHeight/2),.8,.55,1);Gn.addPass(Zc);Gn.addPass(new ey);let Nn=B1(),hs=Nn==="auto"?uf():Nn;const TM=new V1;let Jc=n=>{};function Qc(){const n=lf[hs];va=Math.min(window.devicePixelRatio,n.dpr),xi.setPixelRatio(va),xi.setSize(window.innerWidth,window.innerHeight),Gn.setPixelRatio(va),Gn.setSize(window.innerWidth,window.innerHeight),Zc.enabled=n.bloom,_a.quality=n.cloudSteps,Jc(n),document.querySelectorAll("#qualCtl button").forEach(t=>t.classList.toggle("on",t.dataset.q===Nn))}Qc();const ee=new ro,ae=new Ny,pf=Yc.load(Fy,Qi);pf.then(n=>{ae.grid=n}).catch(n=>console.warn("population grid",n));const gt=new hM,Ms=new dM,Me=new wM(ae.cities,(n,t,e)=>Ms.push(n,t,e),()=>({alive:ae.alive,dead:ae.dead,total:Qi})),yi=n=>zn()==="fi"?n.nameFi:n.name,Sa=new b1(ae,(n,t,e,i)=>{gt.log(W("log.tsunami",{city:yi(n),runup:Math.round(e),n:te(t)}),"global"),Me.onTsunamiHit(n,t,e,i.lat,i.lon),Li()}),Ue=new eM,Vt=new R1,Xe=new I1,ye=new O1;Sa.seaLevel=()=>Vt.level;const ha=[];let Tl=0;function Eo(n,t){ha.push({prio:n,run:t}),ha.sort((e,i)=>i.prio-e.prio),ha.length=Math.min(ha.length,8)}function AM(n){Tl-=n,!(Tl>0||!ha.length)&&(ha.shift().run(),Tl=5)}const vi=new js(ae,(n,t)=>Eo(n.pop0,()=>{gt.log(W("log.flooded",{city:yi(n),n:te(t)}),"global"),Me.onCityFlooded(n,t,Vt.level)})),Gt=new Yy(ae),go=new $1,To=new Z1;let Gi=Date.now();{const n=Number(sa("drchaos.clock.v1"));n>0&&(Gi=n)}const kM=[1e6,1e8,1e9],ds=new Map;Gt.onSpread=(n,t,e)=>{t&&To.add(t.dir,n.dir,vn);const i=e.citiesReached();t&&(i<=5||n.pop0>12e6)&&Eo(n.pop0*(i<=5?10:1),()=>{gt.log(W("log.plagueSpread",{city:yi(n),from:yi(t),name:e.name}),"global"),Me.onPlagueSpread(n,t,e.name)})};Gt.onOverwhelmed=(n,t)=>Eo(n.pop0*2,()=>{gt.log(W("log.plagueCity",{city:yi(n),name:t.name}),"global"),Me.onPlagueCity(n,Math.round(n.pop0-n.alive),t.name)});Gt.onVaccineStart=n=>{gt.log(W("log.vaxStart",{name:n.name}),"global"),Me.onVaccine("vaxRace",n.name,Ao())};Gt.onVaccineStall=n=>{gt.log(W("log.vaxStall",{name:n.name}),"global"),Me.onVaccine("vaxStall",n.name,Ao())};Gt.onVaccine=n=>{gt.log(W("log.vaxReady",{name:n.name}),"global"),gt.log(W("log.mutateHint"),"info"),Me.onVaccine("vaxReady",n.name,Ao()),Li()};Gt.onVaccinated=(n,t)=>{gt.log(W("log.vaxShare",{pct:te(n*100),name:t.name}),"global"),Me.onVaccine("vaxRollout",t.name,Ao(),n)};function Ao(){const n=ae.cities.filter(t=>t.alive>t.pop0*.6&&t.pop0>3e6);return n[Math.floor(Math.random()*Math.min(n.length,25))]??ae.cities[0]}const Yh=["β","γ","δ","ε","ζ","η","θ","κ","λ","μ","ξ","π","σ","φ","ω"];function mf(){const n=Gt.mutable();if(!n)return;const t=Gt.hottest(n),e=Gt.nodes[t].city,i=ko(),s=`${n.name.replace(/-[^-]+$/,"")||"X"}-${Yh[Math.min(Yh.length-1,n.vax.gen)]}`,r=n.name;Gt.mutate(n,s)&&(ds.set(s,ds.get(r)??0),ee.add({lat:e.lat,lon:e.lon,dir:[e.dir.x,e.dir.y,e.dir.z],t0:Ye,tReal0:vn,tsuK:0,tsuCap:0,tsuReach:0,craterR:0,blastR:0,thermalR:0,lightR:0,burstAltKm:0,fireLife:0,water:!1,seed:0,energyMt:0,name:s,kind:"plague",label:s,snap:i}),Ue.unlock(),Ue.whoosh(.8,.2),gt.flash(.25),gt.log(W("log.mutated",{name:s,city:yi(e)}),"global"),Me.onMutation(e,s),Li())}document.getElementById("btnMutate").addEventListener("click",n=>{n.stopPropagation(),mf()});window.addEventListener("keydown",n=>{n.target?.tagName!=="INPUT"&&(n.key==="m"||n.key==="M")&&mf()});Gt.onBurnout=n=>{gt.log(W("log.plagueEnd",{n:Vi(n.totalDead),name:n.name}),"global"),Me.onPlagueEnd(n.totalDead,n.name),ds.delete(n.name),Li()};const dt={uImpacts:{value:ee.texture},uImpCells:{value:ee.cellTex},uImpList:{value:ee.listTex},uTime:{value:0},uSunDir:{value:Fd(new Date(Gi))},uCamAlt:{value:2e4},uPrev:{value:new jt(1,0,0,0)},uPrevR:{value:new jt},uDayAlways:{value:0},uRealTime:{value:0},uFxTime:{value:0},uTerrainExag:{value:1},uTgt:{value:Array.from({length:Ja},()=>new jt(1,0,0,-1))},uTgtR:{value:new Array(Ja).fill(0)},uPxScale:{value:800},uSeaLevel:{value:0},uSeaFill:{value:null},uSeaFillDeep:{value:null},uHasSeaFill:{value:0},uSick:{value:null},uHasSick:{value:0},uTsuTex:{value:null},uDust:{value:0},uTempAnom:{value:0},uSteam:{value:0},uIceMelt:{value:0},uBasin:{value:null},uHasBasin:{value:0},uEjecta:{value:new jt(1,0,0,0)},uEjectaK:{value:0},uTsuIds:{value:new jt(-1,-1,-1,-1)},uGooTex:{value:null},uGooIds:{value:new jt(-1,-1,-1,-1)}};let ra=null,Ri=null;function gf(){if(!Ri)return;Ri.clear();let n=!1;for(const t of ee.impacts){if(t.kind!=="goo")continue;const e=t.power??100,i=t.gooR??0,a=Ye-i/e*86400;Math.abs(t.t0-a)>1&&(t.t0=a,n=!0),Ri.add(t,e,i)}n&&ee.refresh()}function RM(n){const t=ae.cities,e=new Float64Array(t.length),i=new P;for(let r=0;r<n.pop.length;r++){const o=n.pop[r];if(o<=0)continue;const l=n.cellLat(r)*Math.PI/180,c=n.cellLon(r)*Math.PI/180;i.set(Math.cos(l)*Math.cos(c),Math.sin(l),-Math.cos(l)*Math.sin(c));let u=0,h=-2;for(let d=0;d<t.length;d++){const f=t[d].dir.x*i.x+t[d].dir.y*i.y+t[d].dir.z*i.z;f>h&&(h=f,u=d)}e[u]+=o}const a=t.map((r,o)=>Math.max(0,e[o]-r.pop0)),s=a.reduce((r,o)=>r+o,0)||1;return a.map(r=>r/s)}const ba=My();uy(ba.elev.load,ba.elev.maxZ);document.getElementById("attrib").textContent=ba.credit;document.getElementById("attribFull").textContent=ba.attribution;dt.uSick.value=go.texture;const Mn=new my(xi,dt,ba);Jc=n=>{Mn.splitPx=n.splitPx};Jc(lf[hs]);setTimeout(()=>vy(ba).then(n=>{dt.uSeaFill.value=n.shallow,dt.uSeaFillDeep.value=n.deep,dt.uHasSeaFill.value=1}).catch(n=>console.warn("sea fill",n)),4e3);ei.add(Mn.group);setTimeout(()=>pf.then(n=>$c.build(ba.elev,n)).then(n=>{Sa.field=n,vi.field=n,dt.uTsuTex.value=n.tsuTex,dt.uBasin.value=n.basinTex,ra=n,Gt.setHinterlands(RM(n)),Ri=new M1(n,ae,t=>Eo(t.pop0,()=>{gt.log(W("log.gooCity",{city:yi(t)}),"global"),Me.onP4("gooCity",t.lat,t.lon,t.pop0,0,t)})),dt.uGooTex.value=Ri.tex,gf()}).catch(n=>console.warn("world field",n)),5e3);ei.add(G1(dt.uSunDir,dt.uCamAlt,dt.uDayAlways,{uDust:dt.uDust,uEjecta:dt.uEjecta,uEjectaK:dt.uEjectaK,uTime:dt.uTime,uSteam:dt.uSteam}));const vf=W1();ei.add(vf);const Ac=j1();ei.add(Ac.group);const $h=new P;ei.add(To.group);const xf=new tM(ae.cities,dt.uSunDir,dt.uDayAlways);ei.add(xf.points);const CM=new mM(ae.cities),qs=new Gx(16777215,2.5);ei.add(qs,qs.target,new Wx(4210768,1.2));const kc=n=>n.reduce((t,e)=>t+(e.waterKm3??0),0);if(ee.load()){try{const n=JSON.parse(sa("drchaos.pop.v1")||"null");n&&ae.restore(n);const t=JSON.parse(sa("drchaos.flood.v1")||"null");t&&vi.restore(t),Xe.restore(JSON.parse(sa("drchaos.dust.v1")||"null")),ye.restore(JSON.parse(sa("drchaos.climate.v1")||"null"));const e=JSON.parse(sa("drchaos.plague.v1")||"null");e&&Gt.restore(e.e,e.name||"plague")}catch{}Vt.snap(kc(ee.impacts)+ye.meltWaterKm3)}const Ae=new Sy(ve,xi.domElement);Ms.onTap=(n,t)=>{Ue.unlock(),Ae.flyTo(n,t,Math.min(Math.max(Ae.range,600),2500),2.5)};const yf=()=>21e3*Math.max(1,.85/ve.aspect);{const n=Ti(dt.uSunDir.value);Ae.lat=25,Ae.lon=n.lon,Ae.range=7e4,Ae.flyTo(25,n.lon+10,yf(),3.5)}let Ye=0,vn=0,ui=1,Al=0;const tn=[],Fn=[];let xa=0;function Mf(n,t){const e=Mn.sampleColor(n,t);let i=!1;if(e){const[r,o,l]=e,c=.2126*r+.7152*o+.0722*l;i=l>r+12&&l>o*.85&&c<120}const a=Mn.sampleElevation(n,t);if(a===null)return i;const s=Vt.level;return s<-.05?a<s&&a!==0:a<-10||a===0||a<2&&i||s>.05&&a<s}function tu(n,t){let e=ae.cities[0],i=1/0;for(const r of ae.cities){const o=ny(n,r.dir);o<i&&(i=o,e=r)}if(i<40)return yi(e);if(i<400)return W("where.near",{d:Math.round(i),city:yi(e)});const{lat:a,lon:s}=Ti(n);return t?W(`ocean.${Yr(a,s)}`):ef(a,s)}const PM=n=>{const t=tu(new P(...n.dir),n.water);return n.kind==="plague"?`${t} · ☣ ${n.label??""}`:n.kind==="ice"||n.kind==="boil"?`${t} · ${n.kind==="ice"?"❄":"♨"} ${Vi(Math.abs(n.waterKm3??0))} km³`:`${t} · ${ua(n.energyMt)}`},Zi=[];function LM(){for(let e=Zi.length-1;e>=0;e--)Zi[e].m.done&&Zi.splice(e,1);const n=dt.uTgt.value,t=dt.uTgtR.value;for(let e=0;e<Ja;e++){const i=Zi[Zi.length-1-e];i?(n[e].set(i.dir.x,i.dir.y,i.dir.z,i.m.progress),t[e]=i.r):n[e].w=-1}}function _f(n){const t={...gt.spec},e=gt.result,{lat:i,lon:a}=Ti(n),s=Mf(i,a);let r;if(e.kind==="plague"){const o=Gt.nearest(n.clone().normalize(),1500);if(o<0){gt.log(W("log.plagueNobody"),"info");return}if(!Gt.find(gt.weaponName)&&Gt.outbreaks.length>=lo){gt.log(W("log.plagueMax",{n:lo}),"info");return}const l=Gt.nodes[o].city,c=je(l.lat,l.lon,wt+Math.max(0,Mn.sampleElevation(l.lat,l.lon)??0)/1e3),u={...gt.strain},h=gt.weaponName;r=new bl(c,30,()=>DM(o,u,h),"bio"),tn.push(r),Zi.push({m:r,dir:c.clone().normalize(),r:0}),ei.add(r.group),Ue.whoosh(r.duration,.2);return}if(e.kind==="emp"){r=new Wh(n,e.burstAltKm,4,"iron",ve,()=>kl(n,e,s)),tn.push(r),Zi.push({m:r,dir:n.clone().normalize(),r:e.blackout??0}),ei.add(r.group),Ue.whoosh(r.duration,.4);return}if(e.kind==="goo"){if(s){gt.log(W("log.gooWater"),"info");return}r=new bl(n,40,()=>kl(n,e,s),"bio"),tn.push(r),Zi.push({m:r,dir:n.clone().normalize(),r:0}),ei.add(r.group),Ue.whoosh(r.duration,.2);return}if(e.kind==="flare"||e.kind==="quake"||e.kind==="volcano"){kl(n,e,s);return}if(e.kind==="boil"){if(!s){gt.log(W("log.boilLand"),"info");return}r=new bl(n,e.thermalR,()=>{Zh(n,e,t.diameterM,s),Ue.sizzle(r.burnSeconds)})}else{const o=e.kind==="ice"?Math.min(t.diameterM,8e5):t.diameterM,l=e.kind==="ice"?{fieldR:Vs(t.diameterM).r,count:14+Math.round(Math.min(26,Vs(t.diameterM).r/60))}:void 0;r=new Wh(n,e.burstAltKm,o,t.composition,ve,()=>Zh(n,e,t.diameterM,s),l),e.kind==="rock"&&e.lightR>20&&r.duration>2.5&&Me.onIncoming(i,a,e.blastR)}tn.push(r),Zi.push({m:r,dir:n.clone().normalize(),r:e.kind==="boil"?e.thermalR:Math.max(e.blastR,e.craterR)}),ei.add(r.group),Ue.whoosh(r.duration,e.kind==="boil"?.5:Math.min(1,Math.log10(t.diameterM)/5))}function ko(){const n=ee.impacts[ee.impacts.length-400];return n&&delete n.snap,JSON.stringify({p:ae.serialize(),e:Gt.outbreaks.length||Gt.totalDead>0?Gt.serialize():null,f:vi.serialize(),d:Gi,u:Xe.serialize(),k:ye.serialize()})}function DM(n,t,e){const i=Gt.nodes[n].city,a=ko();ee.add({lat:i.lat,lon:i.lon,dir:[i.dir.x,i.dir.y,i.dir.z],t0:Ye,tReal0:vn,tsuK:0,tsuCap:0,tsuReach:0,craterR:0,blastR:0,thermalR:0,lightR:0,burstAltKm:0,fireLife:0,water:!1,seed:0,energyMt:0,name:e,kind:"plague",label:e,snap:a});const s=!!Gt.find(e);if(!Gt.release(t,n,Ye,e)){gt.log(W("log.plagueMax",{n:lo}),"info"),ee.truncate(ee.impacts.length-1);return}s||ds.set(e,0),gt.log(W("log.plague",{name:e,city:yi(i)}),"global"),Me.onPlagueRelease(i,e),ui<86400&&setTimeout(()=>gt.log(W("log.plagueHint"),"info"),3e3),Li()}function kl(n,t,e){let{lat:i,lon:a}=Ti(n),s=e,r=0,o="";if(t.kind==="quake"){const p=d1(i,a);p?(i=p.lat,a=p.lon,r=p.bearing):r=Math.random()*Math.PI,s=Mf(i,a)}else if(t.kind==="volcano"){const p=f1(i,a);p&&(i=p.lat,a=p.lon,gt.log(W("log.volcanoSnap",{name:p.name}),"info"),o=p.name),r=p1(i),s=!1}else t.kind==="flare"&&({lat:i,lon:a}=Ti(dt.uSunDir.value.clone()));const l=je(i,a,1),c=t.kind==="quake"&&s?r1(t.magnitude):{K:0,cap:0,reach:0},u=ko(),h=gt.weaponName,d=ee.add({lat:i,lon:a,dir:[l.x,l.y,l.z],t0:Ye,tReal0:vn,tsuK:c.K,tsuCap:c.cap,tsuReach:c.reach,craterR:t.craterR,blastR:t.blastR,thermalR:t.thermalR,lightR:t.lightR,burstAltKm:t.burstAltKm,fireLife:t.fireLife,water:s,seed:Math.random()*1e3,energyMt:t.energyMt,name:h,globalKill:0,kind:t.kind,bearing:r,lengthKm:t.lengthKm??0,power:t.kind==="flare"?t.blackout:t.kind==="goo"?t.gooSpeed:gt.power,snap:u});o||(o=tu(l,s));let f={total:0,cities:[]};(t.kind==="emp"||t.kind==="quake"||t.kind==="volcano")&&(f=ae.applyImpact(d,ee.impacts.filter(p=>p!==d)));let v="";if(t.kind==="emp")v=W("log.emp",{where:o,r:qe(t.blackout??0)});else if(t.kind==="flare")ae.queueGlobal((t.indirect??0)*(t.blackout??0)),v=W("log.flare",{pct:te((t.blackout??0)*100)});else if(t.kind==="goo")v=W("log.goo",{where:o,v:te(t.gooSpeed??0)}),Ri&&Ri.add(d,t.gooSpeed??100);else if(t.kind==="quake")v=W("log.quake",{mag:fe(t.magnitude,1),where:o,len:qe(t.lengthKm??0)}),Sa.onImpact(d);else if(t.kind==="volcano"){v=W("log.volcano",{where:o,vei:te(gt.power)}),Xe.addTau(t.dustTau??0);const p=new df(je(i,a,wt),{...t,energyMt:gt.power>=8?3e3:400,airburst:!1,burstAltKm:0,fireballR:t.craterR*.8},!1);ei.add(p.group),Fn.push({fx:p,pos:je(i,a,wt)})}f.total>0&&(v+=" — "+W("log.dead",{n:te(f.total)})),f.cities.length&&(v+=`<br>${f.cities.slice(0,3).map(p=>`${yi(p.city)} −${te(p.killed)}`).join(", ")}`),gt.log(v,"global"),Me.onP4(t.kind,i,a,f.total,t.magnitude);const g=ve.position.distanceTo(l.clone().multiplyScalar(wt)),m=t.kind==="quake"?Math.min(1,(t.magnitude-7)/3):t.kind==="volcano"?.8:t.kind==="flare"?.5:.4;t.kind!=="goo"&&gt.flash(t.kind==="flare"?.5:.3*m),t.kind==="quake"||t.kind==="volcano"?(xa=Math.max(xa,m*Math.min(1,((t.lightR??0)*2+50)/g)*1.5),Ue.boom(m,.6)):Ue.whoosh(.6,.6),Li()}function Zh(n,t,e,i){const{lat:a,lon:s}=Ti(n),r=n.clone().normalize(),o=Qy(t,i),l=ko(),c=ee.add({lat:a,lon:s,dir:[r.x,r.y,r.z],t0:Ye,tReal0:vn,tsuK:o.K,tsuCap:o.cap,tsuReach:o.reach,craterR:t.craterR,blastR:t.blastR,thermalR:t.thermalR,lightR:t.lightR,burstAltKm:t.burstAltKm,fireLife:t.fireLife,water:i,seed:Math.random()*1e3,energyMt:t.energyMt,name:`${e} m`,globalKill:t.globalKill,kind:t.kind,waterKm3:t.waterKm3,snap:l,...t.kind==="ice"?{iceR:Vs(e).r,iceLife:Vs(e).life}:{}});if(t.kind!=="boil"){const M=new df(n,t,i,t.kind==="ice"?{fieldR:Vs(e).r}:void 0);ei.add(M.group),Fn.push({fx:M,pos:n.clone()})}t.kind==="rock"&&(Xe.add(t.energyMt,i),t.energyMt>=Bh&&(dt.uEjecta.value.set(r.x,r.y,r.z,Ye),dt.uEjectaK.value=Math.min(1,.35+Math.log10(t.energyMt/Bh)/3))),t.kind==="boil"&&ye.addVapour(-t.waterKm3);const u=Vt.targetLevel;t.waterKm3&&(Vt.add(t.waterKm3),gt.refreshText());const h=ae.applyImpact(c,ee.impacts.filter(M=>M!==c)),d=tu(r,i),f=`${Vi(Math.abs(t.waterKm3))} km³`;let v=t.kind==="ice"?W("log.ice",{where:d,vol:f,sea:zi(Vt.targetLevel)}):t.kind==="boil"?W("log.boil",{where:d,vol:f,sea:zi(Vt.targetLevel)}):W(t.airburst?"log.airburst":"log.impact",{energy:ua(t.energyMt),where:d});v+=" — "+(h.total>0?W("log.dead",{n:te(h.total)}):W("log.none")),h.cities.length&&(v+=`<br>${h.cities.slice(0,3).map(M=>`${yi(M.city)} −${te(M.killed)}`).join(", ")}`),gt.log(v),t.globalKill>.005&&(ae.queueGlobal(t.globalKill),gt.log(W(t.kind==="boil"?"log.steam":"log.winter",{pct:te(t.globalKill*100)}),"global")),Sa.onImpact(c),t.kind==="ice"?Me.onIce(a,s,t.waterKm3,Vt.targetLevel-u,h):t.kind==="boil"?Me.onBoil(a,s,-t.waterKm3,Vt.targetLevel-u,h,t.globalKill):Me.onImpact({lat:a,lon:s,water:i,airburst:t.airburst,energyMt:t.energyMt,craterR:t.craterR,blastR:t.blastR,thermalR:t.thermalR,lightR:t.lightR,diameterM:e,magnitude:t.magnitude,globalKill:t.globalKill,report:h},c.id);const g=ve.position.distanceTo(n),m=n.dot(ve.position.clone().sub(n))>0,p=t.kind==="boil"?.35:Math.min(1,Math.max(0,(Math.log10(t.energyMt)+3)/11)),_=t.kind==="boil"?.3:Math.min(1,(t.lightR*2+50)/g);m&&gt.flash(Math.min(.9,p*.9*(.3+_))),xa=Math.max(xa,p*_),Ue.boom(p,_),Li()}function Li(){ee.save();try{Un("drchaos.pop.v1",JSON.stringify(ae.serialize())),Un("drchaos.flood.v1",JSON.stringify(vi.serialize())),Un("drchaos.plague.v1",JSON.stringify({e:Gt.serialize()})),Un("drchaos.dust.v1",JSON.stringify(Xe.serialize())),Un("drchaos.climate.v1",JSON.stringify(ye.serialize()))}catch{}Ro()}function Ro(){Un("drchaos.clock.v1",String(Math.round(Gi)))}setInterval(Ro,1e4);window.addEventListener("pagehide",()=>{Ro(),ys()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ro(),ys())});const bf=[1,5,20,60,150,400,1e3,2500,5e3],Sf=[-5,-60,-130,-1e3,-3e3,-6e3,-1e4];let Rc=0,Cc=0;function wf(){Rc=Math.max(0,...bf.filter(n=>Vt.level>=n)),Cc=Math.min(0,...Sf.filter(n=>Vt.level<=n))}wf();function IM(){const n=bf.filter(e=>e>Rc&&Vt.level>=e).pop();n!==void 0&&(Rc=n,Me.onSeaLevel(Vt.level,!0,n,vi.coastal),gt.log(`${W("stat.sea")}: <b>${zi(Vt.level)}</b>`,"global"));const t=Sf.filter(e=>e<Cc&&Vt.level<=e).pop();t!==void 0&&(Cc=t,Me.onSeaLevel(Vt.level,!1,t,vi.coastal),gt.log(`${W("stat.sea")}: <b>${zi(Vt.level)}</b>`,"global"))}const Ef=[-3,-10,-18],Tf=[4,15,40],Af=[.1,.5,.99];let Pc=0,Lc=0,Dc=0;function kf(){Pc=Math.min(0,...Ef.filter(n=>ye.dT<=n)),Lc=Math.max(0,...Tf.filter(n=>ye.dT>=n)),Dc=Math.max(0,...Af.filter(n=>ye.meltShare>=n))}kf();function UM(){const n=Ef.filter(i=>i<Pc&&ye.dT<=i).pop();n!==void 0&&(Pc=n,Me.onClimate(n<=-10?"deepFreeze":"coldSnap",ye.dT,Vt.level),gt.log(W("log.climate",{temp:ho(ye.dT)}),"global"));const t=Tf.filter(i=>i>Lc&&ye.dT>=i).pop();t!==void 0&&(Lc=t,Me.onClimate(t>=15?"scorch":"heatWave",ye.dT,Vt.level),gt.log(W("log.climate",{temp:ho(ye.dT)}),"global"));const e=Af.filter(i=>i>Dc&&ye.meltShare>=i).pop();e!==void 0&&(Dc=e,Me.onClimate("iceMelt",ye.dT,Vt.level),gt.log(W("log.iceMelt",{pct:te(ye.meltShare*100),sea:zi(Vt.targetLevel)}),"global"))}Ae.onTap=(n,t)=>{Ue.unlock();const e=Ae.pick(n,t);e&&(_f(e),Rf(e))};Ae.onHover=(n,t)=>{if(n===null||t===null){dt.uPrev.value.w=0;return}const e=Ae.pick(n,t);e?Rf(e):dt.uPrev.value.w=0};function Rf(n){const t=n.clone().normalize();dt.uPrev.value.set(t.x,t.y,t.z,1)}function Cf(){const n=gt.result;dt.uPrevR.value.set(n.craterR,n.blastR,n.thermalR,n.lightR)}gt.onChange=Cf;gt.seaKm3=()=>Vt.targetKm3;Cf();window.addEventListener("pointerdown",()=>Ue.unlock(),{once:!0});const _e=n=>document.getElementById(n),nr=_e("menu"),_s=n=>{nr.classList.toggle("hidden",!n),_e("btnMenu").setAttribute("aria-expanded",String(n)),_e("btnMenu").classList.toggle("on",n)};_e("btnMenu").addEventListener("click",n=>{n.stopPropagation(),_s(nr.classList.contains("hidden"))});nr.addEventListener("click",n=>n.stopPropagation());window.addEventListener("pointerdown",n=>{!nr.classList.contains("hidden")&&!nr.contains(n.target)&&n.target!==_e("btnMenu")&&!_e("btnMenu").contains(n.target)&&_s(!1)});for(const n of["btnTime","btnHelp","btnHome"])_e(n).addEventListener("click",()=>_s(!1));_e("btnSun").addEventListener("click",()=>{dt.uDayAlways.value=dt.uDayAlways.value?0:1,_e("btnSun").classList.toggle("on",!!dt.uDayAlways.value),gt.log(W(dt.uDayAlways.value?"log.dayOn":"log.dayOff"),"info")});_e("btnSound").addEventListener("click",()=>{Ue.enabled=!Ue.enabled,_e("btnSound").querySelector("span").innerHTML=Ue.enabled?po.sound:po.mute,_e("btnSound").classList.toggle("on",Ue.enabled)});_e("btnHome").addEventListener("click",()=>Ae.flyTo(Ae.lat,Ae.lon,yf(),2));const Pf=new fM(()=>ee.impacts,PM,n=>{Ue.unlock(),Ue.rewind(),document.body.classList.add("warping"),setTimeout(()=>{for(const i of tn)i.dispose();tn.length=0;for(const i of Fn)i.fx.dispose();Fn.length=0;for(const i of Zi)i.m.done=!0;const t=ee.impacts[n];let e=null;try{e=t?.snap?JSON.parse(t.snap):null}catch{e=null}ee.truncate(n),Sa.clear(),To.clear(),ha.length=0,dt.uEjectaK.value=0,e?(ae.restore(e.p),Gt.restore(e.e,e.v||"plague"),vi.restore(e.f),e.d&&(Gi=e.d),Xe.restore(e.u??[]),ye.restore(e.k),Vt.snap(kc(ee.impacts)+ye.meltWaterKm3)):(ae.replay(ee.impacts,ee.impacts.map(i=>i.globalKill??0)),Gt.reset(),ye.reset(),Vt.snap(kc(ee.impacts)),vi.reset(),vi.update(Vt.level),Xe.reset()),go.dirty=!0,wf(),kf(),gf(),gt.refreshText(),Li(),Me.onRewind(),gt.log(W("log.rewound",{label:Pf.labelFor(n)}),"info")},900),setTimeout(()=>document.body.classList.remove("warping"),1900)});_e("btnTime").addEventListener("click",()=>Pf.open());document.querySelectorAll("#qualCtl button").forEach(n=>n.addEventListener("click",()=>{Nn=n.dataset.q,z1(Nn),hs=Nn==="auto"?uf():Nn,Qc(),gt.log(W("log.quality",{q:W(`quality.${hs}`)}),"info")}));"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});let Ic=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ic=n,_e("btnInstall").classList.remove("hidden")});_e("btnInstall").addEventListener("click",()=>{_s(!1),Ic?.prompt(),Ic=null,_e("btnInstall").classList.add("hidden")});window.addEventListener("appinstalled",()=>_e("btnInstall").classList.add("hidden"));_e("btnExport").addEventListener("click",()=>{Li();const n=new Blob([ky()],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(n);const e=new Date(Gi).toISOString().slice(0,10);t.download=`dr-chaos-world-${e}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),gt.log(W("log.exported"),"info"),_s(!1)});const Zr=_e("importFile");_e("btnImport").addEventListener("click",()=>Zr.click());Zr.addEventListener("change",async()=>{const n=Zr.files?.[0];if(Zr.value="",!!n)try{await Ry(await n.text()),location.reload()}catch{gt.log(W("log.importBad"),"info")}});function NM(){const n=_e("cityList");n.innerHTML="";for(const t of ae.cities.map(yi).sort((e,i)=>e.localeCompare(i,zn()))){const e=document.createElement("option");e.value=t,n.appendChild(e)}}function Lf(){document.querySelectorAll(".langseg button").forEach(n=>n.classList.toggle("on",n.dataset.lang===zn())),NM(),Ms.refreshTag()}document.querySelectorAll(".langseg button").forEach(n=>n.addEventListener("click",()=>Hy(n.dataset.lang)));Jd(()=>{Lf(),Ms.clear()});Lf();const vo=_e("help");_e("btnHelp").addEventListener("click",()=>vo.classList.remove("hidden"));_e("btnHelpClose").addEventListener("click",()=>{vo.classList.add("hidden"),Ue.unlock()});try{localStorage.getItem("drchaos.seenHelp")||(vo.classList.remove("hidden"),localStorage.setItem("drchaos.seenHelp","1"))}catch{vo.classList.remove("hidden")}const Hr=_e("search");Hr.addEventListener("change",()=>{const n=Hr.value.trim().toLowerCase(),t=ae.cities.find(e=>e.name.toLowerCase()===n||e.nameFi.toLowerCase()===n);t&&(Ae.flyTo(t.lat,t.lon,45,3.5),Hr.value="",Hr.blur(),_s(!1))});const Ka=[0,1,3600,86400,2592e3],Xs=864e5;let xo=null,Df=1;function Jr(n){n>0&&(Df=n),ui=n,xo=n>=86400?xo??(Gi%Xs+Xs)%Xs:null,document.querySelectorAll("#timeCtl button").forEach(t=>t.classList.toggle("on",Number(t.dataset.speed)===n)),gt.log(n===0?W("log.paused"):W("log.speed",{n:W(`speed.${Ka.indexOf(n)}`)}),"info")}document.querySelectorAll("#timeCtl button").forEach(n=>n.addEventListener("click",()=>Jr(Number(n.dataset.speed))));window.addEventListener("keydown",n=>{n.target?.tagName!=="INPUT"&&(n.code==="Space"&&(n.preventDefault(),Jr(ui===0?Df:0)),n.key==="."&&Jr(Ka[Math.min(Ka.length-1,Ka.indexOf(ui)+1)]),n.key===","&&Jr(Ka[Math.max(0,Ka.indexOf(ui)-1)]))});function FM(n){const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=Math.floor(n%60);return`${t}:${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}Ae.terrainAt=(n,t)=>Math.max(Vt.level,Mn.sampleElevation(n,t)??0)/1e3*dt.uTerrainExag.value;window.addEventListener("resize",()=>{ve.aspect=window.innerWidth/window.innerHeight,ve.updateProjectionMatrix(),xi.setSize(window.innerWidth,window.innerHeight),Gn.setSize(window.innerWidth,window.innerHeight),Zc.resolution.set(window.innerWidth/2,window.innerHeight/2)});let Rl=performance.now(),Cl=0,Pl=0,Ll=0,Dl=0;const OM=new vt(.32,.55,.95),BM=new vt(.36,.26,.17),Jh=new vt,Fs=new P;function eu(n){const t=Math.max(0,Math.min(.1,(n-Rl)/1e3));Rl=Math.max(Rl,n),vn+=t,Ye+=t*ui,Gi+=t*ui*1e3,Al+=t*Math.min(ui,10),dt.uFxTime.value=Al,dt.uTime.value=Ye,dt.uRealTime.value=vn,Cl-=t*Math.max(1,ui),Cl<=0&&(Fd(new Date(xo===null?Gi:Math.floor(Gi/Xs)*Xs+xo),dt.uSunDir.value),Cl=5),gt.setDate(Gi),xa*=Math.exp(-t*2.5);const e=Math.max(.01,ve.position.length()-wt);xa>.002?(Fs.randomDirection().multiplyScalar(xa*Math.min(e,Ae.range)*.015),Ae.setShake(Fs)):Ae.setShake(Fs.set(0,0,0)),Ae.update(t),dt.uCamAlt.value=e;const i=dt.uDayAlways.value?ve.position.clone().normalize():dt.uSunDir.value;if(qs.position.copy(ve.position).addScaledVector(i,1e3),dt.uDayAlways.value){const g=ve.matrixWorld.elements;$h.set(-g[8],-g[9],-g[10]).addScaledVector(Fs.set(g[0],g[1],g[2]),-.42).addScaledVector(Fs.set(g[4],g[5],g[6]),.24).normalize(),Ac.place(ve.position,$h,Xe.sunlight)}else Ac.place(ve.position,dt.uSunDir.value,Xe.sunlight);qs.target.position.copy(ve.position);const a=1-Math.min(1,Math.max(0,(e-15)/120)),s=dt.uDayAlways.value?1:Math.min(1,Math.max(0,ve.position.clone().normalize().dot(dt.uSunDir.value)*3+.3));Jh.copy(OM).lerp(BM,1-Math.exp(-Xe.tau*.7)).multiplyScalar(Math.max(.08,Xe.sunlight)),ei.background.setRGB(0,0,0).lerp(Jh,a*s),qs.intensity=2.5*Math.max(.1,Xe.sunlight),vf.material.uniforms.uOpacity.value=1-a*s,Mn.update(ve,xi.domElement.height/va*Math.min(va,1.5));const r=xi.domElement.height/(2*Math.tan(ve.fov*Math.PI/360));dt.uPxScale.value=r,LM();for(let g=tn.length-1;g>=0;g--)tn[g].update(t,vn,ve,r)||(tn[g].dispose(),tn.splice(g,1));for(let g=Fn.length-1;g>=0;g--){const m=Fn[g],p=dt.uDayAlways.value?1:Math.min(1,Math.max(.1,m.pos.clone().normalize().dot(dt.uSunDir.value)*3+.5));m.fx.update(t,ve.position.distanceTo(m.pos),r,p,ve,dt.uDayAlways.value?ve.position.clone().normalize():dt.uSunDir.value)||(m.fx.dispose(),Fn.splice(g,1))}_a.link(Fn.flatMap(g=>g.fx.clouds)),Vt.update(t*ui,t),Xe.update(t*ui,t),dt.uDust.value=Xe.tau;const o=ye.update(t*ui,Xe.tau);if(o>0&&Vt.add(o),dt.uTempAnom.value=ye.dT,dt.uSteam.value=ye.steamCover,dt.uIceMelt.value=ye.meltShare,UM(),dt.uEjectaK.value>0&&Ye-dt.uEjecta.value.w>3e4&&(dt.uEjectaK.value=0),dt.uSeaLevel.value=Vt.level,Ll-=t,ra&&Ll<=0&&Math.abs(Vt.level)>=.5){const g=Vt.level,m=ra.basinLevel;(Number.isNaN(m)||Math.abs(g-m)>Math.max(.5,Math.abs(m)*.02))&&(ra.updateBasins(g),dt.uHasBasin.value=1),Ll=.4}Math.abs(Vt.level)<.5&&(dt.uHasBasin.value=0);const l=vi.update(Vt.level),c=Gt.update(t*ui,Ye);if(AM(t),To.update(vn),Dl-=t,Dl<=0){Dl=.25,(Gt.outbreaks.length||go.dirty)&&go.update(Gt),dt.uHasSick.value=Gt.totalDead>0||Gt.outbreaks.length?1:0;const g=Gt.mutable();gt.setPlagues(Gt.outbreaks.map(m=>({name:m.name,sick:Gt.infectedPersons(m),prog:m.vax.prog,ready:m.vax.doneAt>=0,jabbed:Gt.vaccinatedShare(m),mutable:m===g})),!!g);for(const m of Gt.outbreaks){const p=Gt.infectedPersons(m),_=ds.get(m.name)??0,M=kM.filter(x=>x>_&&p>=x).pop();M&&(ds.set(m.name,M),Me.onPlagueWave(p,m.totalDead,m.name))}}IM(),Pl-=t,Pl<=0&&(gt.setSea(Vt.level,Vt.targetLevel),gt.setSun(Xe.sunlight),gt.setTemp(ye.dT),Pl=.25);const u=ae.tickGlobal(t*ui),h=Sa.update(Ye,g=>ee.impacts.find(m=>m.id===g));if(ra){const g=dt.uTsuIds.value;for(let m=0;m<4;m++){const p=ra.slotIds[m];g.setComponent(m,p<0?-1:ee.impacts.findIndex(_=>_.id===p))}}xf.update(Al,e,va,g=>vi.submerged(g,Vt.level)),CM.update(t,ve,e,window.innerWidth,window.innerHeight,g=>vi.submerged(g,Vt.level));const d=ae.cities.filter(g=>g.alive<g.pop0*.5).length;gt.setPopulation(ae.alive,ae.dead,Qi,d,ee.impacts.length,ae.winterActive),gt.tick(t),Me.update(t,Ye,g=>ee.impacts.some(m=>m.id===g)),Ms.update(t),h>0&&Li();let f=0;if(Ri&&Ri.count){f=Ri.update(Ye,m=>ee.impacts.some(p=>p.id===m));const g=dt.uGooIds.value;for(let m=0;m<4;m++){const p=Ri.slotIds[m];g.setComponent(m,p<0?-1:ee.impacts.findIndex(_=>_.id===p))}for(const m of ee.impacts)m.kind==="goo"&&(m.gooR=Ri.reach(m.id,Ye));f>0&&Math.random()<t*.3&&Li()}(u>0||l>0||c>0)&&Math.random()<t*.2&&Li();const v=Mn.stats;if(gt.setReadout(`${W("time.clock",{t:FM(Ye)})} · ${ef(Ae.lat,Ae.lon)} · ${W("readout.alt",{alt:e<10?e.toFixed(2):te(e)})} · z${v.maxZ}`),Nn==="auto"&&TM.tick(t)){const g=H1(hs);g&&(hs=g,Qc(),gt.log(W("log.quality",{q:W(`quality.${g}`)}),"info"))}Gn.render(),requestAnimationFrame(eu)}requestAnimationFrame(eu);window.drChaos={climate:ye,dust:Xe,ticker:Ms,news:Me,tsunami:Sa,flood:vi,get field(){return ra},shared:dt,controls:Ae,store:ee,population:ae,globe:Mn,sea:Vt,epidemic:Gt,camera:ve,launch:_f,hud:gt,renderer:xi,composer:Gn,frame:eu,get gameTime(){return Ye}};
